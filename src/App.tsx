import { useEffect, useState } from 'react'
import { BriefcaseBusiness, ChevronRight, CircleHelp, ClipboardCheck, HardHat, Menu, MoreHorizontal, Users, Sparkles, Check } from 'lucide-react'
import { Dashboard } from './pages/Dashboard'
import { JobsPage } from './pages/JobsPage'
import { WorkersPage } from './pages/WorkersPage'
import { AttendancePage } from './pages/AttendancePage'
import { Modal, WorkerForm, JobForm, PaymentForm, WorkerDetail } from './components/Dialogs'
import type { Job, AttendanceValue, AppData } from './shared/domain/models'
import type { Tab, ModalState } from './shared/domain/ui'
import { attendanceKey } from './shared/utils/format'

type Store = AppData

const localNow = new Date()
const today = new Date(localNow.getTime() - localNow.getTimezoneOffset() * 60000).toISOString().slice(0, 10)
const initialStore: Store = {
  workers: [
    { id: 'w1', name: 'Mehmet Yılmaz', phone: '0532 410 28 16', createdAt: '2026-11-20' },
    { id: 'w2', name: 'Ayşe Demir', phone: '0554 234 09 76', createdAt: '2026-11-20' },
    { id: 'w3', name: 'Hasan Çelik', phone: '0506 738 41 20', createdAt: '2026-11-20' },
    { id: 'w4', name: 'Fatma Kaya', phone: '0538 165 72 09', createdAt: '2026-11-20' },
    { id: 'w5', name: 'Ali Şahin', phone: '0541 823 55 37', createdAt: '2026-11-20' },
    { id: 'w6', name: 'Zeynep Arslan', phone: '0507 947 13 62', createdAt: '2026-11-20' },
  ],
  jobs: [
    { id: 'j1', name: 'Mandalina toplama', location: 'Seferihisar, İzmir', employerPhone: '0532 555 12 80', clientRate: 1800, workerRate: 1300, startDate: '2026-11-24', endDate: '', status: 'active' },
    { id: 'j2', name: 'Zeytin hasadı', location: 'Torbalı, İzmir', employerPhone: '0544 231 80 60', clientRate: 1600, workerRate: 1150, startDate: '', endDate: '', status: 'planned' },
    { id: 'j3', name: 'Üzüm bağı budama', location: 'Urla, İzmir', employerPhone: '0505 711 29 43', clientRate: 1500, workerRate: 1100, startDate: '2026-11-12', endDate: '2026-11-19', status: 'completed' },
  ],
  attendance: { [`j1|${today}|w1`]: 'present', [`j1|${today}|w2`]: 'present', [`j1|${today}|w3`]: 'present', [`j1|${today}|w4`]: 'absent', [`j1|${today}|w5`]: 'present', [`j1|${today}|w6`]: 'present' },
  payments: [
    { id: 'p1', workerId: 'w1', amount: 500, method: 'Nakit', date: today },
    { id: 'p2', workerId: 'w2', amount: 1300, method: 'IBAN', date: today },
  ],
}

function loadStore(): Store {
  try { const saved = localStorage.getItem('yevmiye-store-v1'); if (saved) return JSON.parse(saved) as Store } catch { /* use demo data */ }
  return initialStore
}

const tabs: { id: Tab; label: string; Icon: typeof BriefcaseBusiness }[] = [
  { id: 'home', label: 'Ana sayfa', Icon: BriefcaseBusiness },
  { id: 'jobs', label: 'İşler', Icon: HardHat },
  { id: 'workers', label: 'İşçiler', Icon: Users },
  { id: 'attendance', label: 'Yoklama', Icon: ClipboardCheck },
]

export default function App() {
  const [store, setStore] = useState<Store>(loadStore)
  const [tab, setTab] = useState<Tab>('home')
  const [modal, setModal] = useState<ModalState>(null)
  const [selectedJob, setSelectedJob] = useState('j1')
  const [attendanceDate, setAttendanceDate] = useState(today)
  const [query, setQuery] = useState('')
  const [jobFilter, setJobFilter] = useState<'all' | 'active' | 'completed'>('all')
  const [toast, setToast] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => { localStorage.setItem('yevmiye-store-v1', JSON.stringify(store)) }, [store])
  useEffect(() => { if (!toast) return; const timer = window.setTimeout(() => setToast(''), 2400); return () => clearTimeout(timer) }, [toast])
  const activeJobs = store.jobs.filter(job => job.status === 'active')
  const currentJob = store.jobs.find(job => job.id === selectedJob) ?? activeJobs[0] ?? store.jobs[0]
  const todayAttendance = store.workers.map(worker => store.attendance[attendanceKey(currentJob?.id ?? '', today, worker.id)])
  const presentCount = todayAttendance.filter(value => value === 'present').length
  const todaysWages = presentCount * (currentJob?.workerRate ?? 0)
  const todaysRevenue = presentCount * (currentJob?.clientRate ?? 0)
  const updateStore = (transform: (previous: Store) => Store) => setStore(previous => transform(previous))

  function addWorker(name: string, phone: string) {
    const worker = { id: crypto.randomUUID(), name: name.trim(), phone: phone.trim(), createdAt: today }
    updateStore(prev => ({ ...prev, workers: [...prev.workers, worker] }))
    setModal(null); setToast(`${worker.name} eklendi`)
  }
  function addJob(input: Omit<Job, 'id'>) {
    const job = { ...input, id: crypto.randomUUID() }
    updateStore(prev => ({ ...prev, jobs: [job, ...prev.jobs] }))
    setSelectedJob(job.id); setModal(null); setToast('Yeni iş eklendi')
  }
  function addPayment(workerId: string, amount: number, method: 'Nakit' | 'IBAN') {
    updateStore(prev => ({ ...prev, payments: [{ id: crypto.randomUUID(), workerId, amount, method, date: today }, ...prev.payments] }))
    setModal(null); setToast('Ödeme kaydedildi')
  }
  function toggleAttendance(workerId: string, value: AttendanceValue) {
    const key = attendanceKey(currentJob?.id ?? '', attendanceDate, workerId)
    updateStore(prev => {
      const next = { ...prev.attendance }
      if (next[key] === value) delete next[key]
      else next[key] = value
      return { ...prev, attendance: next }
    })
  }
  function workerStats(workerId: string) {
    const days = Object.entries(store.attendance).filter(([key, value]) => key.endsWith(`|${workerId}`) && value === 'present').length
    const earned = store.jobs.reduce((sum, job) => sum + Object.entries(store.attendance).filter(([key, value]) => key.startsWith(`${job.id}|`) && key.endsWith(`|${workerId}`) && value === 'present').length * job.workerRate, 0)
    const paid = store.payments.filter(payment => payment.workerId === workerId).reduce((sum, payment) => sum + payment.amount, 0)
    return { days, earned, paid, remaining: Math.max(earned - paid, 0) }
  }

  const pageTitle = tabs.find(item => item.id === tab)?.label ?? 'Ana sayfa'
  const filteredWorkers = store.workers.filter(worker => worker.name.toLocaleLowerCase('tr').includes(query.toLocaleLowerCase('tr')) || worker.phone.includes(query))

  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark"><span>y</span></div><div><strong>yevmiye</strong><small>İŞÇİ TAKİP SİSTEMİ</small></div></div>
      <div className="sidebar-label">MENÜ</div>
      <nav className="side-nav" aria-label="Ana menü">{tabs.map(({ id, label, Icon }) => <button className={`nav-item ${tab === id ? 'active' : ''}`} onClick={() => { setTab(id); setQuery('') }} key={id}><Icon size={19} strokeWidth={1.9} /><span>{label}</span>{id === 'attendance' && <span className="nav-count">{presentCount}</span>}</button>)}</nav>
      <div className="sidebar-bottom"><div className="support-card"><div className="support-icon"><CircleHelp size={18} /></div><div><strong>Bir şeye mi takıldın?</strong><p>Yardım için bize ulaş.</p></div><ChevronRight size={15} className="support-arrow" /></div><div className="profile"><div className="avatar avatar-green">MK</div><div className="profile-copy"><strong>Mehmet Kaya</strong><span>İş sahibi</span></div><button className="icon-button" aria-label="Profil menüsü"><MoreHorizontal size={20} /></button></div></div>
    </aside>
    <main className="main-area">
      <header className="topbar"><div className="breadcrumb"><span>Yevmiye</span><ChevronRight size={15} /><strong>{pageTitle}</strong></div><div className="topbar-actions"><div className="today-pill"><span className="live-dot" /> {new Intl.DateTimeFormat('tr-TR', { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date())}</div><button className="icon-button notification-button" aria-label="Bildirimler"><span className="notification-dot" /><Sparkles size={19} /></button><button className="avatar avatar-green top-avatar" aria-label="Profil">MK</button></div><button className="mobile-menu icon-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menüyü aç"><Menu size={20}/></button></header>
      {menuOpen && <div className="mobile-menu-pop">{tabs.map(({id,label,Icon}) => <button key={id} onClick={() => { setTab(id); setMenuOpen(false) }}><Icon size={17}/>{label}</button>)}</div>}
      <div className="page-content">
        {tab === 'home' && <Dashboard jobs={activeJobs} workers={store.workers} store={store} presentCount={presentCount} wages={todaysWages} revenue={todaysRevenue} setTab={setTab} setModal={setModal} />}
        {tab === 'jobs' && <JobsPage jobs={store.jobs} filter={jobFilter} setFilter={setJobFilter} onAdd={() => setModal({ kind: 'job' })} onSelect={id => { setSelectedJob(id); setTab('attendance') }} />}
        {tab === 'workers' && <WorkersPage workers={store.workers} stats={workerStats} query={query} setQuery={setQuery} onAdd={() => setModal({ kind: 'worker' })} onDetail={id => setModal({ kind: 'detail', workerId: id })} onPay={id => setModal({ kind: 'payment', workerId: id })} />}
        {tab === 'attendance' && <AttendancePage workers={filteredWorkers} jobs={store.jobs} selectedJob={currentJob?.id ?? ''} setSelectedJob={setSelectedJob} date={attendanceDate} setDate={setAttendanceDate} query={query} setQuery={setQuery} attendance={store.attendance} toggle={toggleAttendance} onAdd={() => setModal({ kind: 'worker' })} />}
      </div>
    </main>
    <nav className="bottom-nav" aria-label="Alt menü">{tabs.map(({ id, label, Icon }) => <button key={id} className={tab === id ? 'selected' : ''} onClick={() => { setTab(id); setQuery('') }}><Icon size={20}/><span>{label}</span></button>)}</nav>
    {modal && <Modal onClose={() => setModal(null)}>
      {modal.kind === 'worker' && <WorkerForm onCancel={() => setModal(null)} onSave={addWorker} />}
      {modal.kind === 'job' && <JobForm onCancel={() => setModal(null)} onSave={addJob} />}
      {modal.kind === 'payment' && <PaymentForm worker={store.workers.find(worker => worker.id === modal.workerId)!} remaining={workerStats(modal.workerId).remaining} onCancel={() => setModal(null)} onSave={(amount, method) => addPayment(modal.workerId, amount, method)} />}
      {modal.kind === 'detail' && <WorkerDetail worker={store.workers.find(worker => worker.id === modal.workerId)!} stats={workerStats(modal.workerId)} payments={store.payments.filter(payment => payment.workerId === modal.workerId)} onClose={() => setModal(null)} onPay={() => setModal({ kind: 'payment', workerId: modal.workerId })} />}
    </Modal>}
    {toast && <div className="toast"><Check size={16}/>{toast}</div>}
  </div>
}


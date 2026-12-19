import type { ReactNode } from 'react'
import { BriefcaseBusiness, ArrowUpRight, Users, ClipboardCheck, ChevronRight, MapPin, HandCoins, Wallet, Plus, MoreHorizontal } from 'lucide-react'
import type { Job, Worker, AppData } from '../shared/domain/models'
import type { Tab, ModalState } from '../shared/domain/ui'
import { money } from '../shared/utils/format'
type Store = AppData
export function Dashboard({ jobs, workers, store, presentCount, wages, revenue, setTab, setModal }: { jobs: Job[]; workers: Worker[]; store: Store; presentCount: number; wages: number; revenue: number; setTab: (tab: Tab) => void; setModal: (modal: ModalState) => void }) {
  const activeJob = jobs[0]
  const remaining = Math.max(revenue - wages, 0)
  const balance = workers.reduce((sum, worker) => sum + workerStatsFrom(store, worker.id).remaining, 0)
  const pendingPayments = workers.filter(worker => workerStatsFrom(store, worker.id).remaining > 0).length
  return <>
    <div className="welcome-row"><div><div className="eyebrow"><span className="live-dot"/> GÜNAYDIN, MEHMET</div><h1>Günün özeti <span>👋</span></h1><p className="page-subtitle">Bugün işlerin yolunda mı? İşte güncel durumun.</p></div><button className="button button-primary hide-mobile" onClick={() => setTab('attendance')}><ClipboardCheck size={17}/> Yoklama al <span className="shortcut">⌘ K</span></button></div>
    <section className="metric-grid">
      <MetricCard label="Aktif işler" value={String(jobs.length).padStart(2, '0')} icon={<BriefcaseBusiness size={19}/>} color="green" note={jobs.length ? `${jobs.length} iş devam ediyor` : 'Aktif iş bulunmuyor'} />
      <MetricCard label="Bugün çalışan" value={String(presentCount).padStart(2, '0')} icon={<Users size={19}/>} color="blue" note="İşçiler yoklama durumunda" action={<button onClick={() => setTab('attendance')}>Yoklamaya git <ChevronRight size={13}/></button>} />
      <MetricCard label="Bugünkü kazanç" value={money(revenue)} icon={<ArrowUpRight size={19}/>} color="gold" note="İşverenden alınacak toplam" />
      <MetricCard label="İşçi ödemeleri" value={money(balance)} icon={<Wallet size={19}/>} color="coral" note={`${pendingPayments} işçinin ödemesi bekliyor`} />
    </section>
    <div className="dashboard-columns">
      <section className="panel active-job-panel"><div className="panel-heading"><div><div className="section-kicker">SAHADAN</div><h2>Aktif işler</h2></div><button className="text-link" onClick={() => setTab('jobs')}>Tüm işleri gör <ChevronRight size={15}/></button></div>
        {jobs.length ? jobs.slice(0, 2).map(job => <div className="job-summary" key={job.id}><div className="job-thumb"><span>🌿</span><i/></div><div className="job-summary-main"><div className="job-name-line"><h3>{job.name}</h3><span className="status-pill status-active"><i/> Aktif</span></div><div className="job-meta"><span><MapPin size={13}/>{job.location}</span><span><Users size={13}/>{job.id === activeJob?.id ? presentCount : 0} kişi bugün</span></div><div className="job-bottom"><div><div className="tiny-label">BUGÜNKÜ EKİP</div><AvatarStack workers={workers.slice(0, Math.min(presentCount, 4))}/></div><button className="button button-soft" onClick={() => setTab('attendance')}>Yoklama al <ChevronRight size={14}/></button></div></div></div>) : <EmptyState title="Aktif işin yok" text="Yeni bir iş ekleyerek başlayabilirsin." action={<button className="button button-primary" onClick={() => setModal({kind:'job'})}><Plus size={16}/> İş ekle</button>} />}
      </section>
      <section className="panel finance-panel"><div className="panel-heading"><div><div className="section-kicker">BUGÜN</div><h2>Finansal özet</h2></div><button className="icon-button subtle" aria-label="Daha fazla"><MoreHorizontal size={19}/></button></div><div className="finance-total-label">Tahmini brüt kazanç</div><div className="finance-total">{money(revenue)}</div><div className="finance-breakdown"><div className="finance-row"><span><i className="finance-dot income"/>İşverenden alınacak</span><strong>{money(revenue)}</strong></div><div className="finance-row"><span><i className="finance-dot expense"/>İşçi yevmiyeleri</span><strong>{money(wages)}</strong></div><div className="finance-row"><span><i className="finance-dot net"/>Tahmini fark</span><strong className="positive">{money(remaining)}</strong></div></div><div className="finance-note"><span className="note-spark">✦</span><span>Hesap, bugünkü yoklama ve iş yevmiyelerine göre yapılır.</span></div></section>
    </div>
    <section className="panel quick-panel"><div className="panel-heading"><div><div className="section-kicker">HIZLI ERİŞİM</div><h2>Sık kullandıkların</h2></div></div><div className="quick-actions"><button onClick={() => setTab('attendance')}><span className="quick-icon q-green"><ClipboardCheck size={19}/></span><span><strong>Yoklama al</strong><small>Bugün kim geldi?</small></span><ChevronRight size={16}/></button><button onClick={() => setModal({kind:'worker'})}><span className="quick-icon q-blue"><Users size={19}/></span><span><strong>İşçi ekle</strong><small>Ekibe yeni biri katılsın</small></span><ChevronRight size={16}/></button><button onClick={() => setTab('workers')}><span className="quick-icon q-gold"><HandCoins size={19}/></span><span><strong>Ödemeler</strong><small>{pendingPayments} bekleyen ödeme</small></span><ChevronRight size={16}/></button></div></section>
  </>
}

function workerStatsFrom(store: Store, workerId: string) {
  const earned = store.jobs.reduce((sum, job) => sum + Object.entries(store.attendance).filter(([key,value]) => key.startsWith(`${job.id}|`) && key.endsWith(`|${workerId}`) && value === 'present').length * job.workerRate, 0)
  const paid = store.payments.filter(payment => payment.workerId === workerId).reduce((sum,payment) => sum + payment.amount, 0)
  return { remaining: Math.max(0, earned - paid) }
}

function MetricCard({ label, value, icon, color, note, action }: { label: string; value: string; icon: ReactNode; color: string; note: string; action?: ReactNode }) {
  return <div className="metric-card"><div className="metric-top"><span>{label}</span><span className={`metric-icon ${color}`}>{icon}</span></div><strong className="metric-value">{value}</strong><div className="metric-note"><span className={`note-marker ${color}`}/>{note}</div>{action && <div className="metric-action">{action}</div>}</div>
}
function AvatarStack({ workers }: { workers: Worker[] }) { return <div className="avatar-stack">{workers.map((worker,index) => <div key={worker.id} className={`avatar mini-avatar avatar-tone-${index % 5}`}>{worker.name.split(' ').map(part => part[0]).slice(0,2).join('')}</div>)}{workers.length > 0 && <span className="stack-more">+{Math.max(0, workers.length - 4)}</span>}</div> }

function EmptyState({title,text,action}:{title:string;text:string;action:ReactNode}) {return <div className="empty-state"><BriefcaseBusiness size={23}/><strong>{title}</strong><span>{text}</span>{action}</div>}

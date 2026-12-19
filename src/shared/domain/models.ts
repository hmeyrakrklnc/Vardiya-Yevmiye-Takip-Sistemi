export type AttendanceValue = 'present' | 'absent'
export type Worker = { id: string; name: string; phone: string; createdAt: string }
export type Job = { id: string; name: string; location: string; employerPhone: string; clientRate: number; workerRate: number; startDate: string; endDate: string; status: 'active' | 'planned' | 'completed' }
export type Payment = { id: string; workerId: string; amount: number; method: 'Nakit' | 'IBAN'; date: string }
export type AppData = { workers: Worker[]; jobs: Job[]; attendance: Record<string, AttendanceValue>; payments: Payment[] }

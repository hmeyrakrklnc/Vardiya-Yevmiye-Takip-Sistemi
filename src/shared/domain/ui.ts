export type Tab = 'home' | 'jobs' | 'workers' | 'attendance'
export type ModalState = { kind: 'worker' } | { kind: 'job' } | { kind: 'payment'; workerId: string } | { kind: 'detail'; workerId: string } | null

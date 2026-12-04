import { type TPMTaskEntry } from '../pages/tpm/types/tpm'

export interface Task {
  id: string
  name: string
  description: string
  estimatedTime: number
  status: 'Pending' | 'Completed'
  completedAt?: string
  actualTime: number
}

export interface TrackLog {
  id: string
  taskName: string
  actualDateTime: string
  actualTime: number
  efficiency: number
  tasks_completed: number
  status: 'On-Time' | 'Delayed' | 'Missed'
}

export interface TPMMachineDetailsModelProps {
  isOpen: boolean
  onClose: () => void
  machineId: string
  machineName: string
  location: string
  lastScanTime: string
  scheduleType: 'Daily' | 'Weekly' | 'Monthly'
  tasks: Task[] | TPMTaskEntry[]
  trackLogs: TrackLog[] | TPMTaskEntry[]
  batch?: string
  status: 'Pending' | 'Completed' | 'Overdue'
  remark?: string
  performed_by?: number
}

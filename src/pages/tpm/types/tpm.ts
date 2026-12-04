export interface TPMMachine {
  id: string
  machineId: string
  machineName: string
  location: string
  line: string
  lastScanTime: string
  pmStatus: 'Pending' | 'Completed' | 'Overdue'
  scheduleType: 'Daily' | 'Weekly' | 'Monthly'
  model: string
  // batch: string
  tasks: TPMTaskEntry[]
  batch?: string
  status?: string
  remarks: string
  performed_by: number
}

/** Shape of each task entry returned by the TPM API and stored in TPMMachine.tasks */
export interface TPMTaskEntry {
  taskName: string
  tasks_completed: number
  estimatedTime: number
  actualTime: number
  actualDateTime: string
  efficiency: number
  status: string
}

// types/tpm.ts

export interface MachineRow {
  sno: string | number
  machineId: string
  machineName: string
  location: string
  batch: string
  lastScanTime: string
  pmStatus: string
}

// tpmcoustom table
export interface TPMMachineTableProps {
  machines: TPMMachine[]
  onViewDetails: (machine: TPMMachine) => void
}

//  from Hooks
export type TPMType = 'Daily' | 'Weekly' | 'Monthly'
export interface MachineMapEntry {
  id: string
  machineId: string
  machineName: string
  location: string
  line: string
  lastScanTime: string
  scheduleType: TPMType
  model: string
  make: string
  total: number
  completed: number
  tasks: TPMTaskEntry[]
  remarks: string
  performed_by: string | number
}

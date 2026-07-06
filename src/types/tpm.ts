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
  tasks: any[]
  batch?: string
  status?: string
  remarks: string
  performed_by: number
}

// tpm card
export interface TPMMachineCardProps {
  machineId: string
  machineName: string
  location: string
  batch: string
  lastScanTime: string
  pmStatus: 'Pending' | 'Completed' | 'Overdue'
  onViewDetails: () => void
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

// export interface TPMFactorySummaryProps {
//   totalMachines: number
//   completedToday: number
//   dueToday: number
//   overdue: number
//   breakdownsToday: number
//   monthlyCompletionPercentage: number
//   machineData: MachineRow[]   // ← was `any`, now properly typed
//   searchQuery: string          // ← was `any`
//   setSearchQuery: (q: string) => void  // ← was `any`
// }

// tpmcoustom table 
export interface TPMMachineTableProps {
  machines: TPMMachine[]
  onViewDetails: (machine: TPMMachine) => void
}

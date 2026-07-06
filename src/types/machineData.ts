export interface MachineRow {
  id: string
  slNo: string
  barcode: string
  organization: string
  mcId: string
  mcName: string
  mcEntryDateTime: string
  machineType: string
  specialization: string
  model: string
  make: string
  location: string
  manufactured: string
  machineTypeSelected?: boolean
  makeSelected?: boolean
  isNew?: boolean 
}

export interface MachineDataTabProps {
  onTabChange?: (tab: string) => void
}


// thehook 
export interface DropdownOption {
    label: string
    value: string
}

// master creation data
import type { DropdownOption } from '../../../types/dropdown'

export interface Column {
  key: string
  label: string
  editable: boolean
  type?: 'text' | 'select'
  options?: DropdownOption[]
  loading?: boolean
}
export interface MasterTableProps<T extends MasterRow> {
  title: string
  columns: Column[]
  data: T[]
  editableId: string | null
  onEdit: (id: string) => void
  onDelete: (id: string) => void
  onLogout: (id: string) => void
  onFieldChange: (id: string, field: string, value: string) => void
  actions?: { type: 'edit' | 'delete' | 'logout' }[]
  rowErrors?: Record<string, Record<string, string>>
}

// master type file  for the config file

export interface MasterAction {
  type: 'edit' | 'delete' | 'logout'
}

export interface MasterRow {
  id: string
  slNo: string
  [key: string]: unknown
}

export interface MasterConfig {
  title: string
  fieldMap?: Record<string, MasterApiField>
  createMap?: Record<string, MasterApiField>
  updateMap?: Record<string, MasterApiField>
  columns: Column[]
  initialData: MasterRow[]
  getNewRow: () => MasterRow
  actions?: MasterAction[]
  transforms?: Record<string, (v: string) => string>
}

// table  dummy data types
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
  manufactured: string
  machineTypeSelected?: boolean
  makeSelected?: boolean
}

import type { MasterKey } from '../../../api/ApiServices'
import type { MasterApiField } from '../../../api/apiTypes'

// the hooks
export interface UseMasterDataProps<T extends MasterRow> {
  initialData: T[]
  masterKey?: MasterKey
  fieldMap?: Record<string, MasterApiField>
  createMap?: Record<string, MasterApiField>
  updateMap?: Record<string, MasterApiField>
  transforms?: Record<string, (v: string) => string>
}

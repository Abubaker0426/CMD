// master creation data
export interface Column {
  key: string
  label: string
  editable: boolean
  type?: 'text' | 'select'
  options?: string[]
}
export interface MasterTableProps<T> {
  title: string
  columns: any[]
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

export interface ApiConfig {
  GET_ALL?: string
  CREATE?: string
  UPDATE?: (id: string) => string
  DELETE?: (id: string) => string
  LOGOUT?: string
}

export interface MasterConfig {
  title: string
  apiConfig?: ApiConfig
  fieldMap?: Record<string, string>
  createMap?: Record<string, string>
  updateMap?: Record<string, string>
  columns: {
    key: string
    label: string
    editable?: boolean
  }[]
  initialData: any[]
  getNewRow: () => any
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

export interface McTypeRow {
  id: string
  slNo: string
  mcType: string
}

export interface McMakeRow {
  id: string
  slNo: string
  mcMake: string
}

export interface OrganisationRow {
  id: string
  slNo: string
  organisation: string
}

export interface LocationRow {
  id: string
  slNo: string
  location: string
}

export interface DetailsRow {
  id: string
  slNo: string
  details: string
}
export interface ReasonRow {
  id: string
  slNo: string
  reason: string
}

export interface SpecializationRow {
  id: string
  slNo: string
  specialization: string
}

export interface UserRow {
  id: string
  slNo: string
  user: string
  contact: string
  password: string
  designation: string
  location: string
  userType: string
}



// the hooks
export interface UseMasterDataProps<T> {
  initialData: T[]
  /** Pass a typed MasterKey to route all API calls through ApiServices. */
  masterKey?: import('../api/ApiServices').MasterKey
  // apiConfig?: ApiConfig
  // fieldMap: { frontendKey: 'backendKey' } — used for GET mapping
  fieldMap?: Record<string, string>
  // createMap: { frontendKey: 'backendKey' } — used for POST payload (if different from fieldMap)
  createMap?: Record<string, string>
  // updateMap: { frontendKey: 'backendKey' } — used for PUT payload (if different from fieldMap)
  updateMap?: Record<string, string>
  transforms?: Record<string, (v: string) => string>
}

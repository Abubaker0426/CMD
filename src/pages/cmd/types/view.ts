// the hooks
export interface ViewDataItem {
  [key: string]: unknown
  slNo: string
  qrCode: string
  detail: string
  specialization: string
  machineType: string
  model: string
  make: string
  manufactured: string
  location: string
  batch: string
  status: string
  org_id: string
}

export interface DropdownOptions {
  organizations: string[]
  locations: string[]
  // details: string[];
  status: string[]
  specializations: string[]
}

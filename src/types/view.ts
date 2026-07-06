// View table data

export interface ViewMachineData {
  id: string
  slNo: string
  machineType: string
  model: string
  make: string
  manufactured: string
  qrCode: string
  location: string
  batch: string
  status: 'running' | 'idle' | 'breakdown'
  breakdownMins?: string
  detail: string
  specialization: string
  org_id: string
}


// the hooks
export interface ViewDataItem {
  slNo: string;
  qrCode: string;
  detail: string;
  specialization: string;
  machineType: string;
  model: string;
  make: string;
  manufactured: string;
  location: string;
  batch: string;
  status: string;
  org_id: string;
}

export interface DropdownOptions {
  organizations: string[];
  locations: string[];
  // details: string[];
  status: string[];
  specializations: string[];
}

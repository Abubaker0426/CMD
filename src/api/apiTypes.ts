export type ApiId = number | string
export type ApiScalar = boolean | number | string | null

export interface ApiListEnvelope<T> {
  data?: T[]
  count?: number
  message?: string
}

export type ApiListResponse<T> = ApiListEnvelope<T> | T[]

export interface ApiMutationResponse {
  message?: string
  machine_code?: string | number
}

export interface MachineApiRow {
  id: ApiId
  barcode?: string | null
  organization_name?: string | null
  machine_code?: ApiId | null
  machine_name?: string | null
  entry_datetime?: string | null
  machine_type?: string | null
  specialization?: string | null
  machine_model?: string | null
  machine_make?: string | null
  location?: string | null
  manufactured_date?: string | null
}

export interface MachineDropdownApiRow {
  id?: ApiId
  org_name?: string | null
  type_name?: string | null
  specialization?: string | null
  location_name?: string | null
}

export interface ViewDataApiRow {
  barcode?: string | null
  qrCode?: string | null
  details?: string | null
  detail?: string | null
  specialization?: string | null
  machine_type?: string | null
  machineType?: string | null
  machine_model?: string | null
  model?: string | null
  machine_make?: string | null
  make?: string | null
  manufactured_date?: string | null
  manufactured?: string | null
  location?: string | null
  batch_id?: string | null
  batch?: string | null
  machine_status?: string | null
  status?: string | null
  org_id?: string | null
}

export interface WarehouseApiRow {
  machine_code?: ApiId | null
  machine_id?: ApiId | null
  machine_name?: string | null
  location_name?: string | null
  batch_id?: string | null
  factory_in_date?: string | null
  batch_entry_date?: string | null
  batch_exit_date?: string | null
  factory_out_date?: string | null
}

export interface RaisedTicketApiRow {
  ticket_id: ApiId
  ticket_no?: string | null
  raised_by_id?: ApiId | null
  raised_by_name?: string | null
  machine_code?: string | null
  machine_name?: string | null
  location?: string | null
  ticket_raised_time?: string | null
  batchid?: string | null
}

export interface CompletedTicketApiRow {
  raised_by_id?: ApiId | null
  raised_by_name?: string | null
  attended_by_id?: ApiId | null
  attended_by_name?: string | null
  status?: string | null
  attended_at?: string | null
  location_name?: string | null
  batch_id?: string | null
  machine_id?: ApiId | null
  machine_name?: string | null
}

export interface PendingTicketApiRow {
  ticket_id: ApiId
  ticket_no?: string | null
  raised_by_name?: string | null
  raisedId?: ApiId | null
  attendedId?: ApiId | null
  attended_by_name?: string | null
  machine_name?: string | null
  machineId?: ApiId | null
  machine_model?: string | null
  location_name?: string | null
  batch_id?: string | null
  raised_at?: string | null
  ticket_status?: string | null
}

export interface NotAttendedTicketApiRow {
  ticket_id: ApiId
  ticket_no?: string | null
  raised_by_id?: ApiId | null
  raised_by_name?: string | null
  machine_id?: ApiId | null
  machine_name?: string | null
  machine_model?: string | null
  location_name?: string | null
  batch_id?: string | null
  raised_at?: string | null
}

export interface TechnicianApiRow {
  user_id: ApiId
  name?: string | null
  device_token?: string | null
}

export interface TpmApiRow {
  machine_id: ApiId
  machine_name?: string | null
  location_name?: string | null
  batch_id?: string | null
  last_maintenance_date?: string | null
  remarks?: string | null
  performed_by?: ApiId | null
  status?: string | null
  task_name?: string | null
  tasks_completed?: number | string | null
  estimated_seconds?: number | string | null
  time_taken_seconds?: number | string | null
  performed_at?: string | null
  efficiency?: number | string | null
}

export interface MasterApiRow {
  id?: ApiId
  type_name?: string | number | null
  make_name?: string | number | null
  org_name?: string | number | null
  location_name?: string | number | null
  specialization?: string | number | null
  details?: string | number | null
  reason?: string | number | null
  maintenance_type?: string | number | null
  task_name?: string | number | null
  estimated_seconds?: string | number | null
  status?: string | number | null
  name?: string | number | null
  username?: string | number | null
  password?: string | number | null
  password_hash?: string | number | null
  contact?: string | number | null
  designation?: string | number | null
  user_type?: string | number | null
}

export type MasterApiField = Exclude<keyof MasterApiRow, 'id'>
export type MasterApiPayload = Record<string, boolean | number | string | null>

export function getApiList<T>(response: ApiListResponse<T>): T[] {
  return Array.isArray(response) ? response : (response.data ?? [])
}

export function toApiString(value: ApiScalar | undefined, fallback = ''): string {
  return value == null ? fallback : String(value)
}

export function toApiNumber(value: ApiId | null | undefined, fallback = 0): number {
  if (value == null || value === '') return fallback
  const parsed = Number(value)
  return Number.isFinite(parsed) ? parsed : fallback
}

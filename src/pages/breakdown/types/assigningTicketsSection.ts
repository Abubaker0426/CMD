export interface PendingTicket {
  sno?: number
  ticket_id: number
  ticket_no: string
  raisedId: string
  raised_by_name: string
  attendedId: string
  attended_by_name: string | null
  machine_name: string
  machineId: string
  machine_model: string
  location_name: string
  batch_id: string
  raised_at: string
  ticket_status: string
}

export interface NotAttendedTicket {
  sno?: number
  ticket_id: number
  ticket_no: string
  raised_by_id: number
  raised_by_name: string
  machine_id: number
  machine_name: string
  machine_model: string
  location_name: string
  batch_id: string
  raised_at: string
}

import { type PendingDropdownOptions } from './pendingTicket'
import { type NotAttendedDropdownOptions } from './notAttendedTicket'
import { type ReplacementTicket } from './replacementTicket'
export interface AssigningTicketsSectionProps {
  // Pending
  pendingTickets: PendingTicket[]
  pendingLoading?: boolean
  pendingError?: string | null
  pendingDropdownOptions: PendingDropdownOptions
  pendingSelectedLocation: string
  pendingSelectedBatch: string
  onPendingLocationChange: (value: string) => void
  onPendingBatchChange: (value: string) => void
  // Not Attended
  notAttendedTickets: NotAttendedTicket[]
  notAttendedLoading?: boolean
  notAttendedError?: string | null
  notAttendedDropdownOptions: NotAttendedDropdownOptions
  notAttendedSelectedLocation: string
  notAttendedSelectedBatch: string
  onNotAttendedLocationChange: (value: string) => void
  onNotAttendedBatchChange: (value: string) => void
  // Replacement
  replacementTickets: ReplacementTicket[]
  replacementLoading?: boolean
  // Actions
  onAssignPending: (ticketId: string, technicianId: string, notes?: string) => Promise<void>
  onAssignNotAttended: (ticketId: string, technicianId: string, notes?: string) => Promise<void>
  onApproveReplacement: (ticketId: string, replacementMachineId: string) => Promise<void>
  // re-load
  onReloadPending: () => Promise<void>
  onReloadNotAttended: () => Promise<void>
}
// the hooks type
export interface AssignTicketPayload {
  ticketId: string
  technicianId: string
  assignmentType: 'pending' | 'not_attended'
}
export interface UseAssignTicketProps {
  onSuccess?: () => Promise<void> | void
}

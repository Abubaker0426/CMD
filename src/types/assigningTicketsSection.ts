export interface PendingTicket {
    sno?: number
    ticket_id: number
    ticket_no: string
    raised_by_name: string
    attended_by_name: string | null
    machine_name: string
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

// export interface ReplacementTicket {
//   ticketId: string
//   machine: string
//   location: string
//   batch: string
//   condition: string
// }

// export interface AssigningTicketsSectionProps {
//   pendingTickets: PendingTicket[]
//   notAttendedTickets: NotAttendedTicket[]
//   replacementTickets: ReplacementTicket[]
//   onAssign: (ticketId: string) => void
//   onReassign: (ticketId: string) => void
//   onApprove: (ticketId: string, type: string) => void
//   onAssignVendor: (ticketId: string) => void
//   onSubmitAssign: (payload: any) => void
// }


import { PendingDropdownOptions } from './pendingTicket'
import { NotAttendedDropdownOptions } from './notAttendedTicket'
export interface AssigningTicketsSectionProps {
    // Pending
    pendingTickets: any[]
    pendingLoading?: boolean
    pendingDropdownOptions: PendingDropdownOptions
    pendingSelectedLocation: string
    pendingSelectedBatch: string
    onPendingLocationChange: (value: string) => void
    onPendingBatchChange: (value: string) => void
    // Not Attended
    notAttendedTickets: any[]
    notAttendedLoading?: boolean
    notAttendedDropdownOptions: NotAttendedDropdownOptions
    notAttendedSelectedLocation: string
    notAttendedSelectedBatch: string
    onNotAttendedLocationChange: (value: string) => void
    onNotAttendedBatchChange: (value: string) => void
    // Replacement
    replacementTickets: any[]
    replacementLoading?: boolean
    // Actions
    onAssignPending: (
        ticketId: string,
        technicianId: string,
        notes?: string
    ) => Promise<void>
    onAssignNotAttended: (
        ticketId: string,
        technicianId: string,
        notes?: string
    ) => Promise<void>
    onApproveReplacement: (
        ticketId: string,
        replacementMachineId: string
    ) => Promise<void>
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
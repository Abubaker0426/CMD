import { type NotAttendedTicket } from './assigningTicketsSection'

export interface NotAttendedTicketsTableProps {
  tickets: NotAttendedTicket[]
  loading?: boolean
  emptyMessage?: string
  onAssignClick: (ticketId: string) => void
}

// the hook
export interface NotAttendedDropdownOptions {
  locations: string[]
  batches: string[]
}

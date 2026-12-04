import { type PendingTicket } from './assigningTicketsSection'

export interface PendingTicketsTableProps {
  tickets: PendingTicket[]
  loading?: boolean
  emptyMessage?: string
  onAssignClick: (ticketId: string) => void
}

// for hooks
export interface PendingDropdownOptions {
  locations: string[]
  batches: string[]
}

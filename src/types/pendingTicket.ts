export interface PendingTicket {
  sno?: number
  raisedId: string
  raisedBy: string
  machineId: string
  machine: string
  attendedId: string
  attendedBy: string
  location: string
  batch: string
  date: string
}

export interface PendingTicketsTableProps {
  tickets: PendingTicket[]
  loading?: boolean
  onAssignClick: (ticketId: string) => void
}

// for hooks 
export interface PendingDropdownOptions {
    locations: string[]
    batches: string[]
}

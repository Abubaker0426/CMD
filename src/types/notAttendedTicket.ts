 export interface NotAttendedTicket {
  sno?: number
  raisedId: string
  raisedBy: string
  raisedByRole: string
  machineId: string
  machineName: string
  location: string
  batch: string
  raisedDateTime: string
}

export interface NotAttendedTicketsTableProps {
  tickets: NotAttendedTicket[]
  loading?: boolean
  onAssignClick: (ticketId: string) => void
}

// the hook
export interface NotAttendedDropdownOptions {
    locations: string[]
    batches: string[]
}

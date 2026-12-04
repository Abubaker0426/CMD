// export interface CompletedTicket {
//   raisedId: string
//   machineId: string
//   machineName: string
//   location: string
//   batch: string
//   raisedBy: string
//   raisedByRole: string
//   completedDateTime: string
//   attendedBy: string
//   attendedId: string
//   status: 'Completed' | 'In Progress'
// }

// export interface CompletedTicketsTableProps {
//   tickets: CompletedTicket[]
// }

export interface CompletedTicket {
  raised_by_id: number
  raised_by_name: string
  attended_by_id: number
  attended_by_name: string
  status: string
  attended_at: string
  location_name: string
  batch_id: string
  machine_id: number
  machine_name: string
}

export interface CompletedTicketsTableProps {
  tickets: CompletedTicket[]
}

// the hook
export interface CompletedTicketDropdownOptions {
  locations: string[]
  batches: string[]
}

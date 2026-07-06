export interface ReplacementTicket {
  sno?: number
  ticketId: string
  machine: string
  location: string
  batch: string
  condition: string
}

export interface ReplacementTicketsTableProps {
  tickets: ReplacementTicket[]
  onApprove: (ticketId: string, replacementMachineId: string) => Promise<void> | void
  loading?: boolean
}
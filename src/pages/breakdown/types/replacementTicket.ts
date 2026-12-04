export interface ReplacementTicket {
  sno?: number
  ticketId: string
  machine: string
  location: string
  batch: string
  condition?: string
  [key: string]: unknown
}

export interface ReplacementTicketsTableProps {
  tickets: ReplacementTicket[]
  onApprove: (ticketId: string, replacementMachineId: string) => Promise<void> | void
  loading?: boolean
}



export interface RaisedTicket {
  ticket_id: number
  ticket_no: string
  raised_by_id: number
  raised_by_name: string
  machine_code: string
  machine_name: string
  location: string
  ticket_raised_time: string
  batchid: string
}

export interface RaisedTicketsTableProps {
  tickets: RaisedTicket[]
}
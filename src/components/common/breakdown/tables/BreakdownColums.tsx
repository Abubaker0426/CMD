import { Button } from '../../../ui/button'
import { type ColumnDef } from '../../../custom/CustomTable'
//  prnding  Tickets Table columns
export const getPendingColumns = (onAssignClick: (ticketId: string) => void): ColumnDef[] => [
  { key: 'sno', header: 'S.No', type: 'text' },
  { key: 'ticket_id', header: 'Ticket ID', type: 'text' },
  { key: 'ticket_no', header: 'Ticket No', type: 'text' },
  { key: 'raisedId', header: 'Raised ID', type: 'text' },
  { key: 'raised_by_name', header: 'Raised By', type: 'text' },
  { key: 'machineId', header: 'Machine ID', type: 'text' },
  { key: 'machine_name', header: 'Machine Name', type: 'text' },
  { key: 'attendedId', header: 'Attended ID', type: 'text' },
  { key: 'attended_by_name', header: 'Attended By', type: 'text' },
  { key: 'location_name', header: 'Location', type: 'text' },
  { key: 'batch_id', header: 'Batch', type: 'text' },
  // { key: 'raised_at', header: 'Raised Date & Time', type: 'text' },
  // its formating the time form UTC to normal
  {
    key: 'raised_at',
    header: 'Raised Date & Time',
    type: 'text',
    render: (value) => <span className="text-sm">{new Date(String(value)).toLocaleString()}</span>,
  },
  {
    key: 'actions',
    header: 'Action',
    type: 'text',

    render: (_, row) => (
      <Button
        onClick={() => onAssignClick(String(row.ticket_id))}
        className="bg-orange-600 hover:bg-orange-700 text-white px-3 py-1 rounded text-sm"
      >
        Reassign
      </Button>
    ),
  },
]

// Not Attened Tickets Table columns
export const getNotAttendedColumns = (onAssignClick: (ticketId: string) => void): ColumnDef[] => [
  { key: 'sno', header: 'S.No', type: 'text' },
  { key: 'ticket_id', header: 'Ticket ID', type: 'text' },
  { key: 'ticket_no', header: 'Ticket No', type: 'text' },
  { key: 'raised_by_id', header: 'Raised ID', type: 'text' },
  { key: 'raised_by_name', header: 'Raised By', type: 'text' },
  { key: 'machine_id', header: 'M/C ID', type: 'text' },
  { key: 'machine_name', header: 'M/C Name', type: 'text' },
  { key: 'location_name', header: 'Location', type: 'text' },
  { key: 'batch_id', header: 'Batch', type: 'text' },
  // { key: 'raised_at', header: 'Raised Date & Time', type: 'text' },
  // its formating the time form UTC to normal
  {
    key: 'raised_at',
    header: 'Raised Date & Time',
    type: 'text',
    render: (value) => <span className="text-sm">{new Date(String(value)).toLocaleString()}</span>,
  },
  {
    key: 'action',
    header: 'Action',
    type: 'text',
    render: (_, row) => (
      <Button
        onClick={() => onAssignClick(String(row.ticket_id))}
        className="bg-blue-600 hover:bg-blue-700 text-white"
      >
        Assign
      </Button>
    ),
  },
]

//  replace meachine
export const getReplacementColumns = (
  onApproveClick: (ticketId: string) => void,
  approving: boolean,
  approvingTicketId: string | null
): ColumnDef[] => [
  { key: 'sno', header: 'S.No', type: 'text' },
  { key: 'ticketId', header: 'Machine ID', type: 'text' },
  { key: 'machine', header: 'Machine Name', type: 'text' },
  { key: 'requestedBy', header: 'Requested By', type: 'text' },
  { key: 'partrequested', header: 'Part Requested', type: 'text' },
  { key: 'partCount', header: 'Part Count', type: 'text' },
  { key: 'location', header: 'Location', type: 'text' },
  { key: 'batch', header: 'Batch', type: 'text' },
  { key: 'status', header: 'Status', type: 'text' },
  { key: 'date', header: 'Date', type: 'text' },
  {
    key: 'action',
    header: 'Action',
    type: 'text',
    render: (_, row) => {
      const ticketId = String(row.ticketId ?? '')
      const isApproving = approving && approvingTicketId === ticketId

      return (
        <Button
          onClick={() => onApproveClick(ticketId)}
          className="rounded bg-teal-600 px-3 py-1 text-sm text-white hover:bg-teal-700"
          disabled={approving}
        >
          {isApproving ? 'Approving...' : 'Approve'}
        </Button>
      )
    },
  },
]

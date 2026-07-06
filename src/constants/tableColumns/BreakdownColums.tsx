import { Button } from '../../components/ui/button'
import { ColumnDef } from '../../components/custom/CustomTable'
//  prnding  Tickets Table columns 
export const getPendingColumns = (onAssignClick: (ticketId: string) => void): ColumnDef[] => [
    { key: 'sno', header: 'S.No', type: 'text' },
    { key: 'ticket_id', header: 'Ticket ID', type: 'text', },
    { key: 'ticket_no', header: 'Ticket No', type: 'text', },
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
        key: 'raised_at', header: 'Raised Date & Time', type: 'text',
        render: (value) => <span className="text-sm">{new Date(value).toLocaleString()}</span>,
    },
    {
        key: 'actions',
        header: 'Action',
        type: 'text',

        render: (_, row) => (
            <Button
                onClick={() => onAssignClick(row.ticket_id)}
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
    { key: 'ticket_id', header: 'Ticket ID', type: 'text', },
    { key: 'ticket_no', header: 'Ticket No', type: 'text', },
    { key: 'raised_by_id', header: 'Raised ID', type: 'text' },
    { key: 'raised_by_name', header: 'Raised By', type: 'text' },
    { key: 'machine_id', header: 'M/C ID', type: 'text' },
    { key: 'machine_name', header: 'M/C Name', type: 'text' },
    { key: 'location_name', header: 'Location', type: 'text' },
    { key: 'batch_id', header: 'Batch', type: 'text' },
    // { key: 'raised_at', header: 'Raised Date & Time', type: 'text' },
    // its formating the time form UTC to normal
    {
        key: 'raised_at', header: 'Raised Date & Time', type: 'text',
        render: (value) => <span className="text-sm">{new Date(value).toLocaleString()}</span>,
    },
    {
        key: 'action', header: 'Action', type: 'text',
        render: (_, row) => (
            <Button onClick={() => onAssignClick(row.ticket_id)}
                className="bg-blue-600 hover:bg-blue-700 text-white"  >
                Assign
            </Button>
        ),
    },
]



import CustomTable, { type ColumnDef } from '../../custom/CustomTable'
import { type CompletedTicketsTableProps } from '../../../pages/breakdown/types/completedTickets'
import { EmptyState } from '../../ui/EmptyState'

// ── Status badge ───────────────────────────────────────────────────────────
const getStatusBadge = (status: string) => {
  switch (status) {
    case 'IN_PROGRESS':
      return 'bg-yellow-100 text-yellow-700'
    case 'COMPLETED':
      return 'text-green-600 bg-green-50'
    default:
      return 'bg-gray-100 text-gray-700'
  }
}

const formatStatus = (status: string) => {
  switch (status) {
    case 'IN_PROGRESS':
      return 'In Progress'
    case 'COMPLETED':
      return 'Completed'
    default:
      return status
  }
}

const columns: ColumnDef[] = [
  { key: 'sno', header: 'S.No', type: 'text' },
  {
    key: 'raised_by_name',
    header: 'Raised By',
    type: 'text',
    render: (_, row) => (
      <>
        <p className="text-gray-900">{String(row.raised_by_name ?? '')}</p>
        <p className="text-gray-500 text-sm">ID: {String(row.raised_by_id ?? '')}</p>
      </>
    ),
  },
  { key: 'machine_id', header: 'M/C ID', type: 'text' },
  { key: 'machine_name', header: 'M/C Name', type: 'text' },
  {
    key: 'attended_by_name',
    header: 'Attended By',
    type: 'text',
    render: (_, row) => (
      <>
        <p className="text-gray-900">{String(row.attended_by_name ?? '')}</p>
        <p className="text-gray-500 text-sm">ID: {String(row.attended_by_id ?? '')}</p>
      </>
    ),
  },
  { key: 'location_name', header: 'Location', type: 'text' },
  { key: 'batch_id', header: 'Batch', type: 'text' },
  {
    key: 'status',
    header: 'Status',
    type: 'text',
    render: (value) => (
      <span className={`px-3 py-1 rounded-full text-xs ${getStatusBadge(String(value ?? ''))}`}>
        {formatStatus(String(value ?? ''))}
      </span>
    ),
  },
  {
    key: 'attended_at',
    header: 'Attended Date & Time',
    type: 'text',
    render: (value) => <span>{value ? new Date(String(value)).toLocaleString() : '-'}</span>,
  },
]

export function CompletedTicketsTable({ tickets }: CompletedTicketsTableProps) {
  if (tickets.length === 0) {
    return <EmptyState message="No tickets available." />
  }

  const data = tickets.map((ticket, index) => ({ ...ticket, sno: index + 1 }))

  return <CustomTable data={data} columns={columns} />
}

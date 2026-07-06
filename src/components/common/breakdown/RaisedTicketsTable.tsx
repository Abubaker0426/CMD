import CustomTable, { ColumnDef } from '../../custom/CustomTable'
import { RaisedTicketsTableProps } from '../../../types/raisedTicket' // adjust path as needed

const columns: ColumnDef[] = [
  { key: 'sno',               header: 'S.No',              type: 'text' },
  { key: 'ticket_no',         header: 'Raised ID',         type: 'text' },
  {
    key: 'raised_by_name',
    header: 'Raised By',
    type: 'text',
    render: (_, row) => (
      <>
        <p className="text-gray-900">{row.raised_by_name}</p>
        <p className="text-gray-500 text-sm">ID: {row.raised_by_id}</p>
      </>
    ),
  },
  { key: 'machine_code',      header: 'M/C ID',            type: 'text' },
  { key: 'machine_name',      header: 'M/C Name',          type: 'text' },
  { key: 'location',          header: 'Location',          type: 'text' },
  { key: 'batch_id',           header: 'Batch',             type: 'text' },
  {
    key: 'ticket_raised_time',
    header: 'Raised Date & Time',
    type: 'text',
    render: (value) => <span>{new Date(value).toLocaleString()}</span>,
  },
]

export function RaisedTicketsTable({ tickets }: RaisedTicketsTableProps) {
  const data = tickets.map((ticket, index) => ({ ...ticket, sno: index + 1 }))

  return (
    <>
      <CustomTable data={data} columns={columns} />
      {tickets.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          No raised tickets found.
        </div>
      )}
    </>
  )
}
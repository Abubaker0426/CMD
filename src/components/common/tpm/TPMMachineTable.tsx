import { Button } from '../../ui/button'
import { TPMMachine } from '../../../types/tpm'
import CustomTable, { ColumnDef } from '../../custom/CustomTable'
import  { TPMMachineTableProps } from '../../../types/tpm'

const getStatusColor = (status: string) => {
  switch (status) {
    case 'Completed': return 'text-green-600 bg-green-50'
    case 'Pending': return 'text-yellow-600 bg-yellow-50'
    case 'Overdue': return 'text-red-600 bg-red-50'
    default: return 'text-gray-600 bg-gray-50'
  }
}

export function TPMMachineTable({ machines, onViewDetails }: TPMMachineTableProps) {

  const columns: ColumnDef[] = [
    { key: 'sno', header: 'S.No', type: 'text' },
    { key: 'machineId', header: 'Machine ID', type: 'text' },
    { key: 'machineName', header: 'Machine Name', type: 'text' },
    { key: 'location', header: 'Location', type: 'text' },
    { key: 'line', header: 'Batch', type: 'text' },
    // // its formating the time form UTC to normal
    // toLocaleString --> it will give with time 
    {
      key: 'lastScanTime', header: 'Last Scan', type: 'text',
      render: (value) => <span className="text-sm">{new Date(value).toLocaleDateString()}</span>,
    },
    {
      key: 'pmStatus',
      header: 'Status',
      type: 'text',
      render: (value) => (
        <span className={`px-3 py-1 rounded-full text-xs  ${getStatusColor(value)}`}>
          {value}
        </span>
      ),
    },
    {
      key: 'action',
      header: 'Action',
      type: 'text',
      render: (_, row) => (
        <Button
          onClick={() => onViewDetails(row as TPMMachine)}
          className="bg-blue-500 hover:bg-blue-600 text-white text-xs px-3 py-1"
        >
          View
        </Button>
      ),
    },
  ]

  return (
    <CustomTable
      data={machines.map((m, i) => ({ ...m, sno: i + 1 }))}
      columns={columns}
    />
  )
}


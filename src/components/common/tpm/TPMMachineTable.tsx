import { Button } from '../../ui/button'
import { type TPMMachineTableProps } from '../../../pages/tpm/types/tpm'
import CustomTable, { type ColumnDef } from '../../custom/CustomTable'

const getStatusColor = (status: string) => {
  switch (status) {
    case 'Completed':
      return 'text-green-600 bg-green-50'
    case 'Pending':
      return 'text-yellow-600 bg-yellow-50'
    case 'Overdue':
      return 'text-red-600 bg-red-50'
    default:
      return 'text-gray-600 bg-gray-50'
  }
}

export function TPMMachineTable({ machines, onViewDetails }: TPMMachineTableProps) {
  const machinesById = new Map(machines.map((machine) => [machine.id, machine]))
  const columns: ColumnDef[] = [
    { key: 'sno', header: 'S.No', type: 'text' },
    { key: 'machineId', header: 'Machine ID', type: 'text' },
    { key: 'machineName', header: 'Machine Name', type: 'text' },
    { key: 'location', header: 'Location', type: 'text' },
    { key: 'line', header: 'Batch', type: 'text' },
    // // its formating the time form UTC to normal
    // toLocaleString --> it will give with time
    {
      key: 'lastScanTime',
      header: 'Last Scan',
      type: 'text',
      render: (value) => {
        const dateValue =
          typeof value === 'string' || typeof value === 'number' || value instanceof Date
            ? value
            : ''
        return <span className="text-sm">{new Date(dateValue).toLocaleDateString()}</span>
      },
    },
    {
      key: 'pmStatus',
      header: 'Status',
      type: 'text',
      render: (value) => (
        <span className={`px-3 py-1 rounded-full text-xs  ${getStatusColor(String(value ?? ''))}`}>
          {String(value ?? '')}
        </span>
      ),
    },
    {
      key: 'action',
      header: 'Action',
      type: 'text',
      render: (_, row) => {
        const machine = machinesById.get(String(row.id ?? ''))
        return (
          <Button
            onClick={() => machine && onViewDetails(machine)}
            className="bg-blue-500 hover:bg-blue-600 text-white text-xs px-3 py-1"
            disabled={!machine}
          >
            View
          </Button>
        )
      },
    },
  ]

  return (
    <CustomTable
      data={machines.map((m, i) => ({ ...m, sno: i + 1 }))}
      columns={columns}
      stickyHeaderOffset={68}
    />
  )
}

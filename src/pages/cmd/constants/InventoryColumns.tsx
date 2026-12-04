import { type ColumnDef } from '../../../types/customTable'

export const InventoryColumns: ColumnDef[] = [
  { key: 'sno', header: 'S.No', type: 'text' },
  { key: 'machineId', header: 'M/C ID', type: 'text' },
  { key: 'machineName', header: 'M/C Name', type: 'text' },
  { key: 'location_name', header: 'Location', type: 'text' },
  { key: 'batch', header: 'Batch', type: 'text' },
  { key: 'whEntryDateTime', header: 'WH Entry Date & Time', type: 'text' },
  { key: 'batchEntryDateTime', header: 'Batch Entry Date & Time', type: 'text' },
  {
    key: 'batchExitDateTime',
    header: 'Batch Exit Date & Time',
    type: 'text',
    render: (value: unknown) =>
      value ? (
        <span>{String(value)}</span>
      ) : (
        <span className="text-blue-600 font-medium">In Batch</span>
      ),
  },
  {
    key: 'whExitDateTime',
    header: 'WH Exit Date & Time',
    type: 'text',
    render: (value) =>
      value ? (
        <span>{String(value)}</span>
      ) : (
        <span className="text-blue-600 font-medium">In Warehouse</span>
      ),
  },
]

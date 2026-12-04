import { type ColumnDef } from '../../../types/customTable'

export const ViewColumns: ColumnDef[] = [
  { key: 'slNo', header: 'Sl no', type: 'text' },
  { key: 'qrCode', header: 'M/c QR', type: 'text' },
  // { key: 'detail', header: 'Detail', type: 'text' },
  { key: 'status', header: 'M/C Status', type: 'text' },
  { key: 'specialization', header: 'Specialization', type: 'text' },
  { key: 'machineType', header: 'Machine type', type: 'text' },
  { key: 'model', header: 'M/c model ', type: 'text' },
  { key: 'make', header: 'M/c make', type: 'text' },
  { key: 'manufactured', header: 'Manufactured', type: 'text' },
  { key: 'location', header: 'Locations', type: 'text' },
  { key: 'batch', header: 'Batch', type: 'text' },
]

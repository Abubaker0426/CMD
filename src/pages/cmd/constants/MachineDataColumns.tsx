import { type ColumnDef } from '../../../components/custom/CustomTable'

export const MachineDataColumns: ColumnDef[] = [
  { key: 'slNo', header: 'SlNo', type: 'text' },
  // { key: 'barcode', header: 'Barcode', type: 'input', placeholder: 'Enter Barcode' },
  { key: 'barcode', header: 'QR code', type: 'text' },
  {
    key: 'organization',
    header: 'Organization',
    type: 'dropdown',
    placeholder: 'Organization',
    options: [
      { label: 'ID', value: 'ID' },
      { label: 'BD', value: 'BD' },
    ],
  },
  // { key: 'mcId', header: 'M/C ID', type: 'text',  },
  { key: 'mcId', header: ' Item Code', type: 'input', placeholder: 'Enter Item Code' },
  { key: 'mcName', header: 'M/C Name', type: 'input', placeholder: 'Enter M/C Name' },
  {
    key: 'machineType',
    header: 'Machine Type',
    type: 'dropdown',
    placeholder: 'Machine Type',
    options: [
      { label: 'Drilling Machine', value: 'Drilling Machine' },
      { label: 'Cutting Machine', value: 'Cutting Machine' },
      { label: 'Milling Machine', value: 'Milling Machine' },
      { label: 'Grinding Machine', value: 'Grinding Machine' },
    ],
  },
  {
    key: 'specialization',
    header: 'Specialization',
    type: 'dropdown',
    placeholder: 'Specialization',
    options: [
      { label: 'Drilling Machine', value: 'Drilling Machine' },
      { label: 'Cutting Machine', value: 'Cutting Machine' },
      { label: 'Milling Machine', value: 'Milling Machine' },
      { label: 'Grinding Machine', value: 'Grinding Machine' },
    ],
  },
  { key: 'model', header: 'M/c Model', type: 'input', placeholder: 'Enter Model' },
  { key: 'make', header: 'M/c make', type: 'input', placeholder: 'Enter make' },
  // { key: 'make', header: 'M/c Make', type: 'dropdown', placeholder: 'Make',
  //   options: [
  //     { label: 'Bosch', value: 'Bosch' },
  //     { label: 'Siemens', value: 'Siemens' },
  //     { label: 'Makita', value: 'Makita' },
  //     { label: 'DeWalt', value: 'DeWalt' },
  //   ],
  // },
  { key: 'manufactured', header: 'Purchase Date', type: 'input', placeholder: 'Enter Year' },
  { key: 'location', header: 'Location', type: 'dropdown', placeholder: 'Location' },
  // { key: 'mcEntryDateTime', header: 'M/C Entry Date & Time', type: 'input', placeholder: 'YYYY-MM-DD HH:MM AM/PM' },
  { key: 'actions', header: 'Actions', type: 'actions' },
]

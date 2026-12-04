import type { ColumnDef } from '../../../types/customTable'
import type { DCReportColumnOptions } from '../types/dc-roport'

export const createDCReportColumns = ({
  transfers,
  selectedRows,
  handleSelectAll,
  renderTypedInput,
  fromLocations,
  toLocations,
  dropdownOptions,
}: DCReportColumnOptions): ColumnDef[] => [
  {
    key: 'select',
    header: 'Select',
    type: 'checkbox',
    headerRender: () => (
      <input
        type="checkbox"
        checked={transfers.length > 0 && selectedRows.length === transfers.length}
        onChange={(event) => handleSelectAll(event.target.checked)}
        aria-label="Select all transfers"
        className="h-4 w-4 cursor-pointer accent-blue-600"
      />
    ),
  },
  {
    key: 'sno',
    header: 'S.No',
    type: 'text',
    render: (_, row) => <span>{String(row.sno ?? '')}</span>,
  },
  { key: 'itemCode', header: 'Item Code/MC ID', type: 'input', placeholder: 'Item code' },
  { key: 'description', header: 'Description', type: 'input', placeholder: 'Description' },
  // { key: 'quantityTransferred', header: 'Quantity Transferred', type: 'text', render: (_, row) => renderTypedInput(row.id, 'quantityTransferred', 'number') },
  {
    key: 'quantityTransferred',
    header: 'Quantity Transferred',
    type: 'input',
    placeholder: 'Quantity Transferred',
  },
  {
    key: 'transferDate',
    header: 'Transfer Date',
    type: 'text',
    render: (_, row) => renderTypedInput(String(row.id ?? ''), 'transferDate', 'date'),
  },
  {
    key: 'fromLocation',
    header: 'From Location',
    type: 'dropdown',
    placeholder: 'Select location',
    options: dropdownOptions(fromLocations),
  },
  {
    key: 'toLocation',
    header: 'To Location',
    type: 'dropdown',
    placeholder: 'Select location',
    options: dropdownOptions(toLocations),
  },
  {
    key: 'requiredBy',
    header: 'Required By',
    type: 'text',
    render: (_, row) => renderTypedInput(String(row.id ?? ''), 'requiredBy', 'date'),
  },
  { key: 'transferNo', header: 'Transfer No.', type: 'input', placeholder: 'Transfer No.' },
  { key: 'tinNo', header: 'Tin No', type: 'input', placeholder: 'Tin No' },
  { key: 'actions', header: 'Action', type: 'actions' },
]

export interface TransferRow {
  id: string
  transferNo: string
  transferDate: string
  fromLocation: string
  toLocation: string
  description: string
  requiredBy: string
  itemCode: string
  quantityTransferred: string
  tinNo: string
}

type TypedInputField = 'transferDate' | 'requiredBy' | 'quantityTransferred'
type TypedInputType = 'date' | 'number'
export interface DCReportColumnOptions {
  transfers: TransferRow[]
  selectedRows: string[]
  handleSelectAll: (checked: boolean) => void
  renderTypedInput: (rowId: string, field: TypedInputField, type: TypedInputType) => React.ReactNode
  fromLocations: string[]
  toLocations: string[]
  dropdownOptions: (values: string[]) => { label: string; value: string }[]
}

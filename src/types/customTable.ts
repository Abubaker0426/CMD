export type ColumnType = 'text' | 'input' | 'dropdown' | 'checkbox' | 'actions'
export interface DropdownOption {
  label: string
  value: string
}
export interface ColumnDef {
  key: string
  header: string
  type: ColumnType
  options?: DropdownOption[]
  placeholder?: string
  width?: string
  render?: (value: unknown, row: Record<string, unknown>) => React.ReactNode
  headerRender?: () => React.ReactNode
}

export interface CustomTableProps<Row extends object = object> {
  data: Row[]
  columns: ColumnDef[]
  stickyHeaderOffset?: number
  dropdownContentZIndex?: number
  selectedRows?: string[]
  editableRowId?: string | null
  onFieldChange?: (rowId: string, key: string, value: string) => void
  onEdit?: (id: string) => void
  onDelete?: (id: string) => void
  onRowSelect?: (rowId: string, checked: boolean) => void
  /** Per-row field validation errors: rowId → fieldKey → errorMessage */
  rowErrors?: Record<string, Record<string, string>>
}

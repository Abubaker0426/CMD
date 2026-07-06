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
  render?: (value: any, row: any) => React.ReactNode
  headerRender?: () => React.ReactNode
}

export interface CustomTableProps {
  data: any[]
  columns: ColumnDef[]
  selectedRows?: string[]
  editableRowId?: string | null
  onFieldChange?: (rowId: string, key: string, value: string) => void
  onEdit?: (id: string) => void
  onDelete?: (id: string) => void
  onRowSelect?: (rowId: string, checked: boolean) => void
}

import React from 'react'
import { Checkbox } from '../ui/checkbox'
import { Pencil, Trash2 } from 'lucide-react'
import { CustomDropdown } from './CustomDropdown'
import {
  type ColumnType,
  type DropdownOption,
  type CustomTableProps,
} from '../../types/customTable'
import { FieldError } from '../ui/FieldError'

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

export default function CustomTable<Row extends object>({
  data,
  columns,
  stickyHeaderOffset = 0,
  dropdownContentZIndex,
  selectedRows = [],
  editableRowId = null,
  onFieldChange,
  onEdit,
  onDelete,
  onRowSelect,
  rowErrors = {},
}: CustomTableProps<Row>) {
  return (
    <div className="border border-gray-200 rounded-lg">
      <table className="w-full bg-white">
        {/* HEADER */}
        <thead>
          <tr className="bg-gray-50 border-b border-gray-200">
            {columns.map((col) => (
              <th
                key={col.key}
                style={{ top: stickyHeaderOffset, zIndex: 20 }}
                className={`sticky z-20 border-b border-gray-200 bg-gray-50 px-4 py-3 text-left text-gray-700 font-medium text-sm shadow-sm ${col.width ?? ''}`}
              >
                {col.headerRender ? col.headerRender() : col.header}
              </th>
            ))}
          </tr>
        </thead>

        {/* BODY */}
        <tbody>
          {data.map((row, index) => {
            const rowData = row as Record<string, unknown>
            const rowId = String(
              rowData.id ?? rowData.ticket_id ?? rowData.ticketId ?? rowData.sno ?? index
            )
            const isEditable = editableRowId === rowId
            return (
              <tr
                key={rowId}
                className="border-b border-gray-200 hover:bg-gray-50 transition-colors"
              >
                {columns.map((col) => (
                  <td key={col.key} className="px-4 py-3">
                    {/* CUSTOM RENDER */}
                    {col.render ? (
                      col.render(rowData[col.key], rowData)
                    ) : (
                      <>
                        {/* CHECKBOX */}
                        {col.type === 'checkbox' && (
                          <Checkbox
                            checked={selectedRows.includes(rowId)}
                            onCheckedChange={(checked) => onRowSelect?.(rowId, checked === true)}
                          />
                        )}
                        {/* TEXT */}
                        {col.type === 'text' && (
                          <span className="text-gray-700 text-sm">
                            {String(rowData[col.key] ?? '')}
                          </span>
                        )}

                        {/* INPUT */}
                        {col.type === 'input' && (
                          <>
                            <input
                              value={String(rowData[col.key] ?? '')}
                              disabled={!isEditable}
                              placeholder={col.placeholder ?? ''}
                              onChange={(e) => onFieldChange?.(rowId, col.key, e.target.value)}
                              aria-invalid={Boolean(rowErrors[rowId]?.[col.key])}
                              // i have add the constent width removed the w-full -> full because its getting small
                              className={`w-32 px-3 py-1.5 text-sm border rounded-md
                              focus:outline-none focus:ring-2 focus:ring-blue-400
                              ${rowErrors[rowId]?.[col.key] ? 'border-red-400' : 'border-gray-300'}
                              ${
                                !isEditable
                                  ? 'bg-gray-50 text-gray-500 cursor-not-allowed'
                                  : 'bg-white text-gray-800'
                              }`}
                            />
                            <FieldError message={rowErrors[rowId]?.[col.key]} />
                          </>
                        )}

                        {/* DROPDOWN */}

                        {col.type === 'dropdown' && (
                          // <div className="w-40">
                          <div style={{ width: '120px' }}>
                            <CustomDropdown
                              value={String(rowData[col.key] ?? '')}
                              onValueChange={(value) => onFieldChange?.(rowId, col.key, value)}
                              dummyOptions={col.options ?? []}
                              useDummyData
                              contentZIndex={dropdownContentZIndex}
                              placeholder={col.placeholder ?? 'Select'}
                              triggerClassName={`w-full${rowErrors[rowId]?.[col.key] ? ' border-red-400 ring-1 ring-red-400' : ''}`}
                              disabled={!isEditable} // ← this was already there, make sure your CustomDropdown respects it
                            />
                            <FieldError message={rowErrors[rowId]?.[col.key]} />
                          </div>
                        )}

                        {/* ACTIONS */}
                        {col.type === 'actions' && (
                          <div className="flex gap-3">
                            <button
                              onClick={() => onEdit?.(rowId)}
                              className="text-gray-400 hover:text-blue-600 transition-colors"
                            >
                              <Pencil className="w-4 h-4" />
                            </button>

                            <button
                              onClick={() => onDelete?.(rowId)}
                              className="text-gray-400 hover:text-red-600 transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        )}
                      </>
                    )}
                  </td>
                ))}
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

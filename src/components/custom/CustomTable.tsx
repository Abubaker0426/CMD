import React from 'react'
import { Checkbox } from "../ui/checkbox";
import { Pencil, Trash2 } from "lucide-react"
import { CustomDropdown } from './CustomDropdown'
import { ColumnType, DropdownOption, CustomTableProps } from '../../types/customTable'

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

export default function CustomTable({
  data,
  columns,
  selectedRows = [],
  editableRowId = null,
  onFieldChange,
  onEdit,
  onDelete,
  onRowSelect,
}: CustomTableProps) {

  return (
    <div className="border border-gray-200 rounded-lg overflow-hidden">
      <table className="w-full bg-white">

        {/* HEADER */}
        <thead>
          <tr className="bg-gray-50 border-b border-gray-200">
            {columns.map((col) => (
              <th
                key={col.key}
                className={`px-4 py-3 text-left text-gray-700 font-medium text-sm ${col.width ?? ''}`}
              >
                {col.headerRender ? col.headerRender() : col.header}
              </th>
            ))}
          </tr>
        </thead>

        {/* BODY */}
        <tbody>
          {data.map((row) => {
            const isEditable = editableRowId === row.id
            return (
              <tr
                key={row.id}
                className="border-b border-gray-200 hover:bg-gray-50 transition-colors"
              >
                {columns.map((col) => (
                  <td key={col.key} className="px-4 py-3">
                    {/* CUSTOM RENDER */}
                    {col.render ? col.render(row[col.key], row) : (
                      <>
                        {/* CHECKBOX */}
                        {col.type === 'checkbox' && (
                          <Checkbox
                            checked={selectedRows.includes(row.id)}
                            onCheckedChange={(checked) => onRowSelect?.(row.id, checked as boolean)}
                          />
                        )}
                        {/* TEXT */}
                        {col.type === 'text' && (
                          <span className="text-gray-700 text-sm">
                            {row[col.key]}
                          </span>
                        )}

                        {/* INPUT */}
                        {col.type === 'input' && (
                          <input
                            value={row[col.key] ?? ''}
                            disabled={!isEditable}
                            placeholder={col.placeholder ?? ''}
                            onChange={(e) =>
                              onFieldChange?.(row.id, col.key, e.target.value)
                            }
                            // i have add the constent width removed the w-full -> full because its getting small 
                            className={`w-32 px-3 py-1.5 text-sm border border-gray-300 rounded-md
                            focus:outline-none focus:ring-2 focus:ring-blue-400
                            ${!isEditable
                                ? 'bg-gray-50 text-gray-500 cursor-not-allowed'
                                : 'bg-white text-gray-800'
                              }`}
                          />
                        )}

                        {/* DROPDOWN */}

                        {col.type === 'dropdown' && (
                          // <div className="w-40">
                          <div style={{ width: '120px' }}>
                            <CustomDropdown
                              value={row[col.key] ?? ''}
                              onValueChange={(value) =>
                                onFieldChange?.(row.id, col.key, value)
                              }
                              dummyOptions={col.options ?? []}
                              useDummyData={true}
                              placeholder={col.placeholder ?? 'Select'}
                              triggerClassName="w-full"
                              disabled={!isEditable}   // ← this was already there, make sure your CustomDropdown respects it
                            />
                          </div>
                        )}

                        {/* ACTIONS */}
                        {col.type === 'actions' && (
                          <div className="flex gap-3">
                            <button
                              onClick={() => onEdit?.(row.id)}
                              className="text-gray-400 hover:text-blue-600 transition-colors"
                            >
                              <Pencil className="w-4 h-4" />
                            </button>

                            <button
                              onClick={() => onDelete?.(row.id)}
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


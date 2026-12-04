// components/MasterTable.tsx
import { Input } from '../../ui/input'
import { Edit2, Trash2, LogOut } from 'lucide-react'
import { type MasterRow, type MasterTableProps } from '../../../pages/cmd/types/masterCreation'
import { FieldError } from '../../ui/FieldError'
import { CustomDropdown } from '../../custom/CustomDropdown'

export function MasterTable<T extends MasterRow>({
  title,
  columns,
  data,
  editableId,
  onEdit,
  onDelete,
  onLogout,
  onFieldChange,
  actions = [],
  rowErrors = {},
}: MasterTableProps<T>) {
  return (
    <>
      <div className="mb-4">
        <h3 className="text-gray-800">Selected: {title}</h3>
      </div>
      <div className="border border-gray-200 rounded-lg">
        <table className="w-full bg-white">
          <thead>
            <tr className="border-b border-gray-200">
              <th
                style={{ position: 'sticky', top: 68, zIndex: 20, backgroundColor: '#f9fafb' }}
                className="border-b border-gray-200 px-4 py-3 text-left text-gray-700 shadow-sm"
              >
                SL NO
              </th>
              {columns.map((col) => (
                <th
                  key={col.key}
                  style={{ position: 'sticky', top: 68, zIndex: 20, backgroundColor: '#f9fafb' }}
                  className="border-b border-gray-200 px-4 py-3 text-left text-gray-700 shadow-sm"
                >
                  {col.label}
                </th>
              ))}
              <th
                style={{ position: 'sticky', top: 68, zIndex: 20, backgroundColor: '#f9fafb' }}
                className="border-b border-gray-200 px-6 py-3 text-left text-gray-700 shadow-sm"
              >
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {data.map((row) => {
              const isEditable = editableId === row.id
              return (
                <tr key={row.id} className="border-b border-gray-200 hover:bg-gray-50">
                  <td className="px-4 py-3 text-gray-700">{row.slNo}</td>
                  {columns.map((col) => (
                    <td key={col.key} className="px-4 py-3">
                      {col.type === 'select' ? (
                        <CustomDropdown
                          value={String(row[col.key] ?? '')}
                          onValueChange={(value) => onFieldChange(row.id, col.key, value)}
                          dummyOptions={col.options ?? []}
                          loading={col.loading}
                          placeholder={`Select ${col.label}`}
                          disabled={!isEditable || !col.editable}
                          triggerClassName={
                            rowErrors[row.id]?.[col.key] ? 'border-red-400 ring-1 ring-red-400' : ''
                          }
                        />
                      ) : (
                        <Input
                          value={String(row[col.key] ?? '')}
                          disabled={!isEditable || !col.editable}
                          onChange={(e) => onFieldChange(row.id, col.key, e.target.value)}
                          aria-invalid={Boolean(rowErrors[row.id]?.[col.key])}
                          className={`border-gray-300 rounded ${!isEditable || !col.editable ? 'bg-gray-50' : ''} ${rowErrors[row.id]?.[col.key] ? 'border-red-400' : ''}`}
                        />
                      )}
                      <FieldError message={rowErrors[row.id]?.[col.key]} />
                    </td>
                  ))}
                  {/* the action cloumns is updated by the new actions prop of logout */}
                  <td className="px-6 py-3">
                    <div className="flex gap-3">
                      {actions?.map((action) => {
                        if (action.type === 'edit') {
                          return (
                            <button
                              key="edit"
                              onClick={() => onEdit(row.id)}
                              className="text-gray-500 hover:text-blue-600"
                            >
                              {' '}
                              <Edit2 className="w-4 h-4" />{' '}
                            </button>
                          )
                        }
                        if (action.type === 'delete') {
                          return (
                            <button
                              key="delete"
                              onClick={() => onDelete(row.id)}
                              className="text-gray-500 hover:text-red-600"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )
                        }
                        if (action.type === 'logout') {
                          return (
                            <button
                              key="logout"
                              onClick={() => onLogout(row.id)}
                              className="text-gray-500 hover:text-orange-600"
                            >
                              <LogOut className="w-4 h-4" />
                            </button>
                          )
                        }
                      })}
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </>
  )
}

// components/MasterTable.tsx
import { Input } from '../../ui/input'
import { Edit2, Trash2, LogOut } from 'lucide-react'
import { MasterTableProps } from '../../../types/masterCreation'

export function MasterTable<T extends { id: string; slNo: string }>({
  title,
  columns,
  data,
  editableId,
  onEdit,
  onDelete,
  onLogout,
  onFieldChange,
  actions = [],
}: MasterTableProps<T>) {
  return (
    <>
      <div className="mb-4">
        <h3 className="text-gray-800">Selected: {title}</h3>
      </div>
      <div className="border border-gray-200 rounded-lg overflow-hidden">
        <table className="w-full bg-white">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="px-4 py-3 text-left text-gray-700">SL NO</th>
              {columns.map((col) => (
                <th key={col.key} className="px-4 py-3 text-left text-gray-700">
                  {col.label}
                </th>
              ))}
              <th className="px-6 py-3 text-left text-gray-700">Actions</th>
            </tr>
          </thead>
          <tbody>
            {data.map((row) => {
              const isEditable = editableId === row.id
              return (
                <tr
                  key={row.id}
                  className="border-b border-gray-200 hover:bg-gray-50"
                >
                  <td className="px-4 py-3 text-gray-700">{row.slNo}</td>
                  {columns.map((col) => (
                    <td key={col.key} className="px-4 py-3">
                      <Input
                        value={(row as any)[col.key] || ''}
                        disabled={!isEditable || !col.editable}
                        onChange={(e) =>
                          onFieldChange(row.id, col.key, e.target.value)
                        }
                        className={`border-gray-300 rounded ${!isEditable || !col.editable ? 'bg-gray-50' : ''}`}
                      />
                    </td>
                  ))}
                  {/* the action cloumns is updated by the new actions prop of logout */}
                  <td className="px-6 py-3">
                    <div className="flex gap-3">
                      {actions?.map((action) => {
                        if (action.type === 'edit') {
                          return (
                            <button key="edit" onClick={() => onEdit(row.id)} className="text-gray-500 hover:text-blue-600"> <Edit2 className="w-4 h-4" /> </button>
                          )
                        }
                        if (action.type === 'delete') {
                          return (
                            <button key="delete" onClick={() => onDelete(row.id)} className="text-gray-500 hover:text-red-600"><Trash2 className="w-4 h-4" /></button>
                          )
                        }
                        if (action.type === 'logout') {
                          return (
                            <button key="logout" onClick={() => onLogout(row.id)} className="text-gray-500 hover:text-orange-600"><LogOut className="w-4 h-4" /></button>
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

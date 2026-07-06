import { X, User } from 'lucide-react'
import { useState } from 'react'
import { createPortal } from 'react-dom'
import { useTechnicians } from '../../../../pages/breakdown/hooks/useTechnicians'
import { AssignTechnicianFromListModalProps } from '../../../../types/assignTechnician'

export function AssignTechnicianFromListModal({
  isOpen,
  onClose,
  onAssign,
  ticketId,
}: AssignTechnicianFromListModalProps) {
  const [selectedTechnicianId, setSelectedTechnicianId] =
    useState<string>('')
  const [notes, setNotes] = useState('')
  const {
    technicians,
    loading,
  } = useTechnicians(isOpen)
  if (!isOpen) return null
  const handleAssign = async () => {
    if (selectedTechnicianId) {
      await onAssign(
        selectedTechnicianId,
      )
      setSelectedTechnicianId('')
      setNotes('')
      onClose()
    }
  }
  return createPortal(
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl mx-4 max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-7 py-5 border-b border-gray-200">
          <h2 className="text-gray-900 text-xl">
            Assign Technician
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>
        {/* Content */}
        <div className="px-4 py-6 overflow-y-auto flex-1">
          {/* Loading */}
          {loading ? (
            <div className="flex justify-center items-center py-10">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-500" />
              <span className="ml-2 text-gray-500">
                Loading technicians...
              </span>
            </div>
          ) : (
            <>
              {/* Technician List */}
              <div className="mb-6">
                <h3 className="text-gray-700 mb-4">Select Technician </h3>
                <div className="grid grid-cols-2 gap-2">
                  {technicians.map((tech) => (
                    <div
                      key={tech.user_id}
                      onClick={() =>
                        setSelectedTechnicianId(
                          String(tech.user_id)
                        )
                      }
                      className={`flex items-center justify-between p-4 rounded-lg border cursor-pointer transition-all ${selectedTechnicianId ===
                        String(tech.user_id)
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 bg-white hover:border-gray-300'
                        }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                          <User className="w-5 h-5 text-blue-600" />
                        </div>
                        <div>
                          <p className="text-gray-900">{tech.name}</p>
                          <p className="text-gray-500 text-sm">  ID : {tech.user_id} </p>
                        </div>
                      </div>
                      <div>
                        {selectedTechnicianId ===
                          String(tech.user_id) ? (
                          <span className="px-3 py-1 rounded text-xs font-medium bg-blue-100 text-blue-700">
                            Selected
                          </span>
                        ) : (
                          <span className="px-3 py-1 rounded text-xs font-medium bg-gray-100 text-gray-600">
                            Select
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
        {/* Footer */}
        <div className="flex items-center justify-end gap-3 px-7 py-5 border-t border-gray-200">
          <button
            onClick={onClose}
            className="px-8 py-2.5 bg-gray-200 text-gray-700 hover:bg-gray-300 rounded-lg"
          >
            Cancel
          </button>
          <button
            onClick={handleAssign}
            disabled={!selectedTechnicianId}
            className={`px-8 py-2.5 rounded-lg ${selectedTechnicianId
              ? 'bg-blue-500 hover:bg-blue-600 text-white'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
          >
            Assign Technician
          </button>
        </div>
      </div>
    </div>,
    document.body
  )
}
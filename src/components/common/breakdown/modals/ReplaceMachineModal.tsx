import { X, Package, CheckCircle } from 'lucide-react'
import { Button } from '../../../ui/button'
import { useState } from 'react'

interface ReplaceMachineModalProps {
  isOpen: boolean
  onClose: () => void
  onReplace: (replacementMachineId: string) => void
}

export function ReplaceMachineModal({
  isOpen,
  onClose,
  onReplace,
}: ReplaceMachineModalProps) {
  const [selectedMachine, setSelectedMachine] = useState('')

  if (!isOpen) return null

  const availableMachines = [
    {
      id: 'm1',
      machineId: 'JUK-99901',
      name: 'Juki Overlock',
      condition: 'Good',
      location: 'Warehouse A',
    },
    {
      id: 'm2',
      machineId: 'BRO-99902',
      name: 'Brother Sewing Machine',
      condition: 'Excellent',
      location: 'Warehouse A',
    },
    {
      id: 'm3',
      machineId: 'SIN-99903',
      name: 'Singer Industrial',
      condition: 'Good',
      location: 'Warehouse B',
    },
  ]

  const handleReplace = () => {
    if (selectedMachine) {
      onReplace(selectedMachine)
      onClose()
    }
  }

  const getConditionColor = (condition: string) => {
    switch (condition) {
      case 'Excellent':
        return 'bg-green-100 text-green-700'
      case 'Good':
        return 'bg-blue-100 text-blue-700'
      case 'Fair':
        return 'bg-yellow-100 text-yellow-700'
      default:
        return 'bg-gray-100 text-gray-700'
    }
  }

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black bg-opacity-50 z-50"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-lg shadow-2xl z-50 w-full max-w-3xl">
        <div className="border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <h2 className="text-gray-900 text-xl">Replace Machine</h2>
            <Button
              onClick={onClose}
              className="bg-gray-100 hover:bg-gray-200 text-gray-700 p-2 rounded-lg"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>
        </div>

        <div className="p-6">
          <div className="space-y-4 mb-6">
            <div>
              <label className="block text-gray-700 mb-3">
                Select Replacement Machine from Inventory
              </label>
              <div className="space-y-3">
                {availableMachines.map((machine) => (
                  <div
                    key={machine.id}
                    onClick={() => setSelectedMachine(machine.id)}
                    className={`border rounded-lg p-4 cursor-pointer transition-all ${
                      selectedMachine === machine.id
                        ? 'border-indigo-500 bg-indigo-50'
                        : 'border-gray-200 hover:border-indigo-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="bg-indigo-100 rounded-lg p-2">
                          <Package className="w-5 h-5 text-indigo-600" />
                        </div>
                        <div>
                          <p className="text-gray-900">{machine.name}</p>
                          <p className="text-gray-600 text-sm">
                            {machine.machineId}
                          </p>
                          <p className="text-gray-500 text-sm">
                            Location: {machine.location}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span
                          className={`px-3 py-1 rounded-full text-xs ${getConditionColor(machine.condition)}`}
                        >
                          {machine.condition}
                        </span>
                        {selectedMachine === machine.id && (
                          <CheckCircle className="w-5 h-5 text-indigo-600" />
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-blue-800 text-sm">
                <strong>Note:</strong> Selecting a replacement machine will:
              </p>
              <ul className="list-disc list-inside text-blue-700 text-sm mt-2 space-y-1">
                <li>Generate a machine movement entry</li>
                <li>Update warehouse inventory</li>
                <li>Close this breakdown ticket</li>
                <li>Create a maintenance record for the broken machine</li>
              </ul>
            </div>
          </div>

          <div className="flex gap-3">
            <Button
              onClick={onClose}
              className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-3 rounded-lg"
            >
              Cancel
            </Button>
            <Button
              onClick={handleReplace}
              disabled={!selectedMachine}
              className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-3 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Confirm Replacement
            </Button>
          </div>
        </div>
      </div>
    </>
  )
}

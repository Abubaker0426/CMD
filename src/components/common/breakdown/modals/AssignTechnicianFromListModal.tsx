import { User, X } from 'lucide-react'
import { useState } from 'react'
import { createPortal } from 'react-dom'
import { useTechnicians } from '../../../../pages/breakdown/hooks/useTechnicians'
import { type AssignTechnicianFromListModalProps } from '../../../../pages/breakdown/types/assignTechnician'
import { CustomDropdown } from '../../../custom/CustomDropdown'
import { FieldError } from '../../../ui/FieldError'
import { validateFields, required, isPhoneNumber } from '../../../../utils/formValidation'

type MechanicType = 'factory' | 'outside'

const mechanicTypeOptions = [
  { value: 'factory', label: 'Factory mechanic' },
  { value: 'outside', label: 'Outside mechanic' },
]

export function AssignTechnicianFromListModal({
  isOpen,
  onClose,
  onAssign,
}: AssignTechnicianFromListModalProps) {
  const [mechanicType, setMechanicType] = useState<MechanicType>('factory')
  const [selectedTechnicianId, setSelectedTechnicianId] = useState('')
  const [outsideMechanic, setOutsideMechanic] = useState({
    name: '',
    contact: '',
    company: '',
    issueSolved: '',
  })
  const [outsideErrors, setOutsideErrors] = useState<{
    name?: string
    contact?: string
    company?: string
  }>({})
  const [factoryError, setFactoryError] = useState<string | null>(null)
  const { technicians, loading, error } = useTechnicians(isOpen)

  if (!isOpen) return null

  const handleClose = () => {
    setMechanicType('factory')
    setSelectedTechnicianId('')
    setOutsideMechanic({ name: '', contact: '', company: '', issueSolved: '' })
    setOutsideErrors({})
    setFactoryError(null)
    onClose()
  }

  const handleAssign = async () => {
    if (mechanicType === 'factory') {
      if (!selectedTechnicianId) {
        setFactoryError('Please select a factory mechanic.')
        return
      }
      setFactoryError(null)
      await onAssign(selectedTechnicianId)
      setSelectedTechnicianId('')
      setMechanicType('factory')
      setOutsideMechanic({ name: '', contact: '', company: '', issueSolved: '' })
      onClose()
    } else {
      // Validate outside mechanic fields
      const nameError = validateFields(outsideMechanic.name, [required('Name is required')])
      const contactError = validateFields(outsideMechanic.contact, [
        required('Contact is required'),
        isPhoneNumber(),
      ])
      const companyError = validateFields(outsideMechanic.company, [
        required('Company is required'),
      ])
      const errors: typeof outsideErrors = {}
      if (nameError) errors.name = nameError
      if (contactError) errors.contact = contactError
      if (companyError) errors.company = companyError
      if (Object.keys(errors).length > 0) {
        setOutsideErrors(errors)
        return
      }
      setOutsideErrors({})
      // Outside mechanic form-only note is preserved — no API call yet per existing comment
      handleClose()
    }
  }

  const handleMechanicTypeChange = (value: string) => {
    if (value !== 'factory' && value !== 'outside') return
    setMechanicType(value)
    setSelectedTechnicianId('')
    setOutsideMechanic({ name: '', contact: '', company: '', issueSolved: '' })
    setOutsideErrors({})
    setFactoryError(null)
  }

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="mx-4 flex max-h-[90vh] w-full max-w-2xl flex-col rounded-lg bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-gray-200 px-7 py-5">
          <h2 className="text-xl text-gray-900">Assign Technician</h2>
          <button
            type="button"
            onClick={handleClose}
            className="text-gray-400 transition-colors hover:text-gray-600"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto px-6 py-6">
          <div>
            <label className="mb-2 block text-sm text-gray-700">Mechanic type</label>
            <CustomDropdown
              value={mechanicType}
              onValueChange={handleMechanicTypeChange}
              dummyOptions={mechanicTypeOptions}
              useDummyData
              placeholder="Select mechanic type"
            />
          </div>

          {mechanicType === 'factory' ? (
            <div>
              <h3 className="mb-3 text-sm text-gray-700">Select factory mechanic</h3>
              {loading ? (
                <div className="flex items-center py-3 text-sm text-gray-500">
                  <div className="h-5 w-5 animate-spin rounded-full border-b-2 border-blue-500" />
                  <span className="ml-2">Loading factory mechanics...</span>
                </div>
              ) : error ? (
                <p className="text-sm text-red-600">Could not load factory mechanics: {error}</p>
              ) : technicians.length === 0 ? (
                <p className="text-sm text-gray-500">No factory mechanics found.</p>
              ) : (
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-2">
                  {technicians.map((technician) => {
                    const technicianId = String(technician.user_id)
                    const isSelected = selectedTechnicianId === technicianId

                    return (
                      <button
                        key={technician.user_id}
                        type="button"
                        onClick={() => {
                          setSelectedTechnicianId(technicianId)
                          setFactoryError(null)
                        }}
                        className={`flex items-center gap-3 rounded-lg border p-4 text-left transition-colors ${
                          isSelected
                            ? 'border-blue-500 bg-blue-50'
                            : 'border-gray-200 bg-white hover:border-gray-300'
                        }`}
                      >
                        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100">
                          <User className="h-5 w-5 text-blue-600" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-gray-900">{technician.name}</span>
                          <span className="block text-sm text-gray-500">
                            ID: {technician.user_id}
                          </span>
                        </span>
                        {isSelected && (
                          <span className="rounded bg-blue-100 px-2 py-1 text-xs font-medium text-blue-700">
                            Selected
                          </span>
                        )}
                      </button>
                    )
                  })}
                </div>
              )}
              <FieldError message={factoryError} />
            </div>
          ) : (
            <div className="space-y-4">
              <div>
                <label htmlFor="outside-mechanic-name" className="mb-1 block text-sm text-gray-700">
                  Name
                </label>
                <input
                  id="outside-mechanic-name"
                  value={outsideMechanic.name}
                  onChange={(event) => {
                    setOutsideMechanic((current) => ({ ...current, name: event.target.value }))
                    if (outsideErrors.name)
                      setOutsideErrors((prev) => ({ ...prev, name: undefined }))
                  }}
                  aria-invalid={Boolean(outsideErrors.name)}
                  className={`w-full rounded-md border px-3 py-2 ${outsideErrors.name ? 'border-red-400' : 'border-gray-300'}`}
                  placeholder="Enter mechanic name"
                />
                <FieldError message={outsideErrors.name} />
              </div>
              <div>
                <label
                  htmlFor="outside-mechanic-contact"
                  className="mb-1 block text-sm text-gray-700"
                >
                  Contact number
                </label>
                <input
                  id="outside-mechanic-contact"
                  type="tel"
                  value={outsideMechanic.contact}
                  onChange={(event) => {
                    setOutsideMechanic((current) => ({ ...current, contact: event.target.value }))
                    if (outsideErrors.contact)
                      setOutsideErrors((prev) => ({ ...prev, contact: undefined }))
                  }}
                  aria-invalid={Boolean(outsideErrors.contact)}
                  className={`w-full rounded-md border px-3 py-2 ${outsideErrors.contact ? 'border-red-400' : 'border-gray-300'}`}
                  placeholder="Enter contact number"
                />
                <FieldError message={outsideErrors.contact} />
              </div>
              <div>
                <label
                  htmlFor="outside-mechanic-company"
                  className="mb-1 block text-sm text-gray-700"
                >
                  Company
                </label>
                <input
                  id="outside-mechanic-company"
                  value={outsideMechanic.company}
                  onChange={(event) => {
                    setOutsideMechanic((current) => ({ ...current, company: event.target.value }))
                    if (outsideErrors.company)
                      setOutsideErrors((prev) => ({ ...prev, company: undefined }))
                  }}
                  aria-invalid={Boolean(outsideErrors.company)}
                  className={`w-full rounded-md border px-3 py-2 ${outsideErrors.company ? 'border-red-400' : 'border-gray-300'}`}
                  placeholder="Enter company name"
                />
                <FieldError message={outsideErrors.company} />
              </div>
              <div>
                <label
                  htmlFor="outside-mechanic-issue"
                  className="mb-1 block text-sm text-gray-700"
                >
                  Issue solved
                </label>
                <textarea
                  id="outside-mechanic-issue"
                  value={outsideMechanic.issueSolved}
                  onChange={(event) =>
                    setOutsideMechanic((current) => ({
                      ...current,
                      issueSolved: event.target.value,
                    }))
                  }
                  className="w-full rounded-md border border-gray-300 px-3 py-2"
                  placeholder="Describe the issue solved"
                  rows={3}
                />
              </div>
              <p className="rounded-md bg-amber-50 p-3 text-sm text-amber-800">
                Outside mechanic details are form-only for now. The current assignment API accepts
                registered factory mechanic IDs.
              </p>
            </div>
          )}
        </div>

        <div className="flex items-center justify-end gap-3 border-t border-gray-200 px-7 py-5">
          <button
            type="button"
            onClick={handleClose}
            className="rounded-lg bg-gray-200 px-8 py-2.5 text-gray-700 hover:bg-gray-300"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleAssign}
            disabled={loading || Boolean(error)}
            className={`rounded-lg px-8 py-2.5 ${
              !loading && !error
                ? 'bg-blue-500 text-white hover:bg-blue-600'
                : 'cursor-not-allowed bg-gray-300 text-gray-500'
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

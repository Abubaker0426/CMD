import { useState } from 'react'
import { X } from 'lucide-react'
import { Button } from '../../../ui/button'
import { CustomDropdown } from '../../../custom/CustomDropdown'
import { FieldError } from '../../../ui/FieldError'
import { validateFields, required } from '../../../../utils/formValidation'

type PartSource = 'stock' | 'machine' | 'purchase'

interface ReplacePartModalProps {
  isOpen: boolean
  onClose: () => void
  onReplace: (replacementPartId: string) => void
}

export function ReplacePartModal({ isOpen, onClose, onReplace, }: ReplacePartModalProps) {
  const [partSource, setPartSource] = useState<PartSource>('stock')
  const [sourceReference, setSourceReference] = useState('')
  const [referenceError, setReferenceError] = useState<string | null>(null)

  if (!isOpen) return null

  const sourceOptions = [
    { value: 'stock', label: 'Factory stock' },
    { value: 'machine', label: 'From another machine' },
    { value: 'purchase', label: 'Purchased from outside' },
  ]

  const handleClose = () => {
    setPartSource('stock')
    setSourceReference('')
    setReferenceError(null)
    onClose()
  }

  const handleReplace = () => {
    const err = validateFields(sourceReference, [required('Please enter a reference before confirming.')])
    if (err) {
      setReferenceError(err)
      return
    }
    setReferenceError(null)
    onReplace(sourceReference.trim())
    handleClose()
  }

  const sourceInputLabel =
    partSource === 'stock'
      ? 'Part ID or part name'
      : partSource === 'machine'
        ? 'Source machine ID'
        : 'Part ID or supplier / purchase reference'

  const sourceInputPlaceholder =
    partSource === 'stock'
      ? 'Enter part ID or part name'
      : partSource === 'machine'
        ? 'Enter source machine ID'
        : 'Enter part or supplier reference'

  return (
    <>
      <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-lg shadow-2xl z-50 w-full max-w-3xl">
        <div className="border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <h2 className="text-gray-900 text-xl">Replace Part</h2>
            <Button
              onClick={handleClose}
              className="bg-gray-100 hover:bg-gray-200 text-gray-700 p-2 rounded-lg"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>
        </div>

        <div className="p-6">
          <div className="mb-6 space-y-4">
            <div>
              <label className="mb-2 block text-gray-700">
                Part source
              </label>
              <CustomDropdown
                value={partSource}
                onValueChange={(source) => {
                  if (source !== 'stock' && source !== 'machine' && source !== 'purchase') return
                  setPartSource(source)
                  setSourceReference('')
                }}
                dummyOptions={sourceOptions}
                useDummyData
                placeholder="Select part source"
              />
            </div>
            <div>
              <label htmlFor="source-reference" className="mb-2 block text-gray-700">
                {sourceInputLabel}
              </label>
              <input
                id="source-reference"
                type="text"
                value={sourceReference}
                onChange={(event) => {
                  setSourceReference(event.target.value)
                  if (referenceError) setReferenceError(null)
                }}
                placeholder={sourceInputPlaceholder}
                aria-invalid={Boolean(referenceError)}
                className={`w-full rounded-lg border px-3 py-2 text-gray-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 ${referenceError ? 'border-red-400' : 'border-gray-300'}`}
              />
              <FieldError message={referenceError} />
            </div>
          </div>
          <Button
            onClick={handleReplace}
            className="w-full bg-indigo-600 px-4 py-3 text-white hover:bg-indigo-700"
          >
            Confirm Replacement
          </Button>
        </div>
      </div>
    </>
  )
}
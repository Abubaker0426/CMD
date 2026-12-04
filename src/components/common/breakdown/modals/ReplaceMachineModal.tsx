import { useState } from 'react'
import { X } from 'lucide-react'
import { createPortal } from 'react-dom'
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

export function ReplacePartModal({ isOpen, onClose, onReplace }: ReplacePartModalProps) {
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
    const err = validateFields(sourceReference, [
      required('Please enter a reference before confirming.'),
    ])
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

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="replace-part-title"
        className="flex max-h-[90vh] w-full max-w-3xl flex-col rounded-lg bg-white shadow-xl"
      >
        <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
          <h2 id="replace-part-title" className="text-xl text-gray-900">
            Replace Part
          </h2>
          <Button
            type="button"
            onClick={handleClose}
            aria-label="Close"
            className="bg-gray-100 p-2 text-gray-700 hover:bg-gray-200"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto p-6">
          <div>
            <label className="mb-2 block text-gray-700">Part source</label>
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
        <div className="border-t border-gray-200 p-6">
          <Button
            type="button"
            onClick={handleReplace}
            className="w-full bg-indigo-600 px-4 py-3 text-white hover:bg-indigo-700"
          >
            Confirm Replacement
          </Button>
        </div>
      </div>
    </div>,
    document.body
  )
}

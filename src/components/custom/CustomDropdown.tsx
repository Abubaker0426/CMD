import { useState, useEffect } from 'react'
import { toast } from 'sonner'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select'
import { type DropdownOption, type CustomDropdownProps } from '../../types/dropdown'
import { getErrorMessage } from '../../utils/masterHelpers'

export function CustomDropdown({
  value,
  onValueChange,
  options: propOptions = [],
  dummyOptions = [],
  useDummyData = true,
  fetchOptions,
  placeholder = 'Select option',
  className = '',
  contentZIndex,
  triggerClassName = '',
  loading: externalLoading = false,
  disabled = false, // ← destructure it
}: CustomDropdownProps) {
  const [fetchedOptions, setFetchedOptions] = useState<DropdownOption[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!useDummyData && fetchOptions) {
      const run = async () => {
        setLoading(true)
        try {
          const data = await fetchOptions()
          setFetchedOptions(data)
        } catch (error) {
          console.error('Error fetching options:', error)
          toast.error(getErrorMessage(error, 'Failed to load options'))
        } finally {
          setLoading(false)
        }
      }
      void run()
    }
  }, [useDummyData, fetchOptions])

  // Derive options directly from props — no setState needed.
  // useDummyData: use the caller-supplied dummyOptions array.
  // Otherwise: use options fetched async, falling back to propOptions.
  const options = useDummyData
    ? dummyOptions
    : fetchedOptions.length > 0
      ? fetchedOptions
      : propOptions

  const isLoading = loading || externalLoading

  return (
    <Select
      value={value}
      onValueChange={onValueChange}
      disabled={isLoading || disabled} // ← use it here
    >
      <SelectTrigger
        className={`border-gray-300 rounded ${triggerClassName} ${
          disabled ? 'bg-gray-50 text-gray-500 cursor-not-allowed opacity-70' : ''
        }`}
      >
        <SelectValue placeholder={isLoading ? 'Loading...' : placeholder} />
      </SelectTrigger>
      <SelectContent
        className={className}
        style={contentZIndex === undefined ? undefined : { zIndex: contentZIndex }}
      >
        {options.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

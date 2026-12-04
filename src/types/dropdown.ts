export interface DropdownOption {
  value: string
  label: string
}

export interface CustomDropdownProps {
  value: string
  onValueChange: (value: string) => void
  options?: DropdownOption[]
  dummyOptions?: DropdownOption[]
  useDummyData?: boolean
  fetchOptions?: () => Promise<DropdownOption[]>
  placeholder?: string
  className?: string
  contentZIndex?: number
  triggerClassName?: string
  loading?: boolean
  disabled?: boolean
}

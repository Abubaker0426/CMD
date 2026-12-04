import { type TPMMachine } from '../pages/tpm/types/tpm'

type DropdownOption = {
  label: string
  value: string
}
export interface ScheduleProps {
  type: 'Daily' | 'Weekly' | 'Monthly'
  machines: TPMMachine[] // 👈 from hook
  loading?: boolean // 👈 from hook
  error?: string | null
  locations?: DropdownOption[]
  batches?: DropdownOption[]
}

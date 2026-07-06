import { TPMMachine } from './tpm'

type DropdownOption = {
    label: string
    value: string
}
export interface ScheduleProps {
    type: 'Daily' | 'Weekly' | 'Monthly'
    machines: TPMMachine[]       // 👈 from hook
    loading?: boolean            // 👈 from hook
    // tasks: any[]
    // trackLogs?: any[]
    locations?: DropdownOption[]
    batches?: DropdownOption[]
}
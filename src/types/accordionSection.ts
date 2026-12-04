import { type ReactNode } from 'react'
export interface AccordionSectionProps {
  icon: ReactNode
  title: string
  count: number
  countColor?: string
  description?: string
  emptyMessage?: string
  isEmpty?: boolean
  defaultOpen?: boolean
  children: ReactNode
  onToggle?: (isOpen: boolean) => void
  // re-load
  onReload?: () => void | Promise<void>
  isReloading?: boolean
  reloadTitle: string
}

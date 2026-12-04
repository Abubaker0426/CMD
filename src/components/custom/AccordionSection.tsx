import { useState } from 'react'
import { ChevronDown, ChevronUp, RefreshCw } from 'lucide-react'
import { type AccordionSectionProps } from '../../types/accordionSection'

export function AccordionSection(props: AccordionSectionProps) {
  const {
    icon,
    title,
    count,
    description,
    children,
    countColor = 'bg-gray-100 text-gray-700',
    emptyMessage = 'No data available',
    isEmpty = false,
    defaultOpen = false,
    reloadTitle = 'Reload',
    onToggle,
    onReload,
    isReloading = false,
  } = props

  const [isOpen, setIsOpen] = useState(defaultOpen)
  const handleToggle = () => {
    const newState = !isOpen
    setIsOpen(newState)
    onToggle?.(newState)
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
      {/* Header */}
      <div className="flex items-center gap-2 px-6 py-4">
        <button
          type="button"
          onClick={handleToggle}
          aria-expanded={isOpen}
          className="flex min-w-0 flex-1 items-center justify-between rounded-lg text-left transition-colors hover:bg-gray-50"
        >
          <span className="flex min-w-0 items-center gap-2">
            {icon}
            <span className="truncate text-lg font-medium text-gray-900">{title}</span>
            <span className={`ml-1 rounded-full px-2 py-0.5 text-sm ${countColor}`}>{count}</span>
          </span>
          {isOpen ? (
            <ChevronUp className="h-4 w-4 shrink-0 text-gray-400" />
          ) : (
            <ChevronDown className="h-4 w-4 shrink-0 text-gray-400" />
          )}
        </button>
        {onReload && (
          <button
            type="button"
            onClick={() => void onReload()}
            disabled={isReloading}
            title={reloadTitle}
            aria-label={reloadTitle}
            className="inline-flex shrink-0 items-center justify-center rounded-md bg-blue-600 p-2 text-white transition-colors hover:bg-gray-100 hover:text-blue-600 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <RefreshCw size={18} className={isReloading ? 'animate-spin' : ''} />
            <span className="mx-2">{reloadTitle}</span>
          </button>
        )}
      </div>
      {/* Body */}
      {isOpen && (
        <div className="px-6 py-4">
          {description && <p className="text-gray-500 text-sm mb-4">{description}</p>}
          {isEmpty ? (
            <div className="text-center py-8 text-gray-500">{emptyMessage}</div>
          ) : (
            children
          )}
        </div>
      )}
    </div>
  )
}

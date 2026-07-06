import { useState, ReactNode } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { AccordionSectionProps } from '../../types/accordionSection'

export function AccordionSection({
  icon,
  title,
  count,
  countColor = "bg-gray-100 text-gray-700",
  description,
  emptyMessage = "No data available",
  isEmpty = false,
  defaultOpen = false,
  children,
  onToggle
}: AccordionSectionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen)

  const handleToggle = () => {
    const newState = !isOpen
    setIsOpen(newState)
    onToggle?.(newState)
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
      {/* Header */}
      <button
        onClick={handleToggle}
        className="w-full flex items-center justify-between px-6 py-4 hover:bg-gray-50 transition-colors rounded-lg"
      >
        <div className="flex items-center gap-2">
          {icon}
          <span className="text-gray-900 text-lg font-medium">{title}</span>
          <span className={`px-2 py-0.5 rounded-full text-sm ml-1 ${countColor}`}>
            {count}
          </span>
        </div>
        {isOpen ? (
          <ChevronUp className="w-4 h-4 text-gray-400" />
        ) : (
          <ChevronDown className="w-4 h-4 text-gray-400" />
        )}
      </button>

      {/* Body */}
      {isOpen && (
        <div className="px-6 py-4">
          {description && (
            <p className="text-gray-500 text-sm mb-4">{description}</p>
          )}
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
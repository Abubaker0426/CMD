/**
 * EmptyState — shown when an API succeeds but returns no records,
 * or when search/filter produces no results.
 *
 * Props:
 *   icon?        — optional icon node (defaults to Inbox from lucide-react)
 *   message      — primary message, e.g. "No machines available."
 *   description? — optional secondary line, e.g. "Try adjusting your search or filters."
 */

import { Inbox } from 'lucide-react'

interface EmptyStateProps {
  icon?: React.ReactNode
  message: string
  description?: string
}

export function EmptyState({ icon, message, description }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12 gap-2">
      <div className="text-gray-300">
        {icon ?? <Inbox className="w-10 h-10" />}
      </div>
      <p className="text-gray-500 text-sm">{message}</p>
      {description && (
        <p className="text-gray-400 text-xs mt-1">{description}</p>
      )}
    </div>
  )
}

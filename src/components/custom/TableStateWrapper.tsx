import { EmptyState } from '../ui/EmptyState'

interface TableStateWrapperProps {
  loading?: boolean
  isEmpty: boolean
  emptyMessage: string
  loadingMessage?: string
  children: React.ReactNode
}

// Loading feedback is handled by the ProgressBar component placed above the
// table in each parent. TableStateWrapper only handles the empty-data state.
export function TableStateWrapper({
  loading = false,
  isEmpty,
  emptyMessage,
  children,
}: TableStateWrapperProps) {
  if (!loading && isEmpty) {
    return <EmptyState message={emptyMessage} />
  }

  return <>{children}</>
}

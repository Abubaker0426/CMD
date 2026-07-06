interface TableStateWrapperProps {
  loading?: boolean
  isEmpty: boolean
  emptyMessage: string
  loadingMessage?: string
  children: React.ReactNode
}

export function TableStateWrapper({
  loading = false,
  isEmpty,
  emptyMessage,
  loadingMessage = 'Loading...',
  children,
}: TableStateWrapperProps) {
  if (loading) {
    return (
      <div className="flex justify-center items-center py-8">
        <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-500" />

        <span className="ml-2 text-gray-500">
          {loadingMessage}
        </span>
      </div>
    )
  }

  if (isEmpty) {
    return (
      <div className="text-center py-8 text-gray-500">
        {emptyMessage}
      </div>
    )
  }

  return <>{children}</>
}
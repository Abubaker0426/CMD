import { Input } from '../ui/input'
import { Button } from '../ui/button'
import { Search } from 'lucide-react'

interface STDbarProps {
  searchQuery: string
  setSearchQuery: (value: string) => void
  totalCount: number
  totalLabel?: string
  onDownload: () => void
  onAdd?: () => void
  onSave?: () => void
  onDCReport?: () => void
  onPrintQR?: () => void
}

export function STDbar({
  searchQuery,
  setSearchQuery,
  totalCount,
  onDownload,
  onAdd,
  onSave,
  onDCReport,
  onPrintQR,
  totalLabel = 'Total Machine',
}: STDbarProps) {
  return (
    <div
      style={{ zIndex: 30 }}
      className="sticky top-0  bg-blue-50 p-4 rounded mb-6 flex items-center justify-around gap-4 flex-wrap"
    >
      <div className="relative w-64">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
        <Input
          type="text"
          placeholder="Search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10 bg-white border-gray-300 rounded"
        />
      </div>
      {/* Count and toolbar actions */}
      <div className="flex items-center gap-4">
        <div className="text-sm text-gray-700 bg-white px-3 py-2 border border-gray-300 rounded">
          {totalLabel}: <span className="font-semibold">{totalCount}</span>
        </div>
        {onAdd && (
          <Button
            onClick={onAdd}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 rounded flex items-center gap-2"
          >
            ADD
          </Button>
        )}
        {onSave && (
          <Button
            onClick={onSave}
            className="bg-green-600 hover:bg-green-700 text-white px-4 rounded flex items-center gap-2"
          >
            SAVE
          </Button>
        )}
        {onDCReport && (
          <Button
            onClick={onDCReport}
            className="bg-purple-600 hover:bg-purple-700 text-white px-4 rounded flex items-center gap-2"
          >
            DC Report
          </Button>
        )}
        {onPrintQR && (
          <Button
            onClick={onPrintQR}
            className="bg-purple-600 hover:bg-purple-700 text-white px-4 rounded flex items-center gap-2"
          >
            PRINT QR
          </Button>
        )}

        <Button
          onClick={onDownload}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 rounded flex items-center gap-2"
        >
          DOWNLOAD PDF
        </Button>
      </div>
    </div>
  )
}

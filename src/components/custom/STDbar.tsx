import { Input } from '../ui/input'
import { Button } from '../ui/button'
import { Search, Download } from 'lucide-react'

interface STDbarProps {
  searchQuery: string
  setSearchQuery: (value: string) => void
  totalCount: number
  onDownload: () => void
}

export function STDbar({
  searchQuery,
  setSearchQuery,
  totalCount,
  onDownload,
}: STDbarProps) {
  return (
    <div className="sticky top-0 z-10 bg-blue-50 p-4 rounded mb-6 flex items-center justify-around gap-4 flex-wrap">

      {/* 🔍 Search */}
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

      {/* 📊 Count + 📥 Download */}
      <div className="flex items-center gap-4">
        <div className="text-sm text-gray-700 bg-white px-3 py-2 border border-gray-300 rounded">
          Total Machine: <span className="font-semibold">{totalCount}</span>
        </div>

        <Button
          onClick={onDownload}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 rounded flex items-center gap-2"
        >
          <Download className="w-4 h-4" />
          DOWNLOAD PDF
        </Button>
      </div>
    </div>
  )
}
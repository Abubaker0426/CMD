


import { useRaisedTickets } from './hooks/useRaisedTickets'
import { RaisedTicketsTable } from '../../components/common/breakdown/RaisedTicketsTable'
import { CustomDropdown } from '../../components/custom/CustomDropdown'
import { Button } from '../../components/ui/button'

export default function RaisedTicketsScreen() {
  const {
    tickets,
    filteredCount,
    loading,
    error,
    dropdownOptions,
    selectedLocation,
    selectedBatch,
    setSelectedLocation,
    setSelectedBatch,
  } = useRaisedTickets()

  // ✅ Same helper as ViewTab — converts string[] to { label, value }[]
  const toDropdownFormat = (options: string[]) =>
    options.map((opt) => ({ label: opt, value: opt }))

  // ── Dropdown config ────────────────────────────────────────────────────────
  const filters = [
    { label: 'Location', value: selectedLocation, set: setSelectedLocation, options: toDropdownFormat(dropdownOptions.locations), placeholder: 'All Locations' },
    { label: 'Batchs',   value: selectedBatch,    set: setSelectedBatch,    options: toDropdownFormat(dropdownOptions.batches),   placeholder: 'All Batchs'    },
  ]

  // ── Loading state ──────────────────────────────────────────────────────────
  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
        <span className="ml-2 text-gray-600">Loading tickets...</span>
      </div>
    )
  }

  // ── Error state ────────────────────────────────────────────────────────────
  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-center">
        <p className="text-red-600 mb-2">Error: {error}</p>
        <Button onClick={() => window.location.reload()}>Try Again</Button>
      </div>
    )
  }

  return (
    <div>
      {/* Filters */}
      <div className="flex gap-4 mb-6 flex-wrap mt-5">

        {filters.map(({ label, value, set, options, placeholder }) => (
          <div key={label} className="flex flex-col gap-2">
            <label className="text-gray-600 text-sm">{label}</label>
            <CustomDropdown
              value={value}
              onValueChange={set}
              dummyOptions={options}   //   {/*{ label, value }[] from API */}
              useDummyData={true}     // {/*required to read dummyOptions  */}
              placeholder={placeholder}
              triggerClassName="w-48"
            />
          </div>
        ))}

        {/* Total Tickets Count Box */}
        <div className="flex items-end">
          <div className="bg-gray-100 border border-gray-300 rounded px-3 py-2">
            <p className="text-gray-600 text-sm">
              Total Raised Tickets : {filteredCount}
            </p>
          </div>
        </div>

      </div>

      {/* Table */}
      <RaisedTicketsTable tickets={tickets} />
    </div>
  )
}
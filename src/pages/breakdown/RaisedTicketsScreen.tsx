import { useRaisedTickets } from './hooks/useRaisedTickets'
import { RaisedTicketsTable } from '../../components/common/breakdown/RaisedTicketsTable'
import { CustomDropdown } from '../../components/custom/CustomDropdown'
import { ProgressBar } from '../../components/ui/ProgressBar'
import { EmptyState } from '../../components/ui/EmptyState'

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
  const toDropdownFormat = (options: string[]) => options.map((opt) => ({ label: opt, value: opt }))

  // ── Dropdown config ────────────────────────────────────────────────────────
  const filters = [
    {
      label: 'Location',
      value: selectedLocation,
      set: setSelectedLocation,
      options: toDropdownFormat(dropdownOptions.locations),
      placeholder: 'All Locations',
    },
    {
      label: 'Batchs',
      value: selectedBatch,
      set: setSelectedBatch,
      options: toDropdownFormat(dropdownOptions.batches),
      placeholder: 'All Batchs',
    },
  ]

  // ── Loading state ──────────────────────────────────────────────────────────
  // (handled by inline ProgressBar below)

  // ── Error state ────────────────────────────────────────────────────────────
  if (error) {
    return <EmptyState message="Unable to load raised tickets." />
  }

  return (
    <div>
      <ProgressBar loading={loading} />
      {/* Filters */}
      <div className="flex gap-4 mb-6 flex-wrap mt-5">
        {filters.map(({ label, value, set, options, placeholder }) => (
          <div key={label} className="flex flex-col gap-2">
            <label className="text-gray-600 text-sm">{label}</label>
            <CustomDropdown
              value={value}
              onValueChange={set}
              dummyOptions={options} //   {/*{ label, value }[] from API */}
              useDummyData // {/*required to read dummyOptions  */}
              placeholder={placeholder}
              triggerClassName="w-48"
            />
          </div>
        ))}

        {/* Total Tickets Count Box */}
        <div className="flex items-end">
          <div className="bg-gray-100 border border-gray-300 rounded px-3 py-2">
            <p className="text-gray-600 text-sm">Total Raised Tickets : {filteredCount}</p>
          </div>
        </div>
      </div>

      {/* Table */}
      {!loading && <RaisedTicketsTable tickets={tickets} />}
    </div>
  )
}

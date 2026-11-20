import { useState } from 'react'
import { Button } from '../../components/ui/button'
import { Input } from '../../components/ui/input'
import { Search } from 'lucide-react'
import { toast } from 'sonner'
import { downloadTablePDF } from "../../utils/downloadTablePDF"
import { CustomDropdown } from '../../components/custom/CustomDropdown'
import CustomTable, { ColumnDef } from '../../components/custom/CustomTable'
import { useViewData } from './hooks/useViewData'
import { STDbar } from '../../components/custom/STDbar'
import { ProgressBar } from '../../components/ui/ProgressBar'
import { EmptyState } from '../../components/ui/EmptyState'

export default function ViewTab() {
  const { data: viewMachineData, loading, error, dropdownOptions } = useViewData();

  const [viewSearchQuery, setViewSearchQuery] = useState('')
  const [dateFrom, setDateFrom] = useState('')
  const [dateTo, setDateTo] = useState('')
  const [viewOrganization, setViewOrganization] = useState('All')
  const [viewLocation, setViewLocation] = useState('All')
  const [viewDetails, setViewDetails] = useState('All')
  const [viewSpecialization, setViewSpecialization] = useState('All')

  // ✅ Convert dropdown options to the format CustomDropdown expects
  const toDropdownFormat = (options: string[]) =>
    options.map((opt) => ({ label: opt, value: opt }))

  // ✅ Filter logic for all 4 dropdowns
  const filteredData = viewMachineData.filter((row) => {
    // Organization filter
    if (viewOrganization !== 'All' && row.org_id !== viewOrganization) return false

    // Location filter
    if (viewLocation !== 'All' && row.location !== viewLocation) return false

    // Details filter
    // the machine status is used instead of the details in the filter in every vere in the table too  
    if (viewDetails !== 'All' && row.status !== viewDetails) return false // the filter will be based on the M/C status removeingthe details 

    // Specialization filter
    if (viewSpecialization !== 'All' && row.specialization !== viewSpecialization) return false

    // Search filter
    if (viewSearchQuery) {
      const q = viewSearchQuery.toLowerCase()
      return (
        row.slNo.toLowerCase().includes(q) ||
        row.machineType.toLowerCase().includes(q) ||
        row.model.toLowerCase().includes(q) ||
        row.make.toLowerCase().includes(q) ||
        row.manufactured.toLowerCase().includes(q) ||
        row.qrCode.toLowerCase().includes(q) ||
        row.location.toLowerCase().includes(q) ||
        row.batch.toLowerCase().includes(q) ||
        // row.detail.toLowerCase().includes(q) ||
        row.status.toLowerCase().includes(q) ||  // showing and filtering the data based on the machine status on details 
        row.specialization.toLowerCase().includes(q)
      )
    }

    return true
  })

  const columns: ColumnDef[] = [
    { key: 'slNo', header: 'Sl no', type: 'text' },
    { key: 'qrCode', header: 'M/c QR', type: 'text' },
    // { key: 'detail', header: 'Detail', type: 'text' },
    { key: 'status', header: 'M/C Status', type: 'text' },
    { key: 'specialization', header: 'Specialization', type: 'text' },
    { key: 'machineType', header: 'Machine type', type: 'text' },
    { key: 'model', header: 'M/c model ', type: 'text' },
    { key: 'make', header: 'M/c make', type: 'text' },
    { key: 'manufactured', header: 'Manufactured', type: 'text' },
    { key: 'location', header: 'Locations', type: 'text' },
    { key: 'batch', header: 'Batch', type: 'text' },
  ]

  const handleViewDownload = () => {
    if (filteredData.length === 0) {
      toast.error("No data to download")
      return
    }
    const pdfColumns = [
      { header: "Sl no", key: "slNo" },
      { header: "M/c QR", key: "qrCode" },
      { header: "Detail", key: "detail" },
      { header: "Specialization", key: "specialization" },
      { header: "Machine type", key: "machineType" },
      { header: "M/c model", key: "model" },
      { header: "M/c make", key: "make" },
      { header: "Manufactured", key: "manufactured" },
      { header: "Locations", key: "location" },
      { header: "Batch", key: "batch" },
    ]
    const data = filteredData.map((row) => ({
      slNo: row.slNo,
      qrCode: row.qrCode,
      detail: row.detail,
      specialization: row.specialization,
      machineType: row.machineType,
      model: row.model,
      make: row.make,
      manufactured: row.manufactured,
      location: row.location,
      batch: row.batch,
    }))
    downloadTablePDF({
      title: `${viewDetails} - ${viewOrganization} - ${viewLocation}`,
      fileName: `${viewDetails.toLowerCase().replace(/\s+/g, "-")}-data.pdf`,
      columns: pdfColumns,
      data,
    })
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-center">
        <p className="text-red-600 mb-2">Error: {error}</p>
        <Button onClick={() => window.location.reload()}>Try Again</Button>
      </div>
    )
  }

  return (
    <>
      <ProgressBar loading={loading} />
      {/* Top dropdowns — now populated from API */}
      <div className="flex gap-4 mb-6 flex-wrap">
        {[
          {
            label: 'Organization',
            value: viewOrganization,
            set: setViewOrganization,
            options: toDropdownFormat(dropdownOptions.organizations),
            placeholder: 'All Organization',
          },
          {
            label: 'Location',
            value: viewLocation,
            set: setViewLocation,
            options: toDropdownFormat(dropdownOptions.locations),
            placeholder: 'All Location',
          },
          {
            label: 'Details',
            value: viewDetails,
            set: setViewDetails,
            //  for the dropdown filteration usng the machine status insteated of the details -> data 
            // options: toDropdownFormat(dropdownOptions.details),
            options: toDropdownFormat(dropdownOptions.status),
            placeholder: 'All Details',
          },
          {
            label: 'Specialization',
            value: viewSpecialization,
            set: setViewSpecialization,
            options: toDropdownFormat(dropdownOptions.specializations),
            placeholder: 'All Specialization',
          },
        ].map(({ label, value, set, options, placeholder }) => (
          <div key={label} className="flex flex-col gap-2">
            <label className="text-gray-600 text-sm">{label}</label>
            <CustomDropdown
              value={value}
              onValueChange={set}
              dummyOptions={options}
              useDummyData={true}
              placeholder={placeholder}
              triggerClassName="w-48"
            />
          </div>
        ))}
      </div>


      <div className="mb-6">
        {/* <h3 className="text-gray-800 mb-4">{viewDetails}</h3> */}

        {/* ✅ Sticky filter bar */}
        <STDbar
          searchQuery={viewSearchQuery}
          setSearchQuery={setViewSearchQuery}
          totalCount={filteredData.length}
          onDownload={handleViewDownload}
        />

        <CustomTable data={filteredData} columns={columns} stickyHeaderOffset={68} />
        {!loading && filteredData.length === 0 && (
          <EmptyState
            message={
              viewMachineData.length === 0
                ? 'No machines available.'
                : 'No results found.'
            }
            description={
              viewMachineData.length > 0
                ? 'Try adjusting your search or filters.'
                : undefined
            }
          />
        )}
      </div>
    </>
  )
}
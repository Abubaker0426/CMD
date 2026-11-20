import { useState } from 'react'
import { Button } from '../../components/ui/button'
import { Input } from '../../components/ui/input'
import { Search } from 'lucide-react'
import { toast } from 'sonner'
import { MachineDataTabProps } from '../../types/machineData'
import CustomTable, { ColumnDef } from '../../components/custom/CustomTable'
import { MachineDataColumns } from '../../constants/tableColumns/MachineDataColumns'
import PrintQRModal from '../../components/custom/PrintQR'
import { downloadTablePDF } from '../../utils/downloadTablePDF'
import { useMachineData } from './hooks/useMachineData'
import { ProgressBar } from '../../components/ui/ProgressBar'
import { EmptyState } from '../../components/ui/EmptyState'

export default function MachineDataTab({ onTabChange }: MachineDataTabProps) {
  const [qrModalOpen, setQrModalOpen] = useState(false)

  const {
    machineData,
    filteredMachineData,
    loading,

    // dropdown options from API
    orgOptions,
    machineTypeOptions,
    specializationOptions,
    locationOptions,

    editableRowId,
    selectedRows,
    searchQuery,
    isAllSelected,

    // validation errors
    machineRowErrors,

    setSearchQuery,
    handleAddRow,
    handleSave,
    handleEdit,
    handleDeleteRow,
    handleFieldChange,
    handleSelectAll,
    handleRowSelect,
  } = useMachineData()

  // ── Inject live API options into the dropdown columns ────────────────────
  // MachineDataColumns has hardcoded options; we override them here with API data.
  const columnsWithLiveOptions = MachineDataColumns.map((col) => {
    if (col.key === 'organization') return { ...col, options: orgOptions }
    if (col.key === 'machineType') return { ...col, options: machineTypeOptions }
    if (col.key === 'specialization') return { ...col, options: specializationOptions }
    if (col.key === 'location') return { ...col, options: locationOptions }
    return col
  })

  // ── Select-all checkbox prepended ────────────────────────────────────────
  const columns: ColumnDef[] = [
    {
      key: 'select',
      header: 'Select',
      type: 'checkbox',
      headerRender: () => (
        <input
          type="checkbox"
          checked={isAllSelected}
          onChange={(e) => handleSelectAll(e.target.checked)}
          className="w-4 h-4 rounded border-gray-400 accent-blue-500 cursor-pointer"
        />
      ),
    },
    ...columnsWithLiveOptions,
  ]

  // ── PDF ───────────────────────────────────────────────────────────────────
  const handleDownloadPDF = () => {
    downloadTablePDF({
      title: 'CMD Dashboard - Machine Data',
      fileName: 'machine-data.pdf',
      columns: [
        { header: 'SlNo', key: 'slNo' },
        { header: 'Barcode', key: 'barcode' },
        { header: 'Organization', key: 'organization' },
        { header: 'M/C ID', key: 'mcId' },
        { header: 'M/C Name', key: 'mcName' },
        { header: 'Entry DateTime', key: 'mcEntryDateTime' },
        { header: 'Machine Type', key: 'machineType' },
        { header: 'Specialization', key: 'specialization' },
        { header: 'Model', key: 'model' },
        { header: 'Make', key: 'make' },
        { header: 'Purchase Date', key: 'manufactured' },
      ],
      data: machineData,
    })
  }

  return (
    <>
      {/* ── Toolbar ───────────────────────────────────────────────────────── */}
      <div
        style={{ position: 'sticky', top: 0, zIndex: 30 }}
        className="bg-blue-50 p-4 rounded mb-6 flex items-center gap-6 flex-wrap justify-center"
      >
        <Button onClick={handleAddRow} className="bg-blue-500 hover:bg-blue-600 text-white px-6 rounded">
          ADD
        </Button>
        <Button onClick={handleSave} className="bg-green-500 hover:bg-green-600 text-white px-6 rounded">
          SAVE
        </Button>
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
        {/* ml-auto */}
        <span className="text-gray-700 ">
          Total M/c Count: {machineData.length}
        </span>

        <Button
          onClick={handleDownloadPDF}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 rounded"
        >
          DOWNLOAD PDF
        </Button>

        <Button
          onClick={() => {
            if (selectedRows.length === 0) {
              toast.error('Please select at least one machine')
              return
            }
            setQrModalOpen(true)
          }}
          className="bg-purple-500 hover:bg-purple-600 text-white px-4 rounded"
        >
          PRINT QR
        </Button>
      </div>

      {/* ── Loading state ─────────────────────────────────────────────────── */}
      <ProgressBar loading={loading} />

      {/* ── Table / Empty state ───────────────────────────────────────────── */}
      {!loading && filteredMachineData.length === 0 && (
        <EmptyState
          message={
            machineData.length === 0
              ? 'No machines available.'
              : 'No results found.'
          }
          description={
            machineData.length > 0 ? 'Try adjusting your search term.' : undefined
          }
        />
      )}

      {/* ── Table ─────────────────────────────────────────────────────────── */}
      {!loading && filteredMachineData.length > 0 && (
        <CustomTable
          data={filteredMachineData}
          columns={columns}
          stickyHeaderOffset={68}
          dropdownContentZIndex={0}
          selectedRows={selectedRows}
          editableRowId={editableRowId}
          onFieldChange={handleFieldChange}
          onEdit={handleEdit}
          onDelete={handleDeleteRow}
          onRowSelect={handleRowSelect}
          rowErrors={machineRowErrors}
        />
      )}

      {/* ── Print QR modal ────────────────────────────────────────────────── */}
      <PrintQRModal
        open={qrModalOpen}
        onClose={() => setQrModalOpen(false)}
        selectedRows={selectedRows}
        machineData={machineData}
      />
    </>
  )
}
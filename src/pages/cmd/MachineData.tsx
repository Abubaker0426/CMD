import { useState } from 'react'
import { toast } from 'sonner'
import { type MachineDataTabProps } from './types/machineData'
import CustomTable, { type ColumnDef } from '../../components/custom/CustomTable'
import { MachineDataColumns } from './constants/MachineDataColumns'
import PrintQRModal from '../../components/custom/PrintQR'
import { STDbar } from '../../components/custom/STDbar'
import { downloadTablePDF } from '../../utils/downloadTablePDF'
import { useMachineData } from './hooks/useMachineData'
import { ProgressBar } from '../../components/ui/ProgressBar'
import { EmptyState } from '../../components/ui/EmptyState'

export default function MachineDataTab({ onTabChange: _onTabChange }: MachineDataTabProps) {
  const [qrModalOpen, setQrModalOpen] = useState(false)

  const {
    machineData,
    filteredMachineData,
    loading,
    error,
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
      <STDbar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        totalCount={machineData.length}
        totalLabel="Total M/c Count"
        onAdd={handleAddRow}
        onSave={handleSave}
        onDownload={handleDownloadPDF}
        onPrintQR={() => {
          if (selectedRows.length === 0) {
            toast.error('Please select at least one machine')
            return
          }
          setQrModalOpen(true)
        }}
      />
      {/* ── Loading state ─────────────────────────────────────────────────── */}
      <ProgressBar loading={loading} />
      {/* ── Table / Empty state ───────────────────────────────────────────── */}
      {!loading && error ? (
        <EmptyState message="Unable to load machine data." />
      ) : !loading && filteredMachineData.length === 0 ? (
        <EmptyState
          message={machineData.length === 0 ? 'No machines available.' : 'No results found.'}
          description={machineData.length > 0 ? 'Try adjusting your search term.' : undefined}
        />
      ) : null}
      {/* ── Table ─────────────────────────────────────────────────────────── */}
      {!loading && !error && filteredMachineData.length > 0 && (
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

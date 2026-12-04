import { useState } from 'react'
import { toast } from 'sonner'
import CustomTable from '../../components/custom/CustomTable'
import { STDbar } from '../../components/custom/STDbar'
import DCReportModel from '../../components/common/cmdMachines/DCReportModel'
import { Input } from '../../components/ui/input'
import { EmptyState } from '../../components/ui/EmptyState'
import { downloadTablePDF } from '../../utils/downloadTablePDF'
import { flocations, initialTransfers, tlocations } from './constants/dcReportData'
import { createDCReportColumns } from './constants/DCReportColumns'
import type { TransferRow } from './types/dc-roport'

const dropdownOptions = (values: string[]) => values.map((value) => ({ label: value, value }))

export default function DCReport() {
  const [transfers, setTransfers] = useState<TransferRow[]>(initialTransfers)
  const [searchQuery, setSearchQuery] = useState('')
  const [editableRowId, setEditableRowId] = useState<string | null>(null)
  const [selectedRows, setSelectedRows] = useState<string[]>([])
  const [isDCReportOpen, setIsDCReportOpen] = useState(false)

  const filteredTransfers = transfers.filter((row) => {
    const query = searchQuery.trim().toLowerCase()
    return !query || Object.values(row).some((value) => value.toLowerCase().includes(query))
  })

  const handleAdd = () => {
    if (editableRowId) {
      toast.error('Save or delete the current row before adding another')
      return
    }

    const id = `transfer-${Date.now()}`
    setTransfers((rows) => [
      ...rows,
      {
        id,
        transferDate: '',
        fromLocation: '',
        toLocation: '',
        description: '',
        requiredBy: '',
        itemCode: '',
        quantityTransferred: '',
        transferNo: '',
        tinNo: '',
      },
    ])
    setEditableRowId(id)
    setSearchQuery('')
  }

  const handleFieldChange = (rowId: string, key: string, value: string) => {
    setTransfers((rows) => rows.map((row) => (row.id === rowId ? { ...row, [key]: value } : row)))
  }

  const handleSave = () => {
    if (!editableRowId) {
      toast.error('Select a row to save')
      return
    }

    const row = transfers.find((transfer) => transfer.id === editableRowId)
    if (!row) return

    if (
      !row.transferDate ||
      !row.fromLocation ||
      !row.toLocation ||
      !row.itemCode.trim() ||
      !row.quantityTransferred
    ) {
      toast.error('Complete the item code, quantity, date, and locations before saving')
      return
    }
    if (row.fromLocation === row.toLocation) {
      toast.error('From and To locations must be different')
      return
    }
    if (!Number.isInteger(Number(row.quantityTransferred)) || Number(row.quantityTransferred) < 1) {
      toast.error('Quantity transferred must be a whole number greater than zero')
      return
    }
    if (row.requiredBy && row.requiredBy < row.transferDate) {
      toast.error('Required By date cannot be before the transfer date')
      return
    }

    setEditableRowId(null)
    toast.success('Transfer row saved locally')
  }

  const handleEdit = (rowId: string) => {
    if (editableRowId && editableRowId !== rowId) {
      toast.error('Save the current row before editing another')
      return
    }
    setEditableRowId(rowId)
  }

  const handleDelete = (rowId: string) => {
    setTransfers((rows) => rows.filter((row) => row.id !== rowId))
    setSelectedRows((rows) => rows.filter((id) => id !== rowId))
    if (editableRowId === rowId) setEditableRowId(null)
    toast.success('Transfer row deleted')
  }

  const handleGenerateDC = () => {
    if (selectedRows.length === 0) {
      toast.error('Select at least one transfer row to generate the DC report')
      return
    }
    setIsDCReportOpen(true)
  }

  const handleSelectAll = (checked: boolean) => {
    setSelectedRows(checked ? transfers.map((row) => row.id) : [])
  }

  const handleRowSelect = (rowId: string, checked: boolean) => {
    setSelectedRows((rows) =>
      checked ? (rows.includes(rowId) ? rows : [...rows, rowId]) : rows.filter((id) => id !== rowId)
    )
  }

  const handleDownload = () => {
    downloadTablePDF({
      title: 'Machine Transfer Report',
      fileName: 'machine-transfer-report.pdf',
      columns: [
        { header: 'S.No', key: 'sno' },
        { header: 'Item Code', key: 'itemCode' },
        { header: 'Description', key: 'description' },
        { header: 'Quantity Transferred', key: 'quantityTransferred' },
        { header: 'Transfer Date', key: 'transferDate' },
        { header: 'From Location', key: 'fromLocation' },
        { header: 'To Location', key: 'toLocation' },
        { header: 'Required By', key: 'requiredBy' },
        { header: 'Transfer No.', key: 'transferNo' },
        { header: 'Tin No', key: 'tinNo' },
      ],
      data: filteredTransfers.map((row, index) => ({ sno: index + 1, ...row })),
    })
  }

  const renderTypedInput = (
    rowId: string,
    field: 'transferDate' | 'requiredBy' | 'quantityTransferred',
    type: 'date' | 'number'
  ) => {
    const row = transfers.find((transfer) => transfer.id === rowId)
    if (!row) return null

    return (
      <Input
        type={type}
        min={field === 'quantityTransferred' ? 1 : undefined}
        step={type === 'number' ? 1 : undefined}
        value={row[field]}
        disabled={editableRowId !== rowId}
        onChange={(event) => handleFieldChange(rowId, field, event.target.value)}
        className="w-36 bg-white"
        aria-label={field}
      />
    )
  }
  return (
    <>
      <STDbar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        totalCount={filteredTransfers.length}
        totalLabel="Total Transfers"
        onAdd={handleAdd}
        onSave={handleSave}
        onDownload={handleDownload}
        onDCReport={handleGenerateDC}
      />
      <div className="min-w-[2200px]">
        {filteredTransfers.length === 0 ? (
          <EmptyState
            message={transfers.length === 0 ? 'No transfer records.' : 'No results found.'}
            description={transfers.length > 0 ? 'Try adjusting your search term.' : undefined}
          />
        ) : (
          <CustomTable
            data={filteredTransfers.map((row, index) => ({ ...row, sno: index + 1 }))}
            columns={createDCReportColumns({
              transfers,
              selectedRows,
              handleSelectAll,
              renderTypedInput,
              fromLocations: flocations,
              toLocations: tlocations,
              dropdownOptions,
            })}
            stickyHeaderOffset={68}
            dropdownContentZIndex={0}
            selectedRows={selectedRows}
            editableRowId={editableRowId}
            onFieldChange={handleFieldChange}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onRowSelect={handleRowSelect}
          />
        )}
      </div>
      <DCReportModel
        open={isDCReportOpen}
        transfers={transfers.filter((row) => selectedRows.includes(row.id))}
        onClose={() => setIsDCReportOpen(false)}
      />
    </>
  )
}

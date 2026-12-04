import { useState } from 'react'
import { downloadTablePDF } from '../../utils/downloadTablePDF'
import CustomTable from '../../components/custom/CustomTable'
import { useWarehouse } from './hooks/useWarehouse'
import { STDbar } from '../../components/custom/STDbar'
import { ProgressBar } from '../../components/ui/ProgressBar'
import { EmptyState } from '../../components/ui/EmptyState'
import { InventoryColumns } from './constants/InventoryColumns'
import { toApiString } from '../../api/apiTypes'

export default function Inventory() {
  const [warehouseSearchTerm, setWarehouseSearchTerm] = useState('')
  const { data: warehouseData, loading, error } = useWarehouse()
  const transformedData = warehouseData.map((item, index) => ({
    sno: index + 1,
    machineId: toApiString(item.machine_code) || toApiString(item.machine_id),
    machineName: item.machine_name ?? '',
    location_name: item.location_name ?? '',
    batch: item.batch_id ?? '',
    whEntryDateTime: item.factory_in_date ? new Date(item.factory_in_date).toLocaleString() : '',
    batchEntryDateTime: item.batch_entry_date
      ? new Date(item.batch_entry_date).toLocaleString()
      : '',
    batchExitDateTime: item.batch_exit_date ? new Date(item.batch_exit_date).toLocaleString() : '',
    whExitDateTime: item.factory_out_date ? new Date(item.factory_out_date).toLocaleString() : '',
  }))

  const filteredWarehouseData = transformedData.filter((row) => {
    if (!warehouseSearchTerm) return true
    const q = warehouseSearchTerm.toLowerCase()
    return (
      row.machineId.toLowerCase().includes(q) ||
      row.machineName.toLowerCase().includes(q) ||
      row.location_name.toLowerCase().includes(q) ||
      row.batch.toLowerCase().includes(q) ||
      row.whEntryDateTime.toLowerCase().includes(q) ||
      row.batchEntryDateTime.toLowerCase().includes(q) ||
      row.batchExitDateTime.toLowerCase().includes(q) ||
      row.whExitDateTime.toLowerCase().includes(q)
    )
  })
  const handleWarehousePdfDownload = () => {
    const pdfData = filteredWarehouseData.map((row) => ({
      sno: row.sno.toString(),
      machineId: row.machineId,
      machineName: row.machineName,
      location: row.location_name,
      batch: row.batch,
      whEntryDateTime: row.whEntryDateTime,
      batchEntryDateTime: row.batchEntryDateTime,
      batchExitDateTime: row.batchExitDateTime || 'In Batch',
      whExitDateTime: row.whExitDateTime || 'In Warehouse',
    }))
    downloadTablePDF({
      title: 'Warehouse Report',
      fileName: 'warehouse-report.pdf',
      columns: [
        { header: 'S.No', key: 'sno' },
        { header: 'M/C ID', key: 'machineId' },
        { header: 'M/C Name', key: 'machineName' },
        { header: 'Location', key: 'location' },
        { header: 'Batch', key: 'batch' },
        { header: 'WH Entry Date & Time', key: 'whEntryDateTime' },
        { header: 'Batch Entry Date & Time', key: 'batchEntryDateTime' },
        { header: 'Batch Exit Date & Time', key: 'batchExitDateTime' },
        { header: 'WH Exit Date & Time', key: 'whExitDateTime' },
      ],
      data: pdfData,
    })
  }
  if (loading) {
    return (
      <div className="pt-1">
        <ProgressBar loading={loading} />
      </div>
    )
  }
  if (error) {
    return <EmptyState message="Unable to load inventory data." />
  }
  return (
    <>
      <STDbar
        searchQuery={warehouseSearchTerm}
        setSearchQuery={setWarehouseSearchTerm}
        totalCount={filteredWarehouseData.length}
        onDownload={handleWarehousePdfDownload}
      />
      {filteredWarehouseData.length === 0 ? (
        <EmptyState
          message={transformedData.length === 0 ? 'No warehouse data.' : 'No results found.'}
          description={transformedData.length > 0 ? 'Try adjusting your search term.' : undefined}
        />
      ) : (
        <CustomTable
          data={filteredWarehouseData}
          columns={InventoryColumns}
          stickyHeaderOffset={68}
        />
      )}
    </>
  )
}

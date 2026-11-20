import { useState } from 'react'
import { Button } from '../../components/ui/button'
import { Input } from '../../components/ui/input'
import { Search } from 'lucide-react'
import { toast } from 'sonner'
import { downloadTablePDF } from "../../utils/downloadTablePDF"
import { MasterTable } from '../../components/common/masterCreation/MasterTable'
import { useMasterData } from './hooks/useMasterData'
import { masterConfigs, MasterType } from '../../config/masterTypes'
import { ProgressBar } from '../../components/ui/ProgressBar'
import { EmptyState } from '../../components/ui/EmptyState'

function MasterContent({ masterSubTab, masterSearchQuery, onSearchChange }: { masterSubTab: MasterType, masterSearchQuery: string, onSearchChange: (query: string) => void }) {
  const config = masterConfigs[masterSubTab]
  const { data, loading, editableId, setEditableId, addRow, updateRow, deleteRow, logoutUser, saveData, rowErrors } =
    useMasterData({ initialData: config.initialData, masterKey: masterSubTab, apiConfig: config.apiConfig, fieldMap: config.fieldMap, createMap: config.createMap, updateMap: config.updateMap, transforms: config.transforms })

  const filteredData = data.filter((row) => {
    if (!masterSearchQuery) return true
    const searchLower = masterSearchQuery.toLowerCase()
    return config.columns.some((col) =>
      String((row as any)[col.key]).toLowerCase().includes(searchLower)
    )
  })

  const handleMasterAdd = () => addRow(config.getNewRow())
  const handleMasterSave = () => saveData(config.columns.map((col) => col.key))
  const handleMasterEdit = (id: string) => { setEditableId(id); toast.success('Edit mode enabled for this row') }
  const handleMasterDelete = (id: string) => deleteRow(id)
  const handleMasterLogout = (id: string) => logoutUser(id)

  const handleMasterDownload = () => {
    const columns = [
      { header: "SL NO", key: "slNo" },
      ...config.columns.map((col) => ({ header: col.label, key: col.key })),
    ]
    const formattedData = data.map((row) => ({
      slNo: row.slNo,
      ...config.columns.reduce((acc, col) => {
        acc[col.key] = (row as any)[col.key] || ""
        return acc
      }, {} as Record<string, any>),
    }))
    downloadTablePDF({
      title: `${config.title} Master Data`,
      fileName: `${config.title.toLowerCase().replace(/\s+/g, "-")}.pdf`,
      columns,
      data: formattedData,
    })
  }

  return (
    <>
      <ProgressBar loading={loading} />
      <div
        style={{ position: 'sticky', top: 0, zIndex: 30 }}
        className="bg-blue-50 p-4 rounded mb-6 flex items-center gap-4 flex-wrap"
      >
        <Button onClick={handleMasterAdd} className="bg-blue-500 hover:bg-blue-600 text-white px-6 rounded">ADD</Button>
        <Button onClick={handleMasterSave} className="bg-green-500 hover:bg-green-600 text-white px-6 rounded">SAVE</Button>
        <div className="relative w-64">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <Input type="text" placeholder="Search..." value={masterSearchQuery} onChange={(e) => onSearchChange(e.target.value)} className="pl-10 bg-white border-gray-300 rounded" />
        </div>
        <Button onClick={handleMasterDownload} className="bg-blue-500 hover:bg-blue-600 text-white px-4 rounded ml-auto">DOWNLOAD PDF</Button>
      </div>
      <MasterTable
        title={config.title}
        columns={config.columns}
        data={filteredData}
        editableId={editableId}
        onEdit={handleMasterEdit}
        onDelete={handleMasterDelete}
        onLogout={handleMasterLogout}
        onFieldChange={updateRow}
        actions={config.actions}
        rowErrors={rowErrors}
      />
      {!loading && filteredData.length === 0 && (
        <EmptyState
          message={
            data.length === 0
              ? 'No master data.'
              : 'No results found.'
          }
          description={
            data.length > 0 ? 'Try adjusting your search term.' : undefined
          }
        />
      )}
    </>
  )
}

export default function MasterCreationTab() {
  const [masterSubTab, setMasterSubTab] = useState<MasterType>('mc-type')
  const [masterSearchQuery, setMasterSearchQuery] = useState('')
  return (
    <>
      <div className="flex gap-6 ">
        <div className="w-48 flex-shrink-0 ">
          {/* this is the sIde TABs  */}
          <div className="border border-gray-200 rounded-sm overflow-hidden bg-white sticky top-0 z-10  ">
            {Object.keys(masterConfigs).map((key) => {
              const masterKey = key as MasterType
              return (
                <button
                  key={masterKey}
                  onClick={() => {
                    setMasterSubTab(masterKey)
                    setMasterSearchQuery('') // Reset search when switching tabs
                  }}
                  className={`w-full px-4 py-3 text-left border-b border-gray-200 transition-colors 
                    ${masterSubTab === masterKey ? 'bg-gray-200 text-gray-800' : 'bg-white text-gray-600 hover:bg-gray-50'
                    }`}
                >
                  {masterConfigs[masterKey].title}
                </button>
              )
            })}
          </div>
        </div>
        <div className="flex-1 ">
          {/* key=masterSubTab forces full remount on tab switch — clears all local state including unsaved rows */}
          <MasterContent key={masterSubTab} masterSubTab={masterSubTab} masterSearchQuery={masterSearchQuery} onSearchChange={setMasterSearchQuery} />
        </div>
      </div>
    </>
  )
}
import { useState } from 'react'
import { toast } from 'sonner'
import { downloadTablePDF } from '../../utils/downloadTablePDF'
import { STDbar } from '../../components/custom/STDbar'
import { MasterTable } from '../../components/common/masterCreation/MasterTable'
import { useMasterData } from './hooks/useMasterData'
import { masterConfigs, type MasterType } from '../../config/masterTypes'
import { ProgressBar } from '../../components/ui/ProgressBar'
import { EmptyState } from '../../components/ui/EmptyState'
import { useMasterLocations } from './hooks/useMasterLocations'

const masterTypeKeys = Object.keys(masterConfigs).filter((key): key is MasterType =>
  Object.prototype.hasOwnProperty.call(masterConfigs, key)
)

function MasterContent({
  masterSubTab,
  masterSearchQuery,
  onSearchChange,
}: {
  masterSubTab: MasterType
  masterSearchQuery: string
  onSearchChange: (query: string) => void
}) {
  const config = masterConfigs[masterSubTab]
  const { locationOptions, locationsLoading } = useMasterLocations(masterSubTab === 'users')

  const columns = config.columns.map((column) =>
    masterSubTab === 'users' && column.key === 'location'
      ? { ...column, options: locationOptions, loading: locationsLoading }
      : column
  )

  const {
    data,
    loading,
    error,
    editableId,
    setEditableId,
    addRow,
    updateRow,
    deleteRow,
    logoutUser,
    saveData,
    rowErrors,
  } = useMasterData({
    initialData: config.initialData,
    masterKey: masterSubTab,
    fieldMap: config.fieldMap,
    createMap: config.createMap,
    updateMap: config.updateMap,
    transforms: config.transforms,
  })

  const filteredData = data.filter((row) => {
    if (!masterSearchQuery) return true
    const searchLower = masterSearchQuery.toLowerCase()
    return columns.some((col) =>
      String(row[col.key] ?? '')
        .toLowerCase()
        .includes(searchLower)
    )
  })

  const handleMasterAdd = () => addRow(config.getNewRow())
  const handleMasterSave = () => saveData(columns.map((col) => col.key))
  const handleMasterEdit = (id: string) => {
    setEditableId(id)
    toast.success('Edit mode enabled for this row')
  }
  const handleMasterDelete = (id: string) => deleteRow(id)
  const handleMasterLogout = (id: string) => logoutUser(id)

  const handleMasterDownload = () => {
    const downloadColumns = [
      { header: 'SL NO', key: 'slNo' },
      ...columns.map((col) => ({ header: col.label, key: col.key })),
    ]
    const formattedData = data.map((row) => {
      return Object.fromEntries([
        ['slNo', row.slNo],
        ...columns.map((col) => [col.key, row[col.key] ?? '']),
      ])
    })
    downloadTablePDF({
      title: `${config.title} Master Data`,
      fileName: `${config.title.toLowerCase().replace(/\s+/g, '-')}.pdf`,
      columns: downloadColumns,
      data: formattedData,
    })
  }

  return (
    <>
      <ProgressBar loading={loading} />
      <STDbar
        searchQuery={masterSearchQuery}
        setSearchQuery={onSearchChange}
        totalCount={data.length}
        totalLabel={`Total ${config.title}`}
        onAdd={handleMasterAdd}
        onSave={handleMasterSave}
        onDownload={handleMasterDownload}
      />
      {filteredData.length > 0 ? (
        <MasterTable
          title={config.title}
          columns={columns}
          data={filteredData}
          editableId={editableId}
          onEdit={handleMasterEdit}
          onDelete={handleMasterDelete}
          onLogout={handleMasterLogout}
          onFieldChange={updateRow}
          actions={config.actions}
          rowErrors={rowErrors}
        />
      ) : (
        !loading && (
          <EmptyState
            message={
              error
                ? `Unable to load ${config.title.toLowerCase()} data.`
                : data.length === 0
                  ? 'No master data.'
                  : 'No results found.'
            }
            description={data.length > 0 ? 'Try adjusting your search term.' : undefined}
          />
        )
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
            {masterTypeKeys.map((masterKey) => {
              return (
                <button
                  key={masterKey}
                  onClick={() => {
                    setMasterSubTab(masterKey)
                    setMasterSearchQuery('') // Reset search when switching tabs
                  }}
                  className={`w-full px-4 py-3 text-left border-b border-gray-200 transition-colors 
                    ${
                      masterSubTab === masterKey
                        ? 'bg-gray-200 text-gray-800'
                        : 'bg-white text-gray-600 hover:bg-gray-50'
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
          <MasterContent
            key={masterSubTab}
            masterSubTab={masterSubTab}
            masterSearchQuery={masterSearchQuery}
            onSearchChange={setMasterSearchQuery}
          />
        </div>
      </div>
    </>
  )
}

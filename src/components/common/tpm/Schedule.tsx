import { useState } from 'react'
import { CustomDropdown } from '../../custom/CustomDropdown'
import { TPMMachineDetailsModel } from './TPMMachineDetailsModel'
import { TPMMachineTable } from './TPMMachineTable'
import { TPMMachine } from '../../../types/tpm'
import { STDbar } from '../../custom/STDbar'
import { downloadTablePDF } from '../../../utils/downloadTablePDF'
import {ScheduleProps} from '../../../types/scheduleTypes'
import { ProgressBar } from '../../ui/ProgressBar'
import { EmptyState } from '../../ui/EmptyState'

const Schedule = ({ type, machines, loading = false, locations = [], batches = [], }: ScheduleProps) => {
    const [viewLocation, setViewLocation] = useState('All Locations')
    const [viewBatchs, setViewBatchs] = useState('All Batchs')
    const [searchQuery, setSearchQuery] = useState('')
    const [selectedMachine, setSelectedMachine] = useState<TPMMachine | null>(null)
    const [isPanelOpen, setIsPanelOpen] = useState(false)
    //  FILTER + SEARCH (UI responsibility)
    const filteredMachines = machines.filter((machine) => {
        if (viewLocation !== 'All Locations' && machine.location !== viewLocation)
            return false
        if (viewBatchs !== 'All Batchs' && machine.line !== viewBatchs)
            return false
        if (
            searchQuery &&
            !machine.machineName.toLowerCase().includes(searchQuery.toLowerCase())
        )
            return false
        return true
    })
    // the downloadt logic 
    const handleDownload = () => {
        if (filteredMachines.length === 0) {
            return
        }

        const columns = [
            { header: "S.No", key: "sno" },
            { header: "Machine ID", key: "machineId" },
            { header: "Machine Name", key: "machineName" },
            { header: "Location", key: "location" },
            { header: "Batch", key: "line" },
            { header: "Last Scan", key: "lastScanTime" },
            { header: "Status", key: "pmStatus" },
        ]
        const data = filteredMachines.map((m, index) => ({
            sno: index + 1,
            machineId: m.machineId,
            machineName: m.machineName,
            location: m.location,
            line: m.line,
            lastScanTime: m.lastScanTime,
            pmStatus: m.pmStatus,
        }))
        downloadTablePDF({
            title: `${type} Maintenance Machines`,
            fileName: `${type.toLowerCase()}-machines.pdf`,
            columns,
            data,
        })
    }
    return (
        <div className="space-y-6">
            {/* 🔹 FILTERS */}
            <div className="flex flex-wrap items-end gap-4 mt-5">
                <div className="flex flex-col">
                    <label className="text-gray-600 text-sm mb-1">Location</label>
                    <CustomDropdown
                        value={viewLocation}
                        onValueChange={setViewLocation}
                        dummyOptions={locations}
                        useDummyData={true}
                        placeholder="All Location"
                        triggerClassName="w-48"
                    />
                </div>
                <div className="flex flex-col">
                    <label className="text-gray-600 text-sm mb-1">Batchs</label>
                    <CustomDropdown
                        value={viewBatchs}
                        onValueChange={setViewBatchs}
                        dummyOptions={batches}
                        useDummyData={true}
                        placeholder="All Batchs"
                        triggerClassName="w-48"
                    />
                </div>
            </div>
            <STDbar
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                totalCount={filteredMachines.length}
                onDownload={handleDownload}
            />
            <ProgressBar loading={loading} />
            {/* 🔹 TABLE */}
            {!loading && filteredMachines.length === 0 && (
                <EmptyState
                    message={
                        machines.length === 0
                            ? 'No TPM records.'
                            : 'No results found.'
                    }
                    description={
                        machines.length > 0
                            ? 'Try adjusting your search or filters.'
                            : undefined
                    }
                />
            )}
            {!loading && filteredMachines.length > 0 && (
                <TPMMachineTable
                    machines={filteredMachines}
                    onViewDetails={(machine) => {
                        setSelectedMachine(machine)
                        setIsPanelOpen(true)
                    }}
                />
            )}
            {/* MODAL */}
            {selectedMachine && (
                <TPMMachineDetailsModel
                    isOpen={isPanelOpen}
                    onClose={() => {
                        setIsPanelOpen(false)
                        setSelectedMachine(null)
                    }}
                    machineId={selectedMachine.machineId}
                    machineName={selectedMachine.machineName}
                    location={selectedMachine.location}
                    batch={selectedMachine.line}
                    lastScanTime={selectedMachine.lastScanTime}
                    scheduleType={selectedMachine.scheduleType}
                    // 🔥 THIS IS THE MAIN FIX
                    tasks={selectedMachine.tasks || []}
                    trackLogs={selectedMachine.tasks || []} // optional (same data for now)
                    // make={selectedMachine.make}
                    // model={selectedMachine.model}
                    status={selectedMachine.pmStatus}
                    remark={selectedMachine.remarks}
                     performed_by={selectedMachine.performed_by}
                />
            )}
        </div>
    )
}

export default Schedule
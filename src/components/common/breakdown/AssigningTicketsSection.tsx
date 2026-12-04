import { useState } from 'react'
import { Clock, AlertCircle, Package } from 'lucide-react'
import { AccordionSection } from '../../custom/AccordionSection'
import { PendingTicketsTable } from './tables/PendingTickets'
import { NotAttendedTicketsTable } from './tables/NotAttendedTickets'
import { ReplacementTicketsTable } from './tables/ReplacementTicket'
import { AssignTechnicianFromListModal } from './modals/AssignTechnicianFromListModal'
import { CustomDropdown } from '../../custom/CustomDropdown'
import { type AssigningTicketsSectionProps } from '../../../pages/breakdown/types/assigningTicketsSection'
import { ProgressBar } from '../../ui/ProgressBar'

export function AssigningTicketsSection({
  pendingTickets,
  pendingLoading,
  pendingError,
  pendingDropdownOptions,
  pendingSelectedLocation,
  pendingSelectedBatch,
  onPendingLocationChange,
  onPendingBatchChange,
  // not attended
  notAttendedTickets,
  notAttendedLoading,
  notAttendedError,
  notAttendedDropdownOptions,
  notAttendedSelectedLocation,
  notAttendedSelectedBatch,
  onNotAttendedLocationChange,
  onNotAttendedBatchChange,
  // replace
  replacementTickets,
  replacementLoading,
  // Assigning
  onAssignPending,
  onAssignNotAttended,
  onApproveReplacement,
  // Reload actions
  onReloadPending,
  onReloadNotAttended,
}: AssigningTicketsSectionProps) {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedTicketId, setSelectedTicketId] = useState('')
  const [selectedType, setSelectedType] = useState<'pending' | 'not_attended'>('pending')

  const handleOpenAssignModal = (ticketId: string, type: 'pending' | 'not_attended') => {
    setSelectedTicketId(ticketId)
    setSelectedType(type)
    setIsModalOpen(true)
  }

  const pendingLocationOptions = pendingDropdownOptions.locations.map((loc: string) => ({
    label: loc,
    value: loc,
  }))

  const pendingBatchOptions = pendingDropdownOptions.batches.map((batch: string) => ({
    label: batch,
    value: batch,
  }))

  const notAttendedLocationOptions = notAttendedDropdownOptions.locations.map((loc: string) => ({
    label: loc,
    value: loc,
  }))

  const notAttendedBatchOptions = notAttendedDropdownOptions.batches.map((batch: string) => ({
    label: batch,
    value: batch,
  }))

  return (
    <div className="space-y-4">
      {/* Pending Tickets */}
      <AccordionSection
        icon={<Clock className="w-5 h-5 text-orange-600" />}
        title="Pending Tickets"
        count={pendingTickets.length}
        countColor="bg-orange-100 text-orange-700"
        description="Tickets not assigned yet"
        emptyMessage="No pending tickets"
        isEmpty={false}
        defaultOpen={false}
        // reload
        onReload={onReloadPending}
        isReloading={pendingLoading}
        reloadTitle="Re-load"
      >
        {/* Pending Filters */}
        <div className="flex flex-wrap items-end gap-4 mb-4">
          <div className="flex flex-col">
            <label className="text-gray-600 text-sm mb-1">Location</label>
            <CustomDropdown
              value={pendingSelectedLocation}
              onValueChange={onPendingLocationChange}
              dummyOptions={pendingLocationOptions}
              useDummyData
              placeholder="All Locations"
              triggerClassName="w-44"
            />
          </div>
          <div className="flex flex-col">
            <label className="text-gray-600 text-sm mb-1">Batch</label>
            <CustomDropdown
              value={pendingSelectedBatch}
              onValueChange={onPendingBatchChange}
              dummyOptions={pendingBatchOptions}
              useDummyData
              placeholder="All Batches"
              triggerClassName="w-44"
            />
          </div>
        </div>

        <ProgressBar loading={pendingLoading ?? false} />
        <PendingTicketsTable
          tickets={pendingTickets}
          loading={pendingLoading}
          emptyMessage={pendingError ? 'Unable to load pending tickets.' : 'No pending tickets'}
          onAssignClick={(ticketId) => handleOpenAssignModal(ticketId, 'pending')}
        />
      </AccordionSection>

      {/* Not Attended Tickets */}
      <AccordionSection
        icon={<AlertCircle className="w-5 h-5 text-red-600" />}
        title="Not Attended Tickets"
        count={notAttendedTickets.length}
        countColor="bg-red-100 text-red-700"
        description="Not attended by technician"
        emptyMessage="No tickets"
        isEmpty={false}
        defaultOpen={false}
        // reload
        onReload={onReloadNotAttended}
        isReloading={notAttendedLoading}
        reloadTitle="Re-load"
      >
        {/* Not Attended Filters */}
        <div className="flex flex-wrap items-end gap-4 mb-4">
          <div className="flex flex-col">
            <label className="text-gray-600 text-sm mb-1">Location</label>
            <CustomDropdown
              value={notAttendedSelectedLocation}
              onValueChange={onNotAttendedLocationChange}
              dummyOptions={notAttendedLocationOptions}
              useDummyData
              placeholder="All Locations"
              triggerClassName="w-44"
            />
          </div>
          <div className="flex flex-col">
            <label className="text-gray-600 text-sm mb-1">Batch</label>
            <CustomDropdown
              value={notAttendedSelectedBatch}
              onValueChange={onNotAttendedBatchChange}
              dummyOptions={notAttendedBatchOptions}
              useDummyData
              placeholder="All Batches"
              triggerClassName="w-44"
            />
          </div>
        </div>

        <ProgressBar loading={notAttendedLoading ?? false} />
        <NotAttendedTicketsTable
          tickets={notAttendedTickets}
          loading={notAttendedLoading}
          emptyMessage={
            notAttendedError ? 'Unable to load not attended tickets.' : 'No not attended tickets'
          }
          onAssignClick={(ticketId) => handleOpenAssignModal(ticketId, 'not_attended')}
        />
      </AccordionSection>

      {/* Replacement machine requests */}
      <AccordionSection
        icon={<Package className="w-5 h-5 text-indigo-600" />}
        title="Replace Parts Requests"
        count={replacementTickets.length}
        countColor="bg-indigo-100 text-indigo-700"
        description="Tickets awaiting machine replacement"
        emptyMessage="No replacement requests"
        isEmpty={false}
        defaultOpen={false}
        reloadTitle="Re-load"
      >
        <ReplacementTicketsTable
          tickets={replacementTickets}
          loading={replacementLoading}
          onApprove={onApproveReplacement}
        />
      </AccordionSection>

      <AssignTechnicianFromListModal
        isOpen={isModalOpen}
        ticketId={selectedTicketId}
        onClose={() => {
          setIsModalOpen(false)
          setSelectedTicketId('')
        }}
        onAssign={async (technicianId) => {
          if (selectedType === 'pending') {
            await onAssignPending(selectedTicketId, technicianId)
          } else {
            await onAssignNotAttended(selectedTicketId, technicianId)
          }
          setIsModalOpen(false)
          setSelectedTicketId('')
        }}
      />
    </div>
  )
}

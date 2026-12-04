import { AssigningTicketsSection } from '../../components/common/breakdown/AssigningTicketsSection'
import { usePendingTickets } from './hooks/usePendingTickets'
import { useNotAttendedTickets } from './hooks/useNotAttendedTickets'
import { useAssignTicket } from './hooks/useAssignTicket'
// Temporary dummy data
import { replacementTicketsData } from './constants/BreakdownData'
import { toast } from 'sonner'

export default function AssigningTicketsScreen() {
  // Pending Tickets Hook
  const {
    tickets: pendingTickets,
    loading: pendingLoading,
    error: pendingError,
    dropdownOptions: pendingDropdownOptions,
    selectedLocation: pendingSelectedLocation,
    selectedBatch: pendingSelectedBatch,
    setSelectedLocation: setPendingSelectedLocation,
    setSelectedBatch: setPendingSelectedBatch,
    fetchPendingTickets,
  } = usePendingTickets()

  // Not Attended Tickets Hook
  const {
    tickets: notAttendedTickets,
    loading: notAttendedLoading,
    error: notAttendedError,
    dropdownOptions: notAttendedDropdownOptions,
    selectedLocation: notAttendedSelectedLocation,
    selectedBatch: notAttendedSelectedBatch,
    setSelectedLocation: setNotAttendedSelectedLocation,
    setSelectedBatch: setNotAttendedSelectedBatch,
    fetchNotAttendedTickets,
  } = useNotAttendedTickets()

  // Replace data
  const replacementLoading = false

  const handleApproveReplacement = async () => {
    toast.info('Replacement approval is demo-only; no backend update was made.')
  }

  // Assign Ticket
  const { assignTicket } = useAssignTicket({
    onSuccess: async () => {
      await fetchPendingTickets()
      await fetchNotAttendedTickets()
    },
  })
  // pending
  const handleAssignPending = async (ticketId: string, technicianId: string) => {
    await assignTicket({ ticketId, technicianId, assignmentType: 'pending' })
  }
  // not_attended
  const handleAssignNotAttended = async (ticketId: string, technicianId: string) => {
    await assignTicket({ ticketId, technicianId, assignmentType: 'not_attended' })
  }

  return (
    <div>
      <AssigningTicketsSection
        // Pending
        pendingTickets={pendingTickets}
        pendingLoading={pendingLoading}
        pendingError={pendingError}
        pendingDropdownOptions={pendingDropdownOptions}
        pendingSelectedLocation={pendingSelectedLocation}
        pendingSelectedBatch={pendingSelectedBatch}
        onPendingLocationChange={setPendingSelectedLocation}
        onPendingBatchChange={setPendingSelectedBatch}
        // Not Attended
        notAttendedTickets={notAttendedTickets}
        notAttendedLoading={notAttendedLoading}
        notAttendedError={notAttendedError}
        notAttendedDropdownOptions={notAttendedDropdownOptions}
        notAttendedSelectedLocation={notAttendedSelectedLocation}
        notAttendedSelectedBatch={notAttendedSelectedBatch}
        onNotAttendedLocationChange={setNotAttendedSelectedLocation}
        onNotAttendedBatchChange={setNotAttendedSelectedBatch}
        // Replacement
        replacementTickets={replacementTicketsData}
        replacementLoading={replacementLoading}
        // Actions
        onAssignPending={handleAssignPending}
        onAssignNotAttended={handleAssignNotAttended}
        onApproveReplacement={handleApproveReplacement}
        //  reload actions
        onReloadPending={fetchPendingTickets}
        onReloadNotAttended={fetchNotAttendedTickets}
      />
    </div>
  )
}

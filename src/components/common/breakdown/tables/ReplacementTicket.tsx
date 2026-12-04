import { useState } from 'react'
import CustomTable from '../../../custom/CustomTable'
import { ReplacePartModal } from '../modals/ReplaceMachineModal'
import {
  type ReplacementTicket,
  type ReplacementTicketsTableProps,
} from '../../../../pages/breakdown/types/replacementTicket'
import { EmptyState } from '../../../ui/EmptyState'
import { getReplacementColumns } from './BreakdownColums'

export function ReplacementTicketsTable({
  tickets,
  onApprove,
  loading = false,
}: ReplacementTicketsTableProps) {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedTicket, setSelectedTicket] = useState<ReplacementTicket | null>(null)
  const [approving, setApproving] = useState(false)

  const handleApproveClick = (ticketId: string) => {
    const ticket = tickets.find((item) => item.ticketId === ticketId)
    if (!ticket) return
    setSelectedTicket(ticket)
    setIsModalOpen(true)
  }

  const handleConfirmReplacement = async (replacementMachineId: string) => {
    if (!selectedTicket) return

    setApproving(true)
    try {
      await onApprove(selectedTicket.ticketId, replacementMachineId)
      setIsModalOpen(false)
      setSelectedTicket(null)
    } finally {
      setApproving(false)
    }
  }

  const columns = getReplacementColumns(
    handleApproveClick,
    approving,
    selectedTicket?.ticketId ?? null
  )

  if (tickets.length === 0 && !loading) {
    return <EmptyState message="No replacement requests." />
  }

  return (
    <>
      <CustomTable
        data={tickets.map((ticket, index) => ({ ...ticket, sno: index + 1 }))}
        columns={columns}
      />

      <ReplacePartModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false)
          setSelectedTicket(null)
        }}
        onReplace={handleConfirmReplacement}
      />
    </>
  )
}

import { useState } from 'react'
import { Button } from '../../../ui/button'
import CustomTable, { ColumnDef } from '../../../custom/CustomTable'
import { ReplacePartModal } from '../modals/ReplaceMachineModal'
import { ReplacementTicket, ReplacementTicketsTableProps } from '../../../../types/replacementTicket'
import { EmptyState } from '../../../ui/EmptyState'


export function ReplacementTicketsTable({ tickets, onApprove, loading = false }: ReplacementTicketsTableProps) {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedTicket, setSelectedTicket] = useState<ReplacementTicket | null>(null)
  const [approving, setApproving] = useState(false)

  const handleApproveClick = (ticket: ReplacementTicket) => {
    setSelectedTicket(ticket)
    setIsModalOpen(true)
  }

  const handleConfirmReplacement = async (replacementMachineId: string) => {
    if (selectedTicket) {
      setApproving(true)
      await onApprove(selectedTicket.ticketId, replacementMachineId)
      setApproving(false)
      setIsModalOpen(false)
      setSelectedTicket(null)
    }
  }

  const columns: ColumnDef[] = [
    { key: 'sno', header: 'S.No', type: 'text' },
    { key: 'ticketId', header: 'Machine ID', type: 'text' },
    { key: 'machine', header: 'Machine Name', type: 'text' },
    { key: 'requestedBy', header: 'Requested By', type: 'text' },
    { key: 'partrequested', header: 'Part Requested', type: 'text' },
    { key: 'partCount', header: 'Part Count', type: 'text' },
    // { key: 'approvedBy', header: 'Approved By', type: 'text' },
    { key: 'location', header: 'Location', type: 'text' },
    { key: 'batch', header: 'Batch', type: 'text' },
    // { key: 'condition', header: 'Condition', type: 'text' },

    { key: 'status', header: 'status', type: 'text' },

    { key: 'date', header: 'date', type: 'text' },
    {
      key: 'action',
      header: 'Action',
      type: 'text',
      render: (_, row) => (
        <Button
          onClick={() => handleApproveClick(row)}
          className="bg-teal-600 hover:bg-teal-700 text-white px-3 py-1 rounded text-sm"
          disabled={approving}
        >
          {approving && selectedTicket?.ticketId === row.ticketId ? 'Approving...' : 'Approve'}
        </Button>
      ),
    },
  ]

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
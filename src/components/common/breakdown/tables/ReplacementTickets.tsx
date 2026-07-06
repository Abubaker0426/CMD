import { useState } from 'react'
import { Button } from '../../../ui/button'
import CustomTable, { ColumnDef } from '../../../custom/CustomTable'
import { ReplaceMachineModal } from '../modals/ReplaceMachineModal'
import { ReplacementTicket, ReplacementTicketsTableProps } from '../../../../types/replacementTicket'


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
    { key: 'location', header: 'Location', type: 'text' },
    { key: 'batch', header: 'Batch', type: 'text' },
    { key: 'condition', header: 'Condition', type: 'text' },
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
          {approving && selectedTicket?.ticketId === row.ticketId ? 'Approving...' : 'Approve Replacement'}
        </Button>
      ),
    },
  ]

  if (loading) {
    return (
      <div className="flex justify-center items-center py-8">
        <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-teal-500"></div>
        <span className="ml-2 text-gray-500">Loading replacement requests...</span>
      </div>
    )
  }

  if (tickets.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        No replacement requests
      </div>
    )
  }

  return (
    <>
      <CustomTable
        data={tickets.map((ticket, index) => ({ ...ticket, sno: index + 1 }))}
        columns={columns}
      />

      <ReplaceMachineModal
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
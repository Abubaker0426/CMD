import { useState } from 'react'
import { toast } from 'sonner'
import { assignTicketAPI } from '../../../api/ApiServices'
import {
  type AssignTicketPayload,
  type UseAssignTicketProps,
} from '../types/assigningTicketsSection'
import { getErrorMessage } from '../../../utils/masterHelpers'

export const useAssignTicket = ({ onSuccess }: UseAssignTicketProps = {}) => {
  const [assigning, setAssigning] = useState(false)
  const assignTicket = async ({ ticketId, technicianId, assignmentType }: AssignTicketPayload) => {
    try {
      setAssigning(true)
      await assignTicketAPI({
        ticket_id: Number(ticketId),
        assigned_to: Number(technicianId),
        assignment_type: assignmentType,
      })
      toast.success('Technician assigned successfully')
      // Refresh parent data
      if (onSuccess) {
        await onSuccess()
      }
      return true
    } catch (error: unknown) {
      console.warn(error)
      toast.error(getErrorMessage(error, 'Failed to assign technician'))
      return false
    } finally {
      setAssigning(false)
    }
  }
  return {
    assignTicket,
    assigning,
  }
}

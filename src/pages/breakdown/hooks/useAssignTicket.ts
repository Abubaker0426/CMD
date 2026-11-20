import { useState } from 'react'
import { toast } from 'sonner'
import { assignTicketAPI } from '../../../api/ApiServices'
import { AssignTicketPayload, UseAssignTicketProps } from '../../../types/AssigningTicketsSection'


export const useAssignTicket = ({onSuccess,}: UseAssignTicketProps = {}) => {
    const [assigning, setAssigning] = useState(false)
    const assignTicket = async ({ ticketId, technicianId, assignmentType, }: AssignTicketPayload) => {
        try {
            setAssigning(true)
            await assignTicketAPI({
                    ticket_id: Number(ticketId),
                    assigned_to: Number(technicianId),
                    assignment_type: assignmentType,
                })
            toast.success(
                'Technician assigned successfully'
            )
            // Refresh parent data
            if (onSuccess) {
                await onSuccess()
            }
            return true
        } catch (error: any) {
            console.log(error)
            toast.error(
                error?.response?.data?.message ||
                'Failed to assign technician'
            )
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
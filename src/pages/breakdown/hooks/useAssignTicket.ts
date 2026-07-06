import { useState } from 'react'
import { toast } from 'sonner'
import { apiClient } from '../../../api/client'
import { API_ENDPOINTS } from '../../../api/endpoints'
import { AssignTicketPayload, UseAssignTicketProps } from '../../../types/AssigningTicketsSection'


export const useAssignTicket = ({onSuccess,}: UseAssignTicketProps = {}) => {
    const [assigning, setAssigning] = useState(false)
    const assignTicket = async ({ ticketId, technicianId, assignmentType, }: AssignTicketPayload) => {
        try {
            setAssigning(true)
            await apiClient.post(
                API_ENDPOINTS.BREAKDOWN.ASSIGN_TICKET,
                {
                    ticket_id: Number(ticketId),
                    assigned_to: Number(technicianId),
                    assignment_type: assignmentType,
                }
            )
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
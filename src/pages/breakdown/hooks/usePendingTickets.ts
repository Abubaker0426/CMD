import { useEffect, useMemo, useState } from 'react'
import { apiClient } from '../../../api/client'
import { PendingTicket } from '../../../types/AssigningTicketsSection'
import { API_ENDPOINTS } from '../../../api/endpoints'
import { PendingDropdownOptions } from '../../../types/pendingTicket'


export const usePendingTickets = () => {
    const [tickets, setTickets] = useState<PendingTicket[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)
    const [dropdownOptions, setDropdownOptions] = useState<PendingDropdownOptions>({
        locations: [],
        batches: [],
    })
    const [selectedLocation, setSelectedLocation] = useState('All')
    const [selectedBatch, setSelectedBatch] = useState('All')

    const fetchPendingTickets = async () => {
        try {
            setLoading(true)
            setError(null)
            const response = await apiClient.get(API_ENDPOINTS.BREAKDOWN.PENDING)
            // console.log('API Response:', response.data)
            console.log('Pending Tickets API:', response.data)
            let apiData = []
            if (response.data?.data && Array.isArray(response.data.data)) {
                apiData = response.data.data
            } else if (Array.isArray(response.data)) {
                apiData = response.data
            } else {
                console.warn('Unexpected API response format:', response.data)
                apiData = []
            }
            const transformedData: PendingTicket[] = apiData.map((item: any) => ({
                ticket_id: item.ticket_id,
                ticket_no: item.ticket_no || '',
                raised_by_name: item.raised_by_name || '',
                raisedId: item.raisedId || '',
                attendedId: item.attendedId || '',
                attended_by_name: item.attended_by_name || null,
                machine_name: item.machine_name || '',
                machineId: item.machineId || '',
                machine_model: item.machine_model || '',
                location_name: item.location_name || '',
                batch_id: item.batch_id || '',
                raised_at: item.raised_at || '',
                ticket_status: item.ticket_status || '',
            }))
            const unique = (arr: string[]) =>
                ['All', ...Array.from(new Set(arr.filter(Boolean))),]
            setDropdownOptions({
                locations: unique(
                    transformedData.map(
                        (i) => i.location_name
                    )
                ),
                batches: unique(
                    transformedData.map(
                        (i) => i.batch_id
                    )
                ),
            })
            setTickets(transformedData)
        } catch (err: any) {
            console.log(err)

            setError(
                err.message ||
                'Failed to fetch pending tickets'
            )
            setTickets([])
        } finally {
            setLoading(false)
        }
    }
    useEffect(() => {
        fetchPendingTickets()
    }, [])
    const filteredTickets = useMemo(() => {
        return tickets.filter((ticket) => {
            if (
                selectedLocation !== 'All' &&
                ticket.location_name !== selectedLocation
            ) {
                return false
            }
            if (
                selectedBatch !== 'All' &&
                ticket.batch_id !== selectedBatch
            ) {
                return false
            }
            return true
        })
    }, [
        tickets,
        selectedLocation,
        selectedBatch,
    ])
    return {
        tickets: filteredTickets,
        totalRecords: tickets.length,
        filteredCount: filteredTickets.length,
        loading,
        error,
        dropdownOptions,
        selectedLocation,
        selectedBatch,
        setSelectedLocation,
        setSelectedBatch,
        fetchPendingTickets,
    }
}
import { useEffect, useMemo, useState } from 'react'
import { apiClient } from '../../../api/client'
import { API_ENDPOINTS } from '../../../api/endpoints'
import { NotAttendedTicket } from '../../../types/AssigningTicketsSection'
import { NotAttendedDropdownOptions } from '../../../types/notAttendedTicket'


export const useNotAttendedTickets = () => {
    const [tickets, setTickets] = useState<  NotAttendedTicket[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>( null)
    const [dropdownOptions, setDropdownOptions] =
        useState<NotAttendedDropdownOptions>({
            locations: [],
            batches: [],
        })
    const [selectedLocation, setSelectedLocation] =
        useState('All')
    const [selectedBatch, setSelectedBatch] =
        useState('All')
    const fetchNotAttendedTickets = async () => {
        try {
            setLoading(true)
            setError(null)
            const response = await apiClient.get(API_ENDPOINTS.BREAKDOWN.NOT_ATTENDED)
            console.log('Not Attended API:', response.data)
            let apiData = []
            if (
                response.data?.data &&
                Array.isArray(response.data.data)
            ) {
                apiData = response.data.data
            }
            const transformedData: NotAttendedTicket[] =
                apiData.map((item: any) => ({
                    ticket_id: item.ticket_id,
                    ticket_no: item.ticket_no || '',
                    raised_by_id: item.raised_by_id || 0,
                    raised_by_name: item.raised_by_name || '',
                    machine_id: item.machine_id || 0,
                    machine_name: item.machine_name || '',
                    machine_model: item.machine_model || '',
                    location_name: item.location_name || '',
                    batch_id: item.batch_id || '',
                    raised_at: item.raised_at || '',
                }))

            const unique = (arr: string[]) => [
                'All',
                ...Array.from(
                    new Set(arr.filter(Boolean))
                ),
            ]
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
                'Failed to fetch not attended tickets'
            )
            setTickets([])
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchNotAttendedTickets()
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
        fetchNotAttendedTickets,
    }
}
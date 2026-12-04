import { useState, useEffect, useMemo } from 'react'
import { toast } from 'sonner'
import { getCompletedTicketsAPI } from '../../../api/ApiServices'
import { getApiList, toApiNumber } from '../../../api/apiTypes'
import {
  type CompletedTicket,
  type CompletedTicketDropdownOptions,
} from '../types/completedTickets'
import { getErrorMessage } from '../../../utils/masterHelpers'

export const useCompletedTickets = () => {
  const [tickets, setTickets] = useState<CompletedTicket[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [dropdownOptions, setDropdownOptions] = useState<CompletedTicketDropdownOptions>({
    locations: [],
    batches: [],
  })
  // Filter states
  const [selectedLocation, setSelectedLocation] = useState<string>('All')
  const [selectedBatch, setSelectedBatch] = useState<string>('All')

  // ── Fetch ──────────────────────────────────────────────────────────────────
  useEffect(() => {
    const fetchTickets = async () => {
      try {
        setLoading(true)
        setError(null)

        const response = await getCompletedTicketsAPI()

        const apiData = getApiList(response.data)

        const transformedData: CompletedTicket[] = apiData.map((item) => ({
          raised_by_id: toApiNumber(item.raised_by_id),
          raised_by_name: item.raised_by_name ?? '',
          attended_by_id: toApiNumber(item.attended_by_id),
          attended_by_name: item.attended_by_name ?? '',
          status: item.status ?? '',
          attended_at: item.attended_at ?? '',
          location_name: item.location_name ?? '',
          batch_id: item.batch_id ?? '',
          machine_id: toApiNumber(item.machine_id),
          machine_name: item.machine_name ?? '',
        }))

        // ✅ Extract unique values for dropdowns from API data
        const unique = (arr: string[]) => ['All', ...Array.from(new Set(arr.filter(Boolean)))]

        setDropdownOptions({
          locations: unique(apiData.map((item) => item.location_name ?? '')),
          batches: unique(apiData.map((item) => item.batch_id ?? '')),
        })

        setTickets(transformedData)
      } catch (err: unknown) {
        console.error('Failed to fetch completed tickets:', err)
        setError(err instanceof Error ? err.message : 'Failed to fetch tickets')
        toast.error(getErrorMessage(err, 'Failed to fetch completed tickets'))
        setTickets([])
      } finally {
        setLoading(false)
      }
    }

    fetchTickets()
  }, [])

  // ── Apply filters ──────────────────────────────────────────────────────────
  const filteredTickets = useMemo(() => {
    return tickets.filter((t) => {
      if (selectedLocation !== 'All' && t.location_name !== selectedLocation) return false
      if (selectedBatch !== 'All' && t.batch_id !== selectedBatch) return false
      return true
    })
  }, [tickets, selectedLocation, selectedBatch])

  const resetFilters = () => {
    setSelectedLocation('All')
    setSelectedBatch('All')
  }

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
    resetFilters,
  }
}

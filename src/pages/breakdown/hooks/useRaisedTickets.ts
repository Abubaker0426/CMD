import { useState, useEffect, useMemo } from 'react'
import { toast } from 'sonner'
import { getRaisedTicketsAPI } from '../../../api/ApiServices'
import { getApiList, toApiNumber } from '../../../api/apiTypes'
import { type RaisedTicket } from '../types/raisedTicket'
import { getErrorMessage } from '../../../utils/masterHelpers'

export interface RaisedTicketDropdownOptions {
  locations: string[]
  batches: string[]
}

export const useRaisedTickets = () => {
  const [tickets, setTickets] = useState<RaisedTicket[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [dropdownOptions, setDropdownOptions] = useState<RaisedTicketDropdownOptions>({
    locations: [],
    batches: [],
  })

  // Filter states
  const [selectedLocation, setSelectedLocation] = useState('All')
  const [selectedBatch, setSelectedBatch] = useState('All')

  // ── Fetch ──────────────────────────────────────────────────────────────────
  useEffect(() => {
    const fetchTickets = async () => {
      try {
        setLoading(true)
        setError(null)

        const response = await getRaisedTicketsAPI()

        const apiData = getApiList(response.data)

        const transformedData: RaisedTicket[] = apiData.map((item) => ({
          ticket_id: toApiNumber(item.ticket_id),
          ticket_no: item.ticket_no ?? '',
          raised_by_id: toApiNumber(item.raised_by_id),
          raised_by_name: item.raised_by_name ?? '',
          machine_code: item.machine_code ?? '',
          machine_name: item.machine_name ?? '',
          location: item.location ?? '',
          ticket_raised_time: item.ticket_raised_time ?? '',
          batch_id: item.batchid ?? '',
        }))

        // ✅ Extract unique values for dropdowns from API data
        const unique = (arr: string[]) => ['All', ...Array.from(new Set(arr.filter(Boolean)))]

        setDropdownOptions({
          locations: unique(apiData.map((item) => item.location ?? '')),
          batches: unique(apiData.map((item) => item.batchid ?? '')),
        })

        setTickets(transformedData)
      } catch (err: unknown) {
        console.error('Failed to fetch raised tickets:', err)
        setError(err instanceof Error ? err.message : 'Failed to fetch tickets')
        toast.error(getErrorMessage(err, 'Failed to fetch raised tickets'))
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
      if (selectedLocation !== 'All' && t.location !== selectedLocation) return false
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

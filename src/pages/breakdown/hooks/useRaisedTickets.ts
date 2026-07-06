import { useState, useEffect, useMemo } from 'react'
import { apiClient } from '../../../api/client'
import { API_ENDPOINTS } from '../../../api/endpoints'
import { RaisedTicket } from '../../../types/raisedTicket'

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

        const response = await apiClient.get(API_ENDPOINTS.BREAKDOWN.RAISED)
        console.log('API Response:', response.data)

        let apiData = []
        if (response.data?.data && Array.isArray(response.data.data)) {
          apiData = response.data.data
        } else if (Array.isArray(response.data)) {
          apiData = response.data
        } else {
          console.warn('Unexpected API response format:', response.data)
          apiData = []
        }

        // Transform API data to match RaisedTicket type
        const transformedData: RaisedTicket[] = apiData.map((item: any) => ({
          ticket_id:          item.ticket_id,
          ticket_no:          item.ticket_no          || '',
          raised_by_id:       item.raised_by_id,
          raised_by_name:     item.raised_by_name     || '',
          machine_code:       item.machine_code       || '',
          machine_name:       item.machine_name       || '',
          location:           item.location           || '',
          ticket_raised_time: item.ticket_raised_time || '',
          batch_id:            item.batchid           || '',
        }))

        // ✅ Extract unique values for dropdowns from API data
        const unique = (arr: string[]) =>
          ['All', ...Array.from(new Set(arr.filter(Boolean)))]

        setDropdownOptions({
          locations: unique(apiData.map((i: any) => i.location)),
          batches:   unique(apiData.map((i: any) => i.batchid)),
        })

        console.log('Transformed tickets:', transformedData)
        setTickets(transformedData)

      } catch (err: any) {
        console.error('Failed to fetch raised tickets:', err)
        setError(err.message || 'Failed to fetch tickets')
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
      if (selectedBatch    !== 'All' && t.batchid  !== selectedBatch)    return false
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
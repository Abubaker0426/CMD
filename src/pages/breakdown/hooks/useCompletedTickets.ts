import { useState, useEffect, useMemo } from 'react'
import { apiClient } from '../../../api/client'
import { API_ENDPOINTS } from '../../../api/endpoints'
import { CompletedTicket, CompletedTicketDropdownOptions } from '../../../types/completedTickets'

export const useCompletedTickets = () => {
  const [tickets, setTickets] = useState<CompletedTicket[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [dropdownOptions, setDropdownOptions] = useState<CompletedTicketDropdownOptions>({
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

        const response = await apiClient.get(API_ENDPOINTS.BREAKDOWN.COMPLETED)
        console.log('Completed Tickets API Response:', response.data)

        let apiData = []
        if (response.data?.data && Array.isArray(response.data.data)) {
          apiData = response.data.data
        } else if (Array.isArray(response.data)) {
          apiData = response.data
        } else {
          console.warn('Unexpected API response format:', response.data)
          apiData = []
        }

        // Transform API data to match CompletedTicket type
        const transformedData: CompletedTicket[] = apiData.map((item: any) => ({
          raised_by_id:      item.raised_by_id,
          raised_by_name:    item.raised_by_name    || '',
          attended_by_id:    item.attended_by_id,
          attended_by_name:  item.attended_by_name  || '',
          status:            item.status            || '',
          attended_at:       item.attended_at       || '',
          location_name:     item.location_name     || '',
          batch_id:          item.batch_id          || '',
          machine_id:        item.machine_id,
          machine_name:      item.machine_name      || '',
        }))

        // ✅ Extract unique values for dropdowns from API data
        const unique = (arr: string[]) =>
          ['All', ...Array.from(new Set(arr.filter(Boolean)))]

        setDropdownOptions({
          locations: unique(apiData.map((i: any) => i.location_name)),
          batches:   unique(apiData.map((i: any) => i.batch_id)),
        })

        console.log('Transformed completed tickets:', transformedData)
        setTickets(transformedData)

      } catch (err: any) {
        console.error('Failed to fetch completed tickets:', err)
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
      if (selectedLocation !== 'All' && t.location_name !== selectedLocation) return false
      if (selectedBatch    !== 'All' && t.batch_id      !== selectedBatch)    return false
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
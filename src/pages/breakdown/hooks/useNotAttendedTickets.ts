import { useEffect, useMemo, useState } from 'react'
import { toast } from 'sonner'
import { getNotAttendedTicketsAPI } from '../../../api/ApiServices'
import { getApiList, toApiNumber } from '../../../api/apiTypes'
import { type NotAttendedTicket } from '../types/assigningTicketsSection'
import { type NotAttendedDropdownOptions } from '../types/notAttendedTicket'
import { getErrorMessage } from '../../../utils/masterHelpers'

export const useNotAttendedTickets = () => {
  const [tickets, setTickets] = useState<NotAttendedTicket[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [dropdownOptions, setDropdownOptions] = useState<NotAttendedDropdownOptions>({
    locations: [],
    batches: [],
  })
  const [selectedLocation, setSelectedLocation] = useState('All')
  const [selectedBatch, setSelectedBatch] = useState('All')
  const fetchNotAttendedTickets = async () => {
    try {
      setLoading(true)
      setError(null)
      const response = await getNotAttendedTicketsAPI()
      const apiData = getApiList(response.data)
      const transformedData: NotAttendedTicket[] = apiData.map((item) => ({
        ticket_id: toApiNumber(item.ticket_id),
        ticket_no: item.ticket_no ?? '',
        raised_by_id: toApiNumber(item.raised_by_id),
        raised_by_name: item.raised_by_name ?? '',
        machine_id: toApiNumber(item.machine_id),
        machine_name: item.machine_name ?? '',
        machine_model: item.machine_model ?? '',
        location_name: item.location_name ?? '',
        batch_id: item.batch_id ?? '',
        raised_at: item.raised_at ?? '',
      }))

      const unique = (arr: string[]) => ['All', ...Array.from(new Set(arr.filter(Boolean)))]
      setDropdownOptions({
        locations: unique(transformedData.map((i) => i.location_name)),
        batches: unique(transformedData.map((i) => i.batch_id)),
      })
      setTickets(transformedData)
    } catch (err: unknown) {
      console.error(err)
      setError(err instanceof Error ? err.message : 'Failed to fetch not attended tickets')
      toast.error(getErrorMessage(err, 'Failed to fetch not attended tickets'))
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
      if (selectedLocation !== 'All' && ticket.location_name !== selectedLocation) {
        return false
      }
      if (selectedBatch !== 'All' && ticket.batch_id !== selectedBatch) {
        return false
      }
      return true
    })
  }, [tickets, selectedLocation, selectedBatch])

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

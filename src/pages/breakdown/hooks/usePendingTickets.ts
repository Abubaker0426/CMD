import { useEffect, useMemo, useState } from 'react'
import { toast } from 'sonner'
import { getPendingTicketsAPI } from '../../../api/ApiServices'
import { getApiList, toApiNumber, toApiString } from '../../../api/apiTypes'
import { type PendingTicket } from '../types/assigningTicketsSection'
import { type PendingDropdownOptions } from '../types/pendingTicket'
import { getErrorMessage } from '../../../utils/masterHelpers'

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
      const response = await getPendingTicketsAPI()
      const apiData = getApiList(response.data)
      const transformedData: PendingTicket[] = apiData.map((item) => ({
        ticket_id: toApiNumber(item.ticket_id),
        ticket_no: item.ticket_no ?? '',
        raised_by_name: item.raised_by_name ?? '',
        raisedId: toApiString(item.raisedId),
        attendedId: toApiString(item.attendedId),
        attended_by_name: item.attended_by_name ?? null,
        machine_name: item.machine_name ?? '',
        machineId: toApiString(item.machineId),
        machine_model: item.machine_model ?? '',
        location_name: item.location_name ?? '',
        batch_id: item.batch_id ?? '',
        raised_at: item.raised_at ?? '',
        ticket_status: item.ticket_status ?? '',
      }))
      const unique = (arr: string[]) => ['All', ...Array.from(new Set(arr.filter(Boolean)))]
      setDropdownOptions({
        locations: unique(transformedData.map((i) => i.location_name)),
        batches: unique(transformedData.map((i) => i.batch_id)),
      })
      setTickets(transformedData)
    } catch (err: unknown) {
      console.error(err)
      const message = getErrorMessage(err, 'Failed to fetch pending tickets')
      setError(message)
      toast.error(message)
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
    fetchPendingTickets,
  }
}

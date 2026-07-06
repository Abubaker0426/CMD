import { useEffect, useState } from 'react'
import { apiClient } from '../../../api/client'
import { API_ENDPOINTS } from '../../../api/endpoints'
import { TPMMachine } from '../../../types/tpm'
import { DropdownOption } from '../../../types/Dropdown'

type TPMType = 'Daily' | 'Weekly' | 'Monthly'
export const useTPMMachines = (type: TPMType) => {
  const [machines, setMachines] = useState<TPMMachine[]>([])
  const [locations, setLocations] = useState<DropdownOption[]>([])
  const [batches, setBatches] = useState<DropdownOption[]>([])
  const [loading, setLoading] = useState(false)

  // 🔹 Endpoint mapping
  const endpointMap = {
    Daily: API_ENDPOINTS.TPM.DAILY,
    Weekly: API_ENDPOINTS.TPM.WEEKLY,
    Monthly: API_ENDPOINTS.TPM.MONTHLY,
  }

  // 🔹 Format dropdown
  const formatDropdown = (set: Set<string>, allLabel: string): DropdownOption[] => [
    { label: allLabel, value: allLabel },
    ...Array.from(set)
      .filter(Boolean)
      .map((val) => ({
        label: val,
        value: val,
      })),
  ]

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)

        const res = await apiClient.get(endpointMap[type])
        const data = res.data?.data || []

        const machineMap: Record<string, any> = {}
        const locationSet = new Set<string>()
        const batchSet = new Set<string>()

        data.forEach((item: any) => {
          const id = String(item.machine_id)

          // 🔹 collect dropdown
          if (item.location_name) locationSet.add(item.location_name)
          if (item.batch_id) batchSet.add(item.batch_id)

          // 🔹 group machine
          if (!machineMap[id]) {
            machineMap[id] = {
              id,
              machineId: id,
              machineName: item.machine_name || '',
              location: item.location_name || '',
              line: item.batch_id || 'N/A',
              lastScanTime: item.last_maintenance_date || '',
              scheduleType: type,
              model: '',
              make: '',
              total: 0,
              completed: 0,
              tasks: [], // 🔥 important for popup
              remarks: item.remarks || '',
              performed_by: item.performed_by || '',
            }
          }

          machineMap[id].total += 1

          if (item.status === 'COMPLETED') {
            machineMap[id].completed += 1
          }

          // 🔥 push task for popup
          machineMap[id].tasks.push({
            taskName: item.task_name,
            tasks_completed: item.tasks_completed,
            estimatedTime: item.estimated_seconds || 0,
            actualTime: item.time_taken_seconds || 0,
            actualDateTime: item.performed_at, // this is not same time as the last san 
            efficiency: item.efficiency,
            status:
              item.status === 'COMPLETED'
                ? 'On-Time'
                : 'Delayed',
          })
        })

        // 🔹 final machines
        const mappedMachines: TPMMachine[] = Object.values(machineMap).map((m: any) => ({
          id: m.id,
          machineId: m.machineId,
          machineName: m.machineName,
          location: m.location,
          line: m.line,
          lastScanTime: m.lastScanTime,
          scheduleType: m.scheduleType,
          model: m.model,
          make: m.make,
          pmStatus:
            m.completed === m.total
              ? 'Completed'
              : m.completed > 0
                ? 'Pending'
                : 'Overdue',
          tasks: m.tasks, // 🔥 for popup
          // batch: m.line,
          // status: m.pmStatus,
          remarks: m.remarks,
          performed_by: m.performed_by,
        }))

        setMachines(mappedMachines)
        setLocations(formatDropdown(locationSet, 'All Locations'))
        setBatches(formatDropdown(batchSet, 'All Batchs'))

      } catch (error) {
        console.error(`${type} TPM API error:`, error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [type])

  return {
    machines,
    locations,
    batches,
    loading,
  }
}
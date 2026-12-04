import { useEffect, useState } from 'react'
import { getDailyTPMAPI, getWeeklyTPMAPI, getMonthlyTPMAPI } from '../../../api/ApiServices'
import { type MachineMapEntry, type TPMType, type TPMMachine } from '../types/tpm'
import { type DropdownOption } from '../../../types/dropdown'
import { toast } from 'sonner'
import { getErrorMessage } from '../../../utils/masterHelpers'
import { getApiList, toApiNumber } from '../../../api/apiTypes'

const toFiniteNumber = (value: number | string | null | undefined) => {
  const number = Number(value ?? 0)
  return Number.isFinite(number) ? number : 0
}

export const useTPMMachines = (type: TPMType) => {
  const [machines, setMachines] = useState<TPMMachine[]>([])
  const [locations, setLocations] = useState<DropdownOption[]>([])
  const [batches, setBatches] = useState<DropdownOption[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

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
    let active = true
    const fetchData = async () => {
      try {
        setLoading(true)
        setError(null)

        const res =
          type === 'Daily'
            ? await getDailyTPMAPI()
            : type === 'Weekly'
              ? await getWeeklyTPMAPI()
              : await getMonthlyTPMAPI()
        if (!active) return
        const data = getApiList(res.data)

        const machineMap: Record<string, MachineMapEntry> = {}
        const locationSet = new Set<string>()
        const batchSet = new Set<string>()

        data.forEach((item) => {
          const id = String(item.machine_id)

          if (item.location_name) locationSet.add(item.location_name)
          if (item.batch_id) batchSet.add(item.batch_id)

          // 🔹 group machine
          if (!machineMap[id]) {
            machineMap[id] = {
              id,
              machineId: id,
              machineName: item.machine_name ?? '',
              location: item.location_name ?? '',
              line: item.batch_id ?? 'N/A',
              lastScanTime: item.last_maintenance_date ?? '',
              scheduleType: type,
              model: '',
              make: '',
              total: 0,
              completed: 0,
              tasks: [], // 🔥 important for popup
              remarks: item.remarks ?? '',
              performed_by: toApiNumber(item.performed_by),
            }
          }

          machineMap[id].total += 1

          if (item.status === 'COMPLETED') {
            machineMap[id].completed += 1
          }

          // 🔥 push task for popup
          machineMap[id].tasks.push({
            taskName: item.task_name ?? '',
            tasks_completed: toFiniteNumber(item.tasks_completed),
            estimatedTime: toFiniteNumber(item.estimated_seconds),
            actualTime: toFiniteNumber(item.time_taken_seconds),
            actualDateTime: item.performed_at ?? '',
            efficiency: toFiniteNumber(item.efficiency),
            status: item.status === 'COMPLETED' ? 'On-Time' : 'Delayed',
          })
        })

        // 🔹 final machines
        const mappedMachines: TPMMachine[] = Object.values(machineMap).map((m) => ({
          id: m.id,
          machineId: m.machineId,
          machineName: m.machineName,
          location: m.location,
          line: m.line,
          lastScanTime: m.lastScanTime,
          scheduleType: m.scheduleType,
          model: m.model,
          make: m.make,
          pmStatus: m.completed === m.total ? 'Completed' : m.completed > 0 ? 'Pending' : 'Overdue',
          tasks: m.tasks,
          remarks: m.remarks,
          performed_by: toApiNumber(m.performed_by),
        }))

        setMachines(mappedMachines)
        setLocations(formatDropdown(locationSet, 'All Locations'))
        setBatches(formatDropdown(batchSet, 'All Batchs'))
      } catch (error) {
        if (!active) return
        console.error(`${type} TPM API error:`, error)
        const message = getErrorMessage(error, `Failed to load ${type.toLowerCase()} TPM schedule`)
        setMachines([])
        setLocations([])
        setBatches([])
        setError(message)
        toast.error(message)
      } finally {
        if (active) setLoading(false)
      }
    }

    fetchData()
    return () => {
      active = false
    }
  }, [type])

  return {
    machines,
    locations,
    batches,
    loading,
    error,
  }
}

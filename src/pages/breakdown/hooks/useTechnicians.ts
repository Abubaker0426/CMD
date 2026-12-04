import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import { getTechniciansAPI } from '../../../api/ApiServices'
import { getApiList, toApiNumber } from '../../../api/apiTypes'
import { type Technician } from '../types/assignTechnician'
import { getErrorMessage } from '../../../utils/masterHelpers'

export const useTechnicians = (isOpen: boolean) => {
  const [technicians, setTechnicians] = useState<Technician[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const fetchTechnicians = async () => {
    try {
      setLoading(true)
      setError(null)
      const response = await getTechniciansAPI()
      const apiData = getApiList(response.data)
      // Remove duplicate users
      const uniqueUsersMap = new Map<number, Technician>()
      apiData.forEach((item) => {
        const userId = toApiNumber(item.user_id)
        if (!uniqueUsersMap.has(userId)) {
          uniqueUsersMap.set(userId, {
            user_id: userId,
            name: item.name ?? '',
            device_token: item.device_token ?? '',
          })
        }
      })
      const uniqueTechnicians = Array.from(uniqueUsersMap.values())
      setTechnicians(uniqueTechnicians)
    } catch (err: unknown) {
      console.error(err)
      const message = getErrorMessage(err, 'Failed to fetch technicians')
      setError(message)
      toast.error(message)
      setTechnicians([])
    } finally {
      setLoading(false)
    }
  }
  useEffect(() => {
    if (isOpen) {
      fetchTechnicians()
    }
  }, [isOpen])
  return {
    technicians,
    loading,
    error,
    fetchTechnicians,
  }
}

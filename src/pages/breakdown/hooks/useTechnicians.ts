import { useEffect, useState } from 'react'
import { apiClient } from '../../../api/client'
import { API_ENDPOINTS } from '../../../api/endpoints'
import { Technician } from '../../../types/assignTechnician'

export const useTechnicians = (isOpen: boolean) => {
  const [technicians, setTechnicians] = useState<Technician[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const fetchTechnicians = async () => {
    try {
      setLoading(true)
      setError(null)
      const response = await apiClient.get(
        API_ENDPOINTS.BREAKDOWN.TECHNICIANS
      )
      console.log('Technicians API:', response.data)
      let apiData = []
      if (
        response.data?.data &&
        Array.isArray(response.data.data)
      ) {
        apiData = response.data.data
      }
      // Remove duplicate users
      const uniqueUsersMap = new Map()
      apiData.forEach((item: any) => {
        if (
          !uniqueUsersMap.has(item.user_id)
        ) {
          uniqueUsersMap.set(item.user_id, {
            user_id: item.user_id,
            name: item.name || '',
            device_token:
              item.device_token || '',
          })
        }
      })
      const uniqueTechnicians = Array.from(
        uniqueUsersMap.values()
      )
      setTechnicians(uniqueTechnicians)
    } catch (err: any) {
      console.log(err)
      setError(
        err.message ||
        'Failed to fetch technicians'
      )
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
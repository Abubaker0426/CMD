import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import { getWarehouseAPI } from '../../../api/ApiServices'
import { getApiList, type WarehouseApiRow } from '../../../api/apiTypes'
import { getErrorMessage } from '../../../utils/masterHelpers'

export const useWarehouse = () => {
  const [data, setData] = useState<WarehouseApiRow[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [totalCount, setTotalCount] = useState(0)

  useEffect(() => {
    const fetchWarehouse = async () => {
      try {
        setLoading(true)
        setError(null)
        const response = await getWarehouseAPI()
        const rows = getApiList(response.data)
        setData(rows)
        setTotalCount(
          Array.isArray(response.data) ? rows.length : (response.data.count ?? rows.length)
        )
      } catch (err: unknown) {
        console.error(err)
        const message = getErrorMessage(err, 'Failed to fetch inventory data')
        setError(message)
        toast.error(message)
      } finally {
        setLoading(false)
      }
    }
    fetchWarehouse()
  }, [])

  return {
    data,
    loading,
    error,
    totalCount,
  }
}

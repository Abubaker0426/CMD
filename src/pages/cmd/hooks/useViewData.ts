import { useState, useEffect } from 'react'
import { toast } from 'sonner'
import { getViewDataAPI } from '../../../api/ApiServices'
import { getApiList, toApiString } from '../../../api/apiTypes'
import { type ViewDataItem, type DropdownOptions } from '../types/view'
import { getErrorMessage } from '../../../utils/masterHelpers'

export const useViewData = () => {
  const [data, setData] = useState<ViewDataItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [dropdownOptions, setDropdownOptions] = useState<DropdownOptions>({
    organizations: [],
    locations: [],
    // details: [],
    status: [],
    specializations: [],
  })

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)

        const response = await getViewDataAPI()

        const apiData = getApiList(response.data)

        const transformedData: ViewDataItem[] = apiData.map((item, index) => ({
          slNo: (index + 1).toString(),
          qrCode: item.barcode || item.qrCode || '',
          detail: item.details || item.detail || '',
          specialization: item.specialization || '',
          machineType: item.machine_type || item.machineType || '',
          model: item.machine_model || item.model || '',
          make: item.machine_make || item.make || '',
          manufactured: item.manufactured_date
            ? new Date(item.manufactured_date).toLocaleDateString()
            : item.manufactured || '',
          location: item.location || '',
          batch: item.batch_id || item.batch || '',
          status: item.machine_status || item.status || '',
          org_id: item.org_id || '',
        }))

        // ✅ Extract unique values for each dropdown from API data
        const unique = (arr: string[]) => ['All', ...Array.from(new Set(arr.filter(Boolean)))]

        setDropdownOptions({
          organizations: unique(apiData.map((item) => toApiString(item.org_id))),
          locations: unique(apiData.map((item) => toApiString(item.location))),
          status: unique(apiData.map((item) => toApiString(item.machine_status))),
          specializations: unique(apiData.map((item) => toApiString(item.specialization))),
        })

        setData(transformedData)
        setError(null)
      } catch (err: unknown) {
        console.error('Error fetching data:', err)
        setError(getErrorMessage(err, 'Failed to fetch machine data'))
        toast.error(getErrorMessage(err, 'Failed to fetch machine data'))
        setData([])
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  return { data, loading, error, dropdownOptions }
}

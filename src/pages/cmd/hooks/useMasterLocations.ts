import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import { getLocationsAPI } from '../../../api/ApiServices'
import { getApiList } from '../../../api/apiTypes'
import type { DropdownOption } from '../../../types/dropdown'
import { getErrorMessage } from '../../../utils/masterHelpers'

export function useMasterLocations(enabled: boolean) {
  const [locationOptions, setLocationOptions] = useState<DropdownOption[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!enabled) return

    let active = true
    const fetchLocations = async () => {
      setLoading(true)
      try {
        const response = await getLocationsAPI()
        if (!active) return
        setLocationOptions(
          getApiList(response.data).flatMap((location) =>
            location.location_name
              ? [{ label: location.location_name, value: location.location_name }]
              : []
          )
        )
      } catch (error) {
        if (!active) return
        toast.error(getErrorMessage(error, 'Failed to load locations'))
      } finally {
        if (active) setLoading(false)
      }
    }

    void fetchLocations()
    return () => {
      active = false
    }
  }, [enabled])

  return { locationOptions, locationsLoading: loading }
}

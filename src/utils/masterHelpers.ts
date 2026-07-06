// Reusable helper functions for master data operations

/**
 * Maps API response items to frontend format
 * @param items - Array of items from API
 * @param fieldMap - Mapping { frontendKey: 'backendKey' }
 * @returns Mapped items with slNo
 */
export function mapFromApi<T extends { id: string; slNo: string }>(
  items: any[],
  fieldMap: Record<string, string>
): T[] {
  return items.map((item, index) => {
    const row: any = {
      id: String(item.id),
      slNo: String(index + 1),
    }

    // Map each frontend key to its backend value
    Object.entries(fieldMap).forEach(([frontendKey, backendKey]) => {
      const value = item[backendKey]

      row[frontendKey] =
        typeof value === 'number' ? String(value) : value ?? ''
    })

    return row as T
  })
}

/**
 * Maps frontend row data to API payload format
 * @param row - Frontend row object
 * @param fieldMap - Mapping { frontendKey: 'backendKey' }
 * @returns API payload object
 */
export function mapToPayload(
  row: Record<string, any>,
  fieldMap: Record<string, string>
): Record<string, any> {
  const payload: Record<string, any> = {}

  // Map each frontend key to backend key
  Object.entries(fieldMap).forEach(([frontendKey, backendKey]) => {
    payload[backendKey] = row[frontendKey]
  })

  return payload
}

/**
 * Extracts error message from API error response
 * @param error - Error object from API call
 * @param fallback - Fallback message if no backend message
 * @returns Error message string
 */
export function getErrorMessage(error: any, fallback: string = 'Operation failed'): string {
  // Try to get backend message
  if (error?.response?.data?.message) {
    return error.response.data.message
  }

  // Network error
  if (error?.message === 'Network Error') {
    return 'Network error. Please check your connection.'
  }

  // Timeout error
  if (error?.code === 'ECONNABORTED') {
    return 'Request timeout. Please try again.'
  }

  // Fallback
  return fallback
}

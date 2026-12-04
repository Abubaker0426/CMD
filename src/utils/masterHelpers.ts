import type { MasterApiField, MasterApiPayload, MasterApiRow } from '../api/apiTypes'

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

// Reusable helper functions for master data operations

/**
 * Maps API response items to frontend format
 * @param items - Array of items from API
 * @param fieldMap - Mapping { frontendKey: 'backendKey' }
 * @returns Mapped items with slNo
 */
export function mapFromApi<T extends { id: string; slNo: string }>(
  items: MasterApiRow[],
  fieldMap: Record<string, MasterApiField>
): T[] {
  return items.map((item, index) => {
    const row: Record<string, unknown> = {
      id: String(item.id ?? ''),
      slNo: String(index + 1),
    }

    // Map each frontend key to its backend value
    Object.entries(fieldMap).forEach(([frontendKey, backendKey]) => {
      const value = item[backendKey]

      row[frontendKey] = value == null ? '' : String(value)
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
  row: object,
  fieldMap: Record<string, MasterApiField>,
  transforms?: Record<string, (v: string) => string>
): MasterApiPayload {
  const payload: MasterApiPayload = {}
  const rowValues = new Map<string, unknown>(Object.entries(row))

  Object.entries(fieldMap).forEach(([frontendKey, backendKey]) => {
    const value = rowValues.get(frontendKey)
    const transform = transforms?.[frontendKey]
    if (transform && typeof value !== 'string') {
      throw new TypeError(`Expected a string for transformed field "${frontendKey}"`)
    }
    if (
      value === null ||
      typeof value === 'string' ||
      typeof value === 'number' ||
      typeof value === 'boolean'
    ) {
      payload[backendKey] = typeof value === 'string' && transform ? transform(value) : value
    } else if (value !== undefined) {
      throw new TypeError(`Unsupported API payload value for field "${frontendKey}"`)
    }
  })

  return payload
}

/**
 * Extracts error message from API error response
 * @param error - Error object from API call
 * @param fallback - Fallback message if no backend message
 * @returns Error message string
 */
export function getErrorMessage(error: unknown, fallback: string = 'Operation failed'): string {
  if (isRecord(error)) {
    const err = error
    const response = err.response
    const responseData = isRecord(response) ? response.data : undefined
    const message = isRecord(responseData) ? responseData.message : undefined
    if (typeof message === 'string' && message.trim()) {
      return message
    }
    if (err.code === 'ECONNABORTED') {
      return 'Request timeout. Please try again.'
    }
  }

  if (error instanceof Error && error.message === 'Network Error') {
    return 'Network error. Please check your connection.'
  }
  return fallback
}

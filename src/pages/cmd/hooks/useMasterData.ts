import { useState, useEffect, useCallback } from 'react'
import { toast } from 'sonner'
// ApiConfig-driven calls: endpoint is provided at runtime via config prop; cannot map to a specific ApiServices function.
import { apiClient } from '../../../api/client'
import { ApiConfig } from '../../../types/masterCreation'
import { mapFromApi, mapToPayload, getErrorMessage } from '../../../utils/masterHelpers'
import { UseMasterDataProps } from '../../../types/masterCreation'

// interface UseMasterDataProps<T> {
//   initialData: T[]
//   apiConfig?: ApiConfig
//   // fieldMap: { frontendKey: 'backendKey' } — used for GET mapping
//   fieldMap?: Record<string, string>
//   // createMap: { frontendKey: 'backendKey' } — used for POST payload (if different from fieldMap)
//   createMap?: Record<string, string>
//   // updateMap: { frontendKey: 'backendKey' } — used for PUT payload (if different from fieldMap)
//   updateMap?: Record<string, string>
// }

export function useMasterData<T extends { id: string; slNo: string }>({
  initialData, apiConfig, fieldMap = {}, createMap, updateMap, transforms }: UseMasterDataProps<T>) {
  const [data, setData] = useState<T[]>(initialData)
  const [loading, setLoading] = useState(false)
  const [editableId, setEditableId] = useState<string | null>(null)

  // ─── FETCH ALL ────────────────────────────────────────────────────────────
  const fetchAll = useCallback(async () => {
    if (!apiConfig?.GET_ALL) return
    try {
      setLoading(true)
      const res = await apiClient.get(apiConfig.GET_ALL)
      const mapped = mapFromApi<T>(res.data.data, fieldMap)
      setData(mapped)
    } catch (err) {
      toast.error(getErrorMessage(err, 'Failed to fetch data'))
    } finally {
      setLoading(false)
    }
  }, [apiConfig, fieldMap])

  // Fetch on mount and on tab switch (apiConfig change)
  useEffect(() => {
    if (!apiConfig?.GET_ALL) {
      setData(initialData)
      return
    }
    fetchAll()
  }, [apiConfig])

  // ─── ADD ROW (local only) ─────────────────────────────────────────────────
  const addRow = (newRow: T) => {
    setData(prev => [...prev, { ...newRow, slNo: String(prev.length + 1) }])
    setEditableId(newRow.id)
  }

  // ─── UPDATE FIELD (local only) ────────────────────────────────────────────
  const updateRow = (id: string, frontendKey: string, value: string) => {
    setData(prev =>
      prev.map(row => (row.id === id ? { ...row, [frontendKey]: value } : row))
    )
  }

  // ─── DELETE ───────────────────────────────────────────────────────────────
  const deleteRow = async (id: string) => {
    try {
      if (apiConfig?.DELETE) {
        const res = await apiClient.delete(apiConfig.DELETE(id))
        toast.success(res.data.message)
        // Re-fetch to keep slNo consistent
        await fetchAll()
      } else {
        // Local only (no API)
        setData(prev =>
          prev
            .filter(row => row.id !== id)
            .map((row, index) => ({ ...row, slNo: String(index + 1) }))
        )
      }
    } catch (err) {
      toast.error(getErrorMessage(err, 'Delete failed'))
    }
  }

  // ─── LOGOUT USER ──────────────────────────────────────────────────────────
  const logoutUser = async (id: string) => {
    if (!apiConfig?.LOGOUT) {
      toast.error('Logout endpoint not configured')
      return
    }
    try {
      const res = await apiClient.post(apiConfig.LOGOUT, { userId: Number(id) })
      toast.success(res.data.message)
    } catch (err) {
      toast.error(getErrorMessage(err, 'Logout failed'))
    }
  }

  // ─── SAVE (CREATE / UPDATE) ───────────────────────────────────────────────
  const saveData = async () => {
    const row = data.find(r => r.id === editableId)
    if (!row) return

    // No API configured — local save only
    if (!apiConfig) {
      setEditableId(null)
      toast.success('Saved locally')
      return
    }

    try {
      const isNew = row.id.startsWith('new')

      if (isNew && apiConfig.CREATE) {
        // POST — use createMap if defined, else fieldMap
        const payload = mapToPayload(row as any, createMap ?? fieldMap, transforms)
        const res = await apiClient.post(apiConfig.CREATE, payload)
        toast.success(res.data.message)
        await fetchAll()

      } else if (!isNew && apiConfig.UPDATE) {
        // PUT — use updateMap if defined, else fieldMap
        const payload = mapToPayload(row as any, updateMap ?? fieldMap, transforms)
        const res = await apiClient.put(apiConfig.UPDATE(row.id), payload)
        toast.success(res.data.message)
        await fetchAll()
      }

      setEditableId(null)
    } catch (err) {
      toast.error(getErrorMessage(err, 'Save failed'))
    }
  }

  return {
    data,
    loading,
    editableId,
    setEditableId,
    addRow,
    updateRow,
    deleteRow,
    logoutUser,
    saveData,
  }
}

import { useState, useEffect, useCallback } from 'react'
import { toast } from 'sonner'
import { masterApiMap, type MasterKey } from '../../../api/ApiServices'
import { apiClient } from '../../../api/client'
import { mapFromApi, mapToPayload, getErrorMessage } from '../../../utils/masterHelpers'
import type { UseMasterDataProps } from '../../../types/masterCreation'

export function useMasterData<T extends { id: string; slNo: string }>({
  initialData,
  masterKey,
  apiConfig,
  fieldMap = {},
  createMap,
  updateMap,
  transforms,
}: UseMasterDataProps<T>) {
  const [data, setData] = useState<T[]>(initialData)
  const [loading, setLoading] = useState(false)
  const [editableId, setEditableId] = useState<string | null>(null)

  // Resolve the API functions: prefer the typed masterKey path; fall back to
  // apiConfig for any entry that is not in masterApiMap (e.g. a future entity
  // added only to the config before ApiServices is updated).
  const apiFns = masterKey ? masterApiMap[masterKey] : undefined

  // ─── FETCH ALL ────────────────────────────────────────────────────────────
  const fetchAll = useCallback(async () => {
    const hasEndpoint = apiFns?.getAll ?? apiConfig?.GET_ALL
    if (!hasEndpoint) return
    try {
      setLoading(true)
      const res = apiFns
        ? await apiFns.getAll()
        : await apiClient.get(apiConfig!.GET_ALL!)
      const mapped = mapFromApi<T>(res.data.data, fieldMap)
      setData(mapped)
    } catch (err) {
      toast.error(getErrorMessage(err, 'Failed to fetch data'))
    } finally {
      setLoading(false)
    }
  }, [apiFns, apiConfig, fieldMap])

  // Fetch on mount and on tab switch (masterKey / apiConfig change)
  useEffect(() => {
    const hasEndpoint = apiFns?.getAll ?? apiConfig?.GET_ALL
    if (!hasEndpoint) {
      setData(initialData)
      return
    }
    fetchAll()
  }, [masterKey, apiConfig])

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
      if (apiFns?.remove) {
        const res = await apiFns.remove(id)
        toast.success(res.data.message)
        await fetchAll()
      } else if (apiConfig?.DELETE) {
        // Legacy fallback: apiConfig provided but no masterKey
        const res = await apiClient.delete(apiConfig.DELETE(id))
        toast.success(res.data.message)
        await fetchAll()
      } else {
        // Local only (no API configured)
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
    try {
      if (apiFns?.logout) {
        const res = await apiFns.logout(Number(id))
        toast.success(res.data.message)
      } else if (apiConfig?.LOGOUT) {
        // Legacy fallback
        const res = await apiClient.post(apiConfig.LOGOUT, { userId: Number(id) })
        toast.success(res.data.message)
      } else {
        toast.error('Logout endpoint not configured')
      }
    } catch (err) {
      toast.error(getErrorMessage(err, 'Logout failed'))
    }
  }

  // ─── SAVE (CREATE / UPDATE) ───────────────────────────────────────────────
  const saveData = async () => {
    const row = data.find(r => r.id === editableId)
    if (!row) return

    // No API configured — local save only
    if (!apiFns && !apiConfig) {
      setEditableId(null)
      toast.success('Saved locally')
      return
    }

    try {
      const isNew = row.id.startsWith('new')

      if (isNew) {
        const payload = mapToPayload(row as Record<string, unknown>, createMap ?? fieldMap, transforms)
        if (apiFns?.create) {
          const res = await apiFns.create(payload)
          toast.success(res.data.message)
          await fetchAll()
        } else if (apiConfig?.CREATE) {
          // Legacy fallback
          const res = await apiClient.post(apiConfig.CREATE, payload)
          toast.success(res.data.message)
          await fetchAll()
        }
      } else {
        const payload = mapToPayload(row as Record<string, unknown>, updateMap ?? fieldMap, transforms)
        if (apiFns?.update) {
          const res = await apiFns.update(row.id, payload)
          toast.success(res.data.message)
          await fetchAll()
        } else if (apiConfig?.UPDATE) {
          // Legacy fallback
          const res = await apiClient.put(apiConfig.UPDATE(row.id), payload)
          toast.success(res.data.message)
          await fetchAll()
        }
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

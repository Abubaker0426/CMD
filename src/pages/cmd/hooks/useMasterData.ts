import { useState, useEffect, useCallback, useRef } from 'react'
import { toast } from 'sonner'
import { masterApiMap } from '../../../api/ApiServices'
import { mapFromApi, mapToPayload, getErrorMessage } from '../../../utils/masterHelpers'
import { validateFields, required } from '../../../utils/formValidation'
import type { UseMasterDataProps } from '../types/masterCreation'
import { getApiList } from '../../../api/apiTypes'

export function useMasterData<T extends { id: string; slNo: string; [key: string]: unknown }>({
  initialData,
  masterKey,
  fieldMap = {},
  createMap,
  updateMap,
  transforms,
}: UseMasterDataProps<T>) {
  const [data, setData] = useState<T[]>(initialData)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [editableId, setEditableId] = useState<string | null>(null)
  const fetchRequestId = useRef(0)
  // Per-field validation errors: rowId → fieldKey → errorMessage
  const [rowErrors, setRowErrors] = useState<Record<string, Record<string, string>>>({})

  // Resolve API functions through the typed master key.
  const apiFns = masterKey ? masterApiMap[masterKey] : undefined

  // ─── FETCH ALL ────────────────────────────────────────────────────────────
  const fetchAll = useCallback(async () => {
    if (!apiFns?.getAll) return
    const requestId = ++fetchRequestId.current
    try {
      setLoading(true)
      setError(null)
      const res = await apiFns.getAll()
      if (requestId !== fetchRequestId.current) return
      const mapped = mapFromApi<T>(getApiList(res.data), fieldMap)
      setData(mapped)
    } catch (err) {
      if (requestId !== fetchRequestId.current) return
      const message = getErrorMessage(err, 'Failed to fetch data')
      setError(message)
      toast.error(message)
    } finally {
      if (requestId === fetchRequestId.current) setLoading(false)
    }
  }, [apiFns, fieldMap])

  // Fetch on mount and on tab switch (masterKey change)
  useEffect(() => {
    if (!apiFns?.getAll) {
      setData(initialData)
      return
    }
    fetchAll()
    return () => {
      fetchRequestId.current += 1
    }
  }, [masterKey, fetchAll, initialData, apiFns?.getAll])

  // ─── ADD ROW (local only) ─────────────────────────────────────────────────
  const addRow = (newRow: T) => {
    setData((prev) => [...prev, { ...newRow, slNo: String(prev.length + 1) }])
    setEditableId(newRow.id)
  }

  // ─── UPDATE FIELD (local only) ────────────────────────────────────────────
  const updateRow = (id: string, frontendKey: string, value: string) => {
    setData((prev) => prev.map((row) => (row.id === id ? { ...row, [frontendKey]: value } : row)))
    // Clear error for this field on change
    if (rowErrors[id]?.[frontendKey]) {
      setRowErrors((prev) => {
        const updated = { ...prev }
        if (updated[id]) {
          updated[id] = { ...updated[id] }
          delete updated[id][frontendKey]
        }
        return updated
      })
    }
  }

  // ─── DELETE ───────────────────────────────────────────────────────────────
  const deleteRow = async (id: string) => {
    // Clear any validation errors for the deleted row
    setRowErrors((prev) => {
      const updated = { ...prev }
      delete updated[id]
      return updated
    })
    try {
      if (apiFns?.remove) {
        const res = await apiFns.remove(id)
        toast.success(res.data.message)
        await fetchAll()
      } else {
        // Local only (no API configured)
        setData((prev) =>
          prev
            .filter((row) => row.id !== id)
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
      } else {
        toast.error('Logout endpoint not configured')
      }
    } catch (err) {
      toast.error(getErrorMessage(err, 'Logout failed'))
    }
  }

  // ─── SAVE (CREATE / UPDATE) ───────────────────────────────────────────────
  const saveData = async (editableColumns?: string[]) => {
    const currentEditableId = editableId
    const row = data.find((r) => r.id === currentEditableId)
    if (!row || !currentEditableId) return

    // Validate all editable columns are non-empty
    if (editableColumns && editableColumns.length > 0) {
      const errors: Record<string, string> = {}
      for (const key of editableColumns) {
        const value = String(row[key] ?? '')
        const err = validateFields(value, [required()])
        if (err) errors[key] = err
      }
      if (Object.keys(errors).length > 0) {
        setRowErrors((prev) => ({ ...prev, [currentEditableId]: errors }))
        return
      }
    }

    // Clear errors for this row before saving
    setRowErrors((prev) => {
      const updated = { ...prev }
      delete updated[currentEditableId]
      return updated
    })

    // No API configured — local save only
    if (!apiFns) {
      setEditableId(null)
      toast.success('Saved locally')
      return
    }

    try {
      const isNew = row.id.startsWith('new')

      if (isNew) {
        const payload = mapToPayload(row, createMap ?? fieldMap, transforms)
        if (apiFns.create) {
          const res = await apiFns.create(payload)
          toast.success(res.data.message)
          await fetchAll()
        }
      } else {
        const payload = mapToPayload(row, updateMap ?? fieldMap, transforms)
        if (apiFns.update) {
          const res = await apiFns.update(row.id, payload)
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
    error,
    editableId,
    rowErrors,
    setEditableId,
    addRow,
    updateRow,
    deleteRow,
    logoutUser,
    saveData,
  }
}

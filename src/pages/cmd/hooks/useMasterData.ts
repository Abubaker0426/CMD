import { useState, useEffect, useCallback } from 'react'
import { toast } from 'sonner'
import { masterApiMap, type MasterKey } from '../../../api/ApiServices'
import { mapFromApi, mapToPayload, getErrorMessage } from '../../../utils/masterHelpers'
import { validateFields, required } from '../../../utils/formValidation'
import type { UseMasterDataProps } from '../../../types/masterCreation'

export function useMasterData<T extends { id: string; slNo: string }>({
  initialData,
  masterKey,
  fieldMap = {},
  createMap,
  updateMap,
  transforms,
}: UseMasterDataProps<T>) {
  const [data, setData] = useState<T[]>(initialData)
  const [loading, setLoading] = useState(false)
  const [editableId, setEditableId] = useState<string | null>(null)
  // Per-field validation errors: rowId → fieldKey → errorMessage
  const [rowErrors, setRowErrors] = useState<Record<string, Record<string, string>>>({})

  // Resolve the API functions: prefer the typed masterKey path; fall back to
  // apiConfig for any entry that is not in masterApiMap (e.g. a future entity
  // added only to the config before ApiServices is updated).
  const apiFns = masterKey ? masterApiMap[masterKey] : undefined

  // ─── FETCH ALL ────────────────────────────────────────────────────────────
  const fetchAll = useCallback(async () => {
    if (!apiFns?.getAll) return
    try {
      setLoading(true)
      const res = await apiFns.getAll()
      const mapped = mapFromApi<T>(res.data.data, fieldMap)
      setData(mapped)
    } catch (err) {
      toast.error(getErrorMessage(err, 'Failed to fetch data'))
    } finally {
      setLoading(false)
    }
  }, [apiFns, fieldMap])

  // Fetch on mount and on tab switch (masterKey change)
  useEffect(() => {
    if (!apiFns?.getAll) {
      setData(initialData)
      return
    }
    fetchAll()
  }, [masterKey])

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
    // Clear error for this field on change
    if (rowErrors[id]?.[frontendKey]) {
      setRowErrors(prev => {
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
    setRowErrors(prev => {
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
      } else {
        toast.error('Logout endpoint not configured')
      }
    } catch (err) {
      toast.error(getErrorMessage(err, 'Logout failed'))
    }
  }

  // ─── SAVE (CREATE / UPDATE) ───────────────────────────────────────────────
  const saveData = async (editableColumns?: string[]) => {
    const row = data.find(r => r.id === editableId)
    if (!row) return

    // Validate all editable columns are non-empty
    if (editableColumns && editableColumns.length > 0) {
      const errors: Record<string, string> = {}
      for (const key of editableColumns) {
        const value = String((row as Record<string, unknown>)[key] ?? '')
        const err = validateFields(value, [required()])
        if (err) errors[key] = err
      }
      if (Object.keys(errors).length > 0) {
        setRowErrors(prev => ({ ...prev, [editableId!]: errors }))
        return
      }
    }

    // Clear errors for this row before saving
    setRowErrors(prev => {
      const updated = { ...prev }
      delete updated[editableId!]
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
        const payload = mapToPayload(row as Record<string, unknown>, createMap ?? fieldMap, transforms)
        if (apiFns.create) {
          const res = await apiFns.create(payload)
          toast.success(res.data.message)
          await fetchAll()
        }
      } else {
        const payload = mapToPayload(row as Record<string, unknown>, updateMap ?? fieldMap, transforms)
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

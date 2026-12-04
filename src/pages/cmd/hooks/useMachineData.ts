import { useState, useEffect, useCallback } from 'react'
import { toast } from 'sonner'
import {
  getOrganisationsAPI,
  getMachineTypesAPI,
  getSpecializationsAPI,
  getLocationsAPI,
  getAllMachinesAPI,
  createMachineAPI,
  updateMachineAPI,
  deleteMachineAPI,
} from '../../../api/ApiServices'
import {
  getApiList,
  toApiString,
  type MachineApiRow,
  type MachineDropdownApiRow,
} from '../../../api/apiTypes'
import { type MachineRow, type DropdownOption } from '../types/machineData'
import { validateFields, required, isValidDate } from '../../../utils/formValidation'
import { getErrorMessage } from '../../../utils/masterHelpers'

// Helper: map API machine object → MachineRow
// slNo holds the DB id (number cast to string) for PUT / DELETE

const mapApiToRow = (machine: MachineApiRow): MachineRow => ({
  id: String(machine.id),
  slNo: String(machine.id),
  barcode: machine.barcode ?? '',
  organization: machine.organization_name ?? '',
  mcId: toApiString(machine.machine_code),
  mcName: machine.machine_name ?? '',
  mcEntryDateTime: machine.entry_datetime ?? '',
  machineType: machine.machine_type ?? '',
  specialization: machine.specialization ?? '',
  model: machine.machine_model ?? '',
  make: machine.machine_make ?? '',
  location: machine.location ?? '',
  manufactured: machine.manufactured_date
    ? new Date(machine.manufactured_date).getUTCFullYear().toString()
    : '',
  machineTypeSelected: false,
  makeSelected: false,
})

const mapDropdownOptions = (
  items: MachineDropdownApiRow[],
  field: 'org_name' | 'type_name' | 'specialization' | 'location_name'
): DropdownOption[] =>
  items.flatMap((item) => {
    const value = item[field]?.trim()
    return value ? [{ label: value, value }] : []
  })
// ─────────────────────────────────────────────────────────────────────────────
// Helper: map MachineRow → POST / PUT body
// ─────────────────────────────────────────────────────────────────────────────

const mapRowToBody = (
  row: MachineRow,
  includeBarcode: boolean
): {
  machine_name: string
  machine_type: string
  machine_model: string
  machine_make: string
  manufactured_date: string
  organization_name: string
  location: string
  specialization: string
  barcode?: string
} => ({
  machine_name: row.mcName,
  machine_type: row.machineType,
  machine_model: row.model,
  machine_make: row.make,
  manufactured_date: row.manufactured ? `${row.manufactured}-01-01` : '',
  organization_name: row.organization,
  location: row.location,
  specialization: row.specialization,
  ...(includeBarcode && { barcode: row.barcode }),
})
// ─────────────────────────────────────────────────────────────────────────────
// QR / barcode generator (same logic as the component)
// ─────────────────────────────────────────────────────────────────────────────
const generateQRId = (): string => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-'
  let result = ''
  for (let i = 0; i < 10; i++) {
    result += chars[Math.floor(Math.random() * chars.length)]
  }
  return result
}

// ─────────────────────────────────────────────────────────────────────────────
// Hook
// ─────────────────────────────────────────────────────────────────────────────
export function useMachineData() {
  // ── State ──────────────────────────────────────────────────────────────────
  const [machineData, setMachineData] = useState<MachineRow[]>([])
  const [editableRowId, setEditableRowId] = useState<string | null>(null)
  const [selectedRows, setSelectedRows] = useState<string[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  // Per-field validation errors: rowId → fieldKey → errorMessage
  const [machineRowErrors, setMachineRowErrors] = useState<Record<string, Record<string, string>>>(
    {}
  )

  // Dropdown options (populated from APIs)
  const [orgOptions, setOrgOptions] = useState<DropdownOption[]>([])
  const [machineTypeOptions, setMachineTypeOptions] = useState<DropdownOption[]>([])
  const [specializationOptions, setSpecializationOptions] = useState<DropdownOption[]>([])
  const [locationOptions, setLocationOptions] = useState<DropdownOption[]>([])

  // Track which row ids already exist in DB (to distinguish POST vs PUT on Save)
  const [savedRowIds, setSavedRowIds] = useState<Set<string>>(new Set())

  // ── 1. Fetch dropdown options on mount ────────────────────────────────────
  const fetchDropdownOptions = useCallback(async () => {
    try {
      const [orgRes, machineTypeRes, specRes, locationRes] = await Promise.all([
        getOrganisationsAPI(),
        getMachineTypesAPI(),
        getSpecializationsAPI(),
        getLocationsAPI(),
      ])

      setOrgOptions(mapDropdownOptions(getApiList(orgRes.data), 'org_name'))
      setMachineTypeOptions(mapDropdownOptions(getApiList(machineTypeRes.data), 'type_name'))
      setSpecializationOptions(mapDropdownOptions(getApiList(specRes.data), 'specialization'))
      setLocationOptions(mapDropdownOptions(getApiList(locationRes.data), 'location_name'))
    } catch (err) {
      toast.error(getErrorMessage(err, 'Failed to load dropdown options'))
      console.error('Dropdown fetch error:', err)
    }
  }, [])

  // ── 2. Fetch all machines on mount ────────────────────────────────────────
  const fetchMachines = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await getAllMachinesAPI()
      const rows = getApiList(res.data).map(mapApiToRow)
      setMachineData(rows)
      // All fetched rows already exist in DB
      setSavedRowIds(new Set(rows.map((r) => r.id)))
    } catch (err) {
      const message = getErrorMessage(err, 'Failed to fetch machine data')
      setError(message)
      toast.error(message)
      console.error('Fetch machines error:', err)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchDropdownOptions()
    fetchMachines()
  }, [fetchDropdownOptions, fetchMachines])

  // ── 3. Add new empty row (local only, POST happens on Save) ───────────────
  const handleAddRow = () => {
    const newId = String(Date.now())
    const qrCode = generateQRId()

    const newRow: MachineRow = {
      id: newId,
      slNo: '', // will be replaced by DB id after POST
      barcode: qrCode,
      organization: '',
      mcId: '',
      mcName: '',
      mcEntryDateTime: '',
      machineType: '',
      specialization: '',
      model: '',
      make: '',
      location: '',
      manufactured: '',
      machineTypeSelected: false,
      makeSelected: false,
      isNew: true,
    }

    setMachineData((prev) => [...prev, newRow])
    setEditableRowId(newId)
    toast.success('New row added — fill details and click Save')
  }

  // ── 4. Field change ───────────────────────────────────────────────────────
  const handleFieldChange = (rowId: string, key: string, value: string) => {
    setMachineData((prev) => prev.map((row) => (row.id === rowId ? { ...row, [key]: value } : row)))
    // Clear validation error for this field on change
    if (machineRowErrors[rowId]?.[key]) {
      setMachineRowErrors((prev) => {
        const updated = { ...prev }
        if (updated[rowId]) {
          updated[rowId] = { ...updated[rowId] }
          delete updated[rowId][key]
        }
        return updated
      })
    }
  }

  // ── 5. Save (POST for new rows, PUT for existing rows) ────────────────────
  const handleSave = async () => {
    if (!editableRowId) {
      toast.error('No row selected to save')
      return
    }

    const row = machineData.find((r) => r.id === editableRowId)
    if (!row) return

    // Validate required fields
    const requiredFields: Array<keyof MachineRow> = [
      'mcName',
      'machineType',
      'organization',
      'location',
      'specialization',
      'make',
      'model',
      'barcode',
    ]
    const errors: Record<string, string> = {}
    for (const key of requiredFields) {
      const value = String(row[key] ?? '')
      const err = validateFields(value, [required()])
      if (err) errors[key] = err
    }
    // Validate manufactured year if provided
    if (row.manufactured) {
      const dateErr = validateFields(row.manufactured, [isValidDate()])
      if (dateErr) errors.manufactured = dateErr
    }
    if (Object.keys(errors).length > 0) {
      setMachineRowErrors((prev) => ({ ...prev, [editableRowId]: errors }))
      return
    }

    // Clear errors for this row
    setMachineRowErrors((prev) => {
      const updated = { ...prev }
      delete updated[editableRowId]
      return updated
    })

    const isNewRow = !savedRowIds.has(editableRowId)

    if (isNewRow) {
      // ── POST ──────────────────────────────────────────────────────────────
      try {
        const body = mapRowToBody(row, true)
        const res = await createMachineAPI({ ...body, barcode: body.barcode ?? '' })

        // Response: { message: "Machine created successfully", machine_code: "021" }
        const machineCode = String(res.data.machine_code ?? '')

        // Update the row: replace temp id with machine_code, set mcId
        // Note: We keep the same React `id` for stable key; slNo gets machine_code
        setMachineData((prev) =>
          prev.map((r) =>
            r.id === editableRowId ? { ...r, mcId: machineCode, slNo: machineCode } : r
          )
        )

        // We still need the DB numeric id for future PUT/DELETE.
        // Re-fetch to get the real DB id for the newly created row.
        await fetchMachines()

        toast.success(`Machine created! Code: ${machineCode}`)
        setEditableRowId(null)
      } catch (err: unknown) {
        toast.error(getErrorMessage(err, 'Failed to create machine'))
        console.error('POST machine error:', err)
      }
    } else {
      // ── PUT ───────────────────────────────────────────────────────────────
      try {
        const dbId = row.slNo // slNo holds the DB id (set during fetchMachines)
        // const body = mapRowToBody(row)
        const body = mapRowToBody(row, false)
        await updateMachineAPI(dbId, body)

        toast.success('Machine updated successfully')
        setEditableRowId(null)
      } catch (err: unknown) {
        toast.error(getErrorMessage(err, 'Failed to update machine'))
        console.error('PUT machine error:', err)
      }
    }
  }

  // ── 6. Delete ─────────────────────────────────────────────────────────────
  const handleDeleteRow = async (id: string) => {
    const row = machineData.find((r) => r.id === id)
    if (!row) return

    // Clear any validation errors for the deleted row
    setMachineRowErrors((prev) => {
      const updated = { ...prev }
      delete updated[id]
      return updated
    })

    const isNewRow = !savedRowIds.has(id)

    if (isNewRow) {
      // Row was never saved → just remove from local state
      setMachineData((prev) => prev.filter((r) => r.id !== id))
      toast.success('Row removed')
      return
    }

    // Row exists in DB → call DELETE API
    try {
      const dbId = row.slNo // slNo holds the DB id
      await deleteMachineAPI(dbId)
      setMachineData((prev) => prev.filter((r) => r.id !== id))
      setSavedRowIds((prev) => {
        const s = new Set(prev)
        s.delete(id)
        return s
      })
      toast.success('Machine deleted successfully')
    } catch (err: unknown) {
      toast.error(getErrorMessage(err, 'Failed to delete machine'))
      console.error('DELETE machine error:', err)
    }
  }

  // ── 7. Edit (set row to editable) ─────────────────────────────────────────
  const handleEdit = (id: string) => {
    setEditableRowId(id)
    toast.success('Edit mode enabled')
  }

  // ── 8. Row selection (for Print QR) ───────────────────────────────────────
  const allIds = machineData.map((r) => r.id)
  const isAllSelected = allIds.length > 0 && allIds.every((id) => selectedRows.includes(id))

  const handleSelectAll = (checked: boolean) => {
    setSelectedRows(checked ? allIds : [])
  }

  const handleRowSelect = (rowId: string, checked: boolean) => {
    setSelectedRows((prev) =>
      checked ? (prev.includes(rowId) ? prev : [...prev, rowId]) : prev.filter((id) => id !== rowId)
    )
  }

  // ── Search filter ─────────────────────────────────────────────────────────
  const filteredMachineData = machineData.filter((row) => {
    if (!searchQuery) return true
    const q = searchQuery.toLowerCase()
    return [
      row.slNo,
      row.machineType,
      row.model,
      row.make,
      row.manufactured,
      row.barcode ?? '',
      row.organization ?? '',
      row.mcName ?? '',
    ].some((v) => v.toLowerCase().includes(q))
  })

  // ── Return everything the component needs ─────────────────────────────────
  return {
    // Data
    machineData,
    filteredMachineData,
    loading,
    error,

    // Dropdown options (pass into MachineDataColumns or directly to CustomTable)
    orgOptions,
    machineTypeOptions,
    specializationOptions,
    locationOptions,

    // Table state
    editableRowId,
    selectedRows,
    searchQuery,
    isAllSelected,

    // Validation errors
    machineRowErrors,

    // Handlers
    setSearchQuery,
    handleAddRow,
    handleSave,
    handleEdit,
    handleDeleteRow,
    handleFieldChange,
    handleSelectAll,
    handleRowSelect,
  }
}

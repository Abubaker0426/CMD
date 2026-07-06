

export interface Technician {
  user_id: number

  name: string

  device_token: string
}


export interface AssignTechnicianFromListModalProps {
  isOpen: boolean
  onClose: () => void
  // onAssign: (technicianId: string, notes: string) => void
  onAssign: (
  technicianId: string
) => Promise<void>
  ticketId: string
}

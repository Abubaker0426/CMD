import type { AxiosResponse } from 'axios'
import { apiClient } from '../client'
import { API_ENDPOINTS } from '../endpoints'
import type {
  ApiListResponse,
  ApiMutationResponse,
  CompletedTicketApiRow,
  NotAttendedTicketApiRow,
  PendingTicketApiRow,
  RaisedTicketApiRow,
  TechnicianApiRow,
} from '../apiTypes'

export interface AssignTicketRequest {
  ticket_id: number
  assigned_to: number
  assignment_type: 'pending' | 'not_attended'
}

export async function getRaisedTicketsAPI(): Promise<
  AxiosResponse<ApiListResponse<RaisedTicketApiRow>>
> {
  return apiClient.get<ApiListResponse<RaisedTicketApiRow>>(API_ENDPOINTS.BREAKDOWN.RAISED)
}

export async function getCompletedTicketsAPI(): Promise<
  AxiosResponse<ApiListResponse<CompletedTicketApiRow>>
> {
  return apiClient.get<ApiListResponse<CompletedTicketApiRow>>(API_ENDPOINTS.BREAKDOWN.COMPLETED)
}

export async function getPendingTicketsAPI(): Promise<
  AxiosResponse<ApiListResponse<PendingTicketApiRow>>
> {
  return apiClient.get<ApiListResponse<PendingTicketApiRow>>(API_ENDPOINTS.BREAKDOWN.PENDING)
}

export async function getNotAttendedTicketsAPI(): Promise<
  AxiosResponse<ApiListResponse<NotAttendedTicketApiRow>>
> {
  return apiClient.get<ApiListResponse<NotAttendedTicketApiRow>>(
    API_ENDPOINTS.BREAKDOWN.NOT_ATTENDED
  )
}

export async function getTechniciansAPI(): Promise<
  AxiosResponse<ApiListResponse<TechnicianApiRow>>
> {
  return apiClient.get<ApiListResponse<TechnicianApiRow>>(API_ENDPOINTS.BREAKDOWN.TECHNICIANS)
}

export async function assignTicketAPI(
  payload: AssignTicketRequest
): Promise<AxiosResponse<ApiMutationResponse>> {
  return apiClient.post<ApiMutationResponse>(API_ENDPOINTS.BREAKDOWN.ASSIGN_TICKET, payload)
}

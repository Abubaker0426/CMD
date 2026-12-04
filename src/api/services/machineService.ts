import type { AxiosResponse } from 'axios'
import { apiClient } from '../client'
import { API_ENDPOINTS } from '../endpoints'
import type { ApiMutationResponse, ApiListResponse, MachineApiRow } from '../apiTypes'

export interface CreateMachinePayload {
  machine_name: string
  machine_type: string
  machine_model: string
  machine_make: string
  manufactured_date: string
  organization_name: string
  location: string
  specialization: string
  barcode: string
}

export interface UpdateMachinePayload {
  machine_name: string
  machine_type: string
  machine_model: string
  machine_make: string
  manufactured_date: string
  organization_name: string
  location: string
  specialization: string
}

export async function getAllMachinesAPI(): Promise<AxiosResponse<ApiListResponse<MachineApiRow>>> {
  return apiClient.get<ApiListResponse<MachineApiRow>>(API_ENDPOINTS.MACHINE_DATA.GET_ALL)
}

export async function createMachineAPI(
  body: CreateMachinePayload
): Promise<AxiosResponse<ApiMutationResponse>> {
  return apiClient.post<ApiMutationResponse>(API_ENDPOINTS.MACHINE_DATA.CREATE, body)
}

export async function updateMachineAPI(
  id: string,
  body: UpdateMachinePayload
): Promise<AxiosResponse<ApiMutationResponse>> {
  return apiClient.put<ApiMutationResponse>(API_ENDPOINTS.MACHINE_DATA.UPDATE(id), body)
}

export async function deleteMachineAPI(id: string): Promise<AxiosResponse<ApiMutationResponse>> {
  return apiClient.delete<ApiMutationResponse>(API_ENDPOINTS.MACHINE_DATA.DELETE(id))
}

import type { AxiosResponse } from 'axios'
import { apiClient } from '../client'
import { API_ENDPOINTS } from '../endpoints'
import type { ApiListResponse, TpmApiRow } from '../apiTypes'

export async function getDailyTPMAPI(): Promise<AxiosResponse<ApiListResponse<TpmApiRow>>> {
  return apiClient.get<ApiListResponse<TpmApiRow>>(API_ENDPOINTS.TPM.DAILY)
}

export async function getWeeklyTPMAPI(): Promise<AxiosResponse<ApiListResponse<TpmApiRow>>> {
  return apiClient.get<ApiListResponse<TpmApiRow>>(API_ENDPOINTS.TPM.WEEKLY)
}

export async function getMonthlyTPMAPI(): Promise<AxiosResponse<ApiListResponse<TpmApiRow>>> {
  return apiClient.get<ApiListResponse<TpmApiRow>>(API_ENDPOINTS.TPM.MONTHLY)
}

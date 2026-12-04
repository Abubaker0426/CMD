import type { AxiosResponse } from 'axios'
import { apiClient } from '../client'
import { API_ENDPOINTS } from '../endpoints'
import type { ApiListResponse, ViewDataApiRow, WarehouseApiRow } from '../apiTypes'

export async function getViewDataAPI(): Promise<AxiosResponse<ApiListResponse<ViewDataApiRow>>> {
  return apiClient.get<ApiListResponse<ViewDataApiRow>>(API_ENDPOINTS.CMD.VIEW_DATA)
}

export async function getWarehouseAPI(): Promise<AxiosResponse<ApiListResponse<WarehouseApiRow>>> {
  return apiClient.get<ApiListResponse<WarehouseApiRow>>(API_ENDPOINTS.CMD.WAREHOUSE)
}

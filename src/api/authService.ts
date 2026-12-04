import { apiClient } from './client'
import { API_ENDPOINTS } from './endpoints'
import type { LoginRequest, LoginResponse } from '../pages/AuthScreen/types/authService'

export const authService = {
  login: async (credentials: LoginRequest): Promise<LoginResponse> => {
    const { data } = await apiClient.post<LoginResponse>(API_ENDPOINTS.AUTH.LOGIN, credentials)
    return data
  },
}

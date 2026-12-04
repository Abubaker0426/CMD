import axios, { type InternalAxiosRequestConfig } from 'axios'

const API_BASE_URL =
  (import.meta as ImportMeta & { env?: { VITE_API_URL?: string } }).env?.VITE_API_URL ||
  'http://localhost:8001'

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30_000,
  headers: { 'Content-Type': 'application/json' },
})

type RetryConfig = InternalAxiosRequestConfig & { _retry?: boolean }

interface RefreshTokenResponse {
  accessToken?: string
  refreshToken?: string
}

let refreshPromise: Promise<string> | null = null

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const original = error.config as RetryConfig | undefined
    if (error.response?.status !== 401 || !original || original._retry) {
      return Promise.reject(error)
    }

    original._retry = true
    const refreshToken = localStorage.getItem('refreshToken')
    if (!refreshToken) {
      clearAuthStorage()
      return Promise.reject(error)
    }

    try {
      // Share one refresh request across concurrent 401 responses.
      if (!refreshPromise) {
        refreshPromise = axios
          .post<RefreshTokenResponse>(`${API_BASE_URL}/authentication/auths/refresh`, {
            refreshToken,
          })
          .then(({ data }) => {
            const newAccessToken = data.accessToken
            if (typeof newAccessToken !== 'string' || !newAccessToken) {
              throw new Error('Refresh response did not contain an access token')
            }
            localStorage.setItem('accessToken', newAccessToken)
            if (typeof data.refreshToken === 'string' && data.refreshToken) {
              localStorage.setItem('refreshToken', data.refreshToken)
            }
            return newAccessToken
          })
          .finally(() => {
            refreshPromise = null
          })
      }

      const newToken = await refreshPromise
      original.headers.Authorization = `Bearer ${newToken}`
      return apiClient(original)
    } catch (refreshError) {
      clearAuthStorage()
      // Keep routing in control of the app rather than forcing a hardcoded page reload.
      window.dispatchEvent(new Event('cmd:auth-expired'))
      return Promise.reject(refreshError)
    }
  }
)

function clearAuthStorage() {
  localStorage.removeItem('accessToken')
  localStorage.removeItem('refreshToken')
  localStorage.removeItem('user')
}

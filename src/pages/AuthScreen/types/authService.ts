export interface LoginRequest {
  username: string
  password: string
  device_info: string
}

export interface AuthUser {
  id: number
  role: string
  username: string
}

export interface LoginResponse {
  accessToken: string
  refreshToken: string
  message?: string
  user: AuthUser
}

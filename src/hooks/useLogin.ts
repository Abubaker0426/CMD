import { useState } from 'react';
import { authService } from '../api/services/authService';
import { LoginRequest } from '../types/authService';

export const useLogin = () => {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const login = async (username: string, password: string) => {
    setLoading(true)
    setError(null)

    try {
      const requestData: LoginRequest = {
        username,
        password,
        device_info: navigator.userAgent || 'Web Application',
      }

      const response = await authService.login(requestData)

      // store tokens
      localStorage.setItem('accessToken', response.accessToken)
      localStorage.setItem('refreshToken', response.refreshToken)
      localStorage.setItem('user', JSON.stringify(response.user))

      return response
    } catch (err: any) {
      const message =
        err.response?.data?.message ||
        err.message ||
        'Login failed'

      setError(message)
      throw err
    } finally {
      setLoading(false)
    }
  }

  return { login, loading, error }
}
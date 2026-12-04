import { useState } from 'react'
import { authService } from '../../../api/authService'
import type { LoginRequest } from '../types/authService'
import { getErrorMessage } from '../../../utils/masterHelpers'

export function useLogin() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const login = async (username: string, password: string) => {
    setLoading(true)
    setError(null)

    const requestData: LoginRequest = {
      username,
      password,
      device_info: typeof navigator !== 'undefined' ? navigator.userAgent : 'Web Application',
    }

    try {
      const response = await authService.login(requestData)

      // This matches the current token-based API contract.
      localStorage.setItem('accessToken', response.accessToken)
      localStorage.setItem('refreshToken', response.refreshToken)
      localStorage.setItem('user', JSON.stringify(response.user))

      return response
    } catch (caughtError) {
      const message = getErrorMessage(caughtError, 'Login failed. Please try again.')
      setError(message)
      throw caughtError
    } finally {
      setLoading(false)
    }
  }

  return { login, loading, error }
}

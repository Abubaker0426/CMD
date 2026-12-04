// Optional listener helper. Mount this once inside AuthProvider/Router if you want
// refresh failure to trigger app logout immediately.
import { useEffect } from 'react'
import { useAuth } from './AuthContext'

export default function AuthSessionEvents() {
  const { logout } = useAuth()
  useEffect(() => {
    const handler = () => logout()
    window.addEventListener('cmd:auth-expired', handler)
    return () => window.removeEventListener('cmd:auth-expired', handler)
  }, [logout])
  return null
}

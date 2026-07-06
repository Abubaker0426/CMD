import { useState } from 'react'
import { Button } from '../../components/ui/button'
import { Input } from '../../components/ui/input'
import { toast } from 'sonner'
import { useNavigate } from 'react-router-dom'; // Add this import

interface ForgotPasswordProps {
  onBackToLogin?: () => void // Make it optional
}

export function ForgotPassword({ onBackToLogin }: ForgotPasswordProps) {
  const navigate = useNavigate(); // Add this for navigation
  const [username, setUsername] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleBackToLogin = () => {
    if (onBackToLogin) {
      onBackToLogin()
    } else {
      // Default behavior - navigate to login page
      navigate('/login') // Adjust the path as needed
    }
  }

  const handleResetPassword = (e: React.FormEvent) => {
    e.preventDefault()

    // Simple validation
    if (!username) {
      toast.error('Please enter your username')
      return
    }

    setIsLoading(true)

    // Mock password reset - in real app, this would call an API
    setTimeout(() => {
      // Demo check: username "admin" exists
      if (username === 'admin') {
        toast.success('Password reset link sent to your email!')
        // You could automatically redirect after success
        setTimeout(() => {
          handleBackToLogin()
        }, 2000)
      } else {
        toast.error('Username not found. Please check and try again.')
      }
      setIsLoading(false)
    }, 1000)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-blue-100">
      <div className="w-full max-w-md p-8">
        {/* Forgot Password Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
          {/* Logo/Title Section */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-blue-500 rounded-xl flex items-center justify-center mx-auto mb-4">
              <svg
                className="w-10 h-10 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"
                />
              </svg>
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Forgot Password?</h1>
            <p className="text-gray-500">
              Enter your username and we'll send you a link to reset your password
            </p>
          </div>

          {/* Reset Password Form */}
          <form onSubmit={handleResetPassword} className="space-y-6">
            <div>
              <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-2">
                Username
              </label>
              <Input
                id="username"
                type="text"
                placeholder="Enter your username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                disabled={isLoading}
              />
            </div>

            <Button
              type="submit"
              className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-lg transition-colors"
              disabled={isLoading}
            >
              {isLoading ? 'Sending...' : 'Send Reset Link'}
            </Button>

            {/* Back to Login Link */}
            <div className="text-center mt-4">
              <button
                type="button"
                onClick={handleBackToLogin}
                className="text-blue-500 hover:text-blue-600 text-sm font-medium"
              >
                ← Back to Login
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
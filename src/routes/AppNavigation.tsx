import { useState } from 'react'
import { Navigate, Route, Routes, useNavigate } from 'react-router-dom'
import { Toaster } from '../components/ui/sonner'
import { toast } from 'sonner'
import { Sidebar } from '../components/layouts/Sidebar'
import CMDMachinesScreen from '../pages/cmd/CMDMachines'
import BreakdownScreen from '../pages/breakdown/BreakdownScreen'
import TPMScreen from '../pages/tpm/TPMScreen'
import { Login } from '../pages/AuthScreen/Login'
import ProtectedRoute from './ProtectedRoute'
import { useAuth } from '../context/AuthContext'

function DashboardLayout() {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(true)
  const { logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login', { replace: true })
    toast.success('Logged out successfully')
  }

  return (
    <div className="min-h-screen bg-white flex">
      <Sidebar
        onLogout={handleLogout}
        isCollapsed={isSidebarCollapsed}
        setIsCollapsed={setIsSidebarCollapsed}
      />
      <div
        className={`flex-1 transition-all duration-300 ${isSidebarCollapsed ? 'ml-20' : 'ml-64'}`}
      >
        <Routes>
          <Route path="/" element={<CMDMachinesScreen />} />
          <Route path="/breakdown-details" element={<BreakdownScreen />} />
          <Route path="/tpm-details" element={<TPMScreen />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </div>
  )
}

export default function AppNavigation() {
  const { isAuthenticated } = useAuth()

  return (
    <>
      <Toaster />
      <Routes>
        <Route path="/login" element={isAuthenticated ? <Navigate to="/" replace /> : <Login />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/*" element={<DashboardLayout />} />
        </Route>
        <Route path="*" element={<Navigate to={isAuthenticated ? '/' : '/login'} replace />} />
      </Routes>
    </>
  )
}

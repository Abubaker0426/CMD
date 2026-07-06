import React, { useState } from 'react'
import { Routes, Route, useNavigate } from 'react-router-dom'
import { Toaster } from '../components/ui/sonner'
import { toast } from 'sonner'
import { Sidebar } from '../components/layouts/Sidebar'
// screens
import CMDMachinesScreen from '../pages/cmd/CMDMachines'
import BreakdownScreen from '../pages/breakdown/BreakdownScreen'
import TPMScreen from '../pages/tpm/TPMScreen'
// auth screen 
import { Login } from '../pages/AuthScreen/Login'
import { ForgotPassword } from '../pages/AuthScreen/ForgotPassword'
import { ResetPassword } from '../pages/AuthScreen/ResetPassword'
import { useAuth } from '../context/AuthContext'


const AppNavigation = () => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(true)
  const navigate = useNavigate()
const { isAuthenticated, logout } = useAuth()
  const handleLogout = () => {
  logout()
  navigate('/')
  toast.success('Logged out successfully')
}
  if (!isAuthenticated) {
  return <Login />
}
  return (
    <div className="min-h-screen bg-white flex">
      <Toaster />
      <Sidebar
        onLogout={handleLogout}
        isCollapsed={isSidebarCollapsed}
        setIsCollapsed={setIsSidebarCollapsed}
      />
      <div className={`flex-1 transition-all duration-300 ${isSidebarCollapsed ? 'ml-20' : 'ml-64'}`}>
        <Routes>
          <Route path="/" element={<CMDMachinesScreen />} />
          <Route path="/breakdown-details" element={<BreakdownScreen />} />
          <Route path="/tpm-details" element={<TPMScreen />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
        </Routes>
      </div>
    </div>
  )
}

export default AppNavigation

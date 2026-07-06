import { LayoutDashboard, Database, ChevronLeft, ChevronRight, User, LogOut, ClipboardCheck, FileText,} from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { Button } from '../ui/button'
import { useAuth } from '../../context/AuthContext'
import { SidebarProps } from '../../types/layouts'
export function Sidebar({ onLogout, isCollapsed, setIsCollapsed, }: SidebarProps) {
const { user } = useAuth()
  const menuItems = [
    { path: '/', label: 'CMD Machines Data', icon: Database },
    { path: '/breakdown-details', label: 'Breakdown Details', icon: FileText },
    { path: '/tpm-details', label: 'TPM Details', icon: ClipboardCheck },
  ]
  return (
    <div
      className={`${isCollapsed ? 'w-16!' : 'w-62'
        } bg-gray-900 text-white h-screen flex flex-col transition-all duration-300 fixed left-0 top-0 z-50`}
    >
      {/* Header */}
      <div className="p-4 border-b border-gray-700 flex items-center justify-between">
        {!isCollapsed && (
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
              <LayoutDashboard className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-white">CMD</h2>
              <p className="text-gray-400 text-xs">Dashboard</p>
            </div>
          </div>
        )}

        {isCollapsed && (
          <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center mx-auto">
            <LayoutDashboard className="w-6 h-6" />
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-6 overflow-y-auto">
        <ul className="space-y-2 px-3">
          {menuItems.map((item) => {
            const Icon = item.icon
            return (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    `w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${isActive
                      ? 'bg-blue-500 text-white'
                      : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                    }`
                  }
                  title={isCollapsed ? item.label : ''}
                >
                  <Icon className="w-5 h-5 flex-shrink-0" />
                  {!isCollapsed && <span>{item.label}</span>}
                </NavLink>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* Footer (Profile + Logout) */}
      <div className="p-4 border-t border-gray-700">
        {!isCollapsed ? (
          <div className="space-y-2">
            <div className="flex items-center gap-3 px-2 py-2">
              <div className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center">
                <User className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                {/* <p className="text-white text-sm truncate">Admin User</p>
                <p className="text-gray-400 text-xs truncate">admin@cmd.com</p> */}
                <p className="text-white text-sm truncate">
                  {user?.username || 'User'}
                </p>
                <p className="text-gray-400 text-xs truncate">
                  {user?.role || ''}
                </p>
              </div>
            </div>

            <Button
              onClick={onLogout}
              className="w-full bg-gray-800 hover:bg-gray-700 text-white flex items-center justify-center gap-2"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </Button>
          </div>
        ) : (
          <button
            onClick={onLogout}
            className="w-full flex items-center justify-center p-3 rounded-lg bg-gray-800 hover:bg-gray-700 transition-all"
            title="Logout"
          >
            <LogOut className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Collapse Button */}
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute -right-3 top-20 w-6 h-6 bg-gray-900 border border-gray-700 rounded-full flex items-center justify-center hover:bg-gray-800 transition-all"
      >
        {isCollapsed ? (
          <ChevronRight className="w-4 h-4" />
        ) : (
          <ChevronLeft className="w-4 h-4" />
        )}
      </button>
    </div>
  )
}

import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../App'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  LayoutDashboard,
  FileText,
  Package,
  LogOut,
  User,
  Settings,
  Building2,
  Menu,
  X,
} from 'lucide-react'
import { useState } from 'react'
import { cn } from '@/lib/utils'

const navigation = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Boletos', href: '/boletos', icon: FileText },
  { name: 'Rastreamento', href: '/rastreamento', icon: Package },
]

export default function Layout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-background/80 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 w-64 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 border-r border-slate-700 transform transition-transform duration-200 ease-in-out lg:translate-x-0 shadow-2xl',
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center justify-between h-16 px-4 border-b border-slate-700 bg-gradient-to-r from-blue-600 to-indigo-700">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center size-8 rounded-lg bg-white/20 backdrop-blur border border-white/30 shadow-lg">
                <Building2 className="size-5 text-white" />
              </div>
              <span className="font-bold text-white text-lg">Portal</span>
            </div>
            <Button
              variant="ghost"
              size="icon-sm"
              className="lg:hidden text-white hover:bg-white/10"
              onClick={() => setSidebarOpen(false)}
            >
              <X className="size-5" />
            </Button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
            {navigation.map((item) => (
              <NavLink
                key={item.name}
                to={item.href}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  cn(
                    'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all',
                    isActive
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg'
                      : 'text-slate-300 hover:bg-slate-700/50 hover:text-white'
                  )
                }
              >
                <item.icon className="size-5" />
                <span>{item.name}</span>
              </NavLink>
            ))}
          </nav>

          {/* User Info */}
          <div className="p-4 border-t border-slate-700 bg-slate-800/50 hover:bg-slate-800/70 transition-colors">
            <button className="w-full flex items-center gap-3 hover:opacity-80 transition-opacity">
              <div className="relative">
                <Avatar className="size-10 ring-2 ring-blue-600 shadow-lg">
                  <AvatarFallback className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white font-bold text-sm">
                    {user?.name?.charAt(0) || 'U'}
                  </AvatarFallback>
                </Avatar>
                <div className="absolute -bottom-0.5 -right-0.5 size-3 bg-green-500 rounded-full border-2 border-slate-900 shadow-lg" />
              </div>
              <div className="flex-1 min-w-0 text-left">
                <p className="text-sm font-semibold text-white truncate">
                  {user?.name}
                </p>
                <p className="text-xs text-slate-400 truncate">
                  {user?.email}
                </p>
              </div>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="lg:pl-64">
        {/* Top Header */}
        <header className="sticky top-0 z-30 flex items-center justify-between h-16 px-4 bg-white/95 backdrop-blur supports-backdrop-filter:bg-white/90 border-b border-slate-200 shadow-md">
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden text-slate-700 hover:bg-slate-100"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="size-5" />
          </Button>

          <div className="flex-1" />

          {/* User Profile Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className="relative h-12 px-3 rounded-full hover:bg-slate-50 transition-all group flex items-center gap-3"
              >
                <div className="flex items-center gap-3">
                  <div className="text-right hidden sm:block">
                    <p className="text-sm font-semibold text-slate-900 leading-none">
                      {user?.name}
                    </p>
                    <p className="text-xs text-slate-500 leading-none">
                      {user?.email?.split('@')[0]}
                    </p>
                  </div>
                  <div className="relative">
                    <Avatar className="size-9 ring-2 ring-blue-600 shadow-lg">
                      <AvatarFallback className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white font-bold text-sm">
                        {user?.name?.charAt(0) || 'U'}
                      </AvatarFallback>
                    </Avatar>
                    <div className="absolute -bottom-0.5 -right-0.5 size-3 bg-green-500 rounded-full border-2 border-white shadow-lg" />
                  </div>
                </div>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-72 shadow-2xl border-slate-200">
              {/* Header do Menu */}
              <DropdownMenuLabel className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-t-lg p-4 border-b">
                <div className="flex items-center gap-3">
                  <Avatar className="size-12 ring-2 ring-blue-600 shadow-lg">
                    <AvatarFallback className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white font-bold">
                      {user?.name?.charAt(0) || 'U'}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-slate-900">
                      {user?.name}
                    </p>
                    <p className="text-xs text-slate-600 truncate">
                      {user?.email}
                    </p>
                    <div className="flex items-center gap-1 mt-1">
                      <div className="size-2 bg-green-500 rounded-full" />
                      <span className="text-xs font-medium text-green-600">Online</span>
                    </div>
                  </div>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />

              {/* Menu Items */}
              <div className="py-2">
                <DropdownMenuItem className="cursor-pointer px-4 py-2.5 text-slate-700 hover:text-slate-900 hover:bg-blue-50 rounded-lg mx-2 transition-all">
                  <User className="mr-2 size-4 text-blue-600" />
                  <span className="font-medium">Meu Perfil</span>
                </DropdownMenuItem>
                <DropdownMenuItem className="cursor-pointer px-4 py-2.5 text-slate-700 hover:text-slate-900 hover:bg-blue-50 rounded-lg mx-2 transition-all">
                  <Settings className="mr-2 size-4 text-slate-600" />
                  <span className="font-medium">Configurações</span>
                </DropdownMenuItem>
              </div>

              <DropdownMenuSeparator />

              {/* Logout Button */}
              <div className="p-2">
                <DropdownMenuItem
                  onClick={handleLogout}
                  className="cursor-pointer px-4 py-2.5 text-white bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 rounded-lg mx-0 font-medium transition-all flex items-center gap-2 focus:bg-gradient-to-r focus:from-red-600 focus:to-red-700"
                >
                  <LogOut className="size-4" />
                  <span>Fazer Logout</span>
                </DropdownMenuItem>
              </div>
            </DropdownMenuContent>
          </DropdownMenu>
        </header>

        {/* Page Content */}
        <main className="min-h-screen p-4 sm:p-6 bg-gradient-to-br from-white via-slate-50 to-white">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

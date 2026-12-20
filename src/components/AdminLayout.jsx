import { useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import {
  BadgeCheck,
  Banknote,
  Clapperboard,
  LayoutDashboard,
  LogOut,
  Menu,
  Settings,
  Store,
  Users,
  X,
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { logout as apiLogout } from '../api/accountApi'
import Logo from './Logo'

// Menu items follow the "Global platform dashboard" prototype.
const links = [
  { to: '/admin', label: 'Platform Overview', icon: LayoutDashboard, end: true },
  { to: '/admin/cinemas', label: 'Cinema Partners & Tenants', icon: Store },
  { to: '/admin/movies', label: 'Global Movie Catalog', icon: Clapperboard },
  { to: '/admin/financials', label: 'Financials & Payouts', icon: Banknote },
  { to: '/admin/users', label: 'User Management', icon: Users },
  { to: '/admin/compliance', label: 'Compliance & Verifications', icon: BadgeCheck },
  { to: '/admin/settings', label: 'System Health & Settings', icon: Settings },
]

export default function AdminLayout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false) // mobile sidebar

  async function handleLogout() {
    try { await apiLogout() } catch { /* ignore */ }
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <div className="min-h-screen lg:flex">
      {/* Dark overlay behind the mobile sidebar */}
      {open && <div className="fixed inset-0 z-30 bg-black/60 lg:hidden" onClick={() => setOpen(false)} />}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-line bg-surface p-4 transition-transform lg:static lg:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="mb-6 flex items-center justify-between px-2 pt-2">
          <Logo subtitle="Platform Admin" />
          <button className="text-muted lg:hidden" onClick={() => setOpen(false)} aria-label="Close menu">
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 space-y-1">
          {links.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold transition ${
                  isActive ? 'bg-brand text-white' : 'text-slate-300 hover:bg-surface-2'
                }`
              }
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center justify-between gap-4 border-b border-line px-4 py-4 sm:px-8">
          <button className="text-muted lg:hidden" onClick={() => setOpen(true)} aria-label="Open menu">
            <Menu size={22} />
          </button>
          <div className="ml-auto flex items-center gap-4">
            <div className="text-right leading-tight">
              <div className="text-sm font-bold">{user.username}</div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-brand">Platform Admin</div>
            </div>
            <button
              onClick={handleLogout}
              className="rounded-lg border border-line p-2 text-muted transition hover:text-white"
              aria-label="Log out"
              title="Log out"
            >
              <LogOut size={18} />
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
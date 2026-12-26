import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import {
  BarChart3,
  ExternalLink,
  LayoutDashboard,
  LogOut,
  Menu,
  Settings,
  ShieldCheck,
  Star,
  Store,
  Ticket,
  Users,
  X,
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { logout as apiLogout } from '../api/accountApi'
import Logo from './Logo'

// Menu items follow the "Global platform dashboard" prototype.
const links = [
  { to: '/admin', label: 'Platform Overview', icon: LayoutDashboard, end: true },
  { to: '/admin/cinemas', label: 'Cinemas', icon: Store },
  { to: '/admin/users', label: 'User Management', icon: Users },
  { to: '/admin/bookings', label: 'Bookings & Payments', icon: Ticket },
  { to: '/admin/reviews', label: 'Review Moderation', icon: Star },
  { to: '/admin/reports', label: 'Reports & Analytics', icon: BarChart3 },
  { to: '/admin/settings', label: 'Platform Settings', icon: Settings },
]

function initialsOf(user) {
  const source = user?.full_name || user?.email || '?'
  return source
    .split(/[\s@.]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('')
}

export default function AdminLayout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false) // mobile sidebar

  // Close the mobile sidebar with the Escape key.
  useEffect(() => {
    if (!open) return
    function onKeyDown(e) {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  async function handleLogout() {
    try { await apiLogout() } catch { /* ignore */ }
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <div className="min-h-screen lg:flex">
      <a href="#main" className="skip-link">Skip to content</a>

      {/* Dark overlay behind the mobile sidebar */}
      {open && (
        <div
          className="fixed inset-0 z-30 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={() => setOpen(false)}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-line bg-surface p-4 transition-transform duration-200 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="mb-7 flex items-center justify-between px-2 pt-2">
          <Link to="/admin" className="focus-ring rounded-xl" aria-label="CinemaHUB admin home">
            <Logo subtitle="Platform Admin" />
          </Link>
          <button
            className="focus-ring rounded-lg p-1.5 text-muted hover:text-white lg:hidden"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="mb-2 px-3 text-[10px] font-bold uppercase tracking-widest text-muted">Manage</div>

        <nav className="flex-1 space-y-1 overflow-y-auto" aria-label="Admin">
          {links.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `focus-ring flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-colors ${
                  isActive
                    ? 'bg-brand text-white shadow-lg shadow-brand/20'
                    : 'text-slate-300 hover:bg-surface-2 hover:text-white'
                }`
              }
            >
              <Icon size={18} aria-hidden="true" />
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Signed-in admin card */}
        <div className="mt-4 rounded-2xl border border-line bg-bg/60 p-2.5">
          <div className="flex items-center gap-2.5">
            <div
              className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand/15 text-[11px] font-extrabold text-brand ring-1 ring-brand/30"
              aria-hidden="true"
            >
              {initialsOf(user)}
            </div>
            <div className="min-w-0 flex-1 leading-tight">
              <div className="truncate text-xs font-bold">{user?.full_name || user?.email}</div>
              <div className="truncate text-[10px] text-muted">{user?.email}</div>
            </div>
            <button
              onClick={handleLogout}
              className="focus-ring shrink-0 rounded-lg border border-line p-1.5 text-muted transition-colors hover:border-brand/50 hover:text-white"
              aria-label="Log out"
              title="Log out"
            >
              <LogOut size={15} aria-hidden="true" />
            </button>
          </div>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-line bg-bg/80 px-4 py-3.5 backdrop-blur sm:px-8">
          <div className="flex items-center gap-3">
            <button
              className="focus-ring rounded-lg p-1.5 text-muted hover:text-white lg:hidden"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
            >
              <Menu size={22} aria-hidden="true" />
            </button>
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-muted">
              <ShieldCheck size={13} className="text-brand" aria-hidden="true" /> Platform Admin
            </span>
          </div>

          <Link
            to="/"
            className="focus-ring inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold text-muted transition-colors hover:text-white"
          >
            View site <ExternalLink size={13} aria-hidden="true" />
          </Link>
        </header>

        <main id="main" className="flex-1 p-4 sm:p-8">
          <div className="mx-auto w-full max-w-6xl">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}

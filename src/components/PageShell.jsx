import { Link, useNavigate } from 'react-router-dom'
import { LogOut } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { logout as apiLogout } from '../api/accountApi'
import Logo from './Logo'

const ROLE_LABELS = {
  cinema_owner: 'Cinema Manager',
  customer: 'Customer',
  cinema_staff: 'Cinema Staff',
  platform_admin: 'Platform Admin',
}

function initialsOf(user) {
  const source = user?.full_name || user?.email || '?'
  return source
    .split(/[\s@.]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('')
}

export default function PageShell({ children, subtitle }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  async function handleLogout() {
    try { await apiLogout() } catch { /* ignore */ }
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <div className="relative flex min-h-screen flex-col">
      <a href="#main" className="skip-link">Skip to content</a>

      <div
        className="pointer-events-none fixed inset-x-0 top-0 h-72 bg-[radial-gradient(ellipse_at_top,rgba(229,9,20,0.12),transparent_65%)]"
        aria-hidden="true"
      />

      <header className="sticky top-0 z-20 border-b border-line bg-bg/80 backdrop-blur">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <Link to="/" className="focus-ring rounded-xl" aria-label="CinemaHUB home">
            <Logo subtitle={subtitle} />
          </Link>

          <div className="flex items-center gap-3">
            {user && (
              <div className="flex items-center gap-3">
                <div
                  className="hidden h-9 w-9 place-items-center rounded-full bg-brand/15 text-xs font-extrabold text-brand ring-1 ring-brand/30 sm:grid"
                  aria-hidden="true"
                >
                  {initialsOf(user)}
                </div>
                <div className="hidden text-right leading-tight sm:block">
                  <div className="text-sm font-bold">{user.full_name || user.email}</div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-brand">
                    {ROLE_LABELS[user.role] || user.role}
                  </div>
                </div>
              </div>
            )}
            <button
              onClick={handleLogout}
              className="focus-ring rounded-lg border border-line p-2 text-muted transition-colors hover:border-brand/50 hover:text-white"
              aria-label="Log out"
              title="Log out"
            >
              <LogOut size={18} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <main id="main" className="relative mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6 sm:py-10">
        {children}
      </main>

      <footer className="relative border-t border-line py-6 text-center text-xs text-muted">
        © 2026 CinemaHUB. All rights reserved.
      </footer>
    </div>
  )
}

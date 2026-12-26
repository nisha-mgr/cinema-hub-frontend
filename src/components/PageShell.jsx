import { useNavigate } from 'react-router-dom'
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

export default function PageShell({ children, subtitle }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  async function handleLogout() {
    try { await apiLogout() } catch { /* ignore */ }
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b border-line px-6 py-4 flex items-center justify-between">
        <Logo subtitle={subtitle} />
        <div className="flex items-center gap-4">
          {user && (
            <div className="text-right leading-tight hidden sm:block">
              <div className="text-sm font-bold">{user.full_name || user.email}</div>
              <div className="text-[10px] font-bold uppercase tracking-wider text-brand">
                {ROLE_LABELS[user.role] || user.role}
              </div>
            </div>
          )}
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

      <main className="flex-1 p-4 sm:p-8 max-w-4xl mx-auto w-full">
        {children}
      </main>
    </div>
  )
}

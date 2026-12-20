import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { ArrowRight, Eye, EyeOff, Loader2, Lock, ShieldCheck, Store, User, Users } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { loginAny, messageOf } from '../api/accountApi'
import Logo from '../components/Logo'

const ROLES = [
  { key: 'customer', label: 'Customer',     icon: Users,       subtitle: 'Sign in to book tickets and manage your account.' },
  { key: 'vendor',   label: 'Cinema Owner', icon: Store,       subtitle: 'Sign in to manage your cinema and showtimes.' },
  { key: 'admin',    label: 'Admin',         icon: ShieldCheck, subtitle: 'Platform administrator access only.' },
]

export default function Login() {
  const { user, setUser } = useAuth()
  const navigate = useNavigate()
  const [tab, setTab]               = useState('customer')
  const [username, setUsername]     = useState('')
  const [password, setPassword]     = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError]           = useState('')
  const [submitting, setSubmitting] = useState(false)

  if (user) {
    if (user.role === 'admin')    return <Navigate to="/admin"   replace />
    if (user.role === 'owner')    return <Navigate to="/owner"   replace />
    if (user.role === 'customer') return <Navigate to="/account" replace />
  }

  function switchTab(key) {
    setTab(key)
    setError('')
    setUsername('')
    setPassword('')
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      const result = await loginAny(username.trim(), password)

      // Validate the role matches the selected tab
      const expectedRole = tab === 'vendor' ? 'owner' : tab
      if (result.role !== expectedRole) {
        if (result.role === 'admin')    throw new Error('This account is a Platform Admin. Please use the Admin tab.')
        if (result.role === 'owner')    throw new Error('This account is a Cinema Owner. Please use the Cinema Owner tab.')
        if (result.role === 'customer') throw new Error('This account is a Customer. Please use the Customer tab.')
      }

      setUser(result)
      if (result.role === 'admin')    navigate('/admin',   { replace: true })
      else if (result.role === 'owner')    navigate('/owner',   { replace: true })
      else                                 navigate('/account', { replace: true })
    } catch (err) {
      setError(messageOf(err) || 'Something went wrong. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  const active = ROLES.find((r) => r.key === tab)
  const ActiveIcon = active.icon

  return (
    <div className="flex min-h-screen flex-col">
      <header className="px-8 py-6">
        <Logo />
      </header>

      <main className="grid flex-1 place-items-center px-4 pb-16">
        <div className="w-full max-w-md">
          <div className="rounded-2xl border border-line bg-surface p-8 shadow-2xl">

            {/* Title */}
            <div className="mb-6 text-center">
              <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-surface-2 px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest text-muted">
                <ActiveIcon size={12} className="text-brand" /> CinemaHUB Sign In
              </div>
              <h1 className="text-3xl font-extrabold tracking-tight">Welcome Back</h1>
              <p className="mt-2 text-sm text-muted">{active.subtitle}</p>
            </div>

            {/* Role tabs */}
            <div className="mb-6 flex rounded-xl border border-line bg-bg p-1 gap-1">
              {ROLES.map(({ key, label, icon: Icon }) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => switchTab(key)}
                  className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold transition ${
                    tab === key
                      ? 'bg-brand text-white shadow'
                      : 'text-muted hover:text-white'
                  }`}
                >
                  <Icon size={13} />
                  {label}
                </button>
              ))}
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="username" className="mb-1.5 block text-xs font-bold">
                  Username
                </label>
                <div className="relative">
                  <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
                  <input
                    id="username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    autoComplete="username"
                    required
                    className="w-full rounded-lg border border-line bg-bg py-3 pl-10 pr-3 text-sm outline-none focus:border-brand"
                    placeholder="Your username"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="password" className="mb-1.5 block text-xs font-bold">
                  Password
                </label>
                <div className="relative">
                  <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete="current-password"
                    required
                    className="w-full rounded-lg border border-line bg-bg py-3 pl-10 pr-10 text-sm outline-none focus:border-brand"
                    placeholder="Enter your password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((s) => !s)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-white"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {error && (
                <div role="alert" className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-brand py-3 text-sm font-bold text-white shadow-lg shadow-brand/20 transition hover:bg-brand-dark disabled:opacity-60"
              >
                {submitting ? (
                  <><Loader2 size={16} className="animate-spin" /> Signing in…</>
                ) : (
                  <>Sign In <ArrowRight size={16} /></>
                )}
              </button>
            </form>
          </div>

          {/* Register links */}
          <p className="mt-6 text-center text-sm text-muted">
            New here?{' '}
            <Link className="font-bold text-white" to="/register/customer">Create a customer account</Link>
            {' '}or{' '}
            <Link className="font-bold text-white" to="/register/cinema">register your cinema</Link>.
          </p>
        </div>
      </main>
    </div>
  )
}

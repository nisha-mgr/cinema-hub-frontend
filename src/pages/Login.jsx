import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { ArrowRight, Eye, EyeOff, Loader2, Lock, Mail, ShieldCheck, Store, Users } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { loginAny, messageOf } from '../api/accountApi'
import { clearTokens } from '../api/axios'
import { AuthShell, ErrorBox } from '../components/FormParts'

const ROLES = [
  { key: 'customer', label: 'Customer',     role: 'customer',       icon: Users,       subtitle: 'Sign in to book tickets and manage your account.' },
  { key: 'owner',    label: 'Cinema Owner', role: 'cinema_owner',   icon: Store,       subtitle: 'Sign in to manage your cinema and showtimes.' },
  { key: 'admin',    label: 'Admin',        role: 'platform_admin', icon: ShieldCheck, subtitle: 'Platform administrator access only.' },
]

const HOME_BY_ROLE = {
  platform_admin: '/admin',
  cinema_owner: '/owner',
  customer: '/account',
}

export default function Login() {
  const { user, setUser } = useAuth()
  const navigate = useNavigate()
  const [tab, setTab]               = useState('customer')
  const [email, setEmail]           = useState('')
  const [password, setPassword]     = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError]           = useState('')
  const [submitting, setSubmitting] = useState(false)

  if (user && HOME_BY_ROLE[user.role]) {
    return <Navigate to={HOME_BY_ROLE[user.role]} replace />
  }

  function switchTab(key) {
    setTab(key)
    setError('')
    setEmail('')
    setPassword('')
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      const result = await loginAny(email.trim(), password)

      // Validate the role matches the selected tab
      const expectedRole = ROLES.find((r) => r.key === tab).role
      if (result.role !== expectedRole) {
        if (result.role === 'platform_admin') throw new Error('This account is a Platform Admin. Please use the Admin tab.')
        if (result.role === 'cinema_owner')   throw new Error('This account is a Cinema Owner. Please use the Cinema Owner tab.')
        if (result.role === 'customer')       throw new Error('This account is a Customer. Please use the Customer tab.')
        if (result.role === 'cinema_staff') {
          clearTokens()
          throw new Error('Cinema staff sign-in will be available with the staff portal.')
        }
      }

      setUser(result)
      navigate(HOME_BY_ROLE[result.role], { replace: true })
    } catch (err) {
      setError(messageOf(err) || 'Something went wrong. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  const active = ROLES.find((r) => r.key === tab)

  return (
    <AuthShell
      badge="CinemaHUB Sign In"
      icon={active.icon}
      title="Welcome Back"
      subtitle={active.subtitle}
      footer={
        <>
          New here?{' '}
          <Link className="focus-ring rounded font-bold text-white hover:text-brand" to="/register/customer">
            Create a customer account
          </Link>{' '}
          or{' '}
          <Link className="focus-ring rounded font-bold text-white hover:text-brand" to="/register/cinema">
            register your cinema
          </Link>
          .
        </>
      }
    >
      {/* Role tabs */}
      <div className="mb-6 flex gap-1 rounded-xl border border-line bg-bg p-1" role="group" aria-label="Account type">
        {ROLES.map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            type="button"
            onClick={() => switchTab(key)}
            aria-pressed={tab === key}
            className={`focus-ring flex flex-1 items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold transition-colors ${
              tab === key
                ? 'bg-brand text-white shadow-lg shadow-brand/20'
                : 'text-muted hover:bg-surface-2 hover:text-white'
            }`}
          >
            <Icon size={13} aria-hidden="true" />
            {label}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-semibold text-slate-200">
            Email
          </label>
          <div className="relative">
            <Mail size={17} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted" aria-hidden="true" />
            <input
              id="email"
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              spellCheck={false}
              autoCapitalize="none"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="field pl-11"
              placeholder="you@example.com"
            />
          </div>
        </div>

        <div>
          <label htmlFor="password" className="mb-2 block text-sm font-semibold text-slate-200">
            Password
          </label>
          <div className="relative">
            <Lock size={17} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted" aria-hidden="true" />
            <input
              id="password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
              className="field pl-11 pr-11"
              placeholder="Enter your password"
            />
            <button
              type="button"
              onClick={() => setShowPassword((s) => !s)}
              className="focus-ring absolute right-2 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-lg text-muted transition-colors hover:text-white"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff size={17} aria-hidden="true" /> : <Eye size={17} aria-hidden="true" />}
            </button>
          </div>
        </div>

        <ErrorBox>{error}</ErrorBox>

        <button
          type="submit"
          disabled={submitting}
          className="focus-ring flex w-full items-center justify-center gap-2 rounded-xl bg-brand py-3.5 text-sm font-bold text-white shadow-lg shadow-brand/25 transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? (
            <><Loader2 size={17} className="animate-spin" aria-hidden="true" /> Signing in…</>
          ) : (
            <>Sign In <ArrowRight size={17} aria-hidden="true" /></>
          )}
        </button>
      </form>
    </AuthShell>
  )
}

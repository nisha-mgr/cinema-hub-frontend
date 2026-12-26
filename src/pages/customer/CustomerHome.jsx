import { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import {
  CalendarDays,
  Check,
  Clapperboard,
  KeyRound,
  Loader2,
  Mail,
  Pencil,
  Phone,
  User,
  X,
} from 'lucide-react'
import { getCustomerProfile, updateCustomerProfile } from '../../api/portalApi'
import { changePassword, messageOf } from '../../api/accountApi'
import { useAuth } from '../../context/AuthContext'
import PageShell from '../../components/PageShell'

function initialsOf(user) {
  const source = user?.full_name || user?.email || '?'
  return source
    .split(/[\s@.]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('')
}

function formatDate(value) {
  if (!value) return '—'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return '—'
  return new Intl.DateTimeFormat(undefined, { year: 'numeric', month: 'long', day: 'numeric' }).format(date)
}

export default function CustomerHome() {
  const { user, setUser } = useAuth()
  const [profile, setProfile]   = useState(undefined) // undefined = loading
  const [editing, setEditing]   = useState(false)
  const [fullName, setFullName] = useState('')
  const [phone, setPhone]       = useState('')
  const [error, setError]       = useState('')
  const [saving, setSaving]     = useState(false)

  // Change password form
  const [pwOpen, setPwOpen]       = useState(false)
  const [oldPassword, setOldPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [pwError, setPwError]     = useState('')
  const [pwDone, setPwDone]       = useState('')
  const [pwBusy, setPwBusy]       = useState(false)

  useEffect(() => {
    getCustomerProfile()
      .then(setProfile)
      .catch(() => setProfile(null))
  }, [])

  if (!user || user.role !== 'customer') return <Navigate to="/login" replace />
  if (profile === undefined) return (
    <PageShell subtitle="Customer Portal">
      <div className="grid place-items-center py-24">
        <Loader2 size={32} className="animate-spin text-muted" aria-hidden="true" />
        <span className="sr-only">Loading your profile…</span>
      </div>
    </PageShell>
  )
  if (profile === null) return <Navigate to="/login" replace />

  function startEdit() {
    setFullName(profile.full_name)
    setPhone(profile.phone || '')
    setError('')
    setEditing(true)
  }

  async function save(e) {
    e.preventDefault()
    setSaving(true)
    setError('')
    try {
      const updated = await updateCustomerProfile({ full_name: fullName.trim(), phone: phone.trim() })
      setProfile(updated)
      setUser(updated)
      setEditing(false)
    } catch (err) {
      setError(messageOf(err) || 'Could not save. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  async function savePassword(e) {
    e.preventDefault()
    setPwBusy(true)
    setPwError('')
    setPwDone('')
    try {
      const res = await changePassword(oldPassword, newPassword)
      setPwDone(res.detail || 'Password changed successfully.')
      setOldPassword('')
      setNewPassword('')
      setPwOpen(false)
    } catch (err) {
      setPwError(messageOf(err) || 'Could not change password. Please try again.')
    } finally {
      setPwBusy(false)
    }
  }

  return (
    <PageShell subtitle="Customer Portal">
      <div className="space-y-6">

        {/* Profile header */}
        <div className="card relative overflow-hidden p-6 sm:p-8">
          <div
            className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-brand/15 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative flex flex-wrap items-center gap-5">
            <div
              className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand to-brand-dark text-xl font-extrabold text-white shadow-lg shadow-brand/25"
              aria-hidden="true"
            >
              {initialsOf(profile)}
            </div>
            <div className="min-w-0 flex-1">
              <h1 className="truncate text-2xl font-extrabold tracking-tight sm:text-3xl">
                {profile.full_name || 'My Profile'}
              </h1>
              <p className="mt-1 truncate text-sm text-muted">{profile.email}</p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand ring-1 ring-inset ring-brand/25">
              Customer
            </span>
          </div>
        </div>

        {/* Account information */}
        <div className="card p-6 sm:p-8">
          <div className="mb-6 flex items-center justify-between gap-4">
            <h2 className="text-lg font-bold">Account Information</h2>
            {!editing && (
              <button
                onClick={startEdit}
                className="focus-ring inline-flex items-center gap-2 rounded-xl border border-line px-4 py-2 text-sm font-semibold text-muted transition-colors hover:border-brand/50 hover:text-white"
              >
                <Pencil size={14} aria-hidden="true" /> Edit Profile
              </button>
            )}
          </div>

          {editing ? (
            <form onSubmit={save} className="space-y-5">
              {/* Email — read-only */}
              <div>
                <span className="mb-2 block text-sm font-semibold text-slate-200">Email</span>
                <div className="flex items-center gap-3 rounded-xl border border-line bg-bg/60 px-4 py-3 text-sm text-muted">
                  <Mail size={16} aria-hidden="true" />
                  <span className="min-w-0 truncate">{profile.email}</span>
                  <span className="ml-auto shrink-0 text-xs text-muted/70">Cannot be changed</span>
                </div>
              </div>

              <div>
                <label htmlFor="full_name" className="mb-2 block text-sm font-semibold text-slate-200">Full name</label>
                <div className="relative">
                  <User size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted" aria-hidden="true" />
                  <input
                    id="full_name"
                    name="full_name"
                    required
                    autoComplete="name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="field pl-11"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="phone" className="mb-2 block text-sm font-semibold text-slate-200">Phone</label>
                <div className="relative">
                  <Phone size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted" aria-hidden="true" />
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="field pl-11"
                  />
                </div>
              </div>

              {error && (
                <div role="alert" className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
                  {error}
                </div>
              )}

              <div className="flex gap-3 pt-1">
                <button
                  type="submit"
                  disabled={saving}
                  className="focus-ring flex flex-1 items-center justify-center gap-2 rounded-xl bg-brand py-3 text-sm font-bold text-white shadow-lg shadow-brand/25 transition-colors hover:bg-brand-dark disabled:opacity-60"
                >
                  {saving ? <><Loader2 size={15} className="animate-spin" aria-hidden="true" /> Saving…</> : <><Check size={15} aria-hidden="true" /> Save Changes</>}
                </button>
                <button
                  type="button"
                  onClick={() => setEditing(false)}
                  className="focus-ring flex flex-1 items-center justify-center gap-2 rounded-xl border border-line py-3 text-sm font-semibold text-muted transition-colors hover:text-white"
                >
                  <X size={15} aria-hidden="true" /> Cancel
                </button>
              </div>
            </form>
          ) : (
            <div className="space-y-3">
              {[
                { icon: User,         label: 'Full name',    value: profile.full_name || '—' },
                { icon: Mail,         label: 'Email',        value: profile.email || '—' },
                { icon: Phone,        label: 'Phone',        value: profile.phone || '—' },
                { icon: CalendarDays, label: 'Member since', value: formatDate(profile.created_at) },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-center gap-4 rounded-xl border border-line/70 bg-bg px-4 py-3 text-sm">
                  <Icon size={16} className="shrink-0 text-muted" aria-hidden="true" />
                  <span className="w-28 shrink-0 text-[11px] font-bold uppercase tracking-wider text-muted">{label}</span>
                  <span className="min-w-0 break-words font-semibold">{value}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Change password */}
        <div className="card p-6 sm:p-8">
          <div className="flex items-center justify-between gap-4">
            <h2 className="flex items-center gap-2.5 text-lg font-bold">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand/15 text-brand" aria-hidden="true">
                <KeyRound size={17} />
              </span>
              Password
            </h2>
            {!pwOpen && (
              <button
                onClick={() => { setPwOpen(true); setPwError(''); setPwDone('') }}
                className="focus-ring rounded-xl border border-line px-4 py-2 text-sm font-semibold text-muted transition-colors hover:border-brand/50 hover:text-white"
              >
                Change password
              </button>
            )}
          </div>

          {pwDone && (
            <p role="status" className="mt-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">
              {pwDone}
            </p>
          )}

          {pwOpen && (
            <form onSubmit={savePassword} className="mt-5 space-y-4">
              <div>
                <label htmlFor="old_password" className="mb-2 block text-sm font-semibold text-slate-200">Current password</label>
                <input
                  id="old_password"
                  name="old_password"
                  type="password"
                  required
                  value={oldPassword}
                  onChange={(e) => setOldPassword(e.target.value)}
                  autoComplete="current-password"
                  className="field"
                />
              </div>
              <div>
                <label htmlFor="new_password" className="mb-2 block text-sm font-semibold text-slate-200">New password</label>
                <input
                  id="new_password"
                  name="new_password"
                  type="password"
                  required
                  minLength={8}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  autoComplete="new-password"
                  className="field"
                />
                <p className="mt-1.5 text-xs text-muted">Use at least 8 characters, not entirely numeric.</p>
              </div>
              {pwError && (
                <div role="alert" className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
                  {pwError}
                </div>
              )}
              <div className="flex gap-3">
                <button
                  type="submit"
                  disabled={pwBusy}
                  className="focus-ring flex flex-1 items-center justify-center gap-2 rounded-xl bg-brand py-3 text-sm font-bold text-white shadow-lg shadow-brand/25 transition-colors hover:bg-brand-dark disabled:opacity-60"
                >
                  {pwBusy ? <><Loader2 size={15} className="animate-spin" aria-hidden="true" /> Saving…</> : <><Check size={15} aria-hidden="true" /> Update password</>}
                </button>
                <button
                  type="button"
                  onClick={() => setPwOpen(false)}
                  className="focus-ring flex flex-1 items-center justify-center gap-2 rounded-xl border border-line py-3 text-sm font-semibold text-muted transition-colors hover:text-white"
                >
                  <X size={15} aria-hidden="true" /> Cancel
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Coming soon */}
        <div className="card p-8 text-center sm:p-10">
          <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-brand/15 text-brand ring-1 ring-brand/30" aria-hidden="true">
            <Clapperboard size={26} />
          </div>
          <h2 className="mt-4 text-lg font-bold">Movie booking is coming soon</h2>
          <p className="mx-auto mt-1.5 max-w-md text-sm text-muted">
            Browse movies, pick seats and book tickets — available in the next phases.
          </p>
        </div>
      </div>
    </PageShell>
  )
}

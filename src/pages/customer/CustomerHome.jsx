import { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { Loader2, Pencil, X, Check, User, Mail, Phone, KeyRound } from 'lucide-react'
import { getCustomerProfile, updateCustomerProfile } from '../../api/portalApi'
import { changePassword, messageOf } from '../../api/accountApi'
import { useAuth } from '../../context/AuthContext'
import PageShell from '../../components/PageShell'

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
    <PageShell>
      <div className="grid place-items-center py-24">
        <Loader2 size={32} className="animate-spin text-muted" />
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
      <div className="space-y-8">

        {/* Page heading */}
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">My Profile</h1>
          <p className="mt-1 text-sm text-muted">View and update your account details.</p>
        </div>

        {/* Profile card */}
        <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold">Account Information</h2>
            {!editing && (
              <button
                onClick={startEdit}
                className="flex items-center gap-2 rounded-lg border border-line px-4 py-2 text-sm font-semibold text-muted transition hover:border-brand hover:text-brand"
              >
                <Pencil size={14} /> Edit Profile
              </button>
            )}
          </div>

          {editing ? (
            <form onSubmit={save} className="space-y-5">
              {/* Email — read-only */}
              <div>
                <label className="mb-1.5 block text-xs font-bold text-muted uppercase tracking-wider">Email</label>
                <div className="flex items-center gap-3 rounded-lg border border-line bg-bg px-4 py-3 text-sm text-muted">
                  <Mail size={15} />
                  {profile.email}
                  <span className="ml-auto text-xs text-muted/60">cannot be changed</span>
                </div>
              </div>

              <div>
                <label htmlFor="full_name" className="mb-1.5 block text-xs font-bold uppercase tracking-wider">Full name</label>
                <div className="relative">
                  <User size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
                  <input
                    id="full_name"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full rounded-lg border border-line bg-bg py-3 pl-10 pr-4 text-sm outline-none focus:border-brand"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="phone" className="mb-1.5 block text-xs font-bold uppercase tracking-wider">Phone</label>
                <div className="relative">
                  <Phone size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
                  <input
                    id="phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full rounded-lg border border-line bg-bg py-3 pl-10 pr-4 text-sm outline-none focus:border-brand"
                  />
                </div>
              </div>

              {error && (
                <div role="alert" className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                  {error}
                </div>
              )}

              <div className="flex gap-3 pt-2">
                <button
                  type="submit"
                  disabled={saving}
                  className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-brand py-3 text-sm font-bold text-white transition hover:bg-brand-dark disabled:opacity-60"
                >
                  {saving ? <><Loader2 size={15} className="animate-spin" /> Saving…</> : <><Check size={15} /> Save Changes</>}
                </button>
                <button
                  type="button"
                  onClick={() => setEditing(false)}
                  className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-line py-3 text-sm font-semibold text-muted transition hover:text-white"
                >
                  <X size={15} /> Cancel
                </button>
              </div>
            </form>
          ) : (
            <div className="space-y-3">
              {[
                { icon: User,  label: 'Full name', value: profile.full_name || '—' },
                { icon: Mail,  label: 'Email',     value: profile.email || '—' },
                { icon: Phone, label: 'Phone',     value: profile.phone || '—' },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-center gap-4 rounded-lg bg-bg px-4 py-3 text-sm">
                  <Icon size={15} className="shrink-0 text-muted" />
                  <span className="w-24 shrink-0 text-xs font-bold uppercase tracking-wider text-muted">{label}</span>
                  <span className="font-semibold">{value}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Change password card */}
        <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
          <div className="flex items-center justify-between mb-2">
            <h2 className="flex items-center gap-2 text-lg font-bold">
              <KeyRound size={18} className="text-brand" /> Password
            </h2>
            {!pwOpen && (
              <button
                onClick={() => { setPwOpen(true); setPwError(''); setPwDone('') }}
                className="rounded-lg border border-line px-4 py-2 text-sm font-semibold text-muted transition hover:border-brand hover:text-brand"
              >
                Change password
              </button>
            )}
          </div>

          {pwDone && (
            <p className="mt-3 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300">
              {pwDone}
            </p>
          )}

          {pwOpen && (
            <form onSubmit={savePassword} className="mt-4 space-y-4">
              <div>
                <label htmlFor="old_password" className="mb-1.5 block text-xs font-bold uppercase tracking-wider">Current password</label>
                <input
                  id="old_password"
                  type="password"
                  required
                  value={oldPassword}
                  onChange={(e) => setOldPassword(e.target.value)}
                  autoComplete="current-password"
                  className="w-full rounded-lg border border-line bg-bg px-4 py-3 text-sm outline-none focus:border-brand"
                />
              </div>
              <div>
                <label htmlFor="new_password" className="mb-1.5 block text-xs font-bold uppercase tracking-wider">New password</label>
                <input
                  id="new_password"
                  type="password"
                  required
                  minLength={8}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  autoComplete="new-password"
                  className="w-full rounded-lg border border-line bg-bg px-4 py-3 text-sm outline-none focus:border-brand"
                />
              </div>
              {pwError && (
                <div role="alert" className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                  {pwError}
                </div>
              )}
              <div className="flex gap-3">
                <button
                  type="submit"
                  disabled={pwBusy}
                  className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-brand py-3 text-sm font-bold text-white transition hover:bg-brand-dark disabled:opacity-60"
                >
                  {pwBusy ? <><Loader2 size={15} className="animate-spin" /> Saving…</> : <><Check size={15} /> Update password</>}
                </button>
                <button
                  type="button"
                  onClick={() => setPwOpen(false)}
                  className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-line py-3 text-sm font-semibold text-muted transition hover:text-white"
                >
                  <X size={15} /> Cancel
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Coming soon */}
        <div className="rounded-xl border border-dashed border-line bg-surface p-12 text-center">
          <div className="text-4xl mb-3">🎬</div>
          <p className="font-semibold text-lg">Movie Booking Coming Soon</p>
          <p className="mt-1 text-sm text-muted">Browse movies and book tickets — available in the next sprint.</p>
        </div>
      </div>
    </PageShell>
  )
}

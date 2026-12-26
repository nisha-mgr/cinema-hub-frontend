import { useEffect, useState } from 'react'
import { Loader2, PauseCircle, PlayCircle, Search, UserPlus, Users as UsersIcon, X } from 'lucide-react'
import StatusBadge from '../../components/StatusBadge'
import { ErrorBox, SubmitButton, TextField } from '../../components/FormParts'
import { createAdmin, getUsers, userAction } from '../../api/adminApi'
import { errorMessage } from '../../api/axios'
import { useAuth } from '../../context/AuthContext'

const ROLE_TABS = [
  { value: '', label: 'All' },
  { value: 'customer', label: 'Customers' },
  { value: 'cinema_owner', label: 'Cinema Owners' },
  { value: 'cinema_staff', label: 'Cinema Staff' },
  { value: 'platform_admin', label: 'Admins' },
]

const ROLE_LABELS = {
  customer: 'Customer',
  cinema_owner: 'Cinema Owner',
  cinema_staff: 'Cinema Staff',
  platform_admin: 'Platform Admin',
}

function messageOf(err) {
  return err.response || err.request ? errorMessage(err) : err.message
}

function initialsOf(u) {
  const source = u.full_name || u.email || '?'
  return source
    .split(/[\s@.]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('')
}

export default function Users() {
  const { user: me } = useAuth()
  const [role, setRole] = useState('')
  const [search, setSearch] = useState('')
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [busyId, setBusyId] = useState(null)
  const [error, setError] = useState('')
  const [reloadKey, setReloadKey] = useState(0)

  // Create admin form
  const [showCreate, setShowCreate] = useState(false)
  const [form, setForm] = useState({ full_name: '', email: '', password: '' })
  const [createError, setCreateError] = useState('')
  const [creating, setCreating] = useState(false)

  useEffect(() => {
    let cancelled = false

    const filters = {}
    if (role) filters.role = role
    if (search.trim()) filters.search = search.trim()

    getUsers(filters)
      .then((data) => {
        if (cancelled) return
        setUsers(data)
        setError('')
      })
      .catch((err) => {
        if (!cancelled) setError(messageOf(err))
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [role, search, reloadKey])

  async function handleAction(id, action) {
    setBusyId(id)
    setError('')
    try {
      await userAction(id, action)
      setLoading(true)
      setReloadKey((k) => k + 1)
    } catch (err) {
      setError(messageOf(err))
    } finally {
      setBusyId(null)
    }
  }

  async function handleCreate(e) {
    e.preventDefault()
    setCreating(true)
    setCreateError('')
    try {
      await createAdmin({
        full_name: form.full_name.trim(),
        email: form.email.trim(),
        password: form.password,
      })
      setForm({ full_name: '', email: '', password: '' })
      setShowCreate(false)
      setLoading(true)
      setReloadKey((k) => k + 1)
    } catch (err) {
      setCreateError(messageOf(err))
    } finally {
      setCreating(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">User Management</h1>
          <p className="mt-1 max-w-2xl text-sm text-muted">
            View registered users and suspend or activate accounts that violate platform policies.
          </p>
        </div>
        <button
          type="button"
          onClick={() => { setShowCreate((s) => !s); setCreateError('') }}
          aria-expanded={showCreate}
          className={`focus-ring inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold transition-colors ${
            showCreate
              ? 'border border-line bg-surface text-white hover:border-brand/50'
              : 'bg-brand text-white shadow-lg shadow-brand/25 hover:bg-brand-dark'
          }`}
        >
          {showCreate ? <X size={16} aria-hidden="true" /> : <UserPlus size={16} aria-hidden="true" />}
          {showCreate ? 'Cancel' : 'New Admin'}
        </button>
      </div>

      {showCreate && (
        <form onSubmit={handleCreate} className="card space-y-5 p-6">
          <div>
            <h2 className="text-lg font-bold">Create platform administrator</h2>
            <p className="mt-0.5 text-sm text-muted">The new admin can sign in on the Admin tab right away.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <TextField
              label="Full name"
              name="new_admin_name"
              required
              autoComplete="off"
              value={form.full_name}
              onChange={(e) => setForm({ ...form, full_name: e.target.value })}
              placeholder="e.g. Sita Sharma"
            />
            <TextField
              label="Email"
              name="new_admin_email"
              type="email"
              required
              autoComplete="off"
              spellCheck={false}
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="admin@example.com"
            />
            <TextField
              label="Password"
              name="new_admin_password"
              type="password"
              required
              minLength={8}
              autoComplete="new-password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              placeholder="At least 8 characters"
            />
          </div>
          <ErrorBox>{createError}</ErrorBox>
          <div className="max-w-xs">
            <SubmitButton busy={creating}>Create admin</SubmitButton>
          </div>
        </form>
      )}

      {/* Role filter + search */}
      <div className="flex flex-wrap items-center gap-2">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by role">
          {ROLE_TABS.map((t) => (
            <button
              key={t.value}
              type="button"
              onClick={() => { setRole(t.value); setLoading(true) }}
              aria-pressed={role === t.value}
              className={`focus-ring rounded-full px-4 py-1.5 text-xs font-bold transition-colors ${
                role === t.value
                  ? 'bg-brand text-white shadow-lg shadow-brand/20'
                  : 'border border-line bg-surface text-muted hover:border-brand/40 hover:text-white'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="relative ml-auto w-full sm:w-64">
          <label htmlFor="user-search" className="sr-only">Search users</label>
          <Search size={15} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" aria-hidden="true" />
          <input
            id="user-search"
            type="search"
            value={search}
            onChange={(e) => { setSearch(e.target.value); setLoading(true) }}
            placeholder="Search name or email…"
            className="field py-2 pl-10 text-xs"
          />
        </div>
      </div>

      <ErrorBox>{error}</ErrorBox>

      <div className="overflow-x-auto rounded-2xl border border-line bg-surface">
        <table className="w-full min-w-[680px] text-left text-sm">
          <thead className="border-b border-line bg-bg/40 text-[11px] uppercase tracking-wider text-muted">
            <tr>
              <th scope="col" className="px-5 py-3.5 font-bold">Name</th>
              <th scope="col" className="px-5 py-3.5 font-bold">Email</th>
              <th scope="col" className="px-5 py-3.5 font-bold">Role</th>
              <th scope="col" className="px-5 py-3.5 font-bold">Status</th>
              <th scope="col" className="px-5 py-3.5 text-right font-bold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading && (
              <tr>
                <td colSpan={5} className="px-5 py-12 text-center text-muted">
                  <Loader2 size={20} className="mx-auto animate-spin" aria-hidden="true" />
                  <span className="sr-only">Loading users…</span>
                </td>
              </tr>
            )}

            {!loading && users.length === 0 && (
              <tr>
                <td colSpan={5} className="px-5 py-12 text-center">
                  <UsersIcon size={26} className="mx-auto text-muted/60" aria-hidden="true" />
                  <p className="mt-2 text-sm font-semibold">No users found.</p>
                  <p className="mt-0.5 text-xs text-muted">Try a different role or search term.</p>
                </td>
              </tr>
            )}

            {!loading &&
              users.map((u) => (
                <tr key={u.user_id} className="border-b border-line/70 transition-colors last:border-0 hover:bg-surface-2/30">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <span
                        className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand/15 text-[11px] font-extrabold text-brand ring-1 ring-brand/25"
                        aria-hidden="true"
                      >
                        {initialsOf(u)}
                      </span>
                      <span className="font-bold">{u.full_name || '—'}</span>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-muted">{u.email}</td>
                  <td className="px-5 py-4">
                    <span className="rounded-lg bg-surface-2 px-2.5 py-1 text-xs font-semibold text-slate-300">
                      {ROLE_LABELS[u.role] || u.role}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <StatusBadge status={u.account_status} />
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex justify-end gap-2">
                      {u.user_id === me?.user_id ? (
                        <span className="rounded-lg bg-surface-2 px-3 py-1.5 text-xs font-semibold text-muted">This is you</span>
                      ) : u.account_status === 'active' ? (
                        <button
                          type="button"
                          onClick={() => handleAction(u.user_id, 'suspend')}
                          disabled={busyId === u.user_id}
                          className="focus-ring inline-flex items-center gap-1.5 rounded-lg bg-orange-500/15 px-3 py-1.5 text-xs font-bold text-orange-300 transition-colors hover:bg-orange-500/25 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          {busyId === u.user_id ? (
                            <Loader2 size={14} className="animate-spin" aria-hidden="true" />
                          ) : (
                            <PauseCircle size={14} aria-hidden="true" />
                          )}
                          Suspend
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleAction(u.user_id, 'activate')}
                          disabled={busyId === u.user_id}
                          className="focus-ring inline-flex items-center gap-1.5 rounded-lg bg-emerald-500/15 px-3 py-1.5 text-xs font-bold text-emerald-300 transition-colors hover:bg-emerald-500/25 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          {busyId === u.user_id ? (
                            <Loader2 size={14} className="animate-spin" aria-hidden="true" />
                          ) : (
                            <PlayCircle size={14} aria-hidden="true" />
                          )}
                          Activate
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

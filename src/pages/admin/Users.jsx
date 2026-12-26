import { useEffect, useState } from 'react'
import { Loader2, PauseCircle, PlayCircle, UserPlus, X } from 'lucide-react'
import StatusBadge from '../../components/StatusBadge'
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
          <p className="mt-1 text-sm text-muted">
            View registered users and suspend or activate accounts that violate platform policies.
          </p>
        </div>
        <button
          onClick={() => { setShowCreate((s) => !s); setCreateError('') }}
          className="inline-flex items-center gap-2 rounded-lg bg-brand px-5 py-2.5 text-sm font-bold text-white transition hover:bg-brand-dark"
        >
          {showCreate ? <X size={16} /> : <UserPlus size={16} />}
          {showCreate ? 'Cancel' : 'New Admin'}
        </button>
      </div>

      {showCreate && (
        <form onSubmit={handleCreate} className="space-y-4 rounded-xl border border-line bg-surface p-6">
          <h2 className="text-lg font-bold">Create platform administrator</h2>
          <div className="grid gap-4 sm:grid-cols-3">
            <label className="block text-sm font-bold">
              Full name
              <input
                required
                value={form.full_name}
                onChange={(e) => setForm({ ...form, full_name: e.target.value })}
                className="mt-2 w-full rounded-lg border border-line bg-bg px-4 py-2.5 text-sm font-normal outline-none focus:border-brand"
              />
            </label>
            <label className="block text-sm font-bold">
              Email
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="mt-2 w-full rounded-lg border border-line bg-bg px-4 py-2.5 text-sm font-normal outline-none focus:border-brand"
              />
            </label>
            <label className="block text-sm font-bold">
              Password
              <input
                type="password"
                required
                minLength={8}
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="mt-2 w-full rounded-lg border border-line bg-bg px-4 py-2.5 text-sm font-normal outline-none focus:border-brand"
              />
            </label>
          </div>
          {createError && (
            <div role="alert" className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
              {createError}
            </div>
          )}
          <button
            type="submit"
            disabled={creating}
            className="inline-flex items-center gap-2 rounded-lg bg-brand px-5 py-2.5 text-sm font-bold text-white transition hover:bg-brand-dark disabled:opacity-60"
          >
            {creating ? <Loader2 size={15} className="animate-spin" /> : <UserPlus size={15} />}
            Create admin
          </button>
        </form>
      )}

      {/* Role filter + search */}
      <div className="flex flex-wrap items-center gap-2">
        {ROLE_TABS.map((t) => (
          <button
            key={t.value}
            onClick={() => { setRole(t.value); setLoading(true) }}
            className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
              role === t.value ? 'bg-brand text-white' : 'bg-surface-2 text-muted hover:text-white'
            }`}
          >
            {t.label}
          </button>
        ))}
        <input
          value={search}
          onChange={(e) => { setSearch(e.target.value); setLoading(true) }}
          placeholder="Search name or email…"
          className="ml-auto w-full max-w-xs rounded-lg border border-line bg-surface px-4 py-2 text-sm outline-none focus:border-brand"
        />
      </div>

      {error && (
        <div role="alert" className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          {error}
        </div>
      )}

      <div className="overflow-x-auto rounded-xl border border-line bg-surface">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="border-b border-line text-[11px] uppercase tracking-wider text-muted">
            <tr>
              <th className="px-5 py-3">Name</th>
              <th className="px-5 py-3">Email</th>
              <th className="px-5 py-3">Role</th>
              <th className="px-5 py-3">Status</th>
              <th className="px-5 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading && (
              <tr>
                <td colSpan={5} className="px-5 py-10 text-center text-muted">
                  <Loader2 size={18} className="mx-auto animate-spin" />
                </td>
              </tr>
            )}

            {!loading && users.length === 0 && (
              <tr>
                <td colSpan={5} className="px-5 py-10 text-center text-muted">
                  No users found.
                </td>
              </tr>
            )}

            {!loading &&
              users.map((u) => (
                <tr key={u.user_id} className="border-b border-line last:border-0">
                  <td className="px-5 py-4 font-bold">{u.full_name || '—'}</td>
                  <td className="px-5 py-4">{u.email}</td>
                  <td className="px-5 py-4">{ROLE_LABELS[u.role] || u.role}</td>
                  <td className="px-5 py-4">
                    <StatusBadge status={u.account_status} />
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex justify-end gap-2">
                      {u.user_id === me?.user_id ? (
                        <span className="text-xs text-muted">This is you</span>
                      ) : u.account_status === 'active' ? (
                        <button
                          onClick={() => handleAction(u.user_id, 'suspend')}
                          disabled={busyId === u.user_id}
                          className="inline-flex items-center gap-1 rounded-lg bg-orange-500/15 px-3 py-1.5 text-xs font-bold text-orange-400 transition hover:bg-orange-500/25 disabled:opacity-50"
                        >
                          <PauseCircle size={14} /> Suspend
                        </button>
                      ) : (
                        <button
                          onClick={() => handleAction(u.user_id, 'activate')}
                          disabled={busyId === u.user_id}
                          className="inline-flex items-center gap-1 rounded-lg bg-emerald-500/15 px-3 py-1.5 text-xs font-bold text-emerald-400 transition hover:bg-emerald-500/25 disabled:opacity-50"
                        >
                          <PlayCircle size={14} /> Activate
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

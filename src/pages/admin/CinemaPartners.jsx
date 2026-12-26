import { useEffect, useState } from 'react'
import { Check, Loader2, PauseCircle, PlayCircle, X } from 'lucide-react'
import StatusBadge from '../../components/StatusBadge'
import { cinemaAction, getCinemas } from '../../api/adminApi'
import { errorMessage } from '../../api/axios'

const tabs = [
  { value: 'all', label: 'All' },
  { value: 'pending', label: 'Pending' },
  { value: 'approved', label: 'Approved' },
  { value: 'suspended', label: 'Suspended' },
  { value: 'rejected', label: 'Rejected' },
]

function messageOf(err) {
  return err.response || err.request ? errorMessage(err) : err.message
}

export default function CinemaPartners() {
  const [filter, setFilter] = useState('all')
  const [applications, setApplications] = useState([])
  const [loading, setLoading] = useState(true)
  const [busyId, setBusyId] = useState(null)
  const [error, setError] = useState('')
  const [reloadKey, setReloadKey] = useState(0) // change it to reload the list

  useEffect(() => {
    let cancelled = false

    getCinemas()
      .then((data) => {
        if (cancelled) return
        setApplications(data)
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
  }, [reloadKey])

  async function handleAction(id, action) {
    setBusyId(id)
    setError('')
    try {
      await cinemaAction(id, action)
      setReloadKey((k) => k + 1) // refresh the list
    } catch (err) {
      setError(messageOf(err))
    } finally {
      setBusyId(null)
    }
  }

  const visible = filter === 'all' ? applications : applications.filter((a) => a.status === filter)
  const countOf = (value) =>
    value === 'all' ? applications.length : applications.filter((a) => a.status === value).length

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">Cinema Partners & Tenants</h1>
          <p className="mt-1 text-sm text-muted">
            Review registration applications, approve or reject them, and suspend or reactivate approved cinemas.
          </p>
        </div>
      </div>

      {/* Status filter */}
      <div className="flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button
            key={t.value}
            onClick={() => setFilter(t.value)}
            className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
              filter === t.value ? 'bg-brand text-white' : 'bg-surface-2 text-muted hover:text-white'
            }`}
          >
            {t.label} ({countOf(t.value)})
          </button>
        ))}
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
              <th className="px-5 py-3">Cinema</th>
              <th className="px-5 py-3">Address</th>
              <th className="px-5 py-3">Manager</th>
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

            {!loading && visible.length === 0 && (
              <tr>
                <td colSpan={5} className="px-5 py-10 text-center text-muted">
                  No cinemas found.
                </td>
              </tr>
            )}

            {!loading &&
              visible.map((a) => (
                <tr key={a.id} className="border-b border-line last:border-0">
                  <td className="px-5 py-4 font-bold">{a.name}</td>
                  <td className="px-5 py-4">{a.address || '—'}</td>
                  <td className="px-5 py-4">
                    <div>{a.manager}</div>
                    <div className="text-xs text-muted">{a.ownerEmail}</div>
                  </td>
                  <td className="px-5 py-4">
                    <StatusBadge status={a.status} />
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex justify-end gap-2">
                      {a.status === 'pending' && (
                        <>
                          <button
                            onClick={() => handleAction(a.id, 'approve')}
                            disabled={busyId === a.id}
                            className="inline-flex items-center gap-1 rounded-lg bg-emerald-500/15 px-3 py-1.5 text-xs font-bold text-emerald-400 transition hover:bg-emerald-500/25 disabled:opacity-50"
                          >
                            <Check size={14} /> Approve
                          </button>
                          <button
                            onClick={() => handleAction(a.id, 'reject')}
                            disabled={busyId === a.id}
                            className="inline-flex items-center gap-1 rounded-lg bg-red-500/15 px-3 py-1.5 text-xs font-bold text-red-400 transition hover:bg-red-500/25 disabled:opacity-50"
                          >
                            <X size={14} /> Reject
                          </button>
                        </>
                      )}
                      {a.status === 'approved' && (
                        <button
                          onClick={() => handleAction(a.id, 'suspend')}
                          disabled={busyId === a.id}
                          className="inline-flex items-center gap-1 rounded-lg bg-orange-500/15 px-3 py-1.5 text-xs font-bold text-orange-400 transition hover:bg-orange-500/25 disabled:opacity-50"
                        >
                          <PauseCircle size={14} /> Suspend
                        </button>
                      )}
                      {a.status === 'suspended' && (
                        <button
                          onClick={() => handleAction(a.id, 'activate')}
                          disabled={busyId === a.id}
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

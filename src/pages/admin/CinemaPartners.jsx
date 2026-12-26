import { useEffect, useState } from 'react'
import { Building2, Check, Loader2, PauseCircle, PlayCircle, X } from 'lucide-react'
import StatusBadge from '../../components/StatusBadge'
import { ErrorBox } from '../../components/FormParts'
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

const ACTION_STYLES = {
  approve: 'bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25',
  reject: 'bg-red-500/15 text-red-300 hover:bg-red-500/25',
  suspend: 'bg-orange-500/15 text-orange-300 hover:bg-orange-500/25',
  activate: 'bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25',
}

function ActionButton({ action, busy, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={busy}
      className={`focus-ring inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${ACTION_STYLES[action]}`}
    >
      {busy ? <Loader2 size={14} className="animate-spin" aria-hidden="true" /> : children}
    </button>
  )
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
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight">Cinema Partners &amp; Tenants</h1>
        <p className="mt-1 max-w-2xl text-sm text-muted">
          Review registration applications, approve or reject them, and suspend or reactivate approved cinemas.
        </p>
      </div>

      {/* Status filter */}
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by status">
        {tabs.map((t) => (
          <button
            key={t.value}
            type="button"
            onClick={() => setFilter(t.value)}
            aria-pressed={filter === t.value}
            className={`focus-ring rounded-full px-4 py-1.5 text-xs font-bold transition-colors ${
              filter === t.value
                ? 'bg-brand text-white shadow-lg shadow-brand/20'
                : 'border border-line bg-surface text-muted hover:border-brand/40 hover:text-white'
            }`}
          >
            {t.label} <span className="opacity-70">({countOf(t.value)})</span>
          </button>
        ))}
      </div>

      <ErrorBox>{error}</ErrorBox>

      <div className="overflow-x-auto rounded-2xl border border-line bg-surface">
        <table className="w-full min-w-[680px] text-left text-sm">
          <thead className="border-b border-line bg-bg/40 text-[11px] uppercase tracking-wider text-muted">
            <tr>
              <th scope="col" className="px-5 py-3.5 font-bold">Cinema</th>
              <th scope="col" className="px-5 py-3.5 font-bold">Address</th>
              <th scope="col" className="px-5 py-3.5 font-bold">Manager</th>
              <th scope="col" className="px-5 py-3.5 font-bold">Status</th>
              <th scope="col" className="px-5 py-3.5 text-right font-bold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading && (
              <tr>
                <td colSpan={5} className="px-5 py-12 text-center text-muted">
                  <Loader2 size={20} className="mx-auto animate-spin" aria-hidden="true" />
                  <span className="sr-only">Loading cinemas…</span>
                </td>
              </tr>
            )}

            {!loading && visible.length === 0 && (
              <tr>
                <td colSpan={5} className="px-5 py-12 text-center">
                  <Building2 size={26} className="mx-auto text-muted/60" aria-hidden="true" />
                  <p className="mt-2 text-sm font-semibold">No cinemas found.</p>
                  <p className="mt-0.5 text-xs text-muted">
                    {filter === 'all' ? 'Cinema applications will appear here.' : `No ${filter} cinemas right now.`}
                  </p>
                </td>
              </tr>
            )}

            {!loading &&
              visible.map((a) => (
                <tr key={a.id} className="border-b border-line/70 transition-colors last:border-0 hover:bg-surface-2/30">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <span
                        className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand/15 text-brand"
                        aria-hidden="true"
                      >
                        <Building2 size={16} />
                      </span>
                      <span className="font-bold">{a.name}</span>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-muted">{a.address || '—'}</td>
                  <td className="px-5 py-4">
                    <div className="font-semibold">{a.manager}</div>
                    <div className="text-xs text-muted">{a.ownerEmail}</div>
                  </td>
                  <td className="px-5 py-4">
                    <StatusBadge status={a.status} />
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex justify-end gap-2">
                      {a.status === 'pending' && (
                        <>
                          <ActionButton action="approve" busy={busyId === a.id} onClick={() => handleAction(a.id, 'approve')}>
                            <Check size={14} aria-hidden="true" /> Approve
                          </ActionButton>
                          <ActionButton action="reject" busy={busyId === a.id} onClick={() => handleAction(a.id, 'reject')}>
                            <X size={14} aria-hidden="true" /> Reject
                          </ActionButton>
                        </>
                      )}
                      {a.status === 'approved' && (
                        <ActionButton action="suspend" busy={busyId === a.id} onClick={() => handleAction(a.id, 'suspend')}>
                          <PauseCircle size={14} aria-hidden="true" /> Suspend
                        </ActionButton>
                      )}
                      {a.status === 'suspended' && (
                        <ActionButton action="activate" busy={busyId === a.id} onClick={() => handleAction(a.id, 'activate')}>
                          <PlayCircle size={14} aria-hidden="true" /> Activate
                        </ActionButton>
                      )}
                      {a.status === 'rejected' && <span className="text-xs text-muted">Awaiting re-submission</span>}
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

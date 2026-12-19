import { Fragment, useEffect, useState } from 'react'
import { Loader2 } from 'lucide-react'
import { cinemaAction, getCinemas } from '../../api/adminApi'
import { errorMessage } from '../../api/axios'
import StatusBadge from '../../components/StatusBadge'

const tabs = ['all', 'pending', 'active', 'suspended', 'rejected']

// Which buttons each status gets (BR-08, BR-10, BR-12)
const actionsFor = {
  pending: [
    { action: 'approve', label: 'Approve', style: 'bg-emerald-600 hover:bg-emerald-700' },
    { action: 'reject', label: 'Reject', style: 'bg-red-600 hover:bg-red-700', confirm: true },
  ],
  rejected: [{ action: 'approve', label: 'Approve', style: 'bg-emerald-600 hover:bg-emerald-700' }],
  active: [{ action: 'suspend', label: 'Suspend', style: 'bg-orange-600 hover:bg-orange-700', confirm: true }],
  suspended: [{ action: 'reactivate', label: 'Reactivate', style: 'bg-emerald-600 hover:bg-emerald-700' }],
}

export default function CinemaPartners() {
  const [cinemas, setCinemas] = useState([])
  const [tab, setTab] = useState('all')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [busyId, setBusyId] = useState(null) // row whose action is running
  const [openId, setOpenId] = useState(null) // row whose details are expanded

  useEffect(() => {
    getCinemas()
      .then(setCinemas)
      .catch((err) => setError(errorMessage(err, 'Could not load cinemas.')))
      .finally(() => setLoading(false))
  }, [])

  async function handleAction(cinema, { action, label, confirm }) {
    if (confirm && !window.confirm(`${label} "${cinema.name}"?`)) return
    setBusyId(cinema.id)
    try {
      const updated = await cinemaAction(cinema.id, action)
      setCinemas((list) => list.map((c) => (c.id === updated.id ? updated : c)))
      setError('')
    } catch (err) {
      setError(errorMessage(err))
    } finally {
      setBusyId(null)
    }
  }

  const count = (t) => (t === 'all' ? cinemas.length : cinemas.filter((c) => c.status === t).length)
  const visible = tab === 'all' ? cinemas : cinemas.filter((c) => c.status === tab)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight">Cinema Partners & Tenants</h1>
        <p className="mt-1 text-sm text-muted">
          Review registration applications, approve or reject them, and suspend cinemas that break platform
          policies.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`rounded-full px-4 py-1.5 text-xs font-bold capitalize transition ${
              tab === t ? 'bg-brand text-white' : 'bg-surface-2 text-slate-300 hover:text-white'
            }`}
          >
            {t} ({count(t)})
          </button>
        ))}
      </div>

      {error && (
        <div role="alert" className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          {error}
        </div>
      )}

      <div className="overflow-x-auto rounded-xl border border-line bg-surface">
        {loading ? (
          <p className="p-8 text-center text-sm text-muted">Loading cinemas...</p>
        ) : visible.length === 0 ? (
          <p className="p-8 text-center text-sm text-muted">No cinemas in this list.</p>
        ) : (
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="text-[11px] uppercase tracking-wider text-muted">
              <tr className="border-b border-line">
                <th className="px-5 py-3">Cinema</th>
                <th className="px-5 py-3">City</th>
                <th className="px-5 py-3">Owner</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((c) => (
                <Fragment key={c.id}>
                  <tr className="border-b border-line/60">
                    <td className="px-5 py-4">
                      <button
                        onClick={() => setOpenId(openId === c.id ? null : c.id)}
                        className="font-semibold hover:text-brand"
                      >
                        {c.name}
                      </button>
                    </td>
                    <td className="px-5 py-4 text-muted">{c.city}</td>
                    <td className="px-5 py-4 text-muted">{c.owner_username}</td>
                    <td className="px-5 py-4">
                      <StatusBadge status={c.status} />
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-2">
                        {busyId === c.id ? (
                          <Loader2 size={18} className="animate-spin text-muted" />
                        ) : (
                          (actionsFor[c.status] || []).map((a) => (
                            <button
                              key={a.action}
                              onClick={() => handleAction(c, a)}
                              className={`rounded-md px-3 py-1.5 text-xs font-bold text-white ${a.style}`}
                            >
                              {a.label}
                            </button>
                          ))
                        )}
                      </div>
                    </td>
                  </tr>
                  {openId === c.id && (
                    <tr className="border-b border-line/60 bg-bg/60">
                      <td colSpan={5} className="px-5 py-4 text-sm text-muted">
                        <div className="grid gap-2 sm:grid-cols-2">
                          <div>Address: <span className="text-slate-200">{c.address}</span></div>
                          <div>Cinema phone: <span className="text-slate-200">{c.phone}</span></div>
                          <div>Cinema email: <span className="text-slate-200">{c.email}</span></div>
                          <div>Owner email: <span className="text-slate-200">{c.owner_email}</span></div>
                        </div>
                      </td>
                    </tr>
                  )}
                </Fragment>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
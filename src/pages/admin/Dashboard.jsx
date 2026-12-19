import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Banknote, CheckCircle2, Clapperboard, Store, Ticket } from 'lucide-react'
import { getCinemas, getDashboard } from '../../api/adminApi'
import { errorMessage } from '../../api/axios'
import StatCard from '../../components/StatCard'
import StatusBadge from '../../components/StatusBadge'

// Project rules shown on the prototype's dashboard
const rules = [
  'Alphanumeric 8-character verification code only (no QR/barcode dependency)',
  'Standard ticketing with zero paid subscription/membership tiers',
  'Integrated eSewa payment gateway with automated payout settlements',
]

export default function Dashboard() {
  const [stats, setStats] = useState(null)
  const [cinemas, setCinemas] = useState([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([getDashboard(), getCinemas()])
      .then(([s, c]) => {
        setStats(s)
        setCinemas(c)
      })
      .catch((err) => setError(errorMessage(err, 'Could not load the dashboard.')))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <p className="text-muted">Loading dashboard...</p>
  if (error)
    return (
      <div role="alert" className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-red-300">
        {error}
      </div>
    )

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">Admin Dashboard</h1>
          <p className="mt-1 text-sm text-muted">
            Overview of partner cinemas, ticket transactions and active catalog movies.
          </p>
        </div>
        <Link
          to="/admin/cinemas"
          className="rounded-lg bg-brand px-5 py-2.5 text-sm font-bold text-white transition hover:bg-brand-dark"
        >
          Review Cinema Applications
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total Revenue"
          value={stats.total_revenue}
          note="Available once bookings are built"
          icon={Banknote}
        />
        <StatCard
          label="Total Ticket Sales"
          value={stats.total_tickets}
          note="Available once bookings are built"
          icon={Ticket}
        />
        <StatCard
          label="Partner Cinemas"
          value={stats.active_cinemas}
          note={`${stats.pending_cinemas} pending · ${stats.suspended_cinemas} suspended`}
          icon={Store}
        />
        <StatCard
          label="Active Movies"
          value={stats.active_movies}
          note="Available once movies are built"
          icon={Clapperboard}
        />
      </div>

      <section className="rounded-xl border border-line bg-surface p-6">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="flex items-center gap-2 text-lg font-bold">
              <Store size={18} className="text-brand" /> Partner Cinemas
            </h2>
            <p className="text-sm text-muted">Registered cinemas and their status</p>
          </div>
          <span className="text-xs font-bold uppercase text-muted">{stats.total_cinemas} registered</span>
        </div>

        {cinemas.length === 0 ? (
          <p className="py-8 text-center text-sm text-muted">No cinemas have registered yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px] text-left text-sm">
              <thead className="text-[11px] uppercase tracking-wider text-muted">
                <tr className="border-b border-line">
                  <th className="py-3 pr-4">Cinema</th>
                  <th className="py-3 pr-4">City</th>
                  <th className="py-3 pr-4">Status</th>
                  <th className="py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody>
                {cinemas.slice(0, 6).map((c) => (
                  <tr key={c.id} className="border-b border-line/60 last:border-0">
                    <td className="py-3 pr-4 font-semibold">{c.name}</td>
                    <td className="py-3 pr-4 text-muted">{c.city}</td>
                    <td className="py-3 pr-4">
                      <StatusBadge status={c.status} />
                    </td>
                    <td className="py-3 text-right">
                      <Link to="/admin/cinemas" className="text-xs font-bold text-brand hover:underline">
                        {c.status === 'pending' ? 'Review' : 'View Details'}
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="rounded-xl border border-line bg-surface p-6">
        <h2 className="mb-4 text-lg font-bold">Project Architecture Rules</h2>
        <ul className="space-y-2">
          {rules.map((r) => (
            <li key={r} className="flex items-start gap-3 rounded-lg bg-bg px-4 py-3 text-sm">
              <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-emerald-400" />
              {r}
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
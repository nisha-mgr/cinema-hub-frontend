import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Banknote, CheckCircle2, Clapperboard, Clock, Store, Ticket, Users } from 'lucide-react'
import StatCard from '../../components/StatCard'
import { getDashboard } from '../../api/adminApi'
import { errorMessage } from '../../api/axios'

// Platform Administrator modules from the project BR, and whether they are built yet.
const modules = [
  { label: 'Cinema Management', text: 'Review registrations, approve or reject cinemas', to: '/admin/cinemas', ready: true },
  { label: 'User Management', text: 'Manage customer, cinema owner and admin accounts', to: '/admin/users', ready: false },
  { label: 'Bookings & Payments', text: 'Monitor bookings and payment statuses', to: '/admin/bookings', ready: false },
  { label: 'Review Moderation', text: 'Hide or remove inappropriate or fake reviews', to: '/admin/reviews', ready: false },
  { label: 'Reports & Analytics', text: 'Platform-wide sales, trends and cinema performance', to: '/admin/reports', ready: false },
  { label: 'Platform Settings', text: 'Platform-wide settings and system notifications', to: '/admin/settings', ready: false },
]

export default function Dashboard() {
  const [stats, setStats] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    let cancelled = false

    getDashboard()
      .then((data) => {
        if (!cancelled) setStats(data)
      })
      .catch((err) => {
        if (!cancelled) setError(err.response || err.request ? errorMessage(err) : err.message)
      })

    return () => {
      cancelled = true
    }
  }, [])

  // Empty until loaded (StatCard shows "-" for null/undefined)
  const s = stats || {}

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">Admin Dashboard</h1>
          <p className="mt-1 text-sm text-muted">
            Overview of registered cinemas, customers and ticket transactions.
          </p>
        </div>
        <Link
          to="/admin/cinemas"
          className="rounded-lg bg-brand px-5 py-2.5 text-sm font-bold text-white transition hover:bg-brand-dark"
        >
          Review Cinema Applications
        </Link>
      </div>

      {error && (
        <div role="alert" className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          {error}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Partner Cinemas" value={s.partner_cinemas} note="Approved applications" icon={Store} />
        <StatCard label="Pending Applications" value={s.pending_applications} note="Waiting for your review" icon={Clock} />
        <StatCard label="Registered Customers" value={s.customers} note="Customer accounts" icon={Users} />
        <StatCard label="Total Applications" value={s.total_applications} note="All time" icon={CheckCircle2} />
        <StatCard label="Total Revenue" value={s.total_revenue} note="Available once bookings are built" icon={Banknote} />
        <StatCard label="Total Ticket Sales" value={s.total_ticket_sales} note="Available once bookings are built" icon={Ticket} />
        <StatCard label="Active Movies" value={s.active_movies} note="Available once movies are built" icon={Clapperboard} />
      </div>

      <section className="rounded-xl border border-line bg-surface p-6">
        <h2 className="mb-4 text-lg font-bold">Administrator Modules</h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {modules.map((m) => (
            <li key={m.to}>
              <Link
                to={m.to}
                className="flex h-full items-start justify-between gap-3 rounded-lg bg-bg px-4 py-3 text-sm transition hover:ring-1 hover:ring-brand"
              >
                <span>
                  <span className="block font-bold">{m.label}</span>
                  <span className="mt-0.5 block text-xs text-muted">{m.text}</span>
                </span>
                <span
                  className={`shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                    m.ready ? 'bg-emerald-500/15 text-emerald-400' : 'bg-slate-500/15 text-slate-300'
                  }`}
                >
                  {m.ready ? 'Available' : 'Soon'}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
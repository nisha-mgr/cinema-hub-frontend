import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Banknote,
  BarChart3,
  CheckCircle2,
  Clapperboard,
  Clock,
  Settings,
  Star,
  Store,
  Ticket,
  Users,
} from 'lucide-react'
import StatCard from '../../components/StatCard'
import { ErrorBox } from '../../components/FormParts'
import { getDashboard } from '../../api/adminApi'
import { errorMessage } from '../../api/axios'

// Platform Administrator modules from the project BR, and whether they are built yet.
const modules = [
  { label: 'Cinema Management', text: 'Review registrations, approve or reject cinemas', to: '/admin/cinemas', ready: true, icon: Store },
  { label: 'User Management', text: 'Manage customer, cinema owner and admin accounts', to: '/admin/users', ready: true, icon: Users },
  { label: 'Bookings & Payments', text: 'Monitor bookings and payment statuses', to: '/admin/bookings', ready: false, icon: Ticket },
  { label: 'Review Moderation', text: 'Hide or remove inappropriate or fake reviews', to: '/admin/reviews', ready: false, icon: Star },
  { label: 'Reports & Analytics', text: 'Platform-wide sales, trends and cinema performance', to: '/admin/reports', ready: false, icon: BarChart3 },
  { label: 'Platform Settings', text: 'Platform-wide settings and system notifications', to: '/admin/settings', ready: false, icon: Settings },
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

  // Empty until loaded (StatCard shows "—" for null/undefined)
  const s = stats || {}

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">Platform Overview</h1>
          <p className="mt-1 text-sm text-muted">
            Overview of registered cinemas, customers and ticket transactions.
          </p>
        </div>
        <Link
          to="/admin/cinemas"
          className="focus-ring inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-brand/25 transition-colors hover:bg-brand-dark"
        >
          Review Cinema Applications <ArrowRight size={15} aria-hidden="true" />
        </Link>
      </div>

      <ErrorBox>{error}</ErrorBox>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Partner Cinemas" value={s.partner_cinemas} note="Approved applications" icon={Store} accent="brand" />
        <StatCard label="Pending Applications" value={s.pending_applications} note="Waiting for your review" icon={Clock} accent="amber" />
        <StatCard label="Registered Customers" value={s.customers} note="Customer accounts" icon={Users} accent="sky" />
        <StatCard label="Total Applications" value={s.total_applications} note="All time" icon={CheckCircle2} accent="emerald" />
        <StatCard label="Total Revenue" value={s.total_revenue} note="Available once bookings are built" icon={Banknote} accent="emerald" />
        <StatCard label="Total Ticket Sales" value={s.total_ticket_sales} note="Available once bookings are built" icon={Ticket} accent="brand" />
        <StatCard label="Active Movies" value={s.active_movies} note="Available once movies are built" icon={Clapperboard} accent="sky" />
      </div>

      <section className="card p-6">
        <h2 className="mb-4 text-lg font-bold">Administrator Modules</h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {modules.map((m) => {
            const Icon = m.icon
            return (
              <li key={m.to}>
                <Link
                  to={m.to}
                  className="focus-ring group flex h-full items-start gap-3.5 rounded-xl border border-line/70 bg-bg px-4 py-3.5 text-sm transition-colors hover:border-brand/50 hover:bg-surface-2/50"
                >
                  <span
                    className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${
                      m.ready ? 'bg-brand/15 text-brand' : 'bg-slate-500/15 text-slate-400'
                    }`}
                    aria-hidden="true"
                  >
                    <Icon size={18} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center justify-between gap-2">
                      <span className="font-bold">{m.label}</span>
                      <span
                        className={`shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                          m.ready ? 'bg-emerald-500/15 text-emerald-300' : 'bg-slate-500/15 text-slate-300'
                        }`}
                      >
                        {m.ready ? 'Available' : 'Soon'}
                      </span>
                    </span>
                    <span className="mt-1 block text-xs leading-relaxed text-muted">{m.text}</span>
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
      </section>
    </div>
  )
}

import { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { Loader2, Clock, XCircle, AlertTriangle, Store, MapPin, Phone, Mail } from 'lucide-react'
import { applyCinema, getOwnerInfo } from '../../api/portalApi'
import { messageOf } from '../../api/accountApi'
import { useAuth } from '../../context/AuthContext'
import PageShell from '../../components/PageShell'
import { ErrorBox, SubmitButton, TextField } from '../../components/FormParts'

const STATUS_CONFIG = {
  pending: {
    icon: Clock,
    color: 'text-amber-400',
    bg: 'bg-amber-500/15 border-amber-500/30',
    badge: 'bg-amber-500/15 text-amber-400',
    title: 'Application Under Review',
    message: 'Your cinema application has been submitted and is waiting for platform administrator approval. We will review it shortly.',
  },
  rejected: {
    icon: XCircle,
    color: 'text-red-400',
    bg: 'bg-red-500/15 border-red-500/30',
    badge: 'bg-red-500/15 text-red-400',
    title: 'Application Rejected',
    message: 'Unfortunately your application has been rejected. You can update the details below and submit it again.',
  },
  suspended: {
    icon: AlertTriangle,
    color: 'text-orange-400',
    bg: 'bg-orange-500/15 border-orange-500/30',
    badge: 'bg-orange-500/15 text-orange-400',
    title: 'Account Suspended',
    message: 'Your cinema account has been suspended. Please contact platform support.',
  },
}

// Form used to submit a first application or re-submit a rejected one.
function CinemaApplicationForm({ initial, onSubmitted }) {
  const [form, setForm] = useState({
    cinema_name: initial?.name || '',
    description: initial?.description || '',
    address: initial?.address || '',
    phone: initial?.phone || '',
    email: initial?.email || '',
  })
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value })

  async function handleSubmit(e) {
    e.preventDefault()
    setBusy(true)
    setError('')
    try {
      await applyCinema({
        cinema_name: form.cinema_name.trim(),
        description: form.description.trim(),
        address: form.address.trim(),
        phone: form.phone.trim(),
        email: form.email.trim(),
      })
      await onSubmitted()
    } catch (err) {
      setError(messageOf(err))
    } finally {
      setBusy(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 text-left">
      <TextField label="Cinema name" value={form.cinema_name} onChange={set('cinema_name')} required />
      <TextField label="Description" value={form.description} onChange={set('description')} placeholder="A short description of your cinema (optional)" />
      <TextField label="Address" value={form.address} onChange={set('address')} required />
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField label="Cinema phone" type="tel" value={form.phone} onChange={set('phone')} required />
        <TextField label="Cinema email" type="email" value={form.email} onChange={set('email')} required />
      </div>
      <ErrorBox>{error}</ErrorBox>
      <SubmitButton busy={busy}>{initial ? 'Re-submit application' : 'Submit application'}</SubmitButton>
    </form>
  )
}

export default function OwnerPortal() {
  const { user } = useAuth()
  const [info, setInfo] = useState(undefined)

  function reload() {
    return getOwnerInfo()
      .then(setInfo)
      .catch(() => setInfo(null))
  }

  useEffect(() => {
    reload()
  }, [])

  if (!user || user.role !== 'cinema_owner') return <Navigate to="/login" replace />
  if (info === undefined) return (
    <PageShell subtitle="Cinema Manager">
      <div className="grid place-items-center py-24">
        <Loader2 size={32} className="animate-spin text-muted" />
      </div>
    </PageShell>
  )

  // ── No cinema application yet: show the application form ─────────────────
  if (info === null) {
    return (
      <PageShell subtitle="Cinema Manager">
        <div className="mx-auto max-w-lg space-y-6">
          <div className="text-center">
            <h1 className="text-2xl font-extrabold tracking-tight">Register your cinema</h1>
            <p className="mt-2 text-sm text-muted">
              Submit your cinema details. The platform administrator will review your application.
            </p>
          </div>
          <div className="rounded-xl border border-line bg-surface p-6">
            <CinemaApplicationForm onSubmitted={reload} />
          </div>
        </div>
      </PageShell>
    )
  }

  // ── Approved: show dashboard ──────────────────────────────────────────────
  if (info.status === 'approved') {
    return (
      <PageShell subtitle="Cinema Manager">
        <div className="space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-bold uppercase tracking-widest text-emerald-400 mb-2">
                ● Active
              </div>
              <h1 className="text-3xl font-extrabold tracking-tight">{info.name}</h1>
              <p className="mt-1 text-sm text-muted">Cinema Manager Dashboard</p>
            </div>
          </div>

          {/* Cinema info card */}
          <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
            <div className="flex items-center gap-2 mb-6">
              <Store size={18} className="text-brand" />
              <h2 className="text-lg font-bold">Cinema Information</h2>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                { icon: Store,   label: 'Cinema Name', value: info.name },
                { icon: MapPin,  label: 'Address',     value: info.address || '—' },
                { icon: Phone,   label: 'Phone',       value: info.phone || '—' },
                { icon: Mail,    label: 'Email',       value: info.email  || '—' },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-center gap-3 rounded-lg bg-bg px-4 py-3 text-sm">
                  <Icon size={15} className="shrink-0 text-muted" />
                  <span className="w-24 shrink-0 text-xs font-bold uppercase tracking-wider text-muted">{label}</span>
                  <span className="font-semibold">{value}</span>
                </div>
              ))}
            </div>
            {info.description && (
              <p className="mt-4 text-sm text-muted">{info.description}</p>
            )}
          </div>

          {/* Coming soon */}
          <div className="rounded-xl border border-dashed border-line bg-surface p-12 text-center">
            <div className="text-4xl mb-3">🎟️</div>
            <p className="font-semibold text-lg">Showtime & Booking Management Coming Soon</p>
            <p className="mt-1 text-sm text-muted">Manage movie schedules, seats, and bookings — available in the next sprint.</p>
          </div>
        </div>
      </PageShell>
    )
  }

  // ── Pending / Rejected / Suspended ───────────────────────────────────────
  const cfg = STATUS_CONFIG[info.status] || STATUS_CONFIG.pending
  const StatusIcon = cfg.icon

  return (
    <PageShell subtitle="Cinema Manager">
      <div className="grid place-items-center py-10 px-4">
        <div className="w-full max-w-lg text-center space-y-6">

          <div className={`mx-auto grid h-20 w-20 place-items-center rounded-2xl border ${cfg.bg}`}>
            <StatusIcon size={36} className={cfg.color} />
          </div>

          <div className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-widest ${cfg.badge}`}>
            {info.status}
          </div>

          <h1 className="text-2xl font-extrabold tracking-tight">{cfg.title}</h1>

          {/* Cinema details card */}
          <div className="rounded-xl border border-line bg-surface px-6 py-5 text-left space-y-3 text-sm">
            {[
              { label: 'Cinema', value: info.name },
              { label: 'Status', value: info.status, highlight: true },
            ].map(({ label, value, highlight }) => (
              <div key={label} className="flex items-center justify-between gap-4">
                <span className="text-muted shrink-0">{label}</span>
                <span className={`font-semibold text-right ${highlight ? `capitalize ${cfg.color}` : ''}`}>
                  {value}
                </span>
              </div>
            ))}
          </div>

          <p className="text-sm text-muted leading-relaxed">{cfg.message}</p>

          {info.status === 'rejected' && (
            <div className="rounded-xl border border-line bg-surface p-6">
              <CinemaApplicationForm initial={info} onSubmitted={reload} />
            </div>
          )}
        </div>
      </div>
    </PageShell>
  )
}

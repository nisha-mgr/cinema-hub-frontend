import { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import {
  AlertTriangle,
  Building2,
  Check,
  Clock,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Store,
  XCircle,
} from 'lucide-react'
import { applyCinema, getOwnerInfo } from '../../api/portalApi'
import { messageOf } from '../../api/accountApi'
import { useAuth } from '../../context/AuthContext'
import PageShell from '../../components/PageShell'
import { ErrorBox, SubmitButton, TextField } from '../../components/FormParts'

const STATUS_CONFIG = {
  pending: {
    icon: Clock,
    color: 'text-amber-400',
    bg: 'bg-amber-500/15 ring-amber-500/30',
    badge: 'bg-amber-500/15 text-amber-300 ring-amber-500/25',
    title: 'Application Under Review',
    message: 'Your cinema application has been submitted and is waiting for platform administrator approval. We will review it shortly.',
  },
  rejected: {
    icon: XCircle,
    color: 'text-red-400',
    bg: 'bg-red-500/15 ring-red-500/30',
    badge: 'bg-red-500/15 text-red-300 ring-red-500/25',
    title: 'Application Rejected',
    message: 'Unfortunately your application has been rejected. You can update the details below and submit it again.',
  },
  suspended: {
    icon: AlertTriangle,
    color: 'text-orange-400',
    bg: 'bg-orange-500/15 ring-orange-500/30',
    badge: 'bg-orange-500/15 text-orange-300 ring-orange-500/25',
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
      <TextField
        label="Cinema name"
        name="cinema_name"
        icon={Building2}
        value={form.cinema_name}
        onChange={set('cinema_name')}
        required
        placeholder="e.g. Himalaya Cineplex"
      />
      <TextField
        label="Description"
        name="description"
        value={form.description}
        onChange={set('description')}
        placeholder="A short description of your cinema (optional)"
      />
      <TextField
        label="Address"
        name="address"
        icon={MapPin}
        value={form.address}
        onChange={set('address')}
        required
        placeholder="e.g. Lakeside, Pokhara"
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField
          label="Cinema phone"
          name="phone"
          type="tel"
          icon={Phone}
          value={form.phone}
          onChange={set('phone')}
          required
          placeholder="e.g. 061-123456"
        />
        <TextField
          label="Cinema email"
          name="email"
          type="email"
          icon={Mail}
          value={form.email}
          onChange={set('email')}
          required
          spellCheck={false}
          placeholder="cinema@example.com"
        />
      </div>
      <ErrorBox>{error}</ErrorBox>
      <SubmitButton busy={busy}>{initial ? 'Re-submit application' : 'Submit application'}</SubmitButton>
    </form>
  )
}

function StatusSteps({ status }) {
  const steps = [
    { label: 'Application submitted', state: 'done' },
    {
      label: 'Platform review',
      state: status === 'pending' ? 'current' : 'done',
    },
    {
      label: status === 'rejected' ? 'Rejected' : status === 'suspended' ? 'Suspended' : 'Approved',
      state: status === 'pending' ? 'upcoming' : status === 'rejected' || status === 'suspended' ? 'failed' : 'done',
    },
  ]

  return (
    <ol className="grid gap-2 sm:grid-cols-3">
      {steps.map((step, index) => (
        <li
          key={step.label}
          className={`flex items-center gap-2.5 rounded-xl border px-3 py-2.5 text-xs font-semibold ${
            step.state === 'done'
              ? 'border-emerald-500/25 bg-emerald-500/10 text-emerald-300'
              : step.state === 'current'
                ? 'border-amber-500/25 bg-amber-500/10 text-amber-300'
                : step.state === 'failed'
                  ? 'border-red-500/25 bg-red-500/10 text-red-300'
                  : 'border-line bg-bg text-muted'
          }`}
        >
          <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-current/15 text-[10px] font-extrabold">
            {step.state === 'done' ? <Check size={12} aria-hidden="true" /> : index + 1}
          </span>
          {step.label}
        </li>
      ))}
    </ol>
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
        <Loader2 size={32} className="animate-spin text-muted" aria-hidden="true" />
        <span className="sr-only">Loading your cinema…</span>
      </div>
    </PageShell>
  )

  // ── No cinema application yet: show the application form ─────────────────
  if (info === null) {
    return (
      <PageShell subtitle="Cinema Manager">
        <div className="mx-auto max-w-xl space-y-6">
          <div className="text-center">
            <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-brand/15 text-brand ring-1 ring-brand/30">
              <Store size={26} aria-hidden="true" />
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight">Register your cinema</h1>
            <p className="mt-2 text-sm text-muted">
              Submit your cinema details. The platform administrator will review your application.
            </p>
          </div>
          <div className="card p-6 sm:p-8">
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
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-bold uppercase tracking-widest text-emerald-300 ring-1 ring-inset ring-emerald-500/25">
                <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" /> Active
              </div>
              <h1 className="text-3xl font-extrabold tracking-tight">{info.name}</h1>
              <p className="mt-1 text-sm text-muted">Cinema Manager Dashboard</p>
            </div>
          </div>

          {/* Cinema info card */}
          <div className="card p-6 sm:p-8">
            <div className="mb-6 flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand/15 text-brand" aria-hidden="true">
                <Store size={18} />
              </span>
              <h2 className="text-lg font-bold">Cinema Information</h2>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                { icon: Store,  label: 'Cinema Name', value: info.name },
                { icon: MapPin, label: 'Address',     value: info.address || '—' },
                { icon: Phone,  label: 'Phone',       value: info.phone || '—' },
                { icon: Mail,   label: 'Email',       value: info.email  || '—' },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-center gap-3 rounded-xl border border-line/70 bg-bg px-4 py-3 text-sm">
                  <Icon size={15} className="shrink-0 text-muted" aria-hidden="true" />
                  <span className="w-24 shrink-0 text-[11px] font-bold uppercase tracking-wider text-muted">{label}</span>
                  <span className="min-w-0 break-words font-semibold">{value}</span>
                </div>
              ))}
            </div>
            {info.description && (
              <p className="mt-5 rounded-xl border border-line/70 bg-bg px-4 py-3 text-sm leading-relaxed text-muted">
                {info.description}
              </p>
            )}
          </div>

          {/* Coming soon */}
          <div className="card p-8 text-center sm:p-10">
            <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-brand/15 text-brand ring-1 ring-brand/30" aria-hidden="true">
              <Building2 size={26} />
            </div>
            <h2 className="mt-4 text-lg font-bold">Cinema management is coming soon</h2>
            <p className="mx-auto mt-1.5 max-w-md text-sm text-muted">
              Branches, screens, movies, showtimes, staff and bookings will appear here in the next phases.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-2">
              {['Branches', 'Screens & seats', 'Movies', 'Showtimes', 'Staff', 'Bookings'].map((item) => (
                <span key={item} className="rounded-full border border-line bg-bg px-3 py-1 text-xs font-semibold text-muted">
                  {item}
                </span>
              ))}
            </div>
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
      <div className="mx-auto max-w-2xl space-y-6 py-4">
        <div className="card p-6 text-center sm:p-8">
          <div className={`mx-auto grid h-16 w-16 place-items-center rounded-2xl ring-1 ${cfg.bg}`}>
            <StatusIcon size={30} className={cfg.color} aria-hidden="true" />
          </div>

          <div className={`mt-4 inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-widest ring-1 ring-inset ${cfg.badge}`}>
            {info.status}
          </div>

          <h1 className="mt-3 text-2xl font-extrabold tracking-tight">{cfg.title}</h1>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted">{cfg.message}</p>

          <div className="mt-6 rounded-xl border border-line/70 bg-bg px-5 py-4 text-left text-sm">
            <div className="flex items-center justify-between gap-4">
              <span className="text-muted">Cinema</span>
              <span className="font-semibold">{info.name}</span>
            </div>
            <div className="mt-3 flex items-center justify-between gap-4">
              <span className="text-muted">Status</span>
              <span className={`font-semibold capitalize ${cfg.color}`}>{info.status}</span>
            </div>
          </div>

          {info.status === 'pending' && (
            <div className="mt-6">
              <StatusSteps status={info.status} />
            </div>
          )}
        </div>

        {info.status === 'rejected' && (
          <div className="card p-6 sm:p-8">
            <h2 className="mb-1 text-lg font-bold">Update & re-submit</h2>
            <p className="mb-5 text-sm text-muted">
              Fix the details below and send your application for review again.
            </p>
            <CinemaApplicationForm initial={info} onSubmitted={reload} />
          </div>
        )}
      </div>
    </PageShell>
  )
}

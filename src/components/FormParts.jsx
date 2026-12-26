import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  AlertCircle,
  Armchair,
  ArrowRight,
  Eye,
  EyeOff,
  Gift,
  Loader2,
  Lock,
  Ticket,
} from 'lucide-react'
import Logo from './Logo'

const PANEL_POINTS = [
  { icon: Ticket, text: 'Browse movies and showtimes across multiple cinemas' },
  { icon: Armchair, text: 'Pick your exact seats with live availability' },
  { icon: Gift, text: 'Earn loyalty points on every ticket you book' },
]

// Split-screen auth layout: brand panel on the left (desktop), form card on the right.
export function AuthShell({ title, subtitle, badge, icon: BadgeIcon, wide, children, footer }) {
  return (
    <div className="relative min-h-screen lg:grid lg:grid-cols-[1.05fr_1fr]">
      {/* Brand panel */}
      <aside className="bg-grid relative hidden overflow-hidden border-r border-line bg-surface/50 lg:flex lg:flex-col lg:justify-between lg:p-12">
        <div
          className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-brand/25 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-32 -right-16 h-96 w-96 rounded-full bg-brand/10 blur-3xl"
          aria-hidden="true"
        />

        <Link to="/" className="focus-ring relative w-fit rounded-xl" aria-label="CinemaHUB home">
          <Logo />
        </Link>

        <div className="relative max-w-md">
          <div className="inline-flex items-center gap-2 rounded-full border border-line bg-bg/60 px-4 py-1.5 text-[11px] font-bold uppercase tracking-widest text-muted">
            <Ticket size={13} className="text-brand" aria-hidden="true" /> Nepal&apos;s multi-cinema booking platform
          </div>
          <h2 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight">
            All your cinemas.
            <br />
            <span className="text-brand">One ticket window.</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted">
            One account for movies, cinemas, seats, snacks and rewards.
          </p>

          <ul className="mt-8 space-y-3.5">
            {PANEL_POINTS.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3 text-sm text-slate-300">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-brand/15 text-brand">
                  <Icon size={15} aria-hidden="true" />
                </span>
                {text}
              </li>
            ))}
          </ul>
        </div>

        <p className="relative text-xs text-muted">© 2026 CinemaHUB. All rights reserved.</p>
      </aside>

      {/* Form side */}
      <main className="relative flex min-h-screen flex-col items-center justify-center px-4 py-10 sm:px-8">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-[radial-gradient(ellipse_at_top,rgba(229,9,20,0.14),transparent_65%)] lg:hidden"
          aria-hidden="true"
        />

        <Link to="/" className="focus-ring relative mb-8 rounded-xl lg:hidden" aria-label="CinemaHUB home">
          <Logo />
        </Link>

        <div className={`relative w-full ${wide ? 'max-w-2xl' : 'max-w-md'}`}>
          <div className="rounded-3xl border border-line bg-surface p-7 shadow-2xl shadow-black/40 sm:p-9">
            {badge && (
              <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-surface-2 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-widest text-muted">
                {BadgeIcon && <BadgeIcon size={13} className="text-brand" aria-hidden="true" />}
                {badge}
              </div>
            )}

            <h1 className="text-3xl font-extrabold tracking-tight sm:text-[2rem]">{title}</h1>
            {subtitle && <p className="mt-2 text-sm leading-relaxed text-muted">{subtitle}</p>}

            <div className="mt-7">{children}</div>
          </div>

          {footer && <p className="mt-6 text-center text-sm text-muted">{footer}</p>}
        </div>
      </main>
    </div>
  )
}

// Dark input with an optional icon on the left. Password fields get a show/hide eye.
export function TextField({ label, hint, icon: Icon, type = 'text', id, ...props }) {
  const [show, setShow] = useState(false)
  const isPassword = type === 'password'
  const LeftIcon = Icon || (isPassword ? Lock : null)

  return (
    <label className="block text-sm font-semibold text-slate-200">
      {label}
      <span className="relative mt-2 block">
        {LeftIcon && (
          <LeftIcon
            size={17}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted"
            aria-hidden="true"
          />
        )}
        <input
          {...props}
          id={id}
          type={isPassword && show ? 'text' : type}
          className={`field ${LeftIcon ? 'pl-11' : ''} ${isPassword ? 'pr-11' : ''}`}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShow(!show)}
            aria-label={show ? 'Hide password' : 'Show password'}
            className="focus-ring absolute right-2 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-lg text-muted transition-colors hover:text-white"
          >
            {show ? <EyeOff size={17} aria-hidden="true" /> : <Eye size={17} aria-hidden="true" />}
          </button>
        )}
      </span>
      {hint && <span className="mt-1.5 block text-xs font-normal text-muted">{hint}</span>}
    </label>
  )
}

export function ErrorBox({ children }) {
  if (!children) return null
  return (
    <div
      role="alert"
      className="flex items-start gap-2.5 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200"
    >
      <AlertCircle size={17} className="mt-0.5 shrink-0 text-red-400" aria-hidden="true" />
      <span>{children}</span>
    </div>
  )
}

export function SubmitButton({ busy, children }) {
  return (
    <button
      type="submit"
      disabled={busy}
      className="focus-ring flex w-full items-center justify-center gap-2 rounded-xl bg-brand px-4 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand/25 transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-60"
    >
      {busy ? (
        <>
          <Loader2 size={17} className="animate-spin" aria-hidden="true" /> Please wait…
        </>
      ) : (
        <>
          {children} <ArrowRight size={17} aria-hidden="true" />
        </>
      )}
    </button>
  )
}

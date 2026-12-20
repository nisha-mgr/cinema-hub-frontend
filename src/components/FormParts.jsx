import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Eye, EyeOff, Lock } from 'lucide-react'

// Centered card, like the admin sign-in. `badge` is the small pill above the title.
export function AuthShell({ title, subtitle, badge, icon: BadgeIcon, wide, children, footer }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 py-10">
      <Link to="/signin" className="mb-6 text-lg font-extrabold tracking-widest">
        CINEMA<span className="text-brand">HUB</span>
      </Link>

      <div className={`w-full ${wide ? 'max-w-2xl' : 'max-w-md'} rounded-3xl border border-line bg-surface p-8 sm:p-10`}>
        {badge && (
          <div className="mb-6 flex justify-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-surface-2 px-4 py-2 text-xs font-bold uppercase tracking-widest text-muted">
              {BadgeIcon && <BadgeIcon size={14} className="text-brand" />}
              {badge}
            </span>
          </div>
        )}
        <div className="text-center">
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h1>
          {subtitle && <p className="mt-2 text-sm text-muted">{subtitle}</p>}
        </div>
        <div className="mt-8">{children}</div>
      </div>

      {footer && <p className="mt-6 text-center text-sm text-muted">{footer}</p>}
    </div>
  )
}

// Light input with an icon on the left. Password fields get a show/hide eye.
export function TextField({ label, hint, icon: Icon, type = 'text', ...props }) {
  const [show, setShow] = useState(false)
  const isPassword = type === 'password'
  const LeftIcon = Icon || (isPassword ? Lock : null)

  return (
    <label className="block text-sm font-bold">
      {label}
      <span className="relative mt-2 block">
        {LeftIcon && (
          <LeftIcon size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
        )}
        <input
          {...props}
          type={isPassword && show ? 'text' : type}
          className={`w-full rounded-xl border border-line bg-[#e8effc] py-3.5 text-base font-normal text-black outline-none placeholder:text-slate-400 focus:border-brand focus:ring-2 focus:ring-brand/40 ${
            LeftIcon ? 'pl-12' : 'pl-4'
          } ${isPassword ? 'pr-12' : 'pr-4'}`}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShow(!show)}
            aria-label={show ? 'Hide password' : 'Show password'}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
          >
            {show ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </span>
      {hint && <span className="mt-1 block text-xs font-normal text-muted">{hint}</span>}
    </label>
  )
}

export function ErrorBox({ children }) {
  if (!children) return null
  return (
    <div role="alert" className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
      {children}
    </div>
  )
}

export function SubmitButton({ busy, children }) {
  return (
    <button
      disabled={busy}
      className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand px-4 py-4 text-base font-bold text-white shadow-lg shadow-red-900/50 transition hover:opacity-90 disabled:opacity-50"
    >
      {busy ? 'Please wait...' : <>{children} <ArrowRight size={18} /></>}
    </button>
  )
}
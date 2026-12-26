import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Building2, CheckCircle2, Mail, MapPin, Phone, Store, User } from 'lucide-react'
import { messageOf, registerOwner } from '../../api/accountApi'
import { applyCinema } from '../../api/portalApi'
import { useAuth } from '../../context/AuthContext'
import { AuthShell, ErrorBox, SubmitButton, TextField } from '../../components/FormParts'

const empty = {
  full_name: '', email: '', password: '',
  cinema_name: '', description: '', address: '', phone: '', cinema_email: '',
}

function StepHeading({ step, title, text }) {
  return (
    <div className="mb-4 flex items-start gap-3">
      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand/15 text-xs font-extrabold text-brand ring-1 ring-brand/30">
        {step}
      </span>
      <div>
        <h2 className="text-sm font-bold text-white">{title}</h2>
        <p className="text-xs text-muted">{text}</p>
      </div>
    </div>
  )
}

export default function CinemaRegister() {
  const { setUser } = useAuth()
  const [form, setForm] = useState(empty)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [ownerReady, setOwnerReady] = useState(false) // account created, cinema details still to submit
  const [done, setDone] = useState(false)

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value })

  async function handleSubmit(e) {
    e.preventDefault()
    setBusy(true)
    setError('')
    try {
      // Step 1: create the cinema owner account (only once).
      if (!ownerReady) {
        const user = await registerOwner({
          full_name: form.full_name.trim(),
          email: form.email.trim(),
          password: form.password,
        })
        setUser(user)
        setOwnerReady(true)
      }

      // Step 2: submit the cinema application.
      await applyCinema({
        cinema_name: form.cinema_name.trim(),
        description: form.description.trim(),
        email: form.cinema_email.trim(),
        phone: form.phone.trim(),
        address: form.address.trim(),
      })
      setDone(true)
    } catch (err) {
      setError(messageOf(err))
    } finally {
      setBusy(false)
    }
  }

  if (done) {
    return (
      <AuthShell badge="Cinema Registration" icon={Store} title="Application submitted">
        <div className="space-y-5 text-center">
          <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-emerald-500/15 text-emerald-400 ring-1 ring-emerald-500/30">
            <CheckCircle2 size={34} aria-hidden="true" />
          </div>
          <p className="text-sm leading-relaxed text-muted">
            Thanks! The platform administrator will review{' '}
            <b className="text-white">{form.cinema_name}</b>. Sign in any time to see the status of
            your application.
          </p>
          <Link
            to="/owner"
            className="focus-ring inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-bold text-white shadow-lg shadow-brand/25 transition-colors hover:bg-brand-dark"
          >
            Go to my owner portal <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </AuthShell>
    )
  }

  return (
    <AuthShell
      wide
      badge="Cinema Registration"
      icon={Store}
      title="Register your cinema"
      subtitle="Your application stays pending until the platform administrator approves it."
      footer={<>Already applied? <Link className="focus-ring rounded font-bold text-white hover:text-brand" to="/login">Sign in</Link></>}
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        {!ownerReady && (
          <fieldset className="rounded-2xl border border-line bg-bg/50 p-5">
            <legend className="sr-only">Manager account</legend>
            <StepHeading step="1" title="Manager account" text="The login you will use to manage your cinema." />
            <div className="space-y-4">
              <TextField
                label="Full name"
                name="full_name"
                icon={User}
                value={form.full_name}
                onChange={set('full_name')}
                required
                autoComplete="name"
                placeholder="e.g. Asmit Bastola"
              />
              <div className="grid gap-4 sm:grid-cols-2">
                <TextField
                  label="Your email"
                  name="email"
                  type="email"
                  icon={Mail}
                  value={form.email}
                  onChange={set('email')}
                  required
                  autoComplete="email"
                  spellCheck={false}
                  placeholder="you@example.com"
                />
                <TextField
                  label="Password"
                  name="password"
                  type="password"
                  value={form.password}
                  onChange={set('password')}
                  required
                  minLength={8}
                  autoComplete="new-password"
                  placeholder="At least 8 characters"
                />
              </div>
            </div>
          </fieldset>
        )}

        <fieldset className="rounded-2xl border border-line bg-bg/50 p-5">
          <legend className="sr-only">Cinema details</legend>
          <StepHeading step={ownerReady ? '2' : '2'} title="Cinema details" text="Tell customers about your cinema." />
          <div className="space-y-4">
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
            <div className="grid gap-4 sm:grid-cols-2">
              <TextField
                label="Address"
                name="address"
                icon={MapPin}
                value={form.address}
                onChange={set('address')}
                required
                placeholder="e.g. Lakeside, Pokhara"
              />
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
            </div>
            <TextField
              label="Cinema email"
              name="cinema_email"
              type="email"
              icon={Mail}
              value={form.cinema_email}
              onChange={set('cinema_email')}
              required
              spellCheck={false}
              placeholder="cinema@example.com"
            />
          </div>
        </fieldset>

        <ErrorBox>{error}</ErrorBox>
        <SubmitButton busy={busy}>Submit application</SubmitButton>
      </form>
    </AuthShell>
  )
}

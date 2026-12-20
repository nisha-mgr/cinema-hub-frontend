import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle2 } from 'lucide-react'
import { messageOf, registerCinema } from '../../api/accountApi'
import { AuthShell, ErrorBox, SubmitButton, TextField } from '../../components/FormParts'

const empty = {
  username: '', email: '', password: '',
  name: '', address: '', city: 'Pokhara', phone: '', cinema_email: '',
}

const POKHARA_AREAS = [
  'Pokhara',
  'Lakeside (Baidam)',
  'Newroad',
  'Mahendrapul',
  'Prithvi Chowk',
  'Chipledhunga',
  'Naya Bazaar',
  'Sabhagriha',
  'Ramghat',
  'Baglung Bus Park',
  'Rambazar',
  'Matepani',
  'Birauta',
  'Hemja',
  'Lekhnath',
]

export default function CinemaRegister() {
  const [form, setForm] = useState(empty)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [done, setDone] = useState(false)

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value })

  async function handleSubmit(e) {
    e.preventDefault()
    setBusy(true)
    setError('')
    try {
      await registerCinema(form)
      setDone(true)
    } catch (err) {
      setError(messageOf(err))
    } finally {
      setBusy(false)
    }
  }

  if (done) {
    return (
      <AuthShell title="Application submitted">
        <div className="space-y-4 text-center">
          <CheckCircle2 size={44} className="mx-auto text-emerald-400" />
          <p className="text-sm text-muted">
            Thanks! The platform administrator will review <b className="text-white">{form.name}</b>.
            Sign in any time to see the status of your application.
          </p>
          <Link to="/signin" className="inline-block rounded-lg bg-brand px-5 py-2.5 text-sm font-bold text-white">
            Go to sign in
          </Link>
        </div>
      </AuthShell>
    )
  }

  return (
    <AuthShell
      wide
      title="Register your cinema"
      subtitle="Your application stays pending until the platform administrator approves it."
      footer={<>Already applied? <Link className="font-bold text-white" to="/signin">Sign in</Link></>}
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        <fieldset className="space-y-4">
          <legend className="mb-2 text-xs font-bold uppercase tracking-wider text-muted">Manager account</legend>
          <TextField label="Username" value={form.username} onChange={set('username')} required autoComplete="username" />
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField label="Your email" type="email" value={form.email} onChange={set('email')} required autoComplete="email" />
            <TextField label="Password" type="password" value={form.password} onChange={set('password')} required minLength={8} autoComplete="new-password" />
          </div>
        </fieldset>

        <fieldset className="space-y-4">
          <legend className="mb-2 text-xs font-bold uppercase tracking-wider text-muted">Cinema details</legend>
          <TextField label="Cinema name" value={form.name} onChange={set('name')} required />
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField label="Address" value={form.address} onChange={set('address')} required placeholder="e.g. Lakeside, Pokhara" />
            <label className="block text-sm font-bold">
              City / Area
              <select
                required
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                className="mt-2 w-full rounded-xl border border-line bg-[#e8effc] py-3.5 px-4 text-base font-normal text-black outline-none focus:border-brand focus:ring-2 focus:ring-brand/40"
              >
                {POKHARA_AREAS.map((area) => (
                  <option key={area} value={area}>{area}</option>
                ))}
              </select>
            </label>
            <TextField label="Cinema phone" type="tel" value={form.phone} onChange={set('phone')} required placeholder="e.g. 061-123456" />
            <TextField label="Cinema email" type="email" value={form.cinema_email} onChange={set('cinema_email')} required placeholder="cinema@example.com" />
          </div>
        </fieldset>

        <ErrorBox>{error}</ErrorBox>
        <SubmitButton busy={busy}>Submit application</SubmitButton>
      </form>
    </AuthShell>
  )
}
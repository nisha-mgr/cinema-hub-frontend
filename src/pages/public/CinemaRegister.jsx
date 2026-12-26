import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle2 } from 'lucide-react'
import { messageOf, registerOwner } from '../../api/accountApi'
import { applyCinema } from '../../api/portalApi'
import { useAuth } from '../../context/AuthContext'
import { AuthShell, ErrorBox, SubmitButton, TextField } from '../../components/FormParts'

const empty = {
  full_name: '', email: '', password: '',
  cinema_name: '', description: '', address: '', phone: '', cinema_email: '',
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
      <AuthShell title="Application submitted">
        <div className="space-y-4 text-center">
          <CheckCircle2 size={44} className="mx-auto text-emerald-400" />
          <p className="text-sm text-muted">
            Thanks! The platform administrator will review <b className="text-white">{form.cinema_name}</b>.
            Sign in any time to see the status of your application.
          </p>
          <Link to="/owner" className="inline-block rounded-lg bg-brand px-5 py-2.5 text-sm font-bold text-white">
            Go to my owner portal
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
        {!ownerReady && (
          <fieldset className="space-y-4">
            <legend className="mb-2 text-xs font-bold uppercase tracking-wider text-muted">Manager account</legend>
            <TextField label="Full name" value={form.full_name} onChange={set('full_name')} required autoComplete="name" />
            <div className="grid gap-4 sm:grid-cols-2">
              <TextField label="Your email" type="email" value={form.email} onChange={set('email')} required autoComplete="email" />
              <TextField label="Password" type="password" value={form.password} onChange={set('password')} required minLength={8} autoComplete="new-password" />
            </div>
          </fieldset>
        )}

        <fieldset className="space-y-4">
          <legend className="mb-2 text-xs font-bold uppercase tracking-wider text-muted">Cinema details</legend>
          <TextField label="Cinema name" value={form.cinema_name} onChange={set('cinema_name')} required />
          <TextField label="Description" value={form.description} onChange={set('description')} placeholder="A short description of your cinema (optional)" />
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField label="Address" value={form.address} onChange={set('address')} required placeholder="e.g. Lakeside, Pokhara" />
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

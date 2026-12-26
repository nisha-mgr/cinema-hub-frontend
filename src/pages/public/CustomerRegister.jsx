import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Mail, Phone, User, Users } from 'lucide-react'
import { messageOf, registerCustomer } from '../../api/accountApi'
import { useAuth } from '../../context/AuthContext'
import { AuthShell, ErrorBox, SubmitButton, TextField } from '../../components/FormParts'

export default function CustomerRegister() {
  const navigate = useNavigate()
  const { setUser } = useAuth()
  const [form, setForm] = useState({ full_name: '', email: '', phone: '', password: '' })
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value })

  async function handleSubmit(e) {
    e.preventDefault()
    setBusy(true)
    setError('')
    try {
      const user = await registerCustomer({
        ...form,
        full_name: form.full_name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
      })
      setUser(user)
      navigate('/account', { replace: true })
    } catch (err) {
      setError(messageOf(err))
    } finally {
      setBusy(false)
    }
  }

  return (
    <AuthShell
      badge="Customer Sign Up"
      icon={Users}
      title="Create your account"
      subtitle="Book tickets and keep track of your visits."
      footer={<>Already registered? <Link className="focus-ring rounded font-bold text-white hover:text-brand" to="/login">Sign in</Link></>}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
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
        <TextField
          label="Email"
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
          label="Phone"
          name="phone"
          type="tel"
          icon={Phone}
          value={form.phone}
          onChange={set('phone')}
          required
          autoComplete="tel"
          placeholder="98XXXXXXXX"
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
          hint="Use at least 8 characters, not entirely numeric."
        />
        <ErrorBox>{error}</ErrorBox>
        <SubmitButton busy={busy}>Create account</SubmitButton>
      </form>
    </AuthShell>
  )
}

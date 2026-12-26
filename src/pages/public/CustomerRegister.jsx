import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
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
      title="Create your account"
      subtitle="Book tickets and keep track of your visits."
      footer={<>Already registered? <Link className="font-bold text-white" to="/signin">Sign in</Link></>}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <TextField label="Full name" value={form.full_name} onChange={set('full_name')} required autoComplete="name" />
        <TextField label="Email" type="email" value={form.email} onChange={set('email')} required autoComplete="email" />
        <TextField label="Phone" type="tel" value={form.phone} onChange={set('phone')} required autoComplete="tel" />
        <TextField label="Password" type="password" value={form.password} onChange={set('password')} required minLength={8} autoComplete="new-password" hint="At least 8 characters." />
        <ErrorBox>{error}</ErrorBox>
        <SubmitButton busy={busy}>Create account</SubmitButton>
      </form>
    </AuthShell>
  )
}

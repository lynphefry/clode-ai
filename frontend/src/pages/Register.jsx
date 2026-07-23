import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Register() {
  const { register, loading } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '', password_confirmation: '' })
  const [error, setError] = useState('')

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      await register(form)
      navigate('/dashboard')
    } catch (err) {
      setError(err?.response?.data?.message || 'Could not create your account. Please check your details.')
    }
  }

  return (
    <div className="max-w-md mx-auto px-6 py-24">
      <p className="eyebrow mb-3">Get started</p>
      <h1 className="font-display text-3xl mb-8">Create your Ensemble account</h1>
      <form onSubmit={submit} className="space-y-4">
        <div>
          <label className="text-sm font-medium">Full name</label>
          <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
            className="mt-1 w-full bg-transparent border border-ivory-line dark:border-ink-line rounded-xl px-4 py-3 focus:outline-none focus:border-gold" />
        </div>
        <div>
          <label className="text-sm font-medium">Email</label>
          <input type="email" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
            className="mt-1 w-full bg-transparent border border-ivory-line dark:border-ink-line rounded-xl px-4 py-3 focus:outline-none focus:border-gold" />
        </div>
        <div>
          <label className="text-sm font-medium">Password</label>
          <input type="password" required value={form.password} onChange={e => setForm({ ...form, password: e.target.value })}
            className="mt-1 w-full bg-transparent border border-ivory-line dark:border-ink-line rounded-xl px-4 py-3 focus:outline-none focus:border-gold" />
        </div>
        <div>
          <label className="text-sm font-medium">Confirm password</label>
          <input type="password" required value={form.password_confirmation} onChange={e => setForm({ ...form, password_confirmation: e.target.value })}
            className="mt-1 w-full bg-transparent border border-ivory-line dark:border-ink-line rounded-xl px-4 py-3 focus:outline-none focus:border-gold" />
        </div>
        {error && <p className="text-sm text-ember">{error}</p>}
        <button disabled={loading} className="btn-primary w-full">{loading ? 'Creating account...' : 'Create account'}</button>
      </form>
      <p className="text-sm text-slate-ink/60 dark:text-ivory/50 mt-6">
        Already have an account? <Link to="/login" className="text-gold">Sign in</Link>
      </p>
    </div>
  )
}

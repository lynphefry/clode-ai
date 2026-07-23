import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const { login, loading } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      const user = await login(form.email, form.password)
      navigate(user.role === 'admin' ? '/admin' : '/dashboard')
    } catch (err) {
      setError(err?.response?.data?.message || 'Could not sign in. Check your details and try again.')
    }
  }

  return (
    <div className="max-w-md mx-auto px-6 py-24">
      <p className="eyebrow mb-3">Welcome back</p>
      <h1 className="font-display text-3xl mb-8">Sign in to Ensemble</h1>
      <form onSubmit={submit} className="space-y-4">
        <div>
          <label className="text-sm font-medium">Email</label>
          <input type="email" required value={form.email}
            onChange={e => setForm({ ...form, email: e.target.value })}
            className="mt-1 w-full bg-transparent border border-ivory-line dark:border-ink-line rounded-xl px-4 py-3 focus:outline-none focus:border-gold" />
        </div>
        <div>
          <label className="text-sm font-medium">Password</label>
          <input type="password" required value={form.password}
            onChange={e => setForm({ ...form, password: e.target.value })}
            className="mt-1 w-full bg-transparent border border-ivory-line dark:border-ink-line rounded-xl px-4 py-3 focus:outline-none focus:border-gold" />
        </div>
        {error && <p className="text-sm text-ember">{error}</p>}
        <button disabled={loading} className="btn-primary w-full">{loading ? 'Signing in...' : 'Sign in'}</button>
      </form>
      <p className="text-sm text-slate-ink/60 dark:text-ivory/50 mt-6">
        New here? <Link to="/register" className="text-gold">Create an account</Link>
      </p>
    </div>
  )
}

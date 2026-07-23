import { useState } from 'react'
import { useAuth } from '../context/AuthContext'

export default function Settings() {
  const { user } = useAuth()
  const [form, setForm] = useState({ name: user?.name || '', email: user?.email || '', notifications: true, smsAlerts: false })

  return (
    <div>
      <p className="eyebrow mb-2">Settings</p>
      <h1 className="font-display text-3xl mb-8">Account & preferences</h1>

      <div className="grid lg:grid-cols-2 gap-8">
        <div className="card p-6">
          <p className="eyebrow mb-4">Profile</p>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium">Full name</label>
              <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                className="mt-1 w-full bg-transparent border border-ivory-line dark:border-ink-line rounded-xl px-4 py-3 focus:outline-none focus:border-gold" />
            </div>
            <div>
              <label className="text-sm font-medium">Email</label>
              <input value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
                className="mt-1 w-full bg-transparent border border-ivory-line dark:border-ink-line rounded-xl px-4 py-3 focus:outline-none focus:border-gold" />
            </div>
            <button className="btn-primary">Save changes</button>
          </div>
        </div>

        <div className="card p-6">
          <p className="eyebrow mb-4">Agent notifications</p>
          <label className="flex items-center justify-between py-3 border-b border-ivory-line dark:border-ink-line">
            <span className="text-sm">Email updates from agents</span>
            <input type="checkbox" checked={form.notifications} onChange={e => setForm({ ...form, notifications: e.target.checked })} className="accent-gold h-4 w-4" />
          </label>
          <label className="flex items-center justify-between py-3">
            <span className="text-sm">SMS alerts for RSVPs & conflicts</span>
            <input type="checkbox" checked={form.smsAlerts} onChange={e => setForm({ ...form, smsAlerts: e.target.checked })} className="accent-gold h-4 w-4" />
          </label>
        </div>
      </div>
    </div>
  )
}

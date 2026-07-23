import { useState } from 'react'
import AgentConsole from '../components/AgentConsole'

const users = [
  { name: 'Amara K.', email: 'amara@example.com', events: 2, status: 'Active' },
  { name: 'James O.', email: 'james@example.com', events: 1, status: 'Active' },
  { name: 'Zawadi M.', email: 'zawadi@example.com', events: 3, status: 'Suspended' },
]

const bookings = [
  { event: 'Q4 Product Summit', vendor: 'Harvest Table Catering', amount: 4200, status: 'Pending review' },
  { event: 'Amara & Kwame Wedding', vendor: 'Bloom Decor Studio', amount: 2650, status: 'Approved' },
]

export default function AdminDashboard() {
  const [tab, setTab] = useState('users')

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <p className="eyebrow mb-2">Admin Agent</p>
      <h1 className="font-display text-3xl mb-2">Platform control room</h1>
      <p className="text-sm text-slate-ink/60 dark:text-ivory/50 mb-8 max-w-xl">
        Manage users, review bookings, and monitor the health of every agent in the network.
      </p>

      <div className="card p-6 mb-8">
        <AgentConsole activeKey="admin" />
      </div>

      <div className="grid sm:grid-cols-4 gap-4 mb-8">
        <div className="card p-5"><p className="font-mono text-[10px] uppercase text-slate-ink/50 dark:text-ivory/40">Total users</p><p className="font-display text-2xl mt-1">1,204</p></div>
        <div className="card p-5"><p className="font-mono text-[10px] uppercase text-slate-ink/50 dark:text-ivory/40">Active events</p><p className="font-display text-2xl mt-1">86</p></div>
        <div className="card p-5"><p className="font-mono text-[10px] uppercase text-slate-ink/50 dark:text-ivory/40">Pending bookings</p><p className="font-display text-2xl mt-1 text-gold">14</p></div>
        <div className="card p-5"><p className="font-mono text-[10px] uppercase text-slate-ink/50 dark:text-ivory/40">Agent uptime</p><p className="font-display text-2xl mt-1 text-sage">99.8%</p></div>
      </div>

      <div className="flex gap-2 mb-6">
        {['users', 'bookings'].map(t => (
          <button key={t} onClick={() => setTab(t)}
            className={`px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wide border transition ${
              tab === t ? 'bg-slate-ink text-ivory dark:bg-gold dark:text-ink border-transparent' : 'border-ivory-line dark:border-ink-line hover:border-gold'
            }`}>
            {t}
          </button>
        ))}
      </div>

      {tab === 'users' ? (
        <div className="card overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-ivory-soft dark:bg-ink-soft text-left font-mono text-[10px] uppercase tracking-wider text-slate-ink/50 dark:text-ivory/40">
              <tr><th className="px-6 py-3">Name</th><th className="px-6 py-3">Email</th><th className="px-6 py-3">Events</th><th className="px-6 py-3">Status</th></tr>
            </thead>
            <tbody className="divide-y divide-ivory-line dark:divide-ink-line">
              {users.map(u => (
                <tr key={u.email}>
                  <td className="px-6 py-3">{u.name}</td>
                  <td className="px-6 py-3 text-slate-ink/60 dark:text-ivory/50">{u.email}</td>
                  <td className="px-6 py-3">{u.events}</td>
                  <td className={`px-6 py-3 ${u.status === 'Active' ? 'text-sage' : 'text-ember'}`}>{u.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="card overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-ivory-soft dark:bg-ink-soft text-left font-mono text-[10px] uppercase tracking-wider text-slate-ink/50 dark:text-ivory/40">
              <tr><th className="px-6 py-3">Event</th><th className="px-6 py-3">Vendor</th><th className="px-6 py-3">Amount</th><th className="px-6 py-3">Status</th></tr>
            </thead>
            <tbody className="divide-y divide-ivory-line dark:divide-ink-line">
              {bookings.map(b => (
                <tr key={b.vendor}>
                  <td className="px-6 py-3">{b.event}</td>
                  <td className="px-6 py-3 text-slate-ink/60 dark:text-ivory/50">{b.vendor}</td>
                  <td className="px-6 py-3">${b.amount.toLocaleString()}</td>
                  <td className={`px-6 py-3 ${b.status === 'Approved' ? 'text-sage' : 'text-gold'}`}>{b.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

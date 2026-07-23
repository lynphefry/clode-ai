import { useState } from 'react'

const initial = [
  { name: 'Amina Njoroge', email: 'amina@example.com', status: 'Confirmed' },
  { name: 'David Otieno', email: 'david@example.com', status: 'Pending' },
  { name: 'Grace Wanjiru', email: 'grace@example.com', status: 'Confirmed' },
  { name: 'Brian Mwangi', email: 'brian@example.com', status: 'Declined' },
]

const statusColor = { Confirmed: 'text-sage', Pending: 'text-gold', Declined: 'text-ember' }

export default function GuestManagement() {
  const [guests] = useState(initial)
  const confirmed = guests.filter(g => g.status === 'Confirmed').length

  return (
    <div>
      <p className="eyebrow mb-2">Guest Management</p>
      <h1 className="font-display text-3xl mb-2">Invitation Agent · RSVPs</h1>
      <p className="text-sm text-slate-ink/60 dark:text-ivory/50 mb-8 max-w-xl">
        Invitations sent by email and SMS, with RSVPs tracked automatically as guests respond.
      </p>

      <div className="grid sm:grid-cols-3 gap-4 mb-8">
        <div className="card p-5"><p className="font-mono text-[10px] uppercase text-slate-ink/50 dark:text-ivory/40">Invited</p><p className="font-display text-2xl mt-1">{guests.length}</p></div>
        <div className="card p-5"><p className="font-mono text-[10px] uppercase text-slate-ink/50 dark:text-ivory/40">Confirmed</p><p className="font-display text-2xl mt-1 text-sage">{confirmed}</p></div>
        <div className="card p-5"><p className="font-mono text-[10px] uppercase text-slate-ink/50 dark:text-ivory/40">Response rate</p><p className="font-display text-2xl mt-1">{Math.round((guests.filter(g => g.status !== 'Pending').length / guests.length) * 100)}%</p></div>
      </div>

      <div className="flex gap-3 mb-6">
        <button className="btn-primary !px-4 !py-2 text-xs">Send email invites</button>
        <button className="btn-outline !px-4 !py-2 text-xs">Send SMS invites</button>
      </div>

      <div className="card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-ivory-soft dark:bg-ink-soft text-left font-mono text-[10px] uppercase tracking-wider text-slate-ink/50 dark:text-ivory/40">
            <tr><th className="px-6 py-3">Guest</th><th className="px-6 py-3">Email</th><th className="px-6 py-3">RSVP</th></tr>
          </thead>
          <tbody className="divide-y divide-ivory-line dark:divide-ink-line">
            {guests.map(g => (
              <tr key={g.email}>
                <td className="px-6 py-3">{g.name}</td>
                <td className="px-6 py-3 text-slate-ink/60 dark:text-ivory/50">{g.email}</td>
                <td className={`px-6 py-3 font-medium ${statusColor[g.status]}`}>{g.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

import { useState } from 'react'
import api from '../api/axios'

const types = ['Wedding', 'Birthday', 'Conference', 'Graduation Party', 'Corporate Event', 'Concert']

export default function CreateEvent() {
  const [form, setForm] = useState({ name: '', type: 'Wedding', date: '', guests: '', budget: '', city: '', notes: '' })
  const [status, setStatus] = useState(null)
  const [plan, setPlan] = useState(null)

  const submit = async (e) => {
    e.preventDefault()
    setStatus('dispatching')
    try {
      const { data } = await api.post('/events', form)
      setPlan(data.plan)
      setStatus('done')
    } catch {
      // Fallback demo plan so the flow is visible without a live backend
      setPlan({
        venue: { name: 'Karen Gardens', capacity: 200, price_range: '$4,000 – $6,500' },
        budget: { estimated_total: Number(form.budget || 15000), status: 'Within ceiling' },
        vendors: ['Lens & Light Photography', 'Savannah Catering Co.', 'Bloom Decor Studio'],
        timeline: ['Venue confirmed by week 2', 'Vendors booked by week 4', 'Invitations sent by week 6'],
      })
      setStatus('done')
    }
  }

  return (
    <div>
      <p className="eyebrow mb-2">Create event</p>
      <h1 className="font-display text-3xl mb-2">Brief the Event Manager Agent</h1>
      <p className="text-sm text-slate-ink/60 dark:text-ivory/50 mb-8 max-w-xl">
        Fill in the essentials — the manager agent dispatches venue, budget and vendor agents automatically once you submit.
      </p>

      <div className="grid lg:grid-cols-2 gap-8">
        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="text-sm font-medium">Event name</label>
            <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
              className="mt-1 w-full bg-transparent border border-ivory-line dark:border-ink-line rounded-xl px-4 py-3 focus:outline-none focus:border-gold" />
          </div>
          <div>
            <label className="text-sm font-medium">Event type</label>
            <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}
              className="mt-1 w-full bg-transparent border border-ivory-line dark:border-ink-line rounded-xl px-4 py-3 focus:outline-none focus:border-gold">
              {types.map(t => <option key={t} value={t} className="bg-ivory dark:bg-ink">{t}</option>)}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium">Date</label>
              <input type="date" required value={form.date} onChange={e => setForm({ ...form, date: e.target.value })}
                className="mt-1 w-full bg-transparent border border-ivory-line dark:border-ink-line rounded-xl px-4 py-3 focus:outline-none focus:border-gold" />
            </div>
            <div>
              <label className="text-sm font-medium">Guest count</label>
              <input type="number" min="1" required value={form.guests} onChange={e => setForm({ ...form, guests: e.target.value })}
                className="mt-1 w-full bg-transparent border border-ivory-line dark:border-ink-line rounded-xl px-4 py-3 focus:outline-none focus:border-gold" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium">Budget ceiling ($)</label>
              <input type="number" min="0" required value={form.budget} onChange={e => setForm({ ...form, budget: e.target.value })}
                className="mt-1 w-full bg-transparent border border-ivory-line dark:border-ink-line rounded-xl px-4 py-3 focus:outline-none focus:border-gold" />
            </div>
            <div>
              <label className="text-sm font-medium">City</label>
              <input required value={form.city} onChange={e => setForm({ ...form, city: e.target.value })}
                className="mt-1 w-full bg-transparent border border-ivory-line dark:border-ink-line rounded-xl px-4 py-3 focus:outline-none focus:border-gold" />
            </div>
          </div>
          <div>
            <label className="text-sm font-medium">Notes for the agents</label>
            <textarea rows="3" value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })}
              className="mt-1 w-full bg-transparent border border-ivory-line dark:border-ink-line rounded-xl px-4 py-3 focus:outline-none focus:border-gold" />
          </div>
          <button className="btn-primary w-full">{status === 'dispatching' ? 'Dispatching agents...' : 'Dispatch to agent network'}</button>
        </form>

        <div className="card p-6">
          <p className="eyebrow mb-3">Agent response</p>
          {!plan && <p className="text-sm text-slate-ink/50">Submit the brief to see venue, budget and vendor suggestions appear here.</p>}
          {plan && (
            <div className="space-y-5 text-sm">
              <div>
                <p className="font-mono text-xs text-gold mb-1">VENUE AGENT</p>
                <p>{plan.venue.name} · capacity {plan.venue.capacity} · {plan.venue.price_range}</p>
              </div>
              <div>
                <p className="font-mono text-xs text-gold mb-1">BUDGET AGENT</p>
                <p>Estimated total ${plan.budget.estimated_total?.toLocaleString?.() ?? plan.budget.estimated_total} — {plan.budget.status}</p>
              </div>
              <div>
                <p className="font-mono text-xs text-gold mb-1">VENDOR AGENT</p>
                <ul className="list-disc list-inside space-y-1">
                  {plan.vendors.map(v => <li key={v}>{v}</li>)}
                </ul>
              </div>
              <div>
                <p className="font-mono text-xs text-gold mb-1">SCHEDULE AGENT</p>
                <ul className="list-disc list-inside space-y-1">
                  {plan.timeline.map(v => <li key={v}>{v}</li>)}
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

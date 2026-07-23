import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../api/axios'
import StatCard from '../components/StatCard'
import EventCard from '../components/EventCard'
import AgentConsole from '../components/AgentConsole'

export default function Dashboard() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/dashboard/summary')
      .then(res => setData(res.data))
      .catch(() => setData({
        stats: { active_events: 3, total_budget: 48200, guests_invited: 312, rsvp_rate: '68%' },
        events: [
          { id: 1, name: 'Amara & Kwame Wedding', type: 'Wedding', status: 'Planning', date: 'Oct 12, 2026', venue: 'Karen Gardens', guests: 180, budget: 22000 },
          { id: 2, name: 'Q4 Product Summit', type: 'Conference', status: 'Confirmed', date: 'Sep 3, 2026', venue: 'Sarit Expo', guests: 400, budget: 15000 },
          { id: 3, name: "Zawadi's 30th", type: 'Birthday', status: 'Invitations sent', date: 'Aug 20, 2026', venue: 'The Alchemist', guests: 60, budget: 3200 },
        ]
      }))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <p className="eyebrow mb-2">Overview</p>
          <h1 className="font-display text-3xl">Your events, orchestrated</h1>
        </div>
        <Link to="/dashboard/create-event" className="btn-primary">+ New event</Link>
      </div>

      {loading ? (
        <p className="text-sm text-slate-ink/50">Loading agent network...</p>
      ) : (
        <>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
            <StatCard label="Active events" value={data.stats.active_events} />
            <StatCard label="Total budget" value={`$${data.stats.total_budget.toLocaleString()}`} />
            <StatCard label="Guests invited" value={data.stats.guests_invited} />
            <StatCard label="RSVP rate" value={data.stats.rsvp_rate} />
          </div>

          <div className="card p-6 mb-10">
            <p className="eyebrow mb-1">Event Manager Agent</p>
            <p className="text-sm text-slate-ink/60 dark:text-ivory/50 mb-2">Currently coordinating tasks across the network</p>
            <AgentConsole activeKey="budget" />
          </div>

          <p className="eyebrow mb-4">Your events</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {data.events.map(ev => <EventCard key={ev.id} event={ev} />)}
          </div>
        </>
      )}
    </div>
  )
}

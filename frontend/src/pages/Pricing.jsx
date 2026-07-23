import { Link } from 'react-router-dom'

const plans = [
  {
    name: 'Solo',
    price: '$0',
    period: 'forever',
    desc: 'For a single event, planned end to end.',
    features: ['1 active event', 'Venue + Budget + Vendor agents', 'Email invitations', 'Basic reports'],
  },
  {
    name: 'Planner',
    price: '$39',
    period: '/month',
    desc: 'For individuals running several events a year.',
    features: ['Unlimited events', 'All 9 agents', 'Email + SMS invitations', 'Full analytics & exports', 'Priority chatbot support'],
    highlighted: true,
  },
  {
    name: 'Agency',
    price: '$149',
    period: '/month',
    desc: 'For teams managing events for clients.',
    features: ['Everything in Planner', 'Team seats & admin dashboard', 'Vendor marketplace management', 'White-label invitations', 'Dedicated success manager'],
  },
]

export default function Pricing() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-20">
      <p className="eyebrow mb-3">Pricing</p>
      <h1 className="font-display text-4xl sm:text-5xl max-w-2xl">Pay for the agents you need.</h1>
      <p className="mt-4 text-slate-ink/60 dark:text-ivory/50 max-w-xl">
        Every plan includes the Event Manager Agent orchestrating your team. Upgrade for more events, more channels, and more reporting depth.
      </p>

      <div className="mt-12 grid lg:grid-cols-3 gap-6">
        {plans.map(p => (
          <div key={p.name} className={`card p-8 flex flex-col ${p.highlighted ? 'border-gold shadow-glow' : ''}`}>
            {p.highlighted && <span className="eyebrow mb-3">Most popular</span>}
            <h3 className="font-display text-2xl">{p.name}</h3>
            <p className="text-sm text-slate-ink/60 dark:text-ivory/50 mt-1">{p.desc}</p>
            <div className="mt-6 flex items-baseline gap-1">
              <span className="font-display text-4xl">{p.price}</span>
              <span className="text-sm text-slate-ink/50 dark:text-ivory/40">{p.period}</span>
            </div>
            <ul className="mt-6 space-y-3 text-sm flex-1">
              {p.features.map(f => (
                <li key={f} className="flex items-start gap-2">
                  <span className="text-gold mt-0.5">✓</span>
                  <span className="text-slate-ink/70 dark:text-ivory/60">{f}</span>
                </li>
              ))}
            </ul>
            <Link to="/register" className={p.highlighted ? 'btn-primary mt-8' : 'btn-outline mt-8'}>
              Choose {p.name}
            </Link>
          </div>
        ))}
      </div>
    </div>
  )
}

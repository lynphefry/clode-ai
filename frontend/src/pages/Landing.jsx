import { Link } from 'react-router-dom'
import AgentConsole from '../components/AgentConsole'

const eventTypes = ['Weddings', 'Birthdays', 'Conferences', 'Graduations', 'Corporate', 'Concerts']

const agents = [
  { name: 'Venue Agent', desc: 'Finds venues, checks capacity, compares prices across your shortlist in minutes.' },
  { name: 'Budget Agent', desc: 'Calculates true costs, flags overruns early, and proposes cheaper swaps.' },
  { name: 'Vendor Agent', desc: 'Sources photographers, caterers and decorators, ranked by verified ratings.' },
  { name: 'Invitation Agent', desc: 'Designs invitations, sends email & SMS, and tracks RSVPs as they land.' },
  { name: 'Schedule Agent', desc: 'Builds the run-of-show, sends reminders, and catches conflicts before they happen.' },
  { name: 'Marketing Agent', desc: 'Drafts social posts, generates posters, and suggests hashtags for reach.' },
  { name: 'Analytics Agent', desc: 'Reports attendance, spend, and satisfaction against your goals.' },
]

export default function Landing() {
  return (
    <div>
      <section className="max-w-7xl mx-auto px-6 pt-16 pb-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="eyebrow mb-5">Nine specialist agents · one orchestration layer</p>
            <h1 className="font-display text-5xl sm:text-6xl leading-[1.05] tracking-tight">
              Every event has a
              <span className="italic text-gold"> conductor.</span>
            </h1>
            <p className="mt-6 text-lg text-slate-ink/70 dark:text-ivory/60 max-w-lg">
              Ensemble runs a coordinated team of AI agents — venue, budget, vendor, invitations,
              schedule, marketing and analytics — dispatched by one Event Manager Agent that keeps
              every moving part in tune.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/register" className="btn-primary">Plan your event</Link>
              <Link to="/services" className="btn-outline">See how it works</Link>
            </div>
            <div className="mt-10 flex flex-wrap gap-2">
              {eventTypes.map(t => (
                <span key={t} className="font-mono text-[11px] uppercase tracking-wide px-3 py-1.5 rounded-full border border-ivory-line dark:border-ink-line text-slate-ink/60 dark:text-ivory/50">
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="card p-8">
            <p className="eyebrow mb-2">Live orchestration</p>
            <p className="text-sm text-slate-ink/60 dark:text-ivory/50 mb-2">
              Event Manager Agent dispatching tasks across the network
            </p>
            <AgentConsole activeKey="venue" />
            <div className="mt-6 space-y-3 text-sm font-mono">
              <div className="flex justify-between border-b border-ivory-line dark:border-ink-line pb-2">
                <span className="text-slate-ink/60 dark:text-ivory/50">manager → venue</span>
                <span className="text-sage">shortlisting 6 halls</span>
              </div>
              <div className="flex justify-between border-b border-ivory-line dark:border-ink-line pb-2">
                <span className="text-slate-ink/60 dark:text-ivory/50">manager → budget</span>
                <span className="text-sage">recalculating totals</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-ink/60 dark:text-ivory/50">manager → invitation</span>
                <span className="text-gold">42 RSVPs tracked</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-20">
        <p className="eyebrow mb-3">The agent roster</p>
        <h2 className="font-display text-3xl sm:text-4xl max-w-2xl">
          One manager. Seven specialists. Zero dropped tasks.
        </h2>
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {agents.map((a, i) => (
            <div key={a.name} className="card p-6">
              <span className="font-mono text-xs text-gold">AGENT · {String(i + 1).padStart(2, '0')}</span>
              <h3 className="font-display text-xl mt-2">{a.name}</h3>
              <p className="text-sm text-slate-ink/60 dark:text-ivory/50 mt-2">{a.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="card p-10 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="font-display text-3xl">Ready to hand your event to the agents?</h2>
            <p className="text-slate-ink/60 dark:text-ivory/50 mt-2">Set the brief once. Watch the network run it.</p>
          </div>
          <Link to="/register" className="btn-primary whitespace-nowrap">Start planning free</Link>
        </div>
      </section>
    </div>
  )
}

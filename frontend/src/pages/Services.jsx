const services = [
  { title: 'Weddings', desc: 'Venue sourcing, vendor curation, RSVP tracking and a day-of timeline that survives contact with reality.' },
  { title: 'Birthdays', desc: 'Fast, budget-aware planning for milestone birthdays of any size.' },
  { title: 'Conferences', desc: 'Capacity-checked venues, speaker scheduling, and attendance analytics.' },
  { title: 'Graduation Parties', desc: 'Guest lists, catering and decor, planned around your ceremony schedule.' },
  { title: 'Corporate Events', desc: 'Vendor comparisons, budget reporting, and marketing collateral your brand team will approve.' },
  { title: 'Concerts', desc: 'Venue capacity checks, ticketing-adjacent scheduling, and promotional pushes with suggested hashtags.' },
]

const pipeline = [
  { stage: 'Brief', agent: 'Event Manager Agent', detail: 'You set event type, date, guest count and budget ceiling.' },
  { stage: 'Sourcing', agent: 'Venue + Vendor Agents', detail: 'Options returned with capacity, pricing and ratings.' },
  { stage: 'Confirm', agent: 'Budget Agent', detail: 'Costs are checked against your ceiling; cheaper swaps suggested.' },
  { stage: 'Invite', agent: 'Invitation + Schedule Agents', detail: 'Invitations go out by email and SMS; RSVPs and timeline stay in sync.' },
  { stage: 'Promote', agent: 'Marketing Agent', detail: 'Posts, posters and hashtags generated for your channels.' },
  { stage: 'Review', agent: 'Analytics Agent', detail: 'Attendance and spend are reported against your original goals.' },
]

export default function Services() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-20">
      <p className="eyebrow mb-3">Services</p>
      <h1 className="font-display text-4xl sm:text-5xl max-w-2xl">One platform, six kinds of events.</h1>

      <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {services.map(s => (
          <div key={s.title} className="card p-6">
            <h3 className="font-display text-xl">{s.title}</h3>
            <p className="text-sm text-slate-ink/60 dark:text-ivory/50 mt-2">{s.desc}</p>
          </div>
        ))}
      </div>

      <div className="mt-20">
        <p className="eyebrow mb-3">The pipeline</p>
        <h2 className="font-display text-3xl mb-8">From brief to post-event report</h2>
        <div className="space-y-0">
          {pipeline.map((p, i) => (
            <div key={p.stage} className="flex gap-6 py-5 border-t border-ivory-line dark:border-ink-line first:border-t-0">
              <span className="font-mono text-xs text-gold w-6 shrink-0 pt-1">{String(i + 1).padStart(2, '0')}</span>
              <div className="grid sm:grid-cols-3 gap-2 flex-1">
                <p className="font-display text-lg">{p.stage}</p>
                <p className="text-sm text-gold font-mono">{p.agent}</p>
                <p className="text-sm text-slate-ink/60 dark:text-ivory/50 sm:col-span-1">{p.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function About() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-20">
      <p className="eyebrow mb-3">About Ensemble</p>
      <h1 className="font-display text-4xl sm:text-5xl max-w-2xl">Built like an orchestra, not a checklist app.</h1>
      <p className="mt-6 text-lg text-slate-ink/70 dark:text-ivory/60 max-w-2xl">
        Ensemble was built on a simple observation: planning an event is really nine smaller jobs —
        finding a venue, tracking a budget, booking vendors, sending invites, keeping a schedule,
        promoting the event, measuring how it went, and managing the people behind it all. Most tools
        make you do each job by hand. We built a manager agent that delegates them instead.
      </p>

      <div className="mt-14 grid sm:grid-cols-3 gap-6">
        <div className="card p-6">
          <p className="font-display text-3xl text-gold">9</p>
          <p className="text-sm text-slate-ink/60 dark:text-ivory/50 mt-1">specialist agents working in concert</p>
        </div>
        <div className="card p-6">
          <p className="font-display text-3xl text-gold">6</p>
          <p className="text-sm text-slate-ink/60 dark:text-ivory/50 mt-1">event categories supported end to end</p>
        </div>
        <div className="card p-6">
          <p className="font-display text-3xl text-gold">1</p>
          <p className="text-sm text-slate-ink/60 dark:text-ivory/50 mt-1">dashboard where it all comes together</p>
        </div>
      </div>

      <div className="mt-16">
        <h2 className="font-display text-2xl mb-4">How the agents report to each other</h2>
        <p className="text-slate-ink/70 dark:text-ivory/60 max-w-2xl">
          The Event Manager Agent owns the brief you set — event type, date, guest count, budget ceiling —
          and translates it into tasks for each specialist. The Venue Agent returns options within capacity
          and price; the Budget Agent checks them against your ceiling; the Vendor Agent lines up
          photographers, caterers and decorators; the Invitation and Schedule Agents keep guests and
          timing in sync; the Marketing Agent builds the promotional push; and the Analytics Agent closes
          the loop by measuring what actually happened. The Admin Agent oversees the whole platform for
          our operations team.
        </p>
      </div>
    </div>
  )
}

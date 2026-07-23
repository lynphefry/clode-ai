export default function EventCard({ event }) {
  return (
    <div className="card p-5 hover:border-gold transition cursor-pointer">
      <div className="flex items-center justify-between">
        <span className="eyebrow">{event.type}</span>
        <span className="text-xs font-mono px-2 py-1 rounded-full bg-ivory-soft dark:bg-ink-soft">{event.status}</span>
      </div>
      <h3 className="font-display text-xl mt-3">{event.name}</h3>
      <p className="text-sm text-slate-ink/60 dark:text-ivory/50 mt-1">{event.date} · {event.venue}</p>
      <div className="mt-4 flex items-center justify-between text-sm">
        <span>{event.guests} guests</span>
        <span className="text-gold font-medium">${event.budget?.toLocaleString?.() ?? event.budget}</span>
      </div>
    </div>
  )
}

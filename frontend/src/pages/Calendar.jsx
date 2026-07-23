import { useState } from 'react'

const items = [
  { time: '09:00', title: 'Vendor walkthrough — Bloom Decor', tag: 'Vendor Agent' },
  { time: '11:30', title: 'Venue deposit due — Karen Gardens', tag: 'Venue Agent' },
  { time: '14:00', title: 'Send round-2 invitations', tag: 'Invitation Agent' },
  { time: '16:00', title: 'Budget checkpoint review', tag: 'Budget Agent' },
]

export default function Calendar() {
  const [conflict] = useState(false)
  return (
    <div>
      <p className="eyebrow mb-2">Calendar</p>
      <h1 className="font-display text-3xl mb-2">Schedule Agent timeline</h1>
      <p className="text-sm text-slate-ink/60 dark:text-ivory/50 mb-8 max-w-xl">
        The Schedule Agent builds this run-of-show automatically and checks every new item against existing bookings to prevent conflicts.
      </p>

      {conflict && (
        <div className="card p-4 mb-6 border-ember text-ember text-sm">
          Conflict detected: two vendor arrivals overlap at 11:00. The Schedule Agent suggests moving Bloom Decor to 11:45.
        </div>
      )}

      <div className="card divide-y divide-ivory-line dark:divide-ink-line">
        {items.map(it => (
          <div key={it.title} className="flex items-center gap-6 px-6 py-4">
            <span className="font-mono text-sm text-gold w-14 shrink-0">{it.time}</span>
            <p className="flex-1 text-sm">{it.title}</p>
            <span className="font-mono text-[10px] uppercase tracking-wider text-slate-ink/50 dark:text-ivory/40">{it.tag}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

import { NavLink } from 'react-router-dom'

const items = [
  { to: '/dashboard', label: 'Overview', icon: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z' },
  { to: '/dashboard/create-event', label: 'Create Event', icon: 'M12 5v14M5 12h14' },
  { to: '/dashboard/calendar', label: 'Calendar', icon: 'M4 5h16v16H4zM4 9h16M8 3v4M16 3v4' },
  { to: '/dashboard/budget', label: 'Budget', icon: 'M12 2v20M17 6H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6' },
  { to: '/dashboard/vendors', label: 'Vendor Marketplace', icon: 'M3 9l1-5h16l1 5M3 9v10h18V9M3 9h18M9 13h6' },
  { to: '/dashboard/guests', label: 'Guest Management', icon: 'M16 11a4 4 0 1 0-4-4M6 21v-2a4 4 0 0 1 4-4h1M14 13a4 4 0 0 1 4 4v2M2 21v-2a4 4 0 0 1 4-4' },
  { to: '/dashboard/reports', label: 'Reports', icon: 'M4 20V10M10 20V4M16 20v-7M22 20H2' },
  { to: '/dashboard/settings', label: 'Settings', icon: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1 1.55V21a2 2 0 1 1-4 0v-.09A1.7 1.7 0 0 0 9 19.4a1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-1.55-1H3a2 2 0 1 1 0-4h.09A1.7 1.7 0 0 0 4.6 9a1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-1.55V3a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 1 1.55 1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.7 1.7 0 0 0 19.4 9a1.7 1.7 0 0 0 1.55 1H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.51 1z' },
]

export default function Sidebar() {
  return (
    <aside className="hidden lg:flex flex-col w-64 shrink-0 border-r border-ivory-line dark:border-ink-line px-4 py-6 gap-1">
      {items.map((it) => (
        <NavLink
          key={it.to}
          to={it.to}
          end={it.to === '/dashboard'}
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
              isActive
                ? 'bg-slate-ink text-ivory dark:bg-gold dark:text-ink'
                : 'text-slate-ink/70 dark:text-ivory/70 hover:bg-ivory-soft dark:hover:bg-ink-soft'
            }`
          }
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d={it.icon} /></svg>
          {it.label}
        </NavLink>
      ))}

      <div className="mt-auto pt-6 border-t border-ivory-line dark:border-ink-line">
        <p className="font-mono text-[10px] uppercase tracking-widest text-slate-ink/40 dark:text-ivory/30 mb-2">Agent status</p>
        <div className="flex gap-1.5 flex-wrap">
          {['Manager','Venue','Budget','Vendor','Invite','Sched','Market','Analytics'].map(a => (
            <span key={a} className="flex items-center gap-1 text-[10px] font-mono text-slate-ink/50 dark:text-ivory/40">
              <span className="h-1.5 w-1.5 rounded-full bg-sage animate-pulseSlow"/>{a}
            </span>
          ))}
        </div>
      </div>
    </aside>
  )
}

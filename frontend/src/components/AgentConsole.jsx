// Signature visual element: a "mission control" strip representing the
// 9-agent system. Reused in the hero (marketing) and the dashboard (live).
const AGENTS = [
  { key: 'manager', label: 'Event Manager', color: 'bg-gold' },
  { key: 'venue', label: 'Venue', color: 'bg-sage' },
  { key: 'budget', label: 'Budget', color: 'bg-sage' },
  { key: 'vendor', label: 'Vendor', color: 'bg-sage' },
  { key: 'invitation', label: 'Invitation', color: 'bg-sage' },
  { key: 'schedule', label: 'Schedule', color: 'bg-sage' },
  { key: 'marketing', label: 'Marketing', color: 'bg-sage' },
  { key: 'analytics', label: 'Analytics', color: 'bg-sage' },
  { key: 'admin', label: 'Admin', color: 'bg-ember' },
]

export default function AgentConsole({ compact = false, activeKey = null }) {
  return (
    <div className={`relative ${compact ? 'py-3' : 'py-6'}`}>
      <div className="absolute left-0 right-0 top-1/2 h-px agent-line" />
      <div className="relative flex flex-wrap items-center justify-between gap-y-4">
        {AGENTS.map((a) => {
          const isActive = activeKey === a.key
          return (
            <div key={a.key} className="flex flex-col items-center gap-2 px-2">
              <span
                className={`h-2.5 w-2.5 rounded-full node-dot ${a.color} ${isActive ? 'animate-pulseSlow' : ''}`}
              />
              {!compact && (
                <span className="font-mono text-[10px] uppercase tracking-wider text-slate-ink/60 dark:text-ivory/50 text-center">
                  {a.label}
                </span>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

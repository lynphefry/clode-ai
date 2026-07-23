export default function StatCard({ label, value, delta, accent = 'gold' }) {
  return (
    <div className="card p-5">
      <p className="font-mono text-[10px] uppercase tracking-widest text-slate-ink/50 dark:text-ivory/40">{label}</p>
      <p className="font-display text-3xl mt-2">{value}</p>
      {delta && <p className={`text-xs mt-1 text-${accent}`}>{delta}</p>}
    </div>
  )
}

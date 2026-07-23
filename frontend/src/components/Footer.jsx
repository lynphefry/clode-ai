export default function Footer() {
  return (
    <footer className="border-t border-ivory-line dark:border-ink-line mt-24">
      <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <p className="font-display text-lg">Ensemble<span className="text-gold">.</span></p>
          <p className="text-sm text-slate-ink/60 dark:text-ivory/50 mt-1">Nine agents. One event, perfectly composed.</p>
        </div>
        <div className="flex gap-8 text-sm text-slate-ink/60 dark:text-ivory/50">
          <span>Weddings</span>
          <span>Conferences</span>
          <span>Concerts</span>
          <span>Corporate</span>
        </div>
        <p className="text-xs font-mono text-slate-ink/40 dark:text-ivory/30">© {new Date().getFullYear()} Ensemble AI</p>
      </div>
    </footer>
  )
}

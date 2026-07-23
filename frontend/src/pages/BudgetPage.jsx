import { useState } from 'react'

const initial = [
  { item: 'Venue rental', planned: 6000, actual: 6000 },
  { item: 'Catering', planned: 7500, actual: 8200 },
  { item: 'Photography', planned: 2200, actual: 2200 },
  { item: 'Decor & Flowers', planned: 3000, actual: 2650 },
  { item: 'Invitations', planned: 400, actual: 380 },
]

export default function BudgetPage() {
  const [rows] = useState(initial)
  const totalPlanned = rows.reduce((s, r) => s + r.planned, 0)
  const totalActual = rows.reduce((s, r) => s + r.actual, 0)
  const over = totalActual > totalPlanned

  return (
    <div>
      <p className="eyebrow mb-2">Budget</p>
      <h1 className="font-display text-3xl mb-2">Budget Agent report</h1>
      <p className="text-sm text-slate-ink/60 dark:text-ivory/50 mb-8 max-w-xl">
        Live comparison of planned vs. actual spend. The Budget Agent flags overruns and proposes cheaper alternatives automatically.
      </p>

      <div className="grid sm:grid-cols-3 gap-4 mb-8">
        <div className="card p-5"><p className="font-mono text-[10px] uppercase text-slate-ink/50 dark:text-ivory/40">Planned</p><p className="font-display text-2xl mt-1">${totalPlanned.toLocaleString()}</p></div>
        <div className="card p-5"><p className="font-mono text-[10px] uppercase text-slate-ink/50 dark:text-ivory/40">Actual</p><p className={`font-display text-2xl mt-1 ${over ? 'text-ember' : 'text-sage'}`}>${totalActual.toLocaleString()}</p></div>
        <div className="card p-5"><p className="font-mono text-[10px] uppercase text-slate-ink/50 dark:text-ivory/40">Variance</p><p className={`font-display text-2xl mt-1 ${over ? 'text-ember' : 'text-sage'}`}>{over ? '+' : ''}${(totalActual - totalPlanned).toLocaleString()}</p></div>
      </div>

      <div className="card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-ivory-soft dark:bg-ink-soft text-left font-mono text-[10px] uppercase tracking-wider text-slate-ink/50 dark:text-ivory/40">
            <tr><th className="px-6 py-3">Item</th><th className="px-6 py-3">Planned</th><th className="px-6 py-3">Actual</th><th className="px-6 py-3">Status</th></tr>
          </thead>
          <tbody className="divide-y divide-ivory-line dark:divide-ink-line">
            {rows.map(r => (
              <tr key={r.item}>
                <td className="px-6 py-3">{r.item}</td>
                <td className="px-6 py-3">${r.planned.toLocaleString()}</td>
                <td className="px-6 py-3">${r.actual.toLocaleString()}</td>
                <td className="px-6 py-3">
                  {r.actual > r.planned
                    ? <span className="text-ember">Over — cheaper alternative available</span>
                    : <span className="text-sage">On budget</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

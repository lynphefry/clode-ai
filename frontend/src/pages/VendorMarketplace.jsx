import { useState } from 'react'

const vendors = [
  { name: 'Lens & Light Photography', category: 'Photographer', rating: 4.9, price: '$$$', location: 'Nairobi' },
  { name: 'Savannah Catering Co.', category: 'Caterer', rating: 4.7, price: '$$', location: 'Nairobi' },
  { name: 'Bloom Decor Studio', category: 'Decorator', rating: 4.8, price: '$$', location: 'Karen' },
  { name: 'Frame & Focus', category: 'Photographer', rating: 4.5, price: '$$', location: 'Westlands' },
  { name: 'Harvest Table Catering', category: 'Caterer', rating: 4.6, price: '$$$', location: 'Kilimani' },
  { name: 'Petal & Stem', category: 'Decorator', rating: 4.4, price: '$', location: 'Nairobi' },
]

const categories = ['All', 'Photographer', 'Caterer', 'Decorator']

export default function VendorMarketplace() {
  const [filter, setFilter] = useState('All')
  const filtered = filter === 'All' ? vendors : vendors.filter(v => v.category === filter)

  return (
    <div>
      <p className="eyebrow mb-2">Vendor Marketplace</p>
      <h1 className="font-display text-3xl mb-2">Vendor Agent recommendations</h1>
      <p className="text-sm text-slate-ink/60 dark:text-ivory/50 mb-6 max-w-xl">
        Ranked by verified ratings. The Vendor Agent re-sorts this list as new reviews come in.
      </p>

      <div className="flex gap-2 mb-6">
        {categories.map(c => (
          <button key={c} onClick={() => setFilter(c)}
            className={`px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wide border transition ${
              filter === c ? 'bg-slate-ink text-ivory dark:bg-gold dark:text-ink border-transparent' : 'border-ivory-line dark:border-ink-line hover:border-gold'
            }`}>
            {c}
          </button>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map(v => (
          <div key={v.name} className="card p-6">
            <div className="flex items-center justify-between">
              <span className="eyebrow">{v.category}</span>
              <span className="text-xs font-mono text-slate-ink/50 dark:text-ivory/40">{v.price}</span>
            </div>
            <h3 className="font-display text-lg mt-3">{v.name}</h3>
            <p className="text-sm text-slate-ink/60 dark:text-ivory/50 mt-1">{v.location}</p>
            <div className="mt-4 flex items-center justify-between">
              <span className="text-gold font-medium">★ {v.rating}</span>
              <button className="btn-outline !px-4 !py-1.5 text-xs">Request quote</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const attendance = [
  { event: 'Wedding', invited: 180, attended: 165 },
  { event: 'Conference', invited: 400, attended: 342 },
  { event: 'Birthday', invited: 60, attended: 55 },
]

export default function Reports() {
  return (
    <div>
      <p className="eyebrow mb-2">Reports</p>
      <h1 className="font-display text-3xl mb-2">Analytics Agent summary</h1>
      <p className="text-sm text-slate-ink/60 dark:text-ivory/50 mb-8 max-w-xl">
        Attendance, spend and satisfaction tracked against your original goals for each event.
      </p>

      <div className="card p-6 mb-8">
        <p className="eyebrow mb-4">Invited vs. attended</p>
        <div style={{ width: '100%', height: 280 }}>
          <ResponsiveContainer>
            <BarChart data={attendance}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(128,128,128,0.15)" />
              <XAxis dataKey="event" stroke="currentColor" fontSize={12} />
              <YAxis stroke="currentColor" fontSize={12} />
              <Tooltip contentStyle={{ background: '#1D1A28', border: 'none', borderRadius: 8, color: '#F6F2EA' }} />
              <Bar dataKey="invited" fill="#8C7332" radius={[6, 6, 0, 0]} />
              <Bar dataKey="attended" fill="#C9A24B" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        <div className="card p-5"><p className="font-mono text-[10px] uppercase text-slate-ink/50 dark:text-ivory/40">Avg. attendance rate</p><p className="font-display text-2xl mt-1 text-sage">89%</p></div>
        <div className="card p-5"><p className="font-mono text-[10px] uppercase text-slate-ink/50 dark:text-ivory/40">Avg. satisfaction</p><p className="font-display text-2xl mt-1 text-gold">4.6 / 5</p></div>
        <div className="card p-5"><p className="font-mono text-[10px] uppercase text-slate-ink/50 dark:text-ivory/40">Budget adherence</p><p className="font-display text-2xl mt-1">94%</p></div>
      </div>
    </div>
  )
}

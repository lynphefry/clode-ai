import { useState, useRef, useEffect } from 'react'
import api from '../api/axios'

export default function Chatbot() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([
    { role: 'agent', text: "Hi, I'm the Ensemble concierge — routing to whichever agent your event needs. Ask me about venues, budget, vendors, or your guest list." }
  ])
  const [input, setInput] = useState('')
  const [sending, setSending] = useState(false)
  const endRef = useRef(null)

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [messages, open])

  const send = async (e) => {
    e.preventDefault()
    if (!input.trim() || sending) return
    const text = input.trim()
    setMessages(m => [...m, { role: 'user', text }])
    setInput('')
    setSending(true)
    try {
      const { data } = await api.post('/chatbot/message', { message: text })
      setMessages(m => [...m, { role: 'agent', text: data.reply, agent: data.agent }])
    } catch {
      setMessages(m => [...m, { role: 'agent', text: "I couldn't reach the agent network just now — please try again in a moment." }])
    } finally {
      setSending(false)
    }
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {open && (
        <div className="mb-4 w-80 sm:w-96 h-[26rem] card shadow-2xl flex flex-col overflow-hidden">
          <div className="px-4 py-3 border-b border-ivory-line dark:border-ink-line flex items-center justify-between bg-slate-ink dark:bg-gold text-ivory dark:text-ink">
            <p className="font-display text-sm">Concierge Agent</p>
            <button onClick={() => setOpen(false)} className="opacity-80 hover:opacity-100">✕</button>
          </div>
          <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3 text-sm">
            {messages.map((m, i) => (
              <div key={i} className={`max-w-[85%] ${m.role === 'user' ? 'ml-auto text-right' : ''}`}>
                {m.agent && <p className="font-mono text-[10px] uppercase tracking-wider text-gold mb-1">{m.agent}</p>}
                <p className={`inline-block px-3 py-2 rounded-2xl ${m.role === 'user' ? 'bg-slate-ink text-ivory dark:bg-gold dark:text-ink' : 'bg-ivory-soft dark:bg-ink-soft'}`}>
                  {m.text}
                </p>
              </div>
            ))}
            <div ref={endRef} />
          </div>
          <form onSubmit={send} className="p-3 border-t border-ivory-line dark:border-ink-line flex gap-2">
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="Ask about your event..."
              className="flex-1 bg-transparent border border-ivory-line dark:border-ink-line rounded-full px-4 py-2 text-sm focus:outline-none focus:border-gold"
            />
            <button type="submit" disabled={sending} className="btn-primary !px-4 !py-2 text-xs">Send</button>
          </form>
        </div>
      )}
      <button
        onClick={() => setOpen(o => !o)}
        className="h-14 w-14 rounded-full bg-slate-ink dark:bg-gold text-ivory dark:text-ink shadow-glow flex items-center justify-center hover:scale-105 transition"
        aria-label="Open chatbot"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
      </button>
    </div>
  )
}

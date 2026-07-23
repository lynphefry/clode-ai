import { Link, NavLink, useNavigate } from 'react-router-dom'
import ThemeToggle from './ThemeToggle'
import { useAuth } from '../context/AuthContext'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/pricing', label: 'Pricing' },
]

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-ivory/80 dark:bg-ink/80 border-b border-ivory-line dark:border-ink-line">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="font-display text-xl font-semibold tracking-tight">
          Ensemble<span className="text-gold">.</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) =>
                `text-sm font-medium transition ${isActive ? 'text-gold' : 'text-slate-ink/70 dark:text-ivory/70 hover:text-gold'}`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          {user ? (
            <>
              <button onClick={() => navigate('/dashboard')} className="btn-outline !px-4 !py-2 text-xs">
                Dashboard
              </button>
              <button onClick={() => { logout(); navigate('/') }} className="btn-primary !px-4 !py-2 text-xs">
                Sign out
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn-outline !px-4 !py-2 text-xs">Sign in</Link>
              <Link to="/register" className="btn-primary !px-4 !py-2 text-xs">Get started</Link>
            </>
          )}
        </div>
      </div>
    </header>
  )
}

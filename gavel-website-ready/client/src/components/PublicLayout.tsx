import { Link, NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '@/lib/auth';

const NAV = [
  { to: '/', label: 'Overview' },
  { to: '/about', label: 'Philosophy' },
  { to: '/features', label: 'Tools' },
  { to: '/ethics', label: 'Ethics' },
];

export default function PublicLayout() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-40 backdrop-blur-md bg-ink-950/70 border-b border-ink-800/80">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group">
            <Mark />
            <div>
              <div className="font-display text-lg leading-none tracking-wide">GAVEL</div>
              <div className="text-[9px] uppercase tracking-widest2 text-ink-300 leading-none mt-1">
                Competitive Diplomacy OS
              </div>
            </div>
          </Link>
          <nav className="hidden md:flex items-center gap-1">
            {NAV.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                end={n.to === '/'}
                className={({ isActive }) =>
                  `px-3.5 py-2 text-sm rounded-md transition-colors ${
                    isActive ? 'text-champagne-200' : 'text-ink-300 hover:text-ivory'
                  }`
                }
              >
                {n.label}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link
              to={user ? '/app' : '/login'}
              className="hidden sm:inline-flex items-center gap-2 rounded-md border border-champagne-400/30 px-4 py-2 text-sm text-champagne-100 hover:bg-champagne-900/20 transition-colors"
            >
              {user ? 'Open Command Center' : 'Sign in'}
            </Link>
            <Link
              to={user ? '/app' : '/login'}
              className="inline-flex items-center gap-2 rounded-md bg-gradient-to-b from-champagne-200 to-champagne-500 text-ink-950 px-4 py-2 text-sm font-medium shadow-gold hover:from-champagne-100 hover:to-champagne-400 transition-colors"
            >
              Enter
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-ink-800/80 mt-24">
        <div className="max-w-7xl mx-auto px-6 py-10 grid md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-3"><Mark /><span className="font-display text-lg">GAVEL</span></div>
            <p className="mt-3 text-xs text-ink-300 leading-relaxed max-w-xs">
              An AI command center for serious Model UN delegates. Mentor, not ghostwriter.
            </p>
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-widest2 text-ink-400 mb-3">Platform</div>
            <ul className="space-y-2 text-sm text-ink-300">
              <li><Link to="/features" className="hover:text-ivory">Tools</Link></li>
              <li><Link to="/about" className="hover:text-ivory">Philosophy</Link></li>
              <li><Link to="/ethics" className="hover:text-ivory">Responsible AI</Link></li>
            </ul>
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-widest2 text-ink-400 mb-3">A reminder</div>
            <p className="text-xs text-ink-300 leading-relaxed">
              GAVEL is a training tool. It is not the United Nations and not legal advice. Verify
              all current geopolitical claims against primary sources before debate.
            </p>
          </div>
        </div>
        <div className="border-t border-ink-800/80">
          <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between text-xs text-ink-400">
            <div>© {new Date().getFullYear()} GAVEL. All rights reserved.</div>
            <div className="font-mono tracking-wider2">v0.1.0 · MVP</div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function Mark() {
  return (
    <svg width="28" height="28" viewBox="0 0 64 64" className="text-champagne-300">
      <path d="M14 20 L34 14 L50 30 L30 36 Z" stroke="currentColor" strokeWidth="2.5" fill="none" />
      <path d="M30 36 L24 50" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M14 50 L34 44" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="50" cy="30" r="2.2" fill="currentColor" />
    </svg>
  );
}

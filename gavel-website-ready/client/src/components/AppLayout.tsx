import { Link, NavLink, Navigate, Outlet, useLocation } from 'react-router-dom';
import { LayoutDashboard, LogOut, ChevronRight, Radio } from 'lucide-react';
import { TOOLS } from '@/lib/tools';
import { useAuth } from '@/lib/auth';

export default function AppLayout() {
  const { user, signOut } = useAuth();
  const location = useLocation();

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  const live = TOOLS.filter((t) => t.status === 'live');
  const soon = TOOLS.filter((t) => t.status === 'soon');

  return (
    <div className="min-h-screen flex">
      {/* Sidebar */}
      <aside className="hidden lg:flex w-[260px] flex-col border-r border-ink-800/80 bg-ink-950/70 backdrop-blur-md">
        <Link to="/" className="h-16 px-5 flex items-center gap-3 border-b border-ink-800/80">
          <Mark />
          <div>
            <div className="font-display text-base leading-none">GAVEL</div>
            <div className="text-[9px] uppercase tracking-widest2 text-ink-300 leading-none mt-1">
              Command Center
            </div>
          </div>
        </Link>

        <div className="px-3 py-4 overflow-y-auto flex-1">
          <NavSection label="General">
            <SideLink to="/app" icon={<LayoutDashboard className="h-4 w-4" />} end>
              Dashboard
            </SideLink>
          </NavSection>

          <NavSection label="Live Tools">
            {live.map((t) => (
              <SideLink key={t.slug} to={t.path} icon={<t.Icon className="h-4 w-4" />}>
                {t.name}
              </SideLink>
            ))}
          </NavSection>

          <NavSection label="Coming Next">
            {soon.map((t) => (
              <div
                key={t.slug}
                className="flex items-center justify-between gap-2 px-3 py-2 rounded-md text-sm text-ink-400 cursor-not-allowed"
                title="In design"
              >
                <span className="flex items-center gap-2.5">
                  <t.Icon className="h-4 w-4" />
                  {t.name}
                </span>
                <span className="text-[9px] uppercase tracking-widest2 text-champagne-700">Soon</span>
              </div>
            ))}
          </NavSection>
        </div>

        <div className="border-t border-ink-800/80 p-4">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-full bg-gradient-to-br from-champagne-300 to-champagne-700 flex items-center justify-center text-ink-950 font-display text-sm">
              {user.displayName.slice(0, 1).toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm text-ivory truncate">{user.displayName}</div>
              <div className="text-[10px] text-ink-300 truncate">{user.email}</div>
            </div>
            <button
              onClick={signOut}
              title="Sign out"
              className="text-ink-300 hover:text-red-300 transition-colors"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="h-16 border-b border-ink-800/80 px-6 flex items-center justify-between bg-ink-950/60 backdrop-blur-md sticky top-0 z-30">
          <div className="flex items-center gap-2 text-xs text-ink-300">
            <Radio className="h-3.5 w-3.5 text-emerald-400" />
            <span className="font-mono uppercase tracking-widest2">Session live</span>
          </div>
          <div className="hidden md:flex items-center gap-3 text-[11px] uppercase tracking-widest2 text-ink-400">
            <span className="font-mono">{new Date().toUTCString().slice(5, 22)} UTC</span>
            <span className="h-1 w-1 rounded-full bg-champagne-500" />
            <span>Mentor mode</span>
          </div>
        </header>
        <main className="flex-1 p-6 lg:p-10 max-w-7xl w-full">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

function NavSection({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="mb-5">
      <div className="px-3 mb-2 text-[10px] uppercase tracking-widest2 text-ink-400">{label}</div>
      <div className="space-y-0.5">{children}</div>
    </div>
  );
}

function SideLink({ to, icon, end, children }: any) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        `group flex items-center justify-between gap-2 px-3 py-2 rounded-md text-sm transition-colors ${
          isActive ? 'bg-champagne-900/20 text-champagne-100 border border-champagne-400/20' : 'text-ink-300 hover:text-ivory hover:bg-ink-900/60 border border-transparent'
        }`
      }
    >
      <span className="flex items-center gap-2.5">
        {icon}
        {children}
      </span>
      <ChevronRight className="h-3 w-3 opacity-0 group-hover:opacity-60 transition-opacity" />
    </NavLink>
  );
}

function Mark() {
  return (
    <svg width="26" height="26" viewBox="0 0 64 64" className="text-champagne-300">
      <path d="M14 20 L34 14 L50 30 L30 36 Z" stroke="currentColor" strokeWidth="2.5" fill="none" />
      <path d="M30 36 L24 50" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M14 50 L34 44" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="50" cy="30" r="2.2" fill="currentColor" />
    </svg>
  );
}

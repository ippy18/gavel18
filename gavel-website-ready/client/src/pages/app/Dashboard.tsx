import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Trophy } from 'lucide-react';
import { Eyebrow, GoldRule, Card, Badge, FadeIn } from '@/components/Primitives';
import { TOOLS } from '@/lib/tools';
import { useAuth } from '@/lib/auth';
import { useHistory } from '@/lib/history';
import { EmptyState } from '@/components/States';

export default function Dashboard() {
  const { user } = useAuth();
  const { rows, remove } = useHistory();
  const live = TOOLS.filter((t) => t.status === 'live');

  return (
    <div className="space-y-12">
      {/* Hero */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
        <div>
          <Eyebrow>Command Center</Eyebrow>
          <h1 className="mt-4 font-display text-4xl md:text-5xl leading-tight">
            Good evening, <span className="italic gold-text">{user?.displayName?.split(' ')[0] || 'delegate'}</span>.
          </h1>
          <p className="mt-3 text-ink-300 max-w-xl leading-relaxed">
            Open a tool to begin a session, or revisit a previous analysis. Every output is saved
            locally to your device until cloud sync is enabled.
          </p>
        </div>
        <div className="flex gap-3">
          <Link
            to="/app/intel"
            className="inline-flex items-center gap-2 rounded-md border border-champagne-400/30 px-4 py-2.5 text-sm text-champagne-100 hover:bg-champagne-900/20"
          >
            Start a brief <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            to="/app/speech"
            className="inline-flex items-center gap-2 rounded-md bg-gradient-to-b from-champagne-200 to-champagne-500 text-ink-950 px-4 py-2.5 text-sm font-medium shadow-gold hover:from-champagne-100 hover:to-champagne-400"
          >
            Analyze a speech
          </Link>
        </div>
      </div>

      <GoldRule />

      {/* Quick launch */}
      <section>
        <div className="flex items-baseline justify-between mb-5">
          <h2 className="font-display text-2xl">Quick launch</h2>
          <Link to="/features" className="text-xs text-ink-300 hover:text-champagne-200">
            View all tools →
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {live.map((t, i) => (
            <FadeIn key={t.slug} delay={i * 0.04}>
              <Link
                to={t.path}
                className="group block glass rounded-xl p-5 hover:shadow-gold transition-shadow"
              >
                <div className="flex items-start justify-between">
                  <div className="h-9 w-9 rounded-md border border-champagne-400/30 bg-champagne-900/20 flex items-center justify-center text-champagne-200">
                    <t.Icon className="h-4 w-4" />
                  </div>
                  <ArrowRight className="h-3.5 w-3.5 text-ink-400 group-hover:text-champagne-200 transition-colors" />
                </div>
                <div className="mt-4 font-display text-base text-ivory">{t.name}</div>
                <div className="text-[11px] uppercase tracking-widest2 text-champagne-300 mt-1">{t.tagline}</div>
              </Link>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Two-up: Recent analyses + Award pathway */}
      <section className="grid lg:grid-cols-[1.4fr_1fr] gap-6">
        <Card>
          <div className="flex items-baseline justify-between mb-4">
            <div>
              <div className="text-[10px] uppercase tracking-widest2 text-champagne-300">Recent Analyses</div>
              <div className="font-display text-xl mt-1">Your last sessions</div>
            </div>
            {rows.length > 0 && <Badge>{rows.length} saved</Badge>}
          </div>
          {rows.length === 0 ? (
            <EmptyState
              title="No analyses yet"
              body="Run any tool and your output will appear here for quick recall."
            />
          ) : (
            <ul className="divide-y divide-ink-800">
              {rows.slice(0, 6).map((r) => (
                <li key={r.id} className="py-3 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] uppercase tracking-widest2 text-champagne-300">
                        {r.toolLabel}
                      </span>
                      <span className="text-[10px] text-ink-400">
                        · {new Date(r.createdAt).toLocaleString()}
                      </span>
                    </div>
                    <div className="text-sm text-ivory truncate">{r.title}</div>
                  </div>
                  <button
                    onClick={() => remove(r.id)}
                    className="text-[11px] text-ink-400 hover:text-red-300"
                  >
                    Delete
                  </button>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card>
          <div className="text-[10px] uppercase tracking-widest2 text-champagne-300 flex items-center gap-2">
            <Trophy className="h-3 w-3" /> Award Pathway
          </div>
          <div className="font-display text-xl mt-1">Trajectory snapshot</div>
          <div className="mt-6">
            <div className="font-display text-4xl gold-text italic">Verbal Mention</div>
            <p className="text-sm text-ink-300 mt-3 leading-relaxed">
              Placeholder until the Award Pathway Tracker is wired in. Once enabled, this card
              will reflect your current trajectory based on logged behaviors across conferences.
            </p>
          </div>
          <div className="mt-6 rounded-md border border-champagne-400/20 bg-champagne-900/10 p-4 flex items-start gap-3">
            <Sparkles className="h-4 w-4 text-champagne-300 mt-0.5" />
            <div className="text-xs text-ink-300 leading-relaxed">
              <span className="text-ivory">Today's drill:</span> open the Chair Vision tool and
              log how the dais saw you in your last committee. Use the three suggested moves to
              shape your next opening speech.
            </div>
          </div>
        </Card>
      </section>

      {/* Conference Mode preview */}
      <section>
        <Card className="border-champagne-400/15">
          <div className="grid md:grid-cols-[1fr_auto] gap-6 items-center">
            <div>
              <div className="text-[10px] uppercase tracking-widest2 text-champagne-300">Conference Mode</div>
              <div className="font-display text-2xl mt-2">Run an active committee from inside GAVEL</div>
              <p className="text-sm text-ink-300 mt-3 leading-relaxed max-w-xl">
                Create a live session: track speeches, motions, allies and rivals, and ask GAVEL
                for the next move. The plumbing is in place — the dashboard ships next.
              </p>
            </div>
            <Link
              to="/app/conference"
              className="inline-flex items-center gap-2 rounded-md border border-champagne-400/30 px-5 py-3 text-sm text-champagne-100 hover:bg-champagne-900/20"
            >
              Preview <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </Card>
      </section>
    </div>
  );
}

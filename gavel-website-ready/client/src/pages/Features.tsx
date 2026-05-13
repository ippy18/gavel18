import { Link } from 'react-router-dom';
import { Eyebrow, GoldRule, Card, Badge } from '@/components/Primitives';
import { TOOLS } from '@/lib/tools';

export default function Features() {
  const groups = [
    { id: 'speak', label: 'Speak' },
    { id: 'research', label: 'Research' },
    { id: 'strategy', label: 'Strategy' },
    { id: 'crisis', label: 'Crisis' },
    { id: 'meta', label: 'Meta-skills' },
  ];
  return (
    <div className="max-w-7xl mx-auto px-6 py-24">
      <Eyebrow>The Toolkit</Eyebrow>
      <h1 className="mt-6 font-display text-5xl md:text-6xl leading-tight">
        Every tool, <span className="italic gold-text">on one bench.</span>
      </h1>
      <p className="mt-4 max-w-2xl text-ink-300 leading-relaxed">
        Twelve tools across speaking, research, negotiation, crisis, and meta-skills. Eight live
        today. The rest follow the same architecture and ship next.
      </p>
      <GoldRule className="mt-8" />

      {groups.map((g) => {
        const items = TOOLS.filter((t) => t.category === g.id);
        if (!items.length) return null;
        return (
          <section key={g.id} className="mt-16">
            <div className="flex items-baseline justify-between mb-6">
              <h2 className="font-display text-2xl text-ivory">{g.label}</h2>
              <span className="text-[11px] uppercase tracking-widest2 text-ink-400">{items.length} tools</span>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {items.map((t) => (
                <Card key={t.slug} className="h-full">
                  <div className="flex items-start justify-between">
                    <div className="h-10 w-10 rounded-md border border-champagne-400/30 bg-champagne-900/20 flex items-center justify-center text-champagne-200">
                      <t.Icon className="h-4 w-4" />
                    </div>
                    {t.status === 'soon' ? <Badge>Soon</Badge> : <Badge tone="gold">Live</Badge>}
                  </div>
                  <div className="mt-4 font-display text-lg">{t.name}</div>
                  <div className="text-[12px] uppercase tracking-widest2 text-champagne-300 mt-1">{t.tagline}</div>
                  <p className="text-sm text-ink-300 leading-relaxed mt-3">{t.description}</p>
                  {t.status === 'live' && (
                    <Link
                      to={t.path}
                      className="mt-5 inline-flex text-xs text-champagne-200 hover:text-ivory"
                    >
                      Open tool →
                    </Link>
                  )}
                </Card>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}

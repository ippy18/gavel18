import { Link } from 'react-router-dom';
import { ArrowLeft, Sparkles } from 'lucide-react';
import { Eyebrow, GoldRule, Button, Card } from '@/components/Primitives';

export default function ComingSoon({ name }: { name: string }) {
  return (
    <div className="max-w-3xl">
      <Eyebrow>Roadmap</Eyebrow>
      <h1 className="mt-4 font-display text-4xl md:text-5xl text-ivory leading-tight">{name}</h1>
      <p className="mt-3 text-ink-300 leading-relaxed max-w-2xl">
        This module is scheduled in the next release of GAVEL. The prompt architecture is designed,
        the validator schema is drafted, and the UI shell is ready. We ship it after the eight
        flagship tools are battle-tested on real committees.
      </p>
      <GoldRule className="mt-6" />

      <Card className="mt-8" glow>
        <div className="flex items-start gap-4">
          <div className="h-10 w-10 rounded-full border border-champagne-400/30 bg-champagne-900/30 flex items-center justify-center text-champagne-200">
            <Sparkles className="h-4 w-4" />
          </div>
          <div className="flex-1">
            <div className="text-[10px] uppercase tracking-widest2 text-champagne-300">Why this tool exists</div>
            <p className="text-sm text-ink-200 mt-2 leading-relaxed">
              Every GAVEL module is built on the same principle: <span className="text-champagne-200">mentor, not ghostwriter.</span>{' '}
              When this releases, it will follow the same discipline — scored, source-aware, and
              designed to make you sharper, not lazier.
            </p>
            <div className="mt-5 flex gap-3">
              <Link to="/app">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="h-4 w-4" /> Back to dashboard
                </Button>
              </Link>
              <Link to="/features">
                <Button variant="dark" size="sm">
                  View full feature roadmap
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}

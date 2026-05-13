import { ReactNode } from 'react';
import { Card } from './Primitives';

export function OutputCard({
  title,
  subtitle,
  children,
  right,
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
  right?: ReactNode;
}) {
  return (
    <Card className="mb-5">
      <div className="flex items-start justify-between gap-4 mb-4">
        <div>
          <div className="text-[10px] uppercase tracking-widest2 text-champagne-300">{title}</div>
          {subtitle && <div className="text-sm text-ivory mt-1">{subtitle}</div>}
        </div>
        {right}
      </div>
      {children}
    </Card>
  );
}

export function BulletList({ items, tone = 'default' }: { items: string[]; tone?: 'default' | 'warn' | 'good' }) {
  if (!items?.length) return <div className="text-sm text-ink-400 italic">None flagged.</div>;
  const colors: Record<string, string> = {
    default: 'text-ink-300',
    warn: 'text-amber-200',
    good: 'text-emerald-200',
  };
  const dots: Record<string, string> = {
    default: 'bg-champagne-400/60',
    warn: 'bg-amber-400/70',
    good: 'bg-emerald-400/70',
  };
  return (
    <ul className="space-y-2.5">
      {items.map((it, i) => (
        <li key={i} className="flex gap-3 text-sm leading-relaxed">
          <span className={`mt-2 h-1 w-1 rounded-full ${dots[tone]} shrink-0`} />
          <span className={colors[tone]}>{it}</span>
        </li>
      ))}
    </ul>
  );
}

export function KVList({ items, keyClass = 'text-champagne-200', valClass = 'text-ink-300' }: {
  items: { k: string; v: string }[]; keyClass?: string; valClass?: string;
}) {
  if (!items?.length) return <div className="text-sm text-ink-400 italic">None.</div>;
  return (
    <dl className="divide-y divide-ink-800">
      {items.map((it, i) => (
        <div key={i} className="py-3 grid grid-cols-[180px_1fr] gap-4 text-sm">
          <dt className={`font-medium ${keyClass}`}>{it.k}</dt>
          <dd className={valClass + ' leading-relaxed'}>{it.v}</dd>
        </div>
      ))}
    </dl>
  );
}

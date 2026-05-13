import { useState } from 'react';
import { Network, MessageSquare, AlertTriangle } from 'lucide-react';
import ToolShell from '@/components/ToolShell';
import { Field, TextInput, TextArea, SelectInput, Button, Card, Badge } from '@/components/Primitives';
import { OutputCard, BulletList } from '@/components/Output';
import { LoadingState, EmptyState, ErrorState, DegradedNotice } from '@/components/States';
import { runTool } from '@/lib/api';
import { useHistory } from '@/lib/history';

type BlocOutput = {
  likely_blocs: {
    name: string; members: string[]; core_position: string;
    your_fit: 'core' | 'aligned' | 'peripheral' | 'opposed';
  }[];
  swing_countries: { country: string; why_swing: string }[];
  rivals: { country: string; conflict_point: string }[];
  first_five_to_approach: { delegate: string; opening_line: string; goal: string }[];
  influence_strategy: string[];
  visibility_tactics: string[];
  bad_bloc_warnings: string[];
  exit_strategy: string;
  uncertainty_flags: string[];
};

const CIRCUITS = ['American', 'THIMUN', 'Harvard / HMUN-style', 'Indian', 'European', 'International'];

const FIT_TONES: Record<string, 'gold' | 'green' | 'amber' | 'red'> = {
  core: 'gold', aligned: 'green', peripheral: 'amber', opposed: 'red',
};

export default function BlocStrategy() {
  const [committee, setCommittee] = useState('');
  const [topic, setTopic] = useState('');
  const [country, setCountry] = useState('');
  const [circuit, setCircuit] = useState('American');
  const [countryList, setCountryList] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<BlocOutput | null>(null);
  const [degraded, setDegraded] = useState<{ on: boolean; reason?: string }>({ on: false });

  const { save } = useHistory();

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true); setError(null); setData(null); setDegraded({ on: false });
    const res = await runTool<BlocOutput>('bloc', { committee, topic, country, circuit, countryList });
    setLoading(false);
    if (!res.ok) { setError(res.error); return; }
    setData(res.data);
    setDegraded({ on: !!res.degraded, reason: res.reason });
    if (!res.degraded) save({
      tool: 'bloc', toolLabel: 'Bloc Strategy',
      title: `${country || 'Bloc plan'} — ${topic || committee}`,
      input: { committee, topic, country, circuit, countryList },
      output: res.data,
    });
  }

  return (
    <ToolShell
      eyebrow="Tool · Strategy"
      title="Bloc Strategy Builder"
      intro="The negotiation terrain, mapped. Likely blocs, swing countries, rivals, the first five delegates to approach with their opening lines, and how to gain influence without dominating the room."
      form={
        <form onSubmit={submit} className="space-y-4">
          <Field label="Committee" required>
            <TextInput value={committee} onChange={(e) => setCommittee(e.target.value)} required />
          </Field>
          <Field label="Topic" required>
            <TextInput value={topic} onChange={(e) => setTopic(e.target.value)} required />
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Your country / role" required>
              <TextInput value={country} onChange={(e) => setCountry(e.target.value)} required />
            </Field>
            <Field label="Circuit">
              <SelectInput value={circuit} onChange={(e) => setCircuit(e.target.value)}>
                {CIRCUITS.map((c) => <option key={c} value={c}>{c}</option>)}
              </SelectInput>
            </Field>
          </div>
          <Field label="Committee roster" hint="optional · comma-separated">
            <TextArea
              value={countryList} onChange={(e) => setCountryList(e.target.value)}
              placeholder="Brazil, Argentina, Egypt, Kenya, India, Indonesia…"
              className="min-h-[90px]"
            />
          </Field>
          <Button type="submit" size="lg" className="w-full" disabled={loading}>
            <Network className="h-4 w-4" /> {loading ? 'Mapping…' : 'Build bloc plan'}
          </Button>
        </form>
      }
      output={
        loading ? <LoadingState label="Mapping the room…" />
        : error ? <ErrorState message={error} />
        : !data ? <EmptyState title="No plan yet" body="Enter committee, topic, and your role to receive a full bloc-negotiation map." />
        : <BlocView data={data} degraded={degraded} />
      }
    />
  );
}

function BlocView({ data, degraded }: { data: BlocOutput; degraded: { on: boolean; reason?: string } }) {
  return (
    <div>
      {degraded.on && <div className="mb-4"><DegradedNotice reason={degraded.reason} /></div>}

      {data.likely_blocs.length > 0 && (
        <OutputCard title="Likely blocs" subtitle="Coalitions you'll see form in the first unmod">
          <div className="space-y-3">
            {data.likely_blocs.map((b, i) => (
              <div key={i} className="rounded-lg border border-ink-700 bg-ink-900/40 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-sm text-ivory font-medium">{b.name}</div>
                    <div className="text-xs text-ink-300 mt-1">{b.members.join(' · ')}</div>
                  </div>
                  <Badge tone={FIT_TONES[b.your_fit]}>{b.your_fit.replace('_', ' ')}</Badge>
                </div>
                <p className="text-xs text-ink-300 mt-3 leading-relaxed">{b.core_position}</p>
              </div>
            ))}
          </div>
        </OutputCard>
      )}

      {data.first_five_to_approach.length > 0 && (
        <OutputCard title="First five to approach" subtitle="In order. Each line under 25 words.">
          <ol className="space-y-4">
            {data.first_five_to_approach.map((d, i) => (
              <li key={i} className="flex gap-4">
                <span className="font-display text-3xl text-champagne-300/50 leading-none w-10">{String(i + 1).padStart(2, '0')}</span>
                <div className="flex-1">
                  <div className="text-sm text-ivory font-medium">{d.delegate}</div>
                  <div className="mt-2 rounded-md border border-champagne-400/20 bg-champagne-900/15 p-3 flex gap-2">
                    <MessageSquare className="h-3.5 w-3.5 text-champagne-300 mt-1 shrink-0" />
                    <div className="text-xs italic text-champagne-100 leading-relaxed">"{d.opening_line}"</div>
                  </div>
                  <div className="text-[11px] text-ink-400 mt-2">Goal · {d.goal}</div>
                </div>
              </li>
            ))}
          </ol>
        </OutputCard>
      )}

      <div className="grid md:grid-cols-2 gap-5">
        {data.swing_countries.length > 0 && (
          <OutputCard title="Swing countries">
            <div className="space-y-2.5">
              {data.swing_countries.map((s, i) => (
                <div key={i}>
                  <div className="text-sm text-ivory">{s.country}</div>
                  <div className="text-xs text-ink-300 mt-0.5 leading-relaxed">{s.why_swing}</div>
                </div>
              ))}
            </div>
          </OutputCard>
        )}
        {data.rivals.length > 0 && (
          <OutputCard title="Rivals">
            <div className="space-y-2.5">
              {data.rivals.map((r, i) => (
                <div key={i}>
                  <div className="text-sm text-ivory">{r.country}</div>
                  <div className="text-xs text-ink-300 mt-0.5 leading-relaxed">{r.conflict_point}</div>
                </div>
              ))}
            </div>
          </OutputCard>
        )}
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        <OutputCard title="Influence strategy"><BulletList items={data.influence_strategy} tone="good" /></OutputCard>
        <OutputCard title="Visibility tactics" subtitle="Seen by the chair without ego-tripping"><BulletList items={data.visibility_tactics} /></OutputCard>
      </div>

      <OutputCard title="Bad bloc warnings" subtitle="Rookie mistakes that cost awards"><BulletList items={data.bad_bloc_warnings} tone="warn" /></OutputCard>

      {data.exit_strategy && (
        <Card className="mb-5">
          <div className="text-[10px] uppercase tracking-widest2 text-champagne-300 mb-2">Exit strategy</div>
          <p className="text-sm text-ink-200 leading-relaxed">{data.exit_strategy}</p>
        </Card>
      )}

      {data.uncertainty_flags.length > 0 && (
        <div className="rounded-xl border border-amber-500/30 bg-amber-950/20 p-5">
          <div className="flex items-start gap-3">
            <AlertTriangle className="h-4 w-4 text-amber-300 mt-1" />
            <div>
              <div className="text-xs uppercase tracking-widest2 text-amber-200">Verify before committee</div>
              <ul className="mt-2 space-y-1.5">
                {data.uncertainty_flags.map((f, i) => <li key={i} className="text-xs text-amber-100/90 leading-relaxed">• {f}</li>)}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

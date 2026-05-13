import { useState } from 'react';
import { BookOpen, AlertTriangle, Database } from 'lucide-react';
import ToolShell from '@/components/ToolShell';
import { Field, TextInput, TextArea, SelectInput, Button, Card, Badge } from '@/components/Primitives';
import { OutputCard, BulletList } from '@/components/Output';
import { LoadingState, EmptyState, ErrorState, DegradedNotice } from '@/components/States';
import { runTool } from '@/lib/api';
import { useHistory } from '@/lib/history';

type ResearchOutput = {
  research_checklist: { item: string; priority: 'high' | 'medium' | 'low' }[];
  key_terms: { term: string; why: string }[];
  country_policy_questions: string[];
  statistics_to_find: { statistic: string; suggested_source_type: string }[];
  speeches_to_prepare: { moment: string; angle: string }[];
  ally_opponent_map: { likely_allies: string[]; likely_opponents: string[]; wildcards: string[] };
  possible_clauses: { idea: string; realism_note: string }[];
  research_gaps: string[];
  uncertainty_flags: string[];
};

const CIRCUITS = ['American', 'THIMUN', 'Harvard / HMUN-style', 'Indian', 'European', 'International'];
const PRIORITY_TONES: Record<string, 'red' | 'amber' | 'neutral'> = { high: 'red', medium: 'amber', low: 'neutral' };

export default function ResearchOrganizer() {
  const [committee, setCommittee] = useState('');
  const [country, setCountry] = useState('');
  const [topic, setTopic] = useState('');
  const [circuit, setCircuit] = useState('American');
  const [background, setBackground] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<ResearchOutput | null>(null);
  const [degraded, setDegraded] = useState<{ on: boolean; reason?: string }>({ on: false });

  const { save } = useHistory();

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true); setError(null); setData(null); setDegraded({ on: false });
    const res = await runTool<ResearchOutput>('research', { committee, country, topic, circuit, background });
    setLoading(false);
    if (!res.ok) { setError(res.error); return; }
    setData(res.data); setDegraded({ on: !!res.degraded, reason: res.reason });
    if (!res.degraded) save({
      tool: 'research', toolLabel: 'Research Organizer',
      title: `${country || 'Research plan'} — ${topic || committee}`,
      input: { committee, country, topic, circuit, background },
      output: res.data,
    });
  }

  return (
    <ToolShell
      eyebrow="Tool · Research"
      title="Research Organizer"
      intro="Turn a topic and a background guide into a structured research plan. Checklists with priorities, key terms, statistics to find with source-types, speeches to prepare, an honest ally/opponent map, and your research gaps."
      form={
        <form onSubmit={submit} className="space-y-4">
          <Field label="Committee" required><TextInput value={committee} onChange={(e) => setCommittee(e.target.value)} required /></Field>
          <Field label="Topic" required><TextInput value={topic} onChange={(e) => setTopic(e.target.value)} required /></Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Country / Role" required><TextInput value={country} onChange={(e) => setCountry(e.target.value)} required /></Field>
            <Field label="Circuit">
              <SelectInput value={circuit} onChange={(e) => setCircuit(e.target.value)}>
                {CIRCUITS.map((c) => <option key={c} value={c}>{c}</option>)}
              </SelectInput>
            </Field>
          </div>
          <Field label="Background guide / notes" hint="optional — pasting the BG sharpens the plan">
            <TextArea value={background} onChange={(e) => setBackground(e.target.value)} className="min-h-[180px]" placeholder="Paste any portion of the background guide or topic notes." />
          </Field>
          <Button type="submit" size="lg" className="w-full" disabled={loading}>
            <BookOpen className="h-4 w-4" /> {loading ? 'Planning…' : 'Build research plan'}
          </Button>
        </form>
      }
      output={
        loading ? <LoadingState label="Compiling research plan…" />
        : error ? <ErrorState message={error} />
        : !data ? <EmptyState title="No plan yet" body="Add committee, topic, and your role. Paste the background guide if you have it." />
        : <ResearchView data={data} degraded={degraded} />
      }
    />
  );
}

function ResearchView({ data, degraded }: { data: ResearchOutput; degraded: { on: boolean; reason?: string } }) {
  return (
    <div>
      {degraded.on && <div className="mb-4"><DegradedNotice reason={degraded.reason} /></div>}

      {data.research_checklist.length > 0 && (
        <OutputCard title="Research checklist" subtitle="Sorted by execution priority">
          <ul className="space-y-2.5">
            {data.research_checklist.map((c, i) => (
              <li key={i} className="flex items-start gap-3 rounded-lg border border-ink-700 bg-ink-900/40 p-3">
                <Badge tone={PRIORITY_TONES[c.priority]}>{c.priority}</Badge>
                <span className="text-sm text-ink-200 leading-relaxed">{c.item}</span>
              </li>
            ))}
          </ul>
        </OutputCard>
      )}

      {data.key_terms.length > 0 && (
        <OutputCard title="Key terms" subtitle="Vocabulary the dais expects you to own">
          <div className="space-y-3">
            {data.key_terms.map((k, i) => (
              <div key={i}>
                <div className="text-sm text-champagne-200 font-medium">{k.term}</div>
                <div className="text-xs text-ink-300 mt-0.5 leading-relaxed">{k.why}</div>
              </div>
            ))}
          </div>
        </OutputCard>
      )}

      {data.country_policy_questions.length > 0 && (
        <OutputCard title="Country / role policy questions to answer">
          <BulletList items={data.country_policy_questions} />
        </OutputCard>
      )}

      {data.statistics_to_find.length > 0 && (
        <OutputCard title="Statistics to find" subtitle="GAVEL never invents figures — only sources to check">
          <div className="space-y-3">
            {data.statistics_to_find.map((s, i) => (
              <div key={i} className="flex gap-3 rounded-lg border border-champagne-400/15 bg-champagne-900/10 p-3">
                <Database className="h-4 w-4 text-champagne-300 mt-1 shrink-0" />
                <div className="flex-1">
                  <div className="text-sm text-ivory leading-relaxed">{s.statistic}</div>
                  <div className="text-[11px] text-champagne-200 mt-1.5 uppercase tracking-wider">Source · {s.suggested_source_type}</div>
                </div>
              </div>
            ))}
          </div>
        </OutputCard>
      )}

      {data.speeches_to_prepare.length > 0 && (
        <OutputCard title="Speeches to prepare">
          <div className="space-y-3">
            {data.speeches_to_prepare.map((s, i) => (
              <div key={i} className="rounded-lg border border-ink-700 p-3">
                <div className="text-sm text-ivory">{s.moment}</div>
                <div className="text-xs text-ink-300 mt-1 leading-relaxed">{s.angle}</div>
              </div>
            ))}
          </div>
        </OutputCard>
      )}

      <OutputCard title="Ally / opponent map">
        <div className="grid md:grid-cols-3 gap-5">
          <div>
            <div className="text-[10px] uppercase tracking-widest2 text-emerald-300 mb-2">Likely allies</div>
            <BulletList items={data.ally_opponent_map.likely_allies} tone="good" />
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-widest2 text-amber-300 mb-2">Likely opponents</div>
            <BulletList items={data.ally_opponent_map.likely_opponents} tone="warn" />
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-widest2 text-sky-300 mb-2">Wildcards</div>
            <BulletList items={data.ally_opponent_map.wildcards} />
          </div>
        </div>
      </OutputCard>

      {data.possible_clauses.length > 0 && (
        <OutputCard title="Possible clauses" subtitle="Seeds for your working paper — not finished operatives">
          <div className="space-y-3">
            {data.possible_clauses.map((c, i) => (
              <div key={i} className="rounded-lg border border-ink-700 p-3">
                <div className="text-sm text-ink-100">{c.idea}</div>
                <div className="text-xs text-champagne-200 mt-1.5 leading-relaxed">Realism · {c.realism_note}</div>
              </div>
            ))}
          </div>
        </OutputCard>
      )}

      {data.research_gaps.length > 0 && (
        <Card className="mb-5">
          <div className="flex items-start gap-3">
            <AlertTriangle className="h-4 w-4 text-amber-300 mt-1" />
            <div>
              <div className="text-[10px] uppercase tracking-widest2 text-amber-200">Honest research gaps</div>
              <ul className="mt-2 space-y-1.5">
                {data.research_gaps.map((g, i) => <li key={i} className="text-xs text-amber-100/90 leading-relaxed">• {g}</li>)}
              </ul>
            </div>
          </div>
        </Card>
      )}

      {data.uncertainty_flags.length > 0 && (
        <div className="rounded-xl border border-amber-500/30 bg-amber-950/20 p-5">
          <div className="flex items-start gap-3">
            <AlertTriangle className="h-4 w-4 text-amber-300 mt-1" />
            <div>
              <div className="text-xs uppercase tracking-widest2 text-amber-200">Verify before debate</div>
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

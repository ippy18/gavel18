import { useState } from 'react';
import { ScrollText, AlertTriangle } from 'lucide-react';
import ToolShell from '@/components/ToolShell';
import { Field, TextInput, TextArea, SelectInput, Button, Card } from '@/components/Primitives';
import { Meter } from '@/components/Score';
import { OutputCard, BulletList } from '@/components/Output';
import { LoadingState, EmptyState, ErrorState, DegradedNotice } from '@/components/States';
import { runTool } from '@/lib/api';
import { useHistory } from '@/lib/history';

type ResolutionOutput = {
  scores: {
    formatting: number; feasibility: number; specificity: number;
    sovereignty_safety: number; funding_enforcement: number; realism: number;
  };
  formatting_issues: string[];
  sovereignty_concerns: string[];
  funding_enforcement_gaps: string[];
  realism_issues: string[];
  dais_perception: string;
  suggested_strengthening: { clause_excerpt: string; suggestion: string; rationale: string }[];
  questions_to_answer: string[];
  uncertainty_flags: string[];
};

const CLAUSE_TYPES = [
  ['preambular', 'Preambular clause'],
  ['operative', 'Operative clause'],
  ['sub-clause', 'Sub-clause / amendment'],
];

export default function ResolutionCoach() {
  const [committee, setCommittee] = useState('');
  const [topic, setTopic] = useState('');
  const [country, setCountry] = useState('');
  const [clauseType, setClauseType] = useState('operative');
  const [clauseText, setClauseText] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<ResolutionOutput | null>(null);
  const [degraded, setDegraded] = useState<{ on: boolean; reason?: string }>({ on: false });

  const { save } = useHistory();

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!clauseText.trim()) { setError('Paste a clause or operative paragraph.'); return; }
    setLoading(true); setError(null); setData(null); setDegraded({ on: false });
    const res = await runTool<ResolutionOutput>('resolution', { committee, topic, country, clauseType, clauseText });
    setLoading(false);
    if (!res.ok) { setError(res.error); return; }
    setData(res.data); setDegraded({ on: !!res.degraded, reason: res.reason });
    if (!res.degraded) save({
      tool: 'resolution', toolLabel: 'Resolution Coach',
      title: `${clauseType} · ${topic || committee}`,
      input: { committee, topic, country, clauseType, clauseText },
      output: res.data,
    });
  }

  return (
    <ToolShell
      eyebrow="Tool · Speak"
      title="Resolution Coach"
      intro="Defend before you draft. Clause-level critique on formatting, feasibility, sovereignty, funding, and realism. Fragment-level fixes only — never a rewrite."
      form={
        <form onSubmit={submit} className="space-y-4">
          <Field label="Committee" required><TextInput value={committee} onChange={(e) => setCommittee(e.target.value)} required /></Field>
          <Field label="Topic" required><TextInput value={topic} onChange={(e) => setTopic(e.target.value)} required /></Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Country / Role" required><TextInput value={country} onChange={(e) => setCountry(e.target.value)} required /></Field>
            <Field label="Clause type">
              <SelectInput value={clauseType} onChange={(e) => setClauseType(e.target.value)}>
                {CLAUSE_TYPES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
              </SelectInput>
            </Field>
          </div>
          <Field label="Clause text" hint={`${clauseText.length.toLocaleString()} chars`} required>
            <TextArea
              value={clauseText} onChange={(e) => setClauseText(e.target.value)}
              placeholder="Paste a single operative clause or preambular phrase. The narrower the input, the sharper the critique."
              className="min-h-[220px]" required
            />
          </Field>
          <Button type="submit" size="lg" className="w-full" disabled={loading}>
            <ScrollText className="h-4 w-4" /> {loading ? 'Reading…' : 'Critique clause'}
          </Button>
        </form>
      }
      output={
        loading ? <LoadingState label="Reading like a dais member…" />
        : error ? <ErrorState message={error} />
        : !data ? <EmptyState title="No critique yet" body="Paste a single clause to get formatting, sovereignty, funding, and realism flagged in detail." />
        : <ResolutionView data={data} degraded={degraded} />
      }
    />
  );
}

function ResolutionView({ data, degraded }: { data: ResolutionOutput; degraded: { on: boolean; reason?: string } }) {
  const s = data.scores;
  return (
    <div>
      {degraded.on && <div className="mb-4"><DegradedNotice reason={degraded.reason} /></div>}

      <Card className="mb-5" glow>
        <div className="text-[10px] uppercase tracking-widest2 text-champagne-300">Dais perception</div>
        <p className="font-display text-xl text-ivory mt-2 leading-snug">{data.dais_perception}</p>
      </Card>

      <OutputCard title="Score breakdown">
        <div className="grid md:grid-cols-2 gap-x-8 gap-y-5">
          <Meter value={s.formatting} label="Formatting" />
          <Meter value={s.feasibility} label="Feasibility" />
          <Meter value={s.specificity} label="Specificity" />
          <Meter value={s.sovereignty_safety} label="Sovereignty safety" />
          <Meter value={s.funding_enforcement} label="Funding & enforcement" />
          <Meter value={s.realism} label="Realism" />
        </div>
      </OutputCard>

      {data.formatting_issues.length > 0 && (
        <OutputCard title="Formatting issues" subtitle="What a dais will mark up in red"><BulletList items={data.formatting_issues} tone="warn" /></OutputCard>
      )}
      {data.sovereignty_concerns.length > 0 && (
        <OutputCard title="Sovereignty concerns"><BulletList items={data.sovereignty_concerns} tone="warn" /></OutputCard>
      )}
      {data.funding_enforcement_gaps.length > 0 && (
        <OutputCard title="Funding & enforcement gaps"><BulletList items={data.funding_enforcement_gaps} tone="warn" /></OutputCard>
      )}
      {data.realism_issues.length > 0 && (
        <OutputCard title="Realism issues"><BulletList items={data.realism_issues} tone="warn" /></OutputCard>
      )}

      {data.suggested_strengthening.length > 0 && (
        <OutputCard title="Suggested strengthening" subtitle="Fragment-level fixes — your clause stays yours">
          <div className="space-y-4">
            {data.suggested_strengthening.map((s, i) => (
              <div key={i} className="rounded-lg border border-ink-700 p-4">
                <div className="text-[10px] uppercase tracking-widest2 text-ink-400 mb-1">Clause excerpt</div>
                <div className="text-sm text-ink-200 italic">"{s.clause_excerpt}"</div>
                <div className="mt-3 rounded-md border border-champagne-400/20 bg-champagne-900/15 p-3">
                  <div className="text-[10px] uppercase tracking-widest2 text-champagne-300 mb-1">Suggestion</div>
                  <div className="text-sm text-champagne-100 leading-relaxed">{s.suggestion}</div>
                </div>
                <div className="text-xs text-ink-300 mt-3 leading-relaxed">{s.rationale}</div>
              </div>
            ))}
          </div>
        </OutputCard>
      )}

      {data.questions_to_answer.length > 0 && (
        <OutputCard title="Questions to answer before defending this">
          <BulletList items={data.questions_to_answer} />
        </OutputCard>
      )}

      {data.uncertainty_flags.length > 0 && (
        <div className="rounded-xl border border-amber-500/30 bg-amber-950/20 p-5 mt-5">
          <div className="flex items-start gap-3">
            <AlertTriangle className="h-4 w-4 text-amber-300 mt-1" />
            <div>
              <div className="text-xs uppercase tracking-widest2 text-amber-200">Verify before submitting</div>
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

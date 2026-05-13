import { useState } from 'react';
import { Flame, AlertTriangle, ShieldAlert } from 'lucide-react';
import ToolShell from '@/components/ToolShell';
import { Field, TextInput, TextArea, SelectInput, Button, Card, Badge } from '@/components/Primitives';
import { Meter } from '@/components/Score';
import { OutputCard, BulletList } from '@/components/Output';
import { LoadingState, EmptyState, ErrorState, DegradedNotice } from '@/components/States';
import { runTool } from '@/lib/api';
import { useHistory } from '@/lib/history';

type CrisisOutput = {
  scores: {
    realism: number; power_appropriate: number; pacing: number;
    political_intelligence: number; secrecy_discipline: number;
  };
  risk_level: 'low' | 'moderate' | 'high' | 'reckless';
  power_limit_warnings: string[];
  likely_crisis_staff_response: string;
  political_consequences: string[];
  pacing_evaluation: string;
  failure_modes: string[];
  strategic_improvements: { issue: string; suggestion: string }[];
  verdict: 'too_vague' | 'too_chaotic' | 'too_weak' | 'unrealistic' | 'sharp' | 'elite';
  uncertainty_flags: string[];
};

const RISK_TONES: Record<CrisisOutput['risk_level'], 'green' | 'amber' | 'red'> = {
  low: 'green', moderate: 'amber', high: 'red', reckless: 'red',
};
const VERDICT_LABELS: Record<CrisisOutput['verdict'], { label: string; tone: 'gold' | 'green' | 'amber' | 'red' }> = {
  elite: { label: 'Elite', tone: 'gold' },
  sharp: { label: 'Sharp', tone: 'green' },
  too_vague: { label: 'Too Vague', tone: 'amber' },
  too_weak: { label: 'Too Weak', tone: 'amber' },
  too_chaotic: { label: 'Too Chaotic', tone: 'red' },
  unrealistic: { label: 'Unrealistic', tone: 'red' },
};

const DIRECTIVE_TYPES = [['public', 'Public directive'], ['private', 'Private directive'], ['joint', 'Joint personal directive']];

export default function CrisisDirective() {
  const [role, setRole] = useState('');
  const [background, setBackground] = useState('');
  const [update, setUpdate] = useState('');
  const [directiveType, setDirectiveType] = useState('public');
  const [directiveText, setDirectiveText] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<CrisisOutput | null>(null);
  const [degraded, setDegraded] = useState<{ on: boolean; reason?: string }>({ on: false });

  const { save } = useHistory();

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!directiveText.trim()) { setError('Paste the directive you want evaluated.'); return; }
    setLoading(true); setError(null); setData(null); setDegraded({ on: false });
    const res = await runTool<CrisisOutput>('crisis', { role, background, update, directiveType, directiveText });
    setLoading(false);
    if (!res.ok) { setError(res.error); return; }
    setData(res.data); setDegraded({ on: !!res.degraded, reason: res.reason });
    if (!res.degraded) save({
      tool: 'crisis', toolLabel: 'Crisis Directive Coach',
      title: `${role || 'Directive'} · ${directiveType}`,
      input: { role, background, update, directiveType, directiveText },
      output: res.data,
    });
  }

  return (
    <ToolShell
      eyebrow="Tool · Crisis"
      title="Crisis Directive Coach"
      intro="Reads your directive the way competent crisis staff would. Pacing, power-limits, political consequences, failure modes — and an honest verdict from too vague to elite."
      form={
        <form onSubmit={submit} className="space-y-4">
          <Field label="Your role / portfolio" required>
            <TextInput value={role} onChange={(e) => setRole(e.target.value)} placeholder="Director of Mossad · Mukesh Ambani · Marshal Zhukov" required />
          </Field>
          <Field label="Committee background" hint="2-3 sentences">
            <TextArea value={background} onChange={(e) => setBackground(e.target.value)} placeholder="What committee, what year, what scenario." />
          </Field>
          <Field label="Current crisis update">
            <TextArea value={update} onChange={(e) => setUpdate(e.target.value)} placeholder="The latest crisis note your directive is responding to." />
          </Field>
          <Field label="Directive type">
            <SelectInput value={directiveType} onChange={(e) => setDirectiveType(e.target.value)}>
              {DIRECTIVE_TYPES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
            </SelectInput>
          </Field>
          <Field label="Directive text" hint={`${directiveText.length.toLocaleString()} chars`} required>
            <TextArea
              value={directiveText} onChange={(e) => setDirectiveText(e.target.value)}
              placeholder="Action: Order: Justification: …"
              className="min-h-[220px]" required
            />
          </Field>
          <Button type="submit" size="lg" className="w-full" disabled={loading}>
            <Flame className="h-4 w-4" /> {loading ? 'Evaluating…' : 'Evaluate directive'}
          </Button>
        </form>
      }
      output={
        loading ? <LoadingState label="Crisis staff reading…" />
        : error ? <ErrorState message={error} />
        : !data ? <EmptyState title="No evaluation yet" body="Paste a directive to receive realism, power-fit, pacing, and political-consequence analysis." />
        : <CrisisView data={data} degraded={degraded} />
      }
    />
  );
}

function CrisisView({ data, degraded }: { data: CrisisOutput; degraded: { on: boolean; reason?: string } }) {
  const verdict = VERDICT_LABELS[data.verdict];
  return (
    <div>
      {degraded.on && <div className="mb-4"><DegradedNotice reason={degraded.reason} /></div>}

      <Card className="mb-5" glow>
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <div className="text-[10px] uppercase tracking-widest2 text-champagne-300">Verdict</div>
            <div className="mt-2 flex items-baseline gap-3 flex-wrap">
              <span className="font-display text-3xl md:text-4xl text-ivory">{verdict.label}</span>
              <Badge tone={verdict.tone}>directive read</Badge>
            </div>
          </div>
          <div className="flex flex-col items-end gap-1.5">
            <span className="text-[10px] uppercase tracking-widest2 text-ink-300">Risk level</span>
            <Badge tone={RISK_TONES[data.risk_level]}>
              <ShieldAlert className="h-3 w-3" /> {data.risk_level}
            </Badge>
          </div>
        </div>
      </Card>

      <OutputCard title="Score breakdown">
        <div className="grid md:grid-cols-2 gap-x-8 gap-y-5">
          <Meter value={data.scores.realism} label="Realism" />
          <Meter value={data.scores.power_appropriate} label="Power-fit" />
          <Meter value={data.scores.pacing} label="Pacing" />
          <Meter value={data.scores.political_intelligence} label="Political IQ" />
          <Meter value={data.scores.secrecy_discipline} label="Secrecy discipline" />
        </div>
      </OutputCard>

      {data.power_limit_warnings.length > 0 && (
        <OutputCard title="Power-limit warnings" subtitle="Things you're trying to do outside your portfolio">
          <BulletList items={data.power_limit_warnings} tone="warn" />
        </OutputCard>
      )}

      {data.likely_crisis_staff_response && (
        <OutputCard title="Likely crisis staff response">
          <p className="text-sm text-ink-100 leading-relaxed">{data.likely_crisis_staff_response}</p>
        </OutputCard>
      )}

      {data.pacing_evaluation && (
        <OutputCard title="Pacing evaluation">
          <p className="text-sm text-ink-200 leading-relaxed">{data.pacing_evaluation}</p>
        </OutputCard>
      )}

      {data.political_consequences.length > 0 && (
        <OutputCard title="Political consequences"><BulletList items={data.political_consequences} /></OutputCard>
      )}

      {data.failure_modes.length > 0 && (
        <OutputCard title="Failure modes" subtitle="How this could backfire"><BulletList items={data.failure_modes} tone="warn" /></OutputCard>
      )}

      {data.strategic_improvements.length > 0 && (
        <OutputCard title="Strategic improvements" subtitle="Issue + fix idea, never a rewritten directive">
          <div className="space-y-3">
            {data.strategic_improvements.map((s, i) => (
              <div key={i} className="rounded-lg border border-ink-700 p-4">
                <div className="text-sm text-ivory">{s.issue}</div>
                <div className="mt-2 text-xs text-champagne-200 leading-relaxed">→ {s.suggestion}</div>
              </div>
            ))}
          </div>
        </OutputCard>
      )}

      {data.uncertainty_flags.length > 0 && (
        <div className="rounded-xl border border-amber-500/30 bg-amber-950/20 p-5 mt-5">
          <div className="flex items-start gap-3">
            <AlertTriangle className="h-4 w-4 text-amber-300 mt-1" />
            <div>
              <div className="text-xs uppercase tracking-widest2 text-amber-200">Calibration notes</div>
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

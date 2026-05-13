import { useState } from 'react';
import { ClipboardList, AlertTriangle, Target } from 'lucide-react';
import ToolShell from '@/components/ToolShell';
import { Field, TextInput, TextArea, Button, Card } from '@/components/Primitives';
import { OutputCard, BulletList } from '@/components/Output';
import { LoadingState, EmptyState, ErrorState, DegradedNotice } from '@/components/States';
import { runTool } from '@/lib/api';
import { useHistory } from '@/lib/history';

type DebriefOutput = {
  headline_assessment: string;
  strengths: string[];
  mistakes: string[];
  pattern_analysis: { pattern: string; evidence: string; so_what: string }[];
  award_factors: { likely_helped: string[]; likely_hurt: string[] };
  next_conference_plan: { focus: string; drill: string; success_metric: string }[];
  uncertainty_flags: string[];
};

export default function ConferenceDebrief() {
  const [conference, setConference] = useState('');
  const [committee, setCommittee] = useState('');
  const [role, setRole] = useState('');
  const [result, setResult] = useState('');
  const [reflection, setReflection] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<DebriefOutput | null>(null);
  const [degraded, setDegraded] = useState<{ on: boolean; reason?: string }>({ on: false });

  const { save } = useHistory();

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!reflection.trim()) { setError('Write at least a short reflection on what happened.'); return; }
    setLoading(true); setError(null); setData(null); setDegraded({ on: false });
    const res = await runTool<DebriefOutput>('debrief', { conference, committee, role, result, reflection });
    setLoading(false);
    if (!res.ok) { setError(res.error); return; }
    setData(res.data); setDegraded({ on: !!res.degraded, reason: res.reason });
    if (!res.degraded) save({
      tool: 'debrief', toolLabel: 'Conference Debrief',
      title: `${conference || 'Conference'} · ${committee || 'committee'}`,
      input: { conference, committee, role, result, reflection },
      output: res.data,
    });
  }

  return (
    <ToolShell
      eyebrow="Tool · Meta"
      title="Conference Debrief"
      intro="A senior coach reads your reflection, identifies the patterns you can't see, and designs a specific training plan for the next conference — each item with a drill and a measurable success metric."
      form={
        <form onSubmit={submit} className="space-y-4">
          <Field label="Conference"><TextInput value={conference} onChange={(e) => setConference(e.target.value)} placeholder="HMUN India · NMUN NY · MUN Refresh…" /></Field>
          <Field label="Committee"><TextInput value={committee} onChange={(e) => setCommittee(e.target.value)} /></Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Your role"><TextInput value={role} onChange={(e) => setRole(e.target.value)} /></Field>
            <Field label="Result"><TextInput value={result} onChange={(e) => setResult(e.target.value)} placeholder="Best Delegate · Outstanding · Verbal · None" /></Field>
          </div>
          <Field label="Your honest reflection" hint={`${reflection.length.toLocaleString()} chars`} required>
            <TextArea
              value={reflection} onChange={(e) => setReflection(e.target.value)}
              placeholder="What you did well, what you fumbled, key moments, how the bloc behaved, what the chair seemed to value, anything specific you remember."
              className="min-h-[260px]" required
            />
          </Field>
          <Button type="submit" size="lg" className="w-full" disabled={loading}>
            <ClipboardList className="h-4 w-4" /> {loading ? 'Reviewing…' : 'Run debrief'}
          </Button>
          <p className="text-[11px] text-ink-400 leading-relaxed">
            GAVEL won't crush you and won't flatter you. It reads your reflection for patterns and gives you a measurable plan.
          </p>
        </form>
      }
      output={
        loading ? <LoadingState label="Senior coach reviewing…" />
        : error ? <ErrorState message={error} />
        : !data ? <EmptyState title="No debrief yet" body="The more specific your reflection, the sharper the pattern analysis." />
        : <DebriefView data={data} degraded={degraded} />
      }
    />
  );
}

function DebriefView({ data, degraded }: { data: DebriefOutput; degraded: { on: boolean; reason?: string } }) {
  return (
    <div>
      {degraded.on && <div className="mb-4"><DegradedNotice reason={degraded.reason} /></div>}

      <Card className="mb-5" glow>
        <div className="text-[10px] uppercase tracking-widest2 text-champagne-300">Headline assessment</div>
        <p className="font-display text-xl md:text-2xl text-ivory mt-2 leading-snug">{data.headline_assessment}</p>
      </Card>

      <div className="grid md:grid-cols-2 gap-5">
        <OutputCard title="Strengths"><BulletList items={data.strengths} tone="good" /></OutputCard>
        <OutputCard title="Mistakes"><BulletList items={data.mistakes} tone="warn" /></OutputCard>
      </div>

      {data.pattern_analysis.length > 0 && (
        <OutputCard title="Pattern analysis" subtitle="What you can't see from inside the committee">
          <div className="space-y-4">
            {data.pattern_analysis.map((p, i) => (
              <div key={i} className="rounded-lg border border-ink-700 p-4">
                <div className="text-sm text-ivory font-medium">{p.pattern}</div>
                <div className="mt-2 text-xs text-ink-300 leading-relaxed">
                  <span className="text-champagne-300 uppercase tracking-widest2 text-[10px] mr-2">Evidence</span>{p.evidence}
                </div>
                <div className="mt-1.5 text-xs text-ink-300 leading-relaxed">
                  <span className="text-champagne-300 uppercase tracking-widest2 text-[10px] mr-2">So what</span>{p.so_what}
                </div>
              </div>
            ))}
          </div>
        </OutputCard>
      )}

      <OutputCard title="Award factors">
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <div className="text-[10px] uppercase tracking-widest2 text-emerald-300 mb-2">Likely helped</div>
            <BulletList items={data.award_factors.likely_helped} tone="good" />
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-widest2 text-amber-300 mb-2">Likely hurt</div>
            <BulletList items={data.award_factors.likely_hurt} tone="warn" />
          </div>
        </div>
      </OutputCard>

      {data.next_conference_plan.length > 0 && (
        <OutputCard title="Next conference training plan" subtitle="Each item has a drill and a measurable metric">
          <div className="space-y-4">
            {data.next_conference_plan.map((p, i) => (
              <div key={i} className="rounded-lg border border-champagne-400/15 bg-champagne-900/10 p-4">
                <div className="flex items-start gap-3">
                  <Target className="h-4 w-4 text-champagne-300 mt-1 shrink-0" />
                  <div className="flex-1">
                    <div className="text-sm text-ivory font-medium">{p.focus}</div>
                    <div className="mt-2 text-xs text-ink-200 leading-relaxed">
                      <span className="text-champagne-200 uppercase tracking-widest2 text-[10px] mr-2">Drill</span>{p.drill}
                    </div>
                    <div className="mt-1.5 text-xs text-ink-200 leading-relaxed">
                      <span className="text-champagne-200 uppercase tracking-widest2 text-[10px] mr-2">Success metric</span>{p.success_metric}
                    </div>
                  </div>
                </div>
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

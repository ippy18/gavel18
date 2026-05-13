import { useState } from 'react';
import { Eye, AlertTriangle, Notebook } from 'lucide-react';
import ToolShell from '@/components/ToolShell';
import { Field, TextInput, TextArea, SelectInput, Button, Card, Badge } from '@/components/Primitives';
import { Meter } from '@/components/Score';
import { OutputCard, BulletList } from '@/components/Output';
import { LoadingState, EmptyState, ErrorState, DegradedNotice } from '@/components/States';
import { runTool } from '@/lib/api';
import { useHistory } from '@/lib/history';

type ChairOutput = {
  chair_perception: string;
  scores: { visibility: number; substance: number; diplomacy: number; leadership: number };
  award_trajectory: 'needs_work' | 'verbal_mention' | 'outstanding_delegate' | 'best_delegate_potential';
  trajectory_rationale: string;
  next_three_moves: string[];
  warning_signs: string[];
  what_chair_is_writing_down: string[];
  uncertainty_flags: string[];
};

const CIRCUITS = ['American', 'THIMUN', 'Harvard / HMUN-style', 'Indian', 'European', 'International'];
const BLOC_ROLES = ['Driving the bloc', 'Co-leading', 'Contributing visibly', 'Passive member', 'Outside the bloc'];

const TRAJECTORY_DISPLAY: Record<ChairOutput['award_trajectory'], { label: string; tone: 'red' | 'amber' | 'gold' | 'green' }> = {
  needs_work: { label: 'Needs Work', tone: 'red' },
  verbal_mention: { label: 'Verbal Mention', tone: 'amber' },
  outstanding_delegate: { label: 'Outstanding Delegate', tone: 'gold' },
  best_delegate_potential: { label: 'Best Delegate Potential', tone: 'green' },
};

export default function ChairVision() {
  const [committee, setCommittee] = useState('');
  const [circuit, setCircuit] = useState('American');
  const [speechCount, setSpeechCount] = useState(0);
  const [speechQuality, setSpeechQuality] = useState(5);
  const [blocRole, setBlocRole] = useState('Contributing visibly');
  const [resolutionInvolvement, setResolutionInvolvement] = useState('');
  const [collaboration, setCollaboration] = useState(5);
  const [crisisActivity, setCrisisActivity] = useState('');
  const [behavior, setBehavior] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<ChairOutput | null>(null);
  const [degraded, setDegraded] = useState<{ on: boolean; reason?: string }>({ on: false });

  const { save } = useHistory();

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true); setError(null); setData(null); setDegraded({ on: false });
    const res = await runTool<ChairOutput>('chair', {
      committee, circuit, speechCount, speechQuality, blocRole,
      resolutionInvolvement, collaboration, crisisActivity, behavior,
    });
    setLoading(false);
    if (!res.ok) { setError(res.error); return; }
    setData(res.data); setDegraded({ on: !!res.degraded, reason: res.reason });
    if (!res.degraded) save({
      tool: 'chair', toolLabel: 'Chair Vision',
      title: `Chair read · ${committee || 'session'}`,
      input: { committee, circuit, speechCount, speechQuality, blocRole, resolutionInvolvement, collaboration, crisisActivity, behavior },
      output: res.data,
    });
  }

  return (
    <ToolShell
      eyebrow="Tool · Strategy"
      title="Chair Vision Simulator"
      intro="See yourself the way the dais does. A perception model of visibility, substance, diplomacy, and leadership — and the three highest-leverage moves you can make tomorrow."
      form={
        <form onSubmit={submit} className="space-y-4">
          <Field label="Committee" required>
            <TextInput value={committee} onChange={(e) => setCommittee(e.target.value)} required />
          </Field>
          <Field label="Circuit">
            <SelectInput value={circuit} onChange={(e) => setCircuit(e.target.value)}>
              {CIRCUITS.map((c) => <option key={c} value={c}>{c}</option>)}
            </SelectInput>
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Speeches given">
              <TextInput type="number" min={0} value={speechCount} onChange={(e) => setSpeechCount(Number(e.target.value))} />
            </Field>
            <Field label="Self-rated quality" hint="1–10">
              <TextInput type="number" min={1} max={10} value={speechQuality} onChange={(e) => setSpeechQuality(Number(e.target.value))} />
            </Field>
          </div>
          <Field label="Bloc role">
            <SelectInput value={blocRole} onChange={(e) => setBlocRole(e.target.value)}>
              {BLOC_ROLES.map((b) => <option key={b} value={b}>{b}</option>)}
            </SelectInput>
          </Field>
          <Field label="Resolution / paper involvement">
            <TextInput value={resolutionInvolvement} onChange={(e) => setResolutionInvolvement(e.target.value)} placeholder="Lead author · co-sponsor · contributor · none" />
          </Field>
          <Field label="Collaboration level" hint="1–10">
            <TextInput type="number" min={1} max={10} value={collaboration} onChange={(e) => setCollaboration(Number(e.target.value))} />
          </Field>
          <Field label="Crisis activity" hint="if applicable">
            <TextInput value={crisisActivity} onChange={(e) => setCrisisActivity(e.target.value)} placeholder="3 directives, 1 JPD, leveraged backroom intel…" />
          </Field>
          <Field label="Your own description of committee behavior" required>
            <TextArea
              value={behavior} onChange={(e) => setBehavior(e.target.value)}
              placeholder="Be honest. The model is only as accurate as your self-report."
              required
            />
          </Field>
          <Button type="submit" size="lg" className="w-full" disabled={loading}>
            <Eye className="h-4 w-4" /> {loading ? 'Reading…' : 'Simulate chair perception'}
          </Button>
        </form>
      }
      output={
        loading ? <LoadingState label="Modeling chair perception…" />
        : error ? <ErrorState message={error} />
        : !data ? <EmptyState title="No reading yet" body="The more honest your self-report, the sharper the chair model." />
        : <ChairView data={data} degraded={degraded} />
      }
    />
  );
}

function ChairView({ data, degraded }: { data: ChairOutput; degraded: { on: boolean; reason?: string } }) {
  const traj = TRAJECTORY_DISPLAY[data.award_trajectory];
  return (
    <div>
      {degraded.on && <div className="mb-4"><DegradedNotice reason={degraded.reason} /></div>}

      <Card className="mb-5" glow>
        <div className="text-[10px] uppercase tracking-widest2 text-champagne-300">Award trajectory</div>
        <div className="mt-2 flex items-baseline gap-4 flex-wrap">
          <span className="font-display text-3xl md:text-4xl text-ivory">{traj.label}</span>
          <Badge tone={traj.tone}>current read</Badge>
        </div>
        <p className="text-sm text-ink-300 mt-3 leading-relaxed max-w-2xl">{data.trajectory_rationale}</p>
      </Card>

      <OutputCard title="Chair perception" subtitle="Third-person, dais point of view">
        <p className="text-sm text-ink-100 leading-relaxed">{data.chair_perception}</p>
      </OutputCard>

      <OutputCard title="Perception scores">
        <div className="grid md:grid-cols-2 gap-x-8 gap-y-5">
          <Meter value={data.scores.visibility} label="Visibility" />
          <Meter value={data.scores.substance} label="Substance" />
          <Meter value={data.scores.diplomacy} label="Diplomacy" />
          <Meter value={data.scores.leadership} label="Leadership" />
        </div>
      </OutputCard>

      <OutputCard title="Next three moves" subtitle="Ordered by impact. Do them tomorrow.">
        <ol className="space-y-3">
          {data.next_three_moves.map((m, i) => (
            <li key={i} className="flex gap-4">
              <span className="font-display text-3xl text-champagne-300/50 leading-none w-10">{String(i + 1).padStart(2, '0')}</span>
              <div className="text-sm text-ink-200 leading-relaxed pt-1.5">{m}</div>
            </li>
          ))}
        </ol>
      </OutputCard>

      {data.what_chair_is_writing_down.length > 0 && (
        <OutputCard title="What the chair is writing down" subtitle="The dais's mental notes">
          <div className="space-y-2.5">
            {data.what_chair_is_writing_down.map((n, i) => (
              <div key={i} className="flex gap-3 rounded-lg border border-ink-700 bg-ink-900/40 p-3">
                <Notebook className="h-3.5 w-3.5 text-champagne-300 mt-1 shrink-0" />
                <div className="text-xs text-ink-200 italic leading-relaxed">"{n}"</div>
              </div>
            ))}
          </div>
        </OutputCard>
      )}

      {data.warning_signs.length > 0 && (
        <OutputCard title="Warning signs">
          <BulletList items={data.warning_signs} tone="warn" />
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

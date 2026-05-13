import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Quote, AlertTriangle } from 'lucide-react';
import ToolShell from '@/components/ToolShell';
import { Field, TextInput, TextArea, SelectInput, Button, Card, Badge } from '@/components/Primitives';
import { ScoreRing } from '@/components/Score';
import { OutputCard, BulletList } from '@/components/Output';
import { LoadingState, EmptyState, ErrorState, DegradedNotice } from '@/components/States';
import { runTool } from '@/lib/api';
import { useHistory } from '@/lib/history';

type SpeechOutput = {
  scores: {
    overall: number; diplomatic_tone: number; country_alignment: number;
    realism: number; chair_appeal: number; clarity: number;
  };
  verdict: string;
  strongest_moments: { quote: string; why: string }[];
  weak_points: { issue: string; why: string }[];
  chair_would_notice: string[];
  before_you_deliver: string[];
  coaching_suggestions: string[];
  micro_revisions: { original_fragment: string; suggested_fragment: string; reason: string }[];
  uncertainty_flags: string[];
};

const SPEECH_TYPES = [
  ['opening', 'Opening statement'],
  ['moderated', 'Moderated caucus'],
  ['crisis_update', 'Crisis update / press'],
  ['poi', 'POI answer'],
  ['closing', 'Closing speech'],
];

const CIRCUITS = ['American', 'THIMUN', 'Harvard / HMUN-style', 'Indian', 'European', 'International'];

export default function SpeechAnalyzer() {
  const [committee, setCommittee] = useState('');
  const [circuit, setCircuit] = useState('American');
  const [country, setCountry] = useState('');
  const [topic, setTopic] = useState('');
  const [speechType, setSpeechType] = useState('opening');
  const [speech, setSpeech] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<SpeechOutput | null>(null);
  const [degraded, setDegraded] = useState<{ on: boolean; reason?: string }>({ on: false });

  const { save } = useHistory();

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!speech.trim()) {
      setError('Paste the speech you want analyzed.');
      return;
    }
    setLoading(true);
    setError(null);
    setData(null);
    setDegraded({ on: false });

    const res = await runTool<SpeechOutput>('speech', {
      committee, circuit, country, topic, speechType, speech,
    });

    setLoading(false);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    setData(res.data);
    setDegraded({ on: !!res.degraded, reason: res.reason });
    if (!res.degraded) {
      save({
        tool: 'speech',
        toolLabel: 'Speech Analyzer',
        title: topic ? `${country || 'Speech'} — ${topic}` : `${country || 'Speech'} analysis`,
        input: { committee, circuit, country, topic, speechType, speech },
        output: res.data,
      });
    }
  }

  return (
    <ToolShell
      eyebrow="Tool · Speak"
      title="Speech Analyzer"
      intro="Six-axis chair-grade analysis. Paste a speech and receive scored feedback, the moments a chair would actually notice, and three coaching notes — without a single line being rewritten for you."
      form={
        <form onSubmit={submit} className="space-y-4">
          <Field label="Committee" required>
            <TextInput value={committee} onChange={(e) => setCommittee(e.target.value)} placeholder="UNSC, DISEC, JCC: 1962, HCC, ECOSOC…" required />
          </Field>
          <Field label="Circuit">
            <SelectInput value={circuit} onChange={(e) => setCircuit(e.target.value)}>
              {CIRCUITS.map((c) => <option key={c} value={c}>{c}</option>)}
            </SelectInput>
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Country / Role" required>
              <TextInput value={country} onChange={(e) => setCountry(e.target.value)} placeholder="France, KGB Chairman…" required />
            </Field>
            <Field label="Speech Type">
              <SelectInput value={speechType} onChange={(e) => setSpeechType(e.target.value)}>
                {SPEECH_TYPES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
              </SelectInput>
            </Field>
          </div>
          <Field label="Topic">
            <TextInput value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="The question of autonomous weapons systems" />
          </Field>
          <Field label="Speech" hint={`${speech.length.toLocaleString()} chars`} required>
            <TextArea
              value={speech}
              onChange={(e) => setSpeech(e.target.value)}
              placeholder="Paste your full speech here. The more accurate the input, the sharper the read-out."
              className="min-h-[260px]"
              required
            />
          </Field>
          <Button type="submit" size="lg" className="w-full" disabled={loading}>
            <Sparkles className="h-4 w-4" /> {loading ? 'Analyzing…' : 'Analyze speech'}
          </Button>
          <p className="text-[11px] text-ink-400 leading-relaxed">
            GAVEL critiques and coaches. It does not rewrite your speech for you. Every quote shown is short and traceable to your own text.
          </p>
        </form>
      }
      output={
        loading ? <LoadingState label="Convening the dais…" />
        : error ? <ErrorState message={error} />
        : !data ? <EmptyState title="No analysis yet" body="Paste a speech, set committee and country, then submit. Scored feedback usually returns in 10–20 seconds." />
        : <SpeechOutputView data={data} degraded={degraded} />
      }
    />
  );
}

function SpeechOutputView({ data, degraded }: { data: SpeechOutput; degraded: { on: boolean; reason?: string } }) {
  const s = data.scores;
  return (
    <div>
      {degraded.on && <div className="mb-4"><DegradedNotice reason={degraded.reason} /></div>}

      <Card className="mb-5" glow>
        <div className="flex flex-wrap items-start justify-between gap-6">
          <div>
            <div className="text-[10px] uppercase tracking-widest2 text-champagne-300">Verdict</div>
            <p className="font-display text-2xl md:text-3xl text-ivory mt-2 leading-snug max-w-xl">{data.verdict}</p>
          </div>
          <Badge tone={s.overall >= 75 ? 'gold' : s.overall >= 55 ? 'blue' : 'amber'}>
            Overall · {s.overall}
          </Badge>
        </div>
        <div className="mt-8 grid grid-cols-2 md:grid-cols-6 gap-3">
          <ScoreRing value={s.overall} label="Overall" />
          <ScoreRing value={s.diplomatic_tone} label="Tone" />
          <ScoreRing value={s.country_alignment} label="Alignment" />
          <ScoreRing value={s.realism} label="Realism" />
          <ScoreRing value={s.chair_appeal} label="Chair Appeal" />
          <ScoreRing value={s.clarity} label="Clarity" />
        </div>
      </Card>

      {data.strongest_moments.length > 0 && (
        <OutputCard title="Strongest moments" subtitle="What the dais will remember about this speech">
          <div className="space-y-3">
            {data.strongest_moments.map((m, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
                className="rounded-lg border border-champagne-400/15 bg-champagne-900/10 p-4"
              >
                <div className="flex gap-3">
                  <Quote className="h-4 w-4 text-champagne-300 mt-1 shrink-0" />
                  <div>
                    <div className="italic text-champagne-100 leading-relaxed">"{m.quote}"</div>
                    <div className="text-xs text-ink-300 mt-2 leading-relaxed">{m.why}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </OutputCard>
      )}

      {data.weak_points.length > 0 && (
        <OutputCard title="Weak points" subtitle="Where this loses ground">
          <div className="space-y-3">
            {data.weak_points.map((w, i) => (
              <div key={i} className="rounded-lg border border-ink-700 bg-ink-900/40 p-4">
                <div className="text-sm text-ivory">{w.issue}</div>
                <div className="text-xs text-ink-300 mt-1.5 leading-relaxed">{w.why}</div>
              </div>
            ))}
          </div>
        </OutputCard>
      )}

      {data.chair_would_notice.length > 0 && (
        <OutputCard title="What a chair would notice" subtitle="From the dais's perspective">
          <BulletList items={data.chair_would_notice} />
        </OutputCard>
      )}

      {data.coaching_suggestions.length > 0 && (
        <OutputCard title="Three coaching notes" subtitle="The smallest interventions with the highest leverage">
          <ol className="space-y-3">
            {data.coaching_suggestions.map((c, i) => (
              <li key={i} className="flex gap-4">
                <span className="font-display text-3xl text-champagne-300/50 leading-none w-8">{String(i + 1).padStart(2, '0')}</span>
                <div className="text-sm text-ink-200 leading-relaxed pt-1.5">{c}</div>
              </li>
            ))}
          </ol>
        </OutputCard>
      )}

      {data.micro_revisions.length > 0 && (
        <OutputCard title="Micro-revisions" subtitle="Fragment-level fixes. We change words, not your voice.">
          <div className="space-y-4">
            {data.micro_revisions.map((m, i) => (
              <div key={i} className="rounded-lg border border-ink-700 p-4">
                <div className="grid md:grid-cols-2 gap-3">
                  <div>
                    <div className="text-[10px] uppercase tracking-widest2 text-ink-400 mb-1">Original</div>
                    <div className="text-sm text-ink-200 italic line-through decoration-red-500/40">"{m.original_fragment}"</div>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-widest2 text-champagne-300 mb-1">Suggested</div>
                    <div className="text-sm text-ivory italic">"{m.suggested_fragment}"</div>
                  </div>
                </div>
                <div className="text-xs text-ink-300 mt-3 leading-relaxed">{m.reason}</div>
              </div>
            ))}
          </div>
        </OutputCard>
      )}

      {data.before_you_deliver.length > 0 && (
        <OutputCard title="Before you deliver" subtitle="Last-minute checks before you take the floor">
          <BulletList items={data.before_you_deliver} tone="good" />
        </OutputCard>
      )}

      {data.uncertainty_flags.length > 0 && (
        <div className="rounded-xl border border-amber-500/30 bg-amber-950/20 p-5">
          <div className="flex items-start gap-3">
            <AlertTriangle className="h-4 w-4 text-amber-300 mt-1" />
            <div>
              <div className="text-xs uppercase tracking-widest2 text-amber-200">Verify before debate</div>
              <ul className="mt-2 space-y-1.5">
                {data.uncertainty_flags.map((f, i) => (
                  <li key={i} className="text-xs text-amber-100/90 leading-relaxed">• {f}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

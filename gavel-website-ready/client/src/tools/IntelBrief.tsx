import { useState } from 'react';
import { Globe2, AlertTriangle, BookMarked } from 'lucide-react';
import ToolShell from '@/components/ToolShell';
import { Field, TextInput, SelectInput, Button, Card, Badge } from '@/components/Primitives';
import { OutputCard, BulletList } from '@/components/Output';
import { LoadingState, EmptyState, ErrorState, DegradedNotice } from '@/components/States';
import { runTool } from '@/lib/api';
import { useHistory } from '@/lib/history';

type GA = {
  mode: 'ga';
  likely_stance: string;
  allies: string[];
  opponents: string[];
  swing_partners: string[];
  red_lines: string[];
  treaties_to_research: { name: string; why: string }[];
  historical_context: string;
  domestic_constraints: string[];
  realistic_solutions: string[];
  what_not_to_say: string[];
  research_questions: string[];
  uncertainty_flags: string[];
};
type Crisis = {
  mode: 'crisis';
  role_powers: string[];
  institutional_constraints: string[];
  leverage: string[];
  allies: string[];
  rivals: string[];
  possible_crisis_arc: { phase: string; description: string }[];
  risk_warnings: string[];
  opening_moves: string[];
  uncertainty_flags: string[];
};
type IntelOutput = GA | Crisis;

const COMMITTEE_TYPES = ['GA', 'crisis', 'ECOSOC', 'SC', 'regional', 'specialized'];
const CIRCUITS = ['American', 'THIMUN', 'Harvard / HMUN-style', 'Indian', 'European', 'International'];

export default function IntelBrief() {
  const [committee, setCommittee] = useState('');
  const [committeeType, setCommitteeType] = useState('GA');
  const [topic, setTopic] = useState('');
  const [countryOrRole, setCountryOrRole] = useState('');
  const [circuit, setCircuit] = useState('American');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [data, setData] = useState<IntelOutput | null>(null);
  const [degraded, setDegraded] = useState<{ on: boolean; reason?: string }>({ on: false });

  const { save } = useHistory();

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true); setError(null); setData(null); setDegraded({ on: false });
    const res = await runTool<IntelOutput>('intel', { committee, committeeType, topic, countryOrRole, circuit });
    setLoading(false);
    if (!res.ok) { setError(res.error); return; }
    setData(res.data);
    setDegraded({ on: !!res.degraded, reason: res.reason });
    if (!res.degraded) save({
      tool: 'intel', toolLabel: 'Intelligence Brief',
      title: `${countryOrRole || 'Role'} — ${topic || committee}`,
      input: { committee, committeeType, topic, countryOrRole, circuit },
      output: res.data,
    });
  }

  return (
    <ToolShell
      eyebrow="Tool · Research"
      title="Country / Role Intelligence Brief"
      intro="A research-grade orientation. GA mode delivers stance, allies, red lines, and treaties to study. Crisis mode delivers role powers, leverage, and opening moves."
      form={
        <form onSubmit={submit} className="space-y-4">
          <Field label="Committee" required>
            <TextInput value={committee} onChange={(e) => setCommittee(e.target.value)} placeholder="UNHRC, NATO 1962, AIPPM…" required />
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field label="Committee Type">
              <SelectInput value={committeeType} onChange={(e) => setCommitteeType(e.target.value)}>
                {COMMITTEE_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
              </SelectInput>
            </Field>
            <Field label="Circuit">
              <SelectInput value={circuit} onChange={(e) => setCircuit(e.target.value)}>
                {CIRCUITS.map((c) => <option key={c} value={c}>{c}</option>)}
              </SelectInput>
            </Field>
          </div>
          <Field label="Topic" required>
            <TextInput value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="Maritime sovereignty in the South China Sea" required />
          </Field>
          <Field label="Country or Role" required hint="For crisis, use a portfolio name">
            <TextInput value={countryOrRole} onChange={(e) => setCountryOrRole(e.target.value)} placeholder="Vietnam · or · Director, RAW" required />
          </Field>
          <Button type="submit" size="lg" className="w-full" disabled={loading}>
            <Globe2 className="h-4 w-4" /> {loading ? 'Briefing…' : 'Generate brief'}
          </Button>
          <p className="text-[11px] text-ink-400 leading-relaxed">
            For uncertain or recent policy shifts, GAVEL will flag what you must verify before debate.
          </p>
        </form>
      }
      output={
        loading ? <LoadingState label="Compiling brief…" />
        : error ? <ErrorState message={error} />
        : !data ? <EmptyState title="No brief yet" body="Set committee, topic, and country or role to receive a research-grade intelligence brief." />
        : data.mode === 'crisis' ? <CrisisView data={data} degraded={degraded} /> : <GaView data={data} degraded={degraded} />
      }
    />
  );
}

function GaView({ data, degraded }: { data: GA; degraded: { on: boolean; reason?: string } }) {
  return (
    <div>
      {degraded.on && <div className="mb-4"><DegradedNotice reason={degraded.reason} /></div>}

      <Card className="mb-5" glow>
        <Badge tone="gold">GA · likely stance</Badge>
        <p className="font-display text-2xl text-ivory mt-3 leading-snug">{data.likely_stance}</p>
      </Card>

      <div className="grid md:grid-cols-2 gap-5">
        <OutputCard title="Allies"><BulletList items={data.allies} tone="good" /></OutputCard>
        <OutputCard title="Opponents"><BulletList items={data.opponents} tone="warn" /></OutputCard>
      </div>

      {data.swing_partners.length > 0 && (
        <OutputCard title="Swing partners" subtitle="Where votes get won">
          <div className="flex flex-wrap gap-2">
            {data.swing_partners.map((s, i) => (
              <span key={i} className="rounded-full border border-sky-500/30 bg-sky-950/30 px-3 py-1 text-xs text-sky-200">{s}</span>
            ))}
          </div>
        </OutputCard>
      )}

      <OutputCard title="Red lines" subtitle="What this country cannot accept">
        <BulletList items={data.red_lines} tone="warn" />
      </OutputCard>

      {data.treaties_to_research.length > 0 && (
        <OutputCard title="Treaties & instruments to study">
          <div className="space-y-3">
            {data.treaties_to_research.map((t, i) => (
              <div key={i} className="flex gap-3 rounded-lg border border-champagne-400/15 bg-champagne-900/10 p-3">
                <BookMarked className="h-4 w-4 text-champagne-300 mt-1 shrink-0" />
                <div>
                  <div className="text-sm text-ivory">{t.name}</div>
                  <div className="text-xs text-ink-300 mt-1 leading-relaxed">{t.why}</div>
                </div>
              </div>
            ))}
          </div>
        </OutputCard>
      )}

      {data.historical_context && (
        <OutputCard title="Historical context">
          <p className="text-sm text-ink-200 leading-relaxed">{data.historical_context}</p>
        </OutputCard>
      )}

      <div className="grid md:grid-cols-2 gap-5">
        <OutputCard title="Domestic constraints"><BulletList items={data.domestic_constraints} /></OutputCard>
        <OutputCard title="Realistic solutions"><BulletList items={data.realistic_solutions} tone="good" /></OutputCard>
      </div>

      <OutputCard title="What NOT to say" subtitle="Diplomatic landmines">
        <BulletList items={data.what_not_to_say} tone="warn" />
      </OutputCard>

      <OutputCard title="Research questions to answer">
        <BulletList items={data.research_questions} />
      </OutputCard>

      {data.uncertainty_flags.length > 0 && <UncertaintyPanel flags={data.uncertainty_flags} />}
    </div>
  );
}

function CrisisView({ data, degraded }: { data: Crisis; degraded: { on: boolean; reason?: string } }) {
  return (
    <div>
      {degraded.on && <div className="mb-4"><DegradedNotice reason={degraded.reason} /></div>}
      <Card className="mb-5" glow>
        <Badge tone="red">Crisis · portfolio brief</Badge>
        <p className="font-display text-2xl text-ivory mt-3 leading-snug">Run your portfolio at full operational awareness.</p>
      </Card>

      <div className="grid md:grid-cols-2 gap-5">
        <OutputCard title="Role powers" subtitle="What you can actually do"><BulletList items={data.role_powers} tone="good" /></OutputCard>
        <OutputCard title="Institutional constraints"><BulletList items={data.institutional_constraints} tone="warn" /></OutputCard>
      </div>

      <OutputCard title="Leverage"><BulletList items={data.leverage} /></OutputCard>

      <div className="grid md:grid-cols-2 gap-5">
        <OutputCard title="Allies"><BulletList items={data.allies} tone="good" /></OutputCard>
        <OutputCard title="Rivals"><BulletList items={data.rivals} tone="warn" /></OutputCard>
      </div>

      {data.possible_crisis_arc.length > 0 && (
        <OutputCard title="Possible crisis arc" subtitle="How this scenario could plausibly evolve">
          <ol className="space-y-3">
            {data.possible_crisis_arc.map((p, i) => (
              <li key={i} className="flex gap-4">
                <span className="font-display text-2xl text-champagne-300/50 leading-none w-8">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <div className="text-sm text-ivory">{p.phase}</div>
                  <div className="text-xs text-ink-300 mt-1 leading-relaxed">{p.description}</div>
                </div>
              </li>
            ))}
          </ol>
        </OutputCard>
      )}

      <OutputCard title="Risk warnings" subtitle="What you should not blunder into">
        <BulletList items={data.risk_warnings} tone="warn" />
      </OutputCard>

      <OutputCard title="Opening moves" subtitle="The first directives or speeches to consider">
        <BulletList items={data.opening_moves} tone="good" />
      </OutputCard>

      {data.uncertainty_flags.length > 0 && <UncertaintyPanel flags={data.uncertainty_flags} />}
    </div>
  );
}

function UncertaintyPanel({ flags }: { flags: string[] }) {
  return (
    <div className="rounded-xl border border-amber-500/30 bg-amber-950/20 p-5 mt-5">
      <div className="flex items-start gap-3">
        <AlertTriangle className="h-4 w-4 text-amber-300 mt-1" />
        <div>
          <div className="text-xs uppercase tracking-widest2 text-amber-200">Verify with current sources</div>
          <ul className="mt-2 space-y-1.5">
            {flags.map((f, i) => <li key={i} className="text-xs text-amber-100/90 leading-relaxed">• {f}</li>)}
          </ul>
        </div>
      </div>
    </div>
  );
}

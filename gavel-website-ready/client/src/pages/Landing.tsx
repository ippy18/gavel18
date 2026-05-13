import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck, Sparkles, Compass, BookMarked, Eye, Mic, Flame, Network, ScrollText } from 'lucide-react';
import { Eyebrow, GoldRule, SectionTitle, Card, Badge, FadeIn } from '@/components/Primitives';

export default function Landing() {
  return (
    <div>
      <Hero />
      <Philosophy />
      <Features />
      <Journey />
      <Crisis />
      <ChairVisibility />
      <Testimonials />
      <Pricing />
      <FinalCTA />
    </div>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[900px] rounded-full bg-champagne-700/10 blur-3xl" />
        <Grid />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 pt-28 pb-32">
        <FadeIn>
          <Eyebrow>The Operating System for Competitive Diplomacy</Eyebrow>
        </FadeIn>

        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          className="mt-6 font-display text-5xl md:text-7xl leading-[1.02] tracking-tight max-w-4xl"
        >
          The command center{' '}
          <span className="gold-text italic">future diplomats</span>{' '}
          train inside.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.25 }}
          className="mt-6 max-w-2xl text-lg text-ink-300 leading-relaxed"
        >
          GAVEL is an AI mentor — not a ghostwriter — for serious Model UN delegates.
          Analyze speeches, build bloc strategy, see yourself through the chair's eyes,
          and walk into committee with the preparation of a senior diplomat.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <Link
            to="/login"
            className="inline-flex items-center gap-2 rounded-md bg-gradient-to-b from-champagne-200 to-champagne-500 text-ink-950 px-6 py-3.5 text-sm font-medium shadow-gold hover:from-champagne-100 hover:to-champagne-400 transition-colors"
          >
            Enter Command Center <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/features"
            className="inline-flex items-center gap-2 rounded-md border border-champagne-400/30 px-6 py-3.5 text-sm text-champagne-100 hover:bg-champagne-900/20 transition-colors"
          >
            Tour the tools
          </Link>
          <div className="flex items-center gap-2 text-xs text-ink-300 ml-2">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
            Mentor, not ghostwriter.
          </div>
        </motion.div>

        {/* Terminal-style data strip */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mt-20 grid md:grid-cols-4 gap-px overflow-hidden rounded-xl border border-champagne-400/15 bg-ink-900/40 backdrop-blur"
        >
          {[
            ['SPEECH', '94', 'Chair appeal'],
            ['BLOC', '12', 'Allies mapped'],
            ['CHAIR', 'OD', 'Award trajectory'],
            ['CRISIS', 'SHARP', 'Directive verdict'],
          ].map(([k, v, label], i) => (
            <div key={i} className="bg-ink-950/70 px-6 py-5">
              <div className="text-[10px] uppercase tracking-widest2 text-ink-400">{k}</div>
              <div className="mt-1 font-display text-3xl text-champagne-100">{v}</div>
              <div className="mt-1 text-[11px] text-ink-300">{label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function Grid() {
  return (
    <svg className="absolute inset-0 w-full h-full opacity-[0.06]" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="g" width="48" height="48" patternUnits="userSpaceOnUse">
          <path d="M 48 0 L 0 0 0 48" fill="none" stroke="currentColor" strokeWidth="0.5" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#g)" className="text-champagne-300" />
    </svg>
  );
}

function Philosophy() {
  return (
    <section className="border-t border-ink-800/80">
      <div className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid lg:grid-cols-[1fr_minmax(0,1.2fr)] gap-12 items-start">
          <div>
            <Eyebrow>Philosophy</Eyebrow>
            <h2 className="mt-4 font-display text-4xl md:text-5xl leading-tight">
              Mentor. <span className="italic gold-text">Not ghostwriter.</span>
            </h2>
            <GoldRule className="mt-6" />
          </div>
          <div className="space-y-4 text-ink-300 leading-relaxed">
            <p>
              Most AI tools for Model UN write the delegate's speech, then leave them on the floor
              with words they can't defend. GAVEL refuses that trade. Every tool is built to
              <span className="text-ivory"> teach the delegate, not replace them.</span>
            </p>
            <p>
              You'll see scores, critiques, strategic options, perception models, and fragment-level
              fixes. You will not see a finished speech generated for you. The point is the skill
              you carry into the next conference — and the one after that.
            </p>
            <p>
              GAVEL coaches the seven things that actually win awards: clarity of stance, country
              alignment, bloc craft, chair visibility, resolution quality, crisis discipline, and
              recovery from mistakes.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

const features = [
  { Icon: Mic, name: 'Speech Analyzer', desc: 'Six-axis scoring. Strongest moments. What a chair would notice. Three coaching notes.' },
  { Icon: Compass, name: 'Country / Role Intel', desc: 'Stance, allies, red lines, treaties to study, and the lines you should never cross.' },
  { Icon: Network, name: 'Bloc Strategy', desc: 'The first five delegates to approach, opening lines, and how to be visible without dominating.' },
  { Icon: Eye, name: 'Chair Vision', desc: 'How the dais sees you. Award trajectory. The three highest-leverage moves to make tomorrow.' },
  { Icon: ScrollText, name: 'Resolution Coach', desc: 'Clause-level critique. Sovereignty risks. Funding gaps. Fragment-level fixes only.' },
  { Icon: Flame, name: 'Crisis Directive Coach', desc: 'Realism, power limits, pacing, and how a sharp crisis staff would actually respond.' },
  { Icon: BookMarked, name: 'Research Organizer', desc: 'Turn a background guide into a checklist, source-typed statistics, and an honest gap list.' },
  { Icon: Sparkles, name: 'Conference Debrief', desc: 'Pattern analysis on what helped and hurt your award trajectory. A measurable training plan.' },
];

function Features() {
  return (
    <section className="border-t border-ink-800/80">
      <div className="max-w-7xl mx-auto px-6 py-24">
        <SectionTitle
          eyebrow="The toolkit"
          title={<>Eight tools live today. <span className="italic gold-text">More on deck.</span></>}
          intro="Each tool follows the same philosophy: structured input, scored output, and coaching that survives the walk to the dais."
        />
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((f, i) => (
            <FadeIn key={i} delay={i * 0.05}>
              <Card className="h-full hover:shadow-gold transition-shadow group">
                <div className="h-9 w-9 rounded-md border border-champagne-400/30 bg-champagne-900/20 flex items-center justify-center text-champagne-200 mb-4">
                  <f.Icon className="h-4 w-4" />
                </div>
                <div className="font-display text-lg text-ivory">{f.name}</div>
                <div className="mt-2 text-sm text-ink-300 leading-relaxed">{f.desc}</div>
              </Card>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function Journey() {
  const steps = [
    { n: '01', t: 'Brief', d: 'Generate a research-grade orientation for your country, role, and topic — with honest uncertainty flags.' },
    { n: '02', t: 'Draft', d: 'Use the Speech Analyzer, Resolution Coach, and POI trainer to refine YOUR work. Fragment-level fixes only.' },
    { n: '03', t: 'Negotiate', d: 'Map blocs and walk in with the first five delegates to approach, in the right order.' },
    { n: '04', t: 'Perform', d: 'See yourself through the chair\u2019s eyes. Adjust visibility, substance, diplomacy, leadership.' },
    { n: '05', t: 'Debrief', d: 'After the conference, turn what happened into a measurable plan for the next one.' },
  ];
  return (
    <section className="border-t border-ink-800/80">
      <div className="max-w-7xl mx-auto px-6 py-24">
        <SectionTitle
          eyebrow="The delegate journey"
          title="From background guide to best delegate."
          intro="GAVEL maps to the actual lifecycle of a competitive delegate, from research to award decision."
        />
        <div className="mt-14 grid md:grid-cols-5 gap-px overflow-hidden rounded-xl border border-champagne-400/15">
          {steps.map((s, i) => (
            <div key={i} className="bg-ink-950/70 p-6">
              <div className="font-mono text-[10px] tracking-widest2 text-champagne-400">{s.n}</div>
              <div className="font-display text-xl text-ivory mt-3">{s.t}</div>
              <div className="text-xs text-ink-300 leading-relaxed mt-2">{s.d}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Crisis() {
  return (
    <section className="border-t border-ink-800/80">
      <div className="max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-[1.1fr_1fr] gap-12 items-center">
        <div>
          <Eyebrow>Crisis</Eyebrow>
          <h2 className="mt-4 font-display text-4xl md:text-5xl leading-tight">
            Built for the <span className="italic gold-text">back room.</span>
          </h2>
          <p className="mt-5 text-ink-300 leading-relaxed max-w-xl">
            Crisis committees punish vagueness, reward pacing, and remember reckless power grabs.
            GAVEL's Crisis Directive Coach reads your directive the way a competent crisis staff would —
            and tells you, in advance, how it will land.
          </p>
          <ul className="mt-6 space-y-2 text-sm text-ink-300">
            <li className="flex items-center gap-2"><Dot /> Power-limit warnings before staff slaps you with them.</li>
            <li className="flex items-center gap-2"><Dot /> Pacing evaluation across the arc, not just the moment.</li>
            <li className="flex items-center gap-2"><Dot /> Political consequences modeled in advance.</li>
            <li className="flex items-center gap-2"><Dot /> A verdict: too vague, too chaotic, too weak, unrealistic, sharp, or elite.</li>
          </ul>
        </div>
        <Card className="p-0 overflow-hidden">
          <div className="p-5 border-b border-ink-800/70 flex items-center justify-between">
            <div>
              <div className="text-[10px] uppercase tracking-widest2 text-champagne-300">Directive · Private</div>
              <div className="text-sm text-ivory mt-1">Director of Mossad — Cabinet of Israel</div>
            </div>
            <Badge tone="amber">High Risk</Badge>
          </div>
          <div className="p-5 space-y-3 text-sm">
            <Row k="Realism" v="62" />
            <Row k="Power Appropriate" v="48" warn />
            <Row k="Pacing" v="71" />
            <Row k="Political Intelligence" v="55" />
            <Row k="Secrecy Discipline" v="40" warn />
          </div>
          <div className="border-t border-ink-800/70 p-5">
            <div className="text-[10px] uppercase tracking-widest2 text-ink-400 mb-2">Verdict</div>
            <div className="font-display text-2xl gold-text">too chaotic</div>
          </div>
        </Card>
      </div>
    </section>
  );
}

function Row({ k, v, warn }: { k: string; v: string; warn?: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-ink-300">{k}</span>
      <span className={`font-mono ${warn ? 'text-amber-300' : 'text-champagne-200'}`}>{v}</span>
    </div>
  );
}
function Dot() { return <span className="h-1 w-1 rounded-full bg-champagne-400" /> }

function ChairVisibility() {
  return (
    <section className="border-t border-ink-800/80">
      <div className="max-w-7xl mx-auto px-6 py-24">
        <SectionTitle
          eyebrow="The thing no one teaches"
          title={<>Chairs decide awards. <span className="italic gold-text">Be seen the right way.</span></>}
          intro="Substance alone doesn't win. Chairs reward visibility, diplomatic restraint, leadership without dominance, and a clear arc through committee. GAVEL models how the dais sees you right now — and what to change next."
        />
        <div className="mt-12 grid md:grid-cols-3 gap-5">
          {[
            { t: 'Visibility', d: 'Are you on the chair\u2019s radar at the right moments — moderated caucuses on the right topics, motions at the right time?' },
            { t: 'Substance', d: 'Are your interventions tied to your country\u2019s real interests, or are you talking past them for airtime?' },
            { t: 'Diplomacy', d: 'Are you constructive in negotiation, or are you the delegate locking smaller countries out of the working group?' },
          ].map((c, i) => (
            <Card key={i}>
              <div className="font-display text-2xl gold-text">{c.t}</div>
              <p className="mt-3 text-sm text-ink-300 leading-relaxed">{c.d}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  const ts = [
    { q: 'Three conferences in. Won best delegate at two. The Chair Vision tool changed how I move in the room.', a: 'A.S. — Harvard MUN' },
    { q: 'GAVEL caught a sovereignty issue in our resolution the dais would have torn apart. We rewrote the clause before submission.', a: 'M.L. — THIMUN circuit' },
    { q: 'For crisis delegates, the directive coach is the closest thing to having a back-room mentor in your pocket.', a: 'R.K. — HMUN crisis' },
  ];
  return (
    <section className="border-t border-ink-800/80">
      <div className="max-w-7xl mx-auto px-6 py-24">
        <SectionTitle eyebrow="Field reports" title="From the delegate circuit." />
        <div className="mt-12 grid md:grid-cols-3 gap-5">
          {ts.map((t, i) => (
            <Card key={i}>
              <div className="font-display italic text-lg text-ivory leading-snug">“{t.q}”</div>
              <div className="mt-5 text-[11px] uppercase tracking-widest2 text-champagne-300">{t.a}</div>
            </Card>
          ))}
        </div>
        <div className="mt-4 text-[11px] text-ink-400">Testimonials shown are placeholders for launch.</div>
      </div>
    </section>
  );
}

function Pricing() {
  const tiers = [
    { name: 'Delegate', price: 'Free', desc: 'Access core tools. Save your last 20 analyses.', cta: 'Start free', features: ['Speech Analyzer', 'Country Intel', 'Bloc Strategy', 'Research Organizer'] },
    { name: 'Diplomat', price: '$12 / mo', desc: 'Full toolkit, unlimited history, conference mode.', cta: 'Upgrade', features: ['Every live tool', 'Chair Vision', 'Resolution Coach', 'Crisis Directive Coach', 'Unlimited saves'], featured: true },
    { name: 'Delegation', price: 'Custom', desc: 'For school clubs, coaches, and traveling teams.', cta: 'Contact us', features: ['Shared prep folders', 'Team analytics', 'Coach feedback', 'Drills library', 'Priority support'] },
  ];
  return (
    <section className="border-t border-ink-800/80">
      <div className="max-w-7xl mx-auto px-6 py-24">
        <SectionTitle eyebrow="Pricing" title="Built for delegates who take it seriously." intro="Tiers below are placeholders for the public launch. Pricing locked in after MVP feedback round." />
        <div className="mt-12 grid md:grid-cols-3 gap-5">
          {tiers.map((t, i) => (
            <Card key={i} glow={t.featured} className={t.featured ? 'border-champagne-400/40' : ''}>
              <div className="flex items-baseline justify-between">
                <div className="font-display text-2xl text-ivory">{t.name}</div>
                {t.featured && <Badge tone="gold">Recommended</Badge>}
              </div>
              <div className="mt-4 font-display text-4xl gold-text">{t.price}</div>
              <div className="mt-2 text-sm text-ink-300">{t.desc}</div>
              <ul className="mt-5 space-y-2 text-sm">
                {t.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-ink-300">
                    <span className="h-1 w-1 rounded-full bg-champagne-400" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                to="/login"
                className="mt-6 block text-center rounded-md border border-champagne-400/30 px-4 py-2.5 text-sm text-champagne-100 hover:bg-champagne-900/20"
              >
                {t.cta}
              </Link>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="border-t border-ink-800/80">
      <div className="max-w-7xl mx-auto px-6 py-28 text-center relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full bg-champagne-700/10 blur-3xl" />
        </div>
        <Eyebrow>Ready when you are</Eyebrow>
        <h2 className="mt-4 font-display text-5xl md:text-6xl leading-tight max-w-3xl mx-auto">
          Walk into committee with the preparation of a <span className="italic gold-text">senior diplomat.</span>
        </h2>
        <div className="mt-10 flex justify-center gap-3 flex-wrap">
          <Link
            to="/login"
            className="inline-flex items-center gap-2 rounded-md bg-gradient-to-b from-champagne-200 to-champagne-500 text-ink-950 px-7 py-4 text-sm font-medium shadow-gold hover:from-champagne-100 hover:to-champagne-400"
          >
            Enter Command Center <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/ethics"
            className="inline-flex items-center gap-2 rounded-md border border-champagne-400/30 px-7 py-4 text-sm text-champagne-100 hover:bg-champagne-900/20"
          >
            Read the ethics charter
          </Link>
        </div>
      </div>
    </section>
  );
}

import { Eyebrow, GoldRule, Card, SectionTitle } from '@/components/Primitives';

export default function About() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-24">
      <Eyebrow>Why GAVEL exists</Eyebrow>
      <h1 className="mt-6 font-display text-5xl md:text-6xl leading-tight">
        Model UN isn't a speech contest. <span className="italic gold-text">It never was.</span>
      </h1>
      <GoldRule className="mt-8" />

      <div className="prose-invert mt-10 space-y-6 text-ink-300 leading-relaxed text-[15px]">
        <p>
          Most delegates lose awards for reasons no one tells them. Their stance drifted off their
          country's actual position. Their bloc strategy locked smaller delegations out. They were
          loud during opening speeches but invisible during the moderated caucuses that mattered.
          Their resolution had a sovereignty problem the dais could spot in ten seconds. Their
          crisis directive read like a video-game power fantasy.
        </p>
        <p>
          Then they go home. The feedback they get is one line on a rubric, or nothing at all.
          They show up at the next conference and repeat the same mistakes.
        </p>
        <p className="text-ivory">
          GAVEL exists to close that loop.
        </p>
        <p>
          We built a mentor — not a ghostwriter. The platform's job is to teach delegates the things
          experienced chairs and award winners already know: the geometry of bloc dynamics, the
          dais's attention model, the conventions of resolution drafting, the discipline of crisis
          pacing, and the very specific art of being visible in committee without being arrogant.
        </p>
        <p>
          Every output is structured, scored, and skimmable. Every tool asks the delegate to do
          their own thinking — and then critiques it with the rigor of a senior diplomat who's
          actually rooting for them.
        </p>
      </div>

      <div className="mt-16">
        <SectionTitle eyebrow="Four principles" title="What we will and won't do." />
        <div className="mt-8 grid sm:grid-cols-2 gap-5">
          {[
            { t: 'Mentor, not ghostwriter.', d: 'We critique, score, restructure, and suggest fragment-level fixes. We do not hand you a finished speech, resolution, or directive.' },
            { t: 'Epistemic honesty.', d: 'When current geopolitics is involved, we tell you what to verify, name our uncertainty, and refuse to fabricate sources.' },
            { t: 'Not official advice.', d: 'GAVEL is a training tool. Not the United Nations. Not a government. Not a law firm. We coach you for committee.' },
            { t: 'Independent reasoning.', d: 'Where useful, we end with questions you must answer yourself. The skill you build is the only thing you carry to the next conference.' },
          ].map((p, i) => (
            <Card key={i}>
              <div className="font-display text-xl text-ivory">{p.t}</div>
              <p className="text-sm text-ink-300 mt-2 leading-relaxed">{p.d}</p>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

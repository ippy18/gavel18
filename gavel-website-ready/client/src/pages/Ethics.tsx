import { Eyebrow, GoldRule, Card } from '@/components/Primitives';
import { ShieldCheck, BookOpen, AlertTriangle, Scale, Sparkles } from 'lucide-react';

export default function Ethics() {
  const sections = [
    {
      Icon: ShieldCheck,
      title: 'No full ghostwriting.',
      body: 'Every prompt in the platform is hard-coded to refuse generating a complete, delivery-ready speech, resolution, working paper, directive, or position paper. We critique, score, restructure, and suggest fragment-level fixes — the smallest change that solves the problem. The delegate writes the work. That is the entire point.',
    },
    {
      Icon: AlertTriangle,
      title: 'No misinformation, no fabricated sources.',
      body: 'GAVEL will never invent UN resolution numbers, treaty article numbers, fake quotes from world leaders, or fictional statistics. If a claim depends on current events or recent policy, the model is instructed to flag it as "needs current research" and tell the delegate which sources to verify against — not to bluff.',
    },
    {
      Icon: Scale,
      title: 'Not official advice.',
      body: 'GAVEL is a training tool for competitive Model UN. It is not the United Nations. It is not a government. It is not a law firm. Nothing produced by GAVEL should be treated as official UN guidance, legal counsel, or diplomatic representation. Verify all material against primary sources before any real-world use.',
    },
    {
      Icon: BookOpen,
      title: 'Encourages independent research.',
      body: "Every tool exposes its uncertainty: the points where the model isn't sure and the delegate should verify against UNHCR, World Bank, SIPRI, the country's MFA, the dais's background guide, or another primary source. We name the sources rather than fabricate the answers.",
    },
    {
      Icon: Sparkles,
      title: 'Designed for learning.',
      body: 'The product is structured to build the delegate over a season, not over a single conference. The Debrief tool turns conferences into measurable training plans. The Chair Vision tool teaches perception management. The Award Pathway tracker is honest about what is missing. Skill is what travels to the next room.',
    },
  ];

  return (
    <div className="max-w-4xl mx-auto px-6 py-24">
      <Eyebrow>Responsible AI Charter</Eyebrow>
      <h1 className="mt-6 font-display text-5xl md:text-6xl leading-tight">
        How we use AI, and <span className="italic gold-text">what we refuse to do with it.</span>
      </h1>
      <GoldRule className="mt-8" />

      <p className="mt-8 text-ink-300 leading-relaxed">
        Model UN sits at the intersection of education, persuasion, and policy. A tool that writes a
        delegate's words is a tool that hollows out the person doing the work. GAVEL is built on
        the opposite premise.
      </p>

      <div className="mt-12 space-y-5">
        {sections.map((s, i) => (
          <Card key={i}>
            <div className="flex items-start gap-4">
              <div className="h-10 w-10 rounded-md border border-champagne-400/30 bg-champagne-900/20 flex items-center justify-center text-champagne-200 shrink-0">
                <s.Icon className="h-4 w-4" />
              </div>
              <div>
                <div className="font-display text-xl text-ivory">{s.title}</div>
                <p className="text-sm text-ink-300 mt-2 leading-relaxed">{s.body}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <div className="mt-12 p-6 rounded-xl border border-amber-500/30 bg-amber-950/20">
        <div className="text-[10px] uppercase tracking-widest2 text-amber-300 mb-2">A standing reminder</div>
        <p className="text-sm text-amber-100/90 leading-relaxed">
          Geopolitics changes. Leadership changes. Treaties get renegotiated. Sanctions get lifted
          and reimposed. Before you use anything GAVEL produces in committee, check the current
          facts against reliable primary sources. The AI does not have real-time information and is
          explicitly instructed to tell you when something needs fresh research.
        </p>
      </div>
    </div>
  );
}

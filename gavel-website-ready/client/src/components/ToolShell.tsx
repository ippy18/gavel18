import { ReactNode } from 'react';
import { Eyebrow, GoldRule } from './Primitives';

export default function ToolShell({
  eyebrow,
  title,
  intro,
  formTitle = 'Input',
  outputTitle = 'Briefing',
  form,
  output,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  formTitle?: string;
  outputTitle?: string;
  form: ReactNode;
  output: ReactNode;
}) {
  return (
    <div className="space-y-8">
      <div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="mt-4 font-display text-4xl md:text-5xl text-ivory leading-tight">{title}</h1>
        {intro && <p className="mt-3 max-w-2xl text-ink-300 leading-relaxed">{intro}</p>}
        <GoldRule className="mt-6" />
      </div>

      <div className="grid lg:grid-cols-[420px_minmax(0,1fr)] gap-6">
        <section className="glass rounded-xl p-6">
          <div className="text-[10px] uppercase tracking-widest2 text-champagne-300 mb-4">
            {formTitle}
          </div>
          {form}
        </section>
        <section>
          <div className="text-[10px] uppercase tracking-widest2 text-champagne-300 mb-4">
            {outputTitle}
          </div>
          {output}
        </section>
      </div>
    </div>
  );
}

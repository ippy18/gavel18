import { ReactNode } from 'react';
import { motion } from 'framer-motion';

export function Card({ children, className = '', as: As = 'div', glow = false }: {
  children: ReactNode; className?: string; as?: any; glow?: boolean;
}) {
  return (
    <As
      className={`glass rounded-xl p-6 shadow-panel ${glow ? 'shadow-gold' : ''} ${className}`}
    >
      {children}
    </As>
  );
}

export function Badge({ children, tone = 'neutral' }: { children: ReactNode; tone?: 'neutral' | 'gold' | 'red' | 'green' | 'amber' | 'blue' }) {
  const tones: Record<string, string> = {
    neutral: 'border-ink-600 text-ink-300 bg-ink-900/60',
    gold: 'border-champagne-400/40 text-champagne-200 bg-champagne-900/30',
    red: 'border-red-500/40 text-red-300 bg-red-950/30',
    green: 'border-emerald-500/40 text-emerald-300 bg-emerald-950/30',
    amber: 'border-amber-500/40 text-amber-200 bg-amber-950/30',
    blue: 'border-sky-500/40 text-sky-300 bg-sky-950/30',
  };
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider2 ${tones[tone]}`}>
      {children}
    </span>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <div className="inline-flex items-center gap-3 text-[11px] uppercase tracking-widest2 text-champagne-200/80">
      <span className="h-px w-8 bg-champagne-400/40" />
      {children}
    </div>
  );
}

export function GoldRule({ className = '' }: { className?: string }) {
  return <div className={`gold-rule ${className}`} />;
}

export function SectionTitle({ eyebrow, title, intro, align = 'left' }: {
  eyebrow?: string; title: ReactNode; intro?: ReactNode; align?: 'left' | 'center';
}) {
  return (
    <div className={align === 'center' ? 'text-center' : ''}>
      {eyebrow && (
        <div className="mb-4">
          <Eyebrow>{eyebrow}</Eyebrow>
        </div>
      )}
      <h2 className="font-display text-3xl md:text-4xl leading-tight text-ivory">
        {title}
      </h2>
      {intro && <p className="mt-4 max-w-2xl text-ink-300 leading-relaxed">{intro}</p>}
    </div>
  );
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  ...rest
}: any) {
  const variants: Record<string, string> = {
    primary:
      'bg-gradient-to-b from-champagne-200 to-champagne-500 text-ink-950 hover:from-champagne-100 hover:to-champagne-400 shadow-gold',
    ghost: 'border border-champagne-400/30 text-champagne-100 hover:bg-champagne-900/20',
    dark: 'bg-ink-800 border border-ink-600 text-ivory hover:bg-ink-700',
    danger: 'bg-red-900/60 border border-red-500/40 text-red-100 hover:bg-red-900/80',
  };
  const sizes: Record<string, string> = {
    sm: 'text-xs px-3 py-1.5',
    md: 'text-sm px-4 py-2.5',
    lg: 'text-base px-6 py-3.5',
  };
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-md font-medium tracking-wide transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed ${variants[variant]} ${sizes[size]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}

export function Field({ label, hint, children, required }: {
  label: string; hint?: string; required?: boolean; children: ReactNode;
}) {
  return (
    <label className="block">
      <div className="mb-1.5 flex items-baseline justify-between">
        <span className="text-[11px] uppercase tracking-widest2 text-ink-300">
          {label}{required && <span className="text-champagne-400 ml-1">*</span>}
        </span>
        {hint && <span className="text-[10px] text-ink-400">{hint}</span>}
      </div>
      {children}
    </label>
  );
}

export function TextInput(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={`input-base ${props.className ?? ''}`} />;
}
export function TextArea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea {...props} className={`input-base min-h-[120px] resize-y ${props.className ?? ''}`} />;
}
export function SelectInput(props: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return <select {...props} className={`input-base ${props.className ?? ''}`}>{props.children}</select>;
}

export function FadeIn({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

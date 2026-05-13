import { motion } from 'framer-motion';

export function ScoreRing({ value, label, size = 88 }: { value: number; label: string; size?: number }) {
  const radius = (size - 10) / 2;
  const circ = 2 * Math.PI * radius;
  const dash = (Math.max(0, Math.min(100, value)) / 100) * circ;
  const color = value >= 80 ? '#dcc578' : value >= 60 ? '#cbac4f' : value >= 40 ? '#94732a' : '#5a6478';
  return (
    <div className="flex flex-col items-center">
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} stroke="rgba(255,255,255,0.05)" strokeWidth="5" fill="none" />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={color}
          strokeWidth="5"
          fill="none"
          strokeLinecap="round"
          strokeDasharray={circ}
          initial={{ strokeDashoffset: circ }}
          animate={{ strokeDashoffset: circ - dash }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
      <div className="-mt-[60px] text-center pointer-events-none" style={{ width: size }}>
        <div className="font-display text-2xl text-ivory leading-none">{value}</div>
        <div className="text-[9px] tracking-widest2 uppercase text-ink-300 mt-1">{label}</div>
      </div>
      <div className="h-[40px]" />
    </div>
  );
}

export function Meter({ value, label, max = 100 }: { value: number; label: string; max?: number }) {
  const pct = Math.max(0, Math.min(max, value)) / max;
  return (
    <div>
      <div className="flex items-baseline justify-between mb-1.5">
        <span className="text-[11px] uppercase tracking-widest2 text-ink-300">{label}</span>
        <span className="font-mono text-xs text-champagne-200">{value}</span>
      </div>
      <div className="h-1 w-full overflow-hidden rounded-full bg-ink-800">
        <motion.div
          className="h-full bg-gradient-to-r from-champagne-500 via-champagne-300 to-champagne-100"
          initial={{ width: 0 }}
          animate={{ width: `${pct * 100}%` }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </div>
  );
}

export function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block rounded-full border border-ink-600 bg-ink-900/60 px-2.5 py-1 text-[11px] text-ink-300">
      {children}
    </span>
  );
}

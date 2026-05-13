import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6 text-center">
      <div>
        <div className="text-[11px] uppercase tracking-widest2 text-champagne-300">404</div>
        <h1 className="mt-3 font-display text-5xl gold-text italic">No such resolution.</h1>
        <p className="mt-3 text-ink-300">This page was never tabled.</p>
        <Link to="/" className="mt-8 inline-flex items-center gap-2 rounded-md border border-champagne-400/30 px-5 py-2.5 text-sm text-champagne-100 hover:bg-champagne-900/20">
          Return to floor
        </Link>
      </div>
    </div>
  );
}

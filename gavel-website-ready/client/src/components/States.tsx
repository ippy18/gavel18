import { AlertTriangle, Inbox, Loader2 } from 'lucide-react';

export function LoadingState({ label = 'Convening the dais…' }: { label?: string }) {
  return (
    <div className="glass rounded-xl p-8 flex items-center gap-4">
      <Loader2 className="h-5 w-5 animate-spin text-champagne-300" />
      <div>
        <div className="text-sm text-ivory">{label}</div>
        <div className="text-xs text-ink-300 mt-1">This usually takes 8–20 seconds.</div>
      </div>
    </div>
  );
}

export function EmptyState({ title = 'No analysis yet', body = 'Fill in the form and submit to see your briefing.' }: { title?: string; body?: string }) {
  return (
    <div className="glass rounded-xl p-10 text-center">
      <div className="inline-flex items-center justify-center h-12 w-12 rounded-full border border-champagne-400/20 text-champagne-300 mb-4">
        <Inbox className="h-5 w-5" />
      </div>
      <div className="font-display text-xl text-ivory">{title}</div>
      <div className="text-sm text-ink-300 mt-2 max-w-md mx-auto leading-relaxed">{body}</div>
    </div>
  );
}

export function ErrorState({ message }: { message: string }) {
  return (
    <div className="rounded-xl border border-red-500/30 bg-red-950/30 p-5 flex items-start gap-3">
      <AlertTriangle className="h-5 w-5 text-red-300 mt-0.5" />
      <div>
        <div className="text-sm font-medium text-red-200">Could not complete analysis</div>
        <div className="text-xs text-red-300/80 mt-1">{message}</div>
      </div>
    </div>
  );
}

export function DegradedNotice({ reason }: { reason?: string }) {
  return (
    <div className="rounded-xl border border-amber-500/30 bg-amber-950/20 p-4 flex items-start gap-3">
      <AlertTriangle className="h-4 w-4 text-amber-300 mt-0.5" />
      <div>
        <div className="text-xs font-medium text-amber-200">Showing fallback output</div>
        <div className="text-[11px] text-amber-300/80 mt-1">
          {reason || 'The model returned an invalid response. Try again, or refine your inputs.'}
        </div>
      </div>
    </div>
  );
}

// SUMMARY: Error state shown when the games list fails to load.
// Displays the error message returned by the API client and a Retry button.
import { AlertCircle, RefreshCw } from 'lucide-react';

interface ErrorStateProps {
  message: string;
  onRetry: () => void;
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div
      className="rounded-lg border p-6 flex flex-col items-center text-center gap-3"
      style={{ borderColor: '#ef4444', background: 'rgba(239,68,68,0.05)' }}
      role="alert"
    >
      <AlertCircle size={28} color="#ef4444" aria-hidden="true" />
      <div>
        <p className="font-medium text-sm" style={{ color: 'var(--text-h)' }}>
          Failed to load games
        </p>
        <p className="text-xs mt-0.5" style={{ color: 'var(--text)' }}>
          {message}
        </p>
      </div>
      <button
        type="button"
        onClick={onRetry}
        className="inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 hover:bg-[var(--code-bg)]"
        style={{
          borderColor: 'var(--border)',
          color: 'var(--text-h)',
          outlineColor: 'var(--accent)',
        }}
      >
        <RefreshCw size={12} aria-hidden="true" />
        Retry
      </button>
    </div>
  );
}

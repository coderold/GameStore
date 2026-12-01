// SUMMARY: Empty state shown when the games list is blank.
// Renders two variants: no games exist at all (with an Add Game CTA),
// or the current search query returned no matches.
import { Plus, PackageSearch } from 'lucide-react';

interface EmptyStateProps {
  hasSearch: boolean;
  onAddGame: () => void;
}

export function EmptyState({ hasSearch, onAddGame }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <PackageSearch
        size={40}
        className="mb-4 opacity-30"
        style={{ color: 'var(--text)' }}
        aria-hidden="true"
      />
      {hasSearch ? (
        <>
          <p className="font-medium text-sm" style={{ color: 'var(--text-h)' }}>
            No games match your search
          </p>
          <p className="text-xs mt-1" style={{ color: 'var(--text)' }}>
            Try a different name or genre keyword.
          </p>
        </>
      ) : (
        <>
          <p className="font-medium text-sm" style={{ color: 'var(--text-h)' }}>
            No games yet
          </p>
          <p className="text-xs mt-1 mb-4" style={{ color: 'var(--text)' }}>
            Add your first game to get started.
          </p>
          <button
            type="button"
            onClick={onAddGame}
            className="inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium text-white focus-visible:outline-2 focus-visible:outline-offset-2 transition-opacity hover:opacity-90"
            style={{ background: 'var(--accent)', outlineColor: 'var(--accent)' }}
          >
            <Plus size={14} aria-hidden="true" />
            Add Game
          </button>
        </>
      )}
    </div>
  );
}

// SUMMARY: Page header for the games catalog.
// Displays the page title and the primary "Add Game" action button.
import { Plus } from 'lucide-react';

interface PageHeaderProps {
  onAddGame: () => void;
}

export function PageHeader({ onAddGame }: PageHeaderProps) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div>
        <h1
          className="text-xl font-semibold tracking-tight"
          style={{ color: 'var(--text-h)', fontSize: '1.25rem', margin: 0 }}
        >
          Games
        </h1>
        <p className="text-xs mt-0.5" style={{ color: 'var(--text)' }}>
          Manage your game catalog
        </p>
      </div>
      <button
        type="button"
        onClick={onAddGame}
        className="inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium text-white focus-visible:outline-2 focus-visible:outline-offset-2 transition-opacity hover:opacity-90 active:opacity-80"
        style={{ background: 'var(--accent)', outlineColor: 'var(--accent)' }}
      >
        <Plus size={15} aria-hidden="true" />
        Add Game
      </button>
    </div>
  );
}

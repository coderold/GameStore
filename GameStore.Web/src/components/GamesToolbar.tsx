// SUMMARY: Search toolbar for the games list.
// Renders a single search input that filters games by name or genre
// on the client side. No server round-trip is made.
import { Search } from 'lucide-react';

interface GamesToolbarProps {
  search: string;
  onSearch: (value: string) => void;
}

export function GamesToolbar({ search, onSearch }: GamesToolbarProps) {
  return (
    <div className="flex items-center gap-2">
      <label htmlFor="game-search" className="sr-only">
        Search games
      </label>
      <div className="relative flex-1 max-w-xs">
        <Search
          size={14}
          className="absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
          style={{ color: 'var(--text)' }}
          aria-hidden="true"
        />
        <input
          id="game-search"
          type="search"
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          placeholder="Search by name or genre…"
          className="w-full rounded-md border pl-8 pr-3 py-1.5 text-sm bg-transparent focus-visible:outline-2 focus-visible:outline-offset-1 transition-colors"
          style={{
            borderColor: 'var(--border)',
            color: 'var(--text-h)',
            outlineColor: 'var(--accent)',
          }}
        />
      </div>
    </div>
  );
}

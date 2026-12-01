// SUMMARY: Mobile card list for the games catalog.
// Replaces GamesTable on screens narrower than 640px. Each card shows
// the game name, genre badge, release date, formatted PHP price,
// and inline edit / delete action buttons.
import { Pencil, Trash2 } from 'lucide-react';
import type { GameSummary } from '../api/games';

interface GameCardListProps {
  games: GameSummary[];
  onEdit: (game: GameSummary) => void;
  onDelete: (game: GameSummary) => void;
}

function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'PHP',
  }).format(price);
}

function formatDate(dateStr: string): string {
  const [year, month, day] = dateStr.split('-').map(Number);
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(year, month - 1, day)));
}

export function GameCardList({ games, onEdit, onDelete }: GameCardListProps) {
  return (
    <ul className="flex flex-col gap-2" role="list">
      {games.map((game) => (
        <GameCard key={game.id} game={game} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </ul>
  );
}

interface GameCardProps {
  game: GameSummary;
  onEdit: (game: GameSummary) => void;
  onDelete: (game: GameSummary) => void;
}

function GameCard({ game, onEdit, onDelete }: GameCardProps) {
  return (
    <li
      className="rounded-lg border p-3 flex items-start justify-between gap-3"
      style={{ borderColor: 'var(--border)', background: 'var(--bg)' }}
    >
      <div className="flex-1 min-w-0">
        <p
          className="font-medium text-sm truncate"
          style={{ color: 'var(--text-h)' }}
          title={game.name}
        >
          {game.name}
        </p>
        <div className="flex items-center gap-2 mt-1 flex-wrap">
          <span
            className="inline-flex items-center rounded px-1.5 py-0.5 text-xs font-medium"
            style={{
              background: 'var(--accent-bg)',
              color: 'var(--accent)',
              border: '1px solid var(--accent-border)',
            }}
          >
            {game.genre}
          </span>
          <span className="text-xs" style={{ color: 'var(--text)' }}>
            {formatDate(game.releaseDate)}
          </span>
        </div>
      </div>
      <div className="flex items-center gap-2 shrink-0">
        <span
          className="text-sm font-medium tabular-nums"
          style={{ color: 'var(--text-h)' }}
        >
          {formatPrice(game.price)}
        </span>
        <button
          type="button"
          onClick={() => onEdit(game)}
          aria-label={`Edit ${game.name}`}
          className="rounded p-1.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 hover:bg-[var(--accent-bg)]"
          style={{ outlineColor: 'var(--accent)', color: 'var(--text)' }}
        >
          <Pencil size={14} aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => onDelete(game)}
          aria-label={`Delete ${game.name}`}
          className="rounded p-1.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 hover:bg-red-500/10"
          style={{ outlineColor: '#ef4444', color: 'var(--text)' }}
        >
          <Trash2 size={14} aria-hidden="true" />
        </button>
      </div>
    </li>
  );
}

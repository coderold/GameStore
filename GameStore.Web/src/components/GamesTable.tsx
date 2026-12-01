// SUMMARY: Desktop table for the games catalog.
// Renders games in a bordered table with columns for name, genre badge,
// PHP price, release date, and per-row edit / delete actions.
// Visible only on screens 640px and wider — GameCardList is used on mobile.
import { Pencil, Trash2 } from 'lucide-react';
import type { GameSummary } from '../api/games';

interface GamesTableProps {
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
  // dateStr is "YYYY-MM-DD"
  const [year, month, day] = dateStr.split('-').map(Number);
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(year, month - 1, day)));
}

export function GamesTable({ games, onEdit, onDelete }: GamesTableProps) {
  return (
    <div
      className="rounded-lg border overflow-hidden"
      style={{ borderColor: 'var(--border)' }}
    >
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr style={{ borderBottom: '1px solid var(--border)', background: 'var(--code-bg)' }}>
            <th
              scope="col"
              className="px-4 py-2.5 text-left text-xs font-medium tracking-wide uppercase"
              style={{ color: 'var(--text)' }}
            >
              Name
            </th>
            <th
              scope="col"
              className="px-4 py-2.5 text-left text-xs font-medium tracking-wide uppercase"
              style={{ color: 'var(--text)' }}
            >
              Genre
            </th>
            <th
              scope="col"
              className="px-4 py-2.5 text-right text-xs font-medium tracking-wide uppercase"
              style={{ color: 'var(--text)' }}
            >
              Price
            </th>
            <th
              scope="col"
              className="px-4 py-2.5 text-left text-xs font-medium tracking-wide uppercase"
              style={{ color: 'var(--text)' }}
            >
              Release Date
            </th>
            <th scope="col" className="px-4 py-2.5 w-20">
              <span className="sr-only">Actions</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {games.map((game, idx) => (
            <tr
              key={game.id}
              className="transition-colors"
              style={{
                borderTop: idx > 0 ? '1px solid var(--border)' : undefined,
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLTableRowElement).style.background = 'var(--code-bg)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLTableRowElement).style.background = '';
              }}
            >
              <td
                className="px-4 py-2.5 font-medium max-w-[200px] truncate"
                style={{ color: 'var(--text-h)' }}
                title={game.name}
              >
                {game.name}
              </td>
              <td className="px-4 py-2.5">
                <GenreBadge genre={game.genre} />
              </td>
              <td
                className="px-4 py-2.5 text-right tabular-nums"
                style={{ color: 'var(--text-h)' }}
              >
                {formatPrice(game.price)}
              </td>
              <td className="px-4 py-2.5 whitespace-nowrap" style={{ color: 'var(--text)' }}>
                {formatDate(game.releaseDate)}
              </td>
              <td className="px-4 py-2.5">
                <RowActions game={game} onEdit={onEdit} onDelete={onDelete} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function GenreBadge({ genre }: { genre: string }) {
  return (
    <span
      className="inline-flex items-center rounded px-2 py-0.5 text-xs font-medium"
      style={{
        background: 'var(--accent-bg)',
        color: 'var(--accent)',
        border: '1px solid var(--accent-border)',
      }}
    >
      {genre}
    </span>
  );
}

interface RowActionsProps {
  game: GameSummary;
  onEdit: (game: GameSummary) => void;
  onDelete: (game: GameSummary) => void;
}

function RowActions({ game, onEdit, onDelete }: RowActionsProps) {
  return (
    <div className="flex items-center gap-1 justify-end">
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
  );
}

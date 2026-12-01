// SUMMARY: Root page component for the games catalog.
// Owns all data-fetching state (loading, error, idle) and coordinates
// the toolbar, table/card list, form modal, and delete confirmation modal.
import { useEffect, useState, useCallback } from 'react';
import {
  fetchGames,
  deleteGame,
  type GameSummary,
} from '../api/games';
import { PageHeader } from './PageHeader';
import { GamesToolbar } from './GamesToolbar';
import { GamesTable } from './GamesTable';
import { GameCardList } from './GameCardList';
import { LoadingSkeleton } from './LoadingSkeleton';
import { EmptyState } from './EmptyState';
import { ErrorState } from './ErrorState';
import { GameFormModal } from './GameFormModal';
import { DeleteConfirmModal } from './DeleteConfirmModal';

type ModalState =
  | { type: 'closed' }
  | { type: 'create' }
  | { type: 'edit'; game: GameSummary };

type DeleteState =
  | { open: false }
  | { open: true; gameId: number; gameName: string };

export function GamesPage() {
  const [games, setGames] = useState<GameSummary[]>([]);
  const [status, setStatus] = useState<'idle' | 'loading' | 'error'>('loading');
  const [errorMsg, setErrorMsg] = useState('');
  const [search, setSearch] = useState('');
  const [modal, setModal] = useState<ModalState>({ type: 'closed' });
  const [deleteState, setDeleteState] = useState<DeleteState>({ open: false });
  const [deleting, setDeleting] = useState(false);

  const loadGames = useCallback(async () => {
    setStatus('loading');
    setErrorMsg('');
    try {
      const data = await fetchGames();
      setGames(data);
      setStatus('idle');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to load games.');
      setStatus('error');
    }
  }, []);

  useEffect(() => {
    loadGames();
  }, [loadGames]);

  const filtered = games.filter((g) =>
    g.name.toLowerCase().includes(search.toLowerCase()) ||
    g.genre.toLowerCase().includes(search.toLowerCase())
  );

  function handleEditRequest(game: GameSummary) {
    setModal({ type: 'edit', game });
  }

  function handleDeleteRequest(game: GameSummary) {
    setDeleteState({ open: true, gameId: game.id, gameName: game.name });
  }

  async function confirmDelete() {
    if (!deleteState.open) return;
    setDeleting(true);
    try {
      await deleteGame(deleteState.gameId);
      setDeleteState({ open: false });
      await loadGames();
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Delete failed.');
    } finally {
      setDeleting(false);
    }
  }

  function handleFormSuccess() {
    setModal({ type: 'closed' });
    loadGames();
  }

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <div className="max-w-6xl mx-auto px-4 py-6 sm:px-6">
        <PageHeader onAddGame={() => setModal({ type: 'create' })} />

        <div className="mt-4">
          <GamesToolbar search={search} onSearch={setSearch} />
        </div>

        <div className="mt-4">
          {status === 'loading' && <LoadingSkeleton />}

          {status === 'error' && (
            <ErrorState message={errorMsg} onRetry={loadGames} />
          )}

          {status === 'idle' && filtered.length === 0 && (
            <EmptyState
              hasSearch={search.length > 0}
              onAddGame={() => setModal({ type: 'create' })}
            />
          )}

          {status === 'idle' && filtered.length > 0 && (
            <>
              {/* Desktop table */}
              <div className="hidden sm:block">
                <GamesTable
                  games={filtered}
                  onEdit={handleEditRequest}
                  onDelete={handleDeleteRequest}
                />
              </div>
              {/* Mobile cards */}
              <div className="sm:hidden">
                <GameCardList
                  games={filtered}
                  onEdit={handleEditRequest}
                  onDelete={handleDeleteRequest}
                />
              </div>
            </>
          )}
        </div>
      </div>

      <GameFormModal
        open={modal.type !== 'closed'}
        editGame={modal.type === 'edit' ? modal.game : null}
        onClose={() => setModal({ type: 'closed' })}
        onSuccess={handleFormSuccess}
      />

      <DeleteConfirmModal
        open={deleteState.open}
        gameName={deleteState.open ? deleteState.gameName : ''}
        loading={deleting}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteState({ open: false })}
      />
    </div>
  );
}

// SUMMARY: Confirmation modal shown before a game is deleted.
// Displays the game name, warns the action is permanent, and exposes
// Confirm / Cancel buttons. Disables both buttons while deletion is in flight.
import { useEffect, useRef } from 'react';
import { AlertTriangle } from 'lucide-react';

interface DeleteConfirmModalProps {
  open: boolean;
  gameName: string;
  loading: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function DeleteConfirmModal({
  open,
  gameName,
  loading,
  onConfirm,
  onCancel,
}: DeleteConfirmModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open) {
      dialog.showModal();
    } else {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      onClose={onCancel}
      className="rounded-xl border p-0 w-full max-w-sm backdrop:bg-black/50"
      style={{ borderColor: 'var(--border)', background: 'var(--bg)', color: 'var(--text)' }}
    >
      <div className="p-5 flex flex-col gap-4">
        <div className="flex gap-3 items-start">
          <div
            className="shrink-0 rounded-full p-2"
            style={{ background: 'rgba(239,68,68,0.1)' }}
            aria-hidden="true"
          >
            <AlertTriangle size={18} color="#ef4444" />
          </div>
          <div>
            <h2
              className="text-base font-semibold"
              style={{ color: 'var(--text-h)', margin: 0, fontSize: '1rem' }}
            >
              Delete game?
            </h2>
            <p className="text-sm mt-1" style={{ color: 'var(--text)' }}>
              <strong className="font-medium" style={{ color: 'var(--text-h)' }}>
                {gameName}
              </strong>{' '}
              will be permanently removed. This cannot be undone.
            </p>
          </div>
        </div>

        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={onCancel}
            disabled={loading}
            className="rounded-md border px-3 py-1.5 text-sm font-medium transition-colors hover:bg-[var(--code-bg)] focus-visible:outline-2 focus-visible:outline-offset-1 disabled:opacity-50"
            style={{ borderColor: 'var(--border)', color: 'var(--text-h)', outlineColor: 'var(--accent)' }}
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={loading}
            className="rounded-md px-3 py-1.5 text-sm font-medium text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50"
            style={{ background: '#ef4444', outlineColor: '#ef4444' }}
          >
            {loading ? 'Deleting…' : 'Delete'}
          </button>
        </div>
      </div>
    </dialog>
  );
}

// SUMMARY: Create / Edit game modal form.
// Handles both create and edit modes from a single component — the title and
// submit label change based on whether an editGame prop is provided.
// Fetches genres on open, pre-fills fields in edit mode, validates inline,
// and calls the appropriate API endpoint on submit.
import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import {
  fetchGenres,
  fetchGame,
  createGame,
  updateGame,
  type Genre,
  type GameSummary,
} from '../api/games';

interface GameFormModalProps {
  open: boolean;
  editGame: GameSummary | null; // null = create mode
  onClose: () => void;
  onSuccess: () => void;
}

interface FormValues {
  name: string;
  genreId: string;
  price: string;
  releaseDate: string;
}

interface FormErrors {
  name?: string;
  genreId?: string;
  price?: string;
  releaseDate?: string;
}

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.name.trim()) {
    errors.name = 'Name is required.';
  } else if (values.name.trim().length > 50) {
    errors.name = 'Name must be 50 characters or fewer.';
  }

  if (!values.genreId) {
    errors.genreId = 'Please select a genre.';
  }

  const price = Number(values.price);
  if (!values.price) {
    errors.price = 'Price is required.';
  } else if (isNaN(price) || price < 1 || price > 10000) {
    errors.price = 'Price must be between ₱1 and ₱10,000.';
  }

  if (!values.releaseDate) {
    errors.releaseDate = 'Release date is required.';
  }

  return errors;
}

export function GameFormModal({ open, editGame, onClose, onSuccess }: GameFormModalProps) {
  const isEdit = editGame !== null;
  const dialogRef = useRef<HTMLDialogElement>(null);

  const [genres, setGenres] = useState<Genre[]>([]);
  const [genreStatus, setGenreStatus] = useState<'idle' | 'loading' | 'error'>('idle');

  const [values, setValues] = useState<FormValues>({
    name: '',
    genreId: '',
    price: '',
    releaseDate: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  // Load genres when modal opens
  useEffect(() => {
    if (!open) return;
    setGenreStatus('loading');
    fetchGenres()
      .then((data) => {
        setGenres(data);
        setGenreStatus('idle');
      })
      .catch(() => setGenreStatus('error'));
  }, [open]);

  // Pre-fill form in edit mode
  useEffect(() => {
    if (!open) return;
    setErrors({});
    setSubmitError('');

    if (isEdit && editGame) {
      fetchGame(editGame.id).then((details) => {
        setValues({
          name: details.name,
          genreId: String(details.genreId),
          price: String(details.price),
          releaseDate: details.releaseDate,
        });
      });
    } else {
      setValues({ name: '', genreId: '', price: '', releaseDate: '' });
    }
  }, [open, isEdit, editGame]);

  // Native dialog open/close
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open) {
      dialog.showModal();
    } else {
      dialog.close();
    }
  }, [open]);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const fieldErrors = validate(values);
    if (Object.keys(fieldErrors).length > 0) {
      setErrors(fieldErrors);
      return;
    }

    setSubmitting(true);
    setSubmitError('');

    try {
      const payload = {
        name: values.name.trim(),
        genreId: Number(values.genreId),
        price: Number(values.price),
        releaseDate: values.releaseDate,
      };

      if (isEdit && editGame) {
        await updateGame(editGame.id, payload);
      } else {
        await createGame(payload);
      }
      onSuccess();
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'Something went wrong.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      className="rounded-xl border p-0 w-full max-w-md backdrop:bg-black/50 open:flex open:flex-col"
      style={{
        borderColor: 'var(--border)',
        background: 'var(--bg)',
        color: 'var(--text)',
      }}
    >
      {/* Header */}
      <div
        className="flex items-center justify-between px-5 py-4"
        style={{ borderBottom: '1px solid var(--border)' }}
      >
        <h2
          className="text-base font-semibold"
          style={{ color: 'var(--text-h)', margin: 0, fontSize: '1rem' }}
        >
          {isEdit ? 'Edit Game' : 'Add Game'}
        </h2>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="rounded p-1 transition-colors hover:bg-[var(--code-bg)] focus-visible:outline-2 focus-visible:outline-offset-1"
          style={{ outlineColor: 'var(--accent)', color: 'var(--text)' }}
        >
          <X size={16} aria-hidden="true" />
        </button>
      </div>

      {/* Form body */}
      <form onSubmit={handleSubmit} noValidate>
        <div className="px-5 py-4 flex flex-col gap-4">
          {/* Name */}
          <FormField
            id="name"
            label="Name"
            error={errors.name}
          >
            <input
              id="name"
              name="name"
              type="text"
              value={values.name}
              onChange={handleChange}
              maxLength={50}
              autoComplete="off"
              className="form-input"
              style={inputStyle(!!errors.name)}
              aria-describedby={errors.name ? 'name-error' : undefined}
              aria-invalid={!!errors.name}
            />
          </FormField>

          {/* Genre */}
          <FormField id="genreId" label="Genre" error={errors.genreId}>
            {genreStatus === 'error' ? (
              <p className="text-xs text-red-500">Failed to load genres.</p>
            ) : (
              <select
                id="genreId"
                name="genreId"
                value={values.genreId}
                onChange={handleChange}
                disabled={genreStatus === 'loading'}
                className="form-input"
                style={inputStyle(!!errors.genreId)}
                aria-describedby={errors.genreId ? 'genreId-error' : undefined}
                aria-invalid={!!errors.genreId}
              >
                <option value="">
                  {genreStatus === 'loading' ? 'Loading genres…' : 'Select a genre'}
                </option>
                {genres.map((g) => (
                  <option key={g.id} value={g.id}>
                    {g.name}
                  </option>
                ))}
              </select>
            )}
          </FormField>

          {/* Price */}
          <FormField id="price" label="Price (PHP)" error={errors.price}>
            <div className="relative">
              <span
                className="absolute left-2.5 top-1/2 -translate-y-1/2 text-sm pointer-events-none"
                style={{ color: 'var(--text)' }}
                aria-hidden="true"
              >
                ₱
              </span>
              <input
                id="price"
                name="price"
                type="number"
                min={1}
                max={10000}
                step="0.01"
                value={values.price}
                onChange={handleChange}
                className="form-input"
                style={inputStyle(!!errors.price, '1.75rem')}
                aria-describedby={errors.price ? 'price-error' : undefined}
                aria-invalid={!!errors.price}
              />
            </div>
          </FormField>

          {/* Release Date */}
          <FormField id="releaseDate" label="Release Date" error={errors.releaseDate}>
            <input
              id="releaseDate"
              name="releaseDate"
              type="date"
              value={values.releaseDate}
              onChange={handleChange}
              className="form-input"
              style={inputStyle(!!errors.releaseDate)}
              aria-describedby={errors.releaseDate ? 'releaseDate-error' : undefined}
              aria-invalid={!!errors.releaseDate}
            />
          </FormField>

          {/* Submit-level error */}
          {submitError && (
            <p className="text-xs rounded border px-3 py-2" style={{ color: '#ef4444', borderColor: '#ef4444', background: 'rgba(239,68,68,0.05)' }} role="alert">
              {submitError}
            </p>
          )}
        </div>

        {/* Footer */}
        <div
          className="flex justify-end gap-2 px-5 py-4"
          style={{ borderTop: '1px solid var(--border)' }}
        >
          <button
            type="button"
            onClick={onClose}
            disabled={submitting}
            className="rounded-md border px-3 py-1.5 text-sm font-medium transition-colors hover:bg-[var(--code-bg)] focus-visible:outline-2 focus-visible:outline-offset-1 disabled:opacity-50"
            style={{ borderColor: 'var(--border)', color: 'var(--text-h)', outlineColor: 'var(--accent)' }}
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={submitting}
            className="rounded-md px-3 py-1.5 text-sm font-medium text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50"
            style={{ background: 'var(--accent)', outlineColor: 'var(--accent)' }}
          >
            {submitting ? (isEdit ? 'Saving…' : 'Adding…') : (isEdit ? 'Save Changes' : 'Add Game')}
          </button>
        </div>
      </form>
    </dialog>
  );
}

function inputStyle(hasError: boolean, extraPaddingLeft?: string): React.CSSProperties {
  return {
    width: '100%',
    paddingTop: '6px',
    paddingBottom: '6px',
    paddingLeft: extraPaddingLeft ?? '10px',
    paddingRight: '10px',
    border: `1px solid ${hasError ? '#ef4444' : 'var(--border)'}`,
    borderRadius: '6px',
    background: 'var(--bg)',
    color: 'var(--text-h)',
    fontSize: '14px',
    outlineColor: hasError ? '#ef4444' : 'var(--accent)',
  };
}

interface FormFieldProps {
  id: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}

function FormField({ id, label, error, children }: FormFieldProps) {
  return (
    <div className="flex flex-col gap-1">
      <label
        htmlFor={id}
        className="text-xs font-medium"
        style={{ color: 'var(--text-h)' }}
      >
        {label}
      </label>
      {children}
      {error && (
        <p
          id={`${id}-error`}
          className="text-xs"
          style={{ color: '#ef4444' }}
          role="alert"
        >
          {error}
        </p>
      )}
    </div>
  );
}

// SUMMARY: Typed API client for the GameStore backend.
// Provides fetch wrappers for all game endpoints (GET, POST, PUT, DELETE)
// and the genres endpoint. Centralises the base URL and error handling.
const API_BASE = 'http://localhost:5047';

export interface GameSummary {
  id: number;
  name: string;
  genre: string;
  price: number;
  releaseDate: string; // "YYYY-MM-DD"
}

export interface GameDetails {
  id: number;
  name: string;
  genreId: number;
  price: number;
  releaseDate: string; // "YYYY-MM-DD"
}

export interface Genre {
  id: number;
  name: string;
}

export interface CreateGamePayload {
  name: string;
  genreId: number;
  price: number;
  releaseDate: string; // "YYYY-MM-DD"
}

export interface UpdateGamePayload {
  name: string;
  genreId: number;
  price: number;
  releaseDate: string; // "YYYY-MM-DD"
}

async function handleResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const text = await res.text().catch(() => res.statusText);
    throw new Error(text || `HTTP ${res.status}`);
  }
  // 204 No Content
  if (res.status === 204) return undefined as T;
  return res.json() as Promise<T>;
}

export async function fetchGames(): Promise<GameSummary[]> {
  const res = await fetch(`${API_BASE}/games`);
  return handleResponse<GameSummary[]>(res);
}

export async function fetchGame(id: number): Promise<GameDetails> {
  const res = await fetch(`${API_BASE}/games/${id}`);
  return handleResponse<GameDetails>(res);
}

export async function fetchGenres(): Promise<Genre[]> {
  const res = await fetch(`${API_BASE}/genres`);
  return handleResponse<Genre[]>(res);
}

export async function createGame(payload: CreateGamePayload): Promise<GameDetails> {
  const res = await fetch(`${API_BASE}/games`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return handleResponse<GameDetails>(res);
}

export async function updateGame(id: number, payload: UpdateGamePayload): Promise<void> {
  const res = await fetch(`${API_BASE}/games/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return handleResponse<void>(res);
}

export async function deleteGame(id: number): Promise<void> {
  const res = await fetch(`${API_BASE}/games/${id}`, { method: 'DELETE' });
  return handleResponse<void>(res);
}

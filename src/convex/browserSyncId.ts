const STORAGE_KEY = 'devpulse_convex_browser_id';

export function getBrowserSyncId(): string {
  const existing = window.localStorage.getItem(STORAGE_KEY);
  if (existing) return existing;

  const bytes = new Uint8Array(32);
  window.crypto.getRandomValues(bytes);
  const id = Array.from(bytes, value => value.toString(16).padStart(2, '0')).join('');
  window.localStorage.setItem(STORAGE_KEY, id);
  return id;
}

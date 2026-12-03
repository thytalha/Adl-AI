// Safe localStorage wrappers: storage can throw when the app is opened
// from a file:// page or when browser storage is blocked. The app must
// still load and work without persistence in those cases.
export function storeGet(key: string): string | null {
  try { return localStorage.getItem(key); } catch { return null; }
}
export function storeSet(key: string, value: string): void {
  try { localStorage.setItem(key, value); } catch { /* storage unavailable; app continues without persistence */ }
}
export function storeRemove(key: string): void {
  try { localStorage.removeItem(key); } catch { /* storage unavailable */ }
}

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

// Corrupted or hand-edited storage must never crash the app: any parse
// failure or wrong shape falls back to an empty value.
export function parseStoredArray(raw: string | null): any[] {
  try { const v = JSON.parse(raw || "[]"); return Array.isArray(v) ? v : []; } catch { return []; }
}
export function parseStoredObject(raw: string | null): Record<string, any> {
  try { const v = JSON.parse(raw || "{}"); return v && typeof v === "object" && !Array.isArray(v) ? v : {}; } catch { return {}; }
}

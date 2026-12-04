// Offline PWA-lite registration guard + registrar.
// The standalone build runs from file://, where service workers cannot
// (and must not) register: registration happens only in production
// builds served over http(s) in a browser that supports service
// workers. The guard is exported separately so it can be unit-tested
// without a real service-worker environment.
export function shouldRegisterSW(protocol: string, isProd: boolean, hasServiceWorker = true): boolean {
  return isProd && hasServiceWorker && (protocol === "http:" || protocol === "https:");
}

export function registerServiceWorker(): void {
  try {
    if (typeof window === "undefined" || typeof navigator === "undefined") return;
    if (!shouldRegisterSW(window.location.protocol, import.meta.env.PROD, "serviceWorker" in navigator)) return;
    // Relative path: resolves under the /Adl-AI/ GitHub Pages subpath
    // as well as at a domain root, and scopes the worker to that path.
    navigator.serviceWorker.register("./sw.js").catch(() => { /* offline support is progressive enhancement */ });
  } catch { /* never let SW registration break the app */ }
}

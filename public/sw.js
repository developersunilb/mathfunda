/*
 * Legacy PWA cleanup worker.
 *
 * Earlier builds shipped a service worker that precached pages and assets.
 * That worker can keep serving stale HTML/JS (including an old teaching
 * player that crashed), even after the PWA plugin was removed. This file is
 * served at the same URL as the old worker so the browser replaces it. The
 * replacement clears every cache, unregisters itself, and reloads open pages
 * with a cache-busting query so users get the current deployment immediately.
 */

const RESET_PARAM = "pwa-reset";
const RESET_VERSION = "2026-12-05";

self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      const stale = keys.filter((key) => /workbox|precache|mathfunda|pwa/i.test(key));
      await Promise.all(stale.map((key) => caches.delete(key)));
      await self.registration.unregister();

      const clients = await self.clients.matchAll({
        type: "window",
        includeUncontrolled: true,
      });
      await Promise.all(
        clients.map((client) => {
          try {
            const url = new URL(client.url);
            url.searchParams.set(RESET_PARAM, RESET_VERSION);
            return client.navigate(url.href);
          } catch {
            return Promise.resolve();
          }
        })
      );
    })()
  );
});

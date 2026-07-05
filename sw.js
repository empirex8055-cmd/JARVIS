// Minimal service worker. Its only real job is to exist and control the
// page — that's what makes Chrome/Android treat this as an installable,
// "standalone" app instead of just a browser tab, which is a major factor
// in whether background/lock-screen audio keeps playing.
//
// It intentionally does NOT cache the app shell. Jarvis calls the Gemini
// API live and stores music in IndexedDB, so an aggressive cache would
// only risk serving stale HTML/JS after you update the app. Add caching
// later only if you specifically want offline support.

self.addEventListener('install', function (event) {
  self.skipWaiting();
});

self.addEventListener('activate', function (event) {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', function (event) {
  // Pass-through: always hit the network, never intercept.
});

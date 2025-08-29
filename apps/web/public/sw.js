// Placeholder built file; replaced by scripts/build-sw.js during build.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

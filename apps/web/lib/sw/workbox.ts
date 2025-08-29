/// <reference lib="webworker" />
// Workbox-style service worker source. Will be bundled to public/sw.js.
import { registerRoute, setDefaultHandler } from 'workbox-routing';
import { CacheFirst, StaleWhileRevalidate, NetworkOnly } from 'workbox-strategies';
import { BackgroundSyncPlugin } from 'workbox-background-sync';

declare const self: ServiceWorkerGlobalScope;

const modelsCache = new CacheFirst({ cacheName: 'models' });
const imagesCache = new StaleWhileRevalidate({ cacheName: 'images' });
const defaultSWR = new StaleWhileRevalidate();

registerRoute(({ request }) => request.destination === 'model', modelsCache);
registerRoute(({ url }) => url.pathname.endsWith('.glb') || url.pathname.endsWith('.usdz'), modelsCache);
registerRoute(({ request }) => request.destination === 'image', imagesCache);

const bgSyncPlugin = new BackgroundSyncPlugin('api-queue', { maxRetentionTime: 60 });
registerRoute(({ url, request }) => url.pathname.startsWith('/api/') && request.method === 'POST', new NetworkOnly({ plugins: [bgSyncPlugin] }), 'POST');

setDefaultHandler(defaultSWR);

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

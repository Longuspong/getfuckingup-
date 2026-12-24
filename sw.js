// Offline-Cache: Die App startet sofort aus dem Cache und holt sich Neuerungen im Hintergrund.
// Schriften und Icons werden nie neu geprüft – ändern sie sich, hier die Versionsnummer erhöhen.
const C = 'stehauf-v4';
const FILES = ['./', 'manifest.json', 'icon.svg',
  'fonts/barlow-400.woff2', 'fonts/barlow-600.woff2', 'fonts/barlow-700.woff2',
  'fonts/barlow-condensed-700.woff2', 'fonts/barlow-condensed-800.woff2',
  'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png'];
const HOME = new URL('./', self.location).href;

self.addEventListener('install', e => e.waitUntil(
  caches.open(C).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));

self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('stehauf-') && k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())));

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== self.location.origin) return;
  const page = url.origin + url.pathname, app = page === HOME || page === HOME + 'index.html';
  const key = app ? HOME : page;
  const cached = caches.open(C).then(c => c.match(key));
  const fresh = cached.then(async hit => {
    if (hit && /\/(fonts|icons)\//.test(url.pathname)) return hit;
    const old = app && hit ? hit.clone() : null;
    const res = await fetch(app ? new Request(HOME, { cache: 'no-cache' }) : e.request);
    if (res.ok && !res.redirected) {
      const copy = res.clone(), changed = old && (await old.text()) !== (await res.clone().text());
      await (await caches.open(C)).put(key, copy);
      if (changed) { const cl = await self.clients.get(e.resultingClientId || e.clientId); if (cl) cl.postMessage('neue-version'); }
    }
    return res;
  });
  e.waitUntil(fresh.catch(() => {}));
  e.respondWith(cached.then(hit => hit || fresh));
});

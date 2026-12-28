/* Shared costs: keeps a copy of the page on this device so it opens with no connection.
   Online, it fetches the newest version from the site. Offline, or if the connection
   is too slow, it opens the saved copy. It never sees or sends your groups: those stay in the browser's storage. */
const PREFIX = 'shared-costs-', CACHE = PREFIX + 'v1', PAGE = './', FILES = [PAGE, 'shared-costs.webmanifest'];
const fresh = url => fetch(new Request(url, { cache: 'no-cache' }));

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(async c => {
    for (const f of FILES) { const r = await fresh(f); if (!r.ok) throw Error(f + ' ' + r.status); await c.put(f, r); }
    await self.skipWaiting();
  }));
});

/* Only clear this tool's own old copies. Other tools on the same site keep theirs. */
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const u = new URL(e.request.url), base = new URL('./', self.location).pathname;
  if (e.request.method !== 'GET' || u.origin !== self.location.origin) return;
  const name = u.pathname.slice(base.length), key = name === '' || name === 'index.html' ? PAGE : name;
  if (!u.pathname.startsWith(base) || !FILES.includes(key)) return;
  const net = caches.open(CACHE).then(async c => { const r = await fresh(key); if (!r.ok) throw Error(r.status); await c.put(key, r.clone()); return r; });
  const saved = () => caches.open(CACHE).then(c => c.match(key));
  e.waitUntil(net.catch(() => { }));
  e.respondWith((async () => {
    const slow = new Promise(r => setTimeout(r, 4000)).then(saved).then(r => r || net);
    try { return await Promise.race([net, slow]); } catch { return (await saved()) || Response.error(); }
  })());
});

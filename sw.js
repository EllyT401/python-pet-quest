// Offline support. App files: network first (so updates arrive), falling back to the cache.
// Python engine, fonts and icons: cache first (they're big and rarely change).
const VERSION = 'v3';
const SHELL = `pypet-shell-${VERSION}`;
const BIG = 'pypet-engine-314.0.8';

const SHELL_FILES = [
  './', 'index.html', 'manifest.webmanifest', 'css/style.css',
  'js/app.js', 'js/state.js', 'js/pet.js', 'js/lesson.js', 'js/editor.js', 'js/markup.js',
  'js/python.js', 'js/py-worker.js', 'js/fx.js', 'py/harness.py',
  'js/content/index.js', 'js/content/util.js', 'js/content/tricks.js',
  ...[1, 2, 3, 4, 5, 6, 7, 8, 9].flatMap(n => [`js/content/world${n}.js`, `js/content/project${n}.js`]),
];
const BIG_FILES = [
  'vendor/pyodide/pyodide.mjs', 'vendor/pyodide/pyodide.asm.mjs', 'vendor/pyodide/pyodide.asm.wasm',
  'vendor/pyodide/python_stdlib.zip', 'vendor/pyodide/pyodide-lock.json',
  'fonts/nunito.woff2', 'icons/icon.svg', 'icons/icon-192.png', 'icons/apple-touch-icon.png',
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    await (await caches.open(SHELL)).addAll(SHELL_FILES);
    const big = await caches.open(BIG);
    await Promise.all(BIG_FILES.map(async f => { if (!(await big.match(f))) await big.add(f); }));
    self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keep = new Set([SHELL, BIG]);
    // Other apps on this site share the same cache storage, so only tidy up our own.
    for (const k of await caches.keys()) if (k.startsWith('pypet-') && !keep.has(k)) await caches.delete(k);
    await self.clients.claim();
  })());
});

const isBig = url => /\/(vendor|fonts|icons)\//.test(url.pathname);

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;

  if (isBig(url)) {
    event.respondWith((async () => {
      const cache = await caches.open(BIG);
      const hit = await cache.match(req, { ignoreSearch: true });
      if (hit) return hit;
      const res = await fetch(req);
      if (res.ok) cache.put(req, res.clone());
      return res;
    })());
    return;
  }

  event.respondWith((async () => {
    const cache = await caches.open(SHELL);
    try {
      const res = await Promise.race([
        fetch(req),
        new Promise((_, reject) => setTimeout(() => reject(new Error('slow')), 4000)),
      ]);
      if (res.ok) cache.put(req, res.clone());
      return res;
    } catch {
      const hit = await cache.match(req, { ignoreSearch: true }) || (req.mode === 'navigate' && await cache.match('index.html'));
      if (hit) return hit;
      return fetch(req);
    }
  })());
});

// الصفحة: من النت الأول. الملفات برقم نسخة والصور: من الكاش على طول. وبتفتح من غير نت بعد أول مرة.
const V = 'f4aca24266', APP = 'nisa-app-' + V, IMG = 'nisa-img', CORE = ['./', 'style.css?v=f4aca24266', 'data.js?v=f4aca24266', 'art.js?v=f4aca24266', 'app.js?v=f4aca24266'];
self.addEventListener('install', e => e.waitUntil(caches.open(APP).then(c => Promise.all(CORE.map(u => fetch(u, {cache: 'reload'}).then(r => { if (!r.ok) throw r.status; return c.put(u, r) })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('nisa-app-') && x !== APP).map(x => caches.delete(x)))).then(() => self.clients.claim())));
const first = async (req, name) => { const hit = await caches.match(req); if (hit) return hit; const r = await fetch(req); if (r.ok) (await caches.open(name)).put(req, r.clone()); return r };
self.addEventListener('fetch', e => { const q = e.request, u = new URL(q.url); if (q.method !== 'GET') return;
 if (/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) return e.respondWith(first(q, IMG));
 if (u.origin !== location.origin) return;
 if (u.pathname.endsWith('/version.json')) return;
 if (q.mode === 'navigate') return e.respondWith(fetch(q.url, {cache: 'no-store'}).then(r => { if (r.ok) { const k = r.clone(); caches.open(APP).then(c => c.put('./', k)) } return r }).catch(() => caches.match('./')));
 if (u.pathname.includes('/img/')) return e.respondWith(first(q, IMG));
 if (u.searchParams.has('v')) return e.respondWith(first(q, APP)) });

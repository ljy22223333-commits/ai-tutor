// 한 번 받은 앱 파일(엔진, 글꼴, 교재)을 휴대폰에 저장해 두고 다음부터는 바로 꺼내 써요.
// 새 판을 올리면 20261218141821 이 바뀌어 예전 저장분을 지우고 새로 받아요.
const CACHE = 'ai-tutor-20261218141821';
// 늘 새것을 먼저 확인하는 파일(앱 입구). 나머지는 저장해 둔 것을 먼저 써요.
const FRESH = ['', 'index.html', 'flutter_bootstrap.js', 'version.json', 'manifest.json', 'sw.js'];

self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith('ai-tutor-') && k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const scope = new URL(self.registration.scope);
  if (url.origin !== scope.origin || !url.pathname.startsWith(scope.pathname)) return; // 서버(Supabase) 요청은 건드리지 않아요
  const path = url.pathname.slice(scope.pathname.length);
  if (req.mode === 'navigate' || FRESH.includes(path)) {
    e.respondWith(fetch(req).then((res) => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req).then((r) => r || caches.match('index.html'))));
    return;
  }
  e.respondWith(caches.open(CACHE).then(async (c) => {
    const hit = await c.match(req);
    if (hit) return hit;
    const res = await fetch(req);
    if (res.ok && res.type === 'basic') c.put(req, res.clone());
    return res;
  }));
});

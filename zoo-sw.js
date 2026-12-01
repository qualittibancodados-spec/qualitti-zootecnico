// Guarda a tela do Zootécnico para abrir rápido. Os dados (pasta data e Firebase) sempre vêm da internet.
const CACHE='zootecnico-v1';
const FILES=['./app.html','./zoo.webmanifest','./zoo-icon-180.png','./zoo-icon-192.png','./zoo-icon-512.png','./logo.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).catch(()=>{}));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('zootecnico-')&&k!==CACHE).map(k=>caches.delete(k)))));self.clients.claim()});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||!FILES.some(f=>u.pathname.endsWith(f.slice(1))))return;
  e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request)))});

// Guarda só a página, para ela abrir mesmo sem internet. Os vídeos ficam no cofre tv-videos-v1.
const C='tv-pagina-v1'
self.addEventListener('install',e=>{ e.waitUntil(caches.open(C).then(c=>c.add('./index.html'))); self.skipWaiting() })
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{ if(e.request.mode!=='navigate') return
  e.respondWith(fetch(e.request).then(r=>{ if(r.ok){ const k=r.clone(); caches.open(C).then(c=>c.put('./index.html',k)) } return r }).catch(()=>caches.match('./index.html'))) })

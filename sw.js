const C='hilal-v1';
const FILES=['./','manifest.json','icon-192.png','icon-512.png','https://cdn.jsdelivr.net/npm/astronomy-engine@2.1.19/astronomy.browser.min.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES))));
// Network first so updates arrive; saved copy when offline
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const copy=r.clone();caches.open(C).then(c=>c.put(e.request,copy))}return r}).catch(()=>caches.match(e.request)))});

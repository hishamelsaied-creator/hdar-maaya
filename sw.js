const C='hdar-v7',A='hdar-aud',F=['./','ma.json?v=7','manifest.webmanifest','icon-192.png','lalezar.woff2','vazirmatn.woff2'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('hdar-')&&x!==C&&x!==A).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
if(r.mode==='navigate'){e.respondWith(fetch(r).then(x=>{if(x.ok){const y=x.clone();caches.open(C).then(c=>c.put('./',y))}return x}).catch(()=>caches.match('./')));return}
if(u.origin===location.origin)e.respondWith(caches.match(r.url).then(h=>h||fetch(r).then(x=>{if(x.status===200){const y=x.clone();caches.open(u.pathname.endsWith('.mp3')?A:C).then(c=>c.put(r.url,y))}return x})))});

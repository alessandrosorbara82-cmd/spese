const CACHE='spese-v2';
const ASSETS=['./','./index.html','./manifest.webmanifest','./icon-180.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
// Rete prima (così gli aggiornamenti arrivano subito), cache se offline
self.addEventListener('fetch',e=>{
  const req=e.request;if(req.method!=='GET'||new URL(req.url).origin!==location.origin)return;
  e.respondWith(fetch(req).then(r=>{if(r.ok){const cl=r.clone();caches.open(CACHE).then(c=>c.put(req,cl))}return r})
    .catch(()=>caches.match(req,{ignoreSearch:true}).then(c=>c||caches.match('./index.html'))));
});

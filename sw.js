/* Desafio das Capitais - SW v3 - corrige cache antigo */
const CACHE = 'desafio-das-capitais-v3';
const FILES = ['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{ e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())); });
self.addEventListener('activate',e=>{ e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())); });
// index.html SEMPRE busca na rede primeiro, para nunca mais travar na versão antiga
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET') return;
  const url = new URL(e.request.url);
  const ehIndex = url.pathname.endsWith('/') || url.pathname.endsWith('/index.html');
  if(ehIndex){
    e.respondWith(fetch(e.request).then(res=>{ const c=res.clone(); caches.open(CACHE).then(cache=>cache.put(e.request,c)); return res; }).catch(()=>caches.match(e.request)));
    return;
  }
  e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request).then(res=>{ const c=res.clone(); caches.open(CACHE).then(cache=>cache.put(e.request,c)); return res; })));
});

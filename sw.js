const CACHE='nazareth-day-shell-v13-3-20261210-1';
const base=new URL(self.registration.scope);const assets=['index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable-512.png','apple-touch-icon.png','icon.svg'];
const urls=assets.map(p=>new URL(p,base).href);const index=urls[0];
self.addEventListener('install',event=>event.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(urls.map(u=>new Request(u,{cache:'reload'})));})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith('nazareth-day-shell-')&&key!==CACHE)await caches.delete(key);await self.clients.claim()})()));
self.addEventListener('message',event=>{if(event.data?.type==='ACTIVATE_UPDATE')self.skipWaiting()});
self.addEventListener('fetch',event=>{const req=event.request,u=new URL(req.url);if(req.method!=='GET'||u.origin!==base.origin)return;
 if(req.mode==='navigate'&&(u.pathname===base.pathname||u.pathname===new URL(index).pathname)){event.respondWith((async()=>{const c=await caches.open(CACHE);return await c.match(index)||fetch(req)})());return}
 if(urls.includes(u.href)){event.respondWith((async()=>{const c=await caches.open(CACHE);return await c.match(u.href)||fetch(req)})())}
});
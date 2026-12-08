const CACHE='flightchart-mobile-1.0';
const ASSETS=['./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',event=>event.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(ASSETS);await self.skipWaiting()})()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{if(event.request.method!=='GET')return;const url=new URL(event.request.url);const root=new URL(self.registration.scope);if(url.origin!==root.origin)return;const exact=ASSETS.map(x=>new URL(x,root).href);if(event.request.mode==='navigate'&&(url.pathname===root.pathname||url.pathname===new URL('index.html',root).pathname)){event.respondWith(caches.open(CACHE).then(c=>c.match(new URL('index.html',root).href)).then(r=>r||Response.error()));return}if(exact.includes(url.href))event.respondWith(caches.open(CACHE).then(c=>c.match(url.href)).then(r=>r||Response.error()));});

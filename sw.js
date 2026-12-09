const CACHE='flightchart-mobile-1.4.1:'+self.registration.scope;
const ASSETS=['./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',event=>event.waitUntil((async()=>{
  const c=await caches.open(CACHE);
  // Request fresh files, and refuse activation if GitHub still serves the old HTML.
  const root=new URL(self.registration.scope);
  const index=await fetch(new Request(new URL('index.html',root),{cache:'reload'}));
  if(!index.ok||!(await index.clone().text()).includes('Mobile 1.4.1 • clinical baseline 3.2.135'))throw Error('Mobile 1.4.1 HTML not ready');
  await c.addAll(ASSETS.slice(1).map(x=>new Request(new URL(x,root),{cache:'reload'})));
  await c.put(new URL('index.html',root).href,index);
  await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{if(event.request.method!=='GET')return;const url=new URL(event.request.url);const root=new URL(self.registration.scope);if(url.origin!==root.origin)return;const exact=ASSETS.map(x=>new URL(x,root).href);if(event.request.mode==='navigate'&&(url.pathname===root.pathname||url.pathname===new URL('index.html',root).pathname)){event.respondWith(caches.open(CACHE).then(c=>c.match(new URL('index.html',root).href)).then(r=>r||Response.error()));return}if(exact.includes(url.href))event.respondWith(caches.open(CACHE).then(c=>c.match(url.href)).then(r=>r||Response.error()));});

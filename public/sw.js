// Juego online: siempre carga desde la red, así cada actualización llega al momento
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.mode==='navigate')e.respondWith(fetch(e.request).catch(()=>new Response('<meta charset="utf-8"><h2>SIMCUBA necesita Internet. Conéctate y vuelve a abrir.</h2>',{headers:{'Content-Type':'text/html'}})))});

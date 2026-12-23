// guarda el juego en el móvil; con conexión, la página y los jugadores se piden siempre frescos
const V='tapado-07d9686d',FONT='tapado-letras',FILES=['./','def-kit.png','def-sombra.webp','def.webp','del-kit.png','del-sombra.webp','del.webp','estadio-movil.webp','estadio.webp','icono-180.png','icono-192.png','icono-512.png','jugadores.json','manifest.webmanifest','med-kit.png','med-sombra.webp','med.webp','por-kit.png','por-sombra.webp','por.webp'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('tapado-')&&x!==V&&x!==FONT).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
 if(/fonts\.(googleapis|gstatic)\.com$/.test(u.host))return e.respondWith(caches.open(FONT).then(async c=>await c.match(r)||fetch(r).then(x=>{c.put(r,x.clone());return x})));
 if(u.origin!==location.origin)return;
 const save=x=>{if(x.ok){const y=x.clone();caches.open(V).then(c=>c.put(r,y))}return x},hit=()=>caches.match(r,{ignoreSearch:true}).then(x=>x||(r.mode==='navigate'?caches.match('./'):Response.error()));
 if(r.mode==='navigate'||u.pathname.endsWith('.json'))return e.respondWith(fetch(r).then(save).catch(hit));
 e.respondWith(caches.match(r).then(x=>x||fetch(r).then(save)))});

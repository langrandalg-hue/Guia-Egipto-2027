const CACHE='egipto-2027-v1-5';const ASSETS=['./','./index.html','./style.css','./app.js?v=1.5','./academy.js?v=1.5','./style.css?v=1.5','./manifest.webmanifest','./assets/portada.png','./assets/icon.png','./assets/atrium.jpg','./assets/boat.jpg','./assets/building.jpg','./assets/complex.jpg','./assets/gemmap.jpg','./assets/mask.jpg','./assets/phot1.jpg','./assets/guia.pdf','./assets/mapa-crucero-nilo.png','./assets/hist-origen.jpg','./assets/hist-antiguo.jpg','./assets/hist-intermedio1.jpg','./assets/hist-medio.jpg','./assets/hist-intermedio2.jpg','./assets/hist-nuevo.jpg','./assets/hist-tardio.jpg','./assets/hist-ptolemaico.jpg','./assets/hist-romano.jpg','./assets/hist-intermedio3.jpg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS.map(a=>new Request(a,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE&&k.startsWith('egipto-2027-')).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 if(e.request.mode==='navigate'){e.respondWith(fetch(e.request,{cache:'no-store'}).then(r=>{if(!r.ok)throw Error('network');return r}).catch(async()=>await caches.match(new URL('./index.html',self.registration.scope))||await caches.match(e.request)||Response.error()));return}
 e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request)));
});

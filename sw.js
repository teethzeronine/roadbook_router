// Menyimpan aplikasi dan pustaka peta agar bisa dibuka tanpa internet.
const C='roadbook-v1';
const LIB='https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/';
const FILES=['./','index.html','manifest.webmanifest','icon-192.png',LIB+'leaflet.min.css',LIB+'leaflet.min.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(self.clients.claim());});
// Jaringan dulu (agar pembaruan langsung terpakai), cache bila offline.
self.addEventListener('fetch',e=>{
  const u=e.request.url;
  if(e.request.method!=='GET'||!(u.startsWith(self.registration.scope)||u.startsWith(LIB)))return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k));}return r;})
    .catch(()=>caches.match(e.request,{ignoreSearch:true})));
});

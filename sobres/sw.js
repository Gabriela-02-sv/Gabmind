// Abre sin internet; con internet siempre busca la última versión
const C='sobres-v1',F=["./", "manifest.json", "musica.mp3", "icon-192.png", "icon-180.png", "img/atras-b.webp", "img/atras-s.webp", "img/b0.webp", "img/b1.webp", "img/b2.webp", "img/b3.webp", "img/b4.webp", "img/b5.webp", "img/b6.webp", "img/b7.webp", "img/disco.webp", "img/f0.webp", "img/f1.webp", "img/f2.webp", "img/f3.webp", "img/f4.webp", "img/f5.webp", "img/nailong2.webp", "img/r0.webp", "img/r1.webp", "img/r2.webp", "img/r3.webp", "img/r4.webp", "img/r5.webp", "img/s0.webp", "img/s1.webp", "img/s10.webp", "img/s11.webp", "img/s12.webp", "img/s13.webp", "img/s14.webp", "img/s15.webp", "img/s16.webp", "img/s17.webp", "img/s18.webp", "img/s19.webp", "img/s2.webp", "img/s3.webp", "img/s4.webp", "img/s5.webp", "img/s6.webp", "img/s7.webp", "img/s8.webp", "img/s9.webp"];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('sobres-')&&n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||e.request.headers.has('range'))return;
  e.respondWith(fetch(e.request).then(r=>{if(r.status===200||r.type==='opaque'){const c=r.clone();e.waitUntil(caches.open(C).then(x=>x.put(e.request,c)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==='navigate'?caches.match('./'):Response.error()))));
});

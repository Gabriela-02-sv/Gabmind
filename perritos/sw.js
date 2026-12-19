// Abre sin internet; con internet siempre busca la última versión
const C='perritos-v2',F=['./','index.html','juego.js','arte.js','manifest.json','icon-192.png','icon-180.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('perritos-')&&n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{if(r.ok||r.type==='opaque'){const c=r.clone();e.waitUntil(caches.open(C).then(x=>x.put(e.request,c)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==='navigate'?caches.match('./'):Response.error()))))});
const BASE=self.registration.scope;
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(x){}const id=/#ev-(\w+)/.exec(d.url||'')?.[1];
 e.waitUntil(Promise.all([self.registration.showNotification(d.titulo||'Mis perritos',{body:d.texto||'Pasó algo en la casita.',icon:'icon-192.png',badge:'icon-192.png',tag:d.tag||'perritos',data:{id}}),id&&id!=='hola'?caches.open('perritos_ev').then(c=>c.put('ev',new Response(JSON.stringify({id,t:Date.now()})))).then(()=>clients.matchAll({type:'window'})).then(l=>l.forEach(c=>c.url.startsWith(BASE)&&c.postMessage('ev'))):0]))});
self.addEventListener('notificationclick',e=>{e.notification.close();const id=e.notification.data?.id,u=BASE+(id&&id!=='hola'?'#ev-'+id:'');
 e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{const c=l.find(x=>x.url.startsWith(BASE));return c?c.focus():clients.openWindow(u)}))});

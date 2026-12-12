const C='quest-202612121028';
const FILES=["./","index.html","manifest.webmanifest","icon-512.png","apple-touch-icon.png","app.js","math_lessons.js","subjects/ccq.js","subjects/en.js","subjects/fr.js","subjects/sci_g5.js","subjects/sci_s1.js","subjects/soc_g5.js","subjects/soc_s1.js"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.open(C).then(async c=>{const hit=await c.match(e.request,{ignoreSearch:true});const net=fetch(e.request).then(r=>{if(r&&(r.ok||r.type==='opaque'))c.put(e.request,r.clone());return r}).catch(()=>hit);return hit||net}))});

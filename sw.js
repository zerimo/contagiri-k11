// Prima la rete, così gli aggiornamenti arrivano subito; senza rete usa la copia salvata.
const C="contagiri-k11",F=["./","manifest.webmanifest","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET"||!r.url.startsWith(self.registration.scope))return;
 e.respondWith((async()=>{const c=await caches.open(C);
  try{const n=await fetch(r,{signal:AbortSignal.timeout(4000)});if(n.ok)c.put(r,n.clone());return n}
  catch{return await c.match(r,{ignoreSearch:true})||(r.mode==="navigate"&&await c.match("./"))||Response.error()}})())});

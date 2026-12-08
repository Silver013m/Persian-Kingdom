const CACHE_NAME="persian-kingdom-v32";
const CORE=["./","./index.html","./three.min.js","./gltf-loader.js","./manifest.webmanifest","./icon.svg","./data/world-map.js","./data/admin-regions.js"];
self.addEventListener("install",event=>{event.waitUntil(caches.open(CACHE_NAME).then(cache=>cache.addAll(CORE)).then(()=>self.skipWaiting()));});
self.addEventListener("activate",event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE_NAME&&k!=="pk-etopo2022-terrain-v1").map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",event=>{
 const req=event.request;if(req.method!=="GET")return;
 const url=new URL(req.url);
 const sameOrigin=url.origin===self.location.origin;
 const modelCDN=url.hostname==="cdn.mint.gg"||url.hostname==="gobkit.com"||url.hostname==="models.vinish.dev";
 const loaderCDN=url.hostname==="cdn.jsdelivr.net"&&url.pathname.includes("/three@0.150.1/");
 if(!sameOrigin&&!modelCDN&&!loaderCDN)return;
 event.respondWith(caches.match(req).then(hit=>{
  if(hit)return hit;
  return fetch(req).then(res=>{
   if(res.ok&&res.type!=="opaque"){
    const copy=res.clone();
    caches.open(CACHE_NAME).then(cache=>cache.put(req,copy)).catch(()=>{});
   }
   return res;
  }).catch(()=>sameOrigin?caches.match("./index.html"):Promise.reject(new Error("Asset unavailable offline; open battle once while online to cache troop models.")));
 }));
});

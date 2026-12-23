const CACHE="lecturenex-site-v5";
const SHELL=["/","/index.html","/experience.css?v=3","/manifest.webmanifest","/favicon.svg","/icon-192.svg","/icon-512.svg","/privacy.html","/terms.html","/cookies.html","/documentation.html","/ai-lesson-planner.html","/ai-lecture-notes.html","/ai-presentation-generator.html","/academic-assessment-tools.html","/for-university-lecturers.html"];
self.addEventListener("install",event=>{
 event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(SHELL)).then(()=>self.skipWaiting()));
});
self.addEventListener("activate",event=>{
 event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim()));
});
self.addEventListener("fetch",event=>{
 const request=event.request;
 if(request.method!=="GET")return;
 const url=new URL(request.url);
 if(url.origin!==self.location.origin)return;
 if(request.mode==="navigate"){
  event.respondWith(fetch(request).then(async response=>{
   if(response.ok){const cache=await caches.open(CACHE);await cache.put(request,response.clone())}
   return response;
  }).catch(async()=>await caches.match(request)||await caches.match("/index.html")));
  return;
 }
 event.respondWith(caches.match(request).then(async cached=>{
  if(cached)return cached;
  const response=await fetch(request);
  if(response.ok){const cache=await caches.open(CACHE);await cache.put(request,response.clone())}
  return response;
 }));
});

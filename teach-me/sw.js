const CACHE='magnus-teachme-v02';
const ASSETS=['./','./index.html','./manifest.webmanifest'];
self.addEventListener('install',event=>{
 event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',event=>{
 event.waitUntil(caches.keys().then(keys=>Promise.all(
  keys.filter(key=>key.startsWith('magnus-teachme-')&&key!==CACHE).map(key=>caches.delete(key))
 )).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',event=>{
 const request=event.request;
 if(request.method!=='GET'||new URL(request.url).origin!==self.location.origin)return;
 const url=new URL(request.url);
 const scope=new URL(self.registration.scope);
 if(!url.pathname.startsWith(scope.pathname))return;
 const assetPaths=ASSETS.map(path=>new URL(path,self.registration.scope).pathname);
 if(request.mode==='navigate'){
  event.respondWith(fetch(request).then(response=>response).catch(()=>caches.match(new URL('./index.html',self.registration.scope).href)));
  return;
 }
 if(!assetPaths.includes(url.pathname))return;
 event.respondWith(caches.match(request).then(cached=>cached||fetch(request).then(response=>{
  if(response.ok&&response.type==='basic'){
   const copy=response.clone();
   caches.open(CACHE).then(cache=>cache.put(request,copy));
  }
  return response;
 })));
});
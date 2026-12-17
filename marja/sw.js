const C="marja-v10";
const SHELL=["./","./index.html","./manifest.json","./icon-192.png","./icon-512.png","./apple-touch-icon.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener("fetch",e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=="GET")return;
  if(u.hostname.endsWith("supabase.co")&&u.pathname.includes("/rpc/"))return;
  if(u.origin===location.origin){
    // page: network first so updates show, cache as fallback
    e.respondWith(fetch(e.request,{cache:"no-store"}).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match("./index.html"))));
  }
});

self.addEventListener("push",e=>{
  let d={};try{d=e.data.json()}catch(_){d={title:"مَرجِع",body:e.data?e.data.text():""}}
  e.waitUntil(self.registration.showNotification(d.title||"مَرجِع",{body:d.body||"",icon:"icon-192.png",badge:"icon-192.png",dir:"rtl",lang:"ar",data:{url:d.url||"./"},tag:"marja-"+Date.now()}));
});
self.addEventListener("notificationclick",e=>{
  e.notification.close();const url=e.notification.data&&e.notification.data.url||"./";
  e.waitUntil(clients.matchAll({type:"window",includeUncontrolled:true}).then(ws=>{for(const w of ws){if("focus" in w){w.navigate(url);return w.focus()}}return clients.openWindow(url)}));
});

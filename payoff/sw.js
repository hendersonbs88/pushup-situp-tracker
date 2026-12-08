self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("push",e=>{
  let d={};try{d=e.data?e.data.json():{}}catch(_){d={title:"PayOff",body:e.data?e.data.text():""}}
  e.waitUntil(self.registration.showNotification(d.title||"PayOff",{body:d.body||"",tag:d.tag||"payoff",icon:"icon-192.png",badge:"icon-192.png",data:{url:"./"}}));
});
self.addEventListener("notificationclick",e=>{
  e.notification.close();
  e.waitUntil(clients.matchAll({type:"window",includeUncontrolled:true}).then(cs=>{for(const c of cs){if("focus" in c)return c.focus()}return clients.openWindow("./")}));
});

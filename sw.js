/* Daily reels service worker: the app opens offline, and each day's news is always fetched fresh first. */
const V='dr-v3',SHELL=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon.svg','./fonts/inter-latin.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).catch(()=>{}));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
const put=(name,req,res)=>{if(res&&(res.ok||res.type==='opaque')){const c=res.clone();caches.open(name).then(x=>x.put(req,c)).catch(()=>{})}return res};
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(u.origin!==location.origin)return;
 /* the page and each day's data: newest from the network, the saved copy only when offline */
 if(r.mode==='navigate'||/\/data\/[^/]+\.json$/.test(u.pathname)||/\/(index\.html)?$/.test(u.pathname)){
  const key=r.mode==='navigate'?'./index.html':u.pathname;
  e.respondWith(fetch(r).then(res=>put(V,key,res)).catch(()=>caches.match(key,{ignoreSearch:true}).then(m=>m||caches.match('./',{ignoreSearch:true}))));return}
 /* icons and other files: saved copy first */
 e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>put(V,r,res))))});

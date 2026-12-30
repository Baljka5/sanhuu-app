const C='sanhuu-v12';const CORE=['./','./index.html','./manifest.webmanifest','./icon.svg','./icon-180.png','./icon-192.png','./icon-512.png','./pdf.min.js','./pdf.worker.min.js'];
// Only store good responses, so a site outage (404) never replaces the saved app.
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(CORE.map(u=>fetch(u,{cache:'no-store'}).then(r=>{if(r.ok)return c.put(u,r)}).catch(()=>{})))).then(()=>self.skipWaiting()))});
// Carry over anything the new cache could not fetch before old caches are removed.
self.addEventListener('activate',e=>{e.waitUntil((async()=>{const nc=await caches.open(C);for(const k of await caches.keys()){if(k===C)continue;const oc=await caches.open(k);for(const rq of await oc.keys()){if(!(await nc.match(rq))){const r=await oc.match(rq);if(r&&r.ok)await nc.put(rq,r)}}await caches.delete(k)}await self.clients.claim()})())});
const fromCache=r=>caches.match(r,{ignoreSearch:true}).then(x=>x||(r.mode==='navigate'?caches.match('./index.html').then(y=>y||caches.match('./')):undefined));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 const net=fetch(r.url,{cache:'no-store'});
 const slow=new Promise(ok=>setTimeout(ok,r.mode==='navigate'?6000:15000));
 e.respondWith(Promise.race([net.then(res=>({res})),slow.then(()=>({slow:1}))]).then(async o=>{
   if(o.slow){const c=await fromCache(r);if(c)return c;o={res:await net}}
   const res=o.res;if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r.mode==='navigate'?'./index.html':r,cp));return res}
   return(await fromCache(r))||res;
 }).catch(()=>fromCache(r).then(x=>x||Response.error())))});

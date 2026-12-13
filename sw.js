// Speichert die App, damit sie auch ohne Internet laeuft
const C='arabisch-3',FILES=['./','manifest.webmanifest','icon-192.png','icon-512.png'];
async function fonts(c){try{const h=await(await fetch('./')).text(),m=h.match(/href="(https:\/\/fonts\.googleapis\.com\/css2[^"]+)"/);if(!m)return;
const u=m[1].replace(/&amp;/g,'&'),r=await fetch(u,{mode:'cors'}),t=await r.clone().text();await c.put(u,r);
await Promise.allSettled([...t.matchAll(/url\((https:[^)]+)\)/g)].map(x=>c.add(x[1])))}catch(e){}}
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(async c=>{await c.addAll(FILES);await fonts(c);await self.skipWaiting()})));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('arabisch-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
if(r.mode==='navigate'){e.respondWith(fetch(u.origin+u.pathname,{cache:'no-cache'}).then(x=>{if(x.ok){const y=x.clone();caches.open(C).then(c=>c.put('./',y))}return x}).catch(()=>caches.match('./')));return}
if(u.origin===location.origin||u.host.startsWith('fonts.'))e.respondWith(caches.match(r,{ignoreVary:true}).then(x=>x||fetch(r)))});

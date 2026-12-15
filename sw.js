const V='senro-v50',MC='senro-media-2';
const FILES=['./','index.html','three.min.js','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable-512.png','apple-touch-icon.png','favicon-32.png','dmama_key2.jpg','neko_thumb.jpg','dmama_thumb.jpg','ritsu_key2.jpg','ritsu_thumb2.jpg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&k!==MC).map(k=>caches.delete(k)))).then(()=>caches.open(MC)).then(c=>Promise.all(['dmama_in.mp4','neko_vo1.mp3','dmama_vo1.mp3','neko_vo2.mp3','dmama_vo2.mp3','ritsu_in.mp4','ritsu_in2.mp4','ritsu_in3.mp4'].map(f=>c.delete(f,{ignoreSearch:true})))).catch(()=>{}).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(u.origin!==location.origin){e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp));}return res;}).catch(()=>m)));return;}
 if(r.mode==='navigate'||u.pathname.endsWith('.html')||u.pathname.endsWith('/')){
  e.respondWith(fetch(r.url,{cache:'no-cache',credentials:'same-origin'}).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put('index.html',cp));}return res;}).catch(()=>caches.match('index.html')));return;}
 if(/\.(mp4|mp3)$/.test(u.pathname)){e.respondWith(caches.open(MC).then(c=>c.match(r,{ignoreSearch:true}).then(m=>m||fetch(r).then(res=>{if(res.status===200)c.put(r,res.clone());return res;}))));return;}
 e.respondWith(caches.match(r).then(m=>m||fetch(r)));});

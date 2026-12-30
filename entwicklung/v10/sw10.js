// Runde 87 (Nero 30.12.: in der Gondel mit schlechtem Netz spielen): Das ganze Spiel liegt nach dem ersten Laden auf dem Gerät
const STAND=/*STAND*/'',DATEIEN=/*DATEIEN*/[],C='kf10-'+STAND,X='kf10-extern',v='?v='+encodeURIComponent(STAND);
const FEST=/three\.module|\/jsm\/|icon-|manifest/;
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(C);let i=0;const L=['./',...DATEIEN.map(f=>FEST.test('/'+f)||f==='index.html'?f:f+v)];
 // vier nebeneinander, jede Datei bis zu drei Versuche
 const eins=async()=>{while(i<L.length){const f=L[i++];for(let k=0;;k++)try{const r=await fetch(f,{cache:FEST.test('/'+f)||f.includes('?v=')?'default':'reload'});if(!r.ok)throw 0;await c.put(f,r);break}catch(q){if(k>1)throw new Error('Datei fehlt: '+f);await new Promise(g=>setTimeout(g,800))}}};
 await Promise.all([eins(),eins(),eins(),eins()]);await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('kf10-')&&k!==C&&k!==X)await caches.delete(k);await self.clients.claim()})()));
const frist=(p,ms)=>Promise.race([p,new Promise((g,f)=>setTimeout(()=>f(new Error('zu langsam')),ms))]);
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
 // Gesichts- und Körpererkennung: einmal geladen, bleibt sie
 if(/cdn\.jsdelivr\.net$|^storage\.googleapis\.com$/.test(u.hostname)){if(!/mediapipe/.test(u.pathname))return;e.respondWith((async()=>{const c=await caches.open(X),t=await c.match(q);if(t)return t;const r=await fetch(q);if(r.ok)c.put(q,r.clone());return r})());return}
 if(u.origin!==location.origin||!u.href.startsWith(self.registration.scope))return;
 // Die Seite selbst: zuerst das Netz, damit neue Fassungen ankommen; nach 2,5 Sekunden ohne Antwort die gespeicherte
 if(q.mode==='navigate'){e.respondWith((async()=>{const c=await caches.open(C);try{const r=await frist(fetch(q),2500);if(r.ok)return r;throw 0}catch(x){return await c.match('./')||fetch(q)}})());return}
 e.respondWith((async()=>{const c=await caches.open(C),t=await c.match(q);if(t)return t;try{const r=await fetch(q);return r}catch(x){const a=u.searchParams.has('v')&&u.searchParams.get('v')!==STAND?null:await c.match(q,{ignoreSearch:true});if(a)return a;throw x}})())});

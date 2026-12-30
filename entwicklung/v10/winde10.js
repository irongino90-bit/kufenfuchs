// Runde 93: Starts an der Winde, Paddeln, ans Ufer, überspringen. node winde10.js
const G=require('./sim10.js'),W=G.WST;let f=0;const ok=(b,...t)=>{if(!b)f++;console.log(b?'ok    ':'FALSCH',...t)};
function neu(ev,ws,len){G.KB.an=0;G.CFG.hand=2;G.HAND.jx=G.HAND.jy=0;G.CFG.wstart=ws;G.CFG.seill=len||1000;G.CFG.wfall=0;G.weltSetzen('aare');G.start(ev);return G.S}
const lauf=(n,fn)=>{let i=0;for(;i<n;i++){if(fn&&fn(G.S,i))break;G.tick();G.upd(1/60)}return i/60};
for(const ev of [2,3,4]){let s=neu(ev,2);const x0=s.x;ok(s.sw&&s.sw.p==='bereit','Level',ev,'Landstart: steht am Ufer, x',x0.toFixed(1),'Höhe über Wasser',(s.y-G.surf(0,s.d)).toFixed(2));W.tu(0);const t=lauf(400,s=>!s.sw);ok(!G.S.sw&&t<3,'  auf dem Wasser nach',t.toFixed(1),'s, Tempo',G.S.v.toFixed(1),'x',G.S.x.toFixed(1));lauf(300);ok(G.S.v>6&&!G.S.fall&&!G.S.sw,'  fährt weiter, Tempo',G.S.v.toFixed(1))}
{const s=neu(2,1);ok(s.sw.p==='wasser','Wasserstart');const t=lauf(600,s=>!s.sw);ok(t<4&&G.S.v>6,'  oben nach',t.toFixed(1),'s')}
for(const L of [250,500,1000]){const s=neu(2,3,L),d0=s.d;ok(s.sw.p==='lauf','Seil ausziehen',L,'m, ab',Math.round(d0));G.HAND.jy=-1;const t=lauf(60*150,s=>s.sw&&s.sw.p==='bereit');G.HAND.jy=0;ok(Math.abs((d0+16)-G.S.d-L)<60,'  Seil am Ende',Math.round(d0+16-G.S.d),'m nach',Math.round(t),'s mit Raffen')}
{let s=neu(2,3);W.tu(1);ok(G.S.sw.p==='bereit'&&G.S.d<1905,'Ganz ausziehen springt ans Ende');W.tu(2);ok(!G.S.sw&&G.S.v>5,'Überspringen fährt sofort')}
for(const x of [-9,0,9]){let s=neu(2,0);ok(!s.sw,'gleich fahren: wie bisher');s.count=0;lauf(120);s=G.S;s.x=x;s.d=2200;s.safe=0;G.crash('Probe');for(let i=0;i<400&&G.mode==='fall';i++){G.tick();G.fallUpd(1/60)}ok(s.sw&&s.sw.p==='paddel','nach dem Sturz paddeln');const t=lauf(1200,s=>!s.sw);ok(!G.S.sw&&t<12,'  wieder unterwegs nach',t.toFixed(1),'s');
 s.safe=0;G.crash('Probe');for(let i=0;i<400&&G.mode==='fall';i++){G.tick();G.fallUpd(1/60)}lauf(80);W.tu(1);const u=lauf(1500,s=>s.sw&&s.sw.p==='bereit');ok(s.sw&&s.sw.p==='bereit','  ans Ufer in',u.toFixed(1),'s, x',s.x.toFixed(1))}
{const s=neu(0,2);ok(!s.sw,'Session bleibt ohne Umweg')}
G.CFG.wstart=0;console.log(f?f+' Fehler':'alles gut');

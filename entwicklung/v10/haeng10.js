// Runde 69: kommt er nach dem Stillstand wieder in Fahrt? node haeng10.js
const G=require('./sim10.js'),H=G.HAND,O=G.OFFEN;
function neu(w){G.KB.an=0;G.KB.t={};G.CFG.hand=1;H.jx=H.jy=0;H.w=H.deg=H.pr=H.nul=0;G.S&&(G.S.lift=null);G.CFG.spin=1;G.yaw(0);G.weltSetzen(w);G.start(0);const s=G.S;s.count=0;O.liftT=1e9;H.z=H.zt=H.zr=0;for(let i=0;i<240;i++){G.tick();G.upd(1/60)}return s}
const set=x=>{H.w=x;H.deg+=(x-H.deg)*.5};
for(const W of ['laax','okar','oshred','ostadt'])for(const [n,a,b,mit] of [['Kurve bis Stand, dann gerade',28,0,0],['Kurve bis Stand, dann gegen',28,-20,0],['Kurve bis Stand, dann Mitte',28,0,1],['quer bis Stand, dann gerade',50,0,0],['quer bis Stand, dann Mitte',50,0,1]]){
 let s=neu(W),r=[];const f=(sek,x)=>{for(let i=0;i<60*sek;i++){set(x);G.tick();s=G.S;s.safe=9;G.upd(1/60)}};
 const th0=O.th;for(let i=0;i<60*8;i++){set(a>40?Math.min(a,i*.5):a);G.tick();G.S.safe=9;G.upd(1/60);if(G.S.v2<.15&&i>60)break}
 s=G.S;const k=((O.th-th0)*57.3).toFixed(0),q=Math.round(H.z);if(mit)G.mitteH();for(let i=0;i<4;i++){f(1.5,b);r.push(s.v2.toFixed(1))}
 console.log(W.padEnd(7),n.padEnd(30),'steht nach Kurve',k+'°','Brett',q,'→ Tempo alle 1.5 s',r.join(' '),'| Kurve',((O.th-th0)*57.3).toFixed(0),'z',Math.round(H.z),s.halt?'HALT':'',s.zuFuss?'ZU FUSS':'')}

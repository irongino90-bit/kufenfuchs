// Runde 81: Kante. Carven, Driften, Fangen, Wechsel. node schnitt10.js
const G=require('./sim10.js'),H=G.HAND,O=G.OFFEN;
const lauf=(W,v0,f,sek)=>{G.KB.an=0;G.CFG.hand=1;G.weltSetzen(W);G.start(0);const s=G.S;s.count=0;O.liftT=1e9;H.nul=0;H.z=H.zt=H.zr=0;H.w=H.deg=H.pr=H.bw=0;for(let i=0;i<120;i++){G.tick();s.safe=9;G.upd(1/60)}s.v=v0;let th=O.th,R=[];for(let i=0;i<60*sek;i++){const w=f(i/60);H.w=w;H.deg+=(w-H.deg)*.5;G.tick();s.safe=9;G.LEER.ein=performance.now();G.upd(1/60);R.push({t:i/60,w,r:(O.th-th)*57.3*60,a:(s.sa||0)*57.3,v:s.v,luft:s.air});th=O.th}return R};
const m=(R,a,b,k)=>{const q=R.filter(x=>x.t>=a&&x.t<b&&!x.luft);return q.reduce((s,x)=>s+x[k],0)/Math.max(1,q.length)};
for(const [W,v] of [['oshred',10],['oshred',15],['okar',14],['laax',12],['ostadt',7]]){
 const o=[];for(const k of [10,16,22,28]){const R=lauf(W,v,t=>Math.min(k,t*50),2.2),r=m(R,1.2,2.2,'r'),vv=m(R,1.2,2.2,'v');o.push(k+'°: '+r.toFixed(0)+'°/s R'+Math.abs(vv/(r/57.3)).toFixed(0)+'m Brett '+m(R,1.2,2.2,'a').toFixed(0)+'° v'+R[R.length-1].v.toFixed(1))}
 console.log(W.padEnd(7),v,'|',o.join(' | '));
 const D=lauf(W,v,t=>t<1.6?28*Math.min(1,t*4):0,3.4),mx=Math.max(...D.map(x=>Math.abs(x.a))),zu=D.find(x=>x.t>1.6&&Math.abs(x.a)<3),sp=Math.max(...D.slice(8).map((x,i)=>x.luft?0:Math.abs(x.r-D[i+7].r)));
 const S=lauf(W,v,t=>20*Math.sign(Math.sin(t*3.2)),6);
 console.log('        loslassen: Brett bis',mx.toFixed(0)+'°, fängt sich nach',zu?(zu.t-1.6).toFixed(2)+'s':'nie FALSCH','| grösster Sprung',sp.toFixed(1),sp>22?'RUCK':'','| Schwünge',S[S.length-1].v.toFixed(1),'Brett max',Math.max(...S.map(x=>Math.abs(x.a))).toFixed(0)+'°',D.some(x=>!isFinite(x.v))?'error':'')}

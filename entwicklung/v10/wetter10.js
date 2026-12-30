// Runde 90: verändert das Wetter die Fahrt, und ist «schön» genau wie vorher? node wetter10.js
const G=require('./sim10.js'),W=G.OFFEN;let f=0;const ok=(b,...t)=>{if(!b)f++;console.log(b?'ok    ':'FALSCH',...t)};
function lauf(welt,wett,kipp,sek,v0){G.KB.an=0;G.CFG.hand=0;G.CFG.zeit=0;G.CFG.wett=wett;G.HAND.jx=G.HAND.jy=0;G.weltSetzen(welt);G.start(0);const s=G.S,O=G.OFFEN;s.count=0;O.liftT=1e9;s.safe=99;s.v=v0;const w=G.WETTER;w.t=0;w.neu=1;w.tick(.01);w.nass=w.hier()&&w.regen()?w.w.n:0;const th=O.th;let vs=0,n=0;for(let i=0;i<sek*60;i++){s.safe=9;G.tilt(kipp*18);if(kipp)s.v=v0;G.tick();G.upd(1/60);if(s.fall)break;vs+=s.v;n++}return{v:vs/n,ve:s.v,dreh:Math.abs(O.th-th)*57.3,n}}
if(!G.WETTER)throw 'WETTER fehlt in sim10.js';
{const a=lauf('laax',0,0,8,9),n=lauf('laax',1,0,8,9),e=lauf('laax',4,0,8,9);console.log('Laax geradeaus, mittleres Tempo: schön',a.v.toFixed(1),'Neuschnee',n.v.toFixed(1),'Eis',e.v.toFixed(1));ok(n.v<a.v-.3,'Neuschnee bremst');ok(e.v>=a.v,'Eis bremst nicht')}
{const a=lauf('laax',0,.9,2.5,13),e=lauf('laax',4,.9,2.5,13);console.log('Laax Bogen in 2,5 s: schön',a.dreh.toFixed(0)+'°','Eis',e.dreh.toFixed(0)+'°');ok(e.dreh<a.dreh*.92,'Auf Eis wird der Bogen weiter')}
{const a=lauf('ostadt',0,.9,2,8),e=lauf('ostadt',1,.9,2,8);console.log('Freistadt Bogen in 2 s: trocken',a.dreh.toFixed(0)+'°','nass',e.dreh.toFixed(0)+'°');ok(e.dreh<=a.dreh+1,'Nasser Beton hält nicht mehr als trockener')}
{const w=G.WETTER;G.CFG.wett=0;w.neu=1;w.tick(.01);ok(w.halt()===1||w.nass>0,'schön: Halt unverändert');w.nass=0;ok(w.halt()===1&&w.neuschnee()===0,'schön: nichts verändert')}
console.log(f?f+' Fehler':'alles gut');

// Runde 73: Absteigen auf dem Brett ohne Schummeln: er rollt von selbst, das Tempo wird nie von Hand gesetzt. node steig10.js
const G=require('./sim10.js'),K=G.KAM,C=G.CFG;
function neu(w){C.hand=0;C.kam=1;C.kams=1;K.ok=1;K.da=1;K.sic=6;K.geh=0;G.weltSetzen(w);G.start(0);const s=G.S;s.count=0;for(let i=0;i<180;i++){G.tick();G.BRET.t=performance.now();G.upd(1/60)}return s}
for(const w of ['ostadt','obeton','oshred','laax'])for(const [n,weg,ruhig,soll] of [['daneben, Brett ruhig',1,1,1],['daneben, Brett bewegt sich',1,0,0],['auf dem Brett',0,1,0]]){const s=neu(w),v0=s.v;K.wS=0;let ab=0;for(let i=0;i<300&&G.S===s;i++){G.tick();G.BRET.t=ruhig?performance.now()-5000:performance.now();G.steig(weg);G.upd(1/60);if(s.zuFuss&&!ab)ab=i/60}console.log(!!ab===!!soll?'ok   ':'FALSCH',w.padEnd(8),n.padEnd(28),'Tempo vorher',v0.toFixed(1),'abgestiegen nach',ab.toFixed(1),'s')}
{const s=neu('oshred');for(let i=0;i<200;i++){G.tick();if(i===5)G.FUSS.knopfGeh();G.upd(1/60)}console.log(s.zuFuss?'ok   ':'FALSCH','Knopf Gehen auf dem Brett')}
{C.kam=0;const s=neu('ostadt'),v=s.v;G.push&&G.push(1);C.kam=1;const a=G.FUSS.kannPush();console.log(a?'ok   ':'FALSCH','pushen möglich bei',s.v.toFixed(1))}

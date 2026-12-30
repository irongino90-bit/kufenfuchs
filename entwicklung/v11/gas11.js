// Variante 11: Gas an der Winde. node gas11.js (sim10.js mit Pfad kantenfuchs11 daneben)
const G=require(process.env.SIM||'./sim10.js');let f=0;const ok=(b,...t)=>{if(!b)f++;console.log(b?'ok    ':'FALSCH',...t)};
function lauf(wg,jy){G.KB.an=0;G.CFG.hand=2;G.HAND.jx=0;G.CFG.wstart=0;G.CFG.wgas=wg;G.weltSetzen('aare');G.start(2);G.S.d=1900;G.S.count=0;G.HAND.jy=jy;let v=0,n=0;for(let i=0;i<900;i++){G.tick();G.upd(1/60);if(i>500&&!G.S.air&&G.mode==='play'){v+=G.S.v;n++}}G.HAND.jy=0;return v/n}
const a=lauf(0,0),b=lauf(1,0),c=lauf(1,-1),d=lauf(1,1);
ok(b>.75*a&&b<1.15*a,'selber geben, Stick in der Mitte:',b.toFixed(1),'gegen von allein',a.toFixed(1));ok(c>b*1.08,'Stick nach vorn zieht stärker',c.toFixed(1));ok(d<b*.9&&d>2,'Stick zurück lässt nach',d.toFixed(1));ok(G.CFG.winch===1||G.CFG.winch===undefined,'Einstellung Tempo bleibt',G.CFG.winch);console.log(f?f+' Fehler':'alles gut');

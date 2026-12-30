// Variante 11, Runde 3: Academy und Clubkeller. node acad11.js (neben sim10.js mit Pfad kantenfuchs11)
const G=require(process.env.SIM||'./sim10.js'),H=G.HAND,O=G.OFFEN;let F=0;const ok=(b,...t)=>{if(!b)F++;console.log(b?'ok    ':'FALSCH',...t)};
const lauf=(w,e,sek,f)=>{G.KB.an=0;G.CFG.hand=2;G.CFG.wgas=0;G.weltSetzen(w);G.start(e);const s=G.S;s.count=0;H.jx=H.jy=0;H.z=H.zt=H.zr=0;const r={mn:9,mx:-9,raus:0,fall:'',flip:0,T:[],s};let l=s.toast;for(let i=0;i<60*sek;i++){f&&f(s,i/60,r);G.tick();G.upd(1/60);if(G.S!==s||G.mode==='fall'){r.fall=(s.fall&&s.fall.msg||'?')+' bei '+(i/60).toFixed(1);break}if(!isFinite(s.y+s.v)){r.fall='NaN';break}r.mn=Math.min(r.mn,s.y);r.mx=Math.max(r.mx,s.y);if(!O.W.innen(O.px,O.pd))r.raus++;if(s.toast!==l){l=s.toast;r.T.push(l)}}return r};
const pump=(s,t)=>{H.jy=Math.sin(t*3.2)*.8};
for(const [n,w,e,mi,ma] of [['Bowl','oacad',1,-2.2,-1.2],['Miniramp','oacad',2,0,.9],['Vert','oacad',3,0,1.2],['Club','oclub',0,0,.8]]){const r=lauf(w,e,25,pump);ok(!r.fall&&r.mx>ma&&r.raus<60,n,'pumpen: Höhe',r.mn.toFixed(2),'bis',r.mx.toFixed(2),'draussen',(r.raus/60).toFixed(1),r.fall,r.T.slice(0,4).join(' · '))}
{const r=lauf('oacad',0,60,(s,t)=>{H.jx=.45*Math.sin(t*.7)});ok(r.raus<120&&!/NaN/.test(r.fall),'frei durch die Halle, draussen',(r.raus/60).toFixed(1),r.fall)}
{const r=lauf('oacad',4,20);ok(!r.fall&&r.mx>2&&r.mx<7.4,'Trampolin: Höhe bis',r.mx.toFixed(2),r.fall)}
for(const [n,y] of [['Backflip',1],['Frontflip',-1]]){let g=0;const r=lauf('oacad',4,14,(s,t,r)=>{H.jy=0;if(s.air&&s.tra>=5&&!g&&s.airT>.05){H.jy=y;G.handFlip();g=s.flips?1:g}if(s.flips)r.flip=1});ok(r.flip&&!r.fall,n,'auf dem Trampolin',r.fall,r.T.slice(-4).join(' · '))}
{const r=lauf('oacad',4,20,(s,t)=>{H.jy=t>6?-1:0});ok(!G.S.air||r.s.tra<2,'nach vorn gedrückt fährt er hinunter, d',O.pd.toFixed(1),r.fall)}
{G.weltSetzen('laax');G.start(0);const q=G.OW.laax.resort;ok(q.acad&&q.club,'Türen am Resort',JSON.stringify([q.acad,q.club,q.c]))}
console.log(F?F+' Fehler':'alles gut');

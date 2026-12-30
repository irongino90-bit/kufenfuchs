// Runde 91: Aufgaben zählen richtig, frei fahren zeigt keine, und die Fahrt bleibt gleich. node aufg10.js
const G=require('./sim10.js'),A=G.AUFG,H=G.HAND;let f=0;const ok=(b,...t)=>{if(!b)f++;console.log(b?'ok    ':'FALSCH',...t)};
function neu(W,an){G.KB.an=0;G.CFG.hand=0;G.CFG.wett=0;G.CFG.aufg=an;G.weltSetzen(W);G.start(0);const s=G.S;s.count=0;G.OFFEN.liftT=1e9;A.akt=null;return s}
const lauf=(s,n,fn)=>{for(let i=0;i<n;i++){s.safe=9;fn&&fn(i);G.tick();G.upd(1/60)}};
for(const W of ['laax','oshred','ostadt','osee','oflug','omx']){const s=neu(W,1);lauf(s,240);ok(!!A.akt&&A.text().length===3,W.padEnd(7),A.akt&&A.akt.t,'|',A.text()&&A.text()[1])}
{const s=neu('laax',0);lauf(s,240);ok(!A.akt,'frei fahren: keine Aufgabe')}
// jede Aufgabe mit passenden Ereignissen füttern
const log={T:1.6,deg:360,gr:'Indy',from:'jump',p:100,n:'x'};
for(const [W,K] of [['laax','schnee'],['ostadt','skate'],['osee','sonst']])for(const q of A.POOL[K]){if(q==='ort')continue;const s=neu(W,1);lauf(s,200);A.akt={t:q[0],n:q[1],f:q[2],ohne:q[3],zeit:q[4]||0,ist:0,rest:q[4]||0,set:new Set()};A.li=s.log.length;A.pi=(s.pl||[]).length;A.sc=s.score;A.st=s.falls;let n=0,g=null;g=A.akt;
 while(!g.fertig&&n++<80){s.log.push(Object.assign({},log,{deg:180+180*(n%3)}));s.log.push({T:0,m:6,from:'grind'});(s.pl=s.pl||[]).push([['Kickflip','Heelflip','Butter 180'][n%3],60,s.t]);s.score+=60;s.v2=/km/.test(g.t)?20:s.v2;A.tick(1/60);if(/Bögen/.test(g.t)){s.v=9;s.air=false;s.grind=null;s.lean=n%2?1:-1;for(let i=0;i<40;i++)A.tick(1/60)}if(/Minute ohne/.test(g.t)){s.v2=5;for(let i=0;i<120;i++)A.tick(1/60)}}
 ok(g.fertig,W.padEnd(7),q[0])}
{const s=neu('laax',1);A.akt=null;const z=A.ortZiel();ok(z&&z.dy<0,'Ortsziel liegt tiefer:',z&&z.n,z&&Math.round(z.w)+' m')}
console.log(f?f+' Fehler':'alles gut');

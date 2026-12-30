// Runde 96: Game of SKATE, Ablauf mit nachgestellten Tricks. node skateg10.js
const fs=require('fs'),G=require('./sim10.js');let f=0;const ok=(b,...t)=>{if(!b)f++;console.log(b?'ok    ':'FALSCH',...t)};
const X=G.lade(fs.readFileSync(__dirname+'/tricks10.js','utf8')+';'+fs.readFileSync(__dirname+'/skate10.js','utf8')+';return GOS');
for(const [t,s] of [['Ollie','Ollie'],['Kickflip','Kickflip'],['Frontside 180 Kickflip','Kickflip'],['Varial Flip','Varial Flip'],['360 Flip','360 Flip'],['50-50','50-50'],['Backside 360','360']])ok(X.was(t)===s,t,'→',X.was(t));
function spiel(modus,koennen){G.CFG.aufg=modus;G.weltSetzen('obeton');G.start(0);const s=G.S;s.count=0;X.g=null;X.ss=null;let n=0,z=0,ende='';while(n++<200000){s.safe=9;s.t+=1/30;X.tick(1/30);const g=X.g;if(!g)continue;if(g.p==='pause'&&/hast? SKATE|hat SKATE/.test(g.sag)){ende=g.sag;break}if(g.p!=='pause'&&n%60===0){const F=X.T.map(q=>q[0]).filter(q=>!g.war.includes(q)),t=g.p==='vor'?F[Math.floor(Math.random()*F.length)]||'Ollie':g.trick,gut=Math.random()<koennen;s.log.push({T:.6});(s.pl=s.pl||[]).push([gut?(1?({'180':'Frontside 180','360':'Backside 360','Doppelter Boardflip':'Double Kickflip'}[t]||t):t):'Straight Air',10,s.t])}}return[ende,n/30]}
let g=0;for(let i=0;i<30;i++){const [e,t]=spiel(2,.95);if(/Gewonnen/.test(e))g++;if(i<2)console.log(e,Math.round(t)+' s')}ok(g>20,'guter Spieler gewinnt meist:',g,'von 30');
let v=0;for(let i=0;i<30;i++){const [e]=spiel(2,.15);if(/Du hast/.test(e))v++}ok(v>20,'schwacher Spieler verliert meist:',v,'von 30');
{const [e]=spiel(3,.6);ok(/Spieler [12] hat SKATE/.test(e),'zu zweit:',e)}
G.CFG.aufg=0;console.log(f?f+' Fehler':'alles gut');

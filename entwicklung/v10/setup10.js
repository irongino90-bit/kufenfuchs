// Prüft das Park-Setup: liegt in der Landezone eines Kickers (bis 14 m dahinter, Kickerbreite plus 1,5 m) ein Rail, eine Box oder ein anderer Kicker? Aufruf: node setup10.js welt [welt ...]
const G=require('./sim10.js');
for(const w of process.argv.slice(2)){G.weltSetzen(w);G.start(0);const U=G.OBJ,K=U.filter(o=>o.t==='kick');let n=0;
 console.log(w,'Objekte',U.length,'Kicker',K.length);
 for(const k of K){const ro=k.ro||0,L=G.KICK[k.kind].dep,hw=k.hw||G.KICK[k.kind].hw||1.5;for(const o of U){if(o===k||!/^(rail|kick|platt)$/.test(o.t))continue;const ol=o.t==='kick'?G.KICK[o.kind].dep:(o.len||0),r2=o.ro||0;let hit=null;
   for(let t=0;t<=ol;t+=.5){const a=o.x+t*Math.sin(r2)-k.x,b=o.d+t*Math.cos(r2)-k.d,u=a*Math.sin(ro)+b*Math.cos(ro),q=a*Math.cos(ro)-b*Math.sin(ro);if(u>L+.3&&u<L+14&&Math.abs(q)<hw+(+process.env.RAND||.4)){hit=[u-L,q];break}}
   if(hit){n++;console.log('  Kicker',k.kind,'@',k.x.toFixed(0),k.d.toFixed(0),'ro',(ro*57.3).toFixed(0),'→',o.t,o.kind||'','@',o.x.toFixed(0),o.d.toFixed(0),'ro',(r2*57.3).toFixed(0),'len',ol,': ',hit[0].toFixed(1),'m dahinter, quer',hit[1].toFixed(1))}}}
 console.log('  Treffer',n)}

// Motocross-Tricks im Rechner prüfen: Whip, Superman, Nac-Nac, Backflip, Landung im Trick, Gas durch Lehnen
const G=require('./sim10.js');G.yaw(0);
function lauf(name,plan,vor){G.weltSetzen('omx');G.start(0);if(vor)vor();let n=0,hoch=0,flips=0;const s0=G.S;while(G.S.count>0&&n++<900){G.upd(1/60)}n=0;
 while(n++<60*7&&(G.mode==='play'||G.mode==='fall')){G.tick&&G.tick();const s=G.S,t=n/60;if(G.mode==='play'&&t>1.5&&!hoch){hoch=1;s.y=G.surf(s.x,s.d)+11;s.air=true;s.airT=.3;s.vy=6;s.from='jump';s.safe=0}
  const q=hoch&&s.air?plan(t-1.5):[0,0,0];G.tilt(q[0]);G.ori(q[1],q[2]);G.upd(1/60);flips=Math.max(flips,s.flips||0)}
 const s=G.S;console.log(name.padEnd(26),G.mode,'Punkte',s.score,'Stürze',s.falls,'Flips',flips,'v',s.v2.toFixed(1),'|',(s.pl||[]).map(p=>p[0]+' '+p[1]).join(', '),'|',s.fall?s.fall.msg:'')}
const P=+process.env.PR||16;
lauf('nichts',t=>[0,0,0]);
lauf('Whip kurz',t=>[t<.8?.6:0,0,0]);
lauf('Whip extrem',t=>[t<1?1:0,0,0]);
lauf('Whip bis Landung',t=>[1,0,0]);
lauf('Superman',t=>[0,t<.9?P:0,0]);
lauf('Superman bis Landung',t=>[0,P,0]);
lauf('Nac-Nac',t=>[t<.9?.7:0,t<.9?P:0,0]);
lauf('Backflip',t=>[0,t<.6?-P:0,0]);
// Gas durch Lehnen: ohne Lehnen rollt er aus, mit Lehnen zieht er
for(const [n,pr] of [['Gas aus, nichts',0],['Gas durch Lehnen',-P]]){G.weltSetzen('omx');G.start(0);G.CFG.mxgas=1;let k=0;while(G.S.count>0&&k++<900)G.upd(1/60);for(let i=0;i<60*4;i++){G.tilt(0);G.ori(pr,0);G.upd(1/60)}console.log(n.padEnd(26),'v nach 4 s',G.S.v2.toFixed(1));G.CFG.mxgas=0}

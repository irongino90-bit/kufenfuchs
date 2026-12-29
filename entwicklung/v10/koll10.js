// Fährt aus acht Richtungen gerade auf jedes feste Ding zu: node koll10.js [welt ...]   Ausgabe je Art: getroffen (Sturz oder abgeprallt) von Versuchen
const G=require('./sim10.js');G.yaw(0);const FEST=/^(baum|fels|mast|huette|bergst|bau|haus|lampe|zelt|tipi|bogen|leute|bonk|M:.*)$/;
for(const w of (process.argv.slice(2).length?process.argv.slice(2):['ostadt','ogross','laax','okar','oshred','omx','omx2','obeton','osee','oinsel'])){G.weltSetzen(w);G.start(0);const O=G.OFFEN,W=G.OW[w],erg={};
 let L=G.OBJ.filter(o=>FEST.test(o.t)&&!(o.t==='bau'&&(o.hohl||o.wallride))).map(o=>[o.t,o]).concat((W.moebel||[]).filter(o=>!/strich|liftmast|rundhaus|holzhaus|bergstation|liftstation/.test(o.m)).map(o=>['M:'+o.m,o]));
 const je={};L=L.filter(([t])=>(je[t]=(je[t]||0)+1)<=14);
 for(const [t,o] of L)for(let k=0;k<8;k++){const a=k*Math.PI/4+.2,dist=t==='bergst'?46:t==='bau'?22:11,x=o.x-Math.sin(a)*dist,d=o.d-Math.cos(a)*dist;if(W.innen&&(!W.innen(x,d)||!W.innen(o.x-Math.sin(a)*2,o.d-Math.cos(a)*2)))continue;
  G.start(0);const s=G.S;s.count=0;O.setz(a,x-(s.x*Math.cos(a)+s.d*Math.sin(a)),d-(-s.x*Math.sin(a)+s.d*Math.cos(a)));O.lp=[x,d];O.ly=undefined;O.um=null;O.wend=0;O.liftT=1e9;s.y=G.surf(s.x,s.d);s.v=8;s.vx=0;s.safe=0;s.air=false;G.tilt(0);
  let hit=0,nah=1e9;for(let i=0;i<60*(dist/8+1.6);i++){G.tick();G.upd(1/60);if(G.mode==='fall'){hit=1;break}if(G.mode!=='play')break;const q=G.S,th=O.th;let e=Math.abs(th-a);if(e>1.2){hit=1;break}const P=O.v2r(q.x,q.d);nah=Math.min(nah,Math.hypot(P[0]-o.x,P[1]-o.d))
   // Spur halten: er soll wirklich auf die Mitte zufahren
   ;const r=O.r2v(o.x,o.d);if(r[1]>q.d+1)G.tilt(Math.max(-1,Math.min(1,(r[0]-q.x)*.5)))}
  if(!hit&&nah>.55)continue;const E=erg[t]||(erg[t]=[0,0]);E[1]++;E[0]+=hit}
 console.log(w,Object.entries(erg).map(([t,e])=>t+' '+e[0]+'/'+e[1]).join(' · '))}

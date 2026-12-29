// Runde 71: Butter mit dem Daumen schräg nach hinten oder vorn. node daumen10.js
const G=require('./sim10.js'),H=G.HAND;
for(const hand of [2,1])for(const W of ['laax','oshred','ostadt','schnee'])for(const [n,x,y,d] of [['hinten rechts 1.2 s',.7,.7,1.2],['hinten links 0.4 s',-.7,.7,.4],['flacher Winkel 0.8 s',.88,.45,.8],['vorn rechts 0.8 s',.7,-.7,.8],['nur seitlich',.9,.1,.8],['nur hinten',.1,.95,.8]]){
 G.KB.an=0;G.CFG.hand=hand;H.jx=H.jy=0;H.w=H.deg=H.pr=H.nul=0;G.S&&(G.S.lift=null);G.CFG.spin=1;G.yaw(0);G.weltSetzen(W);G.start(0);const s=G.S;s.count=0;G.OFFEN.liftT=1e9;H.z=H.zt=H.zr=0;for(let i=0;i<240;i++){G.tick();G.upd(1/60)}if(s.v<8)s.v=8;
 const v=s.v2,z=H.z;let bt=0,air=0,to=s.toast,ev=[];for(let i=0;i<200;i++){const an=i/60<d;H.jx=an?x:0;H.jy=an?y:0;G.tick();s.safe=9;G.upd(1/60);if(s.bt)bt++;if(s.air)air++;if(s.toast!==to)ev.push(to=s.toast)}
 console.log(hand===2?'Daumen ':'Kippen+',W.padEnd(7),n.padEnd(20),'gedreht',String(Math.round(H.z-z)).padStart(5),'Butter',(bt/60).toFixed(1),'Luft',(air/60).toFixed(1),'v',v.toFixed(1)+'→'+s.v2.toFixed(1),s.fall?'STURZ':'','|',ev.join(' · '))}

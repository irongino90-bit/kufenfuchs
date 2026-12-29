// Runde 64: quer stellen = anhalten. In der Hand (Winkel), am Computer (Pfeil halten), Daumen am Anschlag, auf dem Brett. Dazu Flip-Tempo und Bügellift
const G=require('./sim10.js'),H=G.HAND,KB=G.KB;
function neu(w,hand){KB.an=0;KB.t={};G.CFG.hand=hand;H.jx=H.jy=0;H.w=0;H.deg=0;H.nul=0;G.S&&(G.S.lift=null);if(!hand&&G.CFG.spinB!==undefined)delete G.CFG.spinB;G.CFG.spin=1;G.yaw(0);G.weltSetzen(w);G.start(0);const s=G.S;s.count=0;G.OFFEN.liftT=1e9;if(hand)H.z=H.zt=0;for(let i=0;i<60*4;i++){G.tick();G.tilt(0);G.upd(1/60)}s.safe=9;return s}
function lauf(n,s,f){let r=[],hm=0;for(let i=0;i<60*n;i++){f(i/60);G.tick();s.safe=9;G.upd(1/60);if(i%30===0)r.push(s.v2.toFixed(1)+'/'+Math.round(G.psi()));if(G.mode!=='play'||G.S!==s){r.push(G.mode);break}}return r.join(' ')}
for(const w of ['laax','oshred','okar','ostadt','schnee','plaza','wake']){
 let s=neu(w,1);console.log(w.padEnd(7),'Hand 65°   ',lauf(5,s,t=>{H.w=t<4?65:0;H.deg=H.w}));
 s=neu(w,1);console.log(w.padEnd(7),'Hand 25°   ',lauf(3,s,t=>{H.w=25;H.deg=25}));
 s=neu(w,2);console.log(w.padEnd(7),'Daumen     ',lauf(6,s,t=>{H.jx=t<5?1:0}));H.jx=0;
 s=neu(w,2);KB.ein();KB.ab('li');console.log(w.padEnd(7),'Pfeil halten',lauf(6,s,t=>{if(t>5&&KB.t.li)KB.auf('li')}));KB.aus&&(KB.an=0);
 s=neu(w,0);console.log(w.padEnd(7),'Brett quer ',lauf(4,s,t=>{G.yaw(Math.min(88,t*300));G.tilt(0)}))}
for(const [y,vy] of [[4,5],[9,6],[16,7]])for(const n of [1,2]){const s=neu('oshred',2);s.y=G.surf(s.x,s.d)+y;s.air=true;s.airT=.6;s.vy=vy;s.from='l';let t0=0,t1=0,T=0;for(let i=0;i<600&&s.air&&G.mode==='play';i++){G.tick();if(i===6){s.flips=n;s.flipDir=-1;t0=i}G.upd(1/60);if(!t1&&s.flips&&s.flipP>=s.flips-.01)t1=i;T=i}console.log('Flip',n+'x aus',y+'m','fertig nach',((t1-t0)/60).toFixed(2)+'s','Flug',(T/60).toFixed(2)+'s',G.mode)}
for(const m of [['gerade',0,0],['kippen',.5,0],['quer',0,80]]){const s=neu('laax',0),L=G.OW.laax.lifte.find(l=>/^Pipe/.test(l.n));s.lift={L:L,ue:.9,u:.05,v:9};s.air=false;let r=[];for(let i=0;i<60*25&&s.lift;i++){G.tick();G.yaw(m[2]);G.tilt(m[1]*20);G.upd(1/60);if(i%60===0&&s.lift)r.push((s.lift.bg?s.lift.bg.x:0).toFixed(1))}console.log('Bügellift',m[0],'seitlich',r.join(' '),'|',s.lift?'noch dran':'los bei '+(s.toast||''),'v',s.v.toFixed(1),'fuss',s.fuss)}

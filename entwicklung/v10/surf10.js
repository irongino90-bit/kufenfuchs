const G=require('/home/claude/kufenfuchs/entwicklung/v10/sim10.js');G.CFG.spin=1;
function lauf(w,name,f,yawf){G.yaw(0);G.weltSetzen(w);G.start(0);let n=0,dmin=99,dmax=0,T=[];while(G.mode==='play'&&n++<60*80){G.tick();const s=G.S,t=n/60;G.tilt(f(s,t,G.OW[w].surf.B));if(yawf)G.yaw(yawf(s.t));G.upd(1/60);G.hud();if(s.sf&&!(s.count>0)){dmin=Math.min(dmin,s.d);dmax=Math.max(dmax,s.d)}if(s.toast&&T[T.length-1]!==s.toast)T.push(s.toast);if(!Number.isFinite(s.x+s.d+s.y))throw new Error('NaN')}const s=G.S;console.log(w,name.padEnd(12),G.mode,'t'+s.t.toFixed(0),'Wenden',s.sf.ri,'Tricks',s.sf.tr,'Abgänge',s.sf.st,'Punkte',s.score,'d',dmin.toFixed(1)+'..'+dmax.toFixed(1),'|',[...new Set(T)].slice(0,7).join(', '))}
const bog=(s,t,B)=>s.sf&&s.sf.lr>0?(s.x>B*.62?-1:1):(s.x<-B*.62?1:-1);
for(const w of ['osurf1','osurf2','osurf4']){lauf(w,'Bögen',bog);lauf(w,'nichts tun',()=>0)}
// Shuvits: Brett schnell um 180 (0,3 s) bei t=5, schnell um 360 (0,5 s) bei t=12, langsam um 180 (2 s) bei t=20
const yw=t=>(t<5?0:t<5.3?(t-5)/.3*180:180)+(t<12?0:t<12.5?(t-12)/.5*360:360)+(t<20?0:t<22?(t-20)/2*180:180);
lauf('osurf1','Shuvits',()=>0,yw);

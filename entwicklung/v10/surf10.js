const G=require('/home/claude/kufenfuchs/entwicklung/v10/sim10.js');G.CFG.spin=1;
function lauf(w,name,f,yawf){G.yaw(0);G.weltSetzen(w);G.start(0);let n=0,dmin=99,dmax=0,T=[];while(G.mode==='play'&&n++<60*80){G.tick();const s=G.S,t=n/60;G.tilt(f(s,t,G.OW[w].surf.B));if(yawf)G.yaw(yawf(s.t));G.upd(1/60);G.hud();if(s.sf&&!(s.count>0)){dmin=Math.min(dmin,s.d);dmax=Math.max(dmax,s.d)}if(s.toast&&global.LT!==s.toast)T.push((global.LT=s.toast)+'@'+t.toFixed(0));if(!Number.isFinite(s.x+s.d+s.y))throw new Error('NaN')}const s=G.S;console.log(w,name.padEnd(12),G.mode,'t'+s.t.toFixed(0),'Wenden',s.sf.ri,'Tricks',s.sf.tr,'Abgänge',s.sf.st,'Punkte',s.score,'d',dmin.toFixed(1)+'..'+dmax.toFixed(1),'|',[...new Set(T)].slice(0,12).join(', '))}
const bog=(s,t,B)=>s.sf&&s.sf.lr>0?(s.x>B*.62?-1:1):(s.x<-B*.62?1:-1);
for(const w of ['osurf1','osurf2','osurf4']){lauf(w,'Bögen',bog);lauf(w,'nichts tun',()=>0)}
// Shuvits: Brett schnell um 180 (0,3 s) bei t=5, schnell um 360 (0,5 s) bei t=12, langsam um 180 (2 s) bei t=20
const yw=t=>(t<5?0:t<5.3?(t-5)/.3*180:180)+(t<12?0:t<12.5?(t-12)/.5*360:360)+(t<20?0:t<22?(t-20)/2*180:180);
lauf('osurf1','Shuvits',()=>0,yw);
// Runde 74: quer bremsen spült über die Welle, kurz quer ist ein Tail Slide oder bringt ihn an die Lippe
for(const w of ['osurf1','osurf2','osurf3','osurf4']){lauf(w,'quer gestellt',()=>0,t=>t<4?0:Math.min(68,(t-4)*90));lauf(w,'kurz quer',bog,t=>t%7<4?0:t%7<4.8?64:0)}
// in der Hand: Gewicht hinten vor dem Bogen, Gewicht vorn danach; dann ganz nach vorn
for(const [n,f] of [['Gewicht im Takt',(s,t)=>Math.abs(s.x)>4?.7:-.5],['ganz nach vorn',()=>-1],['ganz nach hinten',()=>1]])for(const w of ['osurf2','osurf4']){G.CFG.hand=2;G.tilt(0);G.yaw(0);G.weltSetzen(w);G.start(0);const H=G.HAND;let T=[],k=0,B=G.OW[w].surf.B,l='';while(G.mode==='play'&&k++<60*40){G.tick();const s=G.S;H.jx=n[8]==='i'&&s.sf?bog(s,0,B)*.9:0;H.jy=f(s,k/60);G.upd(1/60);if(s.toast!==l){l=s.toast;T.push(l+'@'+(k/60).toFixed(0))}}console.log(w,n,'Punkte',G.S.score,'Abgänge',G.S.sf.st,T.slice(0,14).join(', '))}

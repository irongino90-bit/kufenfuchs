// Runde 68: Überdrehen beim Kippen (Handy in der Hand). node ueber10.js
const G=require('./sim10.js'),H=G.HAND,KB=G.KB;
function neu(w){KB.an=0;KB.t={};G.CFG.hand=1;H.jx=H.jy=0;H.w=H.deg=H.pr=H.nul=0;G.S&&(G.S.lift=null);G.CFG.spin=1;G.yaw(0);G.weltSetzen(w);G.start(0);const s=G.S;s.count=0;G.OFFEN.liftT=1e9;H.z=H.zt=H.zr=0;for(let i=0;i<240;i++){G.tick();G.upd(1/60)}if(G.S.v<8)G.S.v=8;return s}
const OFF=()=>G.OFFEN.an,w=x=>{H.w=x;H.deg+=(x-H.deg)*.5};
for(const W of ['laax','oshred','ostadt','schnee','plaza']){
 for(const [n,f] of [['zügig 50°, 1.2 s',t=>Math.min(50,t*220)*(t<1.2?1:0)],['zügig 50°, 0.45 s',t=>Math.min(50,t*220)*(t<.45?1:0)],['links 60°, 2 s',t=>-Math.min(60,t*220)*(t<2?1:0)],['langsam 60°',t=>Math.min(60,t*28)],['Kurve 28°',t=>Math.min(28,t*150)]]){
  const s=neu(W),v=s.v2,z=H.z;let bt=0,to=s.toast,ev=[],air=0;for(let i=0;i<210;i++){w(f(i/60));G.tick();s.safe=9;G.upd(1/60);if(OFF()?s.bt:s.bu)bt++;if(s.air)air++;if(s.toast!==to)ev.push(to=s.toast)}
  console.log(W.padEnd(7),n.padEnd(18),'gedreht',String(Math.round(H.z-z)).padStart(5),'Butter',(bt/60).toFixed(1),'Luft',(air/60).toFixed(1),'v',v.toFixed(1)+'→'+s.v2.toFixed(1),s.fall?'STURZ':'','|',ev.join(' · '))}
 for(const [vy,x,d] of [[4,50,9],[8,50,9],[8,50,.35],[8,25,9],[8,-45,9]]){const s=neu(W);s.y=G.surf(s.x,s.d)+.3;s.air=true;s.airT=0;s.vy=vy;s.from='l';s.safe=0;const z=H.z;let i=0;for(;i<400&&s.air;i++){w(i/60>.1&&i/60<.1+d?x:0);G.tick();G.upd(1/60)}const zl=H.z;for(let k=0;k<60;k++){G.tick();G.upd(1/60)}
  console.log(W.padEnd(7),('Luft vy'+vy+' '+x+'° '+(d>5?'halten':d+'s')).padEnd(22),'Flug',(i/60).toFixed(2),'bei Landung',Math.round(zl-z),'danach',Math.round(H.z-z),s.fall?'STURZ '+(s.fall.kind||''):'',s.halt?'BREMST':'')}}

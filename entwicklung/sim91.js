// Autopilot über den ganzen Berg, ohne Bild. Aufruf: node sim6.js [diff]
const fs=require('fs'),dir='/home/claude/kufenfuchs/kantenfuchs91/';const html=fs.readFileSync(dir+'index.html','utf8');
const inl=html.split('<script>\n// ---- Stellschrauben')[1].split('</script>\n<script type="importmap"')[0];
const js=fs.readFileSync(dir+'berg.js','utf8')+fs.readFileSync(dir+'stadt.js','utf8')+fs.readFileSync(dir+'wild.js','utf8')+fs.readFileSync(dir+'form.js','utf8')+fs.readFileSync(dir+'aare.js','utf8')+fs.readFileSync(dir+'aarekarte.js','utf8')+fs.readFileSync(dir+'wake.js','utf8')+fs.readFileSync(dir+'fortschritt.js','utf8')+fs.readFileSync(dir+'spiel.js','utf8')+fs.readFileSync(dir+'parks.js','utf8')+fs.readFileSync(dir+'ruf.js','utf8')+fs.readFileSync(dir+'sinn.js','utf8')+'\n// '+inl;
const noop=()=>{};const ctx=new Proxy({},{get:(t,k)=>k==='measureText'?()=>({width:50}):/Gradient/.test(k)?()=>({addColorStop:noop}):k in t?t[k]:noop,set:(t,k,v)=>{t[k]=v;return true}});
const els={},mk=id=>({id,style:{},classList:{toggle:noop},appendChild:noop,addEventListener:noop,getContext:()=>ctx});
global.document={querySelectorAll:()=>[],querySelector:()=>null,getElementById:id=>els[id]||(els[id]=mk(id)),createElement:()=>mk('x'),addEventListener:noop};
global.window=global;Object.assign(global,{innerWidth:844,innerHeight:390,devicePixelRatio:2,STAND:'t',addEventListener:noop,screen:{orientation:{angle:90}},localStorage:{getItem:()=>null,setItem:noop}});
let now=0;Object.defineProperty(global,'performance',{value:{now:()=>now}});global.requestAnimationFrame=noop;
module.exports=new Function(js+`;return{weltSetzen,coulW:typeof coulW==='function'?coulW:null,now:()=>performance.now(),steer:()=>steerDeg(),TUNNEL,get WE(){return WE},onMot,SI,RUF,rufHoer,rufMuster,rufAbstand,whipDeg,pipes:()=>PIPES,clr:()=>{lastClap=-1e9},wasserY,grundY,start,clap,upd,get SPOTS(){return SPOTS},grundY,fallUpd,get EVENTS(){return EVENTS},SAVE,CFG,hud,fox3,pf:pisteX,near:inDerNaehe,surf,bergY,KICK,rebuild:bergBauen,get OBJ(){return OBJ},get KICKS(){return KICKS},get S(){return S},get mode(){return mode},ori:(b,g)=>{bet=b;gam=g},tilt:v=>{keyTilt=v},yaw:v=>{haveYaw=true;yaw=v},get yawv(){return yaw}}`)();
module.exports.tick=()=>{now+=1000/60;};module.exports.els=els;
if(require.main===module){const G=module.exports;if(process.argv[2])G.CFG.diff=+process.argv[2];
 function fahr(ev,at,ziel,opt={}){G.start(ev,at);const L=[];let n=0,was=false,rec=null;const cr={};
  while(G.mode!=='end'&&n++<60*400){G.tick();const s=G.S;
   if(G.mode==='fall'){if(!s.fall._l){s.fall._l=1;cr[s.fall.msg]=(cr[s.fall.msg]||0)+1;(opt.log)&&console.log('  Sturz',s.fall.msg,'x',s.x.toFixed(0),'d',s.d.toFixed(0))}if(G.S.E.session&&s.fall.t>1.3){G.S.abbruch=1;break}G.fallUpd(1/60);continue}
   let tx=ziel(s.d+14,s);const ob=[];G.near(s.d+20,o=>{if(['baum','fels','huette','stamm'].includes(o.t)&&!o.gap&&o.d>s.d&&o.d<s.d+26)ob.push([o.x,(o.r||(o.t==='stamm'?o.hw:1.2))+1.4])});
   if(ob.some(q=>Math.abs(q[0]-tx)<q[1])||ob.some(q=>Math.abs(q[0]-s.x)<q[1])){let b=1e9,bx=tx;for(let x=-120;x<=120;x+=1){if(ob.every(q=>Math.abs(q[0]-x)>=q[1])){const c=Math.abs(x-s.x)+.4*Math.abs(x-tx);if(c<b){b=c;bx=x}}}tx=bx}
   G.tilt(Math.max(-1,Math.min(1,(tx-s.x)*.25)));
   if(opt.clap&&(s.ramp||s.nah)&&!s.pop)G.clap();
   if(opt.spin){if(s.air&&s.from!=='roll'&&s.from!=='jump'&&s.from!=='rail'){const z=s.spinZ||(s.spinZ={a:G.yawv,n:opt.spin});const t=Math.min(1,s.airT/1.1);G.yaw(z.a+z.n*t)}else if(s.spinZ){s.spinZ=null}else G.yaw(G.yawv)}
   if(opt.trick&&s.air&&s.airT>.2&&s.airT<1.2&&Math.round(s.airT*60)%14===0&&s.from!=='roll')G.clap();
   G.upd(1/60);const q=G.S;if(!Number.isFinite(q.x+q.d+q.y+q.v2))throw new Error('NaN bei '+q.d);G.hud();G.fox3();
   if(was&&!q.air&&rec)L.push([rec.from,Math.round(rec.d),q.maxAir&&(q.lastT||0),Math.round(q.d-rec.d)]);if(q.air&&!was)rec={from:q.from,d:q.d};if(q.air)q.lastT=+q.airT.toFixed(1);was=q.air}
  const s=G.S,c={};s.t=s.t||1;{const sum=L.reduce((a,q)=>a+q[2],0);console.log('   Luftanteil',(sum/s.t*100).toFixed(0)+'%','Nüsse',G.OBJ.filter(o=>o.t==='nuss'&&s.weg.has(o.i)).map(o=>o.z+'@'+Math.round(o.d)).join(' '))}for(const q of L){const k=q[0];(c[k]=c[k]||[]).push(q[2]+'s/'+q[3]+'m')}
  console.log(G.S.E.name,opt.n||'',G.mode,(s.t).toFixed(0)+'s',s.score+'P','best',s.best,s.bestN,'| Stürze',JSON.stringify(cr),'|',G.els.et.textContent,G.els.em.textContent);for(const k in c)console.log('   ',k,c[k].length>14?c[k].length+'x '+c[k].slice(0,8).join(' '):c[k].join(' '))}
 const P=G.SPOTS;
 const O={s7:{clap:1,trick:1,pipe:1},s6:{pipe:1},s9:{clap:1,spin:360,trick:1},s10:{clap:1,trick:1},s13:{clap:1,trick:1}};if(process.argv[3])G.CFG.fig=+process.argv[3];{const h=[0,1500,2050,2900,4120,5720,7180].map(d=>Math.round(3018+G.grundY(d)-G.grundY(0)));console.log('Höhen',h.join(' '))}
 P.forEach((q,i)=>{const X=(G.start(0,i),G.S.x);G.yaw(0);fahr(0,i,O[q.id]&&O[q.id].pipe?(d,s)=>-76+(Math.floor(s.t/1.7)%2?16:-16):()=>X,Object.assign({n:'',log:1},O[q.id]||{}))});
 for(const [n,z] of [['Mitte',()=>4],['links',d=>d<2900?-120:d<4120?-38:d<5720?-34+8*Math.sin(d*.031+2):-26],['rechts',d=>d<2900?125:d<4120?52:d<5720?82+8*Math.sin(d*.022+5):27]])for(const cl of [0,1])fahr(2,undefined,z,{n:n+(cl?'+Clap360':''),clap:cl,spin:cl?360:0,log:1});
 console.log(JSON.stringify(G.SAVE))}

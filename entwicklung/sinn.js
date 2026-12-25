const G=require('/home/claude/kf-test/sim91.js');G.CFG.diff=1.2;G.yaw(0);
const mot=(z,x,y,g=9.8)=>G.onMot({rotationRate:{alpha:z,beta:x,gamma:y},acceleration:{x:0,y:0,z:g-9.8},accelerationIncludingGravity:{x:0,y:0,z:g}});
function lauf(name,welt,f,o={}){G.weltSetzen(welt);G.start(1,o.d||300);let n=0,out=[],w=0;while(n++<(o.n||520)&&G.mode!=='end'){G.tick();const s=G.S;s.safe=9;if(s.count<=0){f(s,++w,G)}else mot(0,0,0);G.upd(1/60);G.hud();G.fox3();if(s.log.length&&!out.length)out=s.log.map(l=>l.n+' '+(l.T||0).toFixed(2)+'s');if(out.length)break}console.log(name.padEnd(34),G.mode,JSON.stringify(out),'| Sensor',G.SI.log.splice(0).join(','));G.ori(0,0)}
const puls=(w,a,l,h)=>w>=a&&w<a+l?h*Math.sin(Math.PI*(w-a+.5)/l):0;
// Kippen über Nose und Tail: beide Vorzeichen der Handyachse probieren
for(const [ax,k] of [['b',14],['b',-14],['g',14],['g',-14]])lauf('Stadt Whip '+ax+k,'stadt',(s,w)=>{const v=w>60&&w<74?k*Math.sin(Math.PI*(w-60)/14):0;G.ori(ax==='b'?v:0,ax==='g'?v:0);mot(0,0,0)});
const spr=(w)=>{if(w===60){G.clr();G.clap()}};
lauf('Ollie klatschen','stadt',(s,w)=>{spr(w);mot(0,0,0)});
lauf('Flick links','stadt',(s,w)=>{spr(w);mot(0,0,s.air?puls(w,68,8,260):0)});
lauf('Flick rechts','stadt',(s,w)=>{spr(w);mot(0,0,puls(w,68,8,-260))});
let y=0;lauf('Shove-it','stadt',(s,w)=>{spr(w);const v=puls(w,67,9,330);y+=v/60;G.yaw(y);mot(v,0,0)});
y=0;lauf('Flick und Dreh','stadt',(s,w)=>{spr(w);const v=puls(w,67,9,330);y+=v/60;G.yaw(y);mot(v,0,puls(w,68,8,300))});
y=0;lauf('Drehung 180','stadt',(s,w)=>{spr(w);const v=w>=64&&w<100?300:0;y+=v/60;G.yaw(y);mot(v,0,0)});
lauf('Echter Ollie (frei)','stadt',(s,w)=>mot(0,0,0,w>60&&w<80?1.5:9.8));
lauf('Echter Kickflip','stadt',(s,w)=>mot(0,0,w>60&&w<92?700:0,w>58&&w<92?1.5:9.8));
lauf('Echter Ollie Schnee','schnee',(s,w)=>mot(0,0,0,w>60&&w<80?1.5:9.8),{d:3200});
lauf('Normales Lenken und Rumpeln','stadt',(s,w)=>mot(40*Math.sin(w/9),50*Math.sin(w/7),110*Math.sin(w/8),9.8+4*Math.sin(w*1.7)),{d:2000,n:400});

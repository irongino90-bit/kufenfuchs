// Runde 73: Miniramp und Spineramp fahren. node rampe10.js
const G=require('./sim10.js'),H=G.HAND,O=G.OFFEN;
const ev=G.PARKS?G.PARKS.obeton.ev:null;
for(const [n,e,f] of [['Miniramp ohne Eingabe',1,t=>[0,0]],['Miniramp mit Pumpen',1,t=>[0,Math.sin(t*4.4)*.8]],['Miniramp mit Lenken',1,t=>[.45*Math.sin(t*1.3),0]],['Spineramp ohne Eingabe',2,t=>[0,0]],['Spineramp mit Pumpen',2,t=>[0,Math.sin(t*3)*.8]]]){
 G.KB.an=0;G.CFG.hand=2;G.weltSetzen('obeton');G.start(e);const s=G.S;s.count=0;H.jx=H.jy=0;H.z=H.zt=H.zr=0;s.v=2.5;let mx=0,l=s.toast,T=[],lip=0,st=0,p0=s.score,mn=9,letzt=0,fall='';const b=G.OASE.B[e-1],spur=[];
 for(let i=0;i<60*24;i++){const [x,y]=f(i/60);H.jx=x;H.jy=y;G.keyTilt&&G.keyTilt(x);G.tick();G.upd(1/60);if(s.fall||G.S!==s){fall=(s.fall&&s.fall.kind||'?')+' bei '+(i/60).toFixed(1)+' s '+(s.toast||'');break}const q=b.lok(O.px,O.pd);if(i%24===0&&i<60*6)spur.push(q[1].toFixed(1)+'/'+s.y.toFixed(1)+(s.air?'L':'')+'/'+(s.ra?s.ra.v.toFixed(1):'-'));mx=Math.max(mx,s.y);if(s.toast!==l){l=s.toast;T.push(l)}}
 console.log(n,'| höchster Punkt',mx.toFixed(2),'(Coping',(b.y0+b.h).toFixed(2)+')','Punkte',s.score-p0,fall?'STURZ '+fall:'','\n   ',spur.join(' '),'\n   ',T.slice(0,12).join(' · '))}

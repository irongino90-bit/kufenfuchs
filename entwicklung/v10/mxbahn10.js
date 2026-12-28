// Fährt die Crosspiste der Mittellinie nach und zählt Sprünge, Stürze, Luftzeit. Aufruf: node mxbahn10.js [welt] [sekunden]
const G=require('./sim10.js');G.yaw(0);const O=G.OFFEN,w=process.argv[2]||'omx',T=+(process.argv[3]||90);
G.weltSetzen(w);G.start(0);let k=0;while(G.S.count>0&&k++<900)G.upd(1/60);const W=O.W;
console.log(w,'Piste',W.LG.toFixed(0),'m, Sprünge:',W.F.map(f=>f.k[0]+Math.round(f.u)).join(' '));
// nächster Ort auf der Mittellinie
let u=0;{let m=1e9;for(let q=0;q<W.LG;q+=2){const p=W.bahn(q),e=Math.hypot(p[0]-O.px,p[1]-O.pd);if(e<m){m=e;u=q}}}
let luft=0,spr=0,war=false,weg=0,maxAb=0,stz=[],lx=O.px,ld=O.pd,hmax=0;
for(let n=0;n<60*T;n++){const s=G.S;if(G.mode==='play'){for(let j=0;j<6;j++){const p=W.bahn(u+2),q=W.bahn(u);if(Math.hypot(p[0]-O.px,p[1]-O.pd)<Math.hypot(q[0]-O.px,q[1]-O.pd))u+=2;else break}
  const z=W.bahn(u+16),wi=Math.atan2(z[0]-O.px,z[1]-O.pd);let e=wi-O.th;e-=Math.round(e/6.2832)*6.2832;G.tilt(s.air?0:Math.max(-1,Math.min(1,e*2.2)));
  const q=W.bahn(u);maxAb=Math.max(maxAb,Math.hypot(q[0]-O.px,q[1]-O.pd));if(s.air){luft+=1/60;hmax=Math.max(hmax,s.y-G.surf(s.x,s.d))}if(s.air&&!war)spr++;war=s.air;weg+=Math.hypot(O.px-lx,O.pd-ld);lx=O.px;ld=O.pd}
 else if(G.mode==='fall'&&s.fall&&!s.fall._l){s.fall._l=1;stz.push(s.fall.msg+'@u'+Math.round(u))}
 G.ori(0,0);G.upd(1/60)}
console.log('gefahren',weg.toFixed(0),'m in',T,'s · Sprünge',spr,'· Luft',luft.toFixed(1),'s · höchste Flughöhe',hmax.toFixed(1),'m · grösster Abstand zur Mitte',maxAb.toFixed(1),'m · Stürze',G.S.falls,stz.join(', '),'· Punkte',G.S.score);

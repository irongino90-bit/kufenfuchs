// Physik-Proben in der offenen Welt. Aufruf: node phys10.js welt x d richtungGrad sekunden [sprungNachSek]
// Setzt den Fahrer an einen Ort mit einer Richtung, fährt ohne Lenken und meldet jede halbe Sekunde Ort, Richtung, Tempo, Höhe und Zustand
const G=require('./sim10.js');G.yaw(0);const O=G.OFFEN,[w,X,D,R,T,J]=[process.argv[2],+process.argv[3],+process.argv[4],+process.argv[5]*Math.PI/180,+process.argv[6],process.argv[7]===undefined?-1:+process.argv[7]];
if(process.env.GEF)G.CFG.gef=+process.env.GEF;G.weltSetzen(w);G.start(0);let k=0;while(G.S.count>0&&k++<900)G.upd(1/60);
{const s=G.S,c=Math.cos(R),sn=Math.sin(R);O.setz(R,X-(s.x*c+s.d*sn),D-(-s.x*sn+s.d*c));s.vx=0;s.y=G.surf?G.surf(s.x,s.d):s.y;O.lp=[X,D];O.ly=undefined;s.safe=3;if(process.env.V)s.v=+process.env.V}
let t0=G.S.t;for(let n=0;n<60*T&&G.mode!=='end';n++){const s=G.S;G.tilt(+process.env.TILT||0);G.ori(0,0);if(J>=0&&Math.abs(s.t-t0-J)<.009){G.clr();G.clap()}G.upd(1/60);
 if(n%30===0)console.log((s.t-t0).toFixed(1),'x',O.px.toFixed(1),'d',O.pd.toFixed(1),'th',(O.th*57.3).toFixed(0),'v',s.v.toFixed(1),'y',s.y.toFixed(2),s.air?'Luft':s.grind?'Rail':'Boden',G.mode==='fall'?'STURZ':'')}

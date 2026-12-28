// Gleitschirm-Akro im Rechner: jede Folge von Klatschern mit Lehnen, Punkte und Höhenverlust
const G=require('./sim10.js');G.yaw(0);
function lauf(name,plan){G.weltSetzen('oflug');G.start(4);let k=0;while(G.S.count>0&&k++<900)G.upd(1/60);const s=G.S;s.y+=260;let h0=s.y;const tr=[];
 for(let n=0;n<60*14&&G.mode==='play';n++){const t=n/60;let ti=0,pr=0;for(const q of plan){if(t>=q[0]-.2&&t<q[0]+.1){ti=q[1]||0;pr=q[2]||0}if(Math.abs(t-q[0])<.009){G.tilt(ti);G.ori(pr,0);G.clr();G.clap()}}G.tilt(ti);G.ori(pr,0);G.upd(1/60)}
 console.log(name.padEnd(28),G.mode,'Punkte',s.score,'Höhe verloren',(h0-s.y).toFixed(0),'m |',(s.pl||[]).map(p=>p[0]+' '+p[1]).join(', '))}
const V=+process.env.PR||-16;
lauf('nichts',[]);
lauf('Misty Flip',[[1]]);
lauf('SAT ×3',[[1,.8],[1.6,.8],[2.2,.8]]);
lauf('Helikopter',[[1,0,-V]]);
lauf('Looping, Tumbling, Infinity',[[1,0,V],[1.8],[2.6],[3.4]]);
lauf('Joker',[[1,0,V],[3.2,0,-V]]);

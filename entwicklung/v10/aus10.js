// Runde 65: Ausgleich für den Körper, Welle, Motocross und Gleitschirm quer. Druck p in Grad: + = Nose
const G=require('./sim10.js');G.CFG.hand=0;G.CFG.spin=1;const P=p=>G.ori(p,0);
function w(id){G.yaw(0);G.weltSetzen(id);G.start(0);const s=G.S;s.count=0;G.OFFEN.liftT=1e9;return s}
// Vorzeichen bestimmen
module.exports={G,w};
const D=(druck,kipp)=>G.ori(-druck,-kipp),R=Math.round; // Druck + = Nose, Kippen + = links (wie im Testlauf gemessen)
if(require.main===module){
 let s,r;const lauf=(n,f,z)=>{r=[];for(let i=0;i<60*n;i++){f(i/60);G.tick();s.safe=9;G.upd(1/60);if(i%30===29)r.push(z());if(G.mode!=='play')break}return r.join(' ')};
 s=w('ostadt');console.log('Liegt auf der Nose (9°):   Druck',lauf(4,()=>D(9,1.3),()=>G.press().toFixed(1)),'| dann Tail',lauf(1,()=>D(-9,1.3),()=>G.press().toFixed(1)),'| Mitte',lauf(2,()=>D(0,1.3),()=>G.press().toFixed(1)),'| neu Nose',lauf(.6,()=>D(9,1.3),()=>G.press().toFixed(1)));
 s=w('ostadt');console.log('Kippt nur 7°:  Lenken',lauf(25,t=>D(0,t%3<1.5?7:-7),()=>0)&&lauf(3,t=>D(0,t%3<1.5?7:-7),()=>G.steer().toFixed(1)));
 s=w('ostadt');lauf(1,()=>D(0,0),()=>0);console.log('Bleibt 40° schräg:       ',lauf(8,()=>{D(0,0);G.yaw(40)},()=>R(G.psi())));
 for(const [n,f] of [['nichts',t=>D(0,0)],['Nose-Ruhe 9°',t=>D(9,1.3)],['nach vorn',t=>D(t%1.6<.8?0:9,0)],['Tail',t=>D(t%1.6<.8?0:-9,0)]]){s=w('osurf1');console.log('Welle',n.padEnd(12),lauf(5,f,()=>s.d.toFixed(1)),G.mode)}
 for(const [n,f] of [['ruhig',t=>D(0,0)],['pumpt',t=>D(8*Math.sin(t*6.3),0)],['links 7°',t=>D(0,t<1.5?7:0)],['Slalom',t=>D(0,8*Math.sin(t*2.6))]]){s=w('osurf1');console.log('Welle',n.padEnd(12),'x',lauf(6,f,()=>s.x.toFixed(1)+'/'+(s.sf?s.sf.E.toFixed(2):'')),G.mode,'Punkte',s.score|0)}
 for(const [n,f] of [['ruhig',t=>D(0,0)],['vorn (Zehen)',t=>D(0,-8)],['hinten (Fersen)',t=>D(0,t<3?0:8)],['Gas=vorn, ruhig',t=>{G.CFG.mxgas=1;D(0,0)}],['Gas=vorn, Zehen',t=>{G.CFG.mxgas=1;D(0,-8)}],['liegt links auf',t=>D(9,0)]]){s=w('omx');console.log('Motocross',n.padEnd(16),'v',lauf(6,f,()=>s.v.toFixed(1)),'Richtung',R(G.OFFEN.th*57.3))}
 for(const [n,f] of [['ruhig',t=>D(0,0)],['wiegt links',t=>D(8,0)],['wiegt rechts',t=>D(-8,0)],['Zehen',t=>D(0,-8)],['Fersen',t=>D(0,8)]]){s=w('oflug');const a=G.OFFEN.th;console.log('Gleitschirm',n.padEnd(14),'v',lauf(5,f,()=>s.v.toFixed(1)),'dreht',R((G.OFFEN.th-a)*57.3))}}

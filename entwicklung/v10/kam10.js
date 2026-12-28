// Prüft die Regeln der Kamera-Erkennung mit gestellten Körperpunkten (keine echte Kamera). Aufruf: node kam10.js
const G=require('./sim10.js');G.yaw(0);G.weltSetzen('ostadt');G.start(0);let k=0;while(G.S.count>0&&k++<900)G.upd(1/60);
const steh=()=>{const L=[];for(let i=0;i<33;i++)L.push({x:.5,y:.5,visibility:.9});const P=(i,x,y)=>{L[i]={x,y,visibility:.9}};
 P(0,.5,.12);P(11,.42,.25);P(12,.58,.25);P(23,.45,.5);P(24,.55,.5);P(25,.44,.68);P(26,.56,.68);P(27,.42,.88);P(28,.58,.88);P(15,.36,.5);P(16,.64,.5);return L};
let t=1000;const lauf=(name,f)=>{G.KAM.grab=0;G.KAM.raus=0;G.KAM.tief=0;for(let i=0;i<30;i++){t+=100;G.kamLes(steh(),t)}const L=steh();f(L);t+=600;console.log(name.padEnd(34),'→',G.kamLes(L,t)||'nichts')};
lauf('steht ruhig',L=>{});
lauf('linke Hand zum linken Fuss',L=>{L[15]={x:.41,y:.84,visibility:.9}});
lauf('rechte Hand zum rechten Fuss',L=>{L[16]={x:.59,y:.84,visibility:.9}});
lauf('linke Hand zwischen die Füsse',L=>{L[15]={x:.5,y:.86,visibility:.9}});
lauf('rechte Hand zwischen die Füsse',L=>{L[16]={x:.5,y:.86,visibility:.9}});
lauf('linke Hand zum rechten Fuss',L=>{L[15]={x:.57,y:.85,visibility:.9}});
lauf('tief in die Knie',L=>{L[23].y=.66;L[24].y=.66;L[11].y=.42;L[12].y=.42;L[0].y=.3});
lauf('rechter Fuss weit hinaus',L=>{L[28]={x:.84,y:.86,visibility:.9}});
lauf('Hände seitlich an der Hüfte',L=>{L[15]={x:.43,y:.52,visibility:.9};L[16]={x:.57,y:.52,visibility:.9};console.log('   (Bremse beidseitig wird nur beim Gleitschirm gemeldet)')});
console.log('Bremswert',G.KAM.brems.toFixed(2),'Lenkwert',G.KAM.lenk.toFixed(2));

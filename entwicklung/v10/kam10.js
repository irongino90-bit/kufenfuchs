// Prüft die Regeln der Kamera-Erkennung mit gestellten Körperpunkten (keine echte Kamera). Sicht von unten: Schultern, Hände, Nase im Bild, Füsse nicht. Aufruf: node kam10.js
const G=require('./sim10.js');G.yaw(0);G.weltSetzen('ostadt');G.start(0);let k=0;while(G.S.count>0&&k++<900)G.upd(1/60);
const steh=()=>{const L=[];for(let i=0;i<33;i++)L.push({x:.5,y:.5,visibility:.05});const P=(i,x,y)=>{L[i]={x,y,visibility:.9}};
 // Regular: linke Schulter (11) zeigt zur Nose, hier nach links im Bild. Nase unterhalb der Schulterlinie = Zehenseite unten
 P(0,.5,.56);P(11,.4,.5);P(12,.6,.5);P(15,.36,.55);P(16,.64,.55);return L};
let t=1000;const lauf=(name,f)=>{const K=G.KAM;K.grab=0;K.raus=0;K.tief=0;for(const q of ['sw','h15','h16','lr'])K[q]=0;for(let i=0;i<30;i++){t+=100;G.kamLes(steh(),t)}const L=steh();f(L);t+=600;console.log(name.padEnd(40),'→',(G.kamLes(L,t)||'nichts').padEnd(30),'|',K.dbg)};
const P=(L,i,x,y)=>{L[i]={x,y,visibility:.9}};
lauf('steht ruhig',L=>{});
lauf('vordere Hand weit zur Nose',L=>P(L,15,.12,.52));
lauf('hintere Hand weit zum Tail',L=>P(L,16,.9,.52));
lauf('hintere Hand zur Zehenseite',L=>P(L,16,.56,.92));
lauf('vordere Hand zur Zehenseite',L=>P(L,15,.44,.92));
lauf('hintere Hand zur Fersenseite',L=>P(L,16,.56,.1));
lauf('vordere Hand zur Fersenseite',L=>P(L,15,.44,.1));
lauf('tief: Schultern breiter',L=>{P(L,11,.36,.5);P(L,12,.64,.5);P(L,15,.3,.56);P(L,16,.7,.56)});

// Bein: in Ruhe sind die Knie knapp im Bild, dann geht eines weit hinaus
{const K=G.KAM;for(const [name,x,y] of [['Bein vor der Zehenkante hinaus',.62,.98],['Bein hinter der Fersenkante hinaus',.62,.02]]){K.raus=0;K.lr=0;K.sw=0;for(let i=0;i<30;i++){t+=100;const L=steh();P(L,25,.42,.6);P(L,26,.58,.6);G.kamLes(L,t)}const L=steh();P(L,25,.42,.6);P(L,26,x,y);t+=600;console.log(name.padEnd(40),'→',(G.kamLes(L,t)||'nichts').padEnd(30),'|',K.dbg)}}
// Gehen: Arme schwingen gegengleich quer zur Schulterlinie (hier: auf und ab im Bild), zwei Schritte pro Sekunde
{const K=G.KAM;K.gz=[];K.gm=undefined;K.gv=0;K.geh=0;let r='';for(let i=0;i<30;i++){t+=100;const L=steh(),a=.06*Math.sin(i*100/1000*2*Math.PI);P(L,15,.36,.55+a);P(L,16,.64,.55-a);r=G.kamLes(L,t)||r}console.log('Arme schwingen gegengleich'.padEnd(40),'→',r.padEnd(30),'| Wechsel pro Sekunde',K.geh.toFixed(1),'· zuFuss',G.S.zuFuss||0,'· Arme',JSON.stringify(K.arm.map(a=>a&&a.map(v=>+v.toFixed(2)))))}

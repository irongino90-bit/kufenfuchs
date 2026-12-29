// Prüft die Regeln der Kamera-Erkennung mit gestellten Körperpunkten (keine echte Kamera). Sicht von unten: Schultern, Hände, Nase im Bild, Füsse nicht. Aufruf: node kam10.js
const G=require('./sim10.js');G.yaw(0);G.weltSetzen('ostadt');G.start(0);let k=0;while(G.S.count>0&&k++<900)G.upd(1/60);
const steh=()=>{const L=[];for(let i=0;i<33;i++)L.push({x:.5,y:.5,visibility:.05});const P=(i,x,y)=>{L[i]={x,y,visibility:.9}};
 // Regular: linke Schulter (11) zeigt zur Nose, hier nach links im Bild. Nase unterhalb der Schulterlinie = Zehenseite unten
 P(0,.5,.56);P(11,.4,.5);P(12,.6,.5);P(15,.36,.55);P(16,.64,.55);return L};
G.KAM.Tf=[-1,0];let t=1000;const lauf=(name,f)=>{const K=G.KAM;K.grab=0;K.raus=0;K.tief=0;for(const q of ['sw','h15','h16','lr'])K[q]=0;for(let i=0;i<30;i++){t+=100;G.kamLes(steh(),t)}const L=steh();f(L);t+=600;const w0=G.kamLes(L,t);t+=100;console.log(name.padEnd(40),'→',(w0||G.kamLes(L,t)||'nichts').padEnd(30),'|',K.dbg)};
const P=(L,i,x,y)=>{L[i]={x,y,visibility:.9}};
lauf('steht ruhig',L=>{});
lauf('vordere Hand weit zur Nose',L=>P(L,15,.12,.52));
lauf('hintere Hand weit zum Tail',L=>P(L,16,.9,.52));
lauf('hintere Hand zur Zehenseite',L=>P(L,16,.56,.92));
lauf('vordere Hand zur Zehenseite',L=>P(L,15,.44,.92));
lauf('hintere Hand zur Fersenseite',L=>P(L,16,.56,.1));
lauf('vordere Hand zur Fersenseite',L=>P(L,15,.44,.1));
lauf('tief: Schultern breiter',L=>{P(L,11,.36,.5);P(L,12,.64,.5);P(L,15,.3,.56);P(L,16,.7,.56)});

// Pushen: Füsse im Bild (Fuss zählt) oder nur die Knie
{const K=G.KAM;for(const [name,p] of [['Fuss vor der Zehenkante',[[27,.25,.5],[28,.75,.5],28,.7,.85]],['Fuss hinter der Fersenkante',[[27,.25,.5],[28,.75,.5],28,.7,.15]],['Knie vor der Zehenkante, Fuss unsichtbar',[[25,.42,.6],[26,.58,.6],26,.62,.98]],['Knie hinter der Fersenkante, Fuss unsichtbar',[[25,.42,.6],[26,.58,.6],26,.62,.02]]]){for(const q of ['raus','rn','lr','sw','kd','sd','fd'])K[q]=q==='kd'||q==='sd'||q==='fd'?undefined:0;const mach=()=>{const L=steh();for(const q of p.slice(0,2))P(L,...q);return L};for(let i=0;i<30;i++){t+=100;G.kamLes(mach(),t)}const L=mach();P(L,...p.slice(2));t+=600;const w=G.kamLes(L,t);t+=100;console.log(name.padEnd(44),'→',w||G.kamLes(L,t)||'nichts','|',K.dbg)}
// Pumpen: Hüfte dreimal tief und hoch
 K.hw=0;K.tief=0;let r=[];for(let i=0;i<60;i++){t+=100;const L=steh(),h=i<20?.05:.05*(1+.5*Math.max(0,Math.sin((i-20)/10*Math.PI*1)));P(L,23,.5-h,.5);P(L,24,.5+h,.5);const w=G.kamLes(L,t);if(w)r.push(w)}console.log('Hüfte zweimal tief und hoch'.padEnd(44),'→',r.join(', '))}
// Gehen: Arme schwingen gegengleich quer zur Schulterlinie (hier: auf und ab im Bild), zwei Schritte pro Sekunde
{const K=G.KAM;K.gz=[];K.gm=undefined;K.gv=0;K.geh=0;let r='';for(let i=0;i<30;i++){t+=100;const L=steh(),a=.06*Math.sin(i*100/1000*2*Math.PI);P(L,15,.36,.55+a);P(L,16,.64,.55-a);r=G.kamLes(L,t)||r}console.log('Arme schwingen gegengleich'.padEnd(40),'→',r.padEnd(30),'| Wechsel pro Sekunde',K.geh.toFixed(1),'· zuFuss',G.S.zuFuss||0,'· Arme',JSON.stringify(K.arm.map(a=>a&&a.map(v=>+v.toFixed(2)))))}

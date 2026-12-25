// Kantenfuchs 7: der Nordhang. Ein wilder Berg als echtes Gelände, alles in Metern: unberührter Schnee, Wald, eine alte Säge mit Strassen-Gap und eine Nachtsession unter Flutlicht.
// x = quer (minus = links), d = Strecke talwärts, bergY(x,d) = Höhe des Schnees. Spiel und Bild benutzen dieselbe Funktion.
const BERG={len:6200,rand:180,zonen:[
 {id:'kar',name:'Morgenkar',a:0,b:1100,sub:'Unberührter Schnee, Wechten und Kissen'},
 {id:'fels',name:'Felsbänder',a:1100,b:2000,sub:'Klippen zum Droppen, dazwischen Durchgänge und Grate'},
 {id:'wald',name:'Lärchenwald',a:2000,b:3200,sub:'Kissenfelder, Stämme und freie Linien'},
 {id:'saege',name:'Alte Säge',a:3200,b:4000,sub:'Strassen-Gap, Container und Scheunendach'},
 {id:'dorf',name:'Hinterdorf',a:4000,b:4900,sub:'Treppen, Geländer, Mauern und Dachgap'},
 {id:'nacht',name:'Nachtpark',a:4900,b:6200,sub:'Jib-Garten, Kickerreihe und XL-Reihe unter Flutlicht'}]};
const klem=(v,a,b)=>v<a?a:v>b?b:v,glatt=t=>{t=klem(t,0,1);return t*t*(3-2*t)};
const ih=(i,j)=>{let h=Math.imul(i,374761393)+Math.imul(j,668265263)|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
function vnoise(x,y){const i=Math.floor(x),j=Math.floor(y),u=glatt(x-i),v=glatt(y-j);return (ih(i,j)*(1-u)+ih(i+1,j)*u)*(1-v)+(ih(i,j+1)*(1-u)+ih(i+1,j+1)*u)*v}
function zufall(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
// Gefälle des Bergs (Höhenmeter pro Meter), zwischen den Stützstellen glatt
const GEF=[[-80,.06],[-10,.1],[45,.33],[1100,.31],[2000,.3],[3150,.27],[3250,.25],[4000,.24],[4900,.23],[6000,.23],[6170,.12],[6330,.05],[8100,.03]];
const BT=(()=>{const n=8100,a=new Float32Array(n+1);let y=0,k=0;for(let i=0;i<=n;i++){const d=i-100;while(k<GEF.length-2&&d>GEF[k+1][0])k++;const A=GEF[k],B=GEF[k+1];a[i]=y;y-=A[1]+(B[1]-A[1])*glatt((d-A[0])/(B[0]-A[0]))}return a})();
const grundY=d=>{const q=klem(d+100,0,8099),i=Math.floor(q),f=q-i;return BT[i]*(1-f)+BT[i+1]*f};
// Mitte und halbe Breite der präparierten Piste; oben am Gipfel gibt es keine
const parkMix=d=>glatt((d-3170)/90)*(1-glatt((d-6180)/80));
const pisteX=d=>(40*Math.sin(d/170)+16*Math.sin(d/71+1))*(1-parkMix(d));
const pisteW=d=>26+38*glatt((d-4870)/80);
function praep(x,d){const g=.55*glatt((d-3210)/60)+.45*glatt((d-4870)/60);if(g<=0)return 0;return g*(1-glatt((Math.abs(x-pisteX(d))-pisteW(d))/5))}
const PIPE={x:9999,a:-9000,b:-8000,R:10,flach:4,tief:5.6};
// Kicker: dep = Länge der Auffahrt, top = Höhe der Kante, vh = Absprung ohne und mit Klatschen (m/s)
const KICK={s:{dep:8,top:2.3,vh:[3.4,4.8]},m:{dep:12,top:3.8,vh:[3.6,6.7]},xl:{dep:19,top:6.2,vh:[6.2,10]}};
const KV=t=>t*(.5+.5*t); // Form der Auffahrt: unten flach, zur Kante hin steiler
let FORM=[],FB=[],OBJ=[],OB=[],KICKS=[],VNOM=16;
const FZ=50;
function formY(x,d){const L=FB[Math.floor(d/FZ)+2];if(!L)return 0;let y=0;
 for(const f of L){if(d<f.a||d>f.b)continue;const q=Math.abs(x-f.x);if(q>f.hw+f.rd)continue;const w=q<f.hw?1:1-glatt((q-f.hw)/f.rd);
  if(f.t==='welle'){const u=(d-f.c)/f.w;y+=w*f.h*Math.exp(-u*u)}
  else if(f.t==='wechte'){const u=d-f.c-2.5*Math.sin(x*.11+f.c);y+=w*f.h*glatt((u+72)/68)/(1+Math.exp(klem(u/f.s,-30,30)))}
  else if(f.t==='stufe'){const u=d-f.c-1.2*Math.sin(x*.5+f.c);y+=w*f.h*glatt((u+13)/11)/(1+Math.exp(klem(u/.55,-30,30)))} // Kissen: rundlicher Absatz
  else if(f.t==='band'){const h=f.h*(.5+.8*vnoise(x/19+f.c,3))*(1-glatt((vnoise(x/23,f.c*.13)-.66)/.08)),u=d-f.c-11*(vnoise(x/27+5,f.c)-.5);y+=w*h*glatt((u+72)/68)/(1+Math.exp(klem(u/.7,-30,30)))} // Felsband: Höhe wechselt, dazwischen Durchgänge
  else if(f.t==='tisch'){const u=d-f.a;if(u>.2)y+=w*f.h*glatt((u-.2)/1.4)*(1-klem((u-f.k*.78)/(f.k*.95),0,1)**1.15)} // Kicker mit flachem Tisch und gerader Landung, wie im Park gebaut
  else if(f.t==='grat'){const e=glatt((d-f.a)/50)*glatt((f.b-d)/50);y+=e*f.h*(1-glatt(q/(f.hw+f.rd)))}
  else if(f.t==='treppe'){const u=d-f.c;y+=w*f.h*(u<0?glatt((u+58)/52):1-klem(u/f.l,0,1))}
  else if(f.t==='landung'){const u=d-f.a;y+=w*f.h*glatt((u-3)/(f.k*.8-3))*(1-glatt((u-f.k)/(f.k*.95)))}
  else if(f.t==='rinne'){const e=glatt((d-f.a)/60)*glatt((f.b-d)/60);y-=(1-glatt(q/(f.hw+f.rd)))*f.h*e}}
 return y}
function pipeY(x,d){const u=Math.abs(x-PIPE.x);if(d<PIPE.a||d>PIPE.b||u>=PIPE.R)return 0;const e=glatt((d-PIPE.a)/30)*glatt((PIPE.b-d)/30),t=klem((u-PIPE.flach)/(PIPE.R-PIPE.flach),0,1);return -PIPE.tief*e*(1-Math.pow(t,2.1))}
// Schnee ohne Kicker und ohne Pipe-Schnitt (ohne = fürs Bild, dort haben beide ein eigenes, feineres Netz)
function bergY(x,d,ohne){
 const g=praep(x,d),ax=Math.abs(x),r=1-g;let y=grundY(d);
 const pk=parkMix(d)*(1-glatt((ax-BERG.rand+31)/25)),fr=r*(1-pk*.93);
 if(fr>.01)y+=fr*((vnoise(x/34+7,d/52)-.5)*7*glatt((d-25)/60)+(vnoise(x/11+3,d/17+9)-.5)*.85+(vnoise(x/4.3,d/5.1)-.5)*.16);
 if(ax>BERG.rand-22){const o=ax-BERG.rand+22;const w=Math.max(0,o-55),hoch=o<55?o*o*.0085:25.7+190*(1-Math.exp(-w/230))+w*.12,tief=Math.min(o,22)**2*.0085-Math.max(0,o-26)*.62,m=glatt((d-300)/650);y+=tief+(hoch-tief)*m;if(o>8){const e=Math.min(1,(o-8)/150);y+=e*((1-Math.abs(vnoise(x/150+3,d/210+8)*2-1))*75-30+(vnoise(x/46,d/70+40)-.5)*34)}} // Flanken: hier geht es nicht mehr weiter
 y+=formY(x,d);if(!ohne)y+=pipeY(x,d);return y}
// Höhe des Kickers an einer Stelle; gibt auch den Kicker selbst zurück
function kickAn(x,d){for(const o of KICKS){const u=d-o.d,K=KICK[o.kind];if(u<0||u>K.dep)continue;if(Math.abs(x-o.x)<o.hw)return{o:o,h:K.top*KV(u/K.dep)}}return null}
// Fahrbare Flächen über dem Schnee (Container, Dach, Mauer): gerade Linie von vorne nach hinten
let PLATT=[];
// Auffahrt: gleich lang, wie sie gezeichnet ist (r3.js nimmt denselben Wert)
const rampeL=o=>o.rampe?(o.art==='mauer'?3.2:7.5):0;
const plattY=(o,d)=>{if(d<o.d&&o.rampe){const L=rampeL(o),r=bergY(o.x,o.d-L);return r+(o.y0-r)*klem((d-o.d+L)/L,0,1)}const u=klem((d-o.d)/o.len,0,1);return o.y0+(o.y1-o.y0)*u};
function plattAn(x,d,y){for(const o of PLATT)if(d>=o.d-rampeL(o)&&d<=o.d+o.len&&Math.abs(x-o.x)<=o.hw){const t=plattY(o,d);if(y===undefined||y>t-.95)return{o:o,y:t}}return null}
// Höhe eines Rails über dem Schnee; pf = Form als Liste [Anteil, Höhe], rb = Regenbogen
function rhAt(o,u){const t=klem(u/o.len,0,1);if(o.rb)return o.rh+o.rb*Math.sin(Math.PI*t);if(!o.pf)return o.rh;let i=0;while(i<o.pf.length-2&&t>o.pf[i+1][0])i++;const A=o.pf[i],B=o.pf[i+1];return A[1]+(B[1]-A[1])*klem((t-A[0])/(B[0]-A[0]),0,1)}
function flugT(kind,mit){const K=KICK[kind],v=K.vh[mit?1:0];return (v+Math.sqrt(v*v+2*GRAV*K.top*1.25))/GRAV}
const GRAV=6.6; // etwas leichter als echt, damit das Brett auf dem Board Zeit zum Drehen hat

let BAU='';
const STRASSE={c:3442,hb:4.6}; // Forststrasse, über die der Gap geht
function bergBauen(vnom){
 const key=''+vnom;if(key===BAU)return;BAU=key;
 VNOM=vnom;FORM=[];OBJ=[];KICKS=[];PLATT=[];const r=zufall(414),F=o=>{FORM.push(Object.assign({rd:9},o))},O=o=>{OBJ.push(o);return o},frei=[];
 const kick=(kind,x,d,hw,nat,ab)=>{const K=KICK[kind],L=d+K.dep,k=VNOM*flugT(kind,0)*.82,o=O({t:'kick',kind:kind,x:x,d:d,hw:hw,nat:!!nat});KICKS.push(o);
  if(ab!==-1){const v=ab||0;F({t:'landung',x:x,a:L+v,b:L+v+k*2,k:k,hw:hw+3,h:kind==='xl'?4.4:kind==='m'?2.4:1.2})}frei.push([x,d-45,L+VNOM*1.65*flugT(kind,1)+35,hw+5]);return o};
 const rail=(x,d,len,o)=>{frei.push([x,d-30,d+len+22,6]);return O(Object.assign({t:'rail',x:x,d:d,len:len,rh:.95,hw:.55},o||{}))};
 const welle=(x,c,h,w,hw)=>F({t:'welle',x:x,c:c,h:h,w:w,a:c-w*3.2,b:c+w*3.2,hw:hw,rd:10});
 const wechte=(x,c,h,hw,s)=>{F({t:'wechte',x:x,c:c,h:h,s:s||1,a:c-80,b:c+34,hw:hw,rd:14});frei.push([x,c-4,c+VNOM*3,hw+4])};
 const klippe=(x,c,h,hw)=>{wechte(x,c,h,hw,.9);for(let q=x-hw;q<=x+hw;q+=6){const y=q+r()*3;if(Math.abs(y-x)>5.5)O({t:'fels',x:y,d:c-4+r()*3,s:.9+r()*.9})}};
 const band=(x,c,h,hw)=>{F({t:'band',x:x,c:c,h:h,a:c-85,b:c+36,hw:hw,rd:16});frei.push([x,c-3,c+VNOM*2.6,hw+6]);for(let q=x-hw;q<x+hw;q+=5)if(r()<.3&&Math.abs(Math.abs(q)-118)>9)O({t:'fels',x:q+r()*3,d:c-7+r()*4+11*(vnoise(q/27+5,c)-.5),s:.6+r()*.9})};
 const grat=(x,a,b,h,hw,rd)=>F({t:'grat',x:x,a:a,b:b,h:h,hw:hw,rd:rd});
 // Kicker mit Tisch und Landung aus einem Guss, wie ihn ein Park-Bauer schiebt
 const tisch=(kind,x,d,hw)=>{const K=KICK[kind],k=VNOM*flugT(kind,0)*.82;kick(kind,x,d,hw,0,-1);F({t:'tisch',x:x,a:d+K.dep,b:d+K.dep+k*1.8,k:k,h:K.top*.84,hw:hw+1.2,rd:6})};
 const platt=(art,x,d,len,hw,h,h2,o)=>{frei.push([x,d-30,d+len+30,hw+5]);const p=O(Object.assign({t:'platt',art:art,x:x,d:d,len:len,hw:hw,h:h,h2:h2===undefined?h:h2},o||{}));PLATT.push(p);return p};
 const ks=17+VNOM*.75,kissen=(x,d,n,h)=>{for(let i=0;i<n;i++)F({t:'stufe',x:x+Math.sin(i*2.1)*2.2,c:d+i*ks,h:h+.4*Math.sin(i*3),a:d+i*ks-15,b:d+i*ks+12,hw:5.5,rd:4.5});frei.push([x,d-30,d+n*ks+25,9])};
 // Kissenfeld: viele verschneite Blöcke versetzt untereinander
 const feld=(x,d,nx,nd,h)=>{const kd=13+VNOM*.42;for(let j=0;j<nd;j++)for(let i=0;i<nx;i++){const X=x+(i-(nx-1)/2+(j%2)*.5-.25)*10.5+r()*2.5,D=d+j*kd+r()*4;F({t:'stufe',x:X,c:D,h:h*(.7+.6*r()),a:D-15,b:D+10,hw:2.6,rd:3.4})}frei.push([x,d-26,d+nd*kd+20,nx*5.3+4])};
 const jib=(x,d,len,o)=>{kick('s',x,d,5.5);rail(x,d+8+VNOM*1.05,len,Object.assign({rh:1.15},o))}; // Kicker aufs Rail
 frei.push([0,-60,80,60]);
 // ---- Morgenkar: links Wechten, Mitte natürliche Kicker, rechts Kissenfelder, unten ein erstes Felsband ----
 wechte(-88,190,4.4,30,1.1);wechte(-96,640,7.5,36,1.1);band(-104,930,6.5,60);
 kick('m',8,260,8.5,1);kick('xl',8,490,10.5,1);kick('m',-30,760,8.5,1);kick('m',-152,430,8.5,1);
 kissen(76,230,5,2.3);feld(128,300,4,7,2.2);feld(92,640,5,8,2.5);grat(46,560,900,5,1.5,17);for(let i=0;i<5;i++)welle(6,880+i*31,2.3,8.8,24);
 // ---- Felsbänder: drei Bänder über die ganze Breite, dazwischen Grate und in der Mitte die Rinne ----
 F({t:'rinne',x:0,a:1130,b:1950,hw:5,rd:38,h:9});kick('m',0,1215,8.5,1);kick('xl',0,1430,10.5,1);kick('m',-3,1690,8.5,1);
 band(112,1260,7.5,58);band(-112,1320,8,56);band(112,1540,11,58);band(-112,1640,10.5,56);band(110,1830,8.5,60);band(-108,1900,7,58);
 grat(62,1330,1500,6,1.5,15);grat(-66,1400,1600,6.5,1.5,15);feld(-104,1430,4,6,2.5);feld(104,1650,4,5,2.4);
 // ---- Lärchenwald: sechs Schneisen mit Stämmen, Absätzen und kleinen Kickern ----
 const pfad=[[-1,34,.031,2],[-1,78,.024,4],[-1,124,.021,3],[1,34,.027,1],[1,78,.022,5],[1,124,.026,0]],pfadX=(p,d)=>p[0]*p[1]+8*Math.sin(d*p[2]+p[3]);
 [[0,2110,24],[1,2220,22],[3,2170,26],[4,2330,24],[0,2400,28],[1,2560,30],[3,2650,26],[5,2480,26],[2,2620,28],[4,2820,30],[0,2880,30],[1,2960,26]].forEach(q=>rail(pfadX(pfad[q[0]],q[1]+q[2]/2),q[1],q[2],{holz:1}));
 [[3,2320],[4,2110],[0,2590],[1,2380],[2,2300],[5,2720]].forEach(q=>kick('s',pfadX(pfad[q[0]],q[1]+20),q[1],5.5,1));kick('m',pfadX(pfad[3],2880),2860,7.5,1);kick('m',pfadX(pfad[2],2850),2830,7.5,1);
 [[1,2800],[3,2520],[4,2620],[5,2250]].forEach(q=>O({t:'stamm',x:pfadX(pfad[q[0]],q[1]),d:q[1],hw:5}));
 kissen(0,2070,5,2);kissen(0,2450,5,2.4);kissen(0,2840,5,2.2);
 feld(-100,2260,3,6,2);feld(100,2420,3,6,2.2);feld(-56,2700,3,6,2.1);feld(56,2980,3,5,2.2);feld(-100,2990,3,6,2.4);band(-150,2560,6,24);band(150,2880,7,24);
 [[0,2230,22],[3,2430,26],[1,2690,24],[5,2590,26],[2,2990,26],[3,3010,24]].forEach(q=>rail(pfadX(pfad[q[0]],q[1]+q[2]/2),q[1],q[2],{holz:1,rb:q[1]%3===0?1.1:0,rh:.7}));
 // ---- Alte Säge: Anlauf, Gap über die Forststrasse, danach die selbst gebaute Linie ----
 wechte(4,STRASSE.c-7,5.2,17,.7);kick('m',4,STRASSE.c-21,8.5,0,-1);frei.push([4,3330,3540,22]);
 // Container-Linie links: Kicker hinauf, über drei Container, hinten hinunter
 kick('m',-30,3500,5.5,0,-1);platt('container',-30,3500+12+VNOM*.62,38,1.5,3,3,{n:3});frei.push([-30,3480,3660,9]);
 rail(-30,3650,26,{pf:[[0,.95],[.35,.95],[.62,1.5],[1,1.5]],col:1});jib(-30,3735,32,{col:0,pf:[[0,1.3],[.3,1.3],[.55,.75],[1,.75]]});platt('container',-30,3870,13,1.5,2.7,2.7,{n:1,rampe:1});
 // Mitte: Tische hinter dem Gap
 tisch('m',4,3600,7.5);tisch('m',4,3600+75+VNOM*7,7.5);
 // Rechts: Scheunendach. Kicker auf den First, das Dach hinunterfahren und unten hinaus
 kick('m',34,3490,5.5,0,-1);platt('scheune',34,3490+12+VNOM*.55,20,3.6,4.4,3.2);rail(34,3620,30,{holz:1,rb:1.2,rh:.6});rail(41,3625,24,{box:1,rh:1.05,col:2});jib(34,3715,34,{col:3});rail(34,3850,30,{pf:[[0,.8],[.5,1.7],[1,.8]],col:2});
 for(let i=0;i<3;i++)welle(-52,3700+i*30,2.4,8.6,9);frei.push([0,3210,3990,54]);
 for(const q of [['huette',-82,3405,1.5],['huette',-100,3475,1],['huette',80,3480,1.1]])O({t:q[0],x:q[1],d:q[2],s:q[3],w:q[1]>0?1:-1,k:2,r:8});
 for(const q of [['bus',46,STRASSE.c-.6],['auto',-40,STRASSE.c+.8],['katze',-60,3570],['stapel',-70,3520],['stapel',-64,3390],['stapel',62,3575],['stapel',58,3640],['kanone',56,3700],['kanone',-62,3820]])O({t:q[0],x:q[1],d:q[2],r:4});
 for(const [x,d] of [[-82,3405],[-100,3475],[80,3480],[-60,3570],[-70,3520],[-64,3390],[62,3575],[58,3640],[46,3442]])frei.push([x,d-13,d+13,13]);
 // ---- Hinterdorf: Treppen mit Geländern, Mauern, Dachgap, Gasse ----
 frei.push([0,3990,4900,48]);
 const treppe=(x,c,h,l,hw,ge)=>{F({t:'treppe',x:x,c:c,h:h,l:l,a:c-60,b:c+l+1,hw:hw+2,rd:7});O({t:'treppe',x:x,d:c,len:l,h:h,hw:hw,r:0});for(const q of ge)rail(x+q[0],c-9,l+18,{rh:q[1]||.95,col:q[2]||0,dorf:1})};
 treppe(0,4070,3.2,9,9,[[-6,.95,2],[0,.9,1],[6,.95,2]]);
 platt('mauer',-26,4050,30,1.1,1,.8,{rampe:1});platt('mauer',26,4075,34,1.1,1.1,.9,{rampe:1});rail(-26,4110,28,{pf:[[0,.9],[.4,.9],[.6,.5],[1,.5]],col:3});
 {const d=4215,L=d+KICK.xl.dep;kick('xl',0,d,10.5,0,VNOM*1.35);O({t:'huette',x:0,d:L+11,s:.85,w:0,k:0,r:6,gap:1})}
 rail(-24,4250,34,{col:0,rh:1.05});platt('container',27,4262,26,1.5,2.7,2.7,{n:2,rampe:1});rail(27,4330,30,{col:3,rb:.9,rh:.7});
 treppe(-22,4395,4,12,7,[[-4,.95,1],[3,.95,3]]);tisch('m',10,4430,7.5);jib(-24,4470,34,{col:2,pf:[[0,1.2],[.4,1.2],[.65,.6],[1,.6]]});platt('mauer',34,4440,40,1.1,1.1,.8,{rampe:1});rail(34,4530,26,{col:0});
 treppe(4,4640,4.6,14,10,[[-7,.95,2],[0,1,0],[7,.95,2]]);rail(-28,4600,32,{box:1,rh:1.1,col:1});rail(-28,4690,36,{col:2,rb:1.2,rh:.7});platt('container',32,4680,38,1.5,2.8,2.8,{n:3,rampe:1});tisch('m',4,4745,7.5);
 for(let i=0;i<24;i++){const sd=i%2?1:-1,d=4020+i*36+r()*10,x=sd*(58+r()*40);O({t:'huette',x:x,d:d,s:.95+r()*.55,w:sd,k:i,r:8});frei.push([x,d-15,d+13,14])}
 O({t:'huette',x:-128,d:4400,s:1.1,w:-1,k:99,r:9,turm:1});frei.push([-128,4380,4420,16]);for(let i=0;i<22;i++)O({t:'lampe',x:(i%2?1:-1)*43,d:4020+i*40});for(const q of [[-47,4150],[46,4205],[-47,4330],[47,4390],[-46,4560],[46,4610],[47,4790]])O({t:'auto',x:q[0],d:q[1],r:3});
 // ---- Nachtpark: links Jib-Garten mit drei Reihen, Mitte Kickerreihe, rechts XL-Reihe ----
 frei.push([4,4890,6200,66]);
 {const sp=62+VNOM*6.2;for(let d=4990;d+12+VNOM*3.4<6120;d+=sp)tisch('m',6,d,7.5)}
 {const sp=84+VNOM*8;for(let d=5020;d+19+VNOM*4.6<6130;d+=sp)tisch('xl',38,d,8.5)}
 {const reihe=48+VNOM*2.3,X=[-22,-34,-46],F2=[
   (x,d,c)=>rail(x,d,26,{col:c}),
   (x,d,c)=>jib(x,d,28,{col:c,pf:[[0,1.3],[.3,1.3],[.55,.7],[1,.7]]}),
   (x,d,c)=>rail(x,d,24,{box:1,rh:1,col:c}),
   (x,d,c)=>rail(x,d,24,{col:c,rb:1.25,rh:.65}),
   (x,d,c)=>platt('container',x,d+4,13,1.5,2.7,2.7,{n:1,rampe:1}),
   (x,d,c)=>rail(x,d,30,{col:c,pf:[[0,.8],[.3,.8],[.45,1.45],[.6,1.45],[.75,.9],[1,.9]]}),
   (x,d,c)=>jib(x,d,30,{box:1,rh:1.2,col:c})];
  let n=0;for(let d=4985;d<6090-VNOM*2;d+=reihe,n++)X.forEach((x,i)=>F2[(n*3+i*2)%7](x,d+(i%2)*7,(n+i)%4))}
 for(let i=0;i<15;i++)O({t:'mast',x:i%2?72:-64,d:4950+i*84,w:i%2?1:-1});for(let i=0;i<8;i++)O({t:'kanone',x:i%2?66:-58,d:5010+i*145,r:3});O({t:'katze',x:78,d:6040,r:4});for(let i=0;i<10;i++)O({t:'fahne',x:i%2?58:-56,d:4930+i*120,w:i%2?1:-1,k:i});
 // ---- Wald und Felsen verteilen ----
 const R=BERG.rand,ok=(x,d,m)=>{for(const f of frei)if(d>f[1]&&d<f[2]&&Math.abs(x-f[0])<f[3]+(m||0))return false;return Math.abs(d-STRASSE.c)>8};
 const dichte=(x,d)=>{const ax=Math.abs(x);if(ax>R)return d<700?.06:.42;if(d<650)return .012;const n=vnoise(x/38+20,d/44+5);
  if(d<1100)return n>.6?.13:.018;if(d<2000)return n>.6?.2:.05;if(d<3200)return .32+.34*n;if(d<4000)return ax>58?.3+.3*n:.02;if(d<4900)return ax>110?.35*n+.1:n>.55?.12:.02;return ax>84?.36+.25*n:0};
 for(let d=-50;d<BERG.len+380;d+=8)for(let x=-R-120;x<R+120;x+=8){const X=x+r()*8,D=d+r()*8,q=r();if(q>dichte(X,D)||!ok(X,D,.6))continue;
  if(D>1980&&D<3220&&(pfad.some(p=>Math.abs(X-pfadX(p,D))<5.4)||Math.abs(X)<6))continue;
  const fels=D<2000&&Math.abs(X)<R&&r()<.55;O(fels?{t:'fels',x:X,d:D,s:.7+r()*1.1}:{t:'baum',x:X,d:D,s:.85+r()*.85,k:Math.floor(r()*3)})}
 FB=[];FORM.forEach(f=>{for(let i=Math.floor(f.a/FZ);i<=Math.floor(f.b/FZ);i++)(FB[i+2]=FB[i+2]||[]).push(f)});
 for(const p of PLATT){p.y0=bergY(p.x,p.d)+p.h;p.y1=bergY(p.x,p.d+p.len)+p.h2}
 OB=[];OBJ.forEach((o,i)=>{o.i=i;const a=Math.max(-2,Math.floor(o.d/FZ)),b=Math.floor((o.d+(o.len||0))/FZ);for(let k=a;k<=b;k++)(OB[k+2]=OB[k+2]||[]).push(o)});
}
const inDerNaehe=(d,f)=>{const k=Math.floor(d/FZ)+2;for(let i=k-1;i<=k+1;i++)if(OB[i])for(const o of OB[i])f(o)};

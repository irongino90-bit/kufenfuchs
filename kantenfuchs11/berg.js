// Kantenfuchs 9: Piz Kante. Das Gelände folgt dem Höhenprofil eines echten Bergs im Bündnerland (Laax): Firn auf 3018 m, flacher Sattel, weite offene Hänge, Terrasse auf 2230 m, Wald, Tal auf 1100 m.
// Abfahrten, Park, Stationen, Lifte und Namen sind eigene. Alles in Metern: x = quer (minus = links), d = Strecke talwärts, bergY(x,d) = Höhe des Schnees.
const BERG={len:7180,rand:220,oben:3018,zonen:[
 {id:'firn',name:'Firnfeld',a:0,b:1500,sub:'Weiter Gletscher, Spalten und grosse Wellen'},
 {id:'sattel',name:'Windsattel',a:1500,b:2050,sub:'Breiter Rücken mit Wechten auf beiden Seiten'},
 {id:'hang',name:'Südhänge',a:2050,b:2900,sub:'Offene Hänge, Felsbänder und Rinne'},
 {id:'park',name:'Terrassenpark',a:2900,b:4120,sub:'Halfpipe direkt unter der Mittelstation, drei Kickerlinien, Jib-Garten'},
 {id:'wald',name:'Arvenwald',a:4120,b:5720,sub:'Kissenfelder, Stämme und freie Linien'},
 {id:'tal',name:'Talabfahrt',a:5720,b:7180,sub:'Strassen-Gap, Scheunen und das Dorf im Abendlicht'}]};
const klem=(v,a,b)=>v<a?a:v>b?b:v,glatt=t=>{t=klem(t,0,1);return t*t*(3-2*t)};
const ih=(i,j)=>{let h=Math.imul(i,374761393)+Math.imul(j,668265263)|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
function vnoise(x,y){const i=Math.floor(x),j=Math.floor(y),u=glatt(x-i),v=glatt(y-j);return (ih(i,j)*(1-u)+ih(i+1,j)*u)*(1-v)+(ih(i,j+1)*(1-u)+ih(i+1,j+1)*u)*v}
function zufall(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
// Gefälle des Bergs (Höhenmeter pro Meter), zwischen den Stützstellen glatt
const GEF=[[-80,.05],[-10,.1],[45,.302],[1440,.302],[1560,.163],[1960,.163],[2070,.287],[2850,.287],[2950,.242],[4060,.242],[4180,.283],[5650,.283],[5760,.272],[6980,.272],[7100,.12],[7260,.05],[9300,.03]];
const btBau=GEF=>{const n=9400,a=new Float32Array(n+1);let y=0,k=0;for(let i=0;i<=n;i++){const d=i-100;while(k<GEF.length-2&&d>GEF[k+1][0])k++;const A=GEF[k],B=GEF[k+1];a[i]=y;y-=A[1]+(B[1]-A[1])*glatt((d-A[0])/(B[0]-A[0]))}return a};let BT=btBau(GEF);
// Variante 10: offene Welten. Das Spiel rechnet weiter in seinem eigenen Rahmen (x quer, d voraus). Neu ist, dass dieser Rahmen in der Welt liegt und sich mit der Fahrtrichtung dreht:
// echter Ort = (ax,ad) + x*(c,-s) + d*(s,c). OFFEN.re = true heisst: gerade wird in echten Koordinaten gerechnet (Weltbau, Karte)
const OFFEN={re:false,th:0,c:1,s:0,ax:0,ad:0,nah:[],sicht:[],KR:null,PR:null,PIR:null,
 // im Press oder Butter rutscht er weiter, auch quer gestellt: dann gilt das alte Mindesttempo (Nero 28.12.: der seitliche Nose Press war in den offenen Welten weg, weil er fast stehen blieb)
 vmin(){const s=typeof S!=='undefined'&&S,w=this.W.vmin||1.5;if(s&&(s.halt||s.zuFuss||s.be||s.mxH))return 0;const fr=s&&!FUSS.roll();return s&&!this.W.mx&&(Math.abs(s.pr||0)>.35||s.bu||(typeof HAND!=='undefined'&&HAND.bu))?Math.max(5.5,w):fr?0:w},px:0,pd:0,
 get an(){return typeof OW!=='undefined'&&typeof WE!=='undefined'&&!!OW[WE]},get W(){return OW[WE]},
 setz(th,ax,ad){this.th=th;this.c=Math.cos(th);this.s=Math.sin(th);this.ax=ax;this.ad=ad},
 v2r(x,d){return[this.ax+x*this.c+d*this.s,this.ad-x*this.s+d*this.c]},
 r2v(X,D){const a=X-this.ax,b=D-this.ad;return[a*this.c-b*this.s,a*this.s+b*this.c]},
 real(f){const r=this.re,K=KICKS,L=PLATT,Q=PIPES;this.re=true;if(this.KR){KICKS=this.KR;PLATT=this.PR;PIPES=this.PIR}try{return f()}finally{this.re=r;KICKS=K;PLATT=L;PIPES=Q}},
 lokal(o,f){const m=[this.re,this.th,this.ax,this.ad],K=KICKS,L=PLATT,Q=PIPES;if(this.KR){KICKS=this.KR;PLATT=this.PR;PIPES=this.PIR}const ro=o.ro||0,c=Math.cos(ro),s=Math.sin(ro);this.re=false;this.setz(ro,o.x-(o.x*c+o.d*s),o.d-(-o.x*s+o.d*c));try{return f()}finally{this.re=m[0];this.setz(m[1],m[2],m[3]);KICKS=K;PLATT=L;PIPES=Q}},
 ident(){this.setz(0,0,0);this.re=false;if(this.KR){KICKS=this.KR;PLATT=this.PR;PIPES=this.PIR;PIPE=PIPES[0];this.KR=null;this.PR=null;this.PIR=null}this.nah=[];this.sicht=[];this.um=null}};
const grundY=d=>OFFEN.an?(OFFEN.re?(OFFEN.W.grund?OFFEN.W.grund(d):OFFEN.W.Y(0,d,1)):bergY(typeof S!=='undefined'&&S?S.x:0,d,1)):grundY0(d);
const grundY0=d=>{const q=klem(d+100,0,9399),i=Math.floor(q),f=q-i;return BT[i]*(1-f)+BT[i+1]*f};
// Mitte und halbe Breite der präparierten Piste; oben am Gipfel gibt es keine
const parkMix=d=>OFFEN.an?(OFFEN.W.mix||0):WE!=='schnee'&&!SK?WELTEN[WE].park(d):Math.max(glatt((d-2900)/90)*(1-glatt((d-4070)/90)),.8*glatt((d-5820)/90));
const pisteX=d=>0;
const pisteW=d=>WE!=='schnee'&&!SK?WELTEN[WE].pisteW(d):d<5000?150:36;
function praep(x,d){if(OFFEN.an){if(OFFEN.an&&!OFFEN.re){const X_=OFFEN.ax+x*OFFEN.c+d*OFFEN.s,D_=OFFEN.ad-x*OFFEN.s+d*OFFEN.c;x=X_;d=D_}if(OFFEN.W.praep)return OFFEN.W.praep(x,d);if(SK&&OFFEN.W.boden)return 1-OFFEN.W.boden(x,d)[0];if(SK&&typeof SKW!=='undefined'&&SKW[WE])return 1-SKW[WE](x,d)[0]}if(SK)return stadtPraep(x,d);const g=WE!=='schnee'?WELTEN[WE].praep(d):Math.max(glatt((d-2930)/60)*(1-glatt((d-4080)/60)),glatt((d-5850)/80));if(g<=0)return 0;return g*(1-glatt((Math.abs(x)-pisteW(d))/5))}
const hoeheM=d=>OFFEN.an&&OFFEN.W.muem?OFFEN.W.muem(d):Math.round(BERG.oben+grundY(d)-grundY(0));
// Halfpipes: die grosse beginnt direkt unter der Mittelstation (Wunsch Nero: gleicher Ort wie im Skigebiet) und seit V9.1 eine weiter oben auf dem Firn. PIPE ist immer die, bei der man gerade ist
let PIPES=[{x:-76,a:2962,b:3322,R:11,flach:4.4,tief:7},{x:70,a:1010,b:1330,R:11,flach:4.4,tief:6}],PIPE=PIPES[0];
const pipeBei=d=>{let q=PIPES[0],m=1e9;for(const p of PIPES){const w=Math.max(p.a-d,d-p.b,0);if(w<m){m=w;q=p}}return q};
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
  else if(f.t==='spalte'){const u=(d-f.c-5*Math.sin(x*.07+f.c))/3.1;y-=w*f.h*Math.max(0,1-u*u*u*u)}
  else if(f.t==='grat'){const e=glatt((d-f.a)/50)*glatt((f.b-d)/50);y+=e*f.h*(1-glatt(q/(f.hw+f.rd)))}
  else if(f.t==='treppe'){const u=d-f.c;y+=w*f.h*(u<0?glatt((u+58)/52):1-klem(u/f.l,0,1))}
  else if(f.t==='landung'){const u=d-f.a;y+=w*f.h*glatt((u-3)/(f.k*.8-3))*(1-glatt((u-f.k)/(f.k*.95)))}
  else if(f.t==='vulkan'){const q2=Math.hypot(x-f.x,d-f.c);if(q2<f.R)y+=f.h*(1-glatt((q2-f.kr)/(f.R-f.kr)))-(q2<f.kr?f.h*.34*(1-(q2/f.kr)**2):0)}
  else if(f.t==='couloir'){const u=(d-f.a)/f.wl,e=glatt((d-f.a)/40)*glatt((f.b-d)/40),bw=f.bw*(1-.4*(f.eng||0)*Math.max(0,Math.sin(u*12.566)));y-=e*f.h*(1-glatt((Math.abs(x-f.x-f.amp*Math.sin(u*6.2832+f.ph))-bw)/f.wd))}
  else if(f.t==='rinne'){const e=glatt((d-f.a)/60)*glatt((f.b-d)/60);y-=(1-glatt(q/(f.hw+f.rd)))*f.h*e}}
 return y}
// Tiefe der Gletscherspalten an einer Stelle, für die blaue Farbe
function spalteAn(x,d){const L=FB[Math.floor(d/FZ)+2];let t=0;if(L)for(const f of L)if(f.t==='spalte'&&d>=f.a&&d<=f.b){const q=Math.abs(x-f.x);if(q<f.hw+f.rd){const u=(d-f.c-5*Math.sin(x*.07+f.c))/3.6;t=Math.max(t,Math.max(0,1-u*u*u*u)*(q<f.hw?1:1-glatt((q-f.hw)/f.rd)))}}return t}
function pipeY(x,d){let PIPE=null;for(const p of PIPES)if(d>=p.a&&d<=p.b&&Math.abs(x-p.x)<p.R)PIPE=p;if(!PIPE)return 0;const u=Math.abs(x-PIPE.x),e=glatt((d-PIPE.a)/30)*glatt((PIPE.b-d)/30),t=klem((u-PIPE.flach)/(PIPE.R-PIPE.flach),0,1);return -PIPE.tief*e*(1-(PIPE.vt?(1-Math.sqrt(1-.97*t*t))/.8268:Math.pow(t,2.1)))}
// Schnee ohne Kicker und ohne Pipe-Schnitt (ohne = fürs Bild, dort haben beide ein eigenes, feineres Netz)
function bergY(x,d,ohne){if(OFFEN.an){if(OFFEN.an&&!OFFEN.re){const X_=OFFEN.ax+x*OFFEN.c+d*OFFEN.s,D_=OFFEN.ad-x*OFFEN.s+d*OFFEN.c;x=X_;d=D_}return OFFEN.W.Y(x,d,ohne)}if(SK)return WA()?wakeY(x,d):stadtY(x,d,ohne);if(WE==='grotte')return grotteY(x,d);
 const g=praep(x,d),ax=Math.abs(x),r=1-g;let y=grundY(d);
 const pk=parkMix(d)*(1-glatt((ax-BERG.rand+31)/25)),fr=r*(1-pk*.93);
 if(fr>.01)y+=fr*((vnoise(x/34+7,d/52)-.5)*7*glatt((d-25)/60)+(vnoise(x/11+3,d/17+9)-.5)*.85+(vnoise(x/4.3,d/5.1)-.5)*.16);
 if(ax>BERG.rand-22){const o=ax-BERG.rand+22;const w=Math.max(0,o-55),hoch=o<55?o*o*.0085:25.7+190*(1-Math.exp(-w/230))+w*.12,tief=Math.min(o,22)**2*.0085-Math.max(0,o-26)*.36,m=glatt((d-3300)/1500);y+=tief+(hoch-tief)*m;if(o>8){const e=Math.min(1,(o-8)/150);y+=e*((1-Math.abs(vnoise(x/150+3,d/210+8)*2-1))*75-30+(vnoise(x/46,d/70+40)-.5)*34)}} // Flanken: hier geht es nicht mehr weiter
 y+=formY(x,d);if(!ohne)y+=pipeY(x,d);return y}
// Höhe des Kickers an einer Stelle; gibt auch den Kicker selbst zurück
function kickAn(x,d){for(const o of KICKS){const u=d-o.d,K=KICK[o.kind];if(u<0||u>K.dep)continue;if(Math.abs(x-kickX(o,u/K.dep))<o.hw)return{o:o,h:K.top*KV(u/K.dep)*(o.q?1-.16*Math.sign(o.q)*klem((x-kickX(o,u/K.dep))/o.hw,-1,1)*u/K.dep:1)}}return null}
// Fahrbare Flächen über dem Schnee (Container, Dach, Mauer): gerade Linie von vorne nach hinten
let PLATT=[];
// Auffahrt: gleich lang, wie sie gezeichnet ist (r3.js nimmt denselben Wert)
const rampeL=o=>o.rampe?(o.art==='mauer'?3.2:7.5):0;
const plattY=(o,d)=>{if(d<o.d&&o.rampe){const L=rampeL(o),r=bergY(o.x,o.d-L);return r+(o.y0-r)*klem((d-o.d+L)/L,0,1)}const u=klem((d-o.d)/o.len,0,1);return o.y0+(o.y1-o.y0)*u};
function plattAn(x,d,y){for(const o of PLATT)if(d>=o.d-rampeL(o)&&d<=o.d+o.len&&Math.abs(x-o.x)<=o.hw){const t=plattY(o,d);if(y===undefined||y>t-.95)return{o:o,y:t}}return null}
// Höhe eines Rails über dem Schnee; pf = Form als Liste [Anteil, Höhe], rb = Regenbogen
function rhAt(o,u){const t=klem(u/o.len,0,1);if(o.rb)return o.rh+o.rb*Math.sin(Math.PI*t);if(!o.pf)return o.rh;let i=0;while(i<o.pf.length-2&&t>o.pf[i+1][0])i++;const A=o.pf[i],B=o.pf[i+1];return A[1]+(B[1]-A[1])*klem((t-A[0])/(B[0]-A[0]),0,1)}
function flugT(kind,mit){const K=KICK[kind],v=K.vh[mit?1:0];return (v+Math.sqrt(v*v+2*GRAV*K.top*1.25))/GRAV}
let GRAV=6.6; // etwas leichter als echt, damit das Brett auf dem Board Zeit zum Drehen hat

let BAU='';
const STRASSE={c:6012,hb:4.6}; // Forststrasse, über die der Gap geht
function bergBauen(vnom){
 const key=vnom+(WE==='stadt'?'s':WE==='schnee'?'':WE)+(GRAV===6.6?'':'g'+GRAV)+(CFG.bleute?'l'+CFG.bleute:'');if(key===BAU)return;BAU=key;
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
 const spalte=(x,c,hw,h)=>{F({t:'spalte',x:x,c:c,h:h||4.5,a:c-10,b:c+10,hw:hw,rd:12});for(let i=0;i<5;i++)O({t:'fels',eis:1,x:x+(i%2?1:-1)*(hw+9+r()*9),d:c-9+r()*18,s:.8+r()*1.3})};

 const HB={nach:[],kick,rail,welle,tisch,platt,jib,O,F,frei,r,wechte,klippe,band,grat,feld,kissen,spalte};if(WE==='aare')aareBau(HB);else if(WA()&&typeof PARKS!=='undefined'&&PARKS[WE])parkBau(HB);else if(WA()){wakeBau(HB);wakeSpots()}else if(SK&&typeof PARKS!=='undefined'&&PARKS[WE])parkBau(HB);else if(SK){stadtBau(HB);tunnelBau(HB)}else if(WE==='wild')wildBau(HB);else if(typeof PARKS!=='undefined'&&PARKS[WE])parkBau(HB);else if(WE==='form')formBau(HB);else if(WE==='grotte')grotteBau(HB);else{tunnelBau(HB);
 frei.push([0,-60,110,90]);O({t:'station',x:-46,d:22,w:1,k:0,r:13});
 // ---- Firnfeld: Bergstation, grosse Wellen, Wechten, Spalten zum Überspringen ----
 wechte(-130,430,6,52,1.1);wechte(120,540,7.5,56,1.1);wechte(-140,1080,7,55,1.1);wechte(140,1290,6,50,1.1);
 kick('m',0,270,8.5,1);kick('xl',0,560,10.5,1);kick('m',-8,940,8.5,1);kick('xl',10,1210,10.5,1);
 frei.push([70,985,1350,17]);
 spalte(-72,700,34);spalte(74,820,38);spalte(-50,1190,34,5);spalte(-150,820,34);spalte(160,1010,30);
 for(let i=0;i<5;i++)welle(62,230+i*33,2.7,9.2,30);for(let i=0;i<5;i++)welle(-62,860+i*33,2.7,9.2,26);
 // ---- Windsattel: breiter Rücken, links und rechts brechen Wechten ab ----
 F({t:'grat',x:0,a:1490,b:2110,h:13,hw:34,rd:64});wechte(-128,1700,7,46);wechte(130,1790,8,48);wechte(-140,1950,6,46);
 kick('m',0,1610,8.5,1);kick('m',-14,1790,8.5,1);for(let i=0;i<4;i++)welle(12,1930+i*31,2.3,8.8,20);
 // ---- Südhänge: Felsbänder über die ganze Breite, in der Mitte die Rinne ----
 F({t:'rinne',x:0,a:2090,b:2860,hw:5,rd:40,h:9});kick('m',0,2190,8.5,1);kick('xl',0,2380,10.5,1);kick('m',-3,2640,8.5,1);
 band(140,2210,8,72);band(-140,2290,9,72);band(140,2470,11,72);band(-140,2560,8,72);band(138,2740,8.5,70);band(-138,2800,7,70);
 grat(76,2270,2430,6,1.5,16);grat(-80,2360,2520,6.5,1.5,16);feld(-128,2370,5,6,2.4);feld(120,2580,5,5,2.4);
 // ---- Terrassenpark: links die Halfpipe, dann Jib-Garten, Kickerreihe und XL-Reihe ----
 frei.push([-14,2880,4110,150]);O({t:'station',x:-60,d:2935,w:1,k:1,r:13});
 {const sp=62+VNOM*6.2;for(let d=3050;d+12+VNOM*3.4<4060;d+=sp)tisch('m',14,d,7.5)}
 {const sp=84+VNOM*8;for(let d=3080;d+19+VNOM*4.6<4070;d+=sp)tisch('xl',52,d,8.5)}
 {const sp=54+VNOM*5.4;for(let d=3060;d+8+VNOM*3<4060;d+=sp)tisch('s',88,d,6)}
 tisch('m',-86,3490,7.5);tisch('m',-86,3490+70+VNOM*6.6,7.5);for(let i=0;i<4;i++)welle(-86,3900+i*31,2.4,8.7,14);
 {const reihe=48+VNOM*2.3,X=[-24,-38,-52],F2=[
   (x,d,c)=>rail(x,d,26,{col:c}),
   (x,d,c)=>jib(x,d,28,{col:c,pf:[[0,1.3],[.3,1.3],[.55,.7],[1,.7]]}),
   (x,d,c)=>rail(x,d,24,{box:1,rh:1,col:c}),
   (x,d,c)=>rail(x,d,24,{col:c,rb:1.25,rh:.65}),
   (x,d,c)=>platt('container',x,d+4,13,1.5,2.7,2.7,{n:1,rampe:1}),
   (x,d,c)=>rail(x,d,30,{col:c,pf:[[0,.8],[.3,.8],[.45,1.45],[.6,1.45],[.75,.9],[1,.9]]}),
   (x,d,c)=>jib(x,d,30,{box:1,rh:1.2,col:c})];
  let n=0;for(let d=3075;d<4040-VNOM*2;d+=reihe,n++)X.forEach((x,i)=>F2[(n*3+i*2)%7](x,d+(i%2)*7,(n+i)%4))}
 for(let i=0;i<8;i++)O({t:'kanone',x:i%2?112:-104,d:3000+i*140,r:3});O({t:'katze',x:118,d:3960,r:4});for(let i=0;i<10;i++)O({t:'fahne',x:i%2?108:-97,d:2990+i*112,w:i%2?1:-1,k:i});
 // ---- Arvenwald: sechs Schneisen, Stämme, Kissenfelder, Felsbänder ----
 const pfad=[[-1,34,.031,2],[-1,82,.024,4],[-1,134,.021,3],[1,34,.027,1],[1,82,.022,5],[1,134,.026,0]],pfadX=(p,d)=>p[0]*p[1]+8*Math.sin(d*p[2]+p[3]);
 [[0,4210,24],[1,4320,22],[3,4270,26],[4,4430,24],[0,4500,28],[1,4660,30],[3,4750,26],[5,4580,26],[2,4720,28],[4,4920,30],[0,4980,30],[1,5060,26],[3,5110,24],[2,5180,26],[0,5260,28],[4,5310,26],[3,5420,30],[1,5480,26]].forEach(q=>rail(pfadX(pfad[q[0]],q[1]+q[2]/2),q[1],q[2],{holz:1,rb:q[1]%3===0?1.1:0,rh:.8}));
 [[3,4420],[4,4210],[0,4690],[1,4480],[2,4400],[5,4820],[0,5130],[4,5180],[2,5370]].forEach(q=>kick('s',pfadX(pfad[q[0]],q[1]+20),q[1],5.5,1));kick('m',pfadX(pfad[3],4980),4960,7.5,1);kick('m',pfadX(pfad[2],4950),4930,7.5,1);kick('m',pfadX(pfad[5],5290),5270,7.5,1);
 [[1,4900],[3,4620],[4,4720],[5,4350],[2,5290]].forEach(q=>O({t:'stamm',x:pfadX(pfad[q[0]],q[1]),d:q[1],hw:5}));
 kissen(0,4170,5,2);kissen(0,4550,5,2.4);kissen(0,4940,5,2.2);kissen(0,5320,5,2.4);feld(-108,4360,3,6,2);feld(108,4520,3,6,2.2);feld(-58,4800,3,6,2.1);feld(58,5160,3,5,2.2);feld(-108,5090,3,6,2.4);feld(108,5400,3,6,2.3);
 band(-180,4660,7,28);band(180,4980,8,28);band(-176,5400,7.5,28);
 // ---- Talabfahrt: Gap über die Strasse, Scheunen, dann das Dorf mit Treppen und der Talstation ----
 frei.push([0,5760,7180,44]);wechte(4,STRASSE.c-7,5.2,17,.7);kick('m',4,STRASSE.c-21,8.5,0,-1);frei.push([4,5900,6110,22]);
 rail(-26,5830,28,{holz:1});for(let i=0;i<4;i++)welle(26,5800+i*30,2.4,8.7,12);
 kick('m',30,6062,5.5,0,-1);platt('scheune',30,6062+12+VNOM*.55,20,3.6,4.4,3.2);tisch('m',2,6150,7.5);platt('mauer',-26,6070,34,1.1,1.1,.9,{rampe:1});rail(-26,6140,30,{pf:[[0,.95],[.35,.95],[.62,1.5],[1,1.5]],col:1});jib(-26,6225,32,{col:0,pf:[[0,1.3],[.3,1.3],[.55,.75],[1,.75]]});rail(28,6200,28,{holz:1,rb:1.2,rh:.6});
 kick('m',-24,6330,5.5,0,-1);platt('scheune',-24,6330+12+VNOM*.55,20,3.6,4.2,3);tisch('m',12,6330,7.5);
 const treppe=(x,c,h,l,hw,ge)=>{F({t:'treppe',x:x,c:c,h:h,l:l,a:c-60,b:c+l+1,hw:hw+2,rd:7});O({t:'treppe',x:x,d:c,len:l,h:h,hw:hw,r:0});for(const q of ge)rail(x+q[0],c-9,l+18,{rh:q[1]||.95,col:q[2]||0,dorf:1})};
 treppe(0,6540,3.4,10,9,[[-6,.95,2],[0,.9,1],[6,.95,2]]);platt('mauer',-28,6500,36,1.1,1.1,.8,{rampe:1});platt('mauer',28,6520,36,1.1,1.1,.8,{rampe:1});rail(-26,6580,30,{col:3,rb:1,rh:.7});tisch('m',0,6640,7.5);
 treppe(0,6840,4.6,14,10,[[-7,.95,2],[0,1,0],[7,.95,2]]);jib(-27,6690,34,{col:2,pf:[[0,1.2],[.4,1.2],[.65,.6],[1,.6]]});rail(27,6660,30,{box:1,rh:1.1,col:1});rail(27,6760,34,{col:0});tisch('xl',0,6935,9);
 for(let i=0;i<26;i++){const sd=i%2?1:-1,d=6440+i*27+r()*8,x=sd*(56+r()*52);if(i===25||Math.abs(d-7120)<30&&sd>0)continue;O({t:'huette',x:x,d:d,s:.95+r()*.6,w:sd,k:i,r:8});frei.push([x,d-15,d+13,14])}
 O({t:'huette',x:-140,d:6720,s:1.15,w:-1,k:99,r:9,turm:1});frei.push([-140,6700,6740,16]);O({t:'station',x:70,d:7122,w:-1,k:2,r:13});frei.push([70,7095,7150,24]);
 for(let i=0;i<20;i++)O({t:'lampe',x:(i%2?1:-1)*41,d:6460+i*34});for(const q of [[-46,6520],[46,6600],[-46,6780],[46,6900],[-46,7010]])O({t:'auto',x:q[0],d:q[1],r:3});
 for(const q of [['huette',-90,5975,1.4],['huette',84,6060,1.1],['huette',-84,6300,1]]){O({t:q[0],x:q[1],d:q[2],s:q[3],w:q[1]>0?1:-1,k:2,r:8});frei.push([q[1],q[2]-14,q[2]+14,14])}
 for(const q of [['bus',46,STRASSE.c-.6],['auto',-40,STRASSE.c+.8],['stapel',-60,5930],['stapel',62,6130],['katze',56,6260]]){O({t:q[0],x:q[1],d:q[2],r:4});frei.push([q[1],q[2]-12,q[2]+12,10])}
 // ---- Wald und Felsen verteilen ----
 const R=BERG.rand,ok=(x,d,m)=>{for(const f of frei)if(d>f[1]&&d<f[2]&&Math.abs(x-f[0])<f[3]+(m||0))return false;return Math.abs(d-STRASSE.c)>8};
 // Baumgrenze wie in den Alpen: darüber nur Fels, darunter zuerst licht, dann dicht
 const dichte=(x,d)=>{const ax=Math.abs(x),n=vnoise(x/38+20,d/44+5);if(d<1450)return ax>R?.012:.003;if(d<2050)return n>.62?.05:.01;if(d<2900)return n>.6?.13:.035;
  const g=glatt((d-3300)/1100);if(ax>R)return .06+.4*g;if(d<4120)return ax>150?.05+.2*g:0;if(d<5720)return .27+.36*n;return ax>52?.26+.34*n:.02};
 for(let d=-50;d<BERG.len+380;d+=8)for(let x=-R-120;x<R+120;x+=8){const X=x+r()*8,D=d+r()*8,q=r();if(q>dichte(X,D)||!ok(X,D,.6))continue;
  if(D>4100&&D<5740&&(pfad.some(p=>Math.abs(X-pfadX(p,D))<5.4)||Math.abs(X)<6))continue;
  const fels=D<2900&&(D<2050||r()<.8);O(fels?{t:'fels',x:X,d:D,s:.7+r()*1.2}:{t:'baum',x:X,d:D,s:.85+r()*.85,k:Math.floor(r()*3)})}
 // ausserhalb der Fahrfläche stört nichts, dort dürfen Felsen grösser sein
 for(const o of OBJ)if(o.t==='fels'&&!o.eis&&Math.abs(o.x)>R)o.s*=1.8;
 }
 FB=[];FORM.forEach(f=>{for(let i=Math.floor(f.a/FZ);i<=Math.floor(f.b/FZ);i++)(FB[i+2]=FB[i+2]||[]).push(f)});
 for(const p of PLATT){p.y0=bergY(p.x,p.d)+p.h;p.y1=bergY(p.x,p.d+p.len)+p.h2}
 HB.nach.forEach(f=>f());
 if(typeof muenzenBau==='function')muenzenBau(o=>OBJ.push(o));
 OB=[];OBJ.forEach((o,i)=>{o.i=i;const a=Math.max(-2,Math.floor(o.d/FZ)),b=Math.floor((o.d+(o.len||0))/FZ);for(let k=a;k<=b;k++)(OB[k+2]=OB[k+2]||[]).push(o)});
}
const inDerNaehe=(d,f)=>{if(OFFEN.an&&!OFFEN.re){for(const o of OFFEN.nah)f(o);return}const k=Math.floor(d/FZ)+2;for(let i=k-1;i<=k+1;i++)if(OB[i])for(const o of OB[i])f(o)};

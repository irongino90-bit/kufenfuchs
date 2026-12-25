// Kantenfuchs 6: der Fuchsberg. Ein zusammenhängender Berg als echtes Gelände, alles in Metern.
// x = quer (minus = links), d = Strecke talwärts, bergY(x,d) = Höhe des Schnees. Spiel und Bild benutzen dieselbe Funktion.
const BERG={len:3300,rand:126,zonen:[
 {id:'gipfel',name:'Gipfel',a:0,b:850,sub:'Pulver, Wechten und Felsen'},
 {id:'wald',name:'Fuchswald',a:850,b:1700,sub:'Bäume, Stämme und Wellen'},
 {id:'park',name:'Fuchs Park',a:1700,b:2550,sub:'Kicker, Rails und Halfpipe'},
 {id:'dorf',name:'Dorfabfahrt',a:2550,b:3300,sub:'Abendlicht, Hütten und das letzte grosse Ding'}]};
const klem=(v,a,b)=>v<a?a:v>b?b:v,glatt=t=>{t=klem(t,0,1);return t*t*(3-2*t)};
const ih=(i,j)=>{let h=Math.imul(i,374761393)+Math.imul(j,668265263)|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
function vnoise(x,y){const i=Math.floor(x),j=Math.floor(y),u=glatt(x-i),v=glatt(y-j);return (ih(i,j)*(1-u)+ih(i+1,j)*u)*(1-v)+(ih(i,j+1)*(1-u)+ih(i+1,j+1)*u)*v}
function zufall(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
// Gefälle des Bergs (Höhenmeter pro Meter), zwischen den Stützstellen glatt
const GEF=[[-80,.06],[-10,.1],[45,.36],[800,.34],[930,.28],[1650,.26],[1760,.22],[2480,.22],[2620,.27],[3120,.25],[3270,.13],[3420,.05],[4800,.03]];
const BT=(()=>{const n=4900,a=new Float32Array(n+1);let y=0,k=0;for(let i=0;i<=n;i++){const d=i-100;while(k<GEF.length-2&&d>GEF[k+1][0])k++;const A=GEF[k],B=GEF[k+1];a[i]=y;y-=A[1]+(B[1]-A[1])*glatt((d-A[0])/(B[0]-A[0]))}return a})();
const grundY=d=>{const q=klem(d+100,0,4899),i=Math.floor(q),f=q-i;return BT[i]*(1-f)+BT[i+1]*f};
// Mitte und halbe Breite der präparierten Piste; oben am Gipfel gibt es keine
const parkMix=d=>glatt((d-1640)/90)*(1-glatt((d-2500)/110));
const pisteX=d=>(40*Math.sin(d/170)+16*Math.sin(d/71+1))*(1-parkMix(d))*(1-glatt((d-3130)/120));
const pisteW=d=>20+15*parkMix(d);
function praep(x,d){const g=glatt((d-820)/60);if(g<=0)return 0;return g*(1-glatt((Math.abs(x-pisteX(d))-pisteW(d))/5))}
const PIPE={x:64,a:1850,b:2230,R:10,flach:4,tief:5.6};
// Kicker: dep = Länge der Auffahrt, top = Höhe der Kante, vh = Absprung ohne und mit Klatschen (m/s)
const KICK={s:{dep:8,top:2.3,vh:[3.4,4.8]},m:{dep:12,top:3.8,vh:[3.6,6.7]},xl:{dep:19,top:6.2,vh:[6.2,10]}};
const KV=t=>t*(.5+.5*t); // Form der Auffahrt: unten flach, zur Kante hin steiler
let FORM=[],FB=[],OBJ=[],OB=[],KICKS=[],VNOM=16;
const FZ=50;
function formY(x,d){const L=FB[Math.floor(d/FZ)+2];if(!L)return 0;let y=0;
 for(const f of L){if(d<f.a||d>f.b)continue;const q=Math.abs(x-f.x);if(q>f.hw+f.rd)continue;const w=q<f.hw?1:1-glatt((q-f.hw)/f.rd);
  if(f.t==='welle'){const u=(d-f.c)/f.w;y+=w*f.h*Math.exp(-u*u)}
  else if(f.t==='wechte'){const u=d-f.c-2.5*Math.sin(x*.11+f.c);y+=w*f.h*glatt((u+72)/68)/(1+Math.exp(klem(u/f.s,-30,30)))}
  else if(f.t==='landung'){const u=d-f.a;y+=w*f.h*glatt((u-3)/(f.k*.8-3))*(1-glatt((u-f.k)/(f.k*.95)))}
  else if(f.t==='rinne'){const e=glatt((d-f.a)/60)*glatt((f.b-d)/60);y-=(1-glatt(q/(f.hw+f.rd)))*f.h*e}}
 return y}
function pipeY(x,d){const u=Math.abs(x-PIPE.x);if(d<PIPE.a||d>PIPE.b||u>=PIPE.R)return 0;const e=glatt((d-PIPE.a)/30)*glatt((PIPE.b-d)/30),t=klem((u-PIPE.flach)/(PIPE.R-PIPE.flach),0,1);return -PIPE.tief*e*(1-Math.pow(t,2.1))}
// Schnee ohne Kicker und ohne Pipe-Schnitt (ohne = fürs Bild, dort haben beide ein eigenes, feineres Netz)
function bergY(x,d,ohne){
 const g=praep(x,d),ax=Math.abs(x),r=1-g;let y=grundY(d);
 const pk=parkMix(d)*(1-glatt((ax-95)/25)),fr=r*(1-pk*.93);
 if(fr>.01)y+=fr*((vnoise(x/34+7,d/52)-.5)*7*glatt((d-25)/60)+(vnoise(x/11+3,d/17+9)-.5)*.85+(vnoise(x/4.3,d/5.1)-.5)*.16);
 if(ax>104){const o=ax-104;const w=Math.max(0,o-55),hoch=o<55?o*o*.0085:25.7+190*(1-Math.exp(-w/230))+w*.12,tief=Math.min(o,22)**2*.0085-Math.max(0,o-26)*.62,m=glatt((d-300)/650);y+=tief+(hoch-tief)*m;if(o>8){const e=Math.min(1,(o-8)/150);y+=e*((1-Math.abs(vnoise(x/150+3,d/210+8)*2-1))*75-30+(vnoise(x/46,d/70+40)-.5)*34)}} // Flanken: hier geht es nicht mehr weiter
 y+=formY(x,d);if(!ohne)y+=pipeY(x,d);return y}
// Höhe des Kickers an einer Stelle; gibt auch den Kicker selbst zurück
function kickAn(x,d){for(const o of KICKS){const u=d-o.d,K=KICK[o.kind];if(u<0||u>K.dep)continue;if(Math.abs(x-o.x)<o.hw)return{o:o,h:K.top*KV(u/K.dep)}}return null}
function flugT(kind,mit){const K=KICK[kind],v=K.vh[mit?1:0];return (v+Math.sqrt(v*v+2*GRAV*K.top*1.25))/GRAV}
const GRAV=6.6; // etwas leichter als echt, damit das Brett auf dem Board Zeit zum Drehen hat

let BAU='';
function bergBauen(vnom,munch){
 const key=vnom+'|'+!!munch;if(key===BAU)return;BAU=key;
 VNOM=vnom;FORM=[];OBJ=[];KICKS=[];const r=zufall(77),F=o=>{FORM.push(Object.assign({rd:9},o))},O=o=>{OBJ.push(o);return o};
 const taler=(x,d,h,k)=>O({t:'taler',x:x,d:d,h:h||0,k:k});
 const nuss=(z,x,d,h)=>O({t:'nuss',z:z,x:x,d:d,h:h||0});
 const kick=(kind,x,d,hw,nat)=>{const K=KICK[kind],L=d+K.dep,k=VNOM*flugT(kind,0)*.82,o=O({t:'kick',kind:kind,x:x,d:d,hw:hw,nat:!!nat});KICKS.push(o);
  F({t:'landung',x:x,a:L,b:L+k*2,k:k,hw:hw+3,h:kind==='xl'?4.4:kind==='m'?2.4:1.2});
  const T=flugT(kind,1);
  frei.push([x,d-45,L+VNOM*1.65*T+35,hw+5]);return o};
 const rail=(x,d,len,o)=>{frei.push([x,d-30,d+len+22,6]);return O(Object.assign({t:'rail',x:x,d:d,len:len,rh:.95,hw:.55},o||{}))};
 const frei=[]; // Schneisen ohne Bäume und Felsen: [Mitte, von, bis, halbe Breite]
 const welle=(x,c,h,w,hw)=>F({t:'welle',x:x,c:c,h:h,w:w,a:c-w*3.2,b:c+w*3.2,hw:hw,rd:10});
 const wechte=(x,c,h,hw,s)=>{F({t:'wechte',x:x,c:c,h:h,s:s||1,a:c-80,b:c+34,hw:hw,rd:14});frei.push([x,c-4,c+VNOM*3,hw+4])};
 // ---- Gipfel: links Wechten, in der Mitte die Rinne mit natürlichen Kickern, rechts die Felsen ----
 frei.push([0,-60,70,40]);
 wechte(-70,165,4.2,26);wechte(-62,335,6,30);wechte(-78,520,5,24);wechte(-60,700,7.5,30,1.2);
 for(const [c,x] of [[165,-70],[335,-62],[520,-78],[700,-60]])for(let i=0;i<3;i++)taler(x+(i-1)*8,c+VNOM*.6,3.4-Math.abs(i-1)*.5);
 F({t:'rinne',x:4,a:90,b:800,hw:4,rd:34,h:8});
 kick('m',4,150,8.5,1);kick('xl',4,330,10.5,1);kick('m',-4,560,8.5,1);for(let i=0;i<3;i++)welle(4,690+i*30,2.4,8.5,16);
 wechte(66,215,6.5,26,.9);wechte(74,430,9.5,26,.9);wechte(62,655,7,28,.9);
 for(const [c,x] of [[215,66],[430,74],[655,62]]){for(let i=0;i<7;i++){const q=x-24+i*8+r()*3;if(Math.abs(q-x)>5.5)O({t:'fels',x:q,d:c-4+r()*3,s:.9+r()*.8})}taler(x,c+VNOM*.7,3.5)}
 nuss('gipfel',-60,700+VNOM*1.1,3.2);nuss('gipfel',74,430+VNOM*.9,6);
 // ---- Fuchswald: in der Mitte die Piste mit Wellen, links Stämme zum Grinden, rechts Pulverkicker zwischen den Bäumen ----
 for(let i=0;i<4;i++)welle(pisteX(960+i*30),960+i*30,2.5,8.8,16);
 for(let i=0;i<4;i++)welle(pisteX(1330+i*30),1330+i*30,2.6,8.8,16);
 {const s=x=>pisteX(x);kick('m',s(1150),1140,8.5);kick('s',s(1520)-9,1510,6);kick('s',s(1520)+9,1510,6)}
 const pfad=[[-1,34,.031,2],[-1,62,.024,4],[1,36,.027,1],[1,64,.022,5]]; // vier Schneisen durch den Wald
 const pfadX=(p,d)=>pisteX(d)*.55+p[0]*p[1]+8*Math.sin(d*p[2]+p[3]);
 [[0,930,24],[1,1040,20],[0,1230,30],[1,1300,26],[0,1430,26],[1,1590,30]].forEach(q=>{const p=pfad[q[0]],x=pfadX(p,q[1]+q[2]/2);rail(x,q[1],q[2],{holz:1});taler(x,q[1]+q[2]*.5,1);taler(x,q[1]+q[2]*.8,1)});
 [[2,960],[3,1110],[2,1270],[3,1440]].forEach(q=>{const x=pfadX(pfad[q[0]],q[1]+20);kick(q[1]===1270?'m':'s',x,q[1],q[1]===1270?7:5.5,1)});
 [[2,1060],[3,1000],[0,1130],[1,1180],[2,1590],[3,1560]].forEach(q=>O({t:'stamm',x:pfadX(pfad[q[0]],q[1]),d:q[1],hw:5}));
 for(const p of pfad)for(let d=900;d<1680;d+=46)taler(pfadX(p,d),d,0);
 nuss('wald',pfadX(pfad[1],1300+13),1313,1);nuss('wald',pfadX(pfad[3],1390),1390,0);
 // ---- Fuchs Park: links die Jib-Linie, in der Mitte die Kicker, rechts die Halfpipe ----
 kick('m',4,1800,9);kick('m',4,1935,9);kick('xl',4,2075,11);kick('m',4,2250,9);kick('xl',4,2375,11);
 [[-24,1790,20,1],[-32,1790,18,0],[-28,1870,26,2],[-24,1955,18,0],[-33,1950,24,1],[-28,2040,30,2],[-24,2140,22,0],[-33,2135,22,1],[-28,2235,30,2],[-26,2335,24,1],[-34,2340,20,0],[-28,2430,32,2]].forEach((q,i)=>{rail(q[0],q[1],q[2],{box:q[3]===1,rh:q[3]===1?1.1:.85,col:i%4});taler(q[0],q[1]+q[2]*.7,1)});
 for(let i=0;i<4;i++){welle(-29,1700+i*4+i*22,1.9,8,9)}
 frei.push([PIPE.x,PIPE.a-60,PIPE.b+40,16]);frei.push([0,1690,2520,40]);
 for(let i=0;i<8;i++)taler(PIPE.x+(i%2?1:-1)*PIPE.R*.96,PIPE.a+50+i*38,3.2);
 kick('m',PIPE.x,2300,8);for(let i=0;i<4;i++)welle(PIPE.x,2430+i*28,2.2,8.3,12);
 nuss('park',PIPE.x+4.5,PIPE.a+240,.2);nuss('park',-28,2430+30,1);
 // ---- Dorfabfahrt: Piste im Abendlicht, Hütten, Side-Hits, Geländer im Dorf und zum Schluss der grosse Zielsprung ----
 const px=pisteX;kick('s',px(2640)-15,2632,5.5);kick('s',px(2640)+15,2632,5.5);
 rail(px(2715),2700,30,{col:1});for(let i=0;i<3;i++)welle(px(2790+i*29),2790+i*29,2.5,8.6,15);
 rail(px(2905)-9,2890,26,{box:1,rh:1.1,col:2});rail(px(2905)+9,2885,34,{col:0});
 kick('m',px(2965),2960,8.5);kick('xl',0,3110,12);
 nuss('dorf',px(2715),2727,1);
 for(let i=0;i<8;i++)taler(px(2660+i*28)+6*Math.sin(i),2660+i*28,0);
 const huetten=[];for(let i=0;i<17;i++){const sd=i%2?1:-1,d=2690+i*36+r()*12,x=pisteX(d)*.6+sd*(46+r()*34);if(Math.abs(x)<100){huetten.push(O({t:'huette',x:x,d:d,s:.9+r()*.5,w:sd,k:i,r:7}));frei.push([x,d-15,d+13,13])}}
 O({t:'huette',x:-88,d:3180,s:1.1,w:-1,k:99,r:8,turm:1});frei.push([-88,3160,3200,16]);
 for(let i=0;i<22;i++){const d=2660+i*29,sd=i%2?1:-1;O({t:'lampe',x:pisteX(d)+sd*(pisteW(d)+4),d:d})}
 // ---- Wald und Felsen verteilen ----
 const ok=(x,d,m)=>{for(const f of frei)if(d>f[1]&&d<f[2]&&Math.abs(x-f[0])<f[3]+(m||0))return false;return true};
 const dichte=(x,d)=>{const ax=Math.abs(x);if(ax>126)return d<350?.12:.5;if(d<480)return 0;const n=vnoise(x/38+20,d/44+5);
  if(d<850)return n>.62?.16:.02;if(d<1700)return .3+.35*n;if(d<2550)return ax>84&&ax<126?.4:0;return n>.45?.26:.05};
 for(let d=-50;d<3700;d+=8)for(let x=-250;x<250;x+=8){const X=x+r()*8,D=d+r()*8,q=r();if(q>dichte(X,D))continue;
  if(Math.abs(X-pisteX(D))<pisteW(D)+3&&D>800)continue;if(!ok(X,D,.6))continue;
  if(D>830&&D<1720&&pfad.some(p=>Math.abs(X-pfadX(p,D))<5.2))continue;
  const fels=D<850&&Math.abs(X)<126&&r()<.5;O(fels?{t:'fels',x:X,d:D,s:.7+r()*.9}:{t:'baum',x:X,d:D,s:.85+r()*.8,k:Math.floor(r()*3)})}
 FB=[];FORM.forEach(f=>{for(let i=Math.floor(f.a/FZ);i<=Math.floor(f.b/FZ);i++)(FB[i+2]=FB[i+2]||[]).push(f)});
 for(const o of KICKS)bogen(o);
 if(munch){let i=0;for(const o of OBJ)if(o.t==='taler')o.t='snack',o.k=i++%5===3?'pizza':'bear';
  for(let d=80;d<3230;d+=17){const x=pisteX(d)+14*Math.sin(d/43);if(ok(x,d,-5))O({t:'snack',k:i++%6===4?'pizza':'bear',x:x,d:d,h:0})}}
 OB=[];OBJ.forEach((o,i)=>{o.i=i;const a=Math.max(-2,Math.floor(o.d/FZ)),b=Math.floor((o.d+(o.len||0))/FZ);for(let k=a;k<=b;k++)(OB[k+2]=OB[k+2]||[]).push(o)});
}
// Taler und goldene Nüsse genau auf die Flugbahn mit Klatschen legen
const NUSSKICK={330:'gipfel',1140:'wald',2075:'park',2960:'dorf',3110:'dorf'};
function bogen(o){const K=KICK[o.kind],L=o.d+K.dep,gef=(grundY(L-5)-grundY(L+5))/10,v=VNOM*klem(.72+gef*1.05,.62,1.3)*1.07;
 let y=bergY(o.x,L)+K.top,vy=K.vh[1]-gef*v,d=L;const P=[];while(P.length<200){vy-=GRAV*.05;y+=vy*.05;d+=v*.05;const h=y-bergY(o.x,d);if(h<0)break;P.push([d,h])}
 const nz=NUSSKICK[o.d];for(const f of o.kind==='s'?[.5]:[.25,.5,.75]){const q=P[Math.floor(P.length*f)];if(q)OBJ.push({t:nz&&f===.5?'nuss':'taler',z:nz,x:o.x,d:q[0],h:q[1]})}}
const inDerNaehe=(d,f)=>{const k=Math.floor(d/FZ)+2;for(let i=k-1;i<=k+1;i++)if(OB[i])for(const o of OB[i])f(o)};

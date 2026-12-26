// Kantenfuchs 9: die zweite Welt. Hangstadt: eine Stadt am Hang, von der Höhenstrasse durch Altstadt, Betonpark und Hafen bis zum Überlauf. Alles erfunden.
// Gleiche Einheiten wie berg.js: Meter, x quer, d talwärts. SK = true, solange die Skate-Welt geladen ist.
let SK=false;
const WELTEN={
 schnee:{len:BERG.len,rand:BERG.rand,oben:BERG.oben,zonen:BERG.zonen,gef:GEF,pipes:PIPES},
 stadt:{len:3600,rand:64,oben:640,zonen:[
  {id:'hoehe',name:'Höhenstrasse',a:0,b:700,sub:'Breite Strasse, Holzrampen und Leitplanken'},
  {id:'alt',name:'Altstadt',a:700,b:1400,sub:'Treppen, Handläufe, Mauern und ein Dachgap'},
  {id:'beton',name:'Betonpark',a:1400,b:2250,sub:'Halfpipe, Kickerlinien, Jib-Garten, Pumptrack'},
  {id:'hafen',name:'Hafen',a:2250,b:2900,sub:'Container, Laderampen und lange Rails unter Flutlicht'},
  {id:'kanal',name:'Überlauf',a:2900,b:3600,sub:'Der alte Wasserkanal. Hier fährst du das Schwebebrett'}],
  gef:[[-80,.04],[0,.1],[50,.2],[680,.2],[740,.178],[1380,.178],[1450,.182],[2240,.182],[2300,.165],[2880,.165],[2950,.19],[3500,.19],[3580,.06],[3800,.02],[9300,.02]],
  pipes:[{x:-43,a:1500,b:1800,R:11,flach:4.4,tief:4.6}]}};
// Untergrund: Anteile von Gras, Asphalt, Pflaster und Beton
const strW=d=>d<690?17+3*Math.sin(d/90):15;
function bodenAn(x,d){if(OFFEN.an){if(OFFEN.an&&!OFFEN.re){const X_=OFFEN.ax+x*OFFEN.c+d*OFFEN.s,D_=OFFEN.ad-x*OFFEN.s+d*OFFEN.c;x=X_;d=D_}if(OFFEN.W.boden)return OFFEN.W.boden(x,d)}if(WA())return wakeBoden(x,d);if(typeof SKW!=='undefined'&&SKW[WE])return SKW[WE](x,d);const ax=Math.abs(x),z=(a,b)=>glatt((d-a)/12)*(1-glatt((d-b)/12));
 const alt=z(700,1400),beton=z(1400,2250),hafen=z(2250,2900),kanal=glatt((d-2900)/12),st=1-glatt((ax-strW(d))/1.2),rand=1-glatt((ax-46)/2);
 const pf=alt*rand*(1-st*.999)+(1-alt-beton-hafen-kanal>.01?(1-glatt((ax-strW(d)-3.2)/.8))*(1-st)*(1-alt-beton-hafen-kanal):0),as=st*(1-beton)*(1-kanal)+hafen*(1-glatt((ax-56)/3))*(1-st)*.999,be=beton*(1-glatt((ax-57)/3))+kanal*(1-glatt((ax-46)/3));
 const g=Math.max(0,1-pf-as-be);return[g,Math.min(1,as),Math.min(1,pf),Math.min(1,be)]}
const kanalTief=(x,d)=>typeof SKW!=='undefined'&&SKW[WE]?0:glatt((d-2935)/30)*(1-glatt((d-3560)/20))*(1-glatt((Math.abs(x)-23)/8));
const wasserY=(x,d)=>{if(OFFEN.an){if(OFFEN.an&&!OFFEN.re){const X_=OFFEN.ax+x*OFFEN.c+d*OFFEN.s,D_=OFFEN.ad-x*OFFEN.s+d*OFFEN.c;x=X_;d=D_}return OFFEN.W.wasser?OFFEN.W.wasser(x,d):-1e9}return wasserY0(x,d)};const wasserY0=(x,d)=>WA()?(Math.abs(x)<uferX(d)?wakeY(x,d)+.05:-1e9):SK&&WE==='stadt'&&d>2948&&d<3565&&Math.abs(x)<27?grundY(d)-1.55:-1e9;
function stadtY(x,d,ohne){const ax=Math.abs(x),b=bodenAn(x,d);let y=grundY(d);
 y+=b[0]*(vnoise(x/17+4,d/23)-.5)*1.5*glatt((ax-20)/8)-b[1]*Math.min(ax,18)*.006;y-=2.1*kanalTief(x,d);
 if(ax>BERG.rand-6){const o=ax-BERG.rand+6;y+=o*.045+Math.max(0,o-70)*.32*(.6+.8*vnoise(x/90,d/160))}
 y+=formY(x,d);if(!ohne)y+=pipeY(x,d);return y}
const stadtPraep=(x,d)=>{const b=bodenAn(x,d);return 1-b[0]};
let weltWahl=function(w){const W=WELTEN[w];SK=w==='stadt'||w==='wake'||w==='aare';BERG.len=W.len;BERG.rand=W.rand;BERG.oben=W.oben;BERG.zonen=W.zonen;PIPES=W.pipes;PIPE=PIPES[0];BT=btBau(W.gef);BAU='';};

// Hindernisse der Stadt; H = Bauhelfer aus berg.js
function stadtBau(H){const {kick,rail,welle,tisch,platt,jib,O,F,frei,r}=H,V=VNOM;
 const treppe=(x,c,h,l,hw,ge)=>{F({t:'treppe',x:x,c:c,h:h,l:l,a:c-60,b:c+l+1,hw:hw+2,rd:6});O({t:'treppe',x:x,d:c,len:l,h:h,hw:hw,r:0});frei.push([x,c-35,c+l+V*2.4,hw+4]);for(const q of ge)rail(x+q[0],c-9,l+18,{rh:q[1]||.95,col:q[2]||0,dorf:1})};
 const bank=(x,d,len,hw)=>platt('mauer',x,d,len,hw||1.1,.75,.7,{rampe:1});
 frei.push([0,-60,90,24]);
 // ---- Höhenstrasse ----
 kick('m',0,185,7,0);kick('s',-13,300,5,0);kick('m',4,390,7,0);kick('xl',0,545,8,0);
 rail(18.8,230,44,{planke:1,rh:.7});rail(-19.5,420,50,{planke:1,rh:.7});rail(12,300,24,{col:2});rail(-12,480,26,{holz:1,rh:.75});
 for(let i=0;i<4;i++)welle(9,455+i*22,1.1,6.4,7);
 // ---- Altstadt: drei Treppen, dazwischen Mauern, Bänke und ein Dachgap ----
 treppe(0,800,3,9,8,[[-5,.95,2],[0,.9,0],[5,.95,2]]);bank(-20,770,30);bank(20,790,34);jib(-32,820,30,{col:1,pf:[[0,1.1],[.35,1.1],[.6,.7],[1,.7]]});rail(32,810,34,{col:3});
 kick('m',21,905,5.5,0,-1);platt('dach',21,905+12+V*.55,22,4,3.9,3.1);tisch('m',-4,925,7);bank(-23,900,36);
 treppe(0,1060,4,12,9,[[-6.5,.95,2],[0,1,1],[6.5,.95,2]]);bank(24,1040,34);rail(-26,1030,30,{col:0,rb:1,rh:.7});jib(34,1090,30,{box:1,rh:1.1,col:1});
 kick('m',-22,1130,5.5,0,-1);platt('dach',-22,1130+12+V*.55,22,4,3.9,3);tisch('m',3,1165,7);
 treppe(0,1295,4.8,14,10,[[-7,.95,2],[0,1,3],[7,.95,2]]);bank(-27,1280,36);bank(27,1260,36);
 // ---- Betonpark: links die Halfpipe, Mitte Kickerlinie, rechts XL, dazwischen Jibs ----
 {const sp=58+V*5.4;for(let d=1480;d+12+V*3.2<2190;d+=sp)tisch('m',2,d,7)}
 {const sp=80+V*7.4;for(let d=1520;d+19+V*4.4<2200;d+=sp)tisch('xl',36,d,8)}
 {const reihe=46+V*2.2,X=[-13,-24],F2=[(x,d,c)=>rail(x,d,24,{box:1,rh:.8,col:c}),(x,d,c)=>rail(x,d,26,{col:c}),(x,d)=>bank(x,d+3,24),(x,d,c)=>jib(x,d,26,{col:c,pf:[[0,1.2],[.3,1.2],[.55,.7],[1,.7]]}),(x,d,c)=>rail(x,d,24,{col:c,rb:1.2,rh:.6})];let n=0;for(let d=1490;d<2150-V*2;d+=reihe,n++)X.forEach((x,i)=>F2[(n*2+i*3)%5](x,d+i*8,(n+i)%4))}
 tisch('m',-43,1850,7);for(let i=0;i<8;i++)welle(-43,1985+i*21,1.35,6.2,8);rail(19,1500,26,{col:3});rail(19,1700,30,{col:0,pf:[[0,.8],[.3,.8],[.45,1.4],[.6,1.4],[.75,.9],[1,.9]]});rail(19,1920,28,{box:1,rh:.9,col:2});
 // ---- Hafen: Container als Strassen in der Luft, Laderampen, lange Rails ----
 kick('m',-4,2310,6,0,-1);platt('container',-4,2310+12+V*.62,38,1.6,3,3,{n:3});
 platt('container',-26,2300,26,1.6,2.7,2.7,{n:2,rampe:1});rail(-26,2345,34,{col:1});platt('container',24,2380,38,1.6,2.7,2.7,{n:3,rampe:1});rail(24,2300,46,{col:3});
 tisch('m',4,2440,7);tisch('xl',-24,2470,8);bank(40,2470,40);rail(-42,2420,60,{col:2,pf:[[0,.8],[.2,.8],[.35,1.5],[.6,1.5],[.8,.8],[1,.8]]});
 kick('m',20,2570,5.5,0,-1);platt('container',20,2570+12+V*.62,26,1.6,3,2.4,{n:2});tisch('m',-2,2620,7);platt('container',-20,2640,26,1.6,2.7,2.7,{n:2,rampe:1});rail(4,2740,40,{box:1,rh:1,col:0});rail(-14,2720,44,{col:3});tisch('xl',26,2700,8);jib(-38,2700,34,{col:1});
 // ---- Überlauf: Wasser im Trog, Rampen und Balken stehen im Strom ----
 for(const q of [['m',0,3010,7],['m',-12,3130,6.5],['xl',6,3215,8],['m',12,3360,6.5],['m',-6,3440,7]])kick(q[0],q[1],q[2],q[3],0,-1);
 rail(-14,3035,36,{col:3,rh:1.2});rail(14,3090,40,{col:1,rh:1.2,rb:1});rail(-3,3300,40,{col:0,rh:1.2,box:1});rail(-16,3340,44,{col:2,rh:1.2});rail(36,2980,60,{col:2});rail(-36,3080,60,{col:0});bank(37,3180,44);bank(-37,3260,44);rail(36,3330,60,{col:3,rb:1,rh:.7});
 // ---- Häuser, Bäume, Autos, Laternen ----
 const ok=(x,d,m)=>{for(const f of frei)if(d>f[1]&&d<f[2]&&Math.abs(x-f[0])<f[3]+(m||0))return false;return true};
 for(const sd of [-1,1]){let d=-40;while(d<2890){const w=11+r()*7,z=d<690?0:d<1400?1:d<2250?2:3,X=z===0?54+r()*10:z===1?56:z===2?74:72;if(z===0&&r()<.35||z===2&&r()<.25){d+=w+6;continue}
   O({t:'haus',x:sd*(X+w*.1),d:d+w/2,b:w,h:z===3?7+r()*5:z===0?7+r()*4:9+r()*11,k:Math.floor(r()*1e4),w:sd,z:z});d+=w+(z===1?.6:z===0?14:5)+r()*(z===1?1:7)}
  for(let d2=-20;d2<2900;d2+=22+r()*16){const X=100+r()*40;O({t:'haus',x:sd*X,d:d2,b:13+r()*9,h:11+r()*22,k:Math.floor(r()*1e4),w:sd,z:4})}}
 for(let d=60;d<690;d+=17)for(const sd of [-1,1]){const x=sd*(27+r()*20);if(ok(x,d,2))O({t:'baum',x:x,d:d+r()*8,s:.8+r()*.6,k:Math.floor(r()*3)})}
 for(let d=720;d<1390;d+=34)for(const sd of [-1,1])O({t:'baum',x:sd*46.5,d:d+(sd>0?14:0),s:.7+r()*.25,k:Math.floor(r()*3)});
 for(let d=1420;d<2240;d+=15)for(const sd of [-1,1]){O({t:'baum',x:sd*(61.5+r()*3),d:d+r()*9,s:.8+r()*.5,k:Math.floor(r()*3)})}
 for(let d=2920;d<3700;d+=11)for(const sd of [-1,1]){O({t:'baum',x:sd*(52+r()*30),d:d+r()*9,s:.9+r()*.8,k:Math.floor(r()*3)});if(r()<.6)O({t:'baum',x:sd*(80+r()*60),d:d+r()*9,s:1+r()*.9,k:Math.floor(r()*3)})}
 for(let d=40;d<690;d+=36)O({t:'lampe',x:(d/36|0)%2?22.5:-22.5,d:d+10});for(let d=715;d<1395;d+=30)for(const sd of [-1,1])O({t:'lampe',x:sd*43,d:d});for(let d=1430;d<2240;d+=58)O({t:'mast',x:-59,d:d,w:-1}),O({t:'mast',x:59,d:d+29,w:1});for(let d=2270;d<2890;d+=48)O({t:'mast',x:-57,d:d,w:-1}),O({t:'mast',x:57,d:d+24,w:1});for(let d=2925;d<3580;d+=32)for(const sd of [-1,1])O({t:'lampe',x:sd*44,d:d});
 for(let i=0;i<13;i++)O({t:'auto',x:(i%2?1:-1)*(strW(70+i*48)+4.9),d:70+i*48+r()*9,r:3,nk:1});for(let i=0;i<10;i++)O({t:'auto',x:(i%2?1:-1)*50,d:740+i*66,r:3,nk:1});
 for(const q of [[-66,2330],[66,2520],[-66,2760]])O({t:'kran',x:q[0],d:q[1],w:Math.sign(q[0])});for(let i=0;i<22;i++){const sd=i%2?1:-1;O({t:'cont',x:sd*(60+r()*4),d:2275+i*28,k:i,n:1+Math.floor(r()*3)})}
 for(let i=0;i<9;i++)O({t:'plakat',x:(i%2?-1:1)*(i<3?31:i<6?49:52),d:[120,360,610,1010,1240,1460,1990,2400,2850][i],w:i%2?-1:1,k:i});
 for(let i=0;i<9;i++)O({t:'stand',x:(i%2?1:-1)*40,d:745+i*70,k:i,w:i%2?1:-1});for(const d of [3170,3400])O({t:'steg',x:0,d:d});
}

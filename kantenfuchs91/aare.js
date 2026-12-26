// Kantenfuchs 9.1: Winchsurfen auf der Aare in Aarau (Wunsch Nero 25.12.2026, Neros Homespot). Eine Seilwinde zieht den Surfer gegen die Strömung, bei der Winde lässt er das Seil los.
// Seit 25.12.2026 nach echten Kartendaten: Ufer, Inseln, Brücken und Gelände sind entlang der Flussachse abgewickelt (Kartendaten © OpenStreetMap-Mitwirkende, ODbL; Höhen © swisstopo).
// Die Achse beginnt im Oberwasserkanal 50 m oberhalb der Brücke am Homespot und folgt dem Kanal, dem Unterwasser am Inseli vorbei, der Aare unter der Kettenbrücke (Pont Neuf) durch und dem rechten Arm unter dem Zurlindensteg.
// Zwei Spots nach Neros Angaben, je eine Winde:
//  Homespot (Lage von aaresurfaarau.ch, 47°23'16.5"N 8°01'05.0"E): Winde auf der flachen Fussgängerbrücke mit Mittelpfeiler, 1 km Seil den Kanal hinunter bis zur nächsten Brücke (bei den Surfern «Kraftwerk»).
//  Kraftwerk: von der Brücke beim Kraftwerk hinauf bis zu dieser Brücke, im breiten Teil des Kanals, 570 m.
//  Pont Neuf: Winde auf der Spitze des Inseli (Vogelinseli mit der Voliere), 300 m bis zur Brücke, 700 m bis zur Spitze der Zurlindeninsel, weiter 300 m in den rechten Arm, zusammen 1 km. Der rechte Arm liegt in gerader Linie mit dem Seil.
// Masse der Pont Neuf: 119 m lang, 17.6 m breit, Bögen 29, 44 und 29 m, dazu zwei kleine über den Uferwegen, elliptische Ausschnitte in den Pfeilern. Sie steht 10 Grad schräg zum Fluss.
// e = Meter flussabwärts ab Beginn der Achse, d = AL - e = Fahrstrecke flussaufwärts. Quer: xe > 0 = rechtes Ufer (Süden, Altstadt). Im Spiel ist x = -xe, weil man flussaufwärts schaut.
const WAW={};   // weitere Wasserwelten, gefüllt in parks.js
const WA=()=>WE==='wake'||WE==='aare'||!!WAW[WE],AL=2950,STEGH=5.2,HSTEG=2900,AGEF=-.0005;   // Wasser fast eben: es steigt nur 1 m auf 2 km
const STEG=1849,KWBR=1269,KW=1198,PONT=724,ZURL=186,PSCHIEF=.176,KSCHIEF=-.25;   // Lage der Bauwerke als d
WELTEN.aare={len:AL,rand:50,oben:365,zonen:[
  {id:'neuf',name:'Pont Neuf',a:0,b:1100,sub:'Ein Kilometer Seil: aus dem rechten Arm, an der Zurlindeninsel vorbei, unter der Brücke durch bis zum Inseli'},
  {id:'kw',name:'Kraftwerk',a:1100,b:1853,sub:'Im breiten Kanal: von der Brücke beim Kraftwerk hinauf bis zum nächsten Steg'},
  {id:'home',name:'Homespot',a:1853,b:AL,sub:'Ein Kilometer Seil im schmalen Kanal, hinauf bis zur Winde auf der Brücke mit dem Mittelpfeiler'}],
 gef:[[-80,AGEF],[0,AGEF],[KW-8,AGEF],[KW-6,-.47],[KW+6,-.47],[KW+8,AGEF],[AL,AGEF],[9300,AGEF]],pipes:[{x:0,a:-900,b:-880,R:1,flach:.5,tief:1}]};
// ---- Vermessung: alle 25 m, die Listen beginnen bei e = 950 und werden unten nach oben verlängert (Kanal am Homespot: 38 m breit, rechts ein schmaler Damm und der Seitenkanal). Abstand von der Achse in Metern: 1 = Ufer, 2 = Ende des Landstreifens dahinter, 3 = Ende des Wassers dahinter (alte Aare rechts, Kanalarm hinter der Zurlindeninsel links) ----
const AK={
 L1:[20,20,21,21,21,21,22,22,22,25,30,33,36,42,43,43,43,43,43,44,45,40,40,42,43,44,44,42,38,31,27,34,37,40,42,44,47,48,45,44,46,52,57,60,60,58,54,51,50,48,47,48,49,47,45,44,45,46,46,47,49,52,57,64,72,87,115,60,39,45,48,50,51,45,45,43,41,38,39,39,38,36,34,34,34,35,40,51],
 L2:[79,93,104,114,124,135,145,154,162,170,176,183,184,186,191,194,196,193,196,196],
 L3:[170,174,178,185,192,199,204,213,220,228,233,238,243,251,255,260,265,268,265,266],
 R1:[19,19,18,19,19,19,19,20,19,19,30,45,42,42,42,43,43,43,43,43,43,42,42,42,43,45,48,53,61,60,60,59,59,58,58,49,44,43,41,39,100,120,99,78,65,58,55,53,51,49,47,46,47,46,44,44,44,47,48,50,51,54,59,65,70,73,72,66,58,53,52,53,54,52,47,44,43,44,42,41,40,39,37,36,36,39,43,48],
 R2:[95,95,95,92,93,94,95,94,93,93,97,100,98,101,104,108,113,118,123,126,129,128,127,123,123,125,127,131,134,136,136,136,135,127,115,105,98,94,84,74,100],
 R3:[151,153,153,152,150,148,151,152,153,155,156,155,154,160,168,175,182,188,193,194,194,191,188,186,183,181,180,182,186,187,187,188,187,181,168,159,153,148,144,138,132],
 // Höhe des Landes über dem Unterwasser, alle 75 m ab e = 50, bei 120, 200 und 300 m Abstand von der Achse
 HL:[[3,4,24],[3,13,33],[9,22,51],[13,41,74],[12,40,77],[12,38,80],[10,35,84],[9,31,84],[12,27,77],[7,27,75],[11,39,81],[13,37,66],[5,32,65],[3,20,40],[3,3,16],[3,3,24],[3,3,18],[3,3,10],[2,2,2],[2,2,2],[2,2,2],[2,2,2],[2,2,2],[2,2,2],[2,2,2],[2,2,2],[2,2,2],[2,2,2],[2,2,2],[2,2,2]],
 HR:[[2,2,2],[2,2,2],[2,2,2],[2,2,2],[2,2,2],[2,2,2],[2,2,2],[2,2,2],[2,4,4],[2,3,3],[3,2,2],[2,3,3],[2,3,2],[2,2,3],[2,2,2],[2,2,3],[2,2,9],[2,5,19],[2,13,19],[3,18,18],[3,18,19],[3,16,19],[3,16,19],[3,15,19],[2,12,19],[3,6,18],[2,2,18],[2,2,6],[2,2,2],[2,2,2]]};
{const v=(k,x)=>Array(k).fill(x);AK.L1=v(38,19).concat(AK.L1);AK.R1=v(38,19).concat(AK.R1);AK.R2=v(49,27).concat(AK.R2.slice(11));AK.R3=v(49,50).concat(AK.R3.slice(11));
 const n=AK.L1.length;AK.L2=AK.L1.slice(0,n-20).concat(AK.L2);AK.L3=AK.L1.slice(0,n-21).concat([153],AK.L3);AK.R2=AK.R2.concat(AK.R1.slice(AK.R2.length));AK.R3=AK.R3.concat(AK.R1.slice(AK.R3.length))}
const akI=(a,e,st)=>{const q=klem(e/st,0,a.length-1),i=Math.min(a.length-2,Math.floor(q)),f=q-i;return a[i]+(a[i+1]-a[i])*f};
// Ufer: xe > 0 rechts. Für das Spiel: aareUfer(d, x) mit x im Spiel
const uferE=(e,xe)=>akI(xe>0?AK.R1:AK.L1,e,25),aareUfer=(d,x)=>uferE(AL-d,-(x||0));
// Wasser hinter dem Landstreifen: [von, bis] oder null
const bandE=(e,xe)=>{const r=xe>0,a=akI(r?AK.R2:AK.L2,e,25),b=akI(r?AK.R3:AK.L3,e,25);return b-a>3?[a,b]:null},bandOben=(e,xe)=>xe>0&&e<1212;   // der Seitenkanal liegt auf der Höhe des Kanals, die alte Aare tiefer
let AFALL=0;const aareFall=()=>AFALL||(AFALL=grundY(KW+30)-grundY(KW-30)+60*AGEF);
// Höhe des Unterwassers, als ob es kein Kraftwerk gäbe: darauf bezieht sich das Land. Oberhalb des Kraftwerks liegt der Kanal fast 6 m höher zwischen Dämmen
const tiefY=d=>grundY(d)-aareFall()*glatt((d-KW+7)/14);
const landH=(e,xe,a)=>{const T=xe>0?AK.HR:AK.HL,q=klem((e-950)/75,0,T.length-1),i=Math.min(T.length-2,Math.floor(q)),f=q-i,h=k=>T[i][k]+(T[i+1][k]-T[i][k])*f,h1=h(0),h2=h(1),h3=h(2);
 if(a<120)return h1;if(a<200)return h1+(h2-h1)*glatt((a-120)/80);if(a<300)return h2+(h3-h2)*(a-200)/100;return h3+Math.min(xe>0?30:120,(a-300)*Math.max(.02,(h3-h2)/100*.55))};
const aareNassE=(xe,e)=>{const a=Math.abs(xe);if(a<uferE(e,xe))return true;const b=bandE(e,xe);return!!b&&a>b[0]&&a<b[1]},aareNass=(x,d)=>aareNassE(-x,AL-d);
function aareY(x,d){const e=AL-d,xe=-x,a=Math.abs(xe),u=uferE(e,xe),o=a-u;
 if(o<=0)return grundY(d)+formY(x,d)*(1-glatt((o+6)/6));
 const t0=tiefY(d),ob=grundY(d)-t0,b=bandE(e,xe);
 // Hinteres Wasser: Sohle etwas unter dem Spiegel
 const bl=b&&bandOben(e,xe)?ob:0;if(b&&a>b[0]&&a<b[1])return t0+bl-Math.min(1.4,Math.min(a-b[0],b[1]-a)*.35);
 let y=landH(e,xe,a)+(vnoise(x/13,d/17)-.5)*Math.min(1,o/8)*.9+(a>150?(vnoise(x/60,d/80)-.5)*Math.min(5,(a-150)*.05):0);
 // Ufer und Damm: Krone 1.2 m über dem Spiegel, dahinter fällt es auf das Land ab
 const kr=ob+1.2*Math.min(1,o/3),t=glatt((o-7)/(ob>2?22:10));y=y<kr?kr*(1-t)+y*t:Math.min(y,kr+o*.5);
 if(b){const q=a<b[0]?b[0]-a:a-b[1];if(q<14)y=Math.min(y,bl+.4+q*.45)}
 return t0+y}
const aareBoden=(x,d)=>{const xe=-x,o=Math.abs(xe)-uferE(AL-d,xe),g=glatt((o-4.5)/2.5);return[g,0,0,1-g]};
const randAn=(d,x)=>WE==='aare'?Math.min(50,aareUfer(d,x)-1.6):BERG.rand;
const WINDEN=[[-52,1030],[0,STEG],[0,HSTEG]];
const aareStart=a=>WE!=='aare'?a:a>=1010&&a<1283?1283:a>1800&&a<1857?1857:a>2840?2840:a,aareEnde=a=>a<1100?1018:a<1853?STEG-8:HSTEG-8;
const windeBei=d=>WINDEN.find(w=>w[1]>d+5)||null;
function aareBau(H){const {kick,rail,welle,jib,r}=H,V=VNOM,O=o=>H.O(Object.assign(o,{x:-o.x,d:AL-o.d},o.w?{w:-o.w}:{}));
 // ---- Pont Neuf: aus dem rechten Arm, unter dem Zurlindensteg durch, an der Spitze der Zurlindeninsel vorbei in den offenen Fluss, unter der Brücke durch bis zum Inseli ----
 kick('m',0,70,6.5,0,-1);rail(-12,104,44,{box:1,rh:.7,col:1});jib(12,128,30,{col:3});kick('xl',0,236,7.5,0,-1);rail(12,276,46,{col:2,rb:1.4,rh:.7});
 for(let i=0;i<8;i++)welle(Math.sin(i*1.6)*7,336+i*34,2+.7*Math.sin(i*1.3+1),14,12);rail(-28,356,48,{col:0,rh:.8});rail(26,396,44,{box:1,rh:.8,col:2});kick('m',-24,470,6,0,-1);kick('xl',22,482,7,0,-1);
 kick('m',0,618,6.5,0,-1);rail(-34,590,40,{col:3,rh:.7});kick('m',-8,792,6.5,0,-1);rail(-30,806,44,{box:1,rh:.7,col:0});kick('xl',6,888,7,0,-1);rail(18,926,40,{col:1,rh:.7});
 for(const x of [-51,-22,22,51])H.O({t:'pfeiler',x:x,d:PONT+PSCHIEF*x,r:2.2});
 for(const x of [-26,26])H.O({t:'pfeiler',x:x,d:ZURL,r:.9});H.O({t:'pfeiler',x:0,d:STEG,r:1.2});H.O({t:'pfeiler',x:0,d:HSTEG,r:1.2});
 // ---- Kraftwerk: der breite, gerade Kanal ----
 {const s=72+V*4;for(let d=1332,i=0;d<1790;d+=s,i++){kick(['m','m','xl'][i%3],0,d,i%3===2?7:6,0,-1);if(d<1740){rail(i%2?12:-12,d+16,42,[{box:1,rh:.7,col:0},{col:3,rh:.8},{box:1,rh:.7,col:2},{col:1,pf:[[0,.8],[.2,.8],[.35,1.6],[.6,1.6],[.8,.8],[1,.8]]}][i%4])}}}
 // ---- Homespot: der schmale Kanal, ein Kilometer bis zur Brücke mit dem Mittelpfeiler ----
 {const s=78+V*4;for(let d=1900,i=0;d<2830;d+=s,i++){kick(['m','m','xl'][i%3],i%4===3?-6:0,d,i%3===2?6.5:5.5,0,-1);if(d<2780)rail(i%2?9:-9,d+16,40,[{box:1,rh:.7,col:1},{col:2,rh:.8},{col:0,rb:1.4,rh:.7},{box:1,rh:.7,col:3}][i%4])}}
 tunnelBau(H);
 // ---- Bäume: an den Dämmen des Kanals, auf dem Inseli und auf der Zurlindeninsel, Wald am Hungerberg. Gerechnet flussabwärts ----
 const baum=(xe,e,s)=>{if(!aareNassE(xe,e)&&Math.abs(xe)>uferE(e,xe)+2.5)O({t:'baum',x:xe,d:e,s:s||.85+r()*.9,k:Math.floor(r()*3)})};
 for(let e=-250;e<AL+40;e+=9){const uL=uferE(e,-1),uR=uferE(e,1),kan=e<1660,bru=[HSTEG,STEG,KWBR,PONT,ZURL].some(q=>Math.abs(AL-q-e)<12)||(e>1670&&e<1780);if(bru)continue;
  if(r()<(kan?.7:.45))baum(-(uL+5+r()*(kan?5:12)),e+r()*7);if(r()<(kan?.7:e>1940&&e<2230?.5:e<1940?.8:.25))baum(uR+5+r()*(kan?5:10),e+r()*7);
  if(e<1950){if(r()<.8)baum(-(150+r()*90),e+r()*8,1.1+r());if(r()<.6)baum(-(240+r()*90),e+r()*8,1.2+r())}            // Hungerberg
  if(e<1660&&r()<.5)baum(62+r()*40,e+r()*8);                                                                             // Schachen zwischen Kanal und alter Aare
  if(e>1780&&e<1945){baum(uR+12+r()*30,e+r()*8);if(r()<.6)baum(uR+18+r()*24,e+4+r()*6)}                                   // Inseli
  if(e>2650){const a=akI(AK.L1,e,25),b=akI(AK.L2,e,25);if(b-a>8)for(let k=0;k<3;k++)if(r()<.75)baum(-(a+4+r()*(b-a-8)),e+r()*8,1+r()*.9)} // Zurlindeninsel
  if(e>2050&&e<2230&&r()<.35)baum(uR+30+r()*90,e+r()*8)}
 // ---- Häuser: vorläufig in Reihen gesetzt, an den Orten und in der Grösse wie auf der Karte. Die genauen Umrisse folgen ----
 const reihe=(seite,a,e0,e1,b0,b1,h0,h1,z,luecke)=>{let e=e0;while(e<e1){const w=b0+r()*(b1-b0);if(r()>(luecke||0)&&!aareNassE(seite*a,e+w/2)&&a>uferE(e+w/2,seite)+12)O({t:'haus',x:seite*a,d:e+w/2,b:w,h:h0+r()*(h1-h0),k:Math.floor(r()*1e4),w:seite,z:z});e+=w+(z===1?.5:4+r()*8)}};
 reihe(-1,112,60,940,9,13,6,9,4,.6);for(let e=40;e<900;e+=9){if(r()<.75)baum(66+r()*60,e+r()*8,1+r()*.9);if(r()<.5)baum(130+r()*120,e+r()*8,1.1+r())}
 reihe(-1,104,940,1900,9,13,6,9,4,.45);reihe(-1,150,1200,1860,9,13,6,9,4,.6);                  // Erlinsbacherstrasse am Fuss des Hungerbergs
 reihe(-1,92,1910,2210,16,22,12,16,4,.25);reihe(-1,140,1910,2220,12,18,9,13,4,.3);          // Gewerbe und Zeilen vor der Brücke
 reihe(-1,78,2245,2640,12,18,10,14,4,.2);reihe(-1,112,2245,2660,12,18,10,14,4,.25);reihe(-1,150,2245,2680,12,18,9,13,4,.3);reihe(-1,195,2230,2700,12,18,9,13,4,.35); // Scheibenschachen
 reihe(1,92,1340,1460,26,34,6,8,4,0);                                                           // Hallen im Schachen
 reihe(1,112,2040,2200,10,14,5,8,4,.5);                                                       // Pontonierhaus, Flösserplatz
 reihe(1,128,2245,2540,9,13,10,14,4,.15);                                                     // Häuser am Ufer unter der Altstadt
 for(const [a,h] of [[205,13],[232,15],[262,16],[296,17],[330,15]])reihe(1,a,2115,2460,7,11,h-2,h+3,1,.06);   // Altstadt auf dem Felsen
 reihe(1,150,2560,2940,18,30,14,20,4,.2);reihe(1,215,2500,2940,18,30,14,22,4,.25);reihe(1,290,2500,2940,16,26,12,20,4,.3);
 O({t:'haus',x:254,d:2857,b:24,h:36,k:77,w:1,z:4});                                           // Balänenhochhaus
 for(let e=2245;e<2540;e+=26)O({t:'lampe',x:uferE(e,1)+5,d:e});
 for(let i=0;i<6;i++){const e=[1020,1330,1600,2080,2400,2800][i],s=i%2?-1:1;O({t:'plakat',x:s*(uferE(e,s)+5),d:e,w:s,k:i})}}
const EV_AARE=[{id:'bsession',name:'Session',sub:'Ein Spot, eine Aufgabe. Danach geht es von selbst weiter.',session:true},
 {id:'frei',name:'Freeride',sub:'Fahren ohne Aufgabe. Pont Neuf oder Homespot wählen.',a:20,x:0},
 {id:'bhome',name:'Homespot',sub:'Ein Kilometer Seil: den schmalen Kanal hinauf bis zur Winde auf der Brücke.',a:1857,b:HSTEG-8,x:0,med:[400,1000,2000]},
 {id:'bkw',name:'Kraftwerk',sub:'Im breiten Kanal: von der Brücke beim Kraftwerk hinauf bis zum Steg.',a:1283,b:STEG-8,x:0,med:[300,700,1400]},
 {id:'bneuf',name:'Pont Neuf',sub:'Aus dem rechten Arm, unter der Brücke durch, bis zur Winde auf dem Inseli.',a:20,b:1018,x:0,med:[400,1000,2000]}];
const SP_AARE=[
 {id:'c1',name:'Homespot: Start',t:'Über die erste Rampe und stehen',a:1860,b:2050,x:0,ok:hat1(l=>l.T>.8)},
 {id:'c2',name:'Homespot: Slider',t:'Zwanzig Meter grinden',a:1866,b:2010,x:-9,ok:hat1(l=>l.m>=20)},
 {id:'c3',name:'Homespot: Winde',t:'Kurz vor der Brücke noch ein Grab',a:2660,b:HSTEG-10,x:0,ok:hat1(l=>l.gr)},
 {id:'c4',name:'Verzweigung',t:'Zweimal von den Wellen abheben',a:296,b:620,x:0,ok:s=>s.log.filter(l=>l.from==='roll'||l.from==='jump').length>=2},
 {id:'c5',name:'Pont Neuf',t:'Unter der Brücke durch, dahinter ein Grab',a:670,b:900,x:-6,ok:hat1(l=>l.gr)},
 {id:'c6',name:'Zurlindensteg',t:'Ein Flip über die grosse Rampe',a:194,b:340,x:0,ok:hat1(l=>l.fl>0&&l.from==='xl')}];
TUNNEL.aare=[{x:-19,d:440,rx:0,rd:660}];

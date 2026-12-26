// Kantenfuchs 9.1: vier neue Schneewelten, Fun-Levels und mehr Spots (Wunsch Nero 26.12.2026: das Spiel gross machen, moderne Parks, anspruchsvolles Gelände, verschiedene Stimmungen und Schwierigkeiten, Banked Slalom mit Geist).
// Eigener Aufbau, eigene Namen. Geladen nach spiel.js.
// Neue Kickerformen: l = zwischen mittel und gross, pro = langer Profi-Tisch, xxl = Big Air
Object.assign(KICK,{l:{dep:15,top:5,vh:[5,8.4]},pro:{dep:22,top:7.4,vh:[6.8,10.6]},xxl:{dep:30,top:11,vh:[8.6,12.6]}});
const PARKS={
 linie:{name:'Kammlinie',unter:'Kammlinie. Oben steiles, offenes Gelände mit Wechten und einer Rinne, dann ein moderner Park mit drei Linien: blau links, rot in der Mitte, schwarz rechts.',licht:[
  {d:0,o:'#0e3f9a',m:'#5a9ae6',h:'#dcecfa',f:'#d0e2f4',hs:'#a0c6f8',hg:'#eaf1f9',hi:.95,s:'#fff4e0',si:4.9,p:[.45,.62,-.64],n:0},
  {d:1600,o:'#1450a6',m:'#68a4e6',h:'#e8f1f8',f:'#d6e4f0',hs:'#a4c6f4',hg:'#ecf0f6',hi:.95,s:'#fff0da',si:4.7,p:[.55,.5,-.66],n:0},
  {d:3000,o:'#2a5ca6',m:'#86b0de',h:'#f6e6cc',f:'#dedfe0',hs:'#aac2e8',hg:'#eee8e4',hi:.95,s:'#ffe2b4',si:4.8,p:[.62,.36,-.7],n:0},
  {d:4300,o:'#35488c',m:'#a08ac0',h:'#ffb884',f:'#dcbcb0',hs:'#a49ce0',hg:'#ccb4c8',hi:1.02,s:'#ffb068',si:4.8,p:[.68,.22,-.7],n:.05}]},
 zwerg:{name:'Übungshang',unter:'Übungshang. Flach, breit und freundlich: kleine Kicker, niedrige Boxen, sanfte Wellen. Zum Einfahren und für Gäste.',licht:[
  {d:0,o:'#3c62a8',m:'#9cb8e0',h:'#ffd8c4',f:'#ecdcd8',hs:'#b4c6ea',hg:'#f4e8e6',hi:1,s:'#ffd6b0',si:4.4,p:[-.6,.3,-.74],n:0},
  {d:800,o:'#2a5eae',m:'#7eaee4',h:'#f4eee6',f:'#dee6ee',hs:'#aac8f2',hg:'#f0f0f2',hi:.98,s:'#fff0dc',si:4.6,p:[-.5,.46,-.72],n:0},
  {d:1500,o:'#1c54a8',m:'#6ea6e6',h:'#e8f1f8',f:'#d6e4f0',hs:'#a4c6f4',hg:'#ecf0f6',hi:.95,s:'#fff2de',si:4.7,p:[-.4,.58,-.7],n:0}]},
 mond:{name:'Mondpark',unter:'Mondpark. Nacht, Vollmond und halbe Schwerkraft: jeder Sprung trägt doppelt so weit. Riesige Tische, Trampoline und Reifen.',licht:[
  {d:0,o:'#060c2a',m:'#16245e',h:'#3c4c9a',f:'#3a4674',hs:'#8090e0',hg:'#8088b8',hi:1.3,s:'#cfdcff',si:2.6,p:[.4,.55,-.72],n:.8},
  {d:1400,o:'#080a2e',m:'#221c62',h:'#5a3c94',f:'#443c74',hs:'#8c8ce4',hg:'#8a84bc',hi:1.3,s:'#d8d0ff',si:2.5,p:[.3,.6,-.74],n:.85},
  {d:2700,o:'#050818',m:'#0e1c4c',h:'#2c5c8c',f:'#2c4468',hs:'#78a0e0',hg:'#7890b8',hi:1.35,s:'#c8e4ff',si:2.6,p:[.2,.66,-.72],n:.9}]},
 kurve:{name:'Steilkurven',unter:'Steilkurven. Banked Slalom: eine Kurve nach der anderen, durch alle Tore, auf Zeit. Der Geist zeigt deine beste Fahrt.',licht:[
  {d:0,o:'#2d5e9e',m:'#8ab0d6',h:'#f3e6d0',f:'#dcdcda',hs:'#a9c0e2',hg:'#ece7e3',hi:.95,s:'#ffdfb0',si:4.8,p:[.68,.34,-.64],n:0},
  {d:1000,o:'#3a4c8c',m:'#9a83b4',h:'#ffb184',f:'#dcb8ac',hs:'#9a98dc',hg:'#c4b2cc',hi:1.05,s:'#ffad68',si:4.8,p:[.73,.2,-.65],n:.05},
  {d:2000,o:'#2a2c6a',m:'#7a5a9c',h:'#ff9670',f:'#b8909c',hs:'#9690dc',hg:'#b09cc0',hi:1.1,s:'#ff9a60',si:3.8,p:[.74,.14,-.66],n:.25}]}};
const PM=(a,b)=>d=>glatt((d-a)/70)*(1-glatt((d-b)/70));
WELTEN.linie={len:4300,rand:170,oben:2650,park:d=>klem(PM(800,2440)(d)+glatt((d-3300)/70),0,1),pisteW:()=>150,praep:d=>.92*klem(PM(800,2440)(d)+glatt((d-3300)/70),0,1),
 zonen:[{id:'kamm',name:'Kammflanke',a:0,b:800,sub:'Steil und offen: Wechten, Felsband, eine Rinne mit Kicker'},
  {id:'jib',name:'Jib-Garten',a:800,b:1600,sub:'Reihe um Reihe: Boxen links, Rails in der Mitte, Knick und Regenbogen rechts'},
  {id:'drei',name:'Dreierlinie',a:1600,b:2440,sub:'Drei Tische hintereinander, in drei Grössen nebeneinander'},
  {id:'wald',name:'Kissenwald',a:2440,b:3300,sub:'Steil durch den Wald: Kissen, Naturpipe, Kicker aus Schnee'},
  {id:'gross',name:'Grosse Bühne',a:3300,b:4300,sub:'Profi-Tisch, Hüfte, Step-up und der Big Air'}],
 gef:[[-80,.05],[0,.12],[40,.3],[400,.34],[780,.23],[1580,.25],[2430,.262],[2620,.33],[3260,.3],[3340,.255],[4160,.262],[4250,.1],[4500,.04],[9300,.03]],
 pipes:[{x:-84,a:2520,b:2860,R:11,flach:4,tief:6}]};
WELTEN.zwerg={len:1500,rand:95,oben:1620,park:()=>1,pisteW:()=>84,praep:d=>.95*glatt((d-20)/40),
 zonen:[{id:'ein',name:'Einfahren',a:0,b:500,sub:'Sanfte Wellen und die ersten kleinen Kicker'},
  {id:'box',name:'Boxenweg',a:500,b:1000,sub:'Niedrige, breite Boxen und eine kleine Hüfte'},
  {id:'mut',name:'Mutprobe',a:1000,b:1500,sub:'Der erste mittlere Kicker'}],
 gef:[[-80,.05],[0,.1],[40,.19],[1400,.19],[1470,.08],[1700,.04],[9300,.03]],pipes:[{x:0,a:-900,b:-880,R:1,flach:.5,tief:1}]};
WELTEN.mond={len:2700,rand:120,oben:2380,grav:.5,park:()=>1,pisteW:()=>104,praep:d=>.92*glatt((d-30)/50),
 zonen:[{id:'start',name:'Mondrampe',a:0,b:800,sub:'Der erste Flug dauert ewig'},
  {id:'krater',name:'Kraterfeld',a:800,b:1700,sub:'Krater, Trampoline und Reifen hoch am Himmel'},
  {id:'stern',name:'Sternwarte',a:1700,b:2700,sub:'Zwei riesige Tische und der Big Air im Mondlicht'}],
 gef:[[-80,.05],[0,.1],[45,.25],[2560,.25],[2650,.1],[2900,.04],[9300,.03]],pipes:[{x:0,a:-900,b:-880,R:1,flach:.5,tief:1}]};
WELTEN.kurve={len:2000,rand:72,oben:2210,park:()=>1,pisteW:()=>62,praep:d=>.9*glatt((d-20)/40),
 zonen:[{id:'oben',name:'Obere Kurven',a:0,b:700,sub:'Weite Steilkurven zum Einfahren'},
  {id:'mitte',name:'Schlangengrube',a:700,b:1400,sub:'Enger und schneller'},
  {id:'ziel',name:'Zielhang',a:1400,b:2000,sub:'Die letzten Tore, dann der Zielsprung'}],
 gef:[[-80,.05],[0,.1],[40,.225],[1880,.225],[1960,.1],[2200,.04],[9300,.03]],pipes:[{x:0,a:-900,b:-880,R:1,flach:.5,tief:1}]};
for(const w in PARKS)TUNNEL[w]=[];
{const W=weltWahl;weltWahl=w=>{W(w);GRAV=6.6*(WELTEN[w]&&WELTEN[w].grav||1)}}
const PARKTORE={};
// Reihenfolge der Welten beim Knopf «Welt»
const WELTNACH={};{const F=['schnee','linie','form','mond','kurve','zwerg','wild','stadt','wake','aare'];F.forEach((w,i)=>WELTNACH[w]=F[(i+1)%F.length])}
function parkBau(H){const {kick,rail,welle,tisch,platt,jib,O,F,frei,r,wechte,klippe,band,grat,kissen}=H,V=VNOM,R=BERG.rand;
 const flug=k=>V*flugT(k,0)*.82;
 const hip=(kind,x,d,hw,q)=>{const K=KICK[kind],k=flug(kind),o=kick(kind,x,d,hw,0,-1);o.q=q;o.sk=Math.sign(q)*hw*.55;const X=x+o.sk+q*flugT(kind,0)*.62;F({t:'tisch',x:X,a:d+K.dep+2,b:d+K.dep+k*1.9,k:k,h:K.top*.72,hw:hw+3.5,rd:8});frei.push([X,d-10,d+K.dep+k*2+30,hw+8]);return o};
 const stepup=(kind,x,d,hw)=>{const K=KICK[kind],k=flug(kind)*.92;kick(kind,x,d,hw,0,-1);F({t:'tisch',x:x,a:d+K.dep+k*.42,b:d+K.dep+k*2.2,k:k*.72,h:K.top*1.12,hw:hw+2.5,rd:6})};
 const tramp=(x,d)=>{O({t:'tramp',x:x,d:d,r:0});frei.push([x,d-20,d+60,4])},ringe=[];
 const ring=(kind,x,d)=>{const K=KICK[kind],L=d+K.dep,t=flugT(kind,0)*.42;ringe.push([x,L+V*t,grundY(L)+K.top+K.vh[0]*t-GRAV/2*t*t])};
 const wald=(a,b,innen,dichte)=>{const ok=(x,d)=>{for(const f of frei)if(d>f[1]&&d<f[2]&&Math.abs(x-f[0])<f[3]+2)return false;return true};
  for(let d=a;d<b;d+=9)for(let x=-R-120;x<R+120;x+=9){const X=x+r()*9,D=d+r()*9;if(Math.abs(X)<innen&&!dichte||r()>(Math.abs(X)<innen?dichte:.1+.34*vnoise(x/38,d/44))||!ok(X,D))continue;O({t:'baum',x:X,d:D,s:.85+r()*.9,k:Math.floor(r()*3)})}};
 const fahnen=(n,ab,st,x)=>{for(let i=0;i<n;i++)O({t:'fahne',x:(i%2?1:-1)*x,d:ab+i*st,w:i%2?1:-1,k:i})};
 const PF={knick:[[0,1.5],[.3,1.5],[.5,.7],[.7,.7],[1,.7]],dfd:[[0,1.9],[.28,1.1],[.6,1.1],[1,.5]],hoch:[[0,.6],[.3,.6],[.5,1.5],[.7,1.5],[1,1.5]],dach:[[0,.7],[.2,.7],[.35,1.9],[.65,1.9],[.8,.7],[1,.7]]};
 if(WE==='linie'){
  frei.push([0,-60,810,R+40],[0,790,2450,152],[0,3290,4420,152]);O({t:'huette',x:-34,d:20,s:1.15,w:-1,k:4,r:8});
  // ---- Kammflanke: offenes, steiles Gelände, die Linie sucht man sich selber ----
  wechte(-62,150,5,26);wechte(56,235,6,30);klippe(118,330,6.5,24);band(-112,390,5,30);kick('m',0,300,7,1);
  for(let i=0;i<4;i++)welle(-58+8*Math.sin(i*2),430+i*46,3.2,9,18);
  F({t:'rinne',x:24,a:420,b:800,h:6.5,hw:11,rd:24});grat(-22,440,770,4.5,.6,14);grat(74,440,770,5,.6,14);kick('xl',24,640,8,1);kick('m',24,500,6.5,1);
  wechte(-112,620,6,26);kissen(112,540,4,2.2);wechte(128,700,5,22);
  for(const [x,d] of [[-90,250],[92,210],[-140,470],[150,600],[60,120]])O({t:'fels',x:x,d:d,s:1.4+r()});
  // ---- Jib-Garten: acht Reihen, alle 90 m. Links blau, Mitte rot, rechts schwarz ----
  for(let i=0;i<8;i++){const d=850+i*90,c=i%4;
   rail(-79,d,34,{box:1,rh:.5,col:c});if(i%2)rail(-61,d+6,30,{box:1,rh:.55,col:(c+2)%4,rb:.5});else platt('container',-61,d,22,1.6,1.2,1.2,{rampe:1});
   rail(-9,d,40,{col:c,rh:.95});rail(9,d+4,40,{col:(c+1)%4,rh:.9,pf:[PF.knick,PF.hoch,PF.dach,PF.dfd][c]});
   if(i%3===1)jib(28,d-26,36,{col:(c+2)%4});
   rail(61,d,48,{col:(c+3)%4,rh:1.2,pf:[PF.dfd,PF.dach,PF.knick,PF.dfd][c]});rail(79,d+6,44,{col:c,rh:.7,rb:[2.2,1.6,2.8,2][c]})}
  platt('container',36,1210,34,1.7,2.7,2.7,{n:2,rampe:1});platt('container',-36,1480,34,1.7,2.7,2.7,{n:2,rampe:1});
  // ---- Dreierlinie ----
  for(const d of [1640,1781,1922])tisch('s',-76,d,6.5);for(const d of [2080,2241])tisch('m',-76,d,7);
  for(const d of [1650,1811,1972])tisch('m',0,d,7.5);tisch('l',0,2140,8);
  for(const d of [1660,1873,2086])tisch('xl',78,d,8.5);rail(78,2310,64,{col:1,rh:1.2,pf:PF.dfd});
  for(let i=0;i<5;i++){rail(-38,1680+i*150,44,{col:i%4,rh:.9,pf:i%2?PF.knick:undefined});rail(39,1700+i*150,46,{box:i%2,col:(i+2)%4,rh:1})}
  rail(120,1700,60,{col:3,rb:2.6,rh:.7});rail(120,1960,60,{col:0,rh:1.1,pf:PF.dach});rail(-120,1760,54,{box:1,col:2,rh:.8});rail(-120,2050,54,{col:1,rh:.9});
  // ---- Kissenwald: Naturgelände, steiler ----
  frei.push([0,2440,3300,13],[-84,2500,2880,22],[46,2440,3300,10],[-34,2880,3300,10],[112,2440,3300,9]);
  kissen(0,2500,5,2.4);kissen(46,2700,5,2.2);kissen(0,2900,6,2.5);kissen(-34,3040,4,2.2);kick('m',46,2560,6.5,1);kick('m',0,2760,6.5,1);kick('xl',-34,2930,8,1);kick('m',46,3080,6.5,1);
  wechte(112,2620,5,10);klippe(112,2940,6,9);band(46,2900,4.5,10);rail(112,2760,40,{holz:1,rh:.8,col:0});rail(-34,3170,44,{holz:1,rh:.9,col:0});
  for(let i=0;i<5;i++)welle(0,3190+i*20,1.8,7,12);
  wald(2450,3290,150,.3);
  // ---- Grosse Bühne ----
  for(const d of [3350,3511,3672])tisch('m',-76,d,7);tisch('l',-76,3850,8);
  tisch('l',0,3350,8);tisch('pro',0,3560,9.5);tisch('xxl',0,3830,11);welle(0,4130,3.4,10,18);
  hip('xl',78,3350,8.5,-7);stepup('xl',78,3600,8);tisch('mega',78,3850,11);
  for(let i=0;i<5;i++){rail(-38,3340+i*150,46,{col:i%4,rh:1,pf:[undefined,PF.knick,PF.dach,undefined,PF.dfd][i]});rail(40,3380+i*150,46,{col:(i+1)%4,rh:.8,rb:i%2?2.2:0,box:i%2?0:1})}
  rail(122,3360,70,{col:2,rb:3,rh:.6});rail(122,3620,60,{col:1,rh:1.2,pf:PF.dfd});rail(-122,3420,60,{box:1,col:3,rh:1});rail(-122,3700,60,{col:0,rh:1,pf:PF.hoch});
  fahnen(22,820,150,153);for(let i=0;i<12;i++)O({t:'mast',x:(i%2?1:-1)*156,d:3320+i*80,w:i%2?1:-1,r:0});for(let i=0;i<5;i++)O({t:'katze',x:(i%2?1:-1)*160,d:900+i*700,r:4});
  wald(700,2440,154,0);wald(3300,4680,154,0)}
 else if(WE==='zwerg'){
  frei.push([0,-60,1700,86]);O({t:'huette',x:-30,d:18,s:1,w:-1,k:1,r:8});
  for(let i=0;i<6;i++)welle(0,90+i*24,1.1+.2*(i%2),8,14);
  for(const d of [260,395,530])tisch('s',0,d,7);for(let i=0;i<4;i++)welle(-34,280+i*60,1.3,9,10);
  for(let i=0;i<5;i++){rail(i%2?26:-26,560+i*84,30,{box:1,rh:.4,col:i%4});rail(i%2?-52:52,590+i*84,26,{box:1,rh:.45,col:(i+2)%4,rb:.4})}
  tisch('s',0,640,7);tisch('s',0,790,7);hip('s',-2,920,6.5,4);for(let i=0;i<6;i++)welle(40,640+i*52,1.2,8,10);
  tisch('s',-36,1060,7);tisch('m',0,1100,8);tisch('s',36,1140,7);rail(-56,1200,34,{box:1,rh:.5,col:1});rail(56,1230,34,{col:2,rh:.6});tisch('m',0,1290,8);
  for(let i=0;i<5;i++)welle(0,1400+i*16,1,6,14);
  fahnen(12,60,120,87);wald(-50,1880,90,0)}
 else if(WE==='mond'){
  frei.push([0,-60,2900,106]);O({t:'huette',x:-34,d:20,s:1.1,w:-1,k:6,r:8});
  tisch('xl',0,170,9);ring('xl',0,170);tisch('m',-52,200,7.5);tisch('m',52,230,7.5);
  tisch('mega',0,520,11);ring('mega',0,520);rail(-60,470,90,{col:1,rh:1,kr:4,ks:1});rail(60,500,90,{col:3,rb:3,rh:.7});
  for(const q of [[0,900,5,28,9],[-52,1010,4.2,22,7],[52,1040,4.2,22,7],[0,1190,5.6,30,10],[-52,1330,4.2,22,7],[52,1360,4.2,22,7]]){F({t:'vulkan',x:q[0],c:q[1],h:q[2],R:q[3],kr:q[4],a:q[1]-q[3],b:q[1]+q[3],hw:q[3],rd:1});frei.push([q[0],q[1]-q[3],q[1]+q[3]+60,q[3]])}
  for(const [x,d] of [[-88,860],[88,980],[-88,1160],[88,1300],[0,1500]]){tramp(x,d);O({t:'reifen',x:x,d:d+34,h:11,r0:3.2,r:0})}
  tisch('lang',-50,1740,9);tisch('xl',50,1780,9);ring('xl',50,1780);tisch('mega',0,2040,11);ring('mega',0,2040);tisch('xxl',0,2330,12);
  rail(-86,1760,100,{col:0,rh:1,kr:-4});rail(86,2040,100,{col:2,rh:1,kr:4,ks:1});rail(-86,2300,90,{box:1,col:1,rh:1.1});
  for(let i=0;i<34;i++)O({t:'mast',x:(i%2?1:-1)*108,d:40+i*80,w:i%2?1:-1,r:0});fahnen(14,100,190,104);wald(-50,3080,110,0);
  H.nach.push(()=>{for(const [x,d,y] of ringe)O({t:'reifen',x:x,d:d,h:Math.max(3,y-bergY(x,d)),r0:3.2,r:0})})}
 else if(WE==='kurve'){
  frei.push([0,-60,2200,64]);O({t:'huette',x:-30,d:16,s:1,w:-1,k:2,r:8});const T=[];let d=150,i=0;
  while(d<1840){const eng=d>700&&d<1400,s=i%2?1:-1,x=s*(eng?12:15),st=eng?46:d<700?60:54;T.push({x:x,d:d,hw:5,i:i});
   F({t:'vulkan',x:s*(eng?33:38),c:d+2,h:eng?6.5:5.5,R:eng?22:25,kr:1,a:d-24,b:d+28,hw:25,rd:1});O({t:'fahne',x:s*(eng?27:31),d:d,w:s,k:i});d+=st;i++}
  PARKTORE.kurve=T;tisch('m',0,1900,8);for(let k=0;k<3;k++)welle(0,60+k*26,1.4,8,14);
  wald(-50,2380,66,0)}}
// ---- Events und Spots der neuen Welten ----
const SESS=(id)=>({id:id,name:'Session',sub:'Ein Spot, eine Aufgabe. Danach geht es von selbst weiter.',session:true});
const luft=(s,n)=>s.log.filter(l=>l.from==='roll'||l.from==='jump').length>=n;
PARKS.linie.ev=[SESS('psession'),{id:'frei',name:'Freeride',sub:'Der ganze Hang gehört dir. Start wählen.',a:12,x:0},
 {id:'pline',name:'Die Kammlinie',sub:'Vom Grat durch Park und Wald bis zum Big Air. Jeder Trick zählt.',a:12,x:0,med:[900,2200,4500]},
 {id:'pblau',name:'Blaue Linie',sub:'Links: Boxen und kleine Tische. Ab dem Jib-Garten.',a:805,x:-76,med:[400,900,1800]},
 {id:'pschwarz',name:'Schwarze Linie',sub:'Rechts: Knickrails, XL-Tische, Step-up und der Megakicker.',a:805,x:78,med:[700,1700,3400]},
 {id:'pgas',name:'Vollgas',sub:'Fun-Level: Dauer-Turbo von oben bis unten.',a:12,x:0,turbo:1,med:[900,2200,4500]}];
PARKS.linie.sp=[
 {id:'p1',name:'Wechte am Kamm',t:'Über die Wechte springen und stehen',a:60,b:300,x:-62,ok:hat(l=>l.T>.7)},
 {id:'p2',name:'Rinne',t:'Der grosse Kicker in der Rinne, mit Grab',a:545,b:800,x:24,ok:hat(l=>l.gr)},
 {id:'p3',name:'Erste Reihe',t:'Fünfzehn Meter auf dem Rail',a:800,b:960,x:-9,ok:hat(l=>l.m>=15)},
 {id:'p4',name:'Regenbogen',t:'Über das Bogenrail rechts aussen',a:880,b:1010,x:79,ok:hat(l=>l.m>=12)},
 {id:'p5',name:'Drei Reihen',t:'Drei Rails hintereinander',a:1060,b:1360,x:-9,ok:s=>s.log.filter(l=>l.from==='grind').length>=3},
 {id:'p6',name:'Dreierlinie',t:'Alle drei Tische stehen, ohne Sturz',a:1575,b:2110,x:0,ok:s=>s.log.filter(l=>l.from==='m'&&l.T>.6).length>=3&&!s.falls},
 {id:'p7',name:'Schwarze Linie',t:'Ein 360 über den XL-Tisch',a:1580,b:1860,x:78,ok:hat(l=>l.deg>=360&&l.from==='xl')},
 {id:'p8',name:'Kissen',t:'Dreimal von den Kissen abheben',a:2440,b:2700,x:0,ok:s=>luft(s,3)},
 {id:'p9',name:'Naturpipe',t:'Zwei Sprünge über die Kante',a:2504,b:2878,x:-84,ok:s=>s.log.filter(l=>l.from==='pipe').length>=2},
 {id:'p10',name:'Waldkicker',t:'Ein Flip über den grossen Schneekicker',a:2840,b:3070,x:-34,ok:hat(l=>l.fl>0)},
 {id:'p11',name:'Profi-Tisch',t:'Ein Flip über den langen Tisch',a:3470,b:3790,x:0,ok:hat(l=>l.fl>0&&l.from==='pro')},
 {id:'p12',name:'Big Air',t:'Zwei Tricks in einem Sprung',a:3740,b:4110,x:0,ok:hat(l=>l.from==='xxl'&&(l.fl?1:0)+(l.gr?1:0)+(l.deg>=180?1:0)>=2)},
 {id:'p13',name:'Step-up',t:'Hinauf aufs Plateau, mit Grab',a:3520,b:3780,x:78,ok:hat(l=>l.gr)}];
PARKS.zwerg.ev=[SESS('zsession'),{id:'frei',name:'Freeride',sub:'Gemütlich hinunter. Start wählen.',a:12,x:0},
 {id:'zline',name:'Die erste Line',sub:'Von oben bis unten. Jeder Trick zählt.',a:12,x:0,med:[200,500,1000]},
 {id:'zmond',name:'Mondsprung',sub:'Fun-Level: halbe Schwerkraft auf dem Übungshang.',a:12,x:0,grav:.5,med:[300,700,1400]}];
PARKS.zwerg.sp=[
 {id:'z1',name:'Erster Kicker',t:'Springen und stehen',a:180,b:340,x:0,ok:hat(l=>l.T>.4)},
 {id:'z2',name:'Drei am Stück',t:'Alle drei kleinen Kicker stehen',a:180,b:620,x:0,ok:s=>s.log.filter(l=>l.from==='s').length>=3&&!s.falls},
 {id:'z3',name:'Erste Box',t:'Zehn Meter über die Box rutschen',a:480,b:620,x:-26,ok:hat(l=>l.m>=10)},
 {id:'z4',name:'Erster Grab',t:'Im Flug klatschen: er greift ans Brett',a:560,b:720,x:0,ok:hat(l=>l.gr)},
 {id:'z5',name:'Kleine Hüfte',t:'Zur Seite springen und stehen',a:840,b:1010,x:-2,ok:hat(l=>l.T>.4)},
 {id:'z6',name:'Mutprobe',t:'Der mittlere Kicker, mit Trick',a:1020,b:1200,x:0,ok:hat(l=>l.from==='m'&&(l.gr||l.fl||l.deg>=180))}];
PARKS.mond.ev=[SESS('nsession'),{id:'frei',name:'Freeride',sub:'Schweben im Mondlicht. Start wählen.',a:12,x:0},
 {id:'nline',name:'Die Mondlinie',sub:'Von der Mondrampe bis zum Big Air. Jeder Trick zählt.',a:12,x:0,med:[800,2000,4000]},
 {id:'ngas',name:'Mondrakete',sub:'Fun-Level: halbe Schwerkraft und Dauer-Turbo.',a:12,x:0,turbo:1,med:[800,2000,4000]}];
PARKS.mond.sp=[
 {id:'n1',name:'Mondrampe',t:'Zwei Sekunden in der Luft',a:95,b:420,x:0,ok:hat(l=>l.T>=2)},
 {id:'n2',name:'Mondflip',t:'Zwei Flips in einem Sprung',a:430,b:820,x:0,ok:hat(l=>l.fl>=2)},
 {id:'n3',name:'Krater',t:'Vom Krater abheben, mit Trick',a:810,b:1060,x:0,ok:s=>luft(s,1)&&s.log.some(l=>l.gr||l.fl||l.deg)},
 {id:'n4',name:'Trampolin',t:'Durch den Reifen hoch oben',a:1090,b:1260,x:-88,ok:s=>!!s.namen.Reifen},
 {id:'n5',name:'720',t:'Zwei ganze Drehungen',a:1960,b:2300,x:0,ok:hat(l=>l.deg>=720)},
 {id:'n6',name:'Big Air im Mondlicht',t:'Drei Tricks in einem Sprung',a:2250,b:2640,x:0,ok:hat(l=>(l.fl?1:0)+(l.gr?1:0)+(l.deg>=180?1:0)>=3)}];
PARKS.kurve.ev=[SESS('bsession2'),{id:'frei',name:'Freeride',sub:'Kurven fahren ohne Uhr. Start wählen.',a:12,x:0},
 {id:'bslalom',name:'Banked Slalom',sub:'Durch alle Tore, so schnell es geht. Ein verpasstes Tor kostet zwei Sekunden. Der Geist fährt deine Bestzeit.',a:12,x:0,zeit:[150,130,115]}];
PARKS.kurve.sp=[
 {id:'bs1',name:'Sechs Tore',t:'Sechs Tore ohne Fehler',a:90,b:520,x:0,ok:s=>s.gi>=6&&!s.miss},
 {id:'bs2',name:'Schlangengrube',t:'Zehn enge Tore ohne Fehler',a:690,b:1200,x:0,ok:s=>s.gi>=10&&!s.miss},
 {id:'bs3',name:'Zielhang',t:'Alle Tore bis ins Ziel, dann der Zielsprung mit Trick',a:1380,b:1975,x:0,ok:s=>!s.miss&&s.log.some(l=>l.gr||l.fl||l.deg>=180)}];
// ---- Fun-Levels und mehr Spots in den bestehenden Welten ----
EV_SCHNEE.push({id:'smond',name:'Mondsprung',sub:'Fun-Level: halbe Schwerkraft am ganzen Berg.',a:12,x:0,grav:.5,med:[1000,2400,4500]},{id:'sgas',name:'Vollgas',sub:'Fun-Level: Dauer-Turbo von der Bergstation bis ins Dorf.',a:12,x:0,turbo:1,med:[700,1600,3000]});
EV_FORM.push({id:'fmond',name:'Mondsprung',sub:'Fun-Level: halbe Schwerkraft über Hüften und Vulkane.',a:12,x:0,grav:.5,med:[1200,3000,6000]},{id:'fgas',name:'Vollgas',sub:'Fun-Level: Dauer-Turbo durch den ganzen Park.',a:12,x:0,turbo:1,med:[900,2200,4500]});
EV_WILD.push({id:'wmond',name:'Mondsprung',sub:'Fun-Level: halbe Schwerkraft im Hinterland.',a:12,x:0,grav:.5,med:[900,2000,4000]},{id:'wgas',name:'Vollgas',sub:'Fun-Level: Dauer-Turbo vom Graukamm bis unters Flutlicht.',a:12,x:0,turbo:1,med:[600,1400,2800]});
EV_STADT.splice(3,0,{id:'kmond',name:'Mondskate',sub:'Fun-Level: halbe Schwerkraft in der ganzen Stadt.',a:12,x:0,grav:.5,med:[900,2000,4000]},{id:'kgas',name:'Vollgas',sub:'Fun-Level: Dauer-Turbo von der Höhenstrasse bis zum Hafen.',a:12,x:0,turbo:1,med:[600,1400,2800]});
EV_WAKE.push({id:'amond',name:'Fliegender Fisch',sub:'Fun-Level: halbe Schwerkraft über dem See.',a:12,x:0,grav:.5,med:[600,1500,3000]},{id:'agas',name:'Vollgas',sub:'Fun-Level: das Seil zieht doppelt.',a:12,x:0,turbo:1,med:[400,1000,2000]});
EV_AARE.push({id:'bmond',name:'Vollmond am Pont Neuf',sub:'Fun-Level: halbe Schwerkraft, vom rechten Arm bis zum Inseli.',a:20,b:1018,x:0,grav:.5,med:[600,1500,3000]},{id:'bgas',name:'Vollgas im Kanal',sub:'Fun-Level: die Winde zieht mit voller Kraft.',a:1283,b:STEG-8,x:0,turbo:1,med:[300,700,1400]});
SP_SCHNEE.push(
 {id:'s17',name:'Firnflip',t:'Ein Flip über den ersten Kicker',a:175,b:350,x:0,ok:hat(l=>l.fl>0)},
 {id:'s18',name:'Firn-XL',t:'Ein 360 über den grossen Kicker',a:460,b:700,x:0,ok:hat(l=>l.deg>=360&&l.from==='xl')},
 {id:'s19',name:'Dorfsprung',t:'Über den Kicker im Dorf, mit Grab',a:6540,b:6770,x:0,ok:hat(l=>l.gr)},
 {id:'s20',name:'Schlusssprung',t:'Ein Flip über den letzten grossen Kicker',a:6830,b:7060,x:0,ok:hat(l=>l.fl>0)});
SP_STADT.splice(11,0,
 {id:'k13',name:'Höhenflug',t:'Ein 360 über die grosse Rampe',a:450,b:670,x:0,ok:hat(l=>l.deg>=360)},
 {id:'k14',name:'Containerflip',t:'Zwei Kickflips hintereinander',a:2270,b:2560,x:4,ok:s=>s.log.filter(l=>l.bf).length>=2},
 {id:'k15',name:'Hafenrampe',t:'Kickflip über die grosse Rampe am Hafen',a:2370,b:2600,x:-24,ok:hat(l=>l.bf&&l.T>.8)});
SP_WAKE.push(
 {id:'a7',name:'Grosse Rampe',t:'Ein Flip über die grosse Rampe',a:820,b:1020,x:0,ok:hat(l=>l.fl>0)},
 {id:'a8',name:'Lagunen-Grab',t:'In der Lagune springen und greifen',a:1950,b:2150,x:0,ok:hat(l=>l.gr)},
 {id:'a9',name:'Doppelpack',t:'Zwei Sprünge hintereinander stehen',a:2100,b:2440,x:0,ok:s=>s.log.filter(l=>l.T>.6).length>=2&&!s.falls});
SP_WILD.push(
 {id:'w13',name:'Kamm-XL',t:'Ein 360 über den grossen Kicker am Kamm',a:760,b:970,x:2,ok:hat(l=>l.deg>=360)},
 {id:'w14',name:'Werkskicker',t:'Ein Flip im Sturmholz',a:3410,b:3630,x:0,ok:hat(l=>l.fl>0)},
 {id:'w15',name:'Flutlichtlinie',t:'Drei Kicker hintereinander stehen',a:4170,b:4650,x:14,ok:s=>s.log.filter(l=>l.from==='m'&&l.T>.6).length>=3&&!s.falls});
SP_FORM.push(
 {id:'f11',name:'Steilwand',t:'Senkrecht hinauf, mit Grab',a:2890,b:3090,x:4,ok:hat(l=>l.gr)},
 {id:'f12',name:'Lange Rampe',t:'Ein 360 über die lange Rampe',a:2910,b:3140,x:-46,ok:hat(l=>l.deg>=360)},
 {id:'f13',name:'Kraterkette',t:'Dreimal von den Kratern abheben',a:960,b:1340,x:0,ok:s=>luft(s,3)});
SP_AARE.push(
 {id:'c7',name:'Rechter Arm',t:'Über die erste Rampe und stehen',a:22,b:170,x:0,ok:hat(l=>l.T>.6)},
 {id:'c8',name:'Vor dem Inseli',t:'Ein Flip über die letzte grosse Rampe',a:820,b:1015,x:6,ok:hat(l=>l.fl>0)},
 {id:'c10',name:'Kraftwerk: Start',t:'Über die erste Rampe und stehen',a:1288,b:1480,x:0,ok:hat(l=>l.T>.8)},
 {id:'c9',name:'Kraftwerk: Kanalmitte',t:'Dreissig Meter grinden, auf mehreren Slidern',a:1420,b:1760,x:-12,ok:s=>s.log.filter(l=>l.from==='grind').reduce((a,l)=>a+l.m,0)>=30});
// ---- Tore, Uhr und Geist ----
function funStart(s){s.gi=0;s.miss=0;s.rt=0;s.rec=[];if(typeof CFG!=='undefined'){if(CFG.hand>0){if(CFG.spinB===undefined)CFG.spinB=CFG.spin;CFG.spin=1;HAND.nul=8;HAND.z=HAND.zt=HAND.zr=0;yaw=yawZero;haveYaw=true}else if(CFG.spinB!==undefined){CFG.spin=CFG.spinB;delete CFG.spinB}}const T=PARKTORE[WE];if(T)s.gates=T.filter(q=>q.d>s.d+20&&q.d<s.ende).map(q=>Object.assign({},q));
 if(s.E.zeit&&!s.E.session){let g=null;try{g=JSON.parse(localStorage.getItem('kf91_geist_'+s.E.id))}catch(e){}if(g&&g.p&&g.p.length>4)s.opp=[{k:'hase',geist:g.p,x:g.p[0][1],d:g.p[0][0],v:0,vx:0,f:1,ph:0}]}}
function funTick(s,dt){if(s.count>0||mode!=='play')return;handTick(s,dt);s.rt+=dt;if(s.E.zeit&&s.rt>=s.rec.length*.2)s.rec.push([Math.round(s.d*10)/10,Math.round(s.x*10)/10])}
function geistTick(o,s){const G=o.geist,q=s.rt/.2,i=Math.min(G.length-2,Math.floor(q)),f=Math.min(1,q-i),A=G[i],B=G[i+1];o.d=A[0]+(B[0]-A[0])*f;o.x=A[1]+(B[1]-A[1])*f;o.v=(B[0]-A[0])/.2;o.vx=(B[1]-A[1])/.2}
function funEnde(s,m,txt,titel){const E=s.E;if(!E.zeit||E.session)return[m,txt,titel];const z=Math.round((s.rt+2*s.miss)*10)/10,k=E.id+'_t',alt=SAVE.best[k]||0;
 m=E.zeit.filter(q=>z<=q).length;titel=m?['','Bronze','Silber','Gold'][m]:'Im Ziel';
 txt=z.toFixed(1)+' Sekunden'+(s.miss?', davon '+2*s.miss+' Strafe für '+s.miss+(s.miss===1?' verpasstes Tor':' verpasste Tore'):', alle Tore')+(alt?(z<alt?' · neue Bestzeit, vorher '+alt.toFixed(1):' · Bestzeit '+alt.toFixed(1)):'')+(m<3?' · '+['Bronze','Silber','Gold'][m]+' unter '+E.zeit[m]:'');
 if(m>(SAVE.med[E.id]||0))SAVE.med[E.id]=m;if(!alt||z<alt){SAVE.best[k]=z;try{localStorage.setItem('kf91_geist_'+E.id,JSON.stringify({t:z,p:s.rec}))}catch(e){}}
 return[m,txt,titel]}
// ---- Spielen in der Hand (Wunsch Nero 26.12.2026): Handy quer vor sich halten, auch im Liegen. Lenken durch Kippen wie ein Lenkrad oder mit den Daumen, Springen und Tricks über Knöpfe ----
const HAND={deg:0,nul:8,p0:null,t0:0,k:0};
// Kippen in der Hand. Aufrecht gehalten oder auf der Seite liegend zählt die Drehung wie am Lenkrad, flach über dem Gesicht (auf dem Rücken liegend) das Kippen wie bei einem Tablett: rechte Seite tiefer = nach rechts.
// Die Haltung beim Start ist «geradeaus» (HAND.nul). Das Vorzeichen ist auf iPhone und Android dasselbe, weil beide Achsen zusammen kehren.
function handMot(e){const a=e.accelerationIncludingGravity;if(!a||a.x==null)return;const m=Math.hypot(a.x,a.y),g=Math.hypot(m,a.z||0);if(g<3)return;
 const ow=typeof window.orientation==='number'?window.orientation:90;if(Math.abs(a.x)>3.5&&Math.abs(a.x)>Math.abs(a.y)){const q=Math.sign(a.x);if(q!==HAND.k||ow!==HAND.ow){HAND.k=q;HAND.ow=ow;try{localStorage.setItem('kf91_handk'+ow,q)}catch(x){}}}if(ow!==HAND.ow){HAND.ow=ow;let q=0;try{q=+localStorage.getItem('kf91_handk'+ow)||0}catch(x){}HAND.k=q}let k=HAND.k;
 if(!k){const o=typeof window.orientation==='number'?window.orientation:90,ios=/iP(hone|ad|od)|Macintosh/.test(navigator.userAgent);k=(o===-90?1:-1)*(ios?1:-1)}
 const phi=Math.atan2(a.y,a.x)*57.3;let tr=Math.asin(klem(k*a.y/g,-1,1))*57.3;
 if(HAND.nul>0){HAND.nul--;HAND.p0=m>4.5?phi:null;HAND.t0=Math.abs(tr)>50?0:tr;HAND.deg=0;return}
 if(HAND.p0===null&&m>5.5)HAND.p0=Math.abs(a.x)>Math.abs(a.y)?(a.x>0?0:180):(a.y>0?90:-90);
 let dp=HAND.p0===null?0:phi-HAND.p0;dp-=360*Math.round(dp/360);const wu=HAND.p0===null?0:klem((m-3)/3,0,1),w=klem(wu*dp+(1-wu)*(tr-HAND.t0),-80,80);HAND.deg+=(w-HAND.deg)*.35}
// Tricks in der Hand, nach dem Muster der Snowboard- und Skate-Spiele fürs Handy (Wunsch Nero 26.12.2026): links ein Stick, rechts Knöpfe. Kippen bleibt zum Lenken.
// Stick am Boden: lenken. Stick in der Luft: links oder rechts halten = drehen, beim Loslassen dreht er auf die nächste halbe Drehung fertig.
// Knopf «Grab» greift bis zur Landung, die Stickrichtung wählt den Griff. Knopf «Flip»: Stick nach vorn = Frontflip, sonst Backflip; auf dem Skateboard dreht das Brett, die Stickrichtung wählt den Flip.
Object.assign(HAND,{jx:0,jy:0,z:0,zt:0,zr:0,alt:0});
function handGrab(){const s=S;if(mode!=='play'||!s||s.count>0||!s.air||s.trickGrab)return;const x=HAND.jx,y=HAND.jy,w=.5;
 s.trickGrab=y<-w&&x<-w?'Method':y>w&&x>w?'Stalefish':y<-w?'Nosegrab':y>w?'Tailgrab':x<-w?'Melon':x>w?'Mute':'Indy';s.grabT=0;sfx('kick')}
function handFlip(){const s=S;if(mode!=='play'||!s||s.count>0||!s.air)return;const x=HAND.jx,y=HAND.jy,w=.5;
 if(SB()){const rz=restZeit();if(!s.bf){if(rz>.55)brettFlip(y<-w?'360 Flip':y>w?'Hardflip':x<-w?'Heelflip':x>w?'Varial Flip':'Kickflip')}else if(s.bf.t<s.bf.D&&s.bf.m<3&&rz>s.bf.D-s.bf.t+.5){s.bf.m++;s.bf.D+=.42;sfx('kick')}return}
 if(s.flips>=maxFlips()){toast(maxFlips()>3?'Mehr geht nicht':'Mehr Flips mit dem nächsten Stern');return}
 if(restZeit()<(s.flips-(s.flipP||0)+1)*flipDauer()*.94){toast('Zu wenig Höhe für den Flip');return}
 if(!s.flips)s.flipDir=y<-w?1:-1;s.flips++;sfx('kick')}
function handTick(s,dt){const H=HAND;if(!CFG.hand)return;haveYaw=true;const R=430*dt;
 if(s.air&&s.airT>.06&&Math.abs(H.jx)>.6&&Math.abs(H.jy)<.75){H.zr=Math.sign(H.jx);H.zt=H.z+H.zr*90}
 else if(H.zr){const q=H.z/180;H.zt=(H.zr>0?Math.ceil(q-.14):Math.floor(q+.14))*180;H.zr=0}
 const d=klem(H.zt-H.z,-R,R);H.z+=d;yaw-=d*CFG.dir}
if(typeof document!=='undefined'&&document.body){
 const st=document.createElement('style');st.textContent='#handui{position:fixed;left:0;right:0;bottom:0;height:0;z-index:5;display:none;touch-action:none;user-select:none;-webkit-user-select:none}#handui button{position:absolute;bottom:18px;width:88px;height:88px;border-radius:50%;border:2px solid rgba(255,255,255,.75);background:rgba(10,20,36,.42);color:#fff;font:700 15px system-ui,sans-serif;padding:0;touch-action:none}#handui button:active{background:rgba(255,210,74,.55)}#handui .hz{position:fixed;left:0;top:76px;bottom:0;width:46%;touch-action:none;display:none}#handui .hj{position:fixed;left:calc(20px + env(safe-area-inset-left));bottom:18px;width:128px;height:128px;border-radius:50%;border:2px solid rgba(255,255,255,.6);background:rgba(10,20,36,.34);touch-action:none}#handui .hj i{position:absolute;left:35px;top:35px;width:58px;height:58px;border-radius:50%;background:rgba(255,255,255,.82);pointer-events:none}#handui .h1{right:calc(18px + env(safe-area-inset-right))}#handui .h2{right:calc(116px + env(safe-area-inset-right));bottom:58px;width:76px;height:76px}#handui .h3{right:calc(58px + env(safe-area-inset-right));bottom:116px;width:76px;height:76px}#handui .hm{left:auto;right:calc(18px + env(safe-area-inset-right));bottom:206px;width:64px;height:38px;border-radius:19px;font-size:13px}';document.head.appendChild(st);
 const U=document.createElement('div');U.id='handui';U.innerHTML='<div class="hz"></div><div class="hj" aria-label="Stick"><i></i></div><button class="hm">Mitte</button><button class="h1">Sprung</button><button class="h2">Grab</button><button class="h3">Flip</button>';document.body.appendChild(U);
 const B=c=>U.querySelector('.'+c),ab=(el,f)=>{el.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();f()});el.addEventListener('touchstart',e=>{e.preventDefault();e.stopPropagation()},{passive:false})};
 {const J=B('hj'),K=J.firstChild,Z=B('hz');let id=null,cx=0,cy=0;
  const setz=e=>{let x=(e.clientX-cx)/46,y=(e.clientY-cy)/46;const m=Math.hypot(x,y);if(m>1){x/=m;y/=m}HAND.jx=x;HAND.jy=y;keyTilt=x;K.style.transform='translate('+x*46+'px,'+y*46+'px)'},
   los=e=>{if(e.pointerId!==id)return;id=null;HAND.jx=HAND.jy=0;keyTilt=0;K.style.transform='';J.style.left=J.style.top=J.style.bottom=''},
   an=(el,frei)=>{el.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();if(id!==null)return;id=e.pointerId;try{el.setPointerCapture(id)}catch(x){}
     if(frei){cx=e.clientX;cy=e.clientY;J.style.left=cx-64+'px';J.style.top=cy-64+'px';J.style.bottom='auto'}else{const r=J.getBoundingClientRect();cx=r.left+r.width/2;cy=r.top+r.height/2}setz(e)});
    el.addEventListener('pointermove',e=>{if(e.pointerId===id)setz(e)});el.addEventListener('pointerup',los);el.addEventListener('pointercancel',los);el.addEventListener('touchstart',e=>{e.preventDefault();e.stopPropagation()},{passive:false})};
  an(J,0);an(Z,1)}
 ab(B('hm'),()=>{HAND.nul=8});ab(B('h1'),()=>{if(typeof clap==='function')clap()});ab(B('h2'),handGrab);ab(B('h3'),handFlip);
 setInterval(()=>{const an=typeof CFG!=='undefined'&&CFG.hand>0&&typeof mode!=='undefined'&&mode==='play';U.style.display=an?'block':'none';if(an){B('hm').style.display=CFG.hand===1?'block':'none';B('hz').style.display=CFG.stick?'block':'none'}},250)}
// Tageszeit wählbar (Wunsch Nero 26.12.2026): Einstellung «Tageszeit» gilt für alle Welten. 1 = Tag, 2 = Abend, 3 = Nacht mit Vollmond voraus über der Strecke
const ZL=q=>[Object.assign({d:0},q),Object.assign({d:9500},q)];
const ZEITLICHT={1:ZL({o:'#1450a6',m:'#68a4e6',h:'#e8f1f8',f:'#d6e4f0',hs:'#a4c6f4',hg:'#ecf0f6',hi:.95,s:'#fff2de',si:4.8,p:[.5,.6,-.62],n:0}),
 2:ZL({o:'#34448c',m:'#9c84b8',h:'#ffb480',f:'#dcb8ac',hs:'#a09adc',hg:'#c8b2c8',hi:1.05,s:'#ffa864',si:4.6,p:[.6,.17,-.78],n:.12}),
 3:ZL({o:'#050a24',m:'#13235a',h:'#34509a',f:'#2c3c66',hs:'#7c94e4',hg:'#6c7cb0',hi:1.35,s:'#e6ecff',si:3,p:[.12,.42,-.9],n:.85})},ZEITL={};

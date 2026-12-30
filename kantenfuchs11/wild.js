// Kantenfuchs 9.1: zwei weitere Welten (Wunsch Nero 25.12.2026). «Hinterland» = zweiter Berg mit fünf Gebieten, «Kristallgrotte» = geheime Welt hinter versteckten Tunneln.
// Beides eigene Gebiete mit eigenen Namen. Einheiten wie berg.js. WE = Kennung der geladenen Welt.
let WE='schnee';
WELTEN.wild={len:5240,rand:185,oben:2760,park:d=>glatt((d-4160)/60)*(1-glatt((d-5190)/40)),pisteW:()=>140,
 praep:d=>Math.max(glatt((d-4170)/50),.75*glatt((d-1120)/60)*(1-glatt((d-2010)/50))*0),
 zonen:[{id:'grat',name:'Graukamm',a:0,b:1060,sub:'Steile Rippen, Wechten und Felsbänder'},
  {id:'dorf',name:'Leerdorf',a:1060,b:2060,sub:'Ein verlassenes Dorf im Schnee. Über die Dächer.'},
  {id:'holz',name:'Sturmholz',a:2060,b:3110,sub:'Umgestürzte Stämme, Kissen und enge Schneisen'},
  {id:'werk',name:'Altes Werk',a:3110,b:4150,sub:'Container, Rohre und Mauern im Abendlicht'},
  {id:'nacht',name:'Nachtpark',a:4150,b:5240,sub:'Halfpipe und Kicker unter Flutlicht'}],
 gef:[[-80,.05],[0,.12],[50,.33],[980,.33],[1080,.255],[2020,.255],[2100,.29],[3080,.29],[3160,.25],[4100,.25],[4180,.242],[5140,.242],[5220,.1],[5400,.04],[9300,.03]],
 pipes:[{x:-72,a:4230,b:4590,R:11,flach:4.4,tief:7}]};
WELTEN.grotte={len:940,rand:12.5,oben:1900,park:()=>1,pisteW:()=>40,praep:()=>.35,
 zonen:[{id:'grotte',name:'Kristallgrotte',a:0,b:940,sub:'Geheim'}],gef:[[-80,.1],[0,.2],[60,.27],[860,.27],[920,.15],[9300,.1]],pipes:[{x:0,a:-900,b:-880,R:1,flach:.5,tief:1}]};
{const W=weltWahl;weltWahl=w=>{W(w);WE=w}}
const hoehleWand=ax=>{const u=Math.max(0,ax-4.5);return .062*u*u+Math.max(0,ax-12)**2*.12};
const hoehleDach=x=>12.5*Math.sqrt(Math.max(0,1-(x/19)**2));
const grotteY=(x,d)=>grundY(d)+hoehleWand(Math.abs(x))+(vnoise(x/5,d/9)-.5)*.35+formY(x,d);
// ---- Versteckte Tunnel: Eingang (x,d), Ausgang weiter unten (rx,rd) ----
const TUNNEL={schnee:[{x:-178,d:890,rx:-60,rd:1530},{x:176,d:2015,rx:30,rd:2905},{x:-172,d:4860,rx:0,rd:5700}],
 stadt:[{x:-42,d:1372,rx:0,rd:2255},{x:47,d:2560,rx:0,rd:2690}],
 wild:[{x:168,d:960,rx:0,rd:1990},{x:-150,d:2790,rx:0,rd:3170},{x:100,d:3890,rx:14,rd:4170}]};
function tunnelBau(H){(TUNNEL[WE]||[]).forEach((t,i)=>{H.O({t:'tunnel',x:t.x,d:t.d,i0:i,rx:t.rx,rd:t.rd,r:0});H.frei.push([t.x,t.d-75,t.d+14,4.5]);
 // drei Kristalle führen hin, wer genau schaut, sieht sie
 for(let k=0;k<3;k++)H.O({t:'taler',kr:1,x:t.x+(SK?0:Math.sin(k*1.4)*1.2),d:t.d-46+k*13,h:.7})})}
function grotteBau(H){const {kick,rail,welle,O}=H;for(const [x,d,k] of [[7,170,'s'],[-7,215,'s'],[7.5,330,'s'],[-7.5,430,'m'],[7,520,'s'],[-7,610,'s'],[7.5,720,'m'],[-7,835,'s']]){const o=kick(k,x,d,2.4,0,-1);o.q=-Math.sign(x)*4.2;o.sk=-Math.sign(x)*1.3}for(const [x,d] of [[11,150],[-11,290],[11,410],[-11,500],[11,590],[-11,700],[11,800]])welle(x,d,2.2,6,3.2);rail(9.2,250,26,{rh:1.5,col:1});rail(-9.2,655,28,{rh:1.5,col:2});rail(4,820,22,{box:1,rh:.6,col:0});
 kick('s',0,120,3.6,0,-1);for(let i=0;i<5;i++)welle(0,235+i*24,1.5,7,12);kick('m',0,385,3.8,0,-1);rail(0,470,30,{box:1,rh:.7,col:3});kick('s',-3,560,3,0,-1);for(let i=0;i<4;i++)welle(0,640+i*26,1.7,7.5,12);kick('m',0,775,4,0,-1);
 let n=0;const T=(x,d,h)=>{O({t:'taler',kr:1,x:x,d:d,h:h||.6});n++};
 for(let i=0;i<8;i++)T(7*Math.sin(i*.8),40+i*9);for(let i=0;i<3;i++)T(0,140+i*7,3+1.2*Math.sin((i+1)*.8));for(let i=0;i<6;i++)T(i%2?6:-6,240+i*20);for(let i=0;i<4;i++)T(0,405+i*7,4.2);for(let i=0;i<4;i++)T(0,474+i*7,1);for(let i=0;i<10;i++)T(8.5*Math.sin(i*.6),540+i*13);for(let i=0;i<4;i++)T(0,795+i*7,4);for(let i=0;i<3;i++)T((i-1)*4,860+i*3);
 for(const q of [[7.5,175],[-7.5,205],[7,350],[-8,455],[8,520],[-7,690],[7.5,745]])O({t:'fels',eis:1,x:q[0],d:q[1],s:.8});
 KRISTALLE=n}
let KRISTALLE=0;
function wildBau(H){const {kick,rail,welle,tisch,platt,jib,O,F,frei,r,wechte,klippe,band,grat,feld,kissen,spalte}=H,V=VNOM;
 const huette=(x,d,s,k,turm)=>{O({t:'huette',x:x,d:d,s:s,w:x>0?1:-1,k:k,r:8,turm:turm||0});frei.push([x,d-14,d+14,13])},treppe=(x,c,h,l,hw,ge)=>{F({t:'treppe',x:x,c:c,h:h,l:l,a:c-60,b:c+l+1,hw:hw+2,rd:7});O({t:'treppe',x:x,d:c,len:l,h:h,hw:hw,r:0});frei.push([x,c-40,c+l+V*2.4,hw+4]);for(const q of ge)rail(x+q[0],c-9,l+18,{rh:q[1]||.95,col:q[2]||0,dorf:1})};
 frei.push([0,-60,90,60]);
 // ---- Graukamm: Rippen zum Hin- und Herschwingen, dazwischen Rinnen, quer dazu Wechten und Bänder ----
 for(const q of [[-118,120,470,11],[-62,170,560,10],[62,150,520,10],[122,110,480,11],[-90,560,960,12],[-34,640,930,8],[88,590,980,12],[36,700,960,8]])grat(q[0],q[1],q[2],q[3],1.5,24);
 kick('m',0,190,8.5,1);kick('xl',0,430,10.5,1);kick('m',0,655,8,1);kick('xl',2,850,9,1);
 wechte(-150,380,7,30,1.1);wechte(152,420,8,28,1.1);band(-140,690,9,40);band(140,760,10,40);band(-60,1010,7,50);band(62,1030,7,50);
 for(let i=0;i<4;i++)welle(0,300+i*28,2.2,8.4,16);
 // ---- Leerdorf: Dachlinien links und rechts, in der Gasse Treppen und Geländer ----
 for(const [x,d0] of [[-34,1130],[36,1190]])for(let i=0;i<4;i++){const d=d0+i*(96+V*6);if(i%2)platt('scheune',x,d,22,4.2,2.4,3,{rampe:1});else{kick('m',x,d-2,5.5,0,-1);platt('scheune',x,d-2+12+V*.55,20,3.8,4.2,3.1)}}
 treppe(0,1260,3.4,10,8,[[-5,.95,2],[0,.9,1],[5,.95,2]]);tisch('m',0,1340,7);treppe(0,1520,4.4,13,9,[[-6,.95,2],[0,1,0],[6,.95,2]]);kick('xl',0,1640,8.5,0,0);treppe(0,1850,3.8,11,8,[[-5,.95,1],[5,.95,1]]);
 for(const [x,d] of [[-19,1140],[19,1420],[-19,1600],[19,1760],[-19,1930]])platt('mauer',x,d,34,1.1,1.1,.8,{rampe:1});rail(15,1150,32,{holz:1,rb:1,rh:.7});rail(-14,1420,34,{col:3});rail(15,1590,30,{box:1,rh:1,col:0});rail(-14,1770,36,{pf:[[0,.9],[.4,.9],[.6,1.5],[1,1.5]],col:1});
 for(let i=0;i<24;i++){const sd=i%2?1:-1;huette(sd*(62+r()*62),1110+i*37+r()*10,.95+r()*.6,i)}huette(-104,1560,1.2,99,1);
 for(let i=0;i<14;i++)O({t:'lampe',x:(i%2?1:-1)*24,d:1120+i*62});for(const q of [[22,1300],[-23,1480],[23,1690],[-22,1880]]){O({t:'auto',x:q[0],d:q[1],r:3});frei.push([q[0],q[1]-6,q[1]+6,5])}
 // ---- Sturmholz: vier Schneisen, lange Stämme, Kissenfelder ----
 const pf=[[-120,.024,1],[-46,.029,2],[46,.026,4],[118,.022,0]],pX=(p,d)=>p[0]+9*Math.sin(d*p[1]+p[2]);
 [[1,2130,34],[2,2170,30],[0,2230,36],[3,2210,34],[1,2330,40],[2,2390,34],[0,2440,34],[3,2470,40],[1,2560,34],[2,2620,44],[0,2650,34],[3,2690,34],[1,2790,40],[2,2850,34],[3,2900,40],[0,2880,34],[1,2990,34]].forEach((q,i)=>rail(pX(pf[q[0]],q[1]+q[2]/2),q[1],q[2],{holz:1,rb:i%3===1?1.2:0,rh:.8}));
 [[1,2250],[2,2300],[0,2350],[3,2360],[1,2480],[2,2540],[3,2600],[1,2700],[2,2770],[1,2910],[2,2960]].forEach((q,i)=>kick(i%4===3?'m':'s',pX(pf[q[0]],q[1]+8),q[1],i%4===3?7:5.5,1));
 kissen(0,2110,5,2.4);kissen(0,2470,5,2.6);kissen(0,2830,5,2.4);feld(-84,2140,3,6,2.3);feld(84,2380,3,6,2.5);feld(-84,2560,3,6,2.6);feld(84,2760,3,6,2.4);band(-160,2420,8,22);band(160,2660,9,22);
 // ---- Altes Werk ----
 kick('m',0,3180,7,0,-1);platt('container',0,3180+12+V*.62,38,1.7,3,3,{n:3});platt('container',-30,3170,26,1.7,2.7,2.7,{n:2,rampe:1});rail(-30,3215,40,{col:1});rail(28,3170,60,{col:3,pf:[[0,.8],[.2,.8],[.35,1.6],[.6,1.6],[.8,.9],[1,.9]]});
 treppe(0,3400,4.2,12,9,[[-6,.95,2],[0,1,3],[6,.95,2]]);platt('mauer',-28,3380,44,1.2,1.2,1,{rampe:1});jib(28,3370,34,{box:1,rh:1.2,col:0});tisch('xl',0,3500,8.5);
 platt('container',-28,3520,38,1.7,2.7,2.7,{n:3,rampe:1});rail(-28,3585,44,{col:2});kick('m',28,3510,5.5,0,-1);platt('scheune',28,3510+12+V*.55,24,4,4.3,3.2);tisch('m',0,3690,7.5);
 kick('m',-26,3730,5.5,0,-1);platt('container',-26,3730+12+V*.62,26,1.7,3,2.4,{n:2});rail(26,3680,70,{col:0,rh:1.1});platt('mauer',26,3800,44,1.2,1.2,.9,{rampe:1});treppe(0,3880,4.6,14,9,[[-6,.95,0],[0,1,1],[6,.95,0]]);jib(-26,3880,34,{col:3});tisch('m',2,3990,7.5);rail(-26,3990,50,{box:1,rh:1,col:1});
 for(const q of [['stapel',-62,3190],['stapel',60,3260],['katze',62,3420],['bus',-60,3470],['stapel',-64,3640],['stapel',62,3680],['katze',-60,3860],['stapel',64,3980],['bus',60,3600]]){O({t:q[0],x:q[1],d:q[2],r:4});frei.push([q[1],q[2]-12,q[2]+12,9])}for(let i=0;i<9;i++)O({t:'mast',x:(i%2?1:-1)*48,d:3170+i*112,w:i%2?1:-1,r:0});
 frei.push([0,3110,4150,40]);
 // ---- Nachtpark: Pipe links, daneben Jibs, zwei Kickerlinien, unten der Schlusssprung ----
 frei.push([0,4150,5240,150]);{const sp=60+V*6;for(let d=4240;d+12+V*3.4<4960;d+=sp)tisch('m',14,d,7.5)}{const sp=84+V*8;for(let d=4260;d+19+V*4.6<4960;d+=sp)tisch('xl',54,d,8.5)}
 {const re=48+V*2.3,A=[(x,d,c)=>rail(x,d,26,{col:c}),(x,d,c)=>platt('container',x,d+4,13,1.5,2.7,2.7,{n:1,rampe:1}),(x,d,c)=>jib(x,d,28,{col:c,pf:[[0,1.3],[.3,1.3],[.55,.7],[1,.7]]}),(x,d,c)=>rail(x,d,24,{col:c,rb:1.25,rh:.65}),(x,d,c)=>rail(x,d,24,{box:1,rh:1,col:c})];let n=0;for(let d=4250;d<4940-V*2;d+=re,n++)[-22,-38].forEach((x,i)=>A[(n*2+i*3)%5](x,d+i*8,(n+i)%4))}
 tisch('m',-72,4680,7.5);for(let i=0;i<4;i++)welle(-72,4850+i*31,2.4,8.7,13);tisch('xl',0,4990,11);tisch('xl',-40,4990,8.5);tisch('m',40,4995,8);
 for(let i=0;i<14;i++)O({t:'mast',x:(i%2?92:-100),d:4190+i*72,w:i%2?1:-1,r:0});for(let i=0;i<10;i++)O({t:'fahne',x:i%2?84:-93,d:4210+i*96,w:i%2?1:-1,k:i});O({t:'katze',x:96,d:4600,r:4});
 // ---- Wald und Felsen ----
 tunnelBau(H);
 const R=BERG.rand,ok=(x,d,m)=>{for(const f of frei)if(d>f[1]&&d<f[2]&&Math.abs(x-f[0])<f[3]+(m||0))return false;return true};
 const dichte=(x,d)=>{const ax=Math.abs(x),n=vnoise(x/38+50,d/44+9);if(d<700)return ax>R?.014:.005;if(d<1060)return n>.6?.07:.02;if(d<2060)return ax>R?.2:ax>44?.05+.12*n:0;if(d<3110)return .24+.36*n;if(d<4150)return ax>52?.16+.3*n:0;return ax>150?.1+.3*n:ax>112?.05:0};
 for(let d=-50;d<BERG.len+380;d+=8)for(let x=-R-120;x<R+120;x+=8){const X=x+r()*8,D=d+r()*8,q=r();if(q>dichte(X,D)||!ok(X,D,.6))continue;if(D>2060&&D<3110&&(pf.some(p=>Math.abs(X-pX(p,D))<5.6)||Math.abs(X)<6))continue;
  const fels=D<1060&&r()<.9;O(fels?{t:'fels',x:X,d:D,s:(Math.abs(X)>R?1.8:1)*(.7+r()*1.2)}:{t:'baum',x:X,d:D,s:.85+r()*.9,k:Math.floor(r()*3)})}}
// ---- Sessions ----
const EV_WILD=[{id:'wsession',name:'Session',sub:'Ein Spot, eine Aufgabe. Danach geht es von selbst weiter.',session:true},
 {id:'frei',name:'Freeride',sub:'Das ganze Hinterland gehört dir. Start wählen.',a:12,x:0},
 {id:'wline',name:'Die wilde Line',sub:'Vom Graukamm bis unters Flutlicht. Jeder Trick zählt.',a:12,x:0,med:[600,1400,2800]}];
const SP_WILD=[
 {id:'w1',name:'Kammsprung',t:'Den Kicker am Grat springen und stehen',a:95,b:340,x:0,ok:hat1(l=>l.T>.8)},
 {id:'w2',name:'Der Abgrund',t:'Mit einem Flip vom grossen Kamm',a:340,b:560,x:0,ok:hat1(l=>l.fl>0)},
 {id:'w3',name:'Rechtes Band',t:'Über das Felsband droppen und stehen',a:640,b:900,x:128,ok:hat1(l=>l.T>.9)},
 {id:'w4',name:'Dachlinie',t:'Zwei Dächer hintereinander',a:1050,b:1420,x:-34,ok:s=>(s.daecher?s.daecher.size:0)>=2},
 {id:'w5',name:'Dorfgeländer',t:'Zehn Meter mit Press aufs Geländer',a:1190,b:1320,x:0,ok:hat1(l=>l.m>=10&&l.press)},
 {id:'w6',name:'Gassensprung',t:'Einen Grab über die Gasse',a:1585,b:1800,x:0,ok:hat1(l=>l.gr&&l.from==='xl')},
 {id:'w7',name:'Kissenschlacht',t:'Drei Absätze hintereinander, ohne Sturz',a:2070,b:2290,x:0,ok:s=>s.log.filter(l=>l.from==='roll').length>=3},
 {id:'w8',name:'Sturmstamm',t:'Achtzehn Meter auf dem Stamm',a:2285,b:2385,x:'rail2330',ok:hat1(l=>l.m>=18)},
 {id:'w9',name:'Containerzug',t:'Auf die Container und hinten hinunter',a:3130,b:3290,x:0,ok:s=>s.log.some(l=>l.pl==='container')&&s.log.length>1},
 {id:'w10',name:'Langes Rohr',t:'Dreissig Meter auf dem Rohr',a:3640,b:3770,x:26,ok:hat1(l=>l.m>=30)},
 {id:'w11',name:'Nachtpipe',t:'Drei Sprünge über die Kante',a:4214,b:4606,x:-72,ok:s=>s.log.filter(l=>l.from==='pipe').length>=3},
 {id:'w12',name:'Schlusssprung',t:'Ein Flip mit Drehung oder Grab auf dem letzten Kicker',a:4930,b:5160,x:0,ok:hat1(l=>l.fl>0&&(l.deg>=180||l.gr))}];
function hat1(f){return s=>s.log.some(f)}
const EV_GROTTE=[{id:'gsession',name:'Session',session:true},{id:'frei',name:'Kristallgrotte',sub:'',a:12,x:0}],SP_GROTTE=[{id:'g1',name:'Kristallgrotte',t:'Alle Kristalle',a:12,b:900,x:0,ok:()=>true}];
// ---- Durch den Tunnel und wieder hinaus ----
let RUECK=null,TUN=null;const geheimNr=(w,i)=>w+i;
function tunnelTick(dt){const s=S;if(TUN){TUN.t+=dt;if(!TUN.fertig&&TUN.t>=.32){TUN.fertig=1;TUN.f();}else if(TUN.t>.9)TUN=null;return}
 if(WE==='grotte'){if(s.d>=BERG.len-70&&!s.air)TUN={t:0,f:raus};return}
 if(s.E.session)return;for(const o of TUNNEL[WE]||[])if(s.d>=o.d&&s.d<o.d+2.5&&Math.abs(s.x-o.x)<3.6&&s.y<bergY(o.x,o.d)+4.5){const i=TUNNEL[WE].indexOf(o);TUN={t:0,f:()=>rein(o,i)};sfx('win');return}}
// Welt wechseln, ohne die Fahrt neu zu beginnen: Punkte, Zeit und Ausrichtung bleiben
function fahrtNach(w,d,x,halt){const a=S,z=yawZero,h=headZero;weltSetzen(w);start(1,d);yawZero=z;headZero=h;const b=S;b.x=x;b.y=surf(x,d);b.v=b.v2=Math.max(10,a.v2||10);b.count=0;b.safe=2;for(const k of halt)b[k]=a[k];return b}
const HALT=['score','namen','log','falls','fz','best','bestN','stilB','maxAir','film','t'];
function rein(o,i){const k=geheimNr(WE,i),neu=!(SAVE.geheim||{})[k];RUECK={sk:SK,wa:WA(),sb:SB(),w:WE,ev:S.ev,E:S.E,ende:S.ende,at:S.at,weg:S.weg,o:o,d0:S.d0};SAVE.geheim=SAVE.geheim||{};SAVE.geheim[k]=1;const s=fahrtNach('grotte',14,0,HALT);s.kr=0;s.zT=0;sichern();toast(neu?'Geheimgang entdeckt!':'Kristallgrotte',true)}
function raus(){const R=RUECK,kr=S.kr||0;if(!R)return menu();const alle=kr>=KRISTALLE;const s=fahrtNach(R.w,R.o.rd,R.o.rx,HALT);s.ev=R.ev;s.E=R.E;s.ende=R.ende;s.at=R.at;s.weg=R.weg;s.d0=R.d0;if(alle)s.score+=300;SAVE.kristalle=Math.max(SAVE.kristalle||0,kr);sichern();RUECK=null;sfx('win');toast(alle?'Alle Kristalle! 300 Punkte extra':kr+' von '+KRISTALLE+' Kristallen',true)}
function geheimText(){const w=WELT,n=(TUNNEL[w]||[]).length,k=(TUNNEL[w]||[]).filter((o,i)=>(SAVE.geheim||{})[geheimNr(w,i)]).length;return n?' Geheimgänge gefunden: '+k+' von '+n+'.':''}

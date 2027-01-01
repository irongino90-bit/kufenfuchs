// Punkt auf dem Schirm in Spielkoordinaten: das Bild kann gedreht sein (Bildformat fest)
function HXY(e){const R=document.getElementById('root'),m=/matrix\(([^)]+)\)/.exec(getComputedStyle(R).transform),M=m?m[1].split(',').map(Number):[1,0],x=e.clientX-innerWidth/2,y=e.clientY-innerHeight/2;return[x*M[0]+y*M[1]+R.clientWidth/2,-x*M[1]+y*M[0]+R.clientHeight/2]}
// Kantenfuchs 9.1: vier neue Schneewelten, Fun-Levels und mehr Spots (Wunsch Nero 26.12.2026: das Spiel gross machen, moderne Parks, anspruchsvolles Gelände, verschiedene Stimmungen und Schwierigkeiten, Banked Slalom mit Geist).
// Eigener Aufbau, eigene Namen. Geladen nach spiel.js.
// Neue Kickerformen: l = zwischen mittel und gross, pro = langer Profi-Tisch, xxl = Big Air
// pop = kurzer, steiler Booter (hoch statt weit), weit = langer, flacher Absprung für Gaps und Step-downs, seite = kleiner Sidehit am Pistenrand
Object.assign(KICK,{pop:{dep:10,top:3.6,vh:[5.8,8.4]},weit:{dep:21,top:4.2,vh:[3.6,6.2]},seite:{dep:7,top:1.9,vh:[3.2,4.6]}});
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
// ---- Drei weitere Schneewelten (Wunsch Nero 26.12.2026: Gelände, das selber spielt, Kicker in vielen Formen; Vorbild sind die offenen Berge und Parks der grossen Snowboard-Spiele). Eigener Aufbau, eigene Namen. ----
PARKS.kar={name:'Eiskar',unter:'Eiskar. Ein ganzer Berg ohne Piste: Wechten und Step-downs am Gipfel, drei Rinnen, Sprünge über Gletscherspalten, Kissenfelder, Lärchenwald und unten zwei grosse Tische.',licht:[
 {d:0,o:'#0b3a94',m:'#4f92e4',h:'#d6e8fa',f:'#cfe0f4',hs:'#9cc4fa',hg:'#e8f0fa',hi:.95,s:'#fff6e6',si:5,p:[.42,.66,-.62],n:0},
 {d:1600,o:'#0e44a0',m:'#5c9ce8',h:'#deecfa',f:'#d2e2f4',hs:'#a0c6f8',hg:'#eaf1f9',hi:.95,s:'#fff4e0',si:4.9,p:[.5,.58,-.64],n:0},
 {d:3500,o:'#1c52a6',m:'#74a8e2',h:'#f0ecdc',f:'#dae4ea',hs:'#a6c4ee',hg:'#eeeeea',hi:.95,s:'#ffeccc',si:4.8,p:[.58,.44,-.68],n:0},
 {d:5200,o:'#2a5ca6',m:'#8ab0dc',h:'#f8e2c4',f:'#e0dcd8',hs:'#aac2e8',hg:'#eee6e0',hi:.96,s:'#ffdeae',si:4.8,p:[.64,.32,-.7],n:0}]};
PARKS.arena={name:'Arena',unter:'Arena. Ein Slopestyle-Kurs wie am Wettkampf: drei Rail-Decks, dann drei Sprung-Decks, auf jedem Deck drei verschiedene Wege. Hüften, Step-up, Booter, Knuckle, Big Air.',licht:[
 {d:0,o:'#2f5ea2',m:'#86aeda',h:'#f6e4c8',f:'#e0dcd6',hs:'#aac0e4',hg:'#eee6e0',hi:.96,s:'#ffdcaa',si:4.8,p:[.66,.34,-.66],n:0},
 {d:900,o:'#36509a',m:'#9690c4',h:'#ffc090',f:'#dec0b2',hs:'#a4a0e0',hg:'#d0b8c8',hi:1.02,s:'#ffb672',si:4.8,p:[.7,.24,-.67],n:.04},
 {d:1750,o:'#333c86',m:'#8a6eb0',h:'#ffa070',f:'#c8a0a4',hs:'#9c96de',hg:'#baa4c4',hi:1.08,s:'#ffa060',si:4.2,p:[.73,.16,-.66],n:.16}]};
PARKS.welle={name:'Wellental',unter:'Wellental. Alles fliesst: Pumpwellen, eine Rinne mit Steilwänden, drei Halfpipes hintereinander, Vulkane und ein Grat mit Hüften nach beiden Seiten.',licht:[
 {d:0,o:'#1a56aa',m:'#72aae6',h:'#eaf2f8',f:'#d8e6f0',hs:'#a6c8f4',hg:'#eef0f4',hi:.95,s:'#fff0d8',si:4.7,p:[-.5,.52,-.7],n:0},
 {d:1400,o:'#2c5aa6',m:'#8ab0e0',h:'#fbe4d0',f:'#e4dcdc',hs:'#b0c2e8',hg:'#f0e6e4',hi:.97,s:'#ffdcb6',si:4.6,p:[-.58,.36,-.72],n:0},
 {d:3000,o:'#3a4a92',m:'#a688bc',h:'#ffb690',f:'#e0bcb6',hs:'#a89ce0',hg:'#d0b4c8',hi:1.04,s:'#ffae74',si:4.5,p:[-.66,.2,-.72],n:.06}]};
WELTEN.kar={len:5200,rand:185,oben:3180,park:d=>glatt((d-4520)/60),pisteW:()=>150,praep:d=>.9*glatt((d-4520)/60),
 zonen:[{id:'gipfel2',name:'Gipfelflanke',a:0,b:700,sub:'Wechten, Klippen und Step-downs: abspringen und tief landen'},
  {id:'rinnen',name:'Drei Rinnen',a:700,b:1600,sub:'Links, Mitte oder rechts: jede Rinne hat ihre eigenen Kicker'},
  {id:'bruch',name:'Eisbruch',a:1600,b:2500,sub:'Gletscherspalten, davor ein Absprung. Wer bremst, verliert'},
  {id:'kissen',name:'Kissenfelder',a:2500,b:3500,sub:'Verschneite Blöcke, Felsbänder, Stämme zum Rutschen'},
  {id:'laerchen',name:'Lärchenwald',a:3500,b:4500,sub:'Drei Schneisen: Naturpipe, Schlangenrinne, Waldkicker'},
  {id:'tal',name:'Talboden',a:4500,b:5200,sub:'Profi-Tisch, Big Air, Hüfte und Step-up'}],
 gef:[[-80,.05],[0,.14],[40,.44],[700,.46],[1600,.42],[2500,.38],[3500,.32],[4500,.26],[5060,.25],[5150,.1],[5400,.04],[9300,.03]],
 pipes:[{x:-82,a:3620,b:4010,R:11,flach:4,tief:6}]};
WELTEN.arena={len:1750,rand:102,oben:2420,park:()=>1,pisteW:()=>90,praep:d=>.94*glatt((d-20)/40),
 zonen:[{id:'rails',name:'Rail-Decks',a:0,b:690,sub:'Drei Decks, fünf Wege: Knick, Regenbogen, Container, Röhre'},
  {id:'jumps',name:'Sprung-Decks',a:690,b:1300,sub:'Hüften, Step-up, Profi-Tisch, Booter, Knuckle und Big Air'},
  {id:'ziel2',name:'Zielraum',a:1300,b:1750,sub:'Steilwände links und rechts, dann der Zielsprung'}],
 gef:[[-80,.05],[0,.1],[40,.245],[1620,.245],[1700,.1],[1950,.04],[9300,.03]],pipes:[{x:0,a:-900,b:-880,R:1,flach:.5,tief:1}]};
WELTEN.welle={len:3000,rand:116,oben:2540,park:()=>1,pisteW:()=>100,praep:d=>.92*glatt((d-20)/40),
 zonen:[{id:'pump',name:'Pumpwellen',a:0,b:600,sub:'Welle um Welle, links doppelt, rechts dreifach, am Rand Sidehits'},
  {id:'schlange',name:'Schlangenrinne',a:600,b:1400,sub:'Unten in der Rinne von Steilwand zu Steilwand, oben auf den Schultern Kicker'},
  {id:'pipes3',name:'Dreifachpipe',a:1400,b:2300,sub:'Drei Halfpipes hintereinander: links, rechts, dann die grosse in der Mitte'},
  {id:'vulkan2',name:'Vulkanfeld',a:2300,b:3000,sub:'Krater, ein Grat mit Hüften nach beiden Seiten und der Megakicker'}],
 gef:[[-80,.05],[0,.1],[40,.22],[2880,.22],[2960,.1],[3200,.04],[9300,.03]],
 pipes:[{x:-52,a:1440,b:1680,R:11,flach:4,tief:6},{x:52,a:1740,b:1980,R:11,flach:4,tief:6},{x:0,a:2040,b:2290,R:13,flach:5,tief:7.5}]};
// ---- Schwarzhorn (Wunsch Nero 26.12.2026, 03:12: «topografisch viel anspruchsvoller, mehr Couloirs, alles näher beieinander»). Steile Wand mit gewundenen Couloirs zwischen Felsrippen, Felsstufen, eine tiefe Schlucht, Blockwald. ----
PARKS.horn={name:'Schwarzhorn',unter:'Schwarzhorn. Steil und eng: drei gewundene Couloirs zwischen Felsrippen, Felsstufen über die ganze Wand, eine tiefe Schlucht und ein Wald voller Blöcke. Alle paar Meter kommt etwas.',licht:[
 {d:0,o:'#0a3690',m:'#4a8ee2',h:'#d2e6fa',f:'#c8dcf2',hs:'#98c2fa',hg:'#e6eefa',hi:.95,s:'#fff6e8',si:5,p:[.5,.6,-.62],n:0},
 {d:1750,o:'#1048a2',m:'#62a0e6',h:'#e2eef8',f:'#d4e2f0',hs:'#a2c6f6',hg:'#eaf0f6',hi:.95,s:'#fff0da',si:4.8,p:[.58,.48,-.66],n:0},
 {d:3800,o:'#2a5aa4',m:'#88aede',h:'#f8e0c2',f:'#e0dad6',hs:'#aac2e8',hg:'#eee6e0',hi:.96,s:'#ffdcaa',si:4.8,p:[.66,.3,-.7],n:0}]};
WELTEN.horn={len:3800,rand:150,oben:3340,park:d=>glatt((d-3440)/40),pisteW:()=>120,praep:d=>.9*glatt((d-3440)/40),
 zonen:[{id:'wand',name:'Nordwand',a:0,b:1000,sub:'Drei gewundene Couloirs. Eng, steil, mit Stufen und Kickern'},
  {id:'stufen',name:'Felsstufen',a:1000,b:1750,sub:'Fünf Felsbänder quer durch die Wand: Durchgang suchen oder springen'},
  {id:'schlucht',name:'Schlucht',a:1750,b:2750,sub:'Tief zwischen Felswänden, Kurve um Kurve'},
  {id:'block',name:'Blockwald',a:2750,b:3450,sub:'Blöcke, Kissen, Stämme und zwei kleine Rinnen im Wald'},
  {id:'aus',name:'Auslauf',a:3450,b:3800,sub:'Big Air, Hüfte und Step-up'}],
 gef:[[-80,.05],[0,.16],[40,.54],[1000,.56],[1750,.5],[2750,.42],[3440,.3],[3680,.27],[3760,.1],[4000,.04],[9300,.03]],
 pipes:[{x:0,a:-900,b:-880,R:1,flach:.5,tief:1}],
 // Couloirs: Mitte x, Schwung amp, Wellenlänge wl, Phase ph, Tiefe h, halbe Sohle bw, Wandbreite wd
 cl:[{x:-88,amp:15,wl:240,ph:0,a:70,b:1010,h:17,bw:6.5,wd:11,eng:1},{x:0,amp:19,wl:300,ph:1.5,a:70,b:1010,h:18,bw:7,wd:11,eng:1},{x:90,amp:15,wl:220,ph:3,a:70,b:1010,h:17,bw:6.5,wd:11,eng:1},
  {x:0,amp:40,wl:400,ph:0,a:1740,b:2760,h:24,bw:9,wd:16,eng:.6},{x:112,amp:9,wl:170,ph:1,a:1800,b:2700,h:9,bw:5.5,wd:8,eng:0},
  {x:-58,amp:10,wl:180,ph:0,a:2780,b:3430,h:7,bw:5.5,wd:8,eng:0},{x:60,amp:10,wl:200,ph:2,a:2780,b:3430,h:7,bw:5.5,wd:8,eng:0}]};
function coulX(c,d){return c.x+c.amp*Math.sin((d-c.a)/c.wl*6.2832+c.ph)}
function coulW(w,i,d){return coulX(WELTEN[w].cl[i],d)}
TUNNEL.horn=[];
// ---- Zwei Skate-Welten und zwei Wasserwelten (Wunsch Nero 26.12.2026: je Sportart viele Welten, Vorbild sind die grossen Skate- und Wake-Spiele). Eigener Aufbau, eigene Namen. ----
const SOMMER=[{d:0,o:'#2a6ac0',m:'#7ab4ea',h:'#eaf2f6',f:'#dce8ee',hs:'#b0d0f4',hg:'#e8ecdc',hi:1,s:'#fff2d8',si:4.6,p:[.5,.56,-.66],n:0},{d:9000,o:'#2a6ac0',m:'#7ab4ea',h:'#eaf2f6',f:'#dce8ee',hs:'#b0d0f4',hg:'#e8ecdc',hi:1,s:'#fff2d8',si:4.6,p:[.5,.56,-.66],n:0}];
const ABEND=[{d:0,o:'#34509a',m:'#8a94c8',h:'#ffc89a',f:'#e2c4b4',hs:'#a8a8e0',hg:'#d8c0b8',hi:1.02,s:'#ffbc7c',si:4.6,p:[.66,.24,-.7],n:.03},{d:9000,o:'#2c3a84',m:'#8a6eb0',h:'#ff9e70',f:'#c8a0a4',hs:'#9c96de',hg:'#baa4c4',hi:1.08,s:'#ff9e60',si:4.2,p:[.72,.15,-.68],n:.18}];
PARKS.plaza={name:'Plaza',sport:'Skateboard',unter:'Plaza. Street-Skaten: Treppen mit Handläufen, Ledges und Hubbas, ein flacher Platz für die Technik, Banks und Dächer, zum Schluss der Schulhof mit der grossen Treppe.',licht:SOMMER};
PARKS.beton={name:'Betonwelle',sport:'Skateboard',unter:'Betonwelle. Ein Skatepark aus einem Guss: Pumptrack, Bowls und Hüften, zwei Halfpipes, zum Schluss die Megarampe.',licht:ABEND};
PARKS.kabel={name:'Kabelsee',sport:'Wakeboard',unter:'Kabelsee. Ein grosser Seilpark mit drei Bahnen: Kicker in allen Grössen, lange Slider, ein Wellenfeld und die Big-Air-Bucht.',licht:SOMMER};
PARKS.fjord={name:'Fjord',sport:'Wakeboard',unter:'Fjord. Schmal und wild: hohe Dünung von Anfang bis Ende, Rampen auf den Wellen, Treibholz zum Rutschen, Abendlicht.',licht:ABEND};
const SKW={plaza:(x,d)=>{const ax=Math.abs(x),fl=glatt((d-880)/20)*(1-glatt((d-1120)/20)),pf=(1-glatt((ax-44)/2))*(1-fl),be=Math.max((1-glatt((ax-56)/3))*(1-pf),fl*(1-glatt((ax-56)/3)));return[Math.max(0,1-pf-be),0,pf*(1-fl),Math.min(1,be)]},
 beton:(x,d)=>{const be=1-glatt((Math.abs(x)-58)/3);return[1-be,0,0,be]}};
WAW.kabel=1;WAW.fjord=1;
WELTEN.plaza={len:2500,rand:62,oben:560,zonen:[
  {id:'treppen',name:'Treppenviertel',a:0,b:860,sub:'Vier Treppen mit Handläufen, Hubbas und Ledges'},
  {id:'flach',name:'Flacher Platz',a:860,b:1140,sub:'Kaum Gefälle: Ledges, Manual-Pads, niedrige Rails. Technik statt Tempo'},
  {id:'banks',name:'Banks und Dächer',a:1140,b:1800,sub:'Schrägen, Hüften, Container und zwei Dachgaps'},
  {id:'hof',name:'Schulhof',a:1800,b:2500,sub:'Die grosse Treppe, das lange Rail und die Holzrampe'}],
 gef:[[-80,.04],[0,.1],[40,.175],[850,.175],[900,.075],[1100,.075],[1150,.185],[2380,.185],[2460,.06],[2700,.02],[9300,.02]],pipes:[{x:0,a:-900,b:-880,R:1,flach:.5,tief:1}]};
WELTEN.beton={len:2600,rand:62,oben:520,zonen:[
  {id:'pumpt',name:'Pumptrack',a:0,b:600,sub:'Wellen und Steilkurven aus Beton'},
  {id:'bowls',name:'Bowls',a:600,b:1300,sub:'Schüsseln, Buckel und Hüften nach beiden Seiten'},
  {id:'zweip',name:'Zwei Pipes',a:1300,b:2000,sub:'Halfpipe links, dann Halfpipe rechts, daneben Kicker und Rails'},
  {id:'megar',name:'Megarampe',a:2000,b:2600,sub:'Die grösste Rampe, danach der Big Air'}],
 gef:[[-80,.04],[0,.1],[40,.185],[2480,.185],[2560,.06],[2800,.02],[9300,.02]],pipes:[{x:-32,a:1340,b:1610,R:11,flach:4.4,tief:4.6},{x:32,a:1690,b:1960,R:11,flach:4.4,tief:4.6}]};
WELTEN.kabel={len:3000,rand:31,ufer:34,oben:430,zonen:[
  {id:'steg',name:'Einstieg',a:0,b:500,sub:'Das Seil zieht an: kleine Kicker und Boxen'},
  {id:'bahnen',name:'Drei Bahnen',a:500,b:1500,sub:'Links Slider, Mitte Kicker, rechts beides gemischt'},
  {id:'wfeld',name:'Wellenfeld',a:1500,b:2100,sub:'Hohe Wellen, dazwischen Booter'},
  {id:'bucht2',name:'Big-Air-Bucht',a:2100,b:3000,sub:'Grosse Rampen und die längsten Slider'}],
 gef:[[-80,.012],[0,.015],[2960,.015],[3060,.01],[9300,.005]],pipes:[{x:0,a:-900,b:-880,R:1,flach:.5,tief:1}]};
WELTEN.fjord={len:2800,rand:20,ufer:23,oben:70,zonen:[
  {id:'muend',name:'Mündung',a:0,b:700,sub:'Die Dünung rollt herein'},
  {id:'enge',name:'Enge',a:700,b:1500,sub:'Hohe Wellen, Treibholz und Rampen'},
  {id:'kessel2',name:'Kessel',a:1500,b:2200,sub:'Welle an Welle, darauf Booter'},
  {id:'fall',name:'Hinterer Fjord',a:2200,b:2800,sub:'Die grösste Welle und der Schlusssprung'}],
 gef:[[-80,.012],[0,.015],[2760,.015],[2860,.01],[9300,.005]],pipes:[{x:0,a:-900,b:-880,R:1,flach:.5,tief:1}]};
for(const w of ['plaza','beton','kabel','fjord'])TUNNEL[w]=[];
// ---- Wildspitz (Wunsch Nero 26.12.2026, 03:35: «Big Mountain, über das Ganze ein wilder Park, kürzere Abstände, mehr Täler und Gaps, mehr Rails und Kicker»). Zwei gewundene Täler nebeneinander, dann ein grosses Tal, überall Park. ----
PARKS.spitz={name:'Wildspitz',unter:'Wildspitz. Ein Berg, der ein einziger Park ist: zwei gewundene Täler voller Tische, Rails an den Talrändern, dazwischen ein Grat mit Jibs und Gaps. Unten ein grosses Tal mit den dicken Sprüngen und der Kessel mit dem Big Air.',licht:[
 {d:0,o:'#0c3a94',m:'#5094e4',h:'#d8e8fa',f:'#cee0f4',hs:'#9cc4fa',hg:'#e8f0fa',hi:.95,s:'#fff6e6',si:5,p:[.46,.62,-.63],n:0},
 {d:2300,o:'#164ca4',m:'#6aa2e4',h:'#e8eef4',f:'#d6e2ee',hs:'#a4c4f2',hg:'#ecf0f4',hi:.95,s:'#ffeed4',si:4.8,p:[.56,.46,-.68],n:0},
 {d:4400,o:'#304f9c',m:'#9690c2',h:'#ffbe8e',f:'#dec0b2',hs:'#a4a0e0',hg:'#d0b8c8',hi:1.02,s:'#ffb672',si:4.7,p:[.68,.24,-.69],n:.04}]};
WELTEN.spitz={len:4400,rand:160,oben:3260,park:()=>.75,pisteW:()=>130,praep:(d)=>.5+.42*glatt((d-3700)/40),
 zonen:[{id:'dtal',name:'Doppeltal',a:0,b:1200,sub:'Zwei Täler, in jedem Tisch an Tisch. Rails an den Rändern, Jibs auf dem Grat'},
  {id:'gaps',name:'Gap-Strecke',a:1200,b:2300,sub:'Die Täler werden wilder: Spalten quer, davor Absprünge, dazu Step-downs vom Grat'},
  {id:'gtal',name:'Grosses Tal',a:2300,b:3700,sub:'Ein breites Tal mit den grossen Sprüngen, Hüften an die Talwände, Rails links und rechts'},
  {id:'kessel3',name:'Kessel',a:3700,b:4400,sub:'Big Air, Megakicker, Step-up und sechs Rails'}],
 gef:[[-80,.05],[0,.15],[40,.46],[1500,.46],[3000,.42],[3700,.34],[4000,.3],[4260,.28],[4350,.1],[4600,.04],[9300,.03]],
 pipes:[{x:0,a:-900,b:-880,R:1,flach:.5,tief:1}],
 cl:[{x:-72,amp:22,wl:520,ph:0,a:110,b:2310,h:11,bw:15,wd:20,eng:0},{x:74,amp:22,wl:460,ph:2,a:110,b:2310,h:11,bw:15,wd:20,eng:0},{x:0,amp:34,wl:600,ph:1,a:2350,b:3710,h:13,bw:21,wd:24,eng:0}]};
TUNNEL.spitz=[];
// ---- Zweite Runde Skate und Wasser (Nero 26.12., 03:48: weitermachen bis rund zehn je Sportart) ----
PARKS.kai={name:'Hafenkai',sport:'Skateboard',unter:'Hafenkai. Container als Strassen in der Luft, Laderampen, Gaps von Stapel zu Stapel und die längsten Rails der Stadt.',licht:ABEND};
PARKS.gasse={name:'Steile Gasse',sport:'Skateboard',unter:'Steile Gasse. Eng, schnell und voller Treppen: alle 60 Meter ein Absatz, Handläufe, Mauern und Dachgaps. Bremsen nicht vergessen.',licht:SOMMER};
PARKS.rampen={name:'Rampenwerk',sport:'Skateboard',unter:'Rampenwerk. Nur grosse Sprünge: Megarampen, Big Air, lange Holzrampen und drei Halfpipes.',licht:SOMMER};
PARKS.strom={name:'Wildwasser',sport:'Wakeboard',unter:'Wildwasser. Ein schneller Fluss mit Stromschnellen, Felsen im Wasser, Stufen und Naturkickern.',licht:SOMMER};
PARKS.bojen={name:'Regattasee',sport:'Wakeboard',unter:'Regattasee. Slalom um die Bojen auf Zeit, mit dem Geist deiner besten Fahrt. Danach drei Sprünge.',licht:SOMMER};
PARKS.becken={name:'Hafenbecken',sport:'Wakeboard',unter:'Hafenbecken bei Nacht. Schwimmende Container, die längsten Slider und die grössten Rampen unter Flutlicht.',licht:PARKS.mond.licht};
SKW.kai=(x,d)=>{const ax=Math.abs(x),as=1-glatt((ax-40)/2),be=(1-glatt((ax-60)/3))*(1-as);return[Math.max(0,1-as-be),as,0,be]};
SKW.gasse=(x,d)=>{const pf=1-glatt((Math.abs(x)-30)/2);return[1-pf,0,pf,0]};
SKW.rampen=SKW.beton;
WAW.strom=1;WAW.bojen=1;WAW.becken=1;
WELTEN.kai={len:2400,rand:60,oben:440,zonen:[{id:'tor',name:'Hafentor',a:0,b:600,sub:'Laderampen und die ersten Container'},{id:'stapel',name:'Stapelfeld',a:600,b:1500,sub:'Von Stapel zu Stapel: Containerstrassen und Gaps'},{id:'pier',name:'Pier',a:1500,b:2400,sub:'Lange Rails, grosse Rampen, das letzte Dach'}],
 gef:[[-80,.04],[0,.1],[40,.18],[2280,.18],[2360,.06],[2600,.02],[9300,.02]],pipes:[{x:0,a:-900,b:-880,R:1,flach:.5,tief:1}]};
WELTEN.gasse={len:2200,rand:32,oben:780,zonen:[{id:'ober',name:'Oberstadt',a:0,b:700,sub:'Die ersten Treppen, noch gemütlich'},{id:'eng',name:'Engpass',a:700,b:1500,sub:'Steiler, enger, Treppe an Treppe'},{id:'markt',name:'Marktgasse',a:1500,b:2200,sub:'Dachgaps und die lange Schlusstreppe'}],
 gef:[[-80,.04],[0,.1],[40,.2],[700,.2],[760,.25],[1500,.25],[1560,.21],[2080,.21],[2160,.06],[2400,.02],[9300,.02]],pipes:[{x:0,a:-900,b:-880,R:1,flach:.5,tief:1}]};
WELTEN.rampen={len:2800,rand:62,oben:600,zonen:[{id:'anlauf',name:'Anlauf',a:0,b:500,sub:'Drei Sprünge zum Aufwärmen'},{id:'mega2',name:'Megastrasse',a:500,b:1500,sub:'Megarampe an Megarampe'},{id:'vert',name:'Drei Pipes',a:1500,b:2300,sub:'Drei Halfpipes hintereinander, daneben lange Rampen'},{id:'final',name:'Finale',a:2300,b:2800,sub:'Big Air und der Schlusssprung'}],
 gef:[[-80,.04],[0,.1],[40,.19],[2680,.19],[2760,.06],[3000,.02],[9300,.02]],pipes:[{x:-30,a:1540,b:1760,R:11,flach:4.4,tief:4.6},{x:30,a:1800,b:2020,R:11,flach:4.4,tief:4.6},{x:0,a:2060,b:2280,R:12,flach:4.6,tief:5.2}]};
WELTEN.strom={len:2600,rand:15,ufer:18,oben:520,zonen:[{id:'quelle',name:'Oberlauf',a:0,b:700,sub:'Schnelles Wasser, erste Wellen'},{id:'schnellen',name:'Stromschnellen',a:700,b:1600,sub:'Felsen im Wasser, Stufen und hohe Wellen'},{id:'schl',name:'Klamm',a:1600,b:2600,sub:'Stufe um Stufe, dazwischen Naturkicker'}],
 gef:[[-80,.012],[0,.02],[2560,.02],[2660,.01],[9300,.005]],pipes:[{x:0,a:-900,b:-880,R:1,flach:.5,tief:1}]};
WELTEN.bojen={len:2400,rand:33,ufer:36,oben:430,zonen:[{id:'startb',name:'Startgerade',a:0,b:300,sub:'Anlauf zur ersten Boje'},{id:'slal',name:'Bojenfeld',a:300,b:1900,sub:'Links, rechts, links: eng um jede Boje'},{id:'zielb',name:'Zielbucht',a:1900,b:2400,sub:'Drei Sprünge zum Schluss'}],
 gef:[[-80,.012],[0,.015],[2360,.015],[2460,.01],[9300,.005]],pipes:[{x:0,a:-900,b:-880,R:1,flach:.5,tief:1}]};
WELTEN.becken={len:2700,rand:29,ufer:32,oben:420,zonen:[{id:'einf',name:'Einfahrt',a:0,b:600,sub:'Erste Rampen unter den Kränen'},{id:'pont',name:'Pontons',a:600,b:1600,sub:'Schwimmende Container und lange Slider'},{id:'air2',name:'Flutlicht',a:1600,b:2700,sub:'Megarampen im Scheinwerferlicht'}],
 gef:[[-80,.012],[0,.015],[2660,.015],[2760,.01],[9300,.005]],pipes:[{x:0,a:-900,b:-880,R:1,flach:.5,tief:1}]};
for(const w of ['kai','gasse','rampen','strom','bojen','becken'])TUNNEL[w]=[];
// ---- Freipark (Nero 26.12., 03:56: «Open Map beim Skate»). Erster Schritt, noch keine echte offene Welt: ein breiter, fast flacher Park mit fünf Bahnen, in dem man selber Tempo machen muss (Pushen, Tic-Tac) und der im Kreis läuft: unten angekommen geht es oben weiter. ----
PARKS.frei={name:'Freipark',sport:'Skateboard',unter:'Freipark. Breit, fast flach und ohne Ende: fünf Bahnen voller Ledges, niedriger Rails, Pads, Bowls und kleiner Rampen. Tempo machst du selber: Push-Knopf oder schnell links-rechts lenken. Unten angekommen geht es oben weiter.',licht:SOMMER};
SKW.frei=(x,d)=>{const ax=Math.abs(x),be=1-glatt((ax-92)/3),pf=be*(.5+.5*Math.sin(d/55))*(1-glatt((ax-40)/6));return[1-be,0,Math.max(0,pf)*.6,be*(1-Math.max(0,pf)*.6)]};
WELTEN.frei={len:1500,rand:96,oben:410,runde:1,zonen:[{id:'p1',name:'Ledge-Platz',a:0,b:340,sub:'Ledges, Pads und niedrige Rails'},{id:'p2',name:'Bowl-Platz',a:340,b:740,sub:'Schüsseln, Buckel und Hüften'},{id:'p3',name:'Pump-Platz',a:740,b:1140,sub:'Wellen, Banks und kleine Rampen'},{id:'p4',name:'Treppenplatz',a:1140,b:1500,sub:'Kleine Treppen, Handläufe und Gaps'}],
 gef:[[-80,.03],[0,.045],[318,.045],[326,.2],[346,.2],[356,.045],[718,.045],[726,.2],[746,.2],[756,.045],[1118,.045],[1126,.2],[1146,.2],[1156,.045],[1420,.045],[1500,.04],[9300,.03]],pipes:[{x:0,a:-900,b:-880,R:1,flach:.5,tief:1}]};
TUNNEL.frei=[];
// ---- Dritte Runde Skate und Wasser: bis zehn Welten je Sportart (Auftrag Nero, Nacht auf den 26.12.2026) ----
PARKS.phaus={name:'Parkhaus',sport:'Skateboard',unter:'Parkhaus bei Nacht. Acht Decks, von einem zum nächsten über steile Rampen oder mit einem Sprung über die Kante. Auf den Decks Bordsteine, Schranken und Rails.',licht:PARKS.mond.licht};
PARKS.schule={name:'Schulgelände',sport:'Skateboard',unter:'Schulgelände. Die berühmten Treppen: sechs, acht, zehn und zwölf Stufen, dazu Hubbas, lange Handläufe, Pausentische und der Sportplatz.',licht:SOMMER};
PARKS.graben={name:'Betongraben',sport:'Skateboard',unter:'Betongraben. Ein Kanal aus Beton, zwei Kilometer lang: unten Rails und Kicker, links und rechts die Wände wie eine endlose Halfpipe.',licht:ABEND};
PARKS.brand={name:'Brandung',sport:'Wakeboard',unter:'Brandung. Offenes Meer: hohe Wellen in Sätzen, dazwischen Ruhe. Jede Welle ist eine Rampe.',licht:ABEND};
PARKS.eis={name:'Eissee',sport:'Wakeboard',unter:'Eissee. Kaltes Licht, Eisberge im Wasser, Kicker zwischen den Schollen und Slider aus Eis.',licht:PARKS.kar.licht};
PARKS.gracht={name:'Gracht',sport:'Wakeboard',unter:'Gracht bei Nacht. Ein schmaler Kanal mitten durch die Stadt: Häuser links und rechts, Laternen, Slider an den Kaimauern.',licht:PARKS.mond.licht};
PARKS.slider={name:'Slider-Meile',sport:'Wakeboard',unter:'Slider-Meile. Nur Slider: sechzig Stück in drei Bahnen, jede Form, einer nach dem anderen.',licht:SOMMER};
SKW.phaus=(x,d)=>{const as=1-glatt((Math.abs(x)-52)/2);return[0,as,0,1-as]};
SKW.schule=(x,d)=>{const ax=Math.abs(x),pf=1-glatt((ax-46)/2),sp=glatt((d-1700)/20);return[Math.max(0,(1-pf)*(1-sp)),sp*.9,pf*(1-sp),sp*.1*(1-pf)]};
SKW.graben=(x,d)=>{const be=1-glatt((Math.abs(x)-30)/3);return[1-be,0,0,be]};
WAW.brand=1;WAW.eis=1;WAW.gracht=1;WAW.slider=1;
{const g=[[-80,.04],[0,.1]];for(let i=0;i<8;i++){const a=60+i*270;g.push([a,.085],[a+232,.085],[a+238,.32],[a+262,.32],[a+268,.085])}g.push([2230,.085],[2300,.05],[2500,.02],[9300,.02]);
 WELTEN.phaus={len:2330,rand:56,oben:36,zonen:[{id:'d8',name:'Oberste Decks',a:0,b:870,sub:'Bordsteine, Schranken und die ersten Rampen'},{id:'d5',name:'Mittlere Decks',a:870,b:1680,sub:'Sprung über die Kante von Deck zu Deck'},{id:'d2',name:'Ausfahrt',a:1680,b:2330,sub:'Die letzten Decks und die Schranke'}],gef:g,pipes:[{x:0,a:-900,b:-880,R:1,flach:.5,tief:1}]}}
WELTEN.schule={len:2300,rand:54,oben:470,zonen:[{id:'hof1',name:'Pausenhof',a:0,b:600,sub:'Tische, Bänke und die Sechser-Treppe'},{id:'trep',name:'Treppenhaus',a:600,b:1700,sub:'Acht, zehn und zwölf Stufen mit Hubbas und Handläufen'},{id:'sport',name:'Sportplatz',a:1700,b:2300,sub:'Lange Rails und Holzrampen'}],
 gef:[[-80,.04],[0,.1],[40,.175],[2180,.175],[2260,.06],[2500,.02],[9300,.02]],pipes:[{x:0,a:-900,b:-880,R:1,flach:.5,tief:1}]};
WELTEN.graben={len:2400,rand:34,oben:380,zonen:[{id:'einl',name:'Einlauf',a:0,b:500,sub:'Hinein in den Graben'},{id:'lauf',name:'Langer Lauf',a:500,b:1900,sub:'Wand links, Wand rechts, unten Rails und Kicker'},{id:'ausl',name:'Auslauf',a:1900,b:2400,sub:'Die letzten Wände und der Schlusssprung'}],
 gef:[[-80,.04],[0,.1],[40,.185],[2280,.185],[2360,.06],[2600,.02],[9300,.02]],pipes:[{x:0,a:120,b:860,R:13,flach:6.5,tief:4.6},{x:0,a:900,b:1640,R:13,flach:6.5,tief:4.6},{x:0,a:1680,b:2250,R:13,flach:6.5,tief:4.6}]};
WELTEN.brand={len:3000,rand:52,ufer:55,oben:2,zonen:[{id:'s1',name:'Erster Satz',a:0,b:1000,sub:'Drei Wellen, dann Ruhe'},{id:'s2',name:'Grosse Sätze',a:1000,b:2200,sub:'Die Wellen werden höher'},{id:'s3',name:'Brecher',a:2200,b:3000,sub:'Die grössten Wellen zum Schluss'}],
 gef:[[-80,.012],[0,.015],[2960,.015],[3060,.01],[9300,.005]],pipes:[{x:0,a:-900,b:-880,R:1,flach:.5,tief:1}]};
WELTEN.eis={len:2600,rand:30,ufer:33,oben:1800,zonen:[{id:'e1',name:'Offenes Wasser',a:0,b:700,sub:'Erste Schollen und Kicker'},{id:'e2',name:'Eisberge',a:700,b:1800,sub:'Im Slalom zwischen den Eisbergen'},{id:'e3',name:'Gletscherzunge',a:1800,b:2600,sub:'Grosse Rampen vor der Eiswand'}],
 gef:[[-80,.012],[0,.015],[2560,.015],[2660,.01],[9300,.005]],pipes:[{x:0,a:-900,b:-880,R:1,flach:.5,tief:1}]};
WELTEN.gracht={len:2500,rand:13,ufer:16,oben:4,zonen:[{id:'g1',name:'Alte Gracht',a:0,b:800,sub:'Schmal, Slider an beiden Mauern'},{id:'g2',name:'Brückenviertel',a:800,b:1700,sub:'Kicker und Slider im Wechsel'},{id:'g3',name:'Hafenmündung',a:1700,b:2500,sub:'Die grossen Rampen'}],
 gef:[[-80,.012],[0,.015],[2460,.015],[2560,.01],[9300,.005]],pipes:[{x:0,a:-900,b:-880,R:1,flach:.5,tief:1}]};
WELTEN.slider={len:2600,rand:27,ufer:30,oben:430,zonen:[{id:'sl1',name:'Boxen',a:0,b:800,sub:'Breite Boxen zum Einfahren'},{id:'sl2',name:'Rohre und Knicke',a:800,b:1800,sub:'Schmal, geknickt, gebogen'},{id:'sl3',name:'Lange Dinger',a:1800,b:2600,sub:'Die längsten Slider'}],
 gef:[[-80,.012],[0,.015],[2560,.015],[2660,.01],[9300,.005]],pipes:[{x:0,a:-900,b:-880,R:1,flach:.5,tief:1}]};
for(const w of ['phaus','schule','graben','brand','eis','gracht','slider'])TUNNEL[w]=[];
// ---- Variante 10: offene Welten (Daten; Gelände und Bau stehen in offen.js) ----
PARKS.ostadt={name:'Freistadt',sport:'Skateboard',unter:'Freistadt. Ein Skatepark ohne Richtung: oben der Platz mit Treppe, Rampen und Kante, unten Rails, Ledges und Rampen in alle Richtungen, eine Bowl, eine Pyramide. Fahr, wohin du willst, dreh um, fahr es nochmal.',licht:SOMMER};
PARKS.osee={name:'Kabelpark',sport:'Wakeboard',unter:'Kabelpark. Ein See, darüber das Seil im Fünfeck. An jeder Seite stehen Kicker und Slider. Fahr die Runde oder quer über den See.',licht:SOMMER};
const STR=(x,X)=>{const p=Math.abs(x)-X;return[glatt((p-5)/.5)*glatt((13.8-p)/.5),glatt((p-13.8)/.5)*glatt((19-p)/.5)]}; // Fahrbahn und Gehweg aussen um den Platz
SKW.ostadt=(x,d)=>{const e=Math.min(x+62,62-x,d+2,222-d),in_=glatt(e/3),ob=d<84?1:0,[as,ge]=STR(x,62);return[Math.max(0,1-in_-as-ge),as,in_*ob,in_*(1-ob)+ge]};
WAW.osee=1;
WELTEN.ostadt={len:220,rand:62,oben:420,zonen:[{id:'ofs',name:'Freistadt',a:0,b:1e9,sub:'Frei fahren: wohin du willst'}],gef:[[-80,0],[9300,0]],pipes:[{x:0,a:-900,b:-880,R:1,flach:.5,tief:1}]};
WELTEN.osee={len:300,rand:105,ufer:100,oben:430,zonen:[{id:'okp',name:'Kabelpark',a:0,b:1e9,sub:'Die Runde am Seil oder quer über den See'}],gef:[[-80,0],[9300,0]],pipes:[{x:0,a:-900,b:-880,R:1,flach:.5,tief:1}]};
for(const w of ['ostadt','osee'])TUNNEL[w]=[];
PARKS.ostadt.ev=[{id:'ofrei',name:'Freie Fahrt',sub:'Ohne Uhr und ohne Ziel. Aufhören über die Pause.',a:14,x:0,th:0},{id:'ojam',name:'Session: 3 Minuten',sub:'Drei Minuten, alles zählt. Wohin du fährst, ist deine Sache.',a:14,x:0,th:0,zeitO:180,med:[1500,4000,8000]},{id:'obowl',name:'Bowl',sub:'Du stehst in der Bowl. Pumpen: im Takt vor und zurück drücken.',a:168,x:-38,th:48}];PARKS.ostadt.sp=[];
PARKS.osee.ev=[{id:'ofrei',name:'Freie Fahrt',sub:'Ohne Uhr und ohne Ziel. Aufhören über die Pause.',a:60,x:-62,th:0},{id:'ojam',name:'Session: 3 Minuten',sub:'Drei Minuten, alles zählt.',a:60,x:-62,th:0,zeitO:180,med:[2000,5000,10000]}];PARKS.osee.sp=[];
PARKS.laax={name:'Laax: der ganze Berg',unter:'Laax, der ganze Berg nach echten Höhen (swisstopo, Massstab 1:2): vom Vorab-Gletscher über Crap Masegn und Crap Sogn Gion bis nach Laax, Falera oder Flims. Oben starten, die Linie selber wählen.',licht:PARKS.spitz.licht};
WELTEN.laax={len:4250,rand:2750,oben:3018,park:()=>0,pisteW:()=>20,praep:()=>0,gef:[[-80,.2],[9300,.2]],pipes:[{x:152,a:3222,b:3442,R:11,flach:4.4,tief:7},{x:190,a:3236,b:3330,R:7.5,flach:3,tief:3.6,vt:1}],zonen:[{id:'lx',name:'Laax',a:2228,sub:''}]};
TUNNEL.laax=[];
PARKS.laax.ev=[{id:'lx1',name:'Ab Vorab Gletscher',sub:'Der höchste Start, ganz hinten. Der ganze Berg liegt vor dir.',a:60,x:0,ab:'vorab',nach:'masegn',med:[3000,8000,16000]},{id:'lx2',name:'Ab Crap Masegn',sub:'Vom Kopf über dem Tal Richtung Crap Sogn Gion.',a:60,x:0,ab:'masegn',nach:'csg',med:[2200,6000,12000]},{id:'lx3',name:'Ab Crap Sogn Gion',sub:'Mitten im Berg: Snowpark, Curnius, Laax oder Falera.',a:60,x:0,ab:'csg',nach:'curnius',med:[1500,4500,9000]},{id:'lx4',name:'Ab Nagens',sub:'Die Seite gegen Flims.',a:60,x:0,ab:'nagens',nach:'startgels',med:[1800,5000,10000]}];PARKS.laax.sp=[];
PARKS.oinsel={name:'Inselsee',sport:'Winchsurfen',unter:'Inselsee. Ein See rund um eine Insel, die Winde steht in der Mitte. Fahr im Kreis um die Insel, in beide Richtungen: Kicker und Slider liegen rundherum.',licht:ABEND};
PARKS.omx={name:'Kiesgrube',sport:'Motocross',unter:'Kiesgrube. Motocross auf dem Brett: die Maschine zieht von selbst, du lenkst. Eine Piste mit Tables, Wellen und Rampen, daneben freies Gelände. Brett quer zum Fernseher, Töffhaltung: Wiegen lenkt, Gewicht nach hinten bremst.',licht:SOMMER};
WAW.oinsel=1;SKW.omx=(x,d)=>[1,0,0,0];
WELTEN.oinsel={len:360,rand:125,ufer:120,oben:430,zonen:[{id:'oin',name:'Inselsee',a:0,b:1e9,sub:'Rund um die Insel'}],gef:[[-80,0],[9300,0]],pipes:[{x:0,a:-900,b:-880,R:1,flach:.5,tief:1}]};
WELTEN.omx={len:400,rand:150,oben:520,zonen:[{id:'omx',name:'Kiesgrube',a:0,b:1e9,sub:'Die Piste oder quer durchs Gelände'}],gef:[[-80,0],[9300,0]],pipes:[{x:0,a:-900,b:-880,R:1,flach:.5,tief:1}]};
for(const w of ['oinsel','omx'])TUNNEL[w]=[];
PARKS.oinsel.ev=[{id:'ofrei',name:'Freie Fahrt',sub:'Ohne Uhr und ohne Ziel. Aufhören über die Pause.',a:180,x:-84,th:0},{id:'ojam',name:'Session: 3 Minuten',sub:'Drei Minuten, alles zählt.',a:180,x:-84,th:0,zeitO:180,med:[2000,5000,10000]}];PARKS.oinsel.sp=[];
PARKS.omx.ev=[{id:'ofrei',name:'Freie Fahrt',sub:'Ohne Uhr und ohne Ziel. Aufhören über die Pause.',a:60,x:-70,th:90},{id:'ojam',name:'Session: 3 Minuten',sub:'Drei Minuten, alles zählt.',a:60,x:-70,th:90,zeitO:180,med:[2000,5000,10000]}];PARKS.omx.sp=[];
PARKS.ohalle={name:'Halle 9',sport:'Skateboard',unter:'Halle 9. Eng und dicht: lange Funbox in der Mitte, hohe Wände an beiden Enden zum Hin und Her, ein Kanal, ein Podest mit Kante, Rails kreuz und quer. Zwei Minuten reichen für eine volle Runde.',licht:ABEND};
// Eigenes Licht der beiden Schneeberge (Runde 62): tiefe Sonne von der Seite, blaue Schatten. So sieht man Grate, Kissen und Kanten. Im Firnkessel wird es auf dem Weg ins Dorf Abend, dort brennen die Laternen
const MORGEN=[{d:0,o:'#1c4f9e',m:'#5f9ade',h:'#ffe9cf',f:'#cfdcea',hs:'#7fa4e8',hg:'#a9b8d4',hi:.74,s:'#ffdcae',si:4.5,p:[.86,.36,-.34],n:0},{d:1300,o:'#1f58ac',m:'#6aa8e6',h:'#f2f1ea',f:'#d3e0ec',hs:'#8db2ee',hg:'#b4c2d8',hi:.78,s:'#ffe9c8',si:4.5,p:[.8,.44,-.42],n:0},{d:9000,o:'#1f58ac',m:'#6aa8e6',h:'#f2f1ea',f:'#d3e0ec',hs:'#8db2ee',hg:'#b4c2d8',hi:.78,s:'#ffe9c8',si:4.5,p:[.8,.44,-.42],n:0}];
const KESSEL=[{d:0,o:'#1d55aa',m:'#66a4e6',h:'#f4f1e6',f:'#d2dfec',hs:'#86aeee',hg:'#b2c0d8',hi:.78,s:'#fff0d4',si:4.5,p:[-.78,.46,-.42],n:0},{d:900,o:'#24509c',m:'#7aa0d8',h:'#ffe2ba',f:'#d8d6da',hs:'#8aa6e6',hg:'#b8b8cc',hi:.8,s:'#ffd8a2',si:4.5,p:[-.8,.34,-.5],n:0},{d:1420,o:'#2b4088',m:'#8a7fbe',h:'#ffb482',f:'#caaab0',hs:'#a2addb',hg:'#b9b6c6',hi:.88,s:'#ffae6c',si:3.9,p:[-.78,.2,-.6],n:.12},{d:2300,o:'#263676',m:'#7a68ae',h:'#ff9c72',f:'#b8949e',hs:'#9ca4d8',hg:'#b2adc0',hi:.88,s:'#ff9c60',si:3.6,p:[-.76,.16,-.62],n:.17},{d:9000,o:'#263676',m:'#7a68ae',h:'#ff9c72',f:'#b8949e',hs:'#9ca4d8',hg:'#b2adc0',hi:.88,s:'#ff9c60',si:3.6,p:[-.76,.16,-.62],n:.17}];
PARKS.okar={name:'Hinterkar',unter:'Hinterkar. Ein steiler Berg ohne Lift: Gipfelflanke, Wechte, Schneerippen, ein Couloir zwischen Felswänden, der Canyon als Naturpipe, Kissenfelder und im Wald Sprünge über Hüttendächer. Gelbe Stangen zeigen den einfachsten Weg.',licht:MORGEN};
PARKS.omx2={name:'Waldrunde',sport:'Motocross',unter:'Waldrunde. Die lange Piste im Wald: höhere Tables, mehr Tempo, enge Kehren zwischen den Bäumen.',licht:ABEND};
SKW.ohalle=(x,d)=>{const e=Math.min(x+50,50-x,d+2,152-d),i=glatt(e/3);return[1-i,0,0,i]};SKW.omx2=(x,d)=>[1,0,0,0];
WELTEN.ohalle={len:150,rand:50,oben:410,zonen:[{id:'oha',name:'Halle 9',a:0,b:1e9,sub:'Eng, dicht, alles in Reichweite'}],gef:[[-80,0],[9300,0]],pipes:[{x:0,a:-900,b:-880,R:1,flach:.5,tief:1}]};
WELTEN.omx2={len:560,rand:190,oben:640,zonen:[{id:'omy',name:'Waldrunde',a:0,b:1e9,sub:'Die lange Piste im Wald'}],gef:[[-80,0],[9300,0]],pipes:[{x:0,a:-900,b:-880,R:1,flach:.5,tief:1}]};
WELTEN.okar={len:2400,rand:520,oben:2860,park:()=>0,pisteW:()=>20,praep:()=>0,gef:[[-80,.35],[9300,.35]],pipes:[{x:0,a:-900,b:-880,R:1,flach:.5,tief:1}],zonen:[{id:'ok1',name:'Grat',a:2860,sub:'Die Einstiege'},{id:'ok2',name:'Spines',a:2500,sub:'Schneerippen und Couloir'},{id:'ok3',name:'Canyon',a:2250,sub:'Naturpipe und Kissenfelder'},{id:'ok4',name:'Lichter Wald',a:2050,sub:'Hütten, Baumstämme, Felsband'}]};
// Nordquartier (28.12.2026): grosse offene Skate-Karte, eigene Anlage
PARKS.ogross={name:'Nordquartier',sport:'Skateboard',unter:'Nordquartier. Ein ganzes Viertel zum Skaten: Schulhof mit Treppen und Handläufen, Plaza auf drei Ebenen, Strasse mit Bordsteinen, Skatepark mit Bowl und Pool, ein betonierter Kanal und der Rampenplatz mit Miniramp und Vert. Alles hängt zusammen, fahr, wohin du willst.',licht:SOMMER};
SKW.ogross=(x,d)=>{const e=Math.min(x+132,132-x,d+2,422-d),i=glatt(e/3),pf=d<112&&x>6?1:0,be=d>=150&&d<292?1:0;const [as,ge]=STR(x,132);return[Math.max(0,1-i-as-ge),i*(1-pf)*(1-be)+as,i*pf,i*be+ge]}; // Gras, Asphalt, Pflaster, Beton
WELTEN.ogross={len:420,rand:130,oben:400,zonen:[{id:'og1',name:'Schulhof',a:0,b:1e9,sub:'Treppen, Handläufe, Tische'},{id:'og2',name:'Plaza',a:0,b:1e9,sub:'Drei Ebenen, Hubbas, Kanten'},{id:'og3',name:'Strasse',a:0,b:1e9,sub:'Bordsteine und Bänke'},{id:'og4',name:'Skatepark',a:0,b:1e9,sub:'Bowl, Pool, Pyramide'},{id:'og5',name:'Kanal',a:0,b:1e9,sub:'Böschungen und Kante'},{id:'og6',name:'Rampenplatz',a:0,b:1e9,sub:'Miniramp, Vert, Funbox'}],gef:[[-80,0],[9300,0]],pipes:[{x:0,a:-900,b:-880,R:1,flach:.5,tief:1}]};
TUNNEL.ogross=[];
PARKS.ogross.ev=[{id:'og_f',name:'Freie Fahrt',sub:'Ohne Uhr und ohne Ziel, Start auf der Strasse. Aufhören über die Pause.',a:130,x:0,th:0},{id:'og_s',name:'Session: 3 Minuten',sub:'Drei Minuten im ganzen Viertel, alles zählt.',a:130,x:0,th:0,zeitO:180,med:[1500,4000,8000]},{id:'og_a',name:'Ab dem Schulhof',sub:'Start oben auf der Terrasse, die Treppe wartet.',a:14,x:-65,th:0},{id:'og_b',name:'Ab der Plaza',sub:'Start auf der obersten Ebene.',a:14,x:60,th:0},{id:'og_c',name:'Ab dem Skatepark',sub:'Start zwischen Bowl und Pyramide.',a:156,x:-60,th:0},{id:'og_d',name:'Ab dem Kanal',sub:'Start im Graben.',a:160,x:70,th:0},{id:'og_e',name:'Ab dem Rampenplatz',sub:'Start vor Miniramp und Vert.',a:300,x:0,th:0},{id:'og_v',name:'Vert',sub:'3,2 Meter hoch. Du stehst unten, pumpen bringt dich über das Coping.',a:365,x:70,th:0},{id:'og_p',name:'Tiefes Becken',sub:'Du stehst im Becken. Pumpen: im Takt vor und zurück drücken.',a:258,x:-35,th:90},{id:'og_m',name:'Miniramp',sub:'Eineinhalb Meter hoch und breit genug zum Kurven.',a:330,x:-80,th:0}];PARKS.ogross.sp=[];
// Firnkessel (28.12.2026): Park- und Backcountry-Welt fürs Snowboard, eigene Anlage
PARKS.oshred={name:'Firnkessel',unter:'Firnkessel. Ein weiter Kessel voller Linien: Slopestyle mit Rails und vier Tischen, eine Kickerlinie, Big Air, Superpipe, darunter das Firndorf mit Treppen, Handläufen und Laternen und rechts freies Gelände mit Schneerippen, Couloir und Naturpipe. Drei Bahnen bringen dich wieder hoch.',licht:KESSEL};
WELTEN.oshred={len:2300,rand:420,oben:2400,park:()=>0,pisteW:()=>20,praep:()=>0,gef:[[-80,.27],[9300,.27]],pipes:[{x:70,a:1150,b:1290,R:10.5,flach:4.2,tief:5.6}],zonen:[{id:'os1',name:'Kesselrand',a:2400,sub:'Die Einstiege'},{id:'os2',name:'Park',a:2180,sub:'Slopestyle, Kickerlinie, Big Air'},{id:'os3',name:'Superpipe',a:2060,sub:'Die grosse Pipe'},{id:'os4',name:'Firndorf',a:1980,sub:'Treppen, Handläufe, Hubbas'},{id:'os5',name:'Talhütte',a:1800,sub:'Unten bei den Liften'}]};
for(const w of ['ohalle','okar','omx2','oshred'])TUNNEL[w]=[];
PARKS.oshred.ev=[{id:'os_a',name:'Slopestyle',sub:'Drei Rail-Sektionen, dann vier Tische, jeder grösser als der letzte.',a:150,x:-170,th:0,med:[3000,7000,13000]},{id:'os_b',name:'Kickerlinie',sub:'Fünf Tische von klein bis gross, daneben Sidehits.',a:150,x:-40,th:0,med:[2500,6000,11000]},{id:'os_c',name:'Big Air und Pipe',sub:'Langer Anlauf auf den grossen Tisch, danach in die Superpipe.',a:150,x:70,th:0,med:[2500,6000,11000]},{id:'os_d',name:'Freies Gelände',sub:'Schneerippen, das Couloir, dann die Naturpipe. Links davon läuft die schwarze Gratabfahrt.',a:60,x:315,th:0,med:[2000,5000,10000]},{id:'os_e',name:'Firndorf',sub:'Zwei Gassen über fünf Treppen: Handlauf, Hubba oder drüber springen.',a:1330,x:-139,th:0,med:[1500,4000,8000]},{id:'os_f',name:'Punktejagd: 3 Minuten',sub:'Drei Minuten, alles zählt. Mit dem Lift kommst du wieder hoch.',a:150,x:-100,th:0,zeitO:180,med:[3000,8000,15000]}];PARKS.oshred.sp=[];
PARKS.ohalle.ev=[{id:'ofrei',name:'Freie Fahrt',sub:'Ohne Uhr und ohne Ziel. Aufhören über die Pause.',a:30,x:-20,th:0},{id:'ojam2',name:'Punktejagd: 2 Minuten',sub:'Zwei Minuten, so viele Punkte wie möglich.',a:30,x:-20,th:0,zeitO:120,med:[1200,3000,6000]}];PARKS.ohalle.sp=[];
PARKS.omx2.ev=[{id:'ofrei',name:'Freie Fahrt',sub:'Ohne Uhr und ohne Ziel. Aufhören über die Pause.',a:58,x:-100,th:90},{id:'ojam',name:'Session: 3 Minuten',sub:'Drei Minuten, alles zählt.',a:58,x:-100,th:90,zeitO:180,med:[2500,6000,12000]}];PARKS.omx2.sp=[];
PARKS.okar.ev=[{id:'ok_a',name:'Einstieg Mitte',sub:'Über die Wechte und hinunter in den Canyon.',a:40,x:0,th:0,med:[2000,5000,10000]},{id:'ok_b',name:'Einstieg West',sub:'In die Schneerippen, danach durch die Kissen.',a:40,x:-300,th:0,med:[2000,5000,10000]},{id:'ok_c',name:'Einstieg Ost',sub:'Ins Couloir zwischen den Felswänden.',a:40,x:215,th:0,med:[2000,5000,10000]},{id:'ok_d',name:'Punktejagd: 2 Minuten',sub:'Ab der Mitte, zwei Minuten, alles zählt.',a:40,x:120,th:0,zeitO:120,med:[1500,4000,8000]}];PARKS.okar.sp=[];
PARKS.oflug={name:'Talwind',sport:'Gleitschirm',unter:'Talwind. Gleitschirm über einem Alpental: Start am Gipfel, Brett quer zum Fernseher, links und rechts wiegen lenkt, nach vorn lehnen macht schnell, nach hinten bremst. Am Rand starker Thermik kann eine Seite einklappen: dagegen lehnen. Thermik siehst du kaum, die Wolke darüber verrät sie; das Vario piepst, wenn es steigt. Akro: Klatschen oder die Knöpfe geben Wingover, SAT, Helikopter, Misty Flip, Looping und Tumbling, mindestens 70 Meter über Grund. Aufwind am Hang trägt dich auch, unten wartet der Landeplatz.',licht:SOMMER};
SKW.oflug=(x,d)=>[1,0,0,0];
WELTEN.oflug={len:2600,rand:700,oben:2100,zonen:[{id:'of1',name:'Talwind',a:0,b:1e9,sub:'Start am Gipfel, Landeplatz im Tal'}],gef:[[-80,.2],[9300,.2]],pipes:[{x:0,a:-900,b:-880,R:1,flach:.5,tief:1}]};
TUNNEL.oflug=[];
PARKS.oflug.ev=[{id:'fl1',name:'Talflug',sub:'Vom Gipfel durch zehn Ringe bis auf den Landeplatz. Jeder Ring zählt, die Landung im Kreis am meisten.',a:60,x:0,th:0,ringe:1,med:[1200,2400,3400]},{id:'fl2',name:'Thermikflug',sub:'Drei Minuten oben bleiben. Jeder Meter, den du steigst, zählt. Kreise unter den Wolken.',a:60,x:0,th:0,zeitO:180,steig:1,med:[400,900,1600]},{id:'fl3',name:'Hangflug',sub:'Am rechten Grat entlang im Aufwind soaren: sechs Ringe dicht am Hang, dann landen.',a:60,x:0,th:35,ringe:2,med:[900,1700,2400]},{id:'fl5',name:'Streckenflug',sub:'Drei Wendepunkte abfliegen, dann landen: talaus, zurück talauf, quer übers Tal. Die Höhe reicht nur, wer unter den Wolken aufdreht. Der Wind schiebt nach Osten.',a:60,x:0,th:0,ringe:3,med:[1300,2300,3200]},{id:'fl4',name:'Freier Flug',sub:'Ohne Ziel. Flieg, solange dich die Luft trägt.',a:60,x:0,th:0},{id:'fl6',name:'Flugschule',sub:'Sechs Übungen: links, rechts, schnell, langsam, in der Thermik steigen, landen. Was zu tun ist, steht unten im Bild.',a:60,x:0,th:0,schule:1,med:[750,1100,1600]}];PARKS.oflug.sp=[];
// Flusssurfen (stehende Welle) und Foil (Wunsch Nero 27.12.2026)
for(const [id,name,unter,li] of [['osurf1','Bremgarten','Bremgarten an der Reuss. Die Welle steht mitten im Fluss unterhalb der Altstadt: viel Platz, aber seitlich fährst du aus der Welle.',SOMMER],['osurf2','Eisbach','Eisbach in München. Direkt hinter der Brücke, Mauern links und rechts: früh umdrehen.',SOMMER],['osurf3','Stadtwelle Zürich','Stadtwelle Zürich. Eine gebaute Welle mitten in der Stadt, gleichmässig und schnell.',ABEND],['osurf4','Wellenhalle','Wellenhalle. Drinnen, steil und kurz: die Welle für Tricks an der Lippe.',PARKS.mond.licht]]){
 PARKS[id]={name:name,sport:'Flusssurfen',unter:unter+' Du bleibst auf der Welle stehen: links und rechts lehnen fährt Bögen, nach vorn rutschst du ins Tal, nach hinten hoch zur Lippe.',licht:li};WAW[id]=1;TUNNEL[id]=[];
 WELTEN[id]={len:90,rand:30,ufer:8,oben:{osurf1:370,osurf2:510,osurf3:410,osurf4:400}[id],zonen:[{id:id+'z',name:name,a:0,b:1e9,sub:'Stehende Welle'}],gef:[[-80,0],[9300,0]],pipes:[{x:0,a:-900,b:-880,R:1,flach:.5,tief:1}]};
 PARKS[id].ev=[{id:id+'a',name:'Ritt: 60 Sekunden',sub:'Eine Minute auf der Welle. Bögen von Wand zu Wand, oben an der Lippe drehen, Sprünge und Drehungen zählen.',a:42,x:0,th:0,zeitO:60,med:[1200,3500,7000]},{id:id+'b',name:'Freies Surfen',sub:'Ohne Uhr. Aufhören über die Pause.',a:42,x:0,th:0}];PARKS[id].sp=[]}
PARKS.ofoil={name:'Foilbucht',sport:'Foilsurfen',unter:'Foilbucht. Das Brett fliegt auf dem Foil über dem Wasser: leise, schnell, über eine lange Dünung. Von den Wellenkämmen hebst du ab.',licht:ABEND};WAW.ofoil=1;TUNNEL.ofoil=[];
WELTEN.ofoil={len:520,rand:185,ufer:180,oben:0,zonen:[{id:'ofo',name:'Foilbucht',a:0,b:1e9,sub:'Dünung in der Bucht'}],gef:[[-80,0],[9300,0]],pipes:[{x:0,a:-900,b:-880,R:1,flach:.5,tief:1}]};
PARKS.ofoil.ev=[{id:'ofrei',name:'Freie Fahrt',sub:'Ohne Uhr und ohne Ziel. Aufhören über die Pause.',a:120,x:-60,th:0},{id:'ojam',name:'Session: 3 Minuten',sub:'Drei Minuten, alles zählt.',a:120,x:-60,th:0,zeitO:180,med:[1500,4000,8000]}];PARKS.ofoil.sp=[];

// Hotelbad: zwei leere Becken (Runde 77)
PARKS.opool={name:'Hotelbad',sport:'Skateboard',unter:'Hotelbad. Ein stillgelegtes Hotel mit zwei leeren Schwimmbecken: die Niere und der tiefe Kessel. Hier geht auch einmal ein Flip.',licht:SOMMER};
SKW.opool=(x,d)=>{const e=Math.min(x+24,26-x,d-4,74-d),i=glatt(e/1.5+.5),g=glatt((7.5-Math.hypot((x+16)/1.1,(d-34)/2.2))/2);return[1-i*(1-g),0,i*(1-g),0]};
WELTEN.opool={len:78,rand:30,oben:384,zonen:[{id:'opo',name:'Hotelbad',a:0,b:1e9,sub:'Niere und Kessel'}],gef:[[-80,0],[9300,0]],pipes:[{x:0,a:-900,b:-880,R:1,flach:.5,tief:1}]};
TUNNEL.opool=[];
PARKS.opool.ev=[{id:'opfrei',name:'Freie Fahrt',sub:'Ohne Uhr und ohne Ziel. Über den Rand rollen ist der Drop-in.',a:12,x:-1,th:0},{id:'opniere',name:'Niere',sub:'Du stehst im Becken. Pumpen: im Takt vor und zurück drücken.',a:25,x:-1.8,th:90},{id:'opkessel',name:'Kessel: hoch hinaus',sub:'Drei Meter tief. Mit Schwung über den Rand, hier liegt ein Flip drin.',a:51,x:13,th:0},{id:'opj',name:'Session: 2 Minuten',sub:'Zwei Minuten, beide Becken, alles zählt.',a:12,x:-1,th:0,zeitO:120,med:[800,2000,4000]}];PARKS.opool.sp=[];

// Betonoase Aarau: echter DIY-Park auf dem Terrain Sud (Runde 17, 28.12.2026)
PARKS.obeton={name:'Betonoase Aarau',sport:'Skateboard',unter:'Betonoase Aarau. Der selbst gebaute Park auf dem Terrain Sud im Massstab 1:1, nach Luftbild und Video: Quarters und Grat aus Beton, Blechbank, Stahlrampen, dazu die Miniramp bei den Gleisen und die grosse Spineramp. Umgebung: © OpenStreetMap-Mitwirkende, Höhen © swisstopo.',licht:SOMMER};
SKW.obeton=(x,d)=>{const e=Math.min(x+62,24-x,d-6,114-d),i=glatt(e/1.5+.5),be=(Math.abs((x-1)*.8+(d-82)*.6)<5.5&&Math.abs((x-1)*.6-(d-82)*.8)<5)||(x>-6.5&&x<3.5&&d>88+(-x)*.9-3&&d<97)||(Math.abs(x-3.6)<1.7&&d>69&&d<75.5)||(x<-20&&x>-46&&d>88&&d<110)?1:0;return[1-i,i*(1-be),0,i*be]};
WELTEN.obeton={len:116,rand:64,oben:384,zonen:[{id:'obe',name:'Terrain Sud',a:0,b:1e9,sub:'Betonoase, Miniramp, Spineramp'}],gef:[[-80,0],[9300,0]],pipes:[{x:0,a:-900,b:-880,R:1,flach:.5,tief:1}]};
TUNNEL.obeton=[];
PARKS.obeton.ev=[{id:'ofrei',name:'Freie Fahrt',sub:'Ohne Uhr und ohne Ziel. Aufhören über die Pause.',a:62,x:-4,th:0},{id:'omini',name:'Miniramp',sub:'Du stehst in der Miniramp. Pumpen: im Takt vor und zurück drücken.',a:20,x:-20,th:90},{id:'ospine',name:'Spineramp',sub:'Hin und her und über den Grat.',a:99.9,x:-29.2,th:-116.3},{id:'obj',name:'Session: 2 Minuten',sub:'Zwei Minuten auf dem Terrain Sud, alles zählt.',a:62,x:-4,th:0,zeitO:120,med:[800,2000,4000]}];PARKS.obeton.sp=[];

for(const w of ['kar','arena','welle'])TUNNEL[w]=[];
for(const w in PARKS)TUNNEL[w]=[];
{const W=weltWahl;weltWahl=w=>{W(w);if(WAW[w]||SKW[w])SK=true;GRAV=6.6*(WELTEN[w]&&WELTEN[w].grav||1)}}
const PARKTORE={};
// Reihenfolge der Welten beim Knopf «Welt»
const WELTNACH={},SPORTW={Snowboard:['laax','oshred','okar','schnee','spitz','horn','linie','kar','form','arena','mond','welle','kurve','zwerg','wild'],Skateboard:['ogross','ostadt','obeton','oaarau','oufer','oerli','oacad','opool','ohalle','stadt','frei','plaza','beton','kai','gasse','rampen','phaus','schule','graben'],Wakeboard:['osee','oesta','wake','kabel','fjord','strom','bojen','becken','brand','eis','gracht','slider'],Winchsurfen:['oinsel','aare'],Motocross:['obipp','omx','omx2'],Mountainbike:['osberg','onever','onagens','osegnes','orunca'],Gleitschirm:['oflug','olaaxf'],Flusssurfen:['osurf1','osurf2','osurf3','osurf4'],Surfen:['ohoss'],Foilsurfen:['ofoil']},SPORTVON={};
for(const k in SPORTW)SPORTW[k].forEach((w,i,F)=>{WELTNACH[w]=F[(i+1)%F.length];SPORTVON[w]=k});
// Im Menü: Knopf «Sport» wechselt die Sportart, Knopf «Welt» blättert nur noch durch die Welten dieser Sportart (25 Welten an einem Knopf waren zu viele)
if(typeof document!=='undefined'&&document.getElementById&&document.getElementById('weltb')&&document.getElementById('weltb').parentNode){const W=document.getElementById('weltb'),B=document.createElement('button');B.className='sec';B.id='sportb';W.parentNode.insertBefore(B,W);const N=Object.keys(SPORTW),LETZT={};
 B.onclick=()=>{const k=SPORTVON[WELT]||'Snowboard';LETZT[k]=WELT;const n=N[(N.indexOf(k)+1)%N.length];S=null;weltStart(LETZT[n]||SPORTW[n][0])};
 setInterval(()=>{if(document.readyState==='loading')return;const k=SPORTVON[typeof WELT!=='undefined'?WELT:'schnee']||'Snowboard',t='Sport: '+k+' ('+(SPORTW[k].indexOf(WELT)+1)+'/'+SPORTW[k].length+')';if(B.textContent!==t)B.textContent=t},300)}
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
  wald(-50,2380,66,0)}
 // ===== Eiskar: ein Berg ohne Piste =====
 else if(WE==='kar'){const {feld,spalte}=H;
  const sd=(kind,x,d,hw,h)=>{const K=KICK[kind];wechte(x,d+K.dep+3,h,hw+10);return kick(kind,x,d,hw,1,-1)}; // Step-down: Absprung auf der Kante, Landung ein Stockwerk tiefer
  const gap=(kind,x,d,hw)=>{const K=KICK[kind];kick(kind,x,d,hw,1);spalte(x,d+K.dep+flug(kind)*.55,hw+16,4)};  // Sprung über eine Spalte
  frei.push([0,-60,2510,R+40],[0,4510,5400,152]);O({t:'huette',x:-36,d:20,s:1.15,w:-1,k:3,r:8});
  // ---- Gipfelflanke ----
  wechte(-78,140,5,30);sd('m',0,205,8,5);wechte(84,290,6.5,34);klippe(-116,350,7,26);sd('weit',-34,420,8,6.5);gap('weit',62,455,8);band(124,560,6,40);sd('xl',0,590,9,7);
  for(let i=0;i<4;i++)welle(-110,470+i*40,2.8,9,22);for(const [x,d] of [[-60,95],[70,170],[-150,260],[150,400],[-20,330],[104,640],[-140,610]])O({t:'fels',x:x,d:d,s:1.3+r()});
  // ---- Drei Rinnen, dazwischen Felsrippen ----
  for(const x of [-95,0,95])F({t:'rinne',x:x,a:715,b:1600,h:7,hw:9,rd:22});grat(-47,740,1570,5,.8,13);grat(47,740,1570,5,.8,13);grat(-146,740,1570,6,1,16);grat(146,740,1570,6,1,16);
  kick('m',-95,800,6.5,1);kick('pop',-95,1040,6.5,1);kick('weit',-95,1290,7,1);
  kick('pop',0,860,6.5,1);kick('xl',0,1100,8,1);kick('m',0,1390,6.5,1);
  kick('weit',95,910,7,1);kick('m',95,1160,6.5,1);kick('xl',95,1400,8,1);
  for(let i=0;i<4;i++){welle(0,960+i*30,2,8,8);welle(-95,1150+i*30,2,8,8);welle(95,1010+i*30,2,8,8)}
  for(let d=760;d<1560;d+=44)for(const x of [-47,47,-146,146])if(r()<.75)O({t:'fels',x:x+r()*5-2.5,d:d+r()*20,s:1.1+r()*1.2});
  // ---- Eisbruch: Spalten quer zum Hang, davor immer ein Absprung ----
  gap('m',-60,1660,8);gap('weit',42,1740,8);gap('xl',-18,1890,9);gap('pop',92,1975,7.5);gap('weit',-104,2070,8);gap('xl',34,2190,9);gap('m',-56,2330,8);gap('pop',112,2300,7.5);
  wechte(-136,1850,6,30);klippe(136,2110,7,24);spalte(-150,1720,26,4);spalte(150,1900,26,4);spalte(-10,2440,40,3.5);kick('weit',-10,2400,9,1);
  for(let i=0;i<5;i++){welle(-120,2180+i*34,2.4,9,20);welle(120,1640+i*34,2.4,9,20)}
  for(let i=0;i<26;i++)O({t:'fels',eis:1,x:-160+r()*320,d:1620+r()*860,s:1+r()*1.6});
  // Zusätze 03:25: dichter, zwischen den bestehenden Dingen
  kick('pop',-78,95,6,1);kick('m',84,215,6.5,1);sd('m',-116,270,7,4.5);kick('pop',40,340,6,1);kick('weit',-100,505,7,1);kick('pop',-40,545,6,1);sd('m',96,470,7,5);wechte(40,650,5,20);
  for(const [x,L] of [[-95,[900,960,1160,1230,1420,1490]],[0,[770,950,1010,1230,1290,1480]],[95,[780,840,1030,1100,1270,1330,1500]]])L.forEach((d,i)=>{if(i%2)wechte(x,d,4,7,.8);else kick(i%4?'pop':'m',x,d,5.5,1)});
  gap('pop',-110,1650,7);gap('m',100,1700,7.5);kick('pop',-70,1800,6,1);gap('m',70,1840,7.5);wechte(-70,1960,5,18);gap('pop',-64,2010,7);kick('m',100,2120,6.5,1);gap('weit',-30,2130,8);kick('pop',-110,2250,6,1);gap('m',96,2400,7.5);
  // ---- Kissenfelder ----
  frei.push([0,2500,3500,11],[-90,2500,3500,10],[98,2500,3500,10],[150,2860,2980,8],[-150,3260,3380,8]);
  feld(-92,2560,5,6,2.4);feld(58,2630,6,7,2.6);feld(-30,2890,5,6,2.4);feld(100,3040,5,6,2.5);feld(-100,3190,5,6,2.4);
  band(0,2800,6,50);band(-64,3110,7,44);band(84,3350,6,44);kick('pop',0,2700,7,1);kick('m',-92,2760,6.5,1);kick('weit',98,2820,7,1);kick('xl',20,3250,8,1);kick('m',-30,3400,6.5,1);
  kissen(0,3060,5,2.3);kissen(98,3200,4,2.2);rail(150,2890,46,{holz:1,rh:.8,col:0});rail(-150,3290,46,{holz:1,rh:.9,col:0});rail(58,2940,40,{holz:1,rh:.8,col:0});
  wald(2500,3500,150,.07);
  // ---- Lärchenwald: drei Schneisen ----
  frei.push([0,3500,4520,24],[-82,3560,4060,22],[-82,4060,4520,10],[76,3500,4520,11]);
  F({t:'rinne',x:0,a:3560,b:4380,h:5,hw:6,rd:17});for(let i=0;i<9;i++){const sg=i%2?1:-1,c=3640+i*84;F({t:'vulkan',x:sg*23,c:c,h:5.5,R:20,kr:1,a:c-20,b:c+20,hw:20,rd:1})}
  kick('xl',0,4405,8.5,1);kick('m',76,3600,6.5,1);kick('pop',76,3790,6.5,1);kissen(76,3900,5,2.3);rail(76,4090,44,{holz:1,rh:.9,col:0});sd('weit',76,4220,7.5,5);kick('m',76,4400,6.5,1);
  kick('m',-82,4110,6.5,1);rail(-82,4230,44,{holz:1,rh:.8,col:0});kick('pop',-82,4370,6.5,1);
  wald(3500,4515,150,.34);
  // ---- Talboden ----
  tisch('pro',0,4590,9.5);tisch('xxl',0,4790,11);hip('xl',-72,4600,8.5,6);stepup('xl',72,4600,8);tisch('l',-72,4850,8);tisch('pop',72,4830,7.5);tisch('pop',72,4925,7.5);
  for(let i=0;i<4;i++)welle(0,5010+i*24,2,8,16);O({t:'huette',x:44,d:5130,s:1.2,w:1,k:2,r:8});fahnen(8,4560,150,153);wald(4515,5600,154,0)}
 // ===== Schwarzhorn =====
 else if(WE==='horn'){const {feld,spalte}=H,C=WELTEN.horn.cl;
  for(const c of C){F(Object.assign({t:'couloir',hw:c.amp+c.bw,rd:c.wd},c));for(let d=c.a;d<c.b;d+=60)frei.push([coulX(c,d+30),d,d+60,c.bw+3])}
  const stufe=(x,d,h,hw)=>wechte(x,d,h,hw,.8);
  frei.push([0,-60,75,R+40],[0,3440,4000,124]);O({t:'huette',x:-30,d:14,s:1.05,w:-1,k:3,r:8});
  // ---- Nordwand: in jedem Couloir alle 55 bis 75 m etwas, versetzt ----
  C.slice(0,3).forEach((c,n)=>{stufe(coulX(c,84),84,5,7);const A=['pop','st','m','w','weit','st','pop','w','xl','st','m','st'];
   for(let d=150+n*18,i=n*2;d<960;d+=62+((i*7)%3)*6,i++){const x=coulX(c,d+6),a=A[i%A.length];
    if(a==='st')stufe(x,d,4.2+.9*(i%3),6.5);else if(a==='w'){welle(x,d,2.2,7,6);welle(coulX(c,d+22),d+22,2.2,7,6)}else kick(a,x,d,a==='xl'?6.5:5.5,1)}});
  for(const rx of [-44,46,-136,138])for(let d=90;d<1000;d+=17){const w=rx+9*Math.sin(d/60+rx);if(r()<.8)O({t:'fels',x:w+r()*8-4,d:d+r()*10,s:1.3+r()*1.9})}
  // ---- Felsstufen: fünf Bänder quer, dazwischen Kissen, Wechten und Absprünge ----
  for(let i=0;i<5;i++){const d=1075+i*132,sg=i%2?1:-1;band(-78,d,9.5+i%2*1.5,62);band(78,d+22,10+((i+1)%2)*1.5,62);
   {const K=KICK.weit;kick('weit',sg*18,d-K.dep-4,7,1,-1)}kick(i%2?'pop':'m',-sg*104,d+58,6,1);kick('pop',sg*46,d+70,6,1);
   feld(-sg*40,d+46,4,3,2.4);stufe(sg*112,d+84,4.5,12);for(let k=0;k<2;k++)welle(0,d+88+k*20,2.2,7,10)}
  for(let i=0;i<34;i++)O({t:'fels',x:-140+r()*280,d:1040+r()*690,s:1.2+r()*2.2});
  // ---- Schlucht ----
  {const c=C[3],A=['m','st','pop','w','weit','st','xl','w','pop','st','m','weit','st','xl'];stufe(coulX(c,1760),1760,6,10);
   for(let d=1820,i=0;d<2710;d+=64,i++){const x=coulX(c,d+8),a=A[i%A.length];if(a==='st')stufe(x,d,5,8.5);else if(a==='w'){welle(x,d,2.6,8,8);welle(coulX(c,d+24),d+24,2.6,8,8)}else kick(a,x,d,a==='xl'?7.5:6.5,1)}
   const e=C[4];for(let d=1850,i=0;d<2660;d+=58,i++){const x=coulX(e,d+5);if(i%3===2)stufe(x,d,3.6,5.5);else kick(i%3?'pop':'m',x,d,5,1)}
   for(let d=1790;d<2720;d+=74){const x=-112+10*Math.sin(d/70);if((d/74|0)%2)wechte(x,d,6,16);else kick('m',x,d,6,1)}frei.push([-112,1760,2760,14]);
   for(let d=1780;d<2740;d+=15)for(const sg of [-1,1]){const x=coulX(c,d)+sg*(c.bw+c.wd+5+r()*9);if(r()<.6&&Math.abs(x)<98&&Math.abs(x-coulX(e,d))>18)O({t:'fels',x:x,d:d+r()*9,s:1.4+r()*2})}}
  wald(2380,2760,150,.05);
  // ---- Blockwald ----
  frei.push([0,2750,3450,9],[112,2750,3450,9],[-112,2750,3450,9]);
  for(let i=0;i<9;i++){const d=2790+i*72;kick(['m','pop','weit'][i%3],0+6*Math.sin(i),d,6,1);if(i%2)kissen(-112,d,3,2.3);else feld(112,d,3,3,2.4);if(i%2)kick('pop',112,d+10,5.5,1);else kick('m',-112,d+10,5.5,1)}
  C.slice(5).forEach((c,n)=>{for(let d=2830+n*20,i=0;d<3400;d+=56,i++){const x=coulX(c,d+5);if(i%3===1)stufe(x,d,3.4,5.5);else kick(i%3?'m':'pop',x,d,5,1)}});
  rail(28,2830,42,{holz:1,rh:.8,col:0});rail(-28,2990,42,{holz:1,rh:.9,col:0});rail(28,3150,42,{holz:1,rh:.8,col:0});rail(-28,3310,42,{holz:1,rh:.9,col:0});frei.push([28,2800,3200,5],[-28,2960,3360,5]);
  for(let i=0;i<46;i++){const x=-140+r()*280,d=2770+r()*660;let ok=true;for(const f of frei)if(d>f[1]-6&&d<f[2]+6&&Math.abs(x-f[0])<f[3]+5)ok=false;if(ok)O({t:'fels',x:x,d:d,s:2+r()*2.6})}
  wald(2760,3440,150,.3);
  // ---- Auslauf ----
  tisch('xxl',0,3475,11);hip('xl',-72,3470,8.5,6);stepup('xl',72,3470,8);tisch('m',-72,3640,7.5);tisch('pop',72,3640,7.5);tisch('m',0,3650,8);
  O({t:'huette',x:46,d:3740,s:1.2,w:1,k:2,r:8});fahnen(6,3460,60,124);wald(3440,4200,126,0)}
 // ===== Skate: Plaza =====
 else if(WE==='plaza'){
  const treppe=(x,c,h,l,hw,ge)=>{F({t:'treppe',x:x,c:c,h:h,l:l,a:c-60,b:c+l+1,hw:hw+2,rd:6});O({t:'treppe',x:x,d:c,len:l,h:h,hw:hw,r:0});frei.push([x,c-35,c+l+V*2.4,hw+4]);for(const q of ge)rail(x+q[0],c-9,l+18,{rh:q[1]||.95,col:q[2]||0,dorf:1})};
  const bank=(x,d,len,hw,h)=>platt('mauer',x,d,len,hw||1.1,h||.75,(h||.75)-.05,{rampe:1});
  frei.push([0,-60,90,30]);
  // ---- Treppenviertel: vier Treppen, dazwischen Ledges, Hubbas, Rails ----
  [[150,3,9,8],[330,3.6,11,9],[520,4.2,12,9],[720,4.8,14,10]].forEach((q,i)=>{const [c,h,l,hw]=q;treppe(0,c,h,l,hw,[[-hw+2.5,.95,2],[0,i%2?1:.9,i%4],[hw-2.5,.95,2]]);
   bank(-22,c-30,34);bank(22,c-16,34);bank(-34,c+40,30,1.4,1);rail(34,c+36,30,{col:(i+1)%4,pf:i%2?PF.knick:undefined});
   tisch(i%2?'m':'s',-12+i*6,c+70,6);jib(-40,c+90,26,{col:(i+2)%4});rail(40,c+96,26,{box:1,rh:.7,col:i%4});bank(14,c+110,26)});
  // ---- Flacher Platz: alles niedrig und dicht ----
  for(let i=0;i<7;i++){const d=880+i*34,sg=i%2?1:-1;bank(sg*10,d,22,1.3,.5);rail(-sg*14,d+6,20,{rh:.45,col:i%4});bank(sg*30,d+12,24,1.1,.7);rail(-sg*34,d+14,22,{box:1,rh:.5,col:(i+1)%4});if(i%2)tisch('seite',0,d+4,4.5)}
  // ---- Banks und Dächer ----
  for(let i=0;i<5;i++){const d=1180+i*122,sg=i%2?1:-1;F({t:'vulkan',x:sg*46,c:d+10,h:4.2,R:20,kr:1,a:d-10,b:d+30,hw:20,rd:1});hip('m',-sg*10,d,6.5,sg*4.5);
   kick('m',sg*24,d+48,5.5,0,-1);platt('dach',sg*24,d+48+12+V*.55,22,4,3.9,3.1);platt('container',-sg*30,d+40,26,1.6,2.7,2.7,{n:2,rampe:1});rail(-sg*30,d+78,30,{col:i%4});tisch('pop',0,d+62,6.5);bank(sg*8,d+100,24)}
  // ---- Schulhof ----
  treppe(0,1880,6,16,11,[[-8,.95,2],[0,1,3],[8,.95,2]]);bank(-26,1850,40);bank(26,1860,40);tisch('m',-30,1950,7);tisch('m',30,1960,7);
  rail(0,1990,70,{col:1,rh:1.1,pf:PF.dfd});tisch('xl',-22,2060,8);tisch('l',22,2070,8);treppe(0,2190,5,13,10,[[-7,.95,2],[7,.95,2]]);bank(-26,2170,36);rail(28,2180,44,{col:3,rb:1.6,rh:.7});tisch('lang',0,2280,9);
  // ---- Häuser, Bäume, Laternen ----
  for(const sd of [-1,1]){let d=-40;while(d<2540){const w=11+r()*7;O({t:'haus',x:sd*(70+w*.1),d:d+w/2,b:w,h:9+r()*11,k:Math.floor(r()*1e4),w:sd,z:d>860&&d<1140?2:1});d+=w+.8+r()*(d>860&&d<1140?9:2)}
   for(let d2=-20;d2<2540;d2+=24+r()*16)O({t:'haus',x:sd*(112+r()*40),d:d2,b:13+r()*9,h:11+r()*22,k:Math.floor(r()*1e4),w:sd,z:4});
   for(let d2=30;d2<2500;d2+=32){O({t:'lampe',x:sd*58,d:d2+(sd>0?16:0)});O({t:'baum',x:sd*(62.5+r()*2),d:d2+9+(sd>0?16:0),s:.7+r()*.3,k:Math.floor(r()*3)})}}
  for(let i=0;i<8;i++)O({t:'plakat',x:(i%2?-1:1)*60,d:120+i*290,w:i%2?-1:1,k:i})}
 // ===== Skate: Betonwelle =====
 else if(WE==='beton'){
  frei.push([0,-60,90,30]);
  // ---- Pumptrack ----
  for(let i=0;i<14;i++){const d=90+i*36;welle(-22,d,1.3,5.8,8);welle(22,d+18,1.3,5.8,8);if(i%2)welle(0,d+9,1.9,7,7)}
  for(let i=0;i<6;i++){const sg=i%2?1:-1,c=120+i*84;F({t:'vulkan',x:sg*47,c:c,h:4.6,R:21,kr:1,a:c-21,b:c+21,hw:21,rd:1})}tisch('s',0,180,6);tisch('m',0,400,6.5);tisch('seite',-40,300,4.5);tisch('seite',40,470,4.5);
  // ---- Bowls: Schüsseln (Krater) und Buckel, dazwischen Hüften ----
  for(const q of [[-26,660,3.6,22,13],[26,740,3.6,22,13],[0,850,4.2,24,14],[-30,960,3.6,22,13],[30,1040,3.6,22,13],[0,1150,4.4,25,15]]){F({t:'vulkan',x:q[0],c:q[1],h:q[2],R:q[3],kr:q[4],a:q[1]-q[3],b:q[1]+q[3],hw:q[3],rd:1});frei.push([q[0],q[1]-q[3],q[1]+q[3]+40,q[3]])}
  hip('m',26,640,6,-4.5);hip('m',-26,730,6,4.5);hip('m',30,940,6,-4.5);hip('m',-30,1030,6,4.5);tisch('pop',0,1220,6.5);
  for(const sg of [-1,1]){rail(sg*52,700,40,{col:sg>0?1:3,rh:.8});rail(sg*52,900,44,{col:sg>0?0:2,rh:.7,rb:1.4});rail(sg*52,1100,44,{box:1,col:sg>0?2:0,rh:.8})}
  // ---- Zwei Pipes ----
  {const sp=58+V*5.2;for(let d=1350;d+60<1620;d+=sp)tisch('m',20,d,6.5);for(let d=1700;d+60<1960;d+=sp)tisch('m',-20,d,6.5)}
  rail(46,1360,40,{col:1,pf:PF.dfd,rh:1});rail(46,1480,44,{col:2,rh:.8});rail(-46,1700,40,{col:3,pf:PF.knick,rh:1});rail(-46,1830,44,{box:1,col:0,rh:.9});tisch('xl',0,1620,7.5);
  // ---- Megarampe ----
  tisch('mega',0,2040,10);tisch('xxl',0,2230,10);tisch('xl',-36,2060,8);tisch('lang',36,2060,8.5);rail(-36,2200,60,{col:1,rh:1.1,pf:PF.dach});rail(36,2220,60,{col:3,rb:2.2,rh:.7});tisch('m',0,2420,7);
  for(const sd of [-1,1]){for(let d=40;d<2600;d+=58)O({t:'mast',x:sd*60,d:d+(sd>0?29:0),w:sd});for(let d=-20;d<2640;d+=13)O({t:'baum',x:sd*(66+r()*20),d:d+r()*9,s:.8+r()*.7,k:Math.floor(r()*3)});
   for(let d2=-20;d2<2640;d2+=24+r()*16)O({t:'haus',x:sd*(104+r()*40),d:d2,b:13+r()*9,h:11+r()*22,k:Math.floor(r()*1e4),w:sd,z:4})}
  for(let i=0;i<8;i++)O({t:'plakat',x:(i%2?-1:1)*59,d:150+i*300,w:i%2?-1:1,k:i})}
 // ===== Wasser: Kabelsee und Fjord =====
 else if(WE==='kabel'||WE==='fjord'){const K=WE==='kabel',wk=(k,x,d,hw)=>kick(k,x,d,hw,0,-1);
  if(K){
   wk('s',0,140,5);rail(-16,170,26,{box:1,rh:.6,col:2});wk('m',14,250,6);rail(-14,300,30,{col:3,rh:.7});wk('m',0,360,6.5);rail(16,400,30,{box:1,rh:.7,col:0});wk('pop',-14,440,5.5);
   // Drei Bahnen: links Slider, Mitte Kicker, rechts gemischt
   const SL=[(x,d,c)=>rail(x,d,36,{box:1,rh:.7,col:c}),(x,d,c)=>rail(x,d,40,{col:c,rh:.8,rb:1.5}),(x,d,c)=>rail(x,d,44,{col:c,pf:PF.dach}),(x,d,c)=>jib(x,d,32,{box:1,col:c,rh:1.1}),(x,d,c)=>rail(x,d,56,{col:c,pf:PF.dfd,rh:1})];
   for(let i=0;i<14;i++){const d=540+i*68;SL[i%5](-20,d,i%4);wk(['m','pop','xl','weit','m','xl'][i%6],0,d+20,i%6===2||i%6===5?7:6);if(i%2)SL[(i+2)%5](20,d+34,(i+1)%4);else wk(i%4?'m':'pop',20,d+30,5.5)}
   for(let i=0;i<12;i++)welle(Math.sin(i*1.7)*9,1540+i*46,1.9+.7*Math.sin(i*1.1+1),9.2,16);wk('pop',-16,1640,5.5);wk('pop',16,1760,5.5);wk('m',0,1900,6.5);wk('pop',-16,2010,5.5);
   wk('xl',0,2150,7.5);rail(-20,2160,60,{box:1,rh:.7,col:0});rail(20,2200,60,{col:2,rb:1.6,rh:.7});wk('xxl',0,2330,9);jib(-20,2360,40,{col:3});rail(20,2400,70,{col:1,pf:PF.dfd,rh:1});wk('m',-18,2520,6);wk('xl',14,2560,7.5);wk('mega',0,2700,9.5);rail(-20,2700,60,{col:2,pf:PF.dach});wk('m',0,2880,6.5)}
  else{
   for(let i=0;i<50;i++){const d=90+i*53;welle(6*Math.sin(i*1.3),d,2.3+.8*Math.sin(i*.9+1)+(d>2200?.6:0),10.5,22)}
   for(let i=0;i<17;i++){const d=150+i*150,x=(i%3-1)*10;wk(['m','pop','m','xl','pop'][i%5],x,d,i%5===3?7:5.5);rail(-x+(x?0:11),d+62,34+i%3*8,{holz:1,rh:.7+.1*(i%2),col:0});if(i%2)wk('pop',-x,d+100,5.5)}
   wk('mega',0,2690,9)}
  // Ufer: Bäume, Felsen, Lampen, Stände
  for(let d=-30;d<BERG.len+300;d+=9)for(const sd of [-1,1]){const u=uferX(d);if(r()<(K?.5:.8))O({t:'baum',x:sd*(u+9+r()*16),d:d+r()*7,s:.8+r()*.8,k:Math.floor(r()*3)});if(r()<.75)O({t:'baum',x:sd*(u+27+r()*60),d:d+r()*7,s:1+r()*1.1,k:Math.floor(r()*3)});if(!K&&r()<.4)O({t:'fels',x:sd*(u+4+r()*5),d:d+r()*7,s:1.2+r()*2.2})}
  if(K){for(let d=2120;d<2980;d+=34)for(const sd of [-1,1])O({t:'lampe',x:sd*(uferX(d)+3),d:d});for(let i=0;i<10;i++)O({t:'stand',x:(i%2?1:-1)*(uferX(40+i*62)+5.5),d:40+i*62,k:i,w:i%2?1:-1})}
  for(let i=0;i<8;i++){const d=180+i*330;O({t:'plakat',x:(i%2?-1:1)*(uferX(d)+5),d:d,w:i%2?-1:1,k:i})}}
 // ===== Wildspitz: der ganze Berg ein Park =====
 else if(WE==='spitz'){const {feld,spalte}=H,C=WELTEN.spitz.cl,L=k=>KICK[k].dep+flug(k)*1.8;
  for(const c of C){F(Object.assign({t:'couloir',hw:c.amp+c.bw,rd:c.wd},c));for(let d=c.a;d<c.b;d+=60)frei.push([coulX(c,d+30),d,d+60,c.bw+4])}
  const sd=(kind,x,d,hw,h)=>{const K=KICK[kind];wechte(x,d+K.dep+3,h,hw+10);return kick(kind,x,d,hw,1,-1)};
  const RA=[(x,d,c)=>rail(x,d,30,{box:1,rh:.6,col:c}),(x,d,c)=>rail(x,d,36,{col:c,rh:.95,pf:PF.knick}),(x,d,c)=>rail(x,d,34,{col:c,rh:.7,rb:2}),(x,d,c)=>rail(x,d,40,{col:c,rh:1.1,pf:PF.dfd}),(x,d,c)=>rail(x,d,32,{holz:1,rh:.8,col:0}),(x,d,c)=>rail(x,d,36,{col:c,rh:.8,pf:PF.dach}),(x,d,c)=>rail(x,d,30,{box:1,rh:.8,col:c,rb:.5}),(x,d,c)=>rail(x,d,38,{col:c,rh:.9,pf:PF.hoch})];
  frei.push([0,-60,115,R+40],[0,3700,4600,134]);O({t:'huette',x:-30,d:14,s:1.05,w:-1,k:4,r:8});
  // ---- Doppeltal und Gap-Strecke: in jedem Tal Tisch an Tisch, an den Talrändern Rails ----
  C.slice(0,2).forEach((c,n)=>{const K=n?['pop','m','xl','seite','l','m','weit','pop','pro','m','xl','pop','l']:['m','pop','l','seite','xl','m','pop','weit','m','pro','pop','xl','m'];
   for(let d=150+n*20,i=0;d<2230;i++){const k=K[i%K.length],x=coulX(c,d+12),gp=d>1200&&i%3===1;
    if(gp){kick(k==='seite'?'m':k,x,d,6.5,1);spalte(x,d+KICK[k==='seite'?'m':k].dep+flug(k==='seite'?'m':k)*.55,22,4)}else tisch(k,x,d,k==='pro'?9:k==='xl'||k==='l'?8:6.5);d+=L(k==='seite'&&gp?'m':k)+(gp?26:10)}
   for(let d=160+n*23,i=n*3;d<2260;d+=47,i++){const sg=i%2?1:-1;RA[i%8](coulX(c,d+15)+sg*13.5,d,i%4)}});
  // Grat zwischen den Tälern: Jibs, Container, Stufen und Step-downs
  for(let d=140,i=0;d<2260;d+=43,i++){const x=1+7*Math.sin(d/90),a=i%6;
   if(a===0)jib(x,d,30,{col:i%4});else if(a===1)wechte(x,d,4.5,12,.8);else if(a===2)platt('container',x,d,24,1.6,1.3,1.3,{rampe:1});else if(a===3)RA[(i+3)%8](x,d,(i+1)%4);else if(a===4){if(d>1200)sd('m',x,d,6.5,5);else kick('pop',x,d,6,1)}else feld(x,d,3,2,2.2)}
  // Aussenflanken: Wechten, Klippen und weite Absprünge
  for(let d=200,i=0;d<2240;d+=66,i++)for(const sg of [-1,1]){const x=sg*(134+6*Math.sin(d/50));if((i+(sg>0?1:0))%3===0)sd('weit',x,d,7,5);else if((i+(sg>0?1:0))%3===1)wechte(x,d,5,14);else kick('pop',x,d,6,1)}
  for(let d=160;d<2280;d+=21)for(const rx of [-32,36])if(r()<.4)O({t:'fels',x:rx+r()*8-4+6*Math.sin(d/70),d:d+r()*12,s:1.1+r()*1.5});
  // ---- Grosses Tal ----
  {const c=C[2],K=['xl','pro','l','mega','pop','xxl','xl','lang','pro','m'];
   for(let d=2380,i=0;d<3640-90;i++){const k=K[i%K.length];tisch(k,coulX(c,d+14),d,k==='mega'||k==='xxl'?10.5:k==='pro'||k==='lang'?9:8);d+=L(k)+12}
   for(let d=2390,i=0;d<3660;d+=52,i++){const sg=i%2?1:-1,x=coulX(c,d+15)+sg*18;if(i%4===3)hip('m',x-sg*3,d,6,sg*4.5);else RA[(i*3)%8](x,d,i%4)}
   for(let d=2400,i=0;d<3660;d+=58,i++)for(const sg of [-1,1]){const x=coulX(c,d)+sg*(c.bw+c.wd+16);if(Math.abs(x)>146)continue;const a=(i+(sg>0?2:0))%4;if(a===0)sd('m',x,d,6.5,4.5);else if(a===1)RA[(i+5)%8](x,d,(i+2)%4);else if(a===2)kissen(x,d,2,2.2);else kick('pop',x,d,6,1)}}
  wald(2500,3700,150,.04);
  // ---- Kessel ----
  tisch('xxl',0,3750,11);tisch('mega',0,3890,10.5);tisch('m',0,4020,8);tisch('pro',-72,3745,9);tisch('xl',-72,3860,8.5);tisch('l',-72,3950,8);stepup('xl',72,3745,8);hip('xl',72,3880,8.5,-6);tisch('pop',72,4010,7.5);tisch('pop',-40,4090,7);tisch('pop',40,4090,7);tisch('m',0,4170,8);
  for(let i=0;i<6;i++){RA[(i*3+1)%8](i%2?36:-36,3740+i*56,i%4);RA[(i*5)%8](i%2?-110:110,3760+i*56,(i+2)%4)}
  O({t:'huette',x:50,d:4340,s:1.2,w:1,k:2,r:8});fahnen(12,3720,56,135);for(let i=0;i<10;i++)O({t:'mast',x:(i%2?1:-1)*138,d:3720+i*70,w:i%2?1:-1,r:0});wald(3700,4800,136,0)}
 // ===== Skate, zweite Runde: Hafenkai, Steile Gasse, Rampenwerk =====
 else if(WE==='kai'||WE==='gasse'||WE==='rampen'){
  const treppe=(x,c,h,l,hw,ge)=>{F({t:'treppe',x:x,c:c,h:h,l:l,a:c-60,b:c+l+1,hw:hw+2,rd:6});O({t:'treppe',x:x,d:c,len:l,h:h,hw:hw,r:0});frei.push([x,c-35,c+l+V*2.4,hw+4]);for(const q of ge)rail(x+q[0],c-9,l+18,{rh:q[1]||.95,col:q[2]||0,dorf:1})};
  const bank=(x,d,len,hw,h)=>platt('mauer',x,d,len,hw||1.1,h||.75,(h||.75)-.05,{rampe:1});
  frei.push([0,-60,90,30]);
  if(WE==='kai'){
   tisch('m',0,130,7);platt('container',-24,150,26,1.6,1.3,1.3,{rampe:1});rail(24,170,40,{col:1,rh:.8});tisch('m',10,270,7);platt('container',-26,300,38,1.6,2.7,2.7,{n:3,rampe:1});bank(30,300,36);rail(-6,400,44,{col:3,pf:PF.knick});tisch('pop',22,430,6.5);
   // Stapelfeld: Containerstrassen in drei Bahnen, dazwischen Gaps
   for(let i=0;i<8;i++){const d=620+i*108,sg=i%2?1:-1;
    kick('m',sg*26,d,5.5,0,-1);platt('container',sg*26,d+12+V*.62,44,1.6,3,3,{n:3});platt('container',sg*26,d+12+V*.62+44,22,1.6,3,2.2,{n:2});
    platt('container',-sg*26,d+20,30,1.6,2.7,2.7,{n:2,rampe:1});rail(-sg*26,d+60,34,{col:i%4,rh:.9,pf:i%2?PF.dfd:undefined});
    tisch(['m','pop','xl','m'][i%4],0,d+30,7);bank(sg*8,d+84,22);rail(sg*46,d+10,60,{col:(i+2)%4,rh:.8})}
   // Pier
   rail(0,1520,80,{col:1,rh:1.1,pf:PF.dfd});rail(-20,1540,70,{col:3,rb:2.4,rh:.7});rail(20,1560,70,{box:1,col:0,rh:.9});tisch('xl',-36,1540,8);tisch('lang',36,1560,8.5);
   for(let i=0;i<5;i++){const d=1700+i*110,sg=i%2?1:-1;tisch(['xl','m','mega','pop','xl'][i],0,d,i===2?10:8);kick('m',sg*30,d+10,5.5,0,-1);platt('dach',sg*30,d+22+V*.55,24,4,3.9,3.1);rail(-sg*30,d+20,50,{col:i%4,rh:.9,pf:i%2?PF.dach:PF.hoch});bank(-sg*44,d+70,30)}
   for(const q of [[-66,300],[66,760],[-66,1240],[66,1700],[-66,2100]])O({t:'kran',x:q[0],d:q[1],w:Math.sign(q[0])});for(let i=0;i<80;i++){const sd=i%2?1:-1;O({t:'cont',x:sd*(66+r()*6),d:20+i*30,k:i,n:1+Math.floor(r()*3)})}
   for(let d=40;d<2400;d+=48){O({t:'mast',x:-59,d:d,w:-1});O({t:'mast',x:59,d:d+24,w:1})}}
  else if(WE==='gasse'){
   for(let i=0;i<30;i++){const d=110+i*66,eng=d>700&&d<1500,h=eng?3.6+(i%3)*.5:3+(i%3)*.4,l=eng?9:10,sg=i%2?1:-1;
    if(i%5===4){kick('m',sg*14,d,5,0,-1);platt('dach',sg*14,d+12+V*.55,20,3.6,3.9,3.1);tisch('m',-sg*10,d+8,6)}
    else{treppe(0,d,h,l,7,[[-4.5,.95,2],[4.5,.95,2]].concat(i%2?[[0,1,i%4]]:[]));bank(sg*17,d-26,22);if(i%3===0)rail(-sg*17,d+24,24,{col:i%4,rh:.8})}
    if(i%4===1)tisch('seite',sg*20,d+34,4.5)}
   treppe(0,2090,5.5,16,9,[[-6,.95,2],[0,1,1],[6,.95,2]]);
   for(const sd of [-1,1]){let d=-40;while(d<2260){const w=9+r()*6;O({t:'haus',x:sd*(36+w*.1),d:d+w/2,b:w,h:10+r()*10,k:Math.floor(r()*1e4),w:sd,z:1});d+=w+.5+r()}
    for(let d2=-20;d2<2260;d2+=22+r()*16)O({t:'haus',x:sd*(74+r()*40),d:d2,b:13+r()*9,h:12+r()*22,k:Math.floor(r()*1e4),w:sd,z:4});for(let d2=40;d2<2200;d2+=44)O({t:'lampe',x:sd*29,d:d2+(sd>0?22:0)})}}
  else{
   tisch('m',0,130,7.5);tisch('l',0,240,8);tisch('xl',0,370,8.5);tisch('m',-34,160,7);tisch('m',34,300,7);
   {const K=['mega','xxl','lang','mega','xl','xxl','mega'];let d=520;for(let i=0;i<K.length&&d<1380;i++){const k=K[i];tisch(k,0,d,10);d+=KICK[k].dep+flug(k)*1.8+16}}
   for(let i=0;i<7;i++){const d=540+i*132,sg=i%2?1:-1;tisch(['xl','lang','l','pro'][i%4],sg*36,d,8);rail(-sg*36,d+10,60,{col:i%4,rh:1,pf:[PF.dfd,PF.dach,undefined,PF.knick][i%4]});tisch('pop',-sg*36,d+84,6.5)}
   tisch('lang',30,1560,8.5);tisch('xl',30,1680,8);tisch('lang',-30,1820,8.5);tisch('xl',-30,1940,8);for(const sg of [-1,1]){tisch('l',sg*36,2080,8);tisch('m',sg*36,2190,7)}
   tisch('xxl',0,2330,10.5);tisch('mega',-36,2340,9.5);tisch('lang',36,2350,8.5);tisch('m',0,2560,7.5);tisch('pop',-30,2570,6.5);tisch('pop',30,2570,6.5);
   for(const sd of [-1,1]){for(let d=40;d<2800;d+=58)O({t:'mast',x:sd*60,d:d+(sd>0?29:0),w:sd});for(let d=-20;d<2840;d+=13)O({t:'baum',x:sd*(66+r()*20),d:d+r()*9,s:.8+r()*.7,k:Math.floor(r()*3)});for(let d2=-20;d2<2840;d2+=24+r()*16)O({t:'haus',x:sd*(104+r()*40),d:d2,b:13+r()*9,h:11+r()*22,k:Math.floor(r()*1e4),w:sd,z:4})}}
  for(let i=0;i<8;i++)O({t:'plakat',x:(i%2?-1:1)*(BERG.rand-3),d:140+i*280,w:i%2?-1:1,k:i})}
 // ===== Wasser, zweite Runde: Wildwasser, Regattasee, Hafenbecken =====
 else if(WE==='strom'||WE==='bojen'||WE==='becken'){const wk=(k,x,d,hw)=>kick(k,x,d,hw,0,-1);
  if(WE==='strom'){
   for(let i=0;i<60;i++){const d=80+i*42;welle(5*Math.sin(i*1.9),d,1.2+.9*Math.abs(Math.sin(i*.7))+(d>700?.6:0),7.5,15)}
   for(let i=0;i<16;i++){const d=180+i*150,x=(i%3-1)*6;wk(['m','pop','m','xl'][i%4],x,d,5.5);if(d>700){wechte(-x,d+70,2.6+.4*(i%3),14,.8);frei.push([-x,d+40,d+130,15])}}
   for(let i=0;i<46;i++){const d=720+i*40,x=(i*37%23)-11;let ok=true;for(const f of frei)if(d>f[1]-8&&d<f[2]+8&&Math.abs(x-f[0])<f[3]+3)ok=false;if(ok)O({t:'fels',x:x,d:d+r()*10,s:1+r()*1.2})}
   rail(8,260,30,{holz:1,rh:.7,col:0});rail(-8,560,34,{holz:1,rh:.8,col:0});rail(0,1700,36,{holz:1,rh:.8,col:0});rail(-7,2300,36,{holz:1,rh:.8,col:0})}
  else if(WE==='bojen'){const T=[];let d=320,i=0;
   while(d<1880){const sg=i%2?1:-1,eng=d>900&&d<1500,x=sg*(eng?13:18);T.push({x:x,d:d,hw:5.5,i:i});O({t:'fahne',x:sg*(eng?20:26),d:d,w:sg,k:i});O({t:'reifen',x:x,d:d,h:2.2,r0:3,r:0});d+=eng?44:56;i++}
   PARKTORE.bojen=T;wk('s',0,150,5);wk('m',0,1960,6.5);wk('xl',0,2110,7.5);wk('m',0,2260,6.5);rail(-18,1950,40,{box:1,rh:.7,col:1});rail(18,2100,40,{col:3,rb:1.5,rh:.7})}
  else{
   wk('m',0,140,6.5);wk('pop',-16,230,5.5);rail(16,240,40,{box:1,rh:.7,col:1});wk('xl',0,340,7.5);rail(-16,360,50,{col:3,rh:.8,pf:PF.dach});wk('m',14,480,6);
   for(let i=0;i<9;i++){const d=620+i*108,sg=i%2?1:-1;platt('container',sg*14,d,30,1.6,1.4,1.4,{rampe:1});rail(sg*14,d+44,40,{col:i%4,rh:.9,pf:i%2?PF.dfd:PF.knick});rail(-sg*16,d+10,90-i%3*10,{col:(i+2)%4,rh:.8,rb:i%3===2?2:0,box:i%3===1?1:0});wk(['m','pop','xl'][i%3],0,d+70,i%3===2?7:6)}
   {const K=['xl','mega','xxl','lang','mega','xxl'];let d=1640;for(const k of K){wk(k,0,d,9);d+=150}}for(let i=0;i<6;i++){const sg=i%2?1:-1;rail(sg*18,1660+i*150,70,{col:i%4,rh:1,pf:[PF.dfd,PF.dach,PF.hoch][i%3]});wk('pop',-sg*18,1730+i*150,5.5)}wk('m',0,2560,6.5)}
  const K2=WE==='becken';
  for(let d=-30;d<BERG.len+300;d+=9)for(const sd of [-1,1]){const u=uferX(d);if(!K2&&r()<.6)O({t:'baum',x:sd*(u+9+r()*16),d:d+r()*7,s:.8+r()*.8,k:Math.floor(r()*3)});if(!K2&&r()<.75)O({t:'baum',x:sd*(u+27+r()*60),d:d+r()*7,s:1+r()*1.1,k:Math.floor(r()*3)});if(WE==='strom'&&r()<.5)O({t:'fels',x:sd*(u+3+r()*5),d:d+r()*7,s:1.2+r()*2.4})}
  if(K2){for(let d=20;d<2700;d+=34)for(const sd of [-1,1])O({t:'lampe',x:sd*(uferX(d)+3),d:d});for(let i=0;i<90;i++){const sd=i%2?1:-1;O({t:'cont',x:sd*(uferX(i*30)+9+r()*5),d:20+i*30,k:i,n:1+Math.floor(r()*3)})}for(const q of [300,900,1500,2100])O({t:'kran',x:(q/300%2?1:-1)*(uferX(q)+16),d:q,w:q/300%2?1:-1})}
  if(WE==='bojen')for(let i=0;i<10;i++)O({t:'stand',x:(i%2?1:-1)*(uferX(40+i*62)+5.5),d:40+i*62,k:i,w:i%2?1:-1});
  for(let i=0;i<8;i++){const d=180+i*300;O({t:'plakat',x:(i%2?-1:1)*(uferX(d)+5),d:d,w:i%2?-1:1,k:i})}}
 // ===== Skate: Freipark =====
 else if(WE==='frei'){
  const treppe=(x,c,h,l,hw,ge)=>{F({t:'treppe',x:x,c:c,h:h,l:l,a:c-40,b:c+l+1,hw:hw+2,rd:5});O({t:'treppe',x:x,d:c,len:l,h:h,hw:hw,r:0});for(const q of ge)rail(x+q[0],c-7,l+14,{rh:q[1]||.8,col:q[2]||0,dorf:1})};
  const bank=(x,d,len,hw,h)=>platt('mauer',x,d,len,hw||1.1,h||.6,(h||.6)-.05,{rampe:1}),X=[-64,-32,0,32,64];
  frei.push([0,-60,115,100]);
  // Ledge-Platz
  for(let i=0;i<7;i++){const d=120+i*27;X.forEach((x,j)=>{const a=(i*2+j*3)%6;if(a===0)bank(x,d,18,1.1,.5);else if(a===1)rail(x,d,16,{rh:.4,col:(i+j)%4});else if(a===2)bank(x,d,14,2,.35);else if(a===3)rail(x,d,18,{box:1,rh:.45,col:(i+j)%4});else if(a===4&&i%2)tisch('seite',x,d,4)})}
  // Bowl-Platz
  for(const q of [[-56,420,2.6,17,10],[0,450,3,19,11],[56,480,2.6,17,10],[-28,560,2.6,17,10],[28,600,2.6,17,10],[-60,660,2.4,16,9],[60,680,2.4,16,9]])F({t:'vulkan',x:q[0],c:q[1],h:q[2],R:q[3],kr:q[4],a:q[1]-q[3],b:q[1]+q[3],hw:q[3],rd:1});
  for(let i=0;i<6;i++){rail((i%2?1:-1)*86,390+i*56,22,{rh:.5,col:i%4});bank((i%2?-1:1)*84,400+i*56,20,1.1,.6)}tisch('s',0,540,5.5);tisch('seite',-30,640,4.5);tisch('seite',30,700,4.5);
  // Pump-Platz
  for(let i=0;i<11;i++){const d=790+i*30;welle(-48,d,1,5,10);welle(48,d+15,1,5,10);if(i%2)welle(0,d+7,1.4,6,9)}
  for(let i=0;i<4;i++){const sg=i%2?1:-1,c=820+i*80;F({t:'vulkan',x:sg*82,c:c,h:3.4,R:18,kr:1,a:c-18,b:c+18,hw:18,rd:1})}tisch('s',-20,900,5.5);tisch('s',20,1000,5.5);rail(0,860,20,{rh:.45,col:1});rail(0,1060,22,{box:1,rh:.5,col:3});
  // Treppenplatz
  for(let i=0;i<5;i++){const d=1180+i*46;treppe(X[(i*2)%5],d,1.4,5,5,[[-3.2,.8,2],[3.2,.8,2]]);bank(X[(i*2+2)%5],d-4,18,1.1,.55);rail(X[(i*2+4)%5],d+6,18,{rh:.45,col:i%4});if(i%2)tisch('seite',X[(i*2+1)%5],d+10,4.5)}
  // Rampen zwischen den Plätzen: breite Treppen mit Handläufen, links und rechts Bänke
  for(const c of [322,722,1122]){for(const x of [-52,0,52])treppe(x,c,2.4,14,9,[[-6,.85,2],[0,.9,1],[6,.85,2]]);bank(-84,c-10,34,1.2,.7);bank(84,c-10,34,1.2,.7)}
  for(const sd of [-1,1]){let d=-40;while(d<1560){const w=11+r()*7;O({t:'haus',x:sd*(106+w*.1),d:d+w/2,b:w,h:9+r()*12,k:Math.floor(r()*1e4),w:sd,z:2});d+=w+2+r()*6}for(let d2=20;d2<1500;d2+=30){O({t:'lampe',x:sd*94,d:d2+(sd>0?15:0)});O({t:'baum',x:sd*(98+r()*3),d:d2+8,s:.7+r()*.3,k:Math.floor(r()*3)})}}}
 // ===== Skate, dritte Runde: Parkhaus, Schulgelände, Betongraben =====
 else if(WE==='phaus'||WE==='schule'||WE==='graben'){
  const treppe=(x,c,h,l,hw,ge)=>{F({t:'treppe',x:x,c:c,h:h,l:l,a:c-60,b:c+l+1,hw:hw+2,rd:6});O({t:'treppe',x:x,d:c,len:l,h:h,hw:hw,r:0});frei.push([x,c-35,c+l+V*2.4,hw+4]);for(const q of ge)rail(x+q[0],c-9,l+18,{rh:q[1]||.95,col:q[2]||0,dorf:1})};
  const bank=(x,d,len,hw,h)=>platt('mauer',x,d,len,hw||1.1,h||.75,(h||.75)-.05,{rampe:1});
  frei.push([0,-60,90,30]);
  if(WE==='phaus'){
   for(let i=0;i<8;i++){const a=60+i*270,sg=i%2?1:-1;
    // auf dem Deck: Bordsteine, Schranken (niedrige Rails), kleine Kicker
    for(let k=0;k<6;k++){const d=a+20+k*34;bank(sg*(12+k%2*22),d,22,1.2,.4);rail(-sg*(10+k%3*14),d+8,20,{rh:.5,col:(i+k)%4});if(k%3===1)tisch('seite',sg*40,d,4.5)}
    tisch(['m','pop','m','xl'][i%4],0,a+70,7);rail(sg*44,a+120,50,{col:i%4,rh:.9,pf:i%2?PF.knick:undefined});
    // an der Kante: links die Rampe hinunter, rechts ein Kicker über die Kante, in der Mitte eine Treppe
    kick('m',sg*30,a+214,6,0,-1);treppe(-sg*30,a+238,3.2,10,8,[[-5,.9,2],[5,.9,2]]);bank(0,a+200,30,1.3,.7);
    for(const x of [-52,52])O({t:'mast',x:x,d:a+130,w:Math.sign(x)})}
   tisch('xl',0,2240,8);
   for(const sd of [-1,1])for(let d2=-20;d2<2400;d2+=24+r()*16)O({t:'haus',x:sd*(74+r()*40),d:d2,b:13+r()*9,h:14+r()*24,k:Math.floor(r()*1e4),w:sd,z:4})}
  else if(WE==='schule'){
   for(let i=0;i<5;i++){const d=110+i*52,sg=i%2?1:-1;bank(sg*14,d,16,2.4,.8);bank(-sg*30,d+10,20,1.1,.5);rail(sg*36,d+16,22,{rh:.5,col:i%4});if(i%2)tisch('seite',0,d+20,4.5)}
   treppe(0,400,2.6,8,9,[[-6,.9,2],[0,.95,1],[6,.9,2]]);bank(-22,380,30);bank(22,390,30);tisch('m',-30,470,7);tisch('m',30,490,7);rail(0,520,40,{col:3,rh:.9});
   [[700,3.4,10,9],[980,4.4,12,10],[1280,5.4,14,10],[1560,4.6,13,10]].forEach((q,i)=>{const [c,h,l,hw]=q,sg=i%2?1:-1;treppe(0,c,h,l,hw,[[-hw+2.5,.95,2],[0,1,i%4],[hw-2.5,.95,2]]);
    bank(-hw-8,c-20,l+50,1.6,1.2);bank(hw+8,c-20,l+50,1.6,1.2);
    tisch(i%2?'m':'pop',sg*30,c+70,6.5);rail(-sg*30,c+80,44,{col:(i+1)%4,pf:i%2?PF.dfd:PF.knick,rh:1});bank(sg*8,c+120,26,2.2,.8);jib(-sg*14,c+150,28,{col:(i+2)%4});tisch('m',sg*34,c+170,6.5);rail(0,c+190,36,{box:1,rh:.7,col:i%4})});
   rail(0,1740,90,{col:1,rh:1.1,pf:PF.dfd});rail(-22,1760,70,{col:3,rh:.8,rb:2});rail(22,1780,70,{box:1,col:0,rh:.9});tisch('lang',-36,1900,8.5);tisch('xl',36,1900,8);tisch('lang',0,2000,9);tisch('m',-30,2120,7);tisch('m',30,2120,7);
   for(const sd of [-1,1]){let d=-40;while(d<2360){const w=16+r()*10;O({t:'haus',x:sd*(62+w*.1),d:d+w/2,b:w,h:9+r()*6,k:Math.floor(r()*1e4),w:sd,z:2});d+=w+4+r()*14}for(let d2=30;d2<2300;d2+=30){O({t:'baum',x:sd*(56+r()*2),d:d2,s:.8+r()*.4,k:Math.floor(r()*3)});if(d2%60<30)O({t:'lampe',x:sd*52,d:d2+12})}}}
  else{
   tisch('m',0,60,6);
   for(let i=0;i<40;i++){const d=150+i*52,a=i%8,x=(i%3-1)*3.2;if(d>840&&d<910||d>1620&&d<1690)continue;
    if(a===0||a===4)rail(x,d,26,{rh:.5,col:i%4});else if(a===1)tisch('s',x,d,3.6);else if(a===2)rail(x,d,24,{box:1,rh:.45,col:i%4});else if(a===5)tisch('seite',x,d,3.4);else if(a===6)bank(x,d,20,1.2,.45)}
   tisch('m',0,865,5.5);tisch('m',0,1645,5.5);tisch('xl',0,2270,7.5);
   for(const sd of [-1,1]){for(let d=-20;d<2460;d+=11)O({t:'baum',x:sd*(40+r()*18),d:d+r()*8,s:.8+r()*.7,k:Math.floor(r()*3)});for(let d=40;d<2400;d+=60)O({t:'mast',x:sd*33,d:d+(sd>0?30:0),w:sd});for(let d2=-20;d2<2460;d2+=24+r()*16)O({t:'haus',x:sd*(76+r()*40),d:d2,b:13+r()*9,h:11+r()*22,k:Math.floor(r()*1e4),w:sd,z:4})}}
  for(let i=0;i<8;i++)O({t:'plakat',x:(i%2?-1:1)*(BERG.rand-3),d:140+i*280,w:i%2?-1:1,k:i})}
 // ===== Wasser, dritte Runde: Brandung, Eissee, Gracht, Slider-Meile =====
 else if(WE==='brand'||WE==='eis'||WE==='gracht'||WE==='slider'){const wk=(k,x,d,hw)=>kick(k,x,d,hw,0,-1);
  const SL=[(x,d,c)=>rail(x,d,34,{box:1,rh:.7,col:c}),(x,d,c)=>rail(x,d,38,{col:c,rh:.8,rb:1.6}),(x,d,c)=>rail(x,d,40,{col:c,rh:.95,pf:PF.dach}),(x,d,c)=>rail(x,d,36,{col:c,rh:.9,pf:PF.knick}),(x,d,c)=>rail(x,d,48,{col:c,rh:1,pf:PF.dfd}),(x,d,c)=>jib(x,d,30,{box:1,col:c,rh:1}),(x,d,c)=>rail(x,d,36,{box:1,rh:.8,col:c,rb:.6}),(x,d,c)=>rail(x,d,40,{col:c,rh:.9,pf:PF.hoch})];
  if(WE==='brand'){
   // Wellen in Sätzen: drei bis fünf hohe Wellen, dann 120 m Ruhe
   let d=140,n=0;while(d<2900){const k=3+n%3,h=2.6+n*.14;for(let i=0;i<k;i++){welle(18*Math.sin(n+i),d,h+.3*i,13,40);if(i===1)wk(n%2?'pop':'m',(n%3-1)*16,d+20,6);d+=62}
    wk(['m','xl','m','pop'][n%4],(n%3-1)*-18,d+30,n%4===1?7.5:6);rail((n%2?1:-1)*24,d+50,40,{holz:1,rh:.7,col:0});d+=130;n++}
   wk('mega',0,2880,9)}
  else if(WE==='eis'){
   for(let i=0;i<17;i++){const d0=150+i*140,x=(i%3-1)*14;wk(['m','pop','xl','m','weit'][i%5],x,d0,i%5===2?7.5:6);SL[(i*3)%8](-x+(x?0:14),d0+60,2);if(d0>1800&&d0<2300)wk(['xl','mega','xxl'][i%3],0,d0+84,9)}
   for(let i=0;i<44;i++){const d0=720+i*26,x=((i*29)%41)-20;let ok=true;for(const o of OBJ)if((o.t==='kick'||o.t==='rail')&&Math.abs(o.d-d0)<46&&Math.abs(o.x-x)<9)ok=false;if(ok&&d0<1790&&Math.abs(x)>=7)O({t:'fels',eis:1,x:x,d:d0,s:1.6+r()*2.2})}}
  else if(WE==='gracht'){
   for(let i=0;i<34;i++){const d0=120+i*68,sg=i%2?1:-1;SL[i%8](sg*9.5,d0,i%4);if(i%2)wk(['m','pop','m','xl'][(i>>1)%4],-sg*5,d0+26,5.5);if(d0>1700&&d0<2200&&i%3===0)wk(['xl','xxl','mega'][(i/3|0)%3],0,d0+40,7.5)}}
  else{
   for(let i=0;i<20;i++){const d0=120+i*122,spt=d0>1800;for(let j=0;j<3;j++){const x=(j-1)*17,k=(i*3+j*5)%8,dd=d0+j*38;if(spt)rail(x,dd,80-j*8,{col:(i+j)%4,rh:.9,pf:[PF.dfd,PF.dach,PF.hoch][(i+j)%3]});else if(d0<800)rail(x,dd,34+j*4,{box:1,rh:.6+.1*j,col:(i+j)%4,rb:j===1?.5:0});else SL[k](x,dd,(i+j)%4)}}
   wk('m',0,60,6);wk('m',0,2470,6)}
  const U=WE==='gracht',E2=WE==='eis';
  for(let d=-30;d<BERG.len+300;d+=9)for(const sd of [-1,1]){const u=uferX(d);if(!U&&!E2&&WE!=='brand'&&r()<.6)O({t:'baum',x:sd*(u+9+r()*16),d:d+r()*7,s:.8+r()*.8,k:Math.floor(r()*3)});if(!U&&WE!=='brand'&&r()<(E2?.25:.7))O({t:'baum',x:sd*(u+27+r()*60),d:d+r()*7,s:1+r()*1.1,k:Math.floor(r()*3)});if(E2&&r()<.6)O({t:'fels',eis:1,x:sd*(u+4+r()*10),d:d+r()*7,s:1.6+r()*3})}
  if(U)for(const sd of [-1,1]){let d=-40;while(d<2560){const w=8+r()*6;O({t:'haus',x:sd*(uferX(d)+9+w*.1),d:d+w/2,b:w,h:11+r()*9,k:Math.floor(r()*1e4),w:sd,z:1});d+=w+.6+r()}for(let d2=20;d2<2500;d2+=36)O({t:'lampe',x:sd*(uferX(d2)+3),d:d2+(sd>0?18:0)})}
  if(WE==='slider')for(let i=0;i<10;i++)O({t:'stand',x:(i%2?1:-1)*(uferX(40+i*62)+5.5),d:40+i*62,k:i,w:i%2?1:-1});
  for(let i=0;i<8;i++){const d=180+i*300;O({t:'plakat',x:(i%2?-1:1)*(uferX(d)+5),d:d,w:i%2?-1:1,k:i})}}
 else if(typeof OW!=='undefined'&&OW[WE]){OW[WE].bau(H);if(typeof bergMoebel==='function')bergMoebel();if(typeof landFrei==='function'&&!OW[WE].mx)landFrei()}
 // ===== Arena: Slopestyle-Kurs =====
 else if(WE==='arena'){
  const knuckle=(x,d,hw,h)=>{F({t:'treppe',x:x,c:d,h:h,l:11,a:d-60,b:d+11,hw:hw,rd:7});frei.push([x,d-60,d+80,hw+6])};
  frei.push([0,-60,1950,94]);O({t:'huette',x:-34,d:16,s:1.1,w:-1,k:5,r:8});
  // Deck 1
  rail(-58,112,46,{col:0,rh:1.2,pf:PF.dfd});rail(-29,118,40,{box:1,col:1,rh:.6});platt('container',0,118,24,1.6,1.3,1.3,{rampe:1});rail(29,116,44,{col:2,rh:.7,rb:2.4});rail(58,112,48,{col:3,rh:1,pf:PF.knick});
  // Deck 2
  jib(-58,286,40,{col:1});rail(-29,310,50,{col:2,rh:.9,pf:PF.hoch});platt('container',0,304,34,1.7,2.7,2.7,{n:2,rampe:1});rail(29,310,48,{col:3,rh:.8,pf:PF.dach});jib(58,286,40,{col:0});
  // Deck 3
  rail(-58,500,60,{box:1,col:2,rh:.6,rb:.5});rail(-29,506,56,{col:3,rh:1,pf:PF.hoch});rail(0,500,70,{col:0,rh:1.25,pf:PF.dfd});rail(29,506,56,{box:1,col:1,rh:.9});rail(58,500,62,{col:2,rh:.7,rb:2.8});
  for(const d of [205,400,598])for(const sg of [-1,1])tisch('seite',sg*84,d,5);
  // Sprung-Deck 1: Hüfte links, gerader Tisch, Hüfte rechts
  hip('m',-54,722,7.5,-5);tisch('l',0,720,8.5);hip('m',54,722,7.5,5);
  // Sprung-Deck 2: Step-up, Profi-Tisch, zwei Booter
  stepup('xl',-54,900,8);tisch('pro',0,888,9.5);tisch('pop',54,896,7.5);tisch('pop',54,972,7.5);
  // Sprung-Deck 3: lange Rampe, Big Air, Knuckle mit grossem Kicker dahinter
  tisch('lang',-54,1096,9);tisch('xxl',0,1106,11);knuckle(54,1100,9,5.6);tisch('xl',54,1190,8.5);
  // Zielraum
  for(const sg of [-1,1]){F({t:'vulkan',x:sg*66,c:1380,h:6.5,R:27,kr:1,a:1353,b:1407,hw:27,rd:1});F({t:'vulkan',x:sg*66,c:1560,h:5.5,R:24,kr:1,a:1536,b:1584,hw:24,rd:1})}
  for(let i=0;i<3;i++)welle(0,1340+i*28,2,8,18);tisch('m',0,1450,8);tisch('s',-30,1580,6.5);tisch('s',30,1580,6.5);
  fahnen(24,60,70,96);for(let i=0;i<22;i++)O({t:'mast',x:(i%2?1:-1)*99,d:60+i*78,w:i%2?1:-1,r:0});for(let i=0;i<4;i++)O({t:'katze',x:(i%2?1:-1)*104,d:660+i*210,r:4});O({t:'station',x:60,d:1690,w:-1,k:1,r:13});
  wald(-50,1950,98,0)}
 // ===== Wellental: Fluss von oben bis unten =====
 else if(WE==='welle'){
  frei.push([0,-60,3200,108]);O({t:'huette',x:-34,d:16,s:1.1,w:-1,k:0,r:8});
  // ---- Pumpwellen: links Doppel, Mitte gross und weit, rechts Dreier ----
  for(let i=0;i<8;i++){const d=90+i*62;welle(-52,d,1.9,6.5,13);welle(-52,d+19,1.9,6.5,13);welle(52,d-4,1.5,5.5,13);welle(52,d+12,1.7,5.5,13);welle(52,d+28,1.5,5.5,13)}
  for(let i=0;i<5;i++)welle(0,110+i*98,3.1,11,15);for(const d of [150,340,520])for(const sg of [-1,1])tisch('seite',sg*92,d,5);tisch('s',0,160,6.5);tisch('s',0,356,6.5);
  // ---- Schlangenrinne ----
  F({t:'rinne',x:0,a:615,b:1385,h:6,hw:7,rd:20});for(let i=0;i<10;i++){const sg=i%2?1:-1,c=690+i*68;F({t:'vulkan',x:sg*25,c:c,h:6.5,R:22,kr:1,a:c-22,b:c+22,hw:22,rd:1})}
  kick('m',0,812,6.5);kick('pop',0,1016,6.5);kick('xl',0,1330,8);
  grat(-72,640,1360,3.5,6,16);grat(72,640,1360,3.5,6,16);
  for(const d of [680,840,1000])tisch('m',-74,d,7);tisch('l',-74,1180,8);tisch('pop',74,690,7);rail(74,790,44,{col:1,rh:.9,pf:PF.knick});tisch('pop',74,880,7);rail(74,980,50,{col:3,rh:.7,rb:2.2});tisch('weit',74,1080,7.5);tisch('m',74,1230,7);
  // ---- Dreifachpipe ----
  tisch('m',52,1450,7.5);tisch('l',52,1540,8);rail(8,1470,46,{col:0,rh:.9});rail(8,1570,46,{box:1,col:2,rh:.8});
  tisch('m',-52,1750,7.5);tisch('pop',-52,1840,7.5);rail(-8,1770,46,{col:1,rh:1,pf:PF.dach});rail(-8,1870,46,{col:3,rh:.7,rb:2});
  for(const sg of [-1,1]){rail(sg*62,2060,56,{col:sg>0?0:2,rh:1,pf:sg>0?PF.dfd:PF.knick});tisch('m',sg*64,2160,7)}
  // ---- Vulkanfeld und Grat ----
  for(const q of [[-56,2370,4.6,24,8],[56,2400,4.6,24,8],[0,2470,5.4,28,9],[-66,2560,4.2,22,7],[66,2580,4.2,22,7]]){F({t:'vulkan',x:q[0],c:q[1],h:q[2],R:q[3],kr:q[4],a:q[1]-q[3],b:q[1]+q[3],hw:q[3],rd:1})}
  grat(0,2610,2790,5,1.2,11);hip('xl',-34,2650,8,7);hip('xl',34,2650,8,-7);tisch('mega',0,2815,11);tisch('m',-64,2830,7);tisch('m',64,2830,7);
  fahnen(18,80,170,110);for(let i=0;i<10;i++)O({t:'mast',x:(i%2?1:-1)*112,d:1420+i*90,w:i%2?1:-1,r:0});wald(-50,3200,112,0)}}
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
PARKS.kar.ev=[SESS('ksession'),{id:'frei',name:'Freeride',sub:'Der ganze Berg gehört dir. Start wählen.',a:12,x:0},
 {id:'kline',name:'Vom Gipfel ins Tal',sub:'5 Kilometer ohne Piste. Jeder Trick zählt.',a:12,x:0,med:[1000,2600,5200]},
 {id:'krinne',name:'Rinnen und Spalten',sub:'Durch die mittlere Rinne und über den Eisbruch.',a:705,b:2500,x:0,med:[500,1200,2500]},
 {id:'kwald',name:'Kissen und Wald',sub:'Kissenfelder, Schlangenrinne und die Tische im Tal.',a:2505,x:0,med:[600,1500,3000]},
 {id:'kgas',name:'Vollgas',sub:'Fun-Level: Dauer-Turbo vom Gipfel bis ins Tal.',a:12,x:0,turbo:1,med:[1000,2600,5200]},
 {id:'kmond',name:'Mondsprung',sub:'Fun-Level: halbe Schwerkraft über Spalten und Klippen.',a:12,x:0,grav:.5,med:[1200,3000,6000]}];
PARKS.kar.sp=[
 {id:'e1',name:'Erster Step-down',t:'Von der Kante springen und unten stehen',a:120,b:330,x:0,ok:hat(l=>l.T>.8)},
 {id:'e2',name:'Gipfel-XL',t:'Grab über den grossen Step-down',a:500,b:720,x:0,ok:hat(l=>l.gr&&l.T>1)},
 {id:'e3',name:'Mittlere Rinne',t:'Ein 360 in der Rinne',a:1010,b:1240,x:0,ok:hat(l=>l.deg>=360)},
 {id:'e4',name:'Linke Rinne',t:'Zwei Kicker stehen, ohne Sturz',a:730,b:1140,x:-95,ok:s=>s.log.filter(l=>l.T>.6).length>=2&&!s.falls},
 {id:'e5',name:'Erste Spalte',t:'Über die Spalte springen und stehen',a:1600,b:1780,x:-60,ok:hat(l=>l.T>.6)},
 {id:'e6',name:'Grosse Spalte',t:'Ein Flip über die Spalte',a:1810,b:2040,x:-18,ok:hat(l=>l.fl>0)},
 {id:'e7',name:'Kissenfeld',t:'Viermal von den Kissen abheben',a:2520,b:2800,x:58,ok:s=>luft(s,4)},
 {id:'e8',name:'Stamm',t:'Zwölf Meter über den Stamm rutschen',a:2810,b:3000,x:150,ok:hat(l=>l.m>=12)},
 {id:'e9',name:'Naturpipe',t:'Zwei Sprünge über die Kante',a:3604,b:4008,x:-82,ok:s=>s.log.filter(l=>l.from==='pipe').length>=2},
 {id:'e10',name:'Schlangenrinne',t:'Bis zum Kicker am Ende, dann ein Trick',a:3540,b:4520,x:0,ok:hat(l=>l.from==='xl'&&(l.gr||l.fl||l.deg>=180))},
 {id:'e11',name:'Waldweg',t:'Step-down über den Weg, mit Grab',a:4130,b:4330,x:76,ok:hat(l=>l.gr)},
 {id:'e12',name:'Big Air im Tal',t:'Zwei Tricks in einem Sprung',a:4730,b:5100,x:0,ok:hat(l=>l.from==='xxl'&&(l.fl?1:0)+(l.gr?1:0)+(l.deg>=180?1:0)>=2)}];
PARKS.arena.ev=[SESS('asession'),{id:'frei',name:'Freeride',sub:'Kurs besichtigen. Start wählen.',a:12,x:0},
 {id:'alauf',name:'Contest-Lauf',sub:'Ein Lauf, von oben bis unten. Drei Rails, drei Sprünge. Jeder Trick zählt.',a:12,x:0,med:[900,2200,4400]},
 {id:'arail',name:'Rail-Jam',sub:'Nur die drei Rail-Decks. Lange rutschen, mit Trick auf das Rail.',a:12,b:690,x:0,med:[300,700,1400]},
 {id:'aair',name:'Big-Air-Final',sub:'Nur die drei Sprung-Decks.',a:695,b:1320,x:0,med:[500,1300,2600]},
 {id:'amond',name:'Mondsprung',sub:'Fun-Level: der Kurs bei halber Schwerkraft.',a:12,x:0,grav:.5,med:[1200,3000,6000]}];
PARKS.arena.sp=[
 {id:'r1',name:'Deck eins',t:'Zwölf Meter über das Down-Flat-Down',a:50,b:200,x:-58,ok:hat(l=>l.m>=12)},
 {id:'r2',name:'Container',t:'Über den Container fahren und abspringen',a:50,b:230,x:0,ok:s=>s.log.length>=1&&!s.falls},
 {id:'r3',name:'Drei Decks',t:'Auf jedem Deck ein Rail',a:50,b:640,x:29,ok:s=>s.log.filter(l=>l.from==='grind').length>=3},
 {id:'r4',name:'Sidehit',t:'Vom Sidehit am Rand, mit Grab',a:140,b:290,x:84,ok:hat(l=>l.gr)},
 {id:'r5',name:'Hüfte',t:'Über die Hüfte nach links und stehen',a:650,b:860,x:-54,ok:hat(l=>l.T>.6)},
 {id:'r6',name:'Step-up',t:'Hinauf aufs Plateau, mit Grab',a:830,b:1060,x:-54,ok:hat(l=>l.gr)},
 {id:'r7',name:'Doppel-Booter',t:'Beide Booter stehen, einer mit Flip',a:830,b:1090,x:54,ok:s=>s.log.filter(l=>l.from==='pop').length>=2&&s.log.some(l=>l.fl>0)&&!s.falls},
 {id:'r8',name:'Knuckle',t:'Über die Kante rollen und drehen',a:1030,b:1180,x:54,ok:hat(l=>l.deg>=180)},
 {id:'r9',name:'Big Air',t:'Ein 720 oder zwei Flips',a:1040,b:1320,x:0,ok:hat(l=>l.from==='xxl'&&(l.deg>=720||l.fl>=2))},
 {id:'r10',name:'Zielsprung',t:'Mit Trick ins Ziel',a:1380,b:1560,x:0,ok:hat(l=>l.gr||l.fl||l.deg>=180)}];
PARKS.welle.ev=[SESS('vsession'),{id:'frei',name:'Freeride',sub:'Im Fluss bleiben. Start wählen.',a:12,x:0},
 {id:'vline',name:'Die Flusslinie',sub:'Wellen, Rinne, drei Pipes, Vulkane. Jeder Trick zählt.',a:12,x:0,med:[900,2200,4500]},
 {id:'vpipe',name:'Pipe-Dreier',sub:'Alle drei Halfpipes hintereinander.',a:1405,b:2300,x:-52,med:[400,1000,2000]},
 {id:'vgas',name:'Vollgas',sub:'Fun-Level: Dauer-Turbo durchs ganze Tal.',a:12,x:0,turbo:1,med:[900,2200,4500]}];
PARKS.welle.sp=[
 {id:'v1',name:'Doppelwellen',t:'Dreimal von den Wellen abheben',a:50,b:420,x:-52,ok:s=>luft(s,3)},
 {id:'v2',name:'Grosse Welle',t:'Von der grossen Welle springen, mit Grab',a:60,b:330,x:0,ok:hat(l=>l.gr)},
 {id:'v3',name:'Steilwände',t:'Durch die Rinne bis zum ersten Kicker, dann ein Trick',a:610,b:960,x:0,ok:hat(l=>l.gr||l.fl||l.deg>=180)},
 {id:'v4',name:'Rinnen-Booter',t:'Ein Flip aus der Rinne',a:900,b:1150,x:0,ok:hat(l=>l.fl>0)},
 {id:'v5',name:'Schulterlinie',t:'Drei Kicker stehen, ohne Sturz',a:640,b:1160,x:-74,ok:s=>s.log.filter(l=>l.from==='m'&&l.T>.6).length>=3&&!s.falls},
 {id:'v6',name:'Erste Pipe',t:'Zwei Sprünge über die Kante',a:1424,b:1678,x:-52,ok:s=>s.log.filter(l=>l.from==='pipe').length>=2},
 {id:'v7',name:'Grosse Pipe',t:'Drei Sprünge, einer mit Grab',a:2024,b:2288,x:0,ok:s=>s.log.filter(l=>l.from==='pipe').length>=3&&s.log.some(l=>l.gr)},
 {id:'v8',name:'Krater',t:'Vom Krater abheben, mit Trick',a:2390,b:2620,x:0,ok:s=>luft(s,1)&&s.log.some(l=>l.gr||l.fl||l.deg)},
 {id:'v9',name:'Grat',t:'Über die Hüfte auf die andere Seite',a:2570,b:2800,x:-34,ok:hat(l=>l.T>.8)},
 {id:'v10',name:'Megakicker',t:'Drei Tricks in einem Sprung',a:2740,b:2975,x:0,ok:hat(l=>l.from==='mega'&&(l.fl?1:0)+(l.gr?1:0)+(l.deg>=180?1:0)>=3)}];
PARKS.horn.ev=[SESS('hsession'),{id:'frei',name:'Freeride',sub:'Such dir deine Linie durch die Wand. Start wählen.',a:12,x:0},
 {id:'hline',name:'Die Schwarzhorn-Linie',sub:'Vom Gipfel bis in den Auslauf. Jeder Trick zählt.',a:12,x:0,med:[1200,3000,6000]},
 {id:'hwand',name:'Nordwand',sub:'Durchs mittlere Couloir und über die Felsstufen.',a:12,b:1750,x:0,med:[600,1500,3000]},
 {id:'hschlucht',name:'Schluchtfahrt',sub:'Die ganze Schlucht, Kurve um Kurve.',a:1745,b:2760,x:0,med:[500,1300,2600]},
 {id:'hwald',name:'Blockwald',sub:'Blöcke, Rinnen, Stämme und der Big Air.',a:2755,x:0,med:[500,1200,2400]},
 {id:'hgas',name:'Vollgas',sub:'Fun-Level: Dauer-Turbo durch die ganze Wand.',a:12,x:0,turbo:1,med:[1200,3000,6000]}];
{const C=WELTEN.horn.cl;PARKS.horn.sp=[
 {id:'h1',name:'Einstieg',t:'Über die Kante ins mittlere Couloir und stehen',a:40,b:200,x:coulX(C[1],84),ok:hat(l=>l.T>.5)},
 {id:'h2',name:'Linkes Couloir',t:'Drei Sprünge stehen, ohne Sturz',a:130,b:520,x:coulX(C[0],150),ok:s=>s.log.filter(l=>l.T>.5).length>=3&&!s.falls},
 {id:'h3',name:'Rechtes Couloir',t:'Ein Grab im Couloir',a:400,b:760,x:coulX(C[2],420),ok:hat(l=>l.gr)},
 {id:'h4',name:'Engstelle',t:'Ein 360 im mittleren Couloir',a:560,b:1000,x:coulX(C[1],580),ok:hat(l=>l.deg>=360)},
 {id:'h5',name:'Erstes Band',t:'Über das Felsband springen und stehen',a:1010,b:1190,x:-18,ok:hat(l=>l.T>.9)},
 {id:'h6',name:'Bänderlauf',t:'Drei Felsbänder hintereinander, ohne Sturz',a:1010,b:1480,x:0,ok:s=>s.log.filter(l=>l.T>.6).length>=3&&!s.falls},
 {id:'h7',name:'Schluchteingang',t:'Hinein in die Schlucht, der erste Kicker mit Trick',a:1745,b:1960,x:coulX(C[3],1760),ok:hat(l=>l.gr||l.fl||l.deg>=180)},
 {id:'h8',name:'Schluchtmitte',t:'Ein Flip in der Schlucht',a:2150,b:2480,x:coulX(C[3],2170),ok:hat(l=>l.fl>0)},
 {id:'h9',name:'Kleine Rinne',t:'Fünfmal abheben',a:1800,b:2300,x:coulX(C[4],1820),ok:s=>s.log.length>=5},
 {id:'h10',name:'Stämme',t:'Zwei Stämme rutschen',a:2790,b:3080,x:28,ok:s=>s.log.filter(l=>l.from==='grind').length>=2},
 {id:'h11',name:'Waldrinne',t:'Drei Sprünge stehen, ohne Sturz',a:2790,b:3160,x:coulX(C[5],2810),ok:s=>s.log.filter(l=>l.T>.5).length>=3&&!s.falls},
 {id:'h12',name:'Big Air',t:'Zwei Tricks in einem Sprung',a:3420,b:3760,x:0,ok:hat(l=>l.from==='xxl'&&(l.fl?1:0)+(l.gr?1:0)+(l.deg>=180?1:0)>=2)}]}
PARKS.plaza.ev=[SESS('qsession'),{id:'frei',name:'Freeride',sub:'Durch die Plaza rollen. Start wählen.',a:12,x:0},
 {id:'qline',name:'Die Plaza-Line',sub:'Von der ersten Treppe bis zur Holzrampe. Jeder Trick zählt.',a:12,x:0,med:[500,1300,2600]},
 {id:'qflach',name:'Technik-Session',sub:'Nur der flache Platz: Ledges, Pads und niedrige Rails.',a:865,b:1140,x:0,med:[150,400,800]},
 {id:'qmond',name:'Mondskate',sub:'Fun-Level: halbe Schwerkraft über alle Treppen.',a:12,x:0,grav:.5,med:[700,1800,3600]}];
PARKS.plaza.sp=[
 {id:'q1',name:'Erste Treppe',t:'Die Treppe hinunterspringen und stehen',a:90,b:240,x:0,ok:hat(l=>l.T>.4)},
 {id:'q2',name:'Handlauf',t:'Zehn Meter auf dem Handlauf',a:280,b:420,x:0,ok:hat(l=>l.m>=10)},
 {id:'q3',name:'Kickflip',t:'Ein Kickflip über die dritte Treppe',a:460,b:620,x:4,ok:hat(l=>l.bf)},
 {id:'q4',name:'Ledge-Linie',t:'Drei Grinds hintereinander',a:860,b:1130,x:-14,ok:s=>s.log.filter(l=>l.from==='grind').length>=3},
 {id:'q5',name:'Hüfte',t:'Über die Hüfte und stehen',a:1150,b:1290,x:10,ok:hat(l=>l.T>.5)},
 {id:'q6',name:'Dachgap',t:'Vom Kicker aufs Dach',a:1180,b:1320,x:-24,ok:s=>s.log.length>=1&&!s.falls},
 {id:'q7',name:'Grosse Treppe',t:'Ein Flip-Trick über die grosse Treppe',a:1820,b:1980,x:4,ok:hat(l=>l.bf&&l.T>.6)},
 {id:'q8',name:'Langes Rail',t:'Zwanzig Meter auf dem langen Rail',a:1930,b:2090,x:0,ok:hat(l=>l.m>=20)},
 {id:'q9',name:'Holzrampe',t:'Ein 360 über die lange Rampe',a:2200,b:2440,x:0,ok:hat(l=>l.deg>=360)}];
PARKS.beton.ev=[SESS('tsession'),{id:'frei',name:'Freeride',sub:'Durch den Park fliessen. Start wählen.',a:12,x:0},
 {id:'tline',name:'Die Betonlinie',sub:'Vom Pumptrack bis zur Megarampe. Jeder Trick zählt.',a:12,x:0,med:[600,1500,3000]},
 {id:'tpipe',name:'Pipe-Doppel',sub:'Beide Halfpipes hintereinander.',a:1305,b:2000,x:-32,med:[300,800,1600]},
 {id:'tgas',name:'Vollgas',sub:'Fun-Level: Dauer-Turbo durch den ganzen Park.',a:12,x:0,turbo:1,med:[600,1500,3000]}];
PARKS.beton.sp=[
 {id:'t1',name:'Pumpen',t:'Dreimal von den Wellen abheben',a:60,b:400,x:0,ok:s=>luft(s,3)},
 {id:'t2',name:'Steilkurve',t:'Über die Steilkurve und zurück auf die Bahn',a:80,b:330,x:-22,ok:s=>s.d>300&&!s.falls},
 {id:'t3',name:'Erste Schüssel',t:'Aus der Schüssel springen, mit Trick',a:600,b:820,x:-26,ok:hat(l=>l.gr||l.bf||l.deg>=180)},
 {id:'t4',name:'Hüften',t:'Zwei Hüften stehen, ohne Sturz',a:600,b:1090,x:26,ok:s=>s.log.filter(l=>l.T>.5).length>=2&&!s.falls},
 {id:'t5',name:'Linke Pipe',t:'Zwei Sprünge über die Kante',a:1324,b:1608,x:-32,ok:s=>s.log.filter(l=>l.from==='pipe').length>=2},
 {id:'t6',name:'Rechte Pipe',t:'Zwei Sprünge, einer mit Grab',a:1674,b:1958,x:32,ok:s=>s.log.filter(l=>l.from==='pipe').length>=2&&s.log.some(l=>l.gr)},
 {id:'t7',name:'Megarampe',t:'Zwei Tricks in einem Sprung',a:1980,b:2230,x:0,ok:hat(l=>l.from==='mega'&&(l.bf?1:0)+(l.gr?1:0)+(l.deg>=180?1:0)>=2)},
 {id:'t8',name:'Big Air',t:'Ein 360 über den Big Air',a:2170,b:2420,x:0,ok:hat(l=>l.deg>=360&&l.from==='xxl')}];
PARKS.kabel.ev=[SESS('lsession'),{id:'frei',name:'Freeride',sub:'Einmal über den See. Start wählen.',a:12,x:0},
 {id:'lline',name:'Die Seelinie',sub:'Vom Einstieg bis in die Big-Air-Bucht. Jeder Trick zählt.',a:12,x:0,med:[600,1500,3000]},
 {id:'lslide',name:'Slider-Bahn',sub:'Nur die linke Bahn: ein Slider nach dem anderen.',a:505,b:1500,x:-20,med:[300,700,1400]},
 {id:'lair',name:'Big-Air-Bucht',sub:'Die grossen Rampen am Ende.',a:2105,x:0,med:[400,1000,2000]},
 {id:'lgas',name:'Vollgas',sub:'Fun-Level: die Winde zieht mit voller Kraft.',a:12,x:0,turbo:1,med:[600,1500,3000]}];
PARKS.kabel.sp=[
 {id:'l1',name:'Erster Kicker',t:'Springen und stehen',a:80,b:240,x:0,ok:hat(l=>l.T>.5)},
 {id:'l2',name:'Erste Box',t:'Fünfzehn Meter rutschen',a:100,b:260,x:-16,ok:hat(l=>l.m>=15)},
 {id:'l3',name:'Slider-Serie',t:'Drei Slider hintereinander',a:505,b:800,x:-20,ok:s=>s.log.filter(l=>l.from==='grind').length>=3},
 {id:'l4',name:'Kickerbahn',t:'Drei Kicker stehen, ohne Sturz',a:505,b:800,x:0,ok:s=>s.log.filter(l=>l.T>.5).length>=3&&!s.falls},
 {id:'l5',name:'Wellen-Booter',t:'Ein Flip im Wellenfeld',a:1580,b:1800,x:-16,ok:hat(l=>l.fl>0)},
 {id:'l6',name:'Grosse Rampe',t:'Ein 360 über die grosse Rampe',a:2090,b:2320,x:0,ok:hat(l=>l.deg>=360)},
 {id:'l7',name:'Big Air',t:'Zwei Tricks in einem Sprung',a:2270,b:2520,x:0,ok:hat(l=>l.from==='xxl'&&(l.fl?1:0)+(l.gr?1:0)+(l.deg>=180?1:0)>=2)},
 {id:'l8',name:'Schlussrampe',t:'Ein Flip über die Megarampe',a:2640,b:2880,x:0,ok:hat(l=>l.fl>0&&l.from==='mega')}];
PARKS.fjord.ev=[SESS('jsession'),{id:'frei',name:'Freeride',sub:'Mit der Dünung durch den Fjord. Start wählen.',a:12,x:0},
 {id:'jline',name:'Die Fjordlinie',sub:'Von der Mündung bis zur grössten Welle. Jeder Trick zählt.',a:12,x:0,med:[500,1300,2600]},
 {id:'jmond',name:'Fliegender Fisch',sub:'Fun-Level: halbe Schwerkraft auf den Wellen.',a:12,x:0,grav:.5,med:[700,1800,3600]}];
PARKS.fjord.sp=[
 {id:'j1',name:'Dünung',t:'Dreimal von den Wellen abheben',a:60,b:420,x:0,ok:s=>luft(s,3)},
 {id:'j2',name:'Treibholz',t:'Zwölf Meter über den Stamm rutschen',a:150,b:300,x:10,ok:hat(l=>l.m>=12)},
 {id:'j3',name:'Wellenrampe',t:'Ein Grab über die Rampe',a:540,b:720,x:10,ok:hat(l=>l.gr)},
 {id:'j4',name:'Enge',t:'Fünfmal abheben, ohne Sturz',a:700,b:1200,x:0,ok:s=>s.log.length>=5&&!s.falls},
 {id:'j5',name:'Kessel',t:'Ein Flip im Kessel',a:1500,b:1800,x:0,ok:hat(l=>l.fl>0)},
 {id:'j6',name:'Schlusssprung',t:'Zwei Tricks über die letzte Rampe',a:2620,b:2790,x:0,ok:hat(l=>(l.fl?1:0)+(l.gr?1:0)+(l.deg>=180?1:0)>=2)}];
PARKS.spitz.ev=[SESS('ysession'),{id:'frei',name:'Freeride',sub:'Der ganze Berg ist Park. Start wählen.',a:12,x:0},
 {id:'yline',name:'Die Wildspitz-Linie',sub:'Vom Gipfel durchs linke Tal bis in den Kessel. Jeder Trick zählt.',a:12,x:-72,med:[2500,6000,12000]},
 {id:'ytal',name:'Doppeltal',sub:'Tisch an Tisch durchs rechte Tal.',a:12,b:1200,x:74,med:[800,2000,4000]},
 {id:'ygap',name:'Gap-Strecke',sub:'Über alle Spalten.',a:1205,b:2300,x:-72,med:[800,2000,4000]},
 {id:'ygross',name:'Grosses Tal',sub:'Die dicken Sprünge, einer nach dem anderen.',a:2340,b:3700,x:0,med:[1000,2600,5200]},
 {id:'yjam',name:'Kessel-Jam',sub:'Big Air, Megakicker und sechs Rails.',a:3705,x:0,med:[600,1500,3000]},
 {id:'ygas',name:'Vollgas',sub:'Fun-Level: Dauer-Turbo durch den ganzen Park.',a:12,x:-72,turbo:1,med:[2500,6000,12000]}];
{const C=WELTEN.spitz.cl;PARKS.spitz.sp=[
 {id:'y1',name:'Erster Tisch',t:'Springen und stehen',a:100,b:260,x:coulX(C[0],150),ok:hat(l=>l.T>.5)},
 {id:'y2',name:'Talrand',t:'Zwei Rails am Talrand',a:120,b:330,x:coulX(C[0],175)-13.5,ok:s=>s.log.filter(l=>l.from==='grind').length>=2},
 {id:'y3',name:'Vier am Stück',t:'Vier Tische stehen, ohne Sturz',a:120,b:560,x:coulX(C[1],170),ok:s=>s.log.filter(l=>l.T>.5).length>=4&&!s.falls},
 {id:'y4',name:'Grat-Jib',t:'Vom Kicker aufs Rail',a:100,b:260,x:1,ok:hat(l=>l.m>=8)},
 {id:'y5',name:'Erste Spalte',t:'Über die Spalte, mit Grab',a:1200,b:1420,x:coulX(C[0],1230),ok:hat(l=>l.gr)},
 {id:'y6',name:'Step-down',t:'Vom Grat hinunter und stehen',a:1260,b:1460,x:1,ok:hat(l=>l.T>.8)},
 {id:'y7',name:'Grosses Tal',t:'Ein 360 über den ersten grossen Tisch',a:2330,b:2560,x:coulX(C[2],2394),ok:hat(l=>l.deg>=360)},
 {id:'y8',name:'Talwand',t:'Über die Hüfte an die Talwand',a:2500,b:2700,x:coulX(C[2],2561)-15,ok:hat(l=>l.T>.5)},
 {id:'y9',name:'Megakicker',t:'Zwei Tricks in einem Sprung',a:2700,b:3100,x:coulX(C[2],2800),ok:hat(l=>(l.fl?1:0)+(l.gr?1:0)+(l.deg>=180?1:0)>=2)},
 {id:'y10',name:'Kessel-Rails',t:'Drei Rails hintereinander',a:3705,b:3960,x:-36,ok:s=>s.log.filter(l=>l.from==='grind').length>=3},
 {id:'y11',name:'Big Air',t:'Drei Tricks in einem Sprung',a:3700,b:3890,x:0,ok:hat(l=>l.from==='xxl'&&(l.fl?1:0)+(l.gr?1:0)+(l.deg>=180?1:0)>=3)},
 {id:'y12',name:'Step-up',t:'Hinauf aufs Plateau, mit Grab',a:3700,b:3890,x:72,ok:hat(l=>l.gr)}]}
PARKS.kai.ev=[SESS('ksess2'),{id:'frei',name:'Freeride',sub:'Durch den Hafen rollen. Start wählen.',a:12,x:0},
 {id:'kailine',name:'Die Hafenlinie',sub:'Vom Hafentor bis ans Ende des Piers. Jeder Trick zählt.',a:12,x:0,med:[500,1300,2600]},
 {id:'kaistapel',name:'Stapellauf',sub:'Nur das Stapelfeld: von Container zu Container.',a:605,b:1500,x:-26,med:[300,700,1400]},
 {id:'kaigas',name:'Vollgas',sub:'Fun-Level: Dauer-Turbo durch den Hafen.',a:12,x:0,turbo:1,med:[500,1300,2600]}];
PARKS.kai.sp=[
 {id:'ka1',name:'Laderampe',t:'Über den ersten Container fahren',a:90,b:260,x:-24,ok:s=>s.d>250&&!s.falls},
 {id:'ka2',name:'Containerstrasse',t:'Vom Kicker auf den Stapel und weiter auf den zweiten',a:590,b:760,x:-26,ok:s=>s.log.length>=1&&!s.falls},
 {id:'ka3',name:'Hafenrail',t:'Zwanzig Meter auf dem langen Rail',a:600,b:740,x:-46,ok:hat(l=>l.m>=20)},
 {id:'ka4',name:'Kickflip-Gap',t:'Ein Kickflip über den mittleren Kicker',a:820,b:1000,x:0,ok:hat(l=>l.bf)},
 {id:'ka5',name:'Pier-Rail',t:'Dreissig Meter auf dem Pier-Rail',a:1480,b:1640,x:0,ok:hat(l=>l.m>=30)},
 {id:'ka6',name:'Megarampe am Pier',t:'Zwei Tricks in einem Sprung',a:1880,b:2100,x:0,ok:hat(l=>(l.bf?1:0)+(l.gr?1:0)+(l.deg>=180?1:0)>=2)},
 {id:'ka7',name:'Letztes Dach',t:'Vom Kicker aufs Dach',a:2100,b:2260,x:30,ok:s=>s.log.length>=1&&!s.falls}];
PARKS.gasse.ev=[SESS('gsess2'),{id:'frei',name:'Freeride',sub:'Die Gasse hinunter. Start wählen.',a:12,x:0},
 {id:'gline',name:'Gassenlauf',sub:'Von der Oberstadt bis zur Schlusstreppe. Jeder Trick zählt.',a:12,x:0,med:[600,1500,3000]},
 {id:'geng',name:'Engpass',sub:'Nur der steile Teil: Treppe an Treppe.',a:705,b:1500,x:0,med:[300,800,1600]},
 {id:'gmond',name:'Mondskate',sub:'Fun-Level: halbe Schwerkraft über alle Treppen.',a:12,x:0,grav:.5,med:[800,2000,4000]}];
PARKS.gasse.sp=[
 {id:'g1',name:'Erste Treppe',t:'Hinunterspringen und stehen',a:60,b:200,x:0,ok:hat(l=>l.T>.4)},
 {id:'g2',name:'Drei Treppen',t:'Drei Treppen stehen, ohne Sturz',a:60,b:330,x:0,ok:s=>s.log.filter(l=>l.T>.4).length>=3&&!s.falls},
 {id:'g3',name:'Handlauf',t:'Zehn Meter auf dem Handlauf',a:130,b:260,x:4.5,ok:hat(l=>l.m>=10)},
 {id:'g4',name:'Dachgap',t:'Vom Kicker aufs Dach',a:330,b:470,x:14,ok:s=>s.log.length>=1&&!s.falls},
 {id:'g5',name:'Engpass',t:'Vier Treppen, eine mit Flip-Trick',a:700,b:1000,x:0,ok:s=>s.log.filter(l=>l.T>.4).length>=4&&s.log.some(l=>l.bf)&&!s.falls},
 {id:'g6',name:'Schlusstreppe',t:'Ein Flip-Trick über die lange Treppe',a:2020,b:2180,x:3,ok:hat(l=>l.bf&&l.T>.6)}];
PARKS.rampen.ev=[SESS('rsess2'),{id:'frei',name:'Freeride',sub:'Von Rampe zu Rampe. Start wählen.',a:12,x:0},
 {id:'rline',name:'Die Rampenlinie',sub:'Alle grossen Sprünge und die drei Pipes. Jeder Trick zählt.',a:12,x:0,med:[800,2000,4000]},
 {id:'rmega',name:'Megastrasse',sub:'Nur die Megarampen.',a:505,b:1500,x:0,med:[500,1200,2400]},
 {id:'rpipe',name:'Pipe-Dreier',sub:'Alle drei Halfpipes.',a:1505,b:2300,x:-30,med:[300,800,1600]},
 {id:'rmond',name:'Mondskate',sub:'Fun-Level: halbe Schwerkraft über die Megarampen.',a:12,x:0,grav:.5,med:[1000,2600,5200]}];
PARKS.rampen.sp=[
 {id:'ra1',name:'Aufwärmen',t:'Drei Sprünge stehen, ohne Sturz',a:80,b:480,x:0,ok:s=>s.log.filter(l=>l.T>.5).length>=3&&!s.falls},
 {id:'ra2',name:'Erste Megarampe',t:'Ein 360',a:470,b:700,x:0,ok:hat(l=>l.deg>=360)},
 {id:'ra3',name:'Megastrasse',t:'Zwei Megarampen, je mit Trick',a:470,b:940,x:0,ok:s=>s.log.filter(l=>l.bf||l.gr||l.deg>=180).length>=2&&!s.falls},
 {id:'ra4',name:'Lange Rampe',t:'Kickflip und Grab in einem Sprung',a:500,b:720,x:-36,ok:hat(l=>l.bf&&l.gr)},
 {id:'ra5',name:'Erste Pipe',t:'Zwei Sprünge über die Kante',a:1524,b:1758,x:-30,ok:s=>s.log.filter(l=>l.from==='pipe').length>=2},
 {id:'ra6',name:'Grosse Pipe',t:'Drei Sprünge, einer mit Grab',a:2044,b:2278,x:0,ok:s=>s.log.filter(l=>l.from==='pipe').length>=3&&s.log.some(l=>l.gr)},
 {id:'ra7',name:'Big Air',t:'Zwei Tricks in einem Sprung',a:2290,b:2560,x:0,ok:hat(l=>l.from==='xxl'&&(l.bf?1:0)+(l.gr?1:0)+(l.deg>=180?1:0)>=2)}];
PARKS.strom.ev=[SESS('ssess2'),{id:'frei',name:'Freeride',sub:'Den Fluss hinunter. Start wählen.',a:12,x:0},
 {id:'sline',name:'Die Flusslinie',sub:'Vom Oberlauf durch die Klamm. Jeder Trick zählt.',a:12,x:0,med:[500,1300,2600]},
 {id:'sgas2',name:'Hochwasser',sub:'Fun-Level: Dauer-Turbo durch die Stromschnellen.',a:12,x:0,turbo:1,med:[500,1300,2600]}];
PARKS.strom.sp=[
 {id:'st1',name:'Erste Wellen',t:'Dreimal von den Wellen abheben',a:50,b:400,x:0,ok:s=>luft(s,3)},
 {id:'st2',name:'Treibholz',t:'Zwölf Meter über den Stamm rutschen',a:200,b:340,x:8,ok:hat(l=>l.m>=12)},
 {id:'st3',name:'Erste Stufe',t:'Über die Stufe springen und stehen',a:740,b:960,x:0,ok:hat(l=>l.T>.5)},
 {id:'st4',name:'Felsenslalom',t:'Durch die Stromschnellen, ohne Sturz',a:700,b:1300,x:0,ok:s=>s.d>1290&&!s.falls},
 {id:'st5',name:'Klamm',t:'Fünfmal abheben, einmal mit Flip',a:1600,b:2200,x:0,ok:s=>s.log.length>=5&&s.log.some(l=>l.fl>0)},
 {id:'st6',name:'Letzte Stufe',t:'Mit Grab über die Stufe',a:2280,b:2560,x:0,ok:hat(l=>l.gr)}];
PARKS.bojen.ev=[SESS('bsess3'),{id:'frei',name:'Freeride',sub:'Um die Bojen ohne Uhr. Start wählen.',a:12,x:0},
 {id:'bojenlauf',name:'Bojenslalom',sub:'Um alle Bojen, so schnell es geht. Eine verpasste Boje kostet zwei Sekunden. Der Geist fährt deine Bestzeit.',a:12,x:0,zeit:[128,116,108]}];
PARKS.bojen.sp=[
 {id:'bo1',name:'Sechs Bojen',t:'Sechs Bojen ohne Fehler',a:260,b:680,x:0,ok:s=>s.gi>=6&&!s.miss},
 {id:'bo2',name:'Enges Feld',t:'Zehn enge Bojen ohne Fehler',a:880,b:1360,x:0,ok:s=>s.gi>=10&&!s.miss},
 {id:'bo3',name:'Zielbucht',t:'Drei Sprünge, einer mit Flip',a:1900,b:2380,x:0,ok:s=>s.log.filter(l=>l.T>.5).length>=3&&s.log.some(l=>l.fl>0)}];
PARKS.becken.ev=[SESS('bsess4'),{id:'frei',name:'Freeride',sub:'Durchs Hafenbecken. Start wählen.',a:12,x:0},
 {id:'beline',name:'Die Nachtlinie',sub:'Von der Einfahrt bis unters Flutlicht. Jeder Trick zählt.',a:12,x:0,med:[700,1800,3600]},
 {id:'beair',name:'Flutlicht-Final',sub:'Nur die sechs grossen Rampen.',a:1605,x:0,med:[500,1300,2600]},
 {id:'begas',name:'Vollgas',sub:'Fun-Level: die Winde zieht mit voller Kraft.',a:12,x:0,turbo:1,med:[700,1800,3600]}];
PARKS.becken.sp=[
 {id:'be1',name:'Einfahrt',t:'Zwei Rampen stehen',a:90,b:330,x:0,ok:s=>s.log.filter(l=>l.T>.5).length>=2},
 {id:'be2',name:'Ponton',t:'Über den schwimmenden Container fahren',a:580,b:720,x:-14,ok:s=>s.d>700&&!s.falls},
 {id:'be3',name:'Langer Slider',t:'Vierzig Meter rutschen',a:600,b:760,x:16,ok:hat(l=>l.m>=40)},
 {id:'be4',name:'Pontonlinie',t:'Drei Slider hintereinander',a:600,b:960,x:-14,ok:s=>s.log.filter(l=>l.from==='grind').length>=3},
 {id:'be5',name:'Megarampe',t:'Ein Flip über die Megarampe',a:1740,b:1960,x:0,ok:hat(l=>l.fl>0)},
 {id:'be6',name:'Big Air',t:'Drei Tricks in einem Sprung',a:1890,b:2120,x:0,ok:hat(l=>(l.fl?1:0)+(l.gr?1:0)+(l.deg>=180?1:0)>=3)}];
PARKS.frei.ev=[SESS('fsess5'),{id:'frei',name:'Freeride',sub:'Ohne Ende im Kreis. Aufhören über die Pause.',a:12,x:0,runde:1},
 {id:'fjam',name:'Zwei-Minuten-Jam',sub:'Zwei Minuten, so viele Punkte wie möglich. Der Park läuft im Kreis.',a:12,x:0,runde:1,jam:120,med:[400,1000,2000]},
 {id:'fline',name:'Eine Runde',sub:'Einmal durch alle vier Plätze. Jeder Trick zählt.',a:12,x:0,med:[250,600,1200]}];
PARKS.frei.sp=[
 {id:'fr1',name:'Ledge',t:'Acht Meter auf der Kante',a:90,b:240,x:-64,ok:hat(l=>l.m>=8)},
 {id:'fr2',name:'Drei am Stück',t:'Drei Grinds hintereinander',a:90,b:330,x:0,ok:s=>s.log.filter(l=>l.from==='grind').length>=3},
 {id:'fr3',name:'Erste Treppe',t:'Ein Kickflip die Treppe hinunter',a:290,b:400,x:0,ok:hat(l=>l.bf)},
 {id:'fr4',name:'Schüssel',t:'Aus der Schüssel springen, mit Trick',a:400,b:560,x:0,ok:hat(l=>l.gr||l.bf||l.deg>=180)},
 {id:'fr5',name:'Pumpen',t:'Dreimal von den Wellen abheben',a:760,b:1000,x:-48,ok:s=>luft(s,3)},
 {id:'fr6',name:'Handlauf',t:'Zwei kleine Treppen mit Handlauf',a:1150,b:1330,x:-64,ok:s=>s.log.filter(l=>l.from==='grind').length>=2}];
{const mk=(w,id,lang,sub,med,rest,sp)=>{PARKS[w].ev=[SESS(id+'s'),{id:'frei',name:'Freeride',sub:'Ohne Wertung. Start wählen.',a:12,x:0},{id:id+'l',name:lang,sub:sub,a:12,x:0,med:med}].concat(rest);PARKS[w].sp=sp};
 mk('phaus','ph','Bis zur Ausfahrt','Alle acht Decks hinunter. Jeder Trick zählt.',[500,1300,2600],[{id:'phm',name:'Mondskate',sub:'Fun-Level: halbe Schwerkraft von Deck zu Deck.',a:12,x:0,grav:.5,med:[700,1800,3600]}],[
  {id:'ph1',name:'Bordstein',t:'Acht Meter auf der Kante',a:60,b:200,x:-12,ok:hat(l=>l.m>=8)},
  {id:'ph2',name:'Erste Kante',t:'Mit dem Kicker aufs nächste Deck',a:230,b:400,x:-30,ok:hat(l=>l.T>.6)},
  {id:'ph3',name:'Deck-Treppe',t:'Ein Flip-Trick die Treppe hinunter',a:230,b:400,x:30,ok:hat(l=>l.bf)},
  {id:'ph4',name:'Drei Decks',t:'Drei Kanten springen, ohne Sturz',a:230,b:1000,x:-30,ok:s=>s.log.filter(l=>l.T>.6).length>=3&&!s.falls},
  {id:'ph5',name:'Schranke',t:'Zwanzig Meter auf dem langen Rail',a:420,b:560,x:44,ok:hat(l=>l.m>=20)},
  {id:'ph6',name:'Ausfahrt',t:'Ein 360 über die letzte Rampe',a:2160,b:2320,x:0,ok:hat(l=>l.deg>=360)}]);
 mk('schule','sc','Vom Pausenhof zum Sportplatz','Alle Treppen und der Sportplatz. Jeder Trick zählt.',[600,1500,3000],[{id:'sct',name:'Treppenhaus',sub:'Nur die vier grossen Treppen.',a:605,b:1700,x:0,med:[400,1000,2000]}],[
  {id:'sc1',name:'Pausentisch',t:'Über den Tisch grinden',a:80,b:220,x:-14,ok:hat(l=>l.m>=5)},
  {id:'sc2',name:'Sechser',t:'Die erste Treppe hinunter und stehen',a:340,b:470,x:0,ok:hat(l=>l.T>.4)},
  {id:'sc3',name:'Achter',t:'Ein Kickflip über die Achter-Treppe',a:640,b:780,x:4,ok:hat(l=>l.bf)},
  {id:'sc4',name:'Hubba',t:'Zwölf Meter auf der Hubba',a:920,b:1080,x:-18,ok:hat(l=>l.m>=12)},
  {id:'sc5',name:'Zwölfer',t:'Die grösste Treppe stehen',a:1220,b:1380,x:4,ok:hat(l=>l.T>.7)},
  {id:'sc6',name:'Handlauf am Zwölfer',t:'Den Handlauf bis unten',a:1220,b:1380,x:0,ok:hat(l=>l.m>=14)},
  {id:'sc7',name:'Sportplatz-Rail',t:'Dreissig Meter am Stück',a:1700,b:1880,x:0,ok:hat(l=>l.m>=30)}]);
 mk('graben','gb','Der ganze Graben','Zwei Kilometer Beton. Jeder Trick zählt.',[600,1500,3000],[{id:'gbw',name:'Wandritt',sub:'Der lange Lauf: so oft über die Kante wie möglich.',a:505,b:1900,x:-8,med:[400,1000,2000]},{id:'gbg',name:'Vollgas',sub:'Fun-Level: Dauer-Turbo durch den Graben.',a:12,x:0,turbo:1,med:[600,1500,3000]}],[
  {id:'gb1',name:'Erste Wand',t:'Zwei Sprünge über die Kante',a:110,b:420,x:-8,ok:s=>s.log.filter(l=>l.from==='pipe').length>=2},
  {id:'gb2',name:'Grabenrail',t:'Zehn Meter auf dem Rail im Graben',a:120,b:260,x:-3.2,ok:hat(l=>l.m>=10)},
  {id:'gb3',name:'Hin und her',t:'Vier Sprünge über die Kante, einer mit Grab',a:900,b:1400,x:8,ok:s=>s.log.filter(l=>l.from==='pipe').length>=4&&s.log.some(l=>l.gr)},
  {id:'gb4',name:'Schlusssprung',t:'Zwei Tricks über die letzte Rampe',a:2180,b:2380,x:0,ok:hat(l=>(l.bf?1:0)+(l.gr?1:0)+(l.deg>=180?1:0)>=2)}]);
 mk('brand','br','Durch die Brandung','Satz um Satz bis zum Brecher. Jeder Trick zählt.',[600,1500,3000],[{id:'brm',name:'Fliegender Fisch',sub:'Fun-Level: halbe Schwerkraft auf den Wellen.',a:12,x:0,grav:.5,med:[800,2000,4000]}],[
  {id:'br1',name:'Erster Satz',t:'Von drei Wellen abheben',a:80,b:420,x:0,ok:s=>luft(s,3)},
  {id:'br2',name:'Wellenrampe',t:'Ein Grab von der Rampe auf der Welle',a:140,b:330,x:-16,ok:hat(l=>l.gr)},
  {id:'br3',name:'Treibholz',t:'Zwölf Meter rutschen',a:300,b:480,x:-24,ok:hat(l=>l.m>=12)},
  {id:'br4',name:'Grosser Satz',t:'Ein Flip von einer Welle',a:1000,b:1500,x:0,ok:hat(l=>l.fl>0)},
  {id:'br5',name:'Brecher',t:'Drei Tricks in einem Sprung',a:2700,b:2980,x:0,ok:hat(l=>(l.fl?1:0)+(l.gr?1:0)+(l.deg>=180?1:0)>=3)}]);
 mk('eis','ei','Über den Eissee','Vom offenen Wasser bis zur Eiswand. Jeder Trick zählt.',[600,1500,3000],[{id:'eig',name:'Vollgas',sub:'Fun-Level: die Winde zieht mit voller Kraft.',a:12,x:0,turbo:1,med:[600,1500,3000]}],[
  {id:'ei1',name:'Erster Kicker',t:'Springen und stehen',a:90,b:260,x:-14,ok:hat(l=>l.T>.5)},
  {id:'ei2',name:'Eis-Slider',t:'Fünfzehn Meter rutschen',a:150,b:300,x:14,ok:hat(l=>l.m>=15)},
  {id:'ei3',name:'Eisberg-Slalom',t:'Durch die Eisberge, ohne Sturz',a:700,b:1300,x:0,ok:s=>s.d>1290&&!s.falls},
  {id:'ei4',name:'Zwischen den Bergen',t:'Ein Flip zwischen den Eisbergen',a:900,b:1400,x:0,ok:hat(l=>l.fl>0)},
  {id:'ei5',name:'Eiswand',t:'Zwei Tricks über die grosse Rampe',a:1850,b:2200,x:0,ok:hat(l=>(l.fl?1:0)+(l.gr?1:0)+(l.deg>=180?1:0)>=2)}]);
 mk('gracht','gr','Durch die Gracht','Von der alten Gracht bis zur Hafenmündung. Jeder Trick zählt.',[600,1500,3000],[{id:'grs',name:'Mauerlauf',sub:'Die alte Gracht: Slider an Slider.',a:12,b:800,x:9.5,med:[300,700,1400]}],[
  {id:'gr1',name:'Kaimauer',t:'Fünfzehn Meter am ersten Slider',a:70,b:220,x:-9.5,ok:hat(l=>l.m>=15)},
  {id:'gr2',name:'Links, rechts',t:'Drei Slider hintereinander',a:70,b:420,x:0,ok:s=>s.log.filter(l=>l.from==='grind').length>=3},
  {id:'gr3',name:'Grachtenkicker',t:'Ein Grab mitten in der Gracht',a:160,b:330,x:5,ok:hat(l=>l.gr)},
  {id:'gr4',name:'Hafenrampe',t:'Ein Flip über die grosse Rampe',a:1750,b:2000,x:0,ok:hat(l=>l.fl>0)}]);
 mk('slider','sl','Die ganze Meile','Sechzig Slider. Jeder Meter zählt.',[800,2000,4000],[{id:'slb',name:'Boxen-Runde',sub:'Nur die breiten Boxen am Anfang.',a:12,b:800,x:0,med:[300,700,1400]}],[
  {id:'sl1',name:'Erste Box',t:'Zwanzig Meter rutschen',a:70,b:220,x:-17,ok:hat(l=>l.m>=20)},
  {id:'sl2',name:'Fünf am Stück',t:'Fünf Slider hintereinander',a:70,b:700,x:0,ok:s=>s.log.filter(l=>l.from==='grind').length>=5},
  {id:'sl3',name:'Knick',t:'Über einen geknickten Slider bis ans Ende',a:800,b:1100,x:0,ok:hat(l=>l.m>=25)},
  {id:'sl4',name:'Mit Trick drauf',t:'Mit einer Drehung auf den Slider',a:800,b:1300,x:17,ok:hat(l=>l.from==='grind'&&l.deg>=180)},
  {id:'sl5',name:'Langes Ding',t:'Fünfzig Meter am Stück',a:1800,b:2100,x:-17,ok:hat(l=>l.m>=50)}])}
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
function funStart(s){s.gi=0;s.miss=0;s.rt=0;s.rec=[];if(typeof CFG!=='undefined'){if(CFG.hand>0){if(CFG.spinB===undefined){CFG.spinB=CFG.spin;CFG.pressB=CFG.press;CFG.whipB=CFG.whip}CFG.spin=1;CFG.press=0;CFG.whip=1;HAND.nul=8;HAND.z=HAND.zt=HAND.zr=0;yaw=yawZero;haveYaw=true}else if(CFG.spinB!==undefined){CFG.spin=CFG.spinB;if(CFG.pressB!==undefined)CFG.press=CFG.pressB;if(CFG.whipB!==undefined)CFG.whip=CFG.whipB;delete CFG.spinB;delete CFG.pressB;delete CFG.whipB}}const T=PARKTORE[WE];if(T)s.gates=T.filter(q=>q.d>s.d+20&&q.d<s.ende).map(q=>Object.assign({},q));
 if(s.E.zeit&&!s.E.session){let g=null;try{g=JSON.parse(localStorage.getItem('kf91_geist_'+s.E.id))}catch(e){}if(g&&g.p&&g.p.length>4)s.opp=[{k:'hase',geist:g.p,x:g.p[0][1],d:g.p[0][0],v:0,vx:0,f:1,ph:0}]}}
// Rail-Balance, Pushen, Runde und Jam (Wünsche Nero 26.12., 03:56 und 03:57)
function handPush(){const s=S;if(mode!=='play'||!s||s.count>0||!SB()||s.air||s.grind||(s.puCd||0)>0)return;s.v=Math.min(s.v+2.4,V0*(CFG.diff||1)*.95);s.puCd=.45;sfx('boost')}
function parkTick(s,dt){
 // Auf dem Rail ausbalancieren, nur in der Hand (Nero: auf dem Vew-Do bleibt man eingerastet): wer Nose oder Tail zu fest drückt, rutscht seitwärts ab
 // Balance auf dem Rail (Wunsch Nero 26.12., 09:00): er steht nicht mehr fest. Das Brett wandert von selbst leicht zur Seite, im Nose oder Tail Press stärker; zur Seite lehnen (Brett, Handy kippen oder Stick) gleicht aus. Wer zu weit draussen ist, rutscht seitwärts ab.
 // «Rail fängt» (CFG.fang) bestimmt auch, wie gut er hält: schwach = sauber anfahren und selber balancieren, sehr stark = fast wie eingerastet. Auf dem Balanceboard hält er besser als in der Hand. «Auf dem Rail: eingerastet» (CFG.rutsch=0) schaltet das Abrutschen aus.
 if(!s.grind)s.lvx=s.vx;
 if(s.grind){const g=s.grind,F=CFG.fang||1,hd=CFG.hand?1:0,X=railX(g.o,s.d),t=klem((CFG.hand===2?HAND.jx:tiltSm*(CFG.hand?1:CFG.inv))+keyTilt,-1,1);
  if(g.bal===undefined){const dx=s.x-X;g.bal=(Math.sign(dx)||1)*klem(Math.abs(dx)/(1.5*F)+Math.abs(s.lvx||0)/(9*F)-.25,0,.92);g.ph=(s.t*7.3)%6.28;g.bt=0} // schief oder mit viel Seitwärtstempo aufs Rail: er steht schon neben der Mitte
  g.bt+=dt;const pr=g.press?1.6:1,A=(hd?.62:.3)*pr/F,wob=A*(Math.sin(g.bt*1.7+g.ph)+.3*Math.sin(g.bt*3.1+g.ph*2))*Math.min(1,g.bt/.4),G=(hd?1.9:1.5)/Math.pow(F,.7),D=(hd?1.1:1.3)*F;
  // zu fest Nose oder Tail drücken (nur in der Hand) macht ihn zusätzlich unruhig
  const ueber=hd&&(Math.abs(pressDeg())>19||Math.abs(HAND.jy)>.95)?1.2*Math.sign(g.bal||1):0;
  g.bal+=(wob+t*G+ueber-g.bal*D)*dt*2.2;if(CFG.rutsch===0)g.bal=klem(g.bal,-.8,.8);
  if(Math.abs(g.bal)>.6&&!g.wn){g.wn=1;toast('Balance!')}if(Math.abs(g.bal)<.35)g.wn=0;
  s.lean+=(klem(t*.5+g.bal*.9,-1,1)-s.lean)*Math.min(1,dt*7);s.x+=g.bal*.07;
  if(Math.abs(g.bal)>=1){const sg=Math.sign(g.bal);endGrind();s.vx=sg*4.5;s.x+=sg*.9;toast('Abgerutscht')}}
 // Skateboard: schnell links-rechts lenken (Tic-Tac) gibt Tempo, auch auf dem Balanceboard
 if(s.puCd>0)s.puCd-=dt;
 if(SB()&&!s.air&&!s.grind){const t=klem(tiltSm*(CFG.hand?1:CFG.inv)+keyTilt,-1,1),q=s.tt||(s.tt={s:0,t:0});q.t+=dt;if(Math.abs(t)>.5&&Math.sign(t)!==q.s){if(q.s&&q.t<.75&&s.v<V0*(CFG.diff||1)*.8){s.v+=1.2;sfx('kick')}q.s=Math.sign(t);q.t=0}}
 // Runde: unten angekommen geht es oben weiter
 if(s.E.runde&&WELTEN[WE].runde&&s.d>BERG.len-70&&!s.air&&!s.grind){s.d-=BERG.len-170;s.y=surf(s.x,s.d);s.abD=s.d;if(typeof FILMRING!=='undefined')FILMRING.length=0}
 if(s.E.jam){const r0=s.E.jam-s.rt;if(r0<=0){toast('Zeit um');fertig();return}if(r0<30&&!s.j30){s.j30=1;toast('Noch 30 Sekunden')}if(r0<10&&!s.j10){s.j10=1;toast('Noch 10 Sekunden')}}}
function funTick(s,dt){if(s.count>0||mode!=='play')return;handTick(s,dt);parkTick(s,dt);s.rt+=dt;if(s.E.zeit&&s.rt>=s.rec.length*.2)s.rec.push([Math.round(s.d*10)/10,Math.round(s.x*10)/10])}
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
function handMot(e){const A=e.accelerationIncludingGravity;if(!A||A.x==null)return;
 // Schwerkraft zuerst glätten: die Hand zittert, und jede kleine Beschleunigung würde sonst mitlenken
 const a=HAND.g||(HAND.g={x:A.x,y:A.y,z:A.z||0}),f=HAND.nul>0?.6:.22;a.x+=(A.x-a.x)*f;a.y+=(A.y-a.y)*f;a.z+=((A.z||0)-a.z)*f;const m=Math.hypot(a.x,a.y),g=Math.hypot(m,a.z);if(g<3)return;
 const ow=typeof window.orientation==='number'?window.orientation:90;if(Math.abs(a.x)>3.5&&Math.abs(a.x)>Math.abs(a.y)){const q=Math.sign(a.x);if(q!==HAND.k||ow!==HAND.ow){HAND.k=q;HAND.ow=ow;try{localStorage.setItem('kf91_handk'+ow,q)}catch(x){}}}if(ow!==HAND.ow){HAND.ow=ow;let q=0;try{q=+localStorage.getItem('kf91_handk'+ow)||0}catch(x){}HAND.k=q}let k=HAND.k;
 if(!k){const ios=/iP(hone|ad|od)|Macintosh/.test(navigator.userAgent);k=(ow===-90?1:-1)*(ios?1:-1)}
 // Wie ein Steuerrad (Wunsch Nero 26.12., 03:08): es zählt die Drehung des Handys um die Achse, die aus dem Bildschirm zeigt, egal ob aufrecht, schräg oder in Seitenlage. Nur wenn das Handy fast flach liegt, ist diese Drehung nicht messbar; dann zählt, welche Seite tiefer liegt.
 const tr=Math.asin(klem(k*a.y/g,-1,1))*57.3,phi=Math.atan2(a.y,a.x)*57.3;
 // Nach vorn oder hinten neigen (obere Kante weg von dir oder zu dir) drückt Nose oder Tail, gemessen ab der Haltung beim Start, mit totem Bereich: so buttert er, wenn du es willst, und nicht dauernd
 const ios=/iP(hone|ad|od)|Macintosh/.test(navigator.userAgent),be=Math.atan2(a.z,m)*57.3*(ios?-1:1);
 if(HAND.nul>0){HAND.nul--;HAND.rad=m>3.3;HAND.p0=phi;HAND.t0=tr;HAND.b0=be;HAND.deg=0;HAND.w=0;HAND.pr=0;HAND.bw=0;return}
 {const d=be-HAND.b0,q=Math.sign(d)*Math.max(0,Math.abs(d)-9);HAND.bw=klem(d,-40,40);HAND.pr=(HAND.pr||0)+(klem(q*1.2,-22,22)-(HAND.pr||0))*.3}
 // Die Art der Messung gilt ab dem Ausrichten bis zum nächsten Ausrichten (Start oder Knopf «Mitte»), sonst springt die Lenkung beim Wechsel
 let w;if(HAND.rad){if(m<1.2)w=HAND.w;else{w=phi-HAND.p0;w-=360*Math.round(w/360)}}else w=tr-HAND.t0;
 HAND.w=w=klem(w,-80,80);HAND.deg+=(w-HAND.deg)*.5}
// Tricks in der Hand, nach dem Muster der Snowboard- und Skate-Spiele fürs Handy (Wunsch Nero 26.12.2026): links ein Stick, rechts Knöpfe. Kippen bleibt zum Lenken.
// Stick am Boden: lenken. Stick in der Luft: links oder rechts halten = drehen, beim Loslassen dreht er auf die nächste halbe Drehung fertig.
// Knopf «Grab» greift bis zur Landung, die Stickrichtung wählt den Griff. Knopf «Flip»: Stick nach vorn = Frontflip, sonst Backflip; auf dem Skateboard dreht das Brett, die Stickrichtung wählt den Flip.
Object.assign(HAND,{jx:0,jy:0,z:0,zt:0,zr:0,alt:0});
function handGrab(){if(typeof welleTrick==='function'&&OFFEN.an&&OFFEN.W.surf){welleTrick('grab');return}if(typeof flAkro==='function'&&OFFEN.an&&OFFEN.W.flieg){flAkro('grab');return}const s=S;if(mode!=='play'||!s||s.count>0||!s.air||s.trickGrab)return;const x=HAND.jx,y=HAND.jy,w=.5;
 s.trickGrab=y<-w&&x<-w?'Method':y>w&&x>w?'Stalefish':y<-w?'Nosegrab':y>w?'Tailgrab':x<-w?'Melon':x>w?'Mute':'Indy';s.grabT=0;sfx('kick')}
function handFlip(fd,bn){if(typeof welleTrick==='function'&&OFFEN.an&&OFFEN.W.surf){welleTrick('flip');return}if(typeof flAkro==='function'&&OFFEN.an&&OFFEN.W.flieg){flAkro('flip');return}const s=S;if(mode!=='play'||!s||s.count>0||!s.air)return;const x=HAND.jx,y=HAND.jy,w=.5;
 if(SB()&&poolFlip())return;if(SB()||WE==='aare'||WE==='oinsel'){const rz=restZeit();if(!s.bf){if(rz>.55)brettFlip(bn?bn:y<-w?'360 Flip':y>w?'Hardflip':x<-w?'Heelflip':x>w?'Varial Flip':'Kickflip')}else if(s.bf.t<s.bf.D&&s.bf.m<3&&rz>s.bf.D-s.bf.t+.5){s.bf.m++;s.bf.D+=.42;sfx('kick')}return}
 if(s.flips>=maxFlips()){toast(!maxFlips()?(ZUG.an()?'Zu wenig Zug am Seil für einen Flip':'Front- und Backflips nur hoch aus dem Pool oder mit wenig Schwerkraft'):maxFlips()>3?'Mehr geht nicht':'Mehr Flips mit dem nächsten Stern');return}
 if(restZeit()<(s.flips-(s.flipP||0)+1)*flipDauer()*.94){toast('Zu wenig Höhe für den Flip');return}
 if(!s.flips)s.flipDir=fd?fd:y<-w?1:-1;s.flips++;sfx('kick')}
// eine ganze Drehung auf einmal, für den Knopf «Dreh» und fürs Wischen
function handSpin(r,vi){if(typeof welleTrick==='function'&&OFFEN.an&&OFFEN.W.surf){welleTrick('dreh',r);return}if(typeof flAkro==='function'&&OFFEN.an&&OFFEN.W.flieg){flAkro('dreh',r);return}const s=S,H=HAND;if(mode!=='play'||!s||s.count>0)return;H.zr=0;H.zl=r;if(s.air&&vi){if(!H.vd){H.vd=1;H.vb=Math.round(H.z/180)*180}H.zt=Math.round(H.zt/90)*90+r*90}else H.zt=s.air?Math.round(H.zt/180)*180+r*360:Math.round(H.zt/90)*90+r*90;sfx('kick')} // am Boden und auf dem Rail eine Vierteldrehung: Brett quer stellen wie auf dem Balanceboard
function handTick(s,dt){const H=HAND;if(!CFG.hand)return;haveYaw=true;const R=430*dt;
 // Stick halten dreht: in der Luft auf halbe Drehungen, auf dem Rail auf Vierteldrehungen (quer = Boardslide). Wer quer vom Rail kommt, dreht von selbst fertig
 // Drehen: mit dem Stick (halten) oder mit dem Steuerrad (Wunsch Nero 26.12., 03:27): über Kicker und auf dem Rail gibt kurzes Einlenken einen Shifty, der wieder zurückdreht; wer länger einlenkt, dreht weiter
 {const lu=s.air&&s.airT>.06||s.grind,tw=CFG.hand===1?tiltSm:0;let dr=0;H.sh=0;
  if((lu||H.dh)&&Math.abs(H.jx)>.6&&Math.abs(H.jy)<.75)dr=Math.sign(H.jx);
  // In der Luft: leicht einlenken = Shifty, länger fest einlenken = weiterdrehen. Auf dem Rail: leicht einlenken stellt das Brett quer (Boardslide), fest einlenken dreht weiter (Nero 03:28)
  else if(lu&&Math.abs(tw)>.06){const g=s.grind,fest=g?.85:.78;H.sht=(H.sht||0)+(Math.abs(tw)>fest?dt:0);if(H.sht>(g?.35:.45))dr=Math.sign(tw);else if(!H.zr)H.sh=Math.sign(tw)*(g?90*klem((Math.abs(tw)-.15)/.4,0,1):Math.min(62,(Math.abs(tw)-.06)*125))}else H.sht=0; // Shifty schon bei ganz leichtem Einlenken (Nero 03:43)
  if(dr){H.vd=0;H.zr=H.zl=dr;H.zt=H.z+dr*90}
  else if(H.zr){const n=s.air?180:90,q=H.z/n;H.zt=(H.zr>0?Math.ceil(q-.14):Math.floor(q+.14))*n;H.zr=0}}
 // Buttern auf der Piste wie auf dem Balanceboard (Wunsch Nero 26.12., 03:15): stark einlenken und dazu nach vorn oder hinten drücken stellt das Brett quer, es rutscht seitwärts. Loslassen stellt es wieder gerade
 {const pr=pressDeg(),t=klem(tiltSm+keyTilt,-1,1);if(typeof UEBER==='undefined'&&!s.air&&!s.grind&&!H.dh&&Math.abs(pr)>9&&Math.abs(t)>.5){if(!H.bu){H.bu=1;H.zb=Math.round(H.zt/180)*180}H.zr=0;H.zl=Math.sign(t);H.zt=H.zb+Math.sign(t)*90*klem((Math.abs(t)-.42)/.4,0,1)}else if(H.bu){H.bu=0;if(!s.air&&!s.grind)H.zt=H.zb}}
 // Auf dem Rail: nach vorn oder hinten drücken (Stick oder Neigen) wechselt zwischen Nose Press und Tail Press, auch mitten im Grind (Nero 03:28)
 if(s.grind){const pd=pressDeg(),sg=Math.sign(pd);if(Math.abs(pd)>9&&s.grind.press!==sg){s.grind.press=sg;s.grind.pn=pressName(sg)}}
 {const A=CFG.anschl===undefined?90:CFG.anschl,x=H.jx;if(A&&!s.air&&!s.grind&&!H.bu&&!H.dh&&Math.abs(x)>.95&&Math.abs(H.jy)<.45){H.mt=(H.mt||0)+dt;if(H.mt>.5){if(!H.mx){H.mx=1;H.mb=Math.round(H.zt/180)*180}H.zr=0;H.zl=Math.sign(x);H.zt=klem(H.zt+Math.sign(x)*150*dt,H.mb-A,H.mb+A)}}else{H.mt=0;if(H.mx){H.mx=0;if(!s.air&&!s.grind)H.zt=A<=90?H.mb:Math.round(H.zt/90)*90}}}
 // Schnippen: der Trick, der beim Absprung mitgegeben wurde
 if(H.q){if(s.t-H.q.t>1.2)H.q=null;else if(s.air&&s.airT>.1){const r2=H.q.r;H.q=null;if(SB())handFlip(0,r2>0?'Kickflip':'Heelflip');else handSpin(r2)}}
 // Skateboard: wer fakie landet, fährt fakie weiter. Erst ein Powerslide, also ganz stark einlenken, dreht wieder um (Wunsch Nero 26.12., 03:21)
 {const t=klem(tiltSm+keyTilt,-1,1);if(SB()&&!s.air&&!s.grind&&!H.bu&&Math.abs(Math.round(H.zt/180))%2===1&&Math.abs(t)>.9){H.pt=(H.pt||0)+dt;if(H.pt>.28){H.zl=Math.sign(t);H.zt+=Math.sign(t)*180;H.pt=-9;sfx('kick')}}else if(Math.abs(t)<.6)H.pt=0}
 if(!s.air)H.vd=0;
 if(s.air&&s.airT>.1&&!H.zr&&Math.abs(Math.round(H.zt/90))%2===1){if(!H.vd)H.zt+=(H.zl||1)*90;else if(restZeit()<.36){const e=Math.round(H.zt/90)*90-H.vb;H.zt=H.vb+(Math.abs(e)<=90?0:e+Math.sign(e)*90)}}
 const dz=H.zt+(H.sh||0)-H.z,Rs=R*SCHWUNG.f(s,dz),d=OFFEN.an&&!s.air&&dt>0?drehWeich(H,dz,Rs,dt):(H.om=0,klem(dz,-Rs,Rs));H.z+=d;yaw-=d*CFG.dir}
if(typeof document!=='undefined'&&document.body){
 const st=document.createElement('style');st.textContent='#handui{position:fixed;left:0;right:0;bottom:0;height:0;z-index:5;display:none;touch-action:none;user-select:none;-webkit-user-select:none}#handui button{position:absolute;bottom:18px;width:88px;height:88px;border-radius:50%;border:2px solid rgba(255,255,255,.75);background:rgba(10,20,36,.42);color:#fff;font:700 15px system-ui,sans-serif;padding:0;touch-action:none}#handui button:active{background:rgba(255,210,74,.55)}#handui .hz{position:fixed;left:0;top:76px;bottom:0;width:46%;touch-action:none;display:none}#handui .hj{position:fixed;left:calc(20px + var(--sl,env(safe-area-inset-left)));bottom:18px;width:128px;height:128px;border-radius:50%;border:2px solid rgba(255,255,255,.6);background:rgba(10,20,36,.34);touch-action:none}#handui .hj i{position:absolute;left:35px;top:35px;width:58px;height:58px;border-radius:50%;background:rgba(255,255,255,.82);pointer-events:none}#handui button{width:74px;height:74px}#handui .h1{right:calc(72px + var(--sr,env(safe-area-inset-right)));bottom:16px}#handui .h2{right:calc(16px + var(--sr,env(safe-area-inset-right)));bottom:72px}#handui .h3{right:calc(128px + var(--sr,env(safe-area-inset-right)));bottom:72px}#handui .h4{right:calc(72px + var(--sr,env(safe-area-inset-right)));bottom:128px}#handui .h5{right:calc(214px + var(--sr,env(safe-area-inset-right)));bottom:16px;width:66px;height:66px}#handui .hw{z-index:-1;position:fixed;right:0;top:76px;bottom:0;width:52%;touch-action:none;display:none}#handui .hm{left:auto;right:calc(18px + var(--sr,env(safe-area-inset-right)));bottom:214px;width:58px;height:30px;border-radius:15px;font-size:12px;opacity:.7}';document.head.appendChild(st);
 const U=document.createElement('div');U.id='handui';U.innerHTML='<div class="hz"></div><div class="hj" aria-label="Stick"><i></i></div><button class="hm">Mitte</button><button class="h1">Sprung</button><button class="h2">Grab</button><button class="h3">Flip</button><button class="h4">Dreh</button><button class="h5">Push</button><div class="hw"></div>';(document.getElementById('root')||document.body).appendChild(U);
 const B=c=>U.querySelector('.'+c),ab=(el,f)=>{el.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();f()});el.addEventListener('touchstart',e=>{e.preventDefault();e.stopPropagation()},{passive:false})};
 {const J=B('hj'),K=J.firstChild,Z=B('hz');let id=null,cx=0,cy=0;
  const setz=e=>{let x=(HXY(e)[0]-cx)/46,y=(HXY(e)[1]-cy)/46;const m=Math.hypot(x,y);if(m>1){x/=m;y/=m}HAND.jx=x;HAND.jy=y;keyTilt=HAND.dh?0:x;K.style.transform='translate('+x*46+'px,'+y*46+'px)'},
   los=e=>{if(e.pointerId!==id)return;id=null;HAND.jx=HAND.jy=0;keyTilt=0;K.style.transform='';J.style.left=J.style.top=J.style.bottom=''},
   an=(el,frei)=>{el.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();if(id!==null)return;id=e.pointerId;try{el.setPointerCapture(id)}catch(x){}
     if(frei){cx=HXY(e)[0];cy=HXY(e)[1];J.style.left=cx-64+'px';J.style.top=cy-64+'px';J.style.bottom='auto'}else{const r=J.getBoundingClientRect();[cx,cy]=HXY({clientX:r.left+r.width/2,clientY:r.top+r.height/2})}setz(e)});
    el.addEventListener('pointermove',e=>{if(e.pointerId===id)setz(e)});el.addEventListener('pointerup',los);el.addEventListener('pointercancel',los);el.addEventListener('touchstart',e=>{e.preventDefault();e.stopPropagation()},{passive:false})};
  an(J,0);an(Z,1);const weg=()=>{if(id!==null)los({pointerId:id})};window.addEventListener('pointerdown',e=>{if(e.isPrimary)weg()},true);window.addEventListener('blur',weg);window.addEventListener('touchend',e=>{if(!e.touches.length)weg();if(!e.touches.length)HAND.dh=0},true);window.addEventListener('touchcancel',e=>{if(!e.touches.length){weg();HAND.dh=0}},true);document.addEventListener('visibilitychange',()=>{weg();HAND.dh=0})}
 ab(B('hm'),()=>{if(typeof MITTE!=='undefined')MITTE.hand();else HAND.nul=8});ab(B('h1'),()=>{if(typeof clap==='function')clap()});ab(B('h2'),handGrab);ab(B('h5'),handPush);ab(B('h3'),()=>handFlip());{const D=B('h4');D.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();HAND.dh=1;if(Math.abs(HAND.jx)<=.6){const zz=Math.round(HAND.zt/90)*90,mm=((zz%360)+360)%360,gr=typeof S!=='undefined'&&S&&!S.air&&!S.grind;handSpin(HAND.jx<-.3?-1:HAND.jx>.3?1:gr&&mm?(mm<=180?-1:1):(HAND.zl||1),1)}});for(const k of ['pointerup','pointercancel','pointerleave'])D.addEventListener(k,()=>{HAND.dh=0});D.addEventListener('touchstart',e=>{e.preventDefault();e.stopPropagation()},{passive:false})}
 // Wischen statt Knöpfe: tippen = Sprung, halten = Grab, links oder rechts wischen = ganze Drehung, hoch = Frontflip, runter = Backflip. Skateboard: wischen dreht das Brett (hoch Kickflip, runter Hardflip, links Heelflip, rechts Varial Flip)
 {const Z=B('hw');let id=null,x0=0,y0=0,tm=0,halt=0;const los=e=>{if(e.pointerId!==id)return;id=null;clearTimeout(tm);const dx=HXY(e)[0]-x0,dy=HXY(e)[1]-y0,m=Math.hypot(dx,dy);if(halt)return;
   if(S&&!S.air&&m>=22){if(CFG.wisch>=2&&dy<-20&&!S.grind){if(typeof clap==='function')clap();if(Math.abs(dx)>16)HAND.q={r:dx>0?1:-1,t:S.t};return}if(Math.abs(dx)>Math.abs(dy)){handSpin(dx>0?1:-1);return}}if(m<22||!S||!S.air){if(typeof clap==='function')clap();return}const q=Math.abs(dx)>Math.abs(dy);
   if(CFG.wisch===3&&!(OFFEN.an&&(OFFEN.W.surf||OFFEN.W.flieg||OFFEN.W.mx))){const d=Math.round(Math.atan2(dx,-dy)/(Math.PI/4)+8)%8;if(!SB()&&(d===2||d===6))handSpin(d===2?1:-1);else WI.flip(d);return}
   if(typeof trickWisch==='function'&&trickWisch(q?(dx>0?'r':'l'):(dy<0?'o':'u')))return;
   if(SB())handFlip(0,q?(dx>0?'Varial Flip':'Heelflip'):(dy<0?'Kickflip':'Hardflip'));else if(q)handSpin(dx>0?1:-1);else handFlip(dy<0?1:-1)};
  Z.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();if(id!==null&&!e.isPrimary)return;clearTimeout(tm);id=e.pointerId;x0=HXY(e)[0];y0=HXY(e)[1];halt=0;try{Z.setPointerCapture(id)}catch(x){}tm=setTimeout(()=>{if(S&&S.air){halt=1;handGrab()}},260)});
  Z.addEventListener('pointermove',e=>{if(e.pointerId===id&&Math.hypot(HXY(e)[0]-x0,HXY(e)[1]-y0)>22)clearTimeout(tm)});Z.addEventListener('pointerup',los);Z.addEventListener('pointercancel',e=>{if(e.pointerId===id){id=null;clearTimeout(tm)}});Z.addEventListener('touchstart',e=>{e.preventDefault();e.stopPropagation()},{passive:false})}
 setInterval(()=>{const an=typeof CFG!=='undefined'&&CFG.hand>0&&!KB.an&&typeof mode!=='undefined'&&mode==='play';U.style.display=an?'block':'none';if(an){B('hm').style.display=CFG.hand===1?'block':'none';B('hz').style.display=CFG.stick?'block':'none';B('hw').style.display=CFG.wisch?'block':'none';for(const c of ['h1','h2','h3','h4'])B(c).style.display=CFG.wisch&&CFG.wisch!==3?'none':'block';B('h5').style.display=typeof SB==='function'&&SB()&&!FUSS.sport()?'block':'none'}},250)}
// Tageszeit wählbar (Wunsch Nero 26.12.2026): Einstellung «Tageszeit» gilt für alle Welten. 1 = Tag, 2 = Abend, 3 = Nacht mit Vollmond voraus über der Strecke
const ZL=q=>[Object.assign({d:0},q),Object.assign({d:9500},q)];
const ZEITLICHT={1:ZL({o:'#1450a6',m:'#68a4e6',h:'#e8f1f8',f:'#d6e4f0',hs:'#a4c6f4',hg:'#ecf0f6',hi:.95,s:'#fff2de',si:4.8,p:[.5,.6,-.62],n:0}),
 2:ZL({o:'#34448c',m:'#9c84b8',h:'#ffb480',f:'#dcb8ac',hs:'#a09adc',hg:'#c8b2c8',hi:1.05,s:'#ffa864',si:4.6,p:[.6,.17,-.78],n:.12}),
 3:ZL({o:'#050a24',m:'#13235a',h:'#34509a',f:'#2c3c66',hs:'#7c94e4',hg:'#6c7cb0',hi:1.35,s:'#e6ecff',si:3,p:[.12,.42,-.9],n:.85})},ZEITL={};

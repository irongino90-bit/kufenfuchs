// Kantenfuchs 9.1: Schräglage, ein Park mit wilden Formen (Wunsch Nero 25.12.2026: krasser bei Shapes, Kickern und Variationen). Eigener Aufbau, eigene Namen.
WELTEN.form={len:3780,rand:135,oben:2480,park:d=>glatt((d-40)/50),pisteW:()=>112,praep:d=>glatt((d-40)/50)*.92,
 zonen:[{id:'warm',name:'Warmlauf',a:0,b:660,sub:'Wellen, Hüften nach links und rechts, krumme Rails'},
  {id:'vulkan',name:'Vulkanfeld',a:660,b:1460,sub:'Runde Krater, Trampoline und Reifen'},
  {id:'schief',name:'Schiefe Ebene',a:1460,b:2260,sub:'Grosse Hüften, Step-ups und scharfe Grate'},
  {id:'drache',name:'Drachenrücken',a:2260,b:2940,sub:'Superpipe, Buckel ohne Ende, Minipipe'},
  {id:'finale',name:'Grosses Finale',a:2940,b:3780,sub:'Steil, lang und einmal riesig'}],
 gef:[[-80,.05],[0,.1],[45,.27],[640,.262],[2240,.262],[2960,.268],[3640,.262],[3740,.1],[3900,.04],[9300,.03]],
 pipes:[{x:-62,a:2290,b:2650,R:13,flach:5,tief:8.4},{x:46,a:2690,b:2900,R:8.5,flach:3.2,tief:4}]};
// Neue Kicker: steil = kurz und fast senkrecht hinauf, lang = weite Rampe mit viel Flug nach vorn, mega = der grösste
Object.assign(KICK,{steil:{dep:9,top:4.5,vh:[7,9.8]},lang:{dep:25,top:6.4,vh:[5.4,8.6]},mega:{dep:26,top:9.2,vh:[7.8,11.6]}});
// Krumme Rails: kr = Ausschlag in Metern, ks = S-Form
const railX=(o,d)=>{if(!o.kr)return o.x;const t=klem((d-o.d)/o.len,0,1);return o.x+o.kr*Math.sin(Math.PI*t*(o.ks?2:1))};
// Hüfte: die Kante zieht seitlich weg, sk = Versatz an der Kante, q = Schub zur Seite beim Absprung
const kickX=(o,t)=>o.x+(o.sk||0)*t*t;
function formBau(H){const {kick,rail,welle,tisch,platt,O,F,frei,r,grat,spalte}=H,V=VNOM;
 const flug=k=>V*flugT(k,0)*.82;
 const hip=(kind,x,d,hw,q)=>{const K=KICK[kind],k=flug(kind),o=kick(kind,x,d,hw,0,-1);o.q=q;o.sk=Math.sign(q)*hw*.55;const X=x+o.sk+q*flugT(kind,0)*.62;F({t:'tisch',x:X,a:d+K.dep+2,b:d+K.dep+k*1.9,k:k,h:K.top*.72,hw:hw+3.5,rd:8});frei.push([X,d-10,d+K.dep+k*2+30,hw+8]);return o};
 const stepup=(kind,x,d,hw)=>{const K=KICK[kind],k=flug(kind)*.92;kick(kind,x,d,hw,0,-1);F({t:'tisch',x:x,a:d+K.dep+k*.42,b:d+K.dep+k*2.2,k:k*.72,h:K.top*1.12,hw:hw+2.5,rd:6})};
 const vulkan=(x,c,h,R,kr)=>{F({t:'vulkan',x:x,c:c,h:h,R:R,kr:kr,a:c-R,b:c+R,hw:R,rd:1});frei.push([x,c-R,c+R+40,R])};
 const bonk=(x,d,k)=>O({t:'bonk',x:x,d:d,h:1.5,k:k||0,r:0}),reifen=(x,d,h,g)=>O({t:'reifen',x:x,d:d,h:h,r0:g||2.8,r:0}),tramp=(x,d)=>{O({t:'tramp',x:x,d:d,r:0});frei.push([x,d-20,d+60,4])};
 // Reifen in der Flugbahn eines Kickers
 const ring=(kind,x,d,q)=>{const K=KICK[kind],L=d+K.dep,t=flugT(kind,0)*.42,D=L+V*t,y=bergYr(x,L)+K.top+K.vh[0]*t-GRAV/2*t*t;ringe.push([x+(q||0)*t,D,y])},ringe=[],bergYr=(x,d)=>grundY(d);
 frei.push([0,-60,3900,112]);O({t:'huette',x:-26,d:20,s:1.1,w:-1,k:3,r:8});
 // ---- Warmlauf ----
 for(let i=0;i<7;i++)welle(0,105+i*25,2.1+.25*(i%2),7.8,13);for(let i=0;i<4;i++)bonk(i%2?5:-5,118+i*48,i);
 hip('m',-4,330,6.5,5.5);hip('m',18,480,6.5,-6);
 rail(-34,130,38,{col:2,kr:3.4});rail(-34,250,46,{col:0,kr:2.6,ks:1});rail(-36,390,44,{box:1,rh:.9,col:3,kr:-3.2});rail(-36,520,50,{col:1,kr:2.4,ks:1,rb:.9,rh:.7});
 for(let i=0;i<3;i++){tisch(i===2?'steil':'s',46,170+i*150,6);ring(i===2?'steil':'s',46,170+i*150)}
 for(let i=0;i<3;i++)rail(78,160+i*150,40,{col:i,pf:[[[0,.7],[.2,.7],[.35,2],[.65,2],[.8,.7],[1,.7]],[[0,1.8],[.3,1.8],[.45,.7],[.6,1.8],[1,1.8]],[[0,.6],[.25,1.5],[.5,.6],[.75,1.5],[1,.6]]][i]});
 // ---- Vulkanfeld ----
 for(const q of [[0,780,4.6,25,8],[-44,880,4,21,6],[42,900,4.2,22,7],[0,1030,5.6,29,9],[-46,1130,4.4,23,7],[45,1150,4.4,23,7],[0,1285,5.8,30,10],[-44,1390,3.8,20,6],[42,1390,3.8,20,6]])vulkan(...q);
 for(const [x,d] of [[-82,760],[80,1010],[-84,1250],[82,1310]]){tramp(x,d);O({t:'reifen',x:x,d:d+22,h:7.4,r0:2.8,r:0})}
 rail(-84,900,54,{col:1,kr:4,rh:1,ks:1});rail(82,780,48,{col:3,rb:2.2,rh:.6});rail(-84,1060,60,{box:1,rh:1,col:2,kr:-3.6});rail(84,1130,56,{col:0,kr:3,ks:1});
 for(const [x,d] of [[0,783],[0,1033],[0,1288],[-44,883],[45,1153]])bonk(x,d,d%3);
 // ---- Schiefe Ebene ----
 hip('xl',-12,1490,8.5,7.5);hip('xl',26,1710,8.5,-8.5);hip('xl',-18,1930,8.5,8);
 stepup('m',-62,1500,7);stepup('xl',-62,1690,8);stepup('steil',-62,1930,7);stepup('xl',-62,2090,8);
 for(const [a,b,h] of [[1480,1660,5.5],[1700,1890,6.5],[1930,2120,6]])grat(78,a,b,h,.6,13);bonk(78,1570,1);bonk(78,1795,2);bonk(78,2025,0);
 tisch('steil',8,2130,7);ring('steil',8,2130);rail(48,2140,60,{col:2,kr:4.2,ks:1,rh:1});rail(100,1560,60,{col:3,kr:-4});rail(100,1800,60,{box:1,col:0,rh:1,kr:3.6});rail(-96,1560,54,{col:1,rb:2.4,rh:.6});rail(-96,1780,60,{col:0,kr:3.4,ks:1});
 // ---- Drachenrücken ----
 for(let i=0;i<22;i++)welle(4*Math.sin(i*.9),2290+i*27,2.7+.7*Math.sin(i*1.7),7.6,10);
 for(let i=0;i<4;i++){const d=2300+i*88;i%2?tisch('steil',46,d,6):platt('container',46,d,24,1.7,2.7,2.7,{n:2,rampe:1})}
 for(let i=0;i<4;i++)rail(86,2290+i*150,52,{col:i%4,kr:i%2?3.2:-3.2,ks:i>1?1:0,rh:.9});tisch('lang',-62,2690,8);
 // ---- Grosses Finale ----
 tisch('steil',4,2965,7.5);ring('steil',4,2965);tisch('lang',-46,2985,9);ring('lang',-46,2985);tisch('steil',4,3125,7.5);tisch('mega',4,3300,11);ring('mega',4,3300);tisch('mega',-50,3270,11);
 rail(48,2975,80,{col:1,kr:4.6,ks:1,rh:1});kick('m',48,3110,6.5,0,-1);platt('container',48,3110+12+V*.62,38,1.7,3,3,{n:3});rail(48,3240,70,{box:1,rh:1.1,col:3,kr:-4.2});hip('xl',44,3370,8.5,-6);
 rail(88,3000,70,{col:0,rb:3,rh:.6});rail(88,3140,70,{col:2,kr:3.8,ks:1,rb:1.4,rh:.7});tramp(-92,3010);tramp(-92,3120);tramp(-92,3230);for(const d of [3032,3142,3252])O({t:'reifen',x:-92,d:d,h:7.4,r0:2.8,r:0});
 tunnelBau(H);
 for(let i=0;i<26;i++)O({t:'fahne',x:(i%2?1:-1)*113,d:90+i*140,w:i%2?1:-1,k:i});for(let i=0;i<12;i++)O({t:'mast',x:(i%2?1:-1)*116,d:2960+i*66,w:i%2?1:-1,r:0});for(let i=0;i<6;i++)O({t:'katze',x:(i%2?1:-1)*122,d:300+i*560,r:4});
 const R=BERG.rand;for(let d=-50;d<BERG.len+380;d+=9)for(let x=-R-120;x<R+120;x+=9){const X=x+r()*9,D=d+r()*9;if(Math.abs(X)<118||r()>.1+.34*vnoise(x/38,d/44)||TUNNEL.form.some(t=>Math.abs(X-t.x)<8&&D>t.d-85&&D<t.d+16))continue;O({t:'baum',x:X,d:D,s:.85+r()*.9,k:Math.floor(r()*3)})}
 // Reifenhöhe erst jetzt, wenn das Gelände steht
 H.nach.push(()=>{for(const [x,d,y] of ringe)O({t:'reifen',x:x,d:d,h:y-bergY(x,d),r0:3,r:0})})}
const EV_FORM=[{id:'fsession',name:'Session',sub:'Ein Spot, eine Aufgabe. Danach geht es von selbst weiter.',session:true},
 {id:'frei',name:'Freeride',sub:'Der ganze Park gehört dir. Start wählen.',a:12,x:0},
 {id:'fline',name:'Die schräge Line',sub:'Vom Warmlauf bis zum Megakicker. Jeder Trick zählt.',a:12,x:0,med:[900,2200,4500]}];
const SP_FORM=[
 {id:'f1',name:'Erste Hüfte',t:'Zur Seite springen und stehen',a:255,b:450,x:-4,ok:hat1(l=>l.T>.8&&l.from==='m')},
 {id:'f2',name:'Schlangenrail',t:'Zwanzig Meter auf dem krummen Rail',a:210,b:330,x:-34,ok:hat1(l=>l.m>=20)},
 {id:'f3',name:'Durch den Reifen',t:'Im Flug durch den Reifen',a:410,b:590,x:46,ok:s=>!!s.namen.Reifen},
 {id:'f4',name:'Vulkan',t:'Vom Krater abheben und einen Trick zeigen',a:690,b:900,x:0,ok:s=>s.log.some(l=>l.from==='roll'||l.from==='jump')&&s.log.some(l=>l.gr||l.fl||l.deg)},
 {id:'f5',name:'Trampolin',t:'Hoch hinaus und durch den Reifen',a:1190,b:1330,x:-84,ok:s=>!!s.namen.Reifen},
 {id:'f6',name:'Grosse Hüfte',t:'Einen Flip über die XL-Hüfte',a:1415,b:1660,x:-12,ok:hat1(l=>l.fl>0)},
 {id:'f7',name:'Step-up',t:'Hinauf aufs hohe Plateau, mit Grab',a:1625,b:1850,x:-62,ok:hat1(l=>l.gr)},
 {id:'f8',name:'Superpipe',t:'Drei Sprünge über die Kante',a:2274,b:2668,x:-62,ok:s=>s.log.filter(l=>l.from==='pipe').length>=3},
 {id:'f9',name:'Drachenritt',t:'Fünfmal von den Buckeln abheben',a:2265,b:2720,x:0,ok:s=>s.log.filter(l=>l.from==='roll'||l.from==='jump').length>=5},
 {id:'f10',name:'Megakicker',t:'Zwei Tricks in einem Sprung',a:3215,b:3520,x:4,ok:hat1(l=>l.from==='mega'&&(l.fl?1:0)+(l.gr?1:0)+(l.deg>=180?1:0)>=2)}];
TUNNEL.form=[{x:-116,d:1420,rx:0,rd:1465},{x:116,d:2870,rx:20,rd:2945}];
// Spezialteile: Bonk-Tonne antippen, durch Reifen fliegen, vom Trampolin abheben
function spezial(o,s,dx,dd,durch,hoch){
 if(o.t==='bonk'){if(durch&&dx<.95){if(hoch>.3&&hoch<o.h+1.3){punkte(40,'Bonk');s.trickN='Bonk';s.trickS=0;s.trickT=1.4;o.wackel=s.t;if(s.air)s.vy=Math.max(s.vy,2.6);else hebAb('jump',3);sfx('kick')}else if(hoch<=.3)s.x=o.x+(s.x<o.x?-1:1)*1}return true}
 if(o.t==='reifen'){if(durch&&Math.hypot(s.x-o.x,s.y+.9-bergY(o.x,o.d)-o.h)<o.r0+.5){punkte(100,'Reifen');toast('Durch den Reifen!',true);sfx('coin');if(typeof sag==='function')sag(['Mitten durch! Wie im Zirkus.','Durch den Reifen, als wäre nichts dabei.'])}return true}
 if(o.t==='tramp'){if(!s.air&&!s.grind&&Math.abs(dd)<2&&dx<2.7){hebAb('jump',10);s.sprung='Trampolin';sfx('boost')}return true}
 return false}

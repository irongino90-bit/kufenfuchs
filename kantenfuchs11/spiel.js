// Kantenfuchs 10 (offene Welten): Fahrphysik mit Schwung, Tricks mit Stil-Wertung, Sessions. Alles in Metern und Sekunden, Gelände aus berg.js.
const V0=13.4;       // Grundtempo in m/s, mal Schwierigkeit
const LAT=19.2;      // Seitwärts-Tempo bei vollem Kippen: gleicher Wert wie in Variante 4 (Entscheid Nero nach dem Test auf dem Board)
// Zwei Fahrer, zwei Charaktere. auf/ab = wie schnell der Bogen kommt und wieder losgeht, lat = Seitwärts-Tempo, zug = Beschleunigung, ende = Endtempo, pop = Absprung, weich = wie viel Aufprall er schluckt, quer = wie schief er landen darf
const FAHRER=[
 {name:'Mika',art:'ruhig und stabil',auf:5.9,ab:9.2,lat:.95,zug:.9,ende:1.045,pop:.96,weich:1.1,quer:78,halt:.8},
 {name:'Fuchs',art:'leicht und wendig',auf:9,ab:12,lat:1.07,zug:1.14,ende:.965,pop:1.07,weich:-.5,quer:68,halt:1.2}];
// Auf dem Schwebebrett: lenkt genau wie das Skateboard (Nero 25.12.2026), kein Rollwiderstand, längere Flüge
const FRH=FAHRER.map(f=>Object.assign({},f,{ende:f.ende*1.12,zug:f.zug*1.15,pop:f.pop*1.1,weich:f.weich+2,quer:90}));
const FR=()=>(S&&S.hover?FRH:FAHRER)[CFG.fig]||FAHRER[0];
const EV_SCHNEE=[
 {id:'session',name:'Session',sub:'Ein Spot, eine Aufgabe. Danach geht es von selbst weiter.',session:true},
 {id:'frei',name:'Freeride',sub:'Der ganze Berg gehört dir. Start wählen.',a:12,x:0},
 {id:'line',name:'Die lange Line',sub:'Einmal ganz hinunter. Jeder Trick zählt, Wiederholen bringt weniger.',a:12,x:0,med:[700,1600,3000]}];
// Spots: ok(s) prüft die gelandeten Tricks dieser Fahrt; s.log enthält je Trick Drehung, Flips, Grab, Rail-Länge und Stil
const hat=f=>s=>s.log.some(f);
const SP_SCHNEE=[
 {id:'s1',name:'Erste Spur',t:'Den Kicker auf dem Firn springen und stehen',a:175,b:350,x:0,ok:hat(l=>l.T>.8)},
 {id:'s2',name:'Gletscherspalte',t:'Über die Spalte und weiter',a:620,b:770,x:-72,ok:s=>s.d>740&&!s.falls},
 {id:'s16',name:'Firnpipe',t:'Zwei Sprünge über die Kante, hoch oben',a:965,b:1345,x:70,ok:s=>s.log.filter(l=>l.from==='pipe').length>=2},
 {id:'s3',name:'Butterwellen',t:'Auf den Wellen die Nose drücken und das Brett um 180 Grad drehen',a:815,b:1030,x:-62,ok:hat(l=>l.butter||(l.deg>=180&&l.from!=='jump'))},
 {id:'s4',name:'Windwechte',t:'Vom Rücken über die Wechte droppen',a:1700,b:1880,x:130,ok:hat(l=>l.T>.7)},
 {id:'s5',name:'Felsband',t:'Über die Felskante droppen und stehen',a:2385,b:2560,x:118,ok:hat(l=>l.T>1)},
 {id:'s6',name:'Halfpipe',t:'Drei Sprünge über die Kante',a:2946,b:3338,x:-76,ok:s=>s.log.filter(l=>l.from==='pipe').length>=3},
 {id:'s7',name:'Pipe-Trick',t:'In der Pipe einen Grab halten',a:2946,b:3338,x:-76,ok:hat(l=>l.from==='pipe'&&(l.gr||l.deg>=180||l.fl))},
 {id:'s8',name:'Jib-Garten',t:'Drei Hindernisse der Reihe nach',a:3015,b:3415,x:-24,ok:s=>s.log.filter(l=>l.from==='grind'||l.pl).length>=3},
 {id:'s9',name:'Kickerreihe',t:'Zwei Kicker, zwei verschiedene Tricks',a:2975,b:3310,x:14,ok:s=>new Set(s.log.filter(l=>l.from==='m'&&(l.deg||l.gr||l.fl)).map(l=>l.n)).size>=2},
 {id:'s10',name:'Das grosse Ding',t:'Einen Flip auf dem XL-Kicker',a:3005,b:3225,x:52,ok:hat(l=>l.fl>0&&l.from==='xl')},
 {id:'s11',name:'Alter Stamm',t:'Den Stamm mindestens zwölf Meter grinden',a:4455,b:4550,x:'rail4500',ok:hat(l=>l.m>=12)},
 {id:'s12',name:'Kissenfeld',t:'Drei Absätze hintereinander, ohne Sturz',a:4490,b:4690,x:108,ok:s=>s.log.filter(l=>l.from==='roll').length>=3},
 {id:'s13',name:'Strassen-Gap',t:'Über die Strasse, mit einem Grab',a:5915,b:6085,x:4,ok:hat(l=>l.gr&&l.from==='m')},
 {id:'s14',name:'Scheunendach',t:'Aufs Dach und unten wieder hinaus',a:6270,b:6440,x:-24,ok:s=>s.log.some(l=>l.pl==='scheune')&&s.log.length>1},
 {id:'s15',name:'Dorftreppe',t:'Einen Press aufs Geländer legen',a:6775,b:6900,x:0,ok:hat(l=>l.m>=10&&l.press)}];
// ---- Skate-Welt ----
const EV_STADT=[
 {id:'ksession',name:'Session',sub:'Ein Spot, eine Aufgabe. Danach geht es von selbst weiter.',session:true},
 {id:'frei',name:'Freeride',sub:'Die ganze Stadt gehört dir. Start wählen.',a:12,x:0},
 {id:'kline',name:'Die lange Line',sub:'Von der Höhenstrasse bis ans Hafenende. Jeder Trick zählt.',a:12,x:0,med:[600,1400,2800]},
 {id:'hover',name:'Schwebebrett',sub:'Durch den Hafen hinaus aufs Wasser. Das Brett berührt nichts.',a:2640,x:0,hover:1,med:[300,700,1400]}];
const SP_STADT=[
 {id:'k1',name:'Erste Rampe',t:'Über die Holzrampe und stehen',a:105,b:290,x:0,ok:hat(l=>l.T>.8)},
 {id:'k2',name:'Kickflip',t:'In der Luft klatschen: das Brett dreht, du stehst',a:305,b:480,x:4,ok:hat(l=>l.bf)},
 {id:'k3',name:'Leitplanke',t:'Zwölf Meter auf der Leitplanke',a:200,b:310,x:18.8,ok:hat(l=>l.m>=12)},
 {id:'k4',name:'Altstadttreppe',t:'Über die Treppe springen',a:735,b:860,x:2.6,ok:hat(l=>l.T>.7)},
 {id:'k5',name:'Dachgap',t:'Aufs Dach und wieder hinunter',a:850,b:1015,x:21,ok:s=>s.log.some(l=>l.pl==='dach')&&s.log.length>1},
 {id:'k6',name:'Handlauf',t:'Einen Nosegrind oder 5-0 auf den Handlauf',a:1230,b:1370,x:0,ok:hat(l=>l.m>=10&&l.press)},
 {id:'k7',name:'Betonpipe',t:'Drei Sprünge über die Kante',a:1465,b:1812,x:-43,ok:s=>s.log.filter(l=>l.from==='pipe').length>=3},
 {id:'k8',name:'Kickerlinie',t:'Zwei Kicker, zwei verschiedene Tricks',a:1415,b:1730,x:2,ok:s=>new Set(s.log.filter(l=>l.from==='m'&&(l.deg||l.gr||l.fl||l.bf)).map(l=>l.n)).size>=2},
 {id:'k9',name:'Das grosse Ding',t:'Einen Flip auf dem XL-Kicker',a:1450,b:1665,x:36,ok:hat(l=>l.fl>0&&l.from==='xl')},
 {id:'k10',name:'Containerstrasse',t:'Auf die Container und hinten hinunter',a:2255,b:2400,x:-4,ok:s=>s.log.some(l=>l.pl==='container')&&s.log.length>1},
 {id:'k11',name:'Hafenkante',t:'Mindestens zwanzig Meter rutschen',a:2385,b:2510,x:-42,ok:hat(l=>l.m>=20)},
 {id:'k12',name:'Schwebebrett',t:'Übers Wasser und ein Trick in der Luft',a:2945,b:3190,x:0,hover:1,ok:hat(l=>l.bf||l.gr||l.fl||l.deg>=180)}];
let EVENTS=EV_SCHNEE,SPOTS=SP_SCHNEE;
function weltSetzen(w){weltWahl(w);EVENTS=typeof PARKS!=='undefined'&&PARKS[WE]?PARKS[WE].ev:WE==='form'?EV_FORM:WE==='aare'?EV_AARE:WA()?EV_WAKE:SK?EV_STADT:WE==='wild'?EV_WILD:WE==='grotte'?EV_GROTTE:EV_SCHNEE;SPOTS=typeof PARKS!=='undefined'&&PARKS[WE]?PARKS[WE].sp:WE==='form'?SP_FORM:WE==='aare'?SP_AARE:WA()?SP_WAKE:SK?SP_STADT:WE==='wild'?SP_WILD:WE==='grotte'?SP_GROTTE:SP_SCHNEE;bergBauen(V0*(CFG.diff||1))}
// Auf Rollen heissen die Tricks anders
const SKN=[['Nose Press','Nosegrind'],['Tail Press','5-0 Grind'],['Nose Butter','Nose Manual'],['Tail Butter','Manual'],['Slash','Powerslide']];
const skn=n=>{if(SB()&&n)for(const q of SKN)n=n.split(q[0]).join(q[1]);return n};
// Brett-Flips: Drehung ums eigene Brett (r = Rollen, s = Schaufeln um die Hochachse), D = Dauer
const BFLIP={Kickflip:{r:1,s:0,p:90},Heelflip:{r:-1,s:0,p:95},'Varial Flip':{r:1,s:.5,p:120},Hardflip:{r:1,s:-.5,p:130},'Pop Shove-it':{r:0,s:.5,p:70},'360 Shove-it':{r:0,s:1,p:125},'360 Flip':{r:1,s:1,p:160}};
function brettFlip(nn,D){const s=S,p=whipDeg(),l=s.lean,q=l*(Math.cos(psi()*Math.PI/180)<0?-1:1)*CFG.foot,n=nn?nn:p>9?(q<-.3?'Varial Flip':'Hardflip'):p<-9?'360 Flip':q>.3?'Heelflip':'Kickflip';s.bf={n:n,t:0,D:D||.5,m:1};sfx('kick')}
let SAVE={spot:{},med:{},best:{}};
try{SAVE=Object.assign(SAVE,JSON.parse(localStorage.getItem('kf91_save')||localStorage.getItem('kf9_save')||localStorage.getItem('kf8_save')||'{}'))}catch(e){}
function sichern(){try{localStorage.setItem('kf91_save',JSON.stringify(SAVE))}catch(e){}}
const zoneAn=d=>OFFEN.an?(OFFEN.W.zone?OFFEN.W.zone(OFFEN.px,OFFEN.pd):BERG.zonen.find(z=>OFFEN.pd<z.b)||BERG.zonen[BERG.zonen.length-1]):BERG.zonen.find(z=>d<z.b)||BERG.zonen[BERG.zonen.length-1];

// y = eigene Höhe: ein Container oder Dach trägt nur, wer von oben kommt; darunter gilt der Schnee
const surf=(x,d,y)=>{const k=kickAn(x,d),g=bergY(x,d)+(k?k.h:0),p=plattAn(x,d,y),w=S&&S.hover?wasserY(x,d):-1e9,b=w>g?w:g;return p&&p.y>b?p.y:b};
function start(ev,at){
 const E0=EVENTS[ev];GRAV=6.6*(E0.grav||WELTEN[WE].grav||1)*((E0.grav||WELTEN[WE].grav||1)<1?1:(CFG.grav||1));bergBauen(V0*(CFG.diff||1));if(E0.session&&at===undefined)at=0;
 const P=E0.session?SPOTS[at]:null,E=P?Object.assign({},E0,P,{id:'session',spot:P.id}):E0;let x=P?P.x:E.x;if(typeof x==='string'){const o=OBJ.find(o=>o.t==='rail'&&o.d===+x.slice(4));x=o.x}
 const a=(typeof aareStart==='function'?aareStart:q=>q)(P?P.a:at===undefined?E.a:at),vs=V0*(CFG.diff||1);
 S=null;S={ev:ev,E:E,at:at,hover:WA()||E.hover||WE==='stadt'&&a>=2880?1:0,bf:null,d0:a,ende:E.b||(WE==='aare'?aareEnde(a):WE==='stadt'&&!E.hover&&a<2880?2925:BERG.len-25),d:a,x:x,y:surf(x,a),vy:0,vx:0,v:P?vs*.72:4,spd:1,edge:0,lean:0,brk:1,air:false,airT:0,pk:0,claps:0,from:'',trick:null,
  score:0,taler:0,combo:null,flow:0,mo:0,mos:0,tb:0,pr:0,safe:.8,sq:0,t:0,falls:0,toast:'',toastT:0,spin0:0,spinA:0,spinMax:0,gen:Math.random(),
  weg:new Set(),zone:null,zT:0,best:0,bestN:'',maxAir:0,count:P?1.1:1.6,gates:[],opp:[],L:{},log:[],namen:{},stilB:0};
 S.v2=S.v;if(typeof funStart==='function')funStart(S);FILMRING.length=0;calibrate();S.toastT=0;mode='play';show('');last=performance.now();
}
function toast(s,gross){S.toast=s;S.toastT=gross?2.2:1.5;S.toastG=!!gross}
// Punkte gehen direkt auf die Line. Derselbe Trick nochmals zählt nur noch die Hälfte, ab dem dritten Mal ein Viertel
function punkte(p,n){const s=S,k=s.namen[n]=(s.namen[n]||0)+1;p=Math.round(p*(k===1?1:k===2?.5:.25)/5)*5;s.score+=p;xpPlus(p);if(p>0)(s.pl=s.pl||[]).push([n,p,s.t])}
function crash(msg){const s=S;if(s.safe>0)return;toast(msg);s.combo=null;s.flow*=.4;s.falls++;s.fz=s.fz||{};s.fz[zoneAn(s.d).id]=1;mode='fall';s.fall={t:0,msg:msg,kind:/Tanne|Hütte|Haus|Auto|Felsen|Scheune|Container/.test(msg)?'splat':'tumble',dir:s.lean<0?-1:1};s.trick=null;s.grind=null;s.auto=null;
 }
function crashEnd(){const s=S;s.fall=null;s.air=false;s.vy=0;s.gv=-6;s.vx=0;s.edge=0;s.brk=1;s.spin0=yaw;s.spinA=0;s.spd=.4;s.safe=2.2;s.sq=.8;s.mo=0;s.auto=null;s.y=surf(s.x,s.d);
 inDerNaehe(s.d,o=>{if((o.t==='baum'||o.t==='fels'||o.t==='stamm'||o.t==='huette')&&o.d>s.d-4&&o.d<s.d+9&&Math.abs(o.x-s.x)<(o.r||2)+1)s.x=klem(o.x+(s.x<o.x?-1:1)*((o.r||o.hw||1)+1.6),-(OFFEN.an?1e9:BERG.rand),OFFEN.an?1e9:BERG.rand)});
 s.y=surf(s.x,s.d);mode='play';show('');toast('Weiter!')}
function fallUpd(dt){const s=S,f=s.fall;f.t+=dt;s.t+=dt;s.v2=f.kind==='splat'?0:(s.v2||0)*Math.max(0,1-dt*3);s.d+=s.v2*dt;s.y+=(surf(s.x,s.d)-s.y)*Math.min(1,dt*9);s.lean*=Math.max(0,1-dt*6);gegner(dt);lawine(dt);if(mode!=='fall')return;if(f.t>1.4){if(s.E.session)return start(s.ev,s.at);crashEnd()}}

// ---- Absprung, Flug und Landung ----
function hebAb(from,vrel,keep){const s=S;if(from!=='roll'&&from!=='rail')vrel*=popStern();if(!keep){s.spin0=yaw;s.spinA=0;s.spinMax=0}
 const sl=KICK[from]?(grundY(s.d+4)-grundY(s.d-4))/8:(bergY(s.x,s.d+3,1)-bergY(s.x,s.d-5,1))/8; // am Kicker zählt nur der Hang, nicht der Tisch dahinter
 s.air=true;s.airT=0;s.pk=0;s.claps=0;s.from=from;s.trick=null;s.auto=null;s.grab=null;s.flips=0;s.flipP=0;s.grabT=0;s.trickGrab=null;s.bf=null;s.power=false;s.stomp=false;s.sprung='';s.echt=false;s.dreh=0;s.abD=s.d;s.swStart=Math.cos(psi()*Math.PI/180)<0;
 s.vy=vrel+Math.max(-.45,sl)*s.v2;s.y0=s.y}
// Restzeit in der Luft: rechnet den Bogen voraus
function restZeit(){const s=S;let y=s.y,vy=s.vy,d=s.d,x=s.x;for(let t=0;t<6;t+=.08){vy-=GRAV*.08;y+=vy*.08;d+=s.v2*.08;if(!s.pipe)x+=s.vx*.03;if(y<=surf(x,d,y)+.02)return t}return 6}
function clap(){
 if(mode!=='play'&&mode!=='fall'&&typeof menuKlatsch==='function'){menuKlatsch();return}
 if(mode!=='play'||!S||S.count>0)return;const now=performance.now();if(now-lastClap<190)return;lastClap=now;const s=S;if(typeof flAkro==='function'&&OFFEN.an&&OFFEN.W.flieg){flAkro('sprung');return}
 const kk=s.air?null:kickAn(s.x,s.d);if(kk||s.nah){if(!s.pop){const K=kk&&KICK[kk.o.kind],r=kk?(kk.o.d+K.dep-s.d)/Math.max(6,s.v2):1;s.pop=true;s.popG=r<.38?1.12:r<.8?1:.86;s.popP=r<.38;sfx('boost')}return}
 if(!s.air&&!s.grind&&Math.abs(s.x-(PIPE=pipeBei(s.d)).x)<PIPE.R+1&&s.d>PIPE.a+10&&s.d<PIPE.b-10){s.pop=true;s.popT=1.2;return}
 // Vom Rail wegklatschen = Pop-Out
 if(s.grind){endGrind();hebAb('jump',4*FR().pop);s.sprung='Pop-Out';return}
 // Vom Schnee: gedrückte Nose oder Tail macht den Absprung anders, kurz nach der Landung zählt er als Anschluss
 if(!s.air){const pd=pressDeg()*(Math.cos(psi()*Math.PI/180)<0?-1:1),an=s.landT!==undefined&&s.t-s.landT<.7;hebAb('jump',(SK?4.5:4)*FR().pop);if(SK)sfx('pop');
  s.sprung=pd>8?'Nollie':pd<-8?'Tail-Pop':'Ollie';if(pd<-8)s.vy+=1.3;if(an){s.vy+=.5;punkte(30,'Anschluss');toast('Anschluss')}sfx('boost');return}
 // Doppelklatschen vom Schnee aus = Power-Ollie
 if(s.from==='jump'&&s.airT<.42&&!s.power&&!s.trickGrab){s.power=true;s.vy+=2.4;s.sprung='Power-Ollie';sfx('boost');return}
 // Klatschen kurz vor dem Boden = Stomp: sattere Landung, mehr Stil
 if(s.airT>.7&&s.flips-(s.flipP||0)<.1&&!s.stomp&&restZeit()<.42){s.stomp=true;sfx('boost');toast('Stomp!');return}
 s.claps++;
 if(s.claps===1&&s.airT<.5&&s.from!=='jump'&&s.from!=='rail'&&s.from!=='roll'&&s.from!=='pipe'&&!s.pop){s.pop=true;const K=KICK[s.from];if(K)s.vy+=K.vh[1]-K.vh[0];s.claps=0;s.popP=false;sfx('boost');return}
 if(typeof trickPlatz==='function'&&trickPlatz('k',s.claps))return;
 // Skate: zuerst dreht das Brett unter den Füssen, erst danach kommt der Griff
 if(SB()&&!s.trickGrab&&poolFlip())return;
 if(SB()&&!s.trickGrab){const rz=restZeit();if(!s.bf&&rz>.55){brettFlip();return}if(s.bf&&s.bf.t<s.bf.D&&s.bf.m<3&&rz>s.bf.D-s.bf.t+.5){s.bf.m++;s.bf.D+=.42;sfx('kick');return}if(s.bf&&s.bf.t<s.bf.D||rz<.35)return}
 if(!s.trickGrab){grabStart();return}
 // jedes weitere Klatschen ist ein Flip, aber nur, wenn die Höhe noch reicht
 if(s.flips>=maxFlips()){toast(!maxFlips()?(ZUG.an()?'Zu wenig Zug am Seil für einen Flip':'Front- und Backflips nur hoch aus dem Pool oder mit wenig Schwerkraft'):maxFlips()>3?'Mehr geht nicht':'Mehr Flips mit dem nächsten Stern');return}
 const dreh=flipDauer(),rest=restZeit(),offen=s.flips-(s.flipP||0);if(rest<(offen+1)*dreh*.94){toast('Zu wenig Höhe für den Flip');return}
 if(!s.flips)s.flipDir=pressDeg()*(Math.cos(psi()*Math.PI/180)<0?-1:1)>7?1:-1;s.flips++;sfx('kick')}
// Kippen gegen die Fahrtrichtung in Grad, egal welches Brettende vorne ist: minus = nach hinten, weg vom Fernseher
function whipDeg(){if(EINF())return 0;if(CFG.hand)return -HAND.jy*14+(CFG.hand===1?HAND.bw||0:0);return pressDeg()*(Math.cos(psi()*Math.PI/180)<0?-1:1)}
const WHIP={0:[11,70],1:[6.5,42],2:[4.5,28],3:[3.2,18]}; // je Stufe: nötiger Ausschlag in Grad und nötiges Tempo in Grad pro Sekunde
function whipSpur(s,dt){const q=whipDeg(),W=WHIP[CFG.whs===undefined?1:CFG.whs],e=s.wp||(s.wp={b:klem(q,-10,10),l:q,v:0,k:null});if(dt<=0)return 0;
 e.v+=((q-e.l)/dt-e.v)*.6;e.l=q;let x=q-e.b;if(Math.abs(x)<5||Math.abs(e.v)<8)e.b=klem(e.b+(q-e.b)*Math.min(1,dt/(Math.abs(x)<5?.9:2.5)),-12,12);x=q-e.b;
 const r=x<0?-1:1;if(!e.k){if(Math.abs(x)>W[0]*.45&&e.v*r>W[1]*.5&&(SB()||CFG.hand||r<0))e.k={t:0,r:r,p:0,v:0};else return 0}
 const k=e.k,y=x*k.r;k.t+=dt;k.p=Math.max(k.p,y);k.v=Math.max(k.v,e.v*k.r);
 if(k.t>.6||y<W[0]*.2&&k.p<W[0]){e.k=null;return 0}
 if(k.p>=W[0]&&k.v>=W[1]&&y<k.p*.72&&e.v*k.r<-W[1]*.35){e.k=null;return k.p*k.r}
 return 0}
function whip(st,vor){const s=S;if(s.nah){if(!s.pop){s.pop=true;s.popG=.86;s.popP=false;sfx('boost')}return}hebAb('jump',4*FR().pop);s.vy+=.9+klem((st-6)/14,0,1)*1.6;s.sprung=SB()||CFG.hand?(vor?'Nollie':'Ollie'):'Whip-Ollie';s.whCd=.8;sfx(SK?'pop':'boost')}
function grabStart(){const s=S,p=pressDeg()*(Math.cos(psi()*Math.PI/180)<0?-1:1),l=s.lean;s.trickGrab=p>9?'Nosegrab':p<-9?'Tailgrab':l<-.65?'Method':l<-.25?'Melon':l>.35?'Mute':'Indy';s.grabT=0}
function drehName(){const s=S,n=Math.round(Math.abs(s.spinA)/180)*180;if(n<180)return'';return(s.swStart?'Switch ':'')+(s.spinA*CFG.dir*CFG.foot>0?'Frontside ':'Backside ')+n}
function land(kick){
 const s=S,pl=plattAn(s.x,s.d,s.y+.3),gv=(surf(s.x,s.d,s.y+.3)-surf(s.x-s.vx*.02,s.d-s.v2*.02,s.y+.3))/.02,imp=Math.max(0,gv-s.vy),T=s.airT;s.air=false;s.vy=0;s.gv=Math.min(gv,0);s.gvT=s.t;s.sq=klem(imp/11,.2,1.2);s.pop=false;s.maxAir=Math.max(s.maxAir,T);s.landT=s.t;
 const flug=T>.9,weich=imp<Math.max(Math.min(6.6,4.4+T),Math.min(9.2,3.4+T*1.8))+FR().weich+(s.stomp?1.5:0);
 if(T>=3&&zoneAn(s.d).id==='gipfel')challenge('g1');
 const ps=psi(),off=CFG.spin&&haveYaw?Math.abs(offDeg()):0,deg=Math.round(Math.abs(s.spinA)/180)*180,wasGrab=s.trickGrab&&s.grabT>.25?s.trickGrab:null,fl=s.flips,name=[];
 const reset=()=>{s.bf=null;s.stomp=false;s.power=false;s.sprung='';s.dreh=0;s.trickGrab=null;s.flips=0;s.flipP=0;s.auto=null;s.spinA=0;s.spinMax=0;s.pipe=null;s.from='';s.claps=0};
 if(s.bf&&s.bf.t<s.bf.D-.07){reset();return crash('Brett nicht gefangen')}
 if(fl&&s.flipP<fl-.14){reset();return crash('Flip nicht fertig gedreht')}
 if(off>FR().quer&&Math.abs(s.spinA)>55){reset();return crash('Quer gelandet')}
 let p=0;const dn=drehName();
 if(fl&&deg>=180){name.push((fl>3?'Quad ':fl>2?'Triple ':fl>1?'Double ':'')+(s.flipDir>0?'Misty ':dn.includes('Frontside')?'Rodeo ':'Cork ')+deg);p+=({180:60,360:170,540:320,720:520}[deg]||750)+fl*220}
 else if(fl){name.push((fl>1?(fl>3?'Quad ':fl>2?'Triple ':'Double '):'')+(s.flipDir>0?'Frontflip':'Backflip'));p+=[0,180,480,900,1500][Math.min(4,fl)]}
 else if(dn){name.push(dn);p+={180:50,360:150,540:300,720:500,900:750}[deg]||1000}
 const bf=s.bf?(s.bf.m>1?['','','Double ','Triple '][s.bf.m]:'')+s.bf.n:null;if(bf){name.push(bf);p+=BFLIP[s.bf.n].p*(1+.9*(s.bf.m-1))}
 const gr=wasGrab||(s.auto&&!fl?s.auto:null);
 if(!fl&&!dn&&(s.auto||!CFG.hand&&!KB.an)&&s.spinMax>24&&off<30){name.push('Shifty');p+=45}
 if(gr){name.push(gr);p+=40}
 if(s.sprung&&s.sprung!=='Ollie'){name.unshift(s.sprung);p+=20}
 if(!name.length&&SB()&&s.from==='jump'){name.push(s.sprung||'Ollie');p+=s.echt?60:15}
 if(!name.length&&T>1.1){name.push(s.from==='roll'?'Drop':'Straight Air');p+=20}
 // Stil: weich landen, Brett gerade, Grab lange halten, Absprung im richtigen Moment
 if(gr&&wasGrab&&s.grabT>.95&&sterne()>2){name[name.length-1]+=' Tweak';p+=40}
 const halt=gr?klem(s.grabT/Math.max(.6,T-.5),0,1):0,stil=Math.round(klem(34+(weich?22:22-(imp-4)*4)+(off<10?14:off<22?8:off<38?2:-14)+halt*20+(s.popP?10:0)+(s.stomp?8:0)+(T>1.6?5:0),5,100));
 if(p){const nm=name.join(' ');p=Math.round(p*(.4+stil/100)/5)*5;punkte(p,nm);s.stilB=Math.max(s.stilB,stil);s.log.push({T:T,pl:pl&&pl.o.art,from:s.from,deg:deg,fl:fl,gr:gr,bf:bf,weich:weich,stil:stil,p:p,n:nm});
  s.trickN=nm;s.trickS=stil;s.trickT=2.6;sfx('trick');if(p>s.best){s.best=p;s.bestN=nm;s.filmT=.55}}
 else s.log.push({T:T,pl:pl&&pl.o.art,from:s.from,deg:0,fl:0,weich:weich,stil:stil,p:0,n:''});
 if(flug&&!weich&&imp>9)s.v*=klem(1.2-imp*FR().halt/28,.6,1);
 reset()}
function endGrind(){const s=S,gr=s.grind;if(!gr)return;s.grind=null;const m=Math.max(0,s.d-gr.d0),q=gr.slide>45,p=Math.max(10,Math.round(m*(q?7:gr.press?6:4)/5)*5),n=q?(gr.press?gr.pn.split(' ')[0]+'slide':'Boardslide'):gr.press?gr.pn:'50-50';
 const st=Math.round(klem(48+Math.min(26,m)+(gr.press?10:0)+(gr.slide>70?10:q?4:0)+(gr.luft?6:0),5,100));punkte(p,n);s.stilB=Math.max(s.stilB,st);s.log.push({T:0,m:m,luft:gr.luft,press:gr.press,holz:gr.o.holz,q:q,stil:st,p:p,n:n,from:'grind'});s.trickN=n+' '+Math.round(m)+' m';s.trickS=st;s.trickT=2.6;if(p>s.best){s.best=p;s.bestN=n;s.filmT=.55}
 hebAb('rail',2.2)}

// ---- ein Zeitschritt ----
function upd(dt){if(!OFFEN.an||!S||!S.offen)return upd0(dt);offenVor(S,dt);upd0(dt);if(S&&S.offen)offenNach(S,dt)}
function upd0(dt){const s=S;PIPE=pipeBei(s.d);if(s.flash>0){s.flash-=dt;dt*=.74}
 if(s.count>0){const a=Math.ceil(s.count);s.count-=dt;if(Math.ceil(s.count)!==a)sfx(s.count>0?'star':'boost');s.t2=(s.t2||0)+dt;s.spin0=yaw;s.v2=0;return}
 s.t+=dt;if(s.toastT>0)s.toastT-=dt;if(s.safe>0)s.safe-=dt;if(s.popT>0&&(s.popT-=dt)<=0&&!s.air)s.pop=false;
 const zn=zoneAn(s.d);if(zn!==s.zone){s.zone=zn;s.zT=4}if(s.trickT>0)s.trickT-=dt;if(s.zT>0)s.zT-=dt;
 // Lenken: Kippen zieht direkt zur Seite, Loslassen beendet den Bogen
 let raw=CFG.hand===1?(q=>Math.sign(q)*Math.pow(Math.abs(q),1.25))(klem(HAND.deg/24,-1,1)):CFG.hand===2?0:klem(steerDeg()/CFG.fine,-1,1);if(Math.abs(raw)<.04)raw=0;if(LENK.an()&&CFG.hand!==2)tiltSm=LENK.lies(dt);else tiltSm+=(raw-tiltSm)*Math.min(1,dt*CFG.lag*(CFG.gef||.7));
 const tilt=klem(tiltSm*(CFG.hand?1:CFG.inv)+keyTilt,-1,1),edge=Math.sign(tilt)*Math.pow(Math.abs(tilt),1.3),pr=praep(s.x,s.d),imPipe=Math.abs(s.x-PIPE.x)<PIPE.R&&s.d>PIPE.a&&s.d<PIPE.b;
 s.lean+=(tilt-s.lean)*Math.min(1,dt*(LENK.an()?13:8)*(CFG.gef||.7));
 // Bogen: Kippen zieht weiterhin direkt zur Seite. Neu: seitwärts nie viel schneller als das eigene Tempo (runde Bögen statt Rutschen), beim Aufkanten baut sich der Druck kurz auf, beim Loslassen kommt er sofort zurück
 const lat=(FW.sk()&&!s.ra?.12:1)*FR().lat*Math.min(LAT*(CFG.hand||typeof PARKS!=='undefined'&&PARKS[WE]?Math.max(1,(s.v2||0)/(V0*(CFG.diff||1)*1.12)):1)*(1.2-.2*Math.max(pr,parkMix(s.d))),(s.v2||0)*1.15+2.5),auf=edge*s.vx>=0&&Math.abs(edge)*lat>Math.abs(s.vx),qg=(s.air||imPipe)?0:(bergY(s.x+1.5,s.d,1)-bergY(s.x-1.5,s.d,1))/3;
 if(!s.pipe)s.vx+=(edge*lat*(s.air?.4:1)-klem(qg,-.8,.8)*3.2-s.vx)*Math.min(1,dt*(s.air?1.8:(auf?FR().auf*LENK.auf():FR().ab)*(s.quer||1)*(.4+.6*(CFG.gef||.7))));
 s.edge+=(((s.air||s.grind)?0:tilt)-s.edge)*Math.min(1,dt*8);
 const kk=s.air?null:kickAn(s.x,s.d);s.ramp=kk?kk.o:null;
 // Brett-Drehung aus dem Sensor
 if(CFG.spin&&haveYaw){
  if(s.air||kk||s.grind){s.spinA=yaw-s.spin0;s.spinMax=Math.max(s.spinMax,Math.abs(s.spinA));
   // Drehzähler: zeigt schon in der Luft 180, 360, 540 und so weiter
   if(s.air){const n=Math.floor((Math.abs(s.spinA)+40)/180)*180;if(n!==(s.dreh||0)){if(n>(s.dreh||0)){s.drehT=s.t;sfx('star')}s.dreh=n}}
   if(s.grind)s.grind.slide=Math.max(s.grind.slide,Math.abs(offDeg()));
   if(s.air&&s.from!=='jump'&&s.from!=='rail'&&s.from!=='roll'&&!s.auto&&Math.abs(s.spinA)>20)s.auto=s.spinA*CFG.dir*CFG.foot>0?'Indy':'Stalefish'}
  else{const er=offDeg(),ae=Math.abs(er);s.quer=1-.6*glatt((ae-35)/35); // quer gestellt greift die Kante nicht: er rutscht und driftet
   s.spin0=yaw;s.spinA=0;s.spinMax=0;
   if(ae<60||!s.side)s.side=Math.sign(er)||1;if(ae>8&&!s.bt)s.x-=s.side*Math.sin((ae-8)*.019)*CFG.dir*5.1*(OFFEN.an&&!WA()&&!CFG.hand?.25:1)*dt;
   const tg=WA()?1-.9*klem((ae-15)/55,0,1):1-Math.min(1,klem((ae-20)/70,0,1)*(OFFEN.an?.68:.68+.45*klem((ae-62)/16,0,1)));s.brk+=(tg-s.brk)*Math.min(1,dt*3);
   // Slash: im Tempo quer stellen wirft eine Schneewand auf und gibt Punkte
   if(ae>48&&s.v2>10&&!(s.slT>0)){s.slT=3;s.slash=.7;punkte(20,'Slash');s.trickN='Slash';s.trickS=0;s.trickT=1.4}
   if(compOk()){let e=(yaw-yawZero)+(head-headZero);e-=Math.round(e/360)*360;yawZero+=klem(e,-40,40)*Math.min(1,dt*.7)}
   else{if(Math.abs(tilt)<.3&&ae<6)calm+=dt;else calm=0;if(calm>2)yawZero+=er*Math.min(1,dt*.6)}}
 }else s.brk=s.brk>.5?1:Math.min(1,s.brk+dt*.5);
 if(s.slT>0)s.slT-=dt;if(s.slash>0)s.slash-=dt;
 if(s.air&&s.auto&&!s.trickGrab){s.grabT+=dt}else if(s.air&&s.trickGrab)s.grabT+=dt;
 if(s.air&&s.bf)s.bf.t+=dt;
 if(s.air&&s.flips>s.flipP)s.flipP=Math.min(s.flips,s.flipP+dt*(typeof flipTempo==='function'?flipTempo(s):1/flipDauer()));
 // Nose und Tail Press wie bisher: kurzer Impuls mit Rolle, gehalten ohne Rolle, auf dem Rail rastet er ein
 const wj=CFG.whip&&!CFG.press?whipSpur(s,dt):0;
 {const can=!s.air&&!kk,ac=!s.grind&&Math.abs(offDeg())>45,pd=can?pressDeg():0,sg=Math.sign(pd);let tg=0,held=false;if(s.impCd>0)s.impCd-=dt;if(s.whCd>0)s.whCd-=dt;if(!can||s.grind)s.wh=null;
  // auf dem Kicker zählt der Whip wie Klatschen: Absprung
  if(CFG.whip&&!CFG.press&&kk&&!s.pop&&!s.air){if(wj){s.pop=true;s.popG=1;s.popP=false;sfx('boost')}}
  if(s.grind){if(!s.grind.press&&Math.abs(pd)>9){s.grind.press=sg;s.grind.pn=pressName(sg);0}tg=s.grind.press||0}
  else if(CFG.press){tg=sg*klem((Math.abs(pd)-7)/9,0,1);held=true}
  // Whip: kurz nach hinten kippen und zurück = Ollie. Erst wer länger hinten bleibt, geht in den Tail Press und damit in den Butter
  else if(CFG.whip&&can&&!ac&&wj&&s.t-(s.landT===undefined?-9:s.landT)>.25&&!(s.whCd>0)){whip(Math.abs(wj),wj>0);s.wh=null}
  else if(CFG.whip&&can&&!ac&&!(s.imp>0)&&(s.wh||(SB()?-Math.abs(whipDeg()):whipDeg())<-9)&&s.t-(s.landT===undefined?-9:s.landT)>.25&&!(s.whCd>0)){const q=SB()?-Math.abs(whipDeg()):whipDeg();if(!s.wh)s.wh={t:0};s.wh.t+=dt;
   if(s.wh.t<.5){tg=sg*.35;if(q>-5)s.wh=null}
   else if(q<-7)tg=sg;else{s.wh=null;s.impCd=.6;s.whCd=.4}}
  else if(s.imp>0){s.imp-=dt;tg=s.impK}else if(Math.abs(pd)>(ac?14:10)&&!(s.impCd>0)){s.imp=.75;s.impK=sg;s.impCd=1.5}
  s.pr+=(tg-s.pr)*Math.min(1,dt*9);
  if(held&&Math.abs(s.pr)>.45){s.prT=(s.prT||0)+dt;s.prN=pressName(s.pr)}else if(s.prT>0&&Math.abs(s.pr)<.25){if(s.prT>.4&&!s.ra)punkte(Math.min(120,10+Math.round(s.prT*25)),s.prN);s.prT=0}
  // Butter: während des Press das Brett auf dem Schnee drehen
  if(!can||s.grind||s.ra||!haveYaw)s.bu=null;else if(Math.abs(s.pr)>.4&&!s.bu)s.bu={y:yaw,t:1.9,n:s.pr>0?'Nose':'Tail'};
  if(s.bu){s.bu.t-=dt;const w=Math.abs(yaw-s.bu.y),v=Math.round(w/180)*180;if(w>50)s.brk=Math.max(s.brk,.85);if(v>=180&&Math.abs(offDeg())<25){const n=s.bu.n+' Butter '+v,st=Math.round(klem(60+v/12,0,98));punkte(v/3,n);s.log.push({T:0,butter:v,stil:st,p:v/3,n:n,from:'schnee'});s.trickN=n;s.trickS=st;s.trickT=2.4;s.stilB=Math.max(s.stilB,st);s.bu=null}else if(s.bu.t<0)s.bu=null}}
 // Tempo: Gefälle, Schnee, Carven, Pumpen, Flow
 // Schwung: das Gefälle unter dem Brett beschleunigt, der Schnee bremst mit dem Quadrat des Tempos. Nichts wird direkt gesetzt: Wellen, Landehänge und Absätze geben von selbst Tempo, flache Stellen und Gegenhänge nehmen es
 {const WF=WE==='aare'||WE==='oinsel'?(CFG.winch||1)*.9:1,vT=V0*(CFG.diff||1)*(1.09+.05*pr)*FR().ende*WF,A=11*FR().zug,ae=Math.abs(s.edge),g0=(WA()?(s.aus?0:WE==='aare'&&!windeBei(s.d)?.06:.185*WF*WF):0)-(bergY(s.x,s.d+2.5,1)-bergY(s.x,s.d-2.5,1))/5;
  if(!s.air&&!s.grind){if(OFFEN.an&&!WA()&&!OFFEN.W.mx&&CFG.phys!==0){const gg=klem(g0,-1.5,1.5),cs=1/Math.sqrt(1+gg*gg),m0=SK?.03:.05,mu=(m0+(SK?.05:.07)*(1-pr))*(1+1.5*ae),r0=SK?.19:.28,cd=9.81*(r0-m0)/Math.sqrt(1+r0*r0)/(vT*vT);s.v=klem(s.v+(9.81*gg*cs*FR().zug-mu*9.81*cs-cd*s.v*s.v)*dt,OFFEN.vmin(),vT*1.9)}
  else s.v=klem(s.v+(A*klem(g0,-.25,.75)-A*(SK?s.hover?.17:.19:.28)*(s.v*s.v)/(vT*vT)*(1+.1*ae*(1-pr)))*dt,OFFEN.an?OFFEN.vmin():5.5,vT*1.5)}
  s.spd+=((1+.06*pr*ae)-s.spd)*Math.min(1,dt*1.2);
  const w=-(bergY(s.x,s.d+1.5,1)-bergY(s.x,s.d-1.5,1))/3+(grundY(s.d+1.5)-grundY(s.d-1.5))/3; // >0: steiler als der Berg = Rückseite einer Welle
  s.pf=((!s.air||s.from==='roll')&&!kk&&!s.grind&&Math.abs(offDeg())<40)?pressDeg()*(Math.cos(psi()*Math.PI/180)<0?-1:1):0;
  if(w<-.1&&!s.air){s.pmp=.5;s.pmT=s.t}else if(w>.1&&!s.air&&s.pmp&&s.pf>6){s.mo=Math.min(1,s.mo+s.pmp);s.pmp=0;sfx('boost')}else if(s.t-(s.pmT||0)>2.5)s.pmp=0;
  s.mo=Math.max(0,s.mo-dt*.2);s.mos+=(s.mo-s.mos)*Math.min(1,dt*4);if(s.E.turbo)s.turbo=1;if(s.turbo>0)s.turbo-=dt;s.tb+=((s.turbo>0?1:0)-s.tb)*Math.min(1,dt*3);
  if(SK&&!s.air&&!s.grind&&!s.hover){const nass=wasserY(s.x,s.d)>s.y+.2;s.nass=nass;s.v=Math.max(OFFEN.an?OFFEN.vmin():nass?6:7,s.v-dt*((1-pr)*3.2+(nass?7:0)))}
  s.flow=Math.max(0,s.flow-dt*(s.combo?.008:.03));
  // Quer zum Hang geht weniger Tempo talwärts; der Druck im Bogen wird gespeichert und kommt beim Kantenwechsel als Schub zurück
  const kb=s.air||s.grind?0:Math.min(1,Math.abs(s.vx)/LAT);s.bog=(s.bog||0)+(kb*kb-(s.bog||0))*Math.min(1,dt*5);
  if(!s.air&&!s.grind&&kb>.45)s.druck=Math.min(1,(s.druck||0)+dt*1.1*kb);else if(s.druck>0){if(kb<.3&&s.druck>.35){s.mo=Math.min(1,s.mo+s.druck*.3);s.sq=Math.max(s.sq,.18);s.druck=0}else s.druck=Math.max(0,s.druck-dt*1.5)}
  {const gr=!s.air&&!s.grind&&kb<.12&&Math.abs(offDeg())<20;s.ger=klem((s.ger||0)+dt*(gr?.28:s.air||s.grind?0:-1.2),0,1);const tf=!s.air&&!s.grind&&s.pf>2.5&&s.pf<9.5;s.tk=(s.tk||0)+((tf?1:0)-(s.tk||0))*Math.min(1,dt*3)}s.v2=s.v*s.brk*s.spd*(1+.28*s.mos+.35*s.tb+.12*s.flow)*(1-(.2+(CFG.hand||typeof PARKS!=='undefined'&&PARKS[WE]?.25:0)*klem((s.v/vT-1.08)/.4,0,1))*s.bog)*(1+(CFG.hand?.1*s.ger+.05*s.tk:0))}
 const dz=s.v2*dt,x0=s.x,y0=s.y,dv=s.d;s.x+=s.vx*dt;s.d+=dz;
 {const R=randAn(s.d,s.x);if(Math.abs(s.x)>R){s.x=Math.sign(s.x)*R;if(s.vx*s.x>0)s.vx=0}}
 // Schienen
 if(s.grind){const o=s.grind.o,rx=railX(o,s.d);s.x+=(rx-s.x)*Math.min(1,dt*(o.kr?30:14));s.vx=0;const u=s.d-o.d;s.y=bergY(rx,s.d)+rhAt(o,u)*klem((u+2.2)/2.2,0,1);if(s.grind.of===undefined)s.grind.of=klem(y0-s.y,-.25,1);s.grind.of*=Math.exp(-dt*13);s.y+=s.grind.of;if(u>=o.len)endGrind()}
 else if(s.pipe){ // Flug über dem Rand der Halfpipe: hinauf, kurz hinaus und wieder hinein
  const p=s.pipe;s.airT+=dt;s.vy-=GRAV*dt;s.y+=s.vy*dt;const f=klem(s.airT/p.T,0,1);s.x=PIPE.x+p.s*(PIPE.R+.4*Math.sin(Math.min(1,f*1.6)*Math.PI)-2.2*f*f);s.vx=-p.s*2;if(s.vy<0&&s.y<=surf(s.x,s.d)){s.y=surf(s.x,s.d);const sg=p.s;land();if(mode==='play')s.vx=-sg*9}}
 else if(s.air){s.airT+=dt;s.vy-=GRAV*dt;if(s.from==='roll'&&s.pf>6)s.vy-=14*dt;s.y+=s.vy*dt;const g=surf(s.x,s.d,s.y);s.pk=Math.max(s.pk,s.y-g);
  if(s.y<=g&&(s.vy<0||s.y<g-.5)){s.y=g;const k2=kickAn(s.x,s.d);land(k2);if(mode!=='play')return}}
 else{ // am Boden: Kicker-Kante, Pipe-Rand, natürliches Abheben
  const u=s.x-PIPE.x;
  if(kk&&s.d>=kk.o.d+KICK[kk.o.kind].dep){const o=kk.o,K=KICK[o.kind];s.y=bergY(s.x,o.d+K.dep)+K.top;if(o.q)s.vx=s.vx*.4+o.q;const pop=s.pop;hebAb(o.kind,(pop?K.vh[0]+(K.vh[1]-K.vh[0])*(s.popG||1):K.vh[0])*FR().pop,true);s.pop=pop;s.nah=null;sfx('kick')}
  else if(kk){const X=kickX(kk.o,(s.d-kk.o.d)/KICK[kk.o.kind].dep);if(kk.o.sk&&CFG.kfang>.3)s.x+=X-kickX(kk.o,Math.max(0,(s.d-dz-kk.o.d)/KICK[kk.o.kind].dep));if(CFG.kfang>.3)s.x=klem(s.x,X-kk.o.hw*.95,X+kk.o.hw*.95);s.y=surf(s.x,s.d)}
  else{const k2=kickAn(s.x,s.d);
   if(k2&&k2.h>1.1){s.x=x0+(x0<k2.o.x?-.2:.2);s.vx*=-.2} // Seitenwand
   else if(k2){s.spin0=yaw;s.spinA=0;s.spinMax=0;s.nah=null;}
   const inP=s.d>PIPE.a+18&&s.d<PIPE.b-22;
   if(inP&&Math.abs(u)>=PIPE.R-.35&&Math.abs(x0-PIPE.x)<PIPE.R-.3&&u*s.vx>0&&Math.abs(s.vx)>5){const sg=Math.sign(u),vh=klem(Math.abs(s.vx)*.3,2.5,5.6)*(PIPE.tief>8?1.22:PIPE.tief===7&&PIPE.R===11?1.35:1)+(s.pop?2.6:0)+s.flow;s.x=PIPE.x+sg*(PIPE.R-.2);s.y=surf(s.x,s.d);hebAb('pipe',vh);s.pipe={s:sg,T:2*vh/GRAV+.35};s.pop=false;sfx('kick')}
   else{const g=surf(s.x,s.d,y0);
    // fällt der Schnee deutlich schneller weg als die Schwerkraft zieht, hebt er ab
    const vyA=s.gv===undefined?0:s.gv,frei=t=>s.y+vyA*t-GRAV/2*t*t-surf(s.x+s.vx*t*.7,s.d+s.v2*t,s.y);
    const pA=plattAn(s.x,s.d,y0);if(pA&&s.d>pA.o.d)(s.daecher=s.daecher||new Set()).add(pA.o.d);const kante=pA&&pA.o.rampe&&s.d<pA.o.d+Math.min(9,pA.o.len*.6); // von der Auffahrt auf die Fläche rollen, nicht abheben
    if(!imPipe&&!kante&&!(s.ra&&s.ra.L)&&!(s.pf>6)&&s.v2>(OFFEN.an?5:6)&&g<y0+vyA*dt-GRAV*dt*dt&&(g<y0-.9||(OFFEN.an?frei(.25)>.16&&frei(.45)>.26:frei(.3)>.42&&frei(.55)>.6))){s.y=y0+vyA*dt;const from='roll';const vy=vyA;hebAb(from,0);s.vy=vy}
    else s.y=g}}
  {const r=dt>0&&!s.air?klem((s.y-y0)/dt,-18,10):0,sl=(grundY(s.d+4)-grundY(s.d-4))/8*s.v2;s.gv=s.gv===undefined||s.t-(s.gvT||-9)>.1?r:s.gv+(r-s.gv)*Math.min(1,dt*7);s.gvT=s.t;s.gv=Math.min(s.gv,sl+(WE==='form'?6.4:4.6))}
  // Ansage: ein Kicker ist gleich da, das Klatschen zählt schon
  let nah=null;for(const o of KICKS)if(o.d>s.d&&o.d-s.d<7&&Math.abs(o.x-s.x)<o.hw)nah=o;if(!s.air){s.nah=nah;if(s.pop&&!nah&&!kickAn(s.x,s.d)&&!(s.popT>0)&&!imPipe)s.pop=false}}
 if(s.air||s.grind)s.gv=-6;
 stoesse(dv);if(mode!=='play')return;tunnelTick(dt);if(S!==s)return;
 if(s.filmT>0&&(s.filmT-=dt)<=0)s.film=FILMRING.slice();
 gegner(dt);tore(dv);lawine(dt);if(mode!=='play')return;
 if(s.d>=s.ende&&WE==='aare'&&!s.E.session&&!s.aus){s.aus={d0:s.d};toast('Seil los: ausfahren!');sfx('boost')}if(s.aus){const m=s.d-s.aus.d0;if(!s.air&&!s.grind&&(m>=100||s.v2<8.2||s.d>BERG.len-8)){const b=Math.round(Math.min(100,m));punkte(b*4,'Ausfahren '+b+' m');return fertig()}}else if(s.d>=s.ende&&!s.air&&!s.grind)return fertig();
 s.tuck=.15+(s.spd-1)*2.2+Math.abs(s.lean)*.34;
}
function stoesse(d0){const s=S,hoch=s.y-bergY(s.x,s.d);
 inDerNaehe(s.d,o=>{if(mode!=='play'||s.weg.has(o.i))return;const X=o.t==='rail'?railX(o,s.d):o.x,dx=Math.abs(X-s.x),dd=o.d-s.d,durch=o.d>d0&&o.d<=s.d;if(spezial(o,s,dx,dd,durch,hoch))return;
  if(o.t==='baum'){if(durch&&dx<.62&&hoch<4*o.s)crash(SK?'Baum erwischt':'Tanne erwischt')}
  else if(o.t==='haus'){if(o.z<4&&Math.abs(dd)<o.b/2&&dx<o.b*.5&&hoch<o.h)crash('Haus erwischt')}
  else if(o.nk){if(Math.abs(dd)<2.3&&dx<1.25&&hoch<1.5)crash('Auto erwischt')}
  else if(o.t==='fels'){if(durch&&dx<1.05*o.s&&hoch<.75*o.s)crash('Felsen erwischt')}
  else if(o.t==='huette'){if(Math.abs(dd)<4*o.s&&dx<4.4*o.s&&hoch<5)crash('Hütte erwischt')}
  else if(o.t==='platt'){const u=s.d-o.d;if(u>=-rampeL(o)&&u<o.len&&dx<o.hw+.4&&s.y<plattY(o,s.d)-.95){if(!o.rampe&&d0<o.d&&dx<o.hw)crash(o.art==='scheune'?'Scheune erwischt':'Container erwischt');else{s.x=o.x+(s.x<o.x?-1:1)*(o.hw+.45);s.vx*=.3}}}
  else if(o.t==='pfeiler'){if(Math.abs(dd)<8.6&&dx<o.r&&hoch<9){s.x=o.x+(s.x<o.x?-1:1)*(o.r+.05);s.vx*=.3}}
  else if(o.t==='stamm'){if(durch&&dx<o.hw){if(hoch<.45)crash('Baumstamm erwischt');else punkte(15,'Stamm',1)}}
  else if(o.t==='taler'||o.t==='nuss'||o.t==='snack'){const gross=o.t==='nuss'?2.6:o.kr?2.5:1.9;if(Math.abs(dd)<1.6&&dx<gross&&Math.abs(bergY(o.x,o.d)+o.h+.9-(s.y+.9))<gross){s.weg.add(o.i);s.taler++;
    if(o.t==='nuss'){s.score+=100;sfx('win');toast('Goldene Nuss!',1);challenge({gipfel:'gn',wald:'wn',park:'pn',dorf:'dn'}[o.z])}
    else if(o.t==='snack'){if(o.k==='pizza'){s.turbo=3.5;toast('Pizza-Turbo!');sfx('boost')}else{s.score+=s.flash>0?20:10;if(!(s.flash>0)){s.mun=(s.mun||0)+1;if(s.mun>=5){s.mun=0;s.flash=9;toast('Fress-Flash! Alles zählt doppelt',1)}}}}
    else if(o.mz){s.mz=(s.mz||0)+1;xpPlus(10);sfx('coin')}
    else{s.score+=10;s.kr=(s.kr||0)+1;sfx('coin');s.flow=Math.min(1,s.flow+.02)}}}
  else if(o.t==='rail'&&!s.pipe){const u=s.d-o.d,F=CFG.fang||1; // F = wie stark das Rail fängt (Einstellung)
   if(s.air&&u>-8&&u<o.len-2&&dx<1.6*F)s.x+=(X-s.x)*Math.min(1,dtR3*F*(u>-2?2.2:1));
   else if(F>1&&!s.air&&!s.grind&&u>-11&&u<0&&dx<1.8*F)s.x+=(X-s.x)*Math.min(1,dtR3*3*(F-1));
   if(!s.grind&&!s.air&&!s.ramp&&u>=-2.2&&u<0&&dx<1.15*F){s.spin0=yaw;s.spinA=0;s.spinMax=0;s.grind={o:o,d0:o.d,slide:0};s.vx=0;sfx('land')}
   else if(!s.grind&&!s.air&&u>=0&&u<o.len&&dx<1){s.x=X+(s.x<X?-1:1)*1;s.vx*=.3}
   else if(s.air&&!s.grind&&s.airT>.12&&u>-.6&&u<o.len-2&&dx<1.7*F&&s.vy<1.5&&hoch<rhAt(o,u)+.8*F&&hoch>rhAt(o,u)-.75*Math.min(F,1.6)){const dreh=s.spinA,dn=drehName();s.grind={o:o,d0:Math.max(o.d,s.d),slide:0,luft:1};if(dn||s.flips){if(s.flips&&s.flipP<s.flips-.14){s.grind=null;return}punkte(80,(dn||'Flip')+' auf');s.trickN=(dn||'Flip')+' aufs Rail';s.trickS=0;s.trickT=1.6}s.air=false;s.trickGrab=null;s.auto=null;s.flips=0;s.flipP=0;s.brk=1;s.vx=0;s.vy=0;sfx('land')}}
 })}
const dtR3=1/60;
function tore(d0){const s=S;for(const q of s.gates)if(q.d>d0&&q.d<=s.d){q.ok=Math.abs(q.x-s.x)<q.hw+1;if(q.ok){s.gi++;sfx('star')}else{s.miss++;s.spd*=.75;toast('Tor verpasst: das kostet Tempo')}}}
function gegner(dt){const s=S;if(typeof funTick==='function')funTick(s,dt);for(const o of s.opp){if(s.count>0)continue;if(o.geist){geistTick(o,s);continue}const vz=V0*(CFG.diff||1)*1.08*o.f*klem(1+(s.d-o.d)/900,.95,1.06);o.v+=(vz-o.v)*Math.min(1,dt*1.1);const q=s.gates.find(q=>q.d>o.d+3),tx=q?q.x+Math.sin(o.ph)*2.5:pisteX(o.d+20)+Math.sin(o.ph+o.d*.03)*6,w=q?klem((tx-o.x)/Math.max(.5,(q.d-o.d)/o.v),-15,15):klem((tx-o.x)*.8,-12,12);o.vx+=(w-o.vx)*Math.min(1,dt*3.5);o.x+=o.vx*dt;o.d+=o.v*dt;if(o.d>=s.ende&&!o.fin)o.fin=s.t}}
const platz=()=>1+S.opp.filter(o=>o.d>S.d).length;
function lawine(dt){const s=S;if(s.law===undefined)return;const v=V0*(CFG.diff||1);s.law+=Math.max(v*.86,Math.min(v*1.2,(s.d-s.law-34)*.3+v*.86))*glatt(s.t/5)*dt;s.lawD=s.d-s.law;if(s.lawD<4&&mode!=='end'){s.begraben=true;s.fall=s.fall||{t:0,kind:'tumble',dir:1};fertig()}}
let endT=0;const FILMRING=[]; // die letzten Sekunden für die Wiederholung, 30 Bilder pro Sekunde
const spotNr=id=>SPOTS.findIndex(q=>q.id===id);
// Nach dem Ziel geht es ohne Hände weiter: Aufgabe geschafft = nächster Spot, sonst derselbe nochmals
function weiter(){const s=S;if(s.E.session&&s.med>0)start(s.ev,(s.at+1)%SPOTS.length);else start(s.ev,s.at)}
// Nur der letzte Flug oder Grind: kurz vor dem Absprung bis kurz nach der Landung
function schnitt(F){if(!F)return null;const los=q=>q.s.air||q.s.grind;let e=F.length-1;while(e>0&&!los(F[e]))e--;let a=e,l=0;while(a>0&&(los(F[a-1])||l++<3))a--;return F.slice(Math.max(0,a-9),Math.min(F.length,e+20))}
function fertig(){const s=S,E=s.E;if(s.filmT>0||!s.film&&s.best)s.film=FILMRING.slice();s.film=schnitt(s.film);
 const min=Math.floor(s.t/60)+':'+('0'+Math.floor(s.t%60)).slice(-2);let titel='',txt='',m=0;s.bestN=skn(s.bestN);
 if(E.session){const g=E.ok(s),st=s.stilB;m=g?(st>=88?3:st>=72?2:1):0;titel=g?['','Geschafft','Stark','Perfekt'][m]:'Noch nicht';txt=E.name+(s.bestN?' · '+s.bestN+', Stil '+st:'')+(g?'':' · '+E.t);if(m>(SAVE.spot[E.spot]||0))SAVE.spot[E.spot]=m}
 else{m=E.med?E.med.filter(q=>s.score>=q).length:0;titel=E.med?(m?['','Bronze','Silber','Gold'][m]:'Unten'):'Unten angekommen';txt=s.score+' Punkte in '+min+(s.bestN?' · bester Trick: '+s.bestN:'')+(E.med&&m<3?' · '+['Bronze','Silber','Gold'][m]+' ab '+E.med[m]:'');if(E.med&&m>(SAVE.med[E.id]||0))SAVE.med[E.id]=m;if(s.score>(SAVE.best[E.id]||0))SAVE.best[E.id]=s.score}
 if(typeof funEnde==='function'){const q=funEnde(s,m,txt,titel);m=q[0];txt=q[1];titel=q[2]}sichern();s.med=m;if(!alleFrei())txt+=' · '+sternText();mode='end';endT=performance.now();$('et').textContent=titel;$('em').textContent=txt;{const e=$('epl'),L=s.pl||[],M=new Map();for(const q of L){const a=M.get(q[0])||[0,0];a[0]++;a[1]+=q[1];M.set(q[0],a)}const Z=[...M].sort((a,b)=>b[1][1]-a[1][1]),sum=L.reduce((a,q)=>a+q[1],0);e.textContent='';if(Z.length){for(const [nm,a] of Z.slice(0,7)){const z=document.createElement('div');z.textContent=(a[0]>1?a[0]+'× ':'')+skn(nm)+'  +'+a[1];e.appendChild(z)}const z=document.createElement('div');z.style.fontWeight='700';z.style.marginTop='4px';z.textContent=(Z.length>7?'und '+(Z.length-7)+' weitere · ':'')+'Tricks zusammen '+sum+' · Total '+s.score;e.appendChild(z)}}show('end');if(m||!E.session)sfx('win')}

// ===== Variante 11, Runde 65 (Nero 31.12., 19:05: «bei den ersten feinen Einlenkungen fast ein bisschen verzögert, und dann fast zu heftig, man korrigiert sich hin und her»): Lenkgefühl neu =====
// Gemessen (steuer11.js): 2 bis 3 Grad Kippen drehten je Grad nur ein Drittel so stark wie 8 Grad, und bis zum vollen Bogen verging bis über eine Sekunde. Beides zusammen lässt einen übersteuern
// Darum: 1. Filter, der nur in Ruhe glättet und bei Bewegung durchlässt (One-Euro-Filter, Casiez u. a. 2012, eigene Umsetzung), 2. kleiner Vorhalt aus dem Tempo der Bewegung gegen die restliche Trägheit, 3. weiche statt harte Ruhezone, 4. fast gerade Kurve ab der Mitte
const LENK={x:null,d:0,t:-1,an(){return CFG.lenkg!==0},
 filt(x,dt){if(this.x===null||!(dt>0)||dt>.2){this.x=x;this.d=0;return x}const al=f=>{const r=6.2832*f*dt;return r/(r+1)},v=klem((x-(this.r===undefined?x:this.r))/dt,-400,400);this.r=x;this.d+=(v-this.d)*al(3.2);const g=(CFG.lag||12)/12*(.55+.65*(CFG.gef||.7));this.x+=(x-this.x)*al((1.9+.22*Math.abs(this.d))*g);return this.x+klem(this.d*.075,-3.2,3.2)},
 // Ausgang so, dass zusammen mit dem Exponenten 1,3 des Motors die gewünschte Kurve entsteht
 kurve(a){const b=Math.min(1.3,Math.abs(a)),z=b<.036?b*b/.072:b-.018;return Math.sign(a)*Math.pow(Math.min(1,z*(SK?.7+.32*Math.min(1,z):.78+.24*Math.min(1,z))),1/1.3)},
 lies(dt){const h=CFG.hand===1;return this.kurve(this.filt(h?(typeof HAND!=='undefined'?HAND.deg||0:0):steerDeg(),dt)/(h?24:CFG.fine))},
 neu(){this.x=null;this.r=undefined;this.d=0},
 // Wie schnell der Bogen kommt: nur beim Aufkanten, das Loslassen war schon schnell
 auf(){return this.an()&&CFG.hand!==2?1.55:1},wechsel(){return this.an()&&CFG.hand!==2?1.7:1}};
window.LENK=LENK;

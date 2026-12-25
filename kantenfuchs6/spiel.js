// Kantenfuchs 6: Fahrphysik, Tricks, Events und Challenges. Alles in Metern und Sekunden, Gelände aus berg.js.
const V0=13.4;       // Grundtempo in m/s, mal Schwierigkeit
const LAT=19.2;      // Seitwärts-Tempo bei vollem Kippen: gleicher Wert wie in Variante 4 (Entscheid Nero nach dem Test auf dem Board)
const EVENTS=[
 {id:'frei',name:'Freie Fahrt',sub:'Der ganze Berg gehört dir. Start wählen.',a:10,x:0},
 {id:'rennen',name:'Rennen',sub:'Durch die Tore gegen drei Gegner',a:868,b:1690,x:0,ziel:'Platz'},
 {id:'slope',name:'Slopestyle',sub:'Tricks sammeln im Fuchs Park',a:1712,b:2540,x:0,med:[500,1200,3000]},
 {id:'bigair',name:'Big Air',sub:'Ein Sprung, der beste Trick zählt',a:3010,b:3280,x:0,med:[150,450,900],einer:true},
 {id:'lawine',name:'Lawine',sub:'Fahr ihr davon, bis zum Wald',a:60,b:880,x:0},
 {id:'munch',name:'Munchies',sub:'Ganzer Berg voll Gummibärli und Pizza',a:10,b:3275,x:0,munch:true,med:[600,1500,4000]}];
// Challenges: drei pro Gebiet, werden auf jeder Fahrt nebenbei gezählt und bleiben gespeichert
const CHAL=[
 {id:'g1',z:'gipfel',t:'Drei Sekunden in der Luft'},{id:'g2',z:'gipfel',t:'Einen 360 landen'},{id:'gn',z:'gipfel',t:'Drei goldene Nüsse',n:3},
 {id:'w1',z:'wald',t:'Zwei Stämme grinden',n:2},{id:'w2',z:'wald',t:'Den Wald ohne Sturz'},{id:'wn',z:'wald',t:'Drei goldene Nüsse',n:3},
 {id:'p1',z:'park',t:'Kombo mit 500 Punkten'},{id:'p2',z:'park',t:'Drei Sprünge aus der Pipe',n:3},{id:'pn',z:'park',t:'Drei goldene Nüsse',n:3},
 {id:'d1',z:'dorf',t:'Zwei Geländer grinden',n:2},{id:'d2',z:'dorf',t:'Einen Flip landen'},{id:'dn',z:'dorf',t:'Drei goldene Nüsse',n:3}];
let SAVE={chal:{},med:{},best:{}};
try{SAVE=Object.assign(SAVE,JSON.parse(localStorage.getItem('kf6_save')||'{}'))}catch(e){}
function sichern(){try{localStorage.setItem('kf6_save',JSON.stringify(SAVE))}catch(e){}}
const zoneAn=d=>BERG.zonen.find(z=>d<z.b)||BERG.zonen[3];

const surf=(x,d)=>{const k=kickAn(x,d);return bergY(x,d)+(k?k.h:0)};
function start(ev,at){
 const E=EVENTS[ev],munch=!!E.munch;bergBauen(V0*(CFG.diff||1),munch);
 const a=at===undefined?E.a:at,x=a>800&&!E.x?pisteX(a):E.x;
 S={ev:ev,E:E,at:at,d0:a,ende:E.b||BERG.len-25,d:a,x:x,y:surf(x,a),vy:0,vx:0,v:V0*(CFG.diff||1),spd:.35,edge:0,lean:0,brk:1,air:false,airT:0,pk:0,claps:0,from:'',trick:null,
  score:0,taler:0,combo:null,flow:0,mo:0,mos:0,tb:0,pr:0,safe:1.2,sq:0,t:0,falls:0,toasts:[],toast:'',toastT:0,spin0:0,spinA:0,spinMax:0,gen:Math.random(),
  weg:new Set(),cnt:{},zone:null,zT:0,neu:[],best:0,bestN:'',maxAir:0,count:E.id==='frei'?0:3,gates:[],opp:[],gi:0,miss:0,L:{munch:munch}};
 if(E.id==='rennen'){let i=0;for(let d=940;d<E.b-30;d+=66){S.gates.push({d:d,x:pisteX(d)+(i%2?1:-1)*(9+3*ih(i,4)),hw:5.5,i:i});i++}
  S.opp=[['hase',-9,1.0],['dachs',7,.965],['baer',14,.93]].map((q,i)=>({k:q[0],d:a+4+i*2,x:x+q[1],vx:0,f:q[2],v:0,ph:i*2,gi:0}))}
 if(E.id==='lawine')S.law=a-S.v*4.4;
 calibrate();S.y=surf(S.x,S.d);mode='play';show('');last=performance.now();
}
function toast(s,gross){S.toast=s;S.toastT=gross?2.2:1.5;S.toastG=!!gross}
function challenge(id,n){const c=CHAL.find(c=>c.id===id);if(!c||SAVE.chal[id]===true||S.E.munch)return;
 const need=c.n||1;S.cnt[id]=(S.cnt[id]||0)+(n||1);if(S.cnt[id]>=need){SAVE.chal[id]=true;S.neu.push(c.t);sichern();toast('Challenge geschafft: '+c.t,1);sfx('win')}else toast(c.t+': '+S.cnt[id]+' von '+need)}
// Kombo: Tricks, Rails, Presses und Slashes hängen aneinander, solange höchstens 2.6 Sekunden dazwischen liegen; jeder neue Trick erhöht den Faktor
function punkte(p,n,klein){const s=S,c=s.combo||(s.combo={p:0,m:0,n:[],t:0});if(s.flash>0)p*=2;c.p+=Math.round(p);if(!klein||!c.m)c.m=Math.min(10,c.m+1);c.n.push(n);if(c.n.length>4)c.n.shift();c.t=2.6;s.flow=Math.min(1,s.flow+p/900)}
function bank(){const s=S,c=s.combo;if(!c)return;s.combo=null;const p=c.p*c.m;s.score+=p;if(c.m>1)toast('Kombo '+c.p+' × '+c.m+' = '+p,1);if(p>=500&&zoneAn(s.d).id==='park')challenge('p1');s.topCombo=Math.max(s.topCombo||0,p)}
function crash(msg){const s=S;if(s.safe>0)return;toast(msg);s.combo=null;s.flow*=.4;s.falls++;s.fz=s.fz||{};s.fz[zoneAn(s.d).id]=1;mode='fall';s.fall={t:0,msg:msg,kind:/Tanne|Hütte|Felsen/.test(msg)?'splat':'tumble',dir:s.lean<0?-1:1};s.trick=null;s.grind=null;s.auto=null;
 if(s.E.einer&&s.sprung){s.fertigT=1.6}}
function crashEnd(){const s=S;s.fall=null;s.air=false;s.vy=0;s.gv=-6;s.vx=0;s.edge=0;s.brk=1;s.spin0=yaw;s.spinA=0;s.spd=.4;s.safe=2.2;s.sq=.8;s.mo=0;s.auto=null;s.y=surf(s.x,s.d);
 inDerNaehe(s.d,o=>{if((o.t==='baum'||o.t==='fels'||o.t==='stamm'||o.t==='huette')&&o.d>s.d-4&&o.d<s.d+9&&Math.abs(o.x-s.x)<(o.r||2)+1)s.x=klem(o.x+(s.x<o.x?-1:1)*((o.r||o.hw||1)+1.6),-BERG.rand,BERG.rand)});
 s.y=surf(s.x,s.d);mode='play';show('');toast('Weiter!')}
function fallUpd(dt){const s=S,f=s.fall;f.t+=dt;s.t+=dt;s.v2=f.kind==='splat'?0:(s.v2||0)*Math.max(0,1-dt*3);s.d+=s.v2*dt;s.y+=(surf(s.x,s.d)-s.y)*Math.min(1,dt*9);s.lean*=Math.max(0,1-dt*6);gegner(dt);lawine(dt);if(mode!=='fall')return;if(f.t>1.4){if(s.fertigT)return fertig();crashEnd()}}

// ---- Absprung, Flug und Landung ----
function hebAb(from,vrel,keep){const s=S;if(!keep){s.spin0=yaw;s.spinA=0;s.spinMax=0}
 const sl=(bergY(s.x,s.d+3,1)-bergY(s.x,s.d-5,1))/8;s.air=true;s.airT=0;s.pk=0;s.claps=0;s.from=from;s.trick=null;s.auto=null;s.grab=null;s.flips=0;s.flipP=0;s.grabT=0;s.swStart=Math.cos(psi()*Math.PI/180)<0;
 s.vy=vrel+Math.max(-.45,sl)*s.v2;s.y0=s.y;if(s.E.einer&&KICK[from])s.sprung=true}
// Restzeit in der Luft: rechnet den Bogen voraus
function restZeit(){const s=S;let y=s.y,vy=s.vy,d=s.d,x=s.x;for(let t=0;t<6;t+=.08){vy-=GRAV*.08;y+=vy*.08;d+=s.v2*.08;if(!s.pipe)x+=s.vx*.03;if(y<=surf(x,d)+.02)return t}return 6}
function clap(){
 if(mode==='end'){if(performance.now()-endT>1800)start(S.ev,S.at);return}
 if(mode!=='play'||!S||S.count>0)return;const now=performance.now();if(now-lastClap<190)return;lastClap=now;const s=S;
 const kk=s.air?null:kickAn(s.x,s.d);if(kk||s.nah){if(!s.pop){s.pop=true;toast('Schwung!');sfx('boost')}return}
 if(!s.air&&!s.grind&&Math.abs(s.x-PIPE.x)<PIPE.R+1&&s.d>PIPE.a+10&&s.d<PIPE.b-10){s.pop=true;s.popT=1.2;toast('Schwung!');return}
 if(s.grind)endGrind();
 if(!s.air){hebAb('jump',3.9+s.flow*1.1);return}
 s.claps++;
 if(s.claps===1&&s.airT<.5&&s.from!=='jump'&&s.from!=='rail'&&s.from!=='roll'&&s.from!=='pipe'&&!s.pop){s.pop=true;const K=KICK[s.from];if(K)s.vy+=K.vh[1]-K.vh[0];s.claps=0;toast('Schwung!');sfx('boost');return}
 if(!s.trickGrab){grabStart();return}
 // jedes weitere Klatschen ist ein Flip, aber nur, wenn die Höhe noch reicht
 const dreh=1.05,rest=restZeit(),offen=s.flips-(s.flipP||0);if(rest<(offen+1)*dreh*.94){toast('Zu wenig Höhe für den Flip');return}
 if(!s.flips)s.flipDir=pressDeg()*(Math.cos(psi()*Math.PI/180)<0?-1:1)>7?1:-1;s.flips++;sfx('kick')}
function grabStart(){const s=S,p=pressDeg()*(Math.cos(psi()*Math.PI/180)<0?-1:1),l=s.lean;s.trickGrab=p>9?'Nosegrab':p<-9?'Tailgrab':l<-.65?'Method':l<-.25?'Melon':l>.35?'Mute':'Indy';s.grabT=0}
function drehName(){const s=S,n=Math.round(Math.abs(s.spinA)/180)*180;if(n<180)return'';return(s.swStart?'Switch ':'')+(s.spinA*CFG.dir*CFG.foot>0?'Frontside ':'Backside ')+n}
function land(kick){
 const s=S,gv=(surf(s.x,s.d)-surf(s.x-s.vx*.02,s.d-s.v2*.02))/.02,imp=Math.max(0,gv-s.vy),T=s.airT;s.air=false;s.vy=0;s.gv=Math.min(gv,0);s.gvT=s.t;s.sq=klem(imp/11,.2,1.2);s.pop=false;s.maxAir=Math.max(s.maxAir,T);
 const flug=T>.9,weich=imp<Math.min(5.5,3+T);
 if(T>=3&&zoneAn(s.d).id==='gipfel')challenge('g1');
 const ps=psi(),off=CFG.spin&&haveYaw?Math.abs(offDeg()):0,deg=Math.round(Math.abs(s.spinA)/180)*180,wasGrab=s.trickGrab&&s.grabT>.25?s.trickGrab:null,fl=s.flips,name=[];
 const reset=()=>{s.trickGrab=null;s.flips=0;s.flipP=0;s.auto=null;s.spinA=0;s.spinMax=0;s.pipe=null;s.from='';s.claps=0};
 if(fl&&s.flipP<fl-.14){reset();return crash('Flip nicht fertig gedreht')}
 if(off>72&&Math.abs(s.spinA)>55){reset();return crash('Quer gelandet')}
 let p=0;const dn=drehName();
 if(fl&&deg>=180){name.push((s.flipDir>0?'Front ':'')+(fl>1?'Double ':'')+'Cork '+deg);p+={180:60,360:170,540:320,720:520}[deg]||750;p+=fl*220}
 else if(fl){name.push((fl>1?(fl>2?'Triple ':'Double '):'')+(s.flipDir>0?'Frontflip':'Backflip'));p+=[0,180,480,900][Math.min(3,fl)]}
 else if(dn){name.push(dn);p+={180:50,360:150,540:300,720:500,900:750}[deg]||1000}
 const gr=wasGrab||(s.auto&&!fl?s.auto:null);
 if(!fl&&!dn&&s.auto&&s.spinMax>24&&off<30){name.push('Shifty');p+=45}
 if(gr){name.push(gr);p+=30+Math.min(120,Math.round(s.grabT*50/5)*5)}
 if(!name.length&&T>1.7&&s.from!=='roll'){name.push('Straight Air');p+=20}
 if(fl&&zoneAn(s.d).id==='dorf')challenge('d2');if(deg>=360&&!fl&&zoneAn(s.d).id==='gipfel')challenge('g2');
 if(s.from==='pipe')challenge('p2');
 if(p){let q='';if(off>38){p*=.5;q=', gewackelt'}else if(weich&&off<16){p*=1.25;q=', sauber'}p=Math.round(p/5)*5;const nm=name.join(' ');punkte(p,nm);toast(nm+q+' +'+p,p>=300);sfx('trick');if(p>s.best){s.best=p;s.bestN=nm}}
 if(flug&&weich)s.mo=Math.min(1,s.mo+.45);else if(imp>11){s.spd*=.72;s.flow*=.7}
 if(kick){}
 const einer=s.E.einer&&s.sprung;reset();if(einer&&!s.fertigT)s.fertigT=1.5}
function endGrind(){const s=S,gr=s.grind;if(!gr)return;s.grind=null;const m=Math.max(0,s.d-gr.d0),q=gr.slide>45,p=Math.max(10,Math.round(m*(q?7:gr.press?6:4)/5)*5),n=q?(gr.press?gr.pn.split(' ')[0]+'slide':'Boardslide'):gr.press?gr.pn:'50-50';
 punkte(p,n);toast(n+' '+Math.round(m)+' m +'+p);if(p>s.best){s.best=p;s.bestN=n}if(m>gr.o.len*.5){if(gr.o.holz)challenge('w1');else if(zoneAn(s.d).id==='dorf')challenge('d1')}
 hebAb('rail',2.2)}

// ---- ein Zeitschritt ----
function upd(dt){const s=S;if(s.flash>0){s.flash-=dt;dt*=.74}
 if(s.count>0){const a=Math.ceil(s.count);s.count-=dt;if(Math.ceil(s.count)!==a)sfx(s.count>0?'star':'boost');s.t2=(s.t2||0)+dt;s.spin0=yaw;s.v2=0;return}
 s.t+=dt;if(s.toastT>0)s.toastT-=dt;if(s.safe>0)s.safe-=dt;if(s.popT>0&&(s.popT-=dt)<=0&&!s.air)s.pop=false;
 const zn=zoneAn(s.d);if(zn!==s.zone){if(s.zone&&s.zone.id==='wald'&&s.d0<=870&&!(s.fz&&s.fz.wald))challenge('w2');s.zone=zn;s.zT=5}if(s.zT>0)s.zT-=dt;
 // Lenken: Kippen zieht direkt zur Seite, Loslassen beendet den Bogen
 let raw=klem(steerDeg()/CFG.fine,-1,1);if(Math.abs(raw)<.04)raw=0;tiltSm+=(raw-tiltSm)*Math.min(1,dt*CFG.lag);
 const tilt=klem((tiltSm+keyTilt)*CFG.inv,-1,1),edge=Math.sign(tilt)*Math.pow(Math.abs(tilt),1.3),pr=praep(s.x,s.d),imPipe=Math.abs(s.x-PIPE.x)<PIPE.R&&s.d>PIPE.a&&s.d<PIPE.b;
 s.lean+=(tilt-s.lean)*Math.min(1,dt*8);
 const lat=LAT*(1.2-.2*Math.max(pr,parkMix(s.d))),qg=(s.air||imPipe)?0:(bergY(s.x+1.5,s.d,1)-bergY(s.x-1.5,s.d,1))/3;
 if(!s.pipe)s.vx+=(edge*lat*(s.air?.4:1)-klem(qg,-.8,.8)*3.2-s.vx)*Math.min(1,dt*(s.air?1.8:9));
 s.edge+=(((s.air||s.grind)?0:tilt)-s.edge)*Math.min(1,dt*8);
 const kk=s.air?null:kickAn(s.x,s.d);s.ramp=kk?kk.o:null;
 // Brett-Drehung aus dem Sensor
 if(CFG.spin&&haveYaw){
  if(s.air||kk||s.grind){s.spinA=yaw-s.spin0;s.spinMax=Math.max(s.spinMax,Math.abs(s.spinA));if(s.grind)s.grind.slide=Math.max(s.grind.slide,Math.abs(offDeg()));
   if(s.air&&s.from!=='jump'&&s.from!=='rail'&&s.from!=='roll'&&!s.auto&&Math.abs(s.spinA)>20)s.auto=s.spinA*CFG.dir*CFG.foot>0?'Indy':'Stalefish'}
  else{const er=offDeg(),ae=Math.abs(er);s.spin0=yaw;s.spinA=0;s.spinMax=0;
   if(ae<60||!s.side)s.side=Math.sign(er)||1;if(ae>8)s.x-=s.side*Math.sin((ae-8)*.019)*CFG.dir*5.1*dt;
   const tg=1-.68*klem((ae-20)/70,0,1);s.brk+=(tg-s.brk)*Math.min(1,dt*3);
   // Slash: im Tempo quer stellen wirft eine Schneewand auf und gibt Punkte
   if(ae>48&&s.v2>10&&!(s.slT>0)){s.slT=3;s.slash=.7;punkte(pr<.5?40:25,'Slash',1);toast(pr<.5?'Powder Slash +40':'Slash +25')}
   if(compOk()){let e=(yaw-yawZero)+(head-headZero);e-=Math.round(e/360)*360;yawZero+=klem(e,-40,40)*Math.min(1,dt*.7)}
   else{if(Math.abs(tilt)<.3&&ae<6)calm+=dt;else calm=0;if(calm>2)yawZero+=er*Math.min(1,dt*.6)}}
 }else s.brk=1;
 if(s.slT>0)s.slT-=dt;if(s.slash>0)s.slash-=dt;
 if(s.air&&s.auto&&!s.trickGrab){s.grabT+=dt}else if(s.air&&s.trickGrab)s.grabT+=dt;
 if(s.air&&s.flips>s.flipP)s.flipP=Math.min(s.flips,s.flipP+dt/1.05);
 // Nose und Tail Press wie bisher: kurzer Impuls mit Rolle, gehalten ohne Rolle, auf dem Rail rastet er ein
 {const can=!s.air&&!kk,ac=!s.grind&&Math.abs(offDeg())>45,pd=can?pressDeg():0,sg=Math.sign(pd);let tg=0,held=false;if(s.impCd>0)s.impCd-=dt;
  if(s.grind){if(!s.grind.press&&Math.abs(pd)>9){s.grind.press=sg;s.grind.pn=pressName(sg);toast(s.grind.pn+' eingerastet')}tg=s.grind.press||0}
  else if(CFG.press){tg=sg*klem((Math.abs(pd)-7)/9,0,1);held=true}
  else if(s.imp>0){s.imp-=dt;tg=s.impK}else if(Math.abs(pd)>(ac?14:10)&&!(s.impCd>0)){s.imp=.55;s.impK=sg;s.impCd=1.5;punkte(ac?20:12,pressName(sg),1)}
  s.pr+=(tg-s.pr)*Math.min(1,dt*9);
  if(held&&Math.abs(s.pr)>.45){s.prT=(s.prT||0)+dt;s.prN=pressName(s.pr)}else if(s.prT>0&&Math.abs(s.pr)<.25){if(s.prT>.4)punkte(Math.min(120,10+Math.round(s.prT*25)),s.prN,1);s.prT=0}}
 // Tempo: Gefälle, Schnee, Carven, Pumpen, Flow
 {const g0=-(bergY(s.x,s.d+4,1)-bergY(s.x,s.d-4,1))/8,basis=V0*(CFG.diff||1)*klem(.72+g0*1.05,.62,1.3)*(1-.05*(1-pr)),ae=Math.abs(s.edge),fast=s.brk>.97;
  if(!s.air&&!s.grind){const tg=(fast?1.1:1)+(fast?(.08+.16*pr)*ae:0);s.spd+=(tg-s.spd)*Math.min(1,dt*(tg>s.spd?.7:1.4));s.v+=(basis-s.v)*Math.min(1,dt*.8)}
  const w=-(bergY(s.x,s.d+1.5,1)-bergY(s.x,s.d-1.5,1))/3+(grundY(s.d+1.5)-grundY(s.d-1.5))/3; // >0: steiler als der Berg = Rückseite einer Welle
  s.pf=((!s.air||s.from==='roll')&&!kk&&!s.grind&&Math.abs(offDeg())<40)?pressDeg()*(Math.cos(psi()*Math.PI/180)<0?-1:1):0;
  if(w<-.1&&!s.air){s.pmp=.5;s.pmT=s.t}else if(w>.1&&!s.air&&s.pmp&&s.pf>6){s.mo=Math.min(1,s.mo+s.pmp);s.pmp=0;punkte(15,'Gepumpt',1);toast('Gepumpt! Mehr Tempo');sfx('boost')}else if(s.t-(s.pmT||0)>2.5)s.pmp=0;
  s.mo=Math.max(0,s.mo-dt*.2);s.mos+=(s.mo-s.mos)*Math.min(1,dt*4);if(s.turbo>0)s.turbo-=dt;s.tb+=((s.turbo>0?1:0)-s.tb)*Math.min(1,dt*3);
  s.flow=Math.max(0,s.flow-dt*(s.combo?.008:.03));
  s.v2=s.v*s.brk*s.spd*(1+.28*s.mos+.35*s.tb+.12*s.flow)}
 const dz=s.v2*dt,x0=s.x,y0=s.y,dv=s.d;s.x+=s.vx*dt;s.d+=dz;
 if(Math.abs(s.x)>BERG.rand){s.x=Math.sign(s.x)*BERG.rand;if(s.vx*s.x>0)s.vx=0}
 // Schienen
 if(s.grind){const o=s.grind.o;s.x+=(o.x-s.x)*Math.min(1,dt*14);s.vx=0;const u=s.d-o.d;s.y=bergY(o.x,s.d)+o.rh*klem((u+2.2)/2.2,0,1);if(u>=o.len)endGrind()}
 else if(s.pipe){ // Flug über dem Rand der Halfpipe: hinauf, kurz hinaus und wieder hinein
  const p=s.pipe;s.airT+=dt;s.vy-=GRAV*dt;s.y+=s.vy*dt;const f=klem(s.airT/p.T,0,1);s.x=PIPE.x+p.s*(PIPE.R+.4*Math.sin(Math.min(1,f*1.6)*Math.PI)-2.2*f*f);s.vx=-p.s*2;if(s.vy<0&&s.y<=surf(s.x,s.d)){s.y=surf(s.x,s.d);const sg=p.s;land();if(mode==='play')s.vx=-sg*9}}
 else if(s.air){s.airT+=dt;s.vy-=GRAV*dt;if(s.from==='roll'&&s.pf>6)s.vy-=14*dt;s.y+=s.vy*dt;const g=surf(s.x,s.d);s.pk=Math.max(s.pk,s.y-g);
  if(s.y<=g&&(s.vy<0||s.y<g-.5)){s.y=g;const k2=kickAn(s.x,s.d);land(k2);if(mode!=='play')return}}
 else{ // am Boden: Kicker-Kante, Pipe-Rand, natürliches Abheben
  const u=s.x-PIPE.x;
  if(kk&&s.d>=kk.o.d+KICK[kk.o.kind].dep){const o=kk.o,K=KICK[o.kind];s.y=bergY(s.x,o.d+K.dep)+K.top;const pop=s.pop;hebAb(o.kind,K.vh[pop?1:0]*(1+.1*s.flow),true);s.pop=pop;s.nah=null;sfx('kick')}
  else if(kk){s.x=klem(s.x,kk.o.x-kk.o.hw*.95,kk.o.x+kk.o.hw*.95);s.y=surf(s.x,s.d)}
  else{const k2=kickAn(s.x,s.d);
   if(k2&&k2.h>1.1){s.x=x0+(x0<k2.o.x?-.2:.2);s.vx*=-.2} // Seitenwand
   else if(k2){s.spin0=yaw;s.spinA=0;s.spinMax=0;s.nah=null;if(k2.o.kind!=='s'&&!s.pop)toast('Klatschen!')}
   const inP=s.d>PIPE.a+18&&s.d<PIPE.b-22;
   if(inP&&Math.abs(u)>=PIPE.R-.35&&Math.abs(x0-PIPE.x)<PIPE.R-.3&&u*s.vx>0&&Math.abs(s.vx)>5){const sg=Math.sign(u),vh=klem(Math.abs(s.vx)*.3,2.5,5.6)+(s.pop?2.6:0)+s.flow;s.x=PIPE.x+sg*(PIPE.R-.2);s.y=surf(s.x,s.d);hebAb('pipe',vh);s.pipe={s:sg,T:2*vh/GRAV+.35};s.pop=false;sfx('kick')}
   else{const g=surf(s.x,s.d);
    // fällt der Schnee deutlich schneller weg als die Schwerkraft zieht, hebt er ab
    const vyA=s.gv===undefined?0:s.gv,frei=t=>s.y+vyA*t-GRAV/2*t*t-surf(s.x+s.vx*t*.7,s.d+s.v2*t);
    if(!imPipe&&!(s.pf>6)&&s.v2>6&&g<y0+vyA*dt-GRAV*dt*dt&&frei(.3)>.42&&frei(.55)>.6){s.y=y0+vyA*dt;const from='roll';const vy=vyA;hebAb(from,0);s.vy=vy}
    else s.y=g}}
  {const r=dt>0&&!s.air?klem((s.y-y0)/dt,-18,10):0,sl=(grundY(s.d+4)-grundY(s.d-4))/8*s.v2;s.gv=s.gv===undefined||s.t-(s.gvT||-9)>.1?r:s.gv+(r-s.gv)*Math.min(1,dt*7);s.gvT=s.t;s.gv=Math.min(s.gv,sl+4.6)}
  // Ansage: ein Kicker ist gleich da, das Klatschen zählt schon
  let nah=null;for(const o of KICKS)if(o.d>s.d&&o.d-s.d<7&&Math.abs(o.x-s.x)<o.hw)nah=o;if(!s.air){s.nah=nah;if(s.pop&&!nah&&!kickAn(s.x,s.d)&&!(s.popT>0)&&!imPipe)s.pop=false}}
 if(s.air||s.grind)s.gv=-6;
 stoesse(dv);if(mode!=='play')return;
 if(s.combo&&!s.air&&!s.grind&&(s.combo.t-=dt)<=0)bank();
 gegner(dt);tore(dv);lawine(dt);if(mode!=='play')return;
 if(s.fertigT&&(s.fertigT-=dt)<=0)return fertig();
 if(s.d>=s.ende&&!s.air)return fertig();
 s.tuck=.15+(s.spd-1)*2.2+Math.abs(s.lean)*.34;
}
function stoesse(d0){const s=S,hoch=s.y-bergY(s.x,s.d);
 inDerNaehe(s.d,o=>{if(mode!=='play'||s.weg.has(o.i))return;const dx=Math.abs(o.x-s.x),dd=o.d-s.d,durch=o.d>d0&&o.d<=s.d;
  if(o.t==='baum'){if(durch&&dx<.62&&hoch<4*o.s)crash('Tanne erwischt')}
  else if(o.t==='fels'){if(durch&&dx<1.05*o.s&&hoch<.75*o.s)crash('Felsen erwischt')}
  else if(o.t==='huette'){if(Math.abs(dd)<4*o.s&&dx<4.4*o.s&&hoch<5)crash('Hütte erwischt')}
  else if(o.t==='stamm'){if(durch&&dx<o.hw){if(hoch<.45)crash('Baumstamm erwischt');else punkte(15,'Stamm',1)}}
  else if(o.t==='taler'||o.t==='nuss'||o.t==='snack'){const gross=o.t==='nuss'?2.6:1.9;if(Math.abs(dd)<1.6&&dx<gross&&Math.abs(bergY(o.x,o.d)+o.h+.9-(s.y+.9))<gross){s.weg.add(o.i);s.taler++;
    if(o.t==='nuss'){s.score+=100;sfx('win');toast('Goldene Nuss!',1);challenge({gipfel:'gn',wald:'wn',park:'pn',dorf:'dn'}[o.z])}
    else if(o.t==='snack'){if(o.k==='pizza'){s.turbo=3.5;toast('Pizza-Turbo!');sfx('boost')}else{s.score+=s.flash>0?20:10;if(!(s.flash>0)){s.mun=(s.mun||0)+1;if(s.mun>=5){s.mun=0;s.flash=9;toast('Fress-Flash! Alles zählt doppelt',1)}}}}
    else{s.score+=10;s.flow=Math.min(1,s.flow+.02)}}}
  else if(o.t==='rail'&&!s.pipe){const u=s.d-o.d;
   if(s.air&&u>-8&&u<o.len-2&&dx<2.6)s.x+=(o.x-s.x)*Math.min(1,dtR3*(u>-2?5:2.4));
   if(!s.grind&&!s.air&&!s.ramp&&u>=-2.2&&u<0&&dx<2.4){s.spin0=yaw;s.spinA=0;s.spinMax=0;s.grind={o:o,d0:o.d,slide:0};s.vx=0;sfx('land')}
   else if(!s.grind&&!s.air&&u>=0&&u<o.len&&dx<1){s.x=o.x+(s.x<o.x?-1:1)*1;s.vx*=.3}
   else if(s.air&&!s.grind&&s.airT>.12&&u>-.6&&u<o.len-2&&dx<1.7&&s.vy<1.5&&hoch<o.rh+.8&&hoch>o.rh-.75){const dreh=s.spinA,dn=drehName();s.grind={o:o,d0:Math.max(o.d,s.d),slide:0};if(dn||s.flips){if(s.flips&&s.flipP<s.flips-.14){s.grind=null;return}punkte(80,(dn||'Flip')+' auf');toast((dn||'Flip')+' auf das Rail +80')}s.air=false;s.trickGrab=null;s.auto=null;s.flips=0;s.flipP=0;s.brk=1;s.vx=0;s.vy=0;sfx('land')}}
 })}
const dtR3=1/60;
function tore(d0){const s=S;for(const q of s.gates)if(q.d>d0&&q.d<=s.d){q.ok=Math.abs(q.x-s.x)<q.hw+1;if(q.ok){s.gi++;sfx('star')}else{s.miss++;s.spd*=.75;toast('Tor verpasst: das kostet Tempo')}}}
function gegner(dt){const s=S;for(const o of s.opp){if(s.count>0)continue;const vz=V0*(CFG.diff||1)*1.08*o.f*klem(1+(s.d-o.d)/900,.95,1.06);o.v+=(vz-o.v)*Math.min(1,dt*1.1);const q=s.gates.find(q=>q.d>o.d+3),tx=q?q.x+Math.sin(o.ph)*2.5:pisteX(o.d+20)+Math.sin(o.ph+o.d*.03)*6,w=q?klem((tx-o.x)/Math.max(.5,(q.d-o.d)/o.v),-15,15):klem((tx-o.x)*.8,-12,12);o.vx+=(w-o.vx)*Math.min(1,dt*3.5);o.x+=o.vx*dt;o.d+=o.v*dt;if(o.d>=s.ende&&!o.fin)o.fin=s.t}}
const platz=()=>1+S.opp.filter(o=>o.d>S.d).length;
function lawine(dt){const s=S;if(s.law===undefined)return;const v=V0*(CFG.diff||1);s.law+=Math.max(v*.86,Math.min(v*1.2,(s.d-s.law-34)*.3+v*.86))*glatt(s.t/5)*dt;s.lawD=s.d-s.law;if(s.lawD<4&&mode!=='end'){s.begraben=true;s.fall=s.fall||{t:0,kind:'tumble',dir:1};fertig()}}
let endT=0;
function fertig(){const s=S,E=s.E;s.fertigT=0;if(s.combo)bank();if(s.begraben===undefined&&s.d0<=870&&s.zone&&s.zone.id==='wald'&&s.d>1690&&!(s.fz&&s.fz.wald))challenge('w2');
 const min=Math.floor(s.t/60)+':'+('0'+Math.floor(s.t%60)).slice(-2);let titel='Unten angekommen',m=0,txt='',wert=s.score;
 if(E.id==='rennen'){const p=1+s.opp.filter(o=>o.fin!==undefined&&o.fin<s.t).length;m=p<4?4-p:0;titel=p+'. Platz';txt='Zeit '+min+', '+s.gi+' von '+s.gates.length+' Toren. ';wert=m}
 else if(E.id==='lawine'){m=s.begraben?0:s.falls?(s.falls>1?1:2):3;titel=s.begraben?'Die Lawine war schneller':'Entkommen!';txt=(s.begraben?'Geschafft: '+Math.round(s.d-s.d0)+' von '+(E.b-E.a)+' Metern. ':'Zeit '+min+', Stürze: '+s.falls+'. ');wert=Math.round(s.d-s.d0)}
 else if(E.med){if(E.einer)wert=s.best;m=E.med.filter(q=>wert>=q).length;titel=m?['','Bronze','Silber','Gold'][m]+'!':'Knapp daneben';txt=(E.einer?(s.bestN||'Kein Trick gelandet')+': '+wert+' Punkte. ':wert+' Punkte. ')+(m<3?'Für '+['Bronze','Silber','Gold'][m]+' brauchst du '+E.med[m]+'. ':'')}
 else txt=s.score+' Punkte in '+min+', bester Trick: '+(s.bestN||'keiner')+(s.best?' ('+s.best+')':'')+', längster Flug '+s.maxAir.toFixed(1)+' Sekunden. ';
 if(E.id!=='frei'&&m>(SAVE.med[E.id]||0))SAVE.med[E.id]=m;if(wert>(SAVE.best[E.id]||0)){if(SAVE.best[E.id]!==undefined&&E.id!=='rennen')txt+='Neuer Rekord! ';SAVE.best[E.id]=wert}sichern();
 if(s.neu.length)txt+='Neu geschafft: '+s.neu.join(', ')+'. ';
 s.med=m;mode='end';endT=performance.now();$('et').textContent=titel;$('em').textContent=txt+'Klatschen startet neu.';show('end');sfx(s.begraben?'crash':'win')}

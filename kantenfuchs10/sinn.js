// Bewegungssensor: echte Ollies, Flips und Shove-its vom Brett. Der Browser liefert etwa 60 Messungen pro Sekunde.
// Kommt das Brett nach dem Ruck zurück, zählt die erste Richtung. Vorher überschrieb das Zurückkommen den Ruck, darum kam manchmal der falsche oder gar kein Flip.
// Drei Bewegungen: Rollen um die lange Brettachse (Flip), Drehen in der Ebene (Shove-it), Kippen über Nose und Tail (Pop). Dazu die Schwerelosigkeit, wenn das Brett wirklich fliegt.
const SI={k:0,yr:0,ty:0,tm:0,roll:null,dreh:null,frei:0,pit:0,pt:-1e9,bod:0,letzt:-1e9,log:[]};
const SI_IOS=/iP(hone|ad|od)/.test(navigator.userAgent)||(/Mac/.test(navigator.platform||'')&&navigator.maxTouchPoints>1);
function sinnOri(dA,t){if(SI.ty){const d=(t-SI.ty)/1000;if(d>.004&&d<.2)SI.yr=dA/d}SI.ty=t}
function sinnMot(e,t){brettMot(e,t);if(STILL()){SI.roll=SI.dreh=null;SI.frei=0;SI.tm=t;return}const r=e.rotationRate;if(!r||r.alpha==null)return;const dt=Math.min(.05,SI.tm?(t-SI.tm)/1000:.016);SI.tm=t;
 // Handys benennen die Achsen verschieden: welche Zahl zur Drehung in der Ebene passt, lernt das Spiel beim Fahren
 if(Math.abs(SI.yr)>45&&t-SI.ty<70){const a=Math.abs(r.alpha),g=Math.abs(r.gamma);SI.k=Math.max(-20,Math.min(20,SI.k+(a>g*1.7?1:g>a*1.7?-1:0)))}
 const z0=SI.k>5?true:SI.k<-5?false:!SI_IOS,gier=z0?r.alpha:r.gamma,x=z0?r.beta:r.alpha,y=z0?r.gamma:r.beta,roll=CFG.axis?y:x,nick=CFG.axis?x:y;
 const a=e.accelerationIncludingGravity,G=a&&a.x!=null?Math.hypot(a.x,a.y,a.z):9.8,sch=(n,w,an,aus)=>{let b=SI[n];if(Math.abs(w)>an){const neu=()=>b=SI[n]={s:Math.sign(w),w:0,p:0,t:t,z:t,zu:0};if(!b)neu();else if(!b.zu&&Math.sign(w)!==b.s){if(b.p>150)b.zu=t;else if(Math.abs(b.w)<20)neu()}if(!b.zu)b.z=t}if(b&&!b.zu){b.w+=w*dt;b.p=Math.max(b.p,Math.abs(w));if(t-b.z>aus)b.zu=t}else if(b&&t-b.zu>260)SI[n]=null;return SI[n]};
 // Welches Vorzeichen «links» ist, hängt von Handy und Lage ab: das Spiel lernt es laufend aus dem normalen Lenken
 const lk=steerDeg()*CFG.inv*(Math.cos(psi()*Math.PI/180)<0?-1:1),dl=(lk-(SI.lk===undefined?lk:SI.lk))/dt;SI.lk=lk;SI.dl=(SI.dl||0)+(dl-(SI.dl||0))*.5;if(Math.abs(roll)>22&&Math.abs(SI.dl)>18&&Math.abs(SI.dl)<900)SI.rk=Math.max(-40,Math.min(40,(SI.rk||0)+Math.sign(roll*SI.dl)));
 const R=sch('roll',roll,80,60),D=sch('dreh',gier,95,60);
 if(Math.abs(nick)>150)SI.pt=t;
 SI.frei=G<4.4?SI.frei+dt*1000:0;SI.stoss=Math.max((SI.stoss||0)*.8,Math.abs(G-9.8));
 // Kante, die beim Ruck nach unten geht: Fersenseite = Kickflip, Zehenseite = Heelflip. Links ist die Fersenseite bei regular, rechts bei goofy
 const kickSeite=s=>(Math.abs(SI.rk||0)>4?s*Math.sign(SI.rk):-s)*CFG.foot<0;
 if(!CFG.echt||mode!=='play'||!S||S.count>0||S.grind)return;const s=S,neu=t-SI.letzt>450;
 // Brett wirklich in der Luft, oder ein Schlag aufs Tail: Ollie
 if(!s.air&&!kickAn(s.x,s.d)&&neu&&(SI.frei>65*(CFG.oemp||1.25)||CFG.echt>1&&t-SI.pt<110&&SI.stoss>13*(CFG.oemp||1.25))){const h=SI.frei>65*(CFG.oemp||1.25);SI.letzt=t;SI.log.push(h?'frei':'pop');hebAb('jump',4.6*FR().pop);s.sprung=h?'Echter Ollie':SB()?'Ollie':'Tail-Pop';s.echt=h;lastJolt=t;sfx('pop')}
 // Ganze Umdrehung um die lange Achse: ein echter Flip
 if(R&&!R.voll&&Math.abs(R.w)>235){R.voll=R.done=1;SI.log.push('flip');if(!s.air){hebAb('jump',4.6*FR().pop);s.sprung='Echter Ollie';s.echt=true}toast(kickSeite(R.s)?'Echter Kickflip!':'Echter Heelflip!',true);if(!s.bf)brettFlip(kickSeite(R.s)?'Kickflip':'Heelflip',.42);s.bf.echt=1;return}
 if(!SB()||!s.air||s.airT<.1||s.trickGrab)return;
 // Flick: kurzer, schneller Ruck in der Luft. Rollen gibt Kick- oder Heelflip, Drehen einen Shove-it, beides zusammen Varial oder Hardflip
 const rf=R&&!R.done&&R.p>150&&Math.abs(R.w)>9?R:null,df=D&&!D.done&&D.p>185&&Math.abs(D.w)>14?D:null;
 const fertigR=rf&&(rf.zu||t-rf.t>150),fertigD=df&&df.zu&&Math.abs(df.w)<115;if(!fertigR&&!fertigD)return;if(rf&&D&&!D.zu&&D.p>185&&t-D.t<200)return;if(fertigD&&R&&!R.zu&&R.p>150)return;
 const dr=df&&Math.abs(df.w)<115?df:null;if(rf)rf.done=1;if(dr)dr.done=1;if(s.bf||restZeit()<.42)return;
 const n=rf&&dr?(dr.p>400?'360 Flip':rf.s===dr.s?'Varial Flip':'Hardflip'):rf?(kickSeite(rf.s)?'Kickflip':'Heelflip'):dr.p>420?'360 Shove-it':'Pop Shove-it',p=Math.max(rf?rf.p:0,dr?dr.p:0);SI.log.push(n);brettFlip(n,Math.max(.36,Math.min(.6,.5*260/p)));lastJolt=t}

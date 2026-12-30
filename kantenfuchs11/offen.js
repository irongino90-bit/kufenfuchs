// Kantenfuchs 10: offene Welten (Wunsch Nero 26.12.2026: frei fahren, umdrehen, bei allen Sportarten).
// Der Fahr-Motor bleibt der alte. Er rechnet in seinem Rahmen (x quer, d voraus); dieser Rahmen dreht sich hier mit der Fahrtrichtung durch die Welt (OFFEN in berg.js).
// Kicker, Rails und Flächen der Welt bekommen pro Bild Stellvertreter im Rahmen des Motors, sobald sie ungefähr in Fahrtrichtung liegen; kurz davor richtet sich die Fahrt genau auf sie aus.
const OW={};
const OTOL=.52; // bis rund 30 Grad schräg nimmt er ein Hindernis an
{const s0=start;start=function(ev,at){OFFEN.ident();OFFEN.ev=ev;return s0(ev,at)}}
{const f0=funStart;funStart=function(s){f0(s);if(OFFEN.an)offenStart(s)}}
OFFEN.rot=function(dth,s){const P=this.v2r(s.x,s.d),th=this.th+dth,c=Math.cos(th),sn=Math.sin(th);this.setz(th,P[0]-(s.x*c+s.d*sn),P[1]-(-s.x*sn+s.d*c));
 // Spur im Schnee und auf dem Wasser mitdrehen, damit sie in der Welt liegen bleibt
 if(typeof R3!=='undefined'&&R3.spur){const T=R3.spur(),cc=Math.cos(dth),ss=Math.sin(dth);if(T)for(const q of T){const a=q.x-s.x,b=q.d-s.d;q.x=s.x+a*cc-b*ss;q.d=s.d+a*ss+b*cc;const c0=q.cs===undefined?1:q.cs,s0=q.sn||0;q.cs=c0*cc+s0*ss;q.sn=s0*cc-c0*ss}}};
OFFEN.sichtBau=function(x,d){const t=typeof performance!=='undefined'?performance.now():0;if(this.sicht.length&&this.sT!==undefined&&t-this.sT<400&&Math.hypot(x-this.sX,d-this.sD)<25)return this.sicht;this.sT=t;this.sX=x;this.sD=d;const R=this.W.sicht||330,L=[];for(const o of OBJ)if(o.t!=='baum'&&Math.abs(o.x-x)<R+(o.len||0)&&Math.abs(o.d-d)<R+(o.len||0))L.push(o);return this.sicht=L};
function offenStart(s){const O=OFFEN,W=O.W;O.liftT=0;O.wrT=0;O.KR=KICKS;O.PR=PLATT;O.PIR=PIPES;O.FERN={x:0,a:-9e5,b:-9e5+1,R:1,flach:.5,tief:1};O.um=null;O.prox=new Map();O.sT=undefined;s.offen=1;s.ende=1e12;O.px=s.x;O.pd=s.d;O.lp=[s.x,s.d];O.wend=0;O.rb=0;O.ly=undefined;O.fe=null;O.fP=null;
 if(W.start){W.start(s);O.px=s.x;O.pd=s.d;O.lp=[s.x,s.d]}const th=(s.E.th||0)*Math.PI/180;if(th)O.rot(th,s);s.y=surf(s.x,s.d);offenVor(s,0)}
// vor jedem Rechenschritt: Stellvertreter für alles in der Nähe
function offenVor(s,dt){const O=OFFEN,P=O.v2r(s.x,s.d);O.px=P[0];O.pd=P[1];
 if(!O.um||Math.abs(s.t-O.umT)>.4||Math.hypot(P[0]-O.umX,P[1]-O.umD)>12){O.umT=s.t;O.umX=P[0];O.umD=P[1];O.um=[];for(const o of OBJ){const R=75+(o.len||0);if(Math.abs(o.x-P[0])<R&&Math.abs(o.d-P[1])<R)O.um.push(o)}}
 const K=[],PL=[],N=[],g=s.grind?s.grind.o:null,rp=s.ramp||null;
 for(const o of O.um){let p=O.prox.get(o);if(!p){p=Object.create(o);O.prox.set(o,p)}const ro=o.ro||0;let rel=ro-O.th;rel-=Math.round(rel/6.2832)*6.2832;
  if(o.t==='kick'){if(Math.abs(rel)>OTOL&&rp!==p){p.rel=undefined;continue}const v=O.r2v(o.x,o.d);p.x=v[0];p.d=v[1];p.rel=rel;K.push(p);N.push(p)}
  else if(o.t==='rail'||o.t==='platt'){let fl;if(g===p)fl=p.fl||0;else if(Math.abs(rel)<=OTOL)fl=0;else if(Math.PI-Math.abs(rel)<=OTOL&&!o.rampe&&!o.einweg)fl=1;else{p.rel=undefined;continue}
   let X=o.x,D=o.d;if(fl){X+=o.len*Math.sin(ro);D+=o.len*Math.cos(ro)}const v=O.r2v(X,D);p.x=v[0];p.d=v[1];p.fl=fl;p.rel=fl?rel-Math.sign(rel||1)*Math.PI:rel;
   if(o.kr)p.kr=fl?-o.kr:o.kr;if(o.t==='platt'){p.y0=fl?o.y1:o.y0;p.y1=fl?o.y0:o.y1;PL.push(p)}N.push(p)}
  else{const v=O.r2v(o.x,o.d);p.x=v[0];p.d=v[1];N.push(p)}}
 // Halfpipes: nur wenn man ungefähr längs hineinfährt
 {const Q=[];for(const o of O.PIR){if(o.a<0)continue;let rel=-O.th;rel-=Math.round(rel/6.2832)*6.2832;let fl;if(Math.abs(rel)<=OTOL)fl=0;else if(Math.PI-Math.abs(rel)<=OTOL)fl=1;else continue;const v=O.r2v(o.x,fl?o.b:o.a);if(Math.abs(v[1]-s.d)>600)continue;let p=O.prox.get(o);if(!p){p=Object.create(o);O.prox.set(o,p)}p.x=v[0];p.a=v[1];p.b=v[1]+(o.b-o.a);p.rel=fl?rel-Math.sign(rel||1)*Math.PI:rel;Q.push(p)}if(!Q.length)Q.push(O.FERN);PIPES=Q}
 KICKS=K;PLATT=PL;O.nah=N}
// Masten, Zuschauer, Skiständer und Pistenfahrzeuge sind auch fest (Runde 54). Rechtecke am Boden [halbe Breite, halbe Tiefe, Höhe, Meldung]; geprüft wird der ganze Weg seit dem letzten Schritt, damit niemand bei Tempo durchrutscht
const FESTM={pistenfahrzeug:[2.5,3.5,2.8,'Ins Pistenfahrzeug gefahren'],skistaender:[1.75,.35,1.4,'In die Skiständer gefahren'],lieferwagen:[1,2.6,2.2,'In den Lieferwagen gefahren'],auto:[.9,2.1,1.4,'Auto erwischt']};
function festNah(s,P){const O=OFFEN,W=O.W;if(!O.fe||O.fU!==O.um){O.fU=O.um;const L=O.fe=[];for(const o of O.um){if(o.t==='mast')L.push([o.x,o.d,0,.55,.55,9,'In den Mast gefahren']);else if(o.t==='leute'&&!((o.hy||0)>.8))L.push([o.x,o.d,-(o.ro||0),.45,((o.n||1)-1)/2*(o.ab||.75)+.35,1.7,'In die Zuschauer gefahren'])}
  for(const o of W.moebel||[]){const f=FESTM[o.m];if(f&&Math.abs(o.x-P[0])<60&&Math.abs(o.d-P[1])<60)L.push([o.x,o.d,o.ro||0,f[0],f[1],f[2],f[3]])}}
 const V=O.fP;O.fP=[P[0],P[1]];if(s.safe>0||s.lift||s.grind||mode!=='play')return false;const n=V&&Math.hypot(P[0]-V[0],P[1]-V[1])<4?4:1;
 for(const f of O.fe){if(Math.abs(P[0]-f[0])>9||Math.abs(P[1]-f[1])>9)continue;const c=Math.cos(f[2]),q=Math.sin(f[2]);for(let i=1;i<=n;i++){const u=i/n,X=(n>1?V[0]+(P[0]-V[0])*u:P[0])-f[0],Z=-((n>1?V[1]+(P[1]-V[1])*u:P[1])-f[1]);
  if(Math.abs(X*c-Z*q)<f[3]&&Math.abs(X*q+Z*c)<f[4]&&s.y<O.real(()=>bergY(f[0],f[1]))+f[5]){crash(f[6]);if(s.fall)s.fall.kind='splat';return true}}}
 return false}
// Grundrisse der grossen Häuser in Laax (Runde 78, gezeichnet in r3laax.js): [Höhe über dem Stationspunkt, Kreis [a,c,r] oder Vieleck], a quer, c talwärts
const LHAUS={csg:[[17,[-9,22,12.3]],[10,[[-.6,3.2],[-11.1,1.1],[-13.4,15],[-2.9,16.5]]],[12,[[.7,-10.1],[-10.1,-11.2],[-12.6,2.4],[-1,3.5]]],[12,[[1.2,-31.3],[-8.7,-23.3],[-10.1,-11.2],[.7,-10.1],[8.9,-15.9]]],[10,[[19.2,-38],[2.1,-27.4],[9.1,-16],[25.8,-27.5]]],[15,[[-5.4,-43.9],[-17.6,-32.3],[-9.1,-23.2],[1.6,-32.2]]],[14,[[6.3,-48.6],[-5.4,-43.9],[1.6,-32.2],[13.1,-39.9]]],[4.6,[[5.9,-15],[-.8,-9.4],[-2.4,3.2],[-4.4,13],[1.2,17],[6.6,-1.3],[13,-12.8]]]],
 nagens:[[7,[19.5,5.8,10.4]],[7,[-19.2,-1.6,10.4]],[15,[[13.2,-13.4],[-9.2,-13.4],[-9.2,1],[13.2,1]]],[6,[[29,-17.5],[13,-17.5],[13,-22],[-22.2,-24.6],[-22.8,-12],[29,-5]]],[3.4,[[33.9,-6.2],[13.2,1],[-9.2,1],[-28.9,-1.2],[-31.7,3],[-28.3,9.5],[20.9,20],[30.2,12.5]]],[9,[[41.4,-8.3],[53.8,-8.3],[53.8,27.3],[41.4,27.3]]]]};
function lhausH(art,a,c){let h=0;for(const [y,G] of LHAUS[art]){let in_;if(typeof G[0]==='number')in_=Math.hypot(a-G[0],c-G[1])<G[2];else{in_=false;for(let i=0,j=G.length-1;i<G.length;j=i++){const [x1,y1]=G[i],[x2,y2]=G[j];if((y1>c)!==(y2>c)&&a<(x2-x1)*(c-y1)/(y2-y1)+x1)in_=!in_}}if(in_)h=Math.max(h,y)}return h}
// nach jedem Rechenschritt: die Fahrtrichtung folgt dem Bogen, Hindernisse ziehen gerade, Rand und Wände drehen ihn um
function offenNach(s,dt){const O=OFFEN,W=O.W;if(mode!=='play')return;const P=O.v2r(s.x,s.d);O.px=P[0];O.pd=P[1];if(s.count>0)return;
 // Lift (Runde 63, Nero 29.12., 12:01): eingestiegen wird nur im Eingang neben der Talstation, langsam und nach einem kurzen Moment. Wer schnell durchfährt oder nur vorbeikommt, bleibt auf dem Brett
 if(W.lifte&&!s.air&&!s.grind&&!(O.liftT>s.t)){let drin=0;for(const L of W.lifte){const T=L.tor,q=T||{x:L.a[0],d:L.a[1],ro:0},a0=P[0]-q.x,c0=P[1]-q.d;if(Math.abs(a0)>40||Math.abs(c0)>40)continue;const sr=Math.sin(q.ro),cr=Math.cos(q.ro),a=a0*cr-c0*sr,c=a0*sr+c0*cr;
   if(!T?Math.hypot(a,c)<24:Math.abs(a)<TOR.b&&c>-TOR.l&&c<3){let e=T?q.ro-O.th:0;e-=Math.round(e/6.2832)*6.2832;if(!s.lwL&&(s.v>9||T&&Math.abs(e)>1.2&&s.v>3))continue;drin=1;if(T){s.lwL=1;s.v=Math.max(Math.min(s.v,2),s.v-(c>-7?15:6)*dt);s.vx*=Math.max(0,1-6*dt);if(!s.zuFuss&&Math.abs(e)<1.4)O.rot(klem(e,-1.6*dt,1.6*dt),s)}if(!T||c>-6&&s.v<4){s.lwt=(s.lwt||0)+dt;if(s.lwt-dt<=0)toast('Einsteigen: '+L.n)}
     if(s.lwt>.9||!T){s.lwt=0;const ue=liftAus(L);s.lift={L:L,ue:ue,u:Math.min(.3,Math.hypot(P[0]-L.a[0],P[1]-L.a[1])*.5/L.len),v:L.art==='schlepp'?klem(L.len/18,9,22):klem(L.len/22,16,46)};O.rot(L.ro-O.th,s);s.combo=null;toast('Lift: '+L.n,1);sfx('boost');return}}
   else if(T&&s.v<6&&Math.hypot(a,c)<26&&!(s.lhT>s.t)){s.lhT=s.t+25;toast('Eingang: durchs blaue Tor')}}
  if(!drin)s.lwt=s.lwL=0}else s.lwL=0
 // Gebäude sind fest (Nero 28.12.): Häuser nach Grundriss und Stationen. Wer hineinfährt, stürzt; darüber springen geht, wenn man hoch genug ist
 if(O.um&&!(s.safe>0)&&!W.surf)for(const o of O.um){if(o.t==='zelt'||o.t==='tipi'||o.t==='sandk'){if(Math.hypot(P[0]-o.x,P[1]-o.d)<(o.t==='sandk'?(o.b||3)*.55:(o.r||4)*.9)&&s.y<O.real(()=>bergY(o.x,o.d))+(o.t==='sandk'?.3:2.5)){crash(o.t==='sandk'?'Im Sandkasten hängen geblieben':o.t==='zelt'?'Ins Zelt gefahren':'In die Bühne gefahren');return}continue}if(o.t!=='bau'&&o.t!=='bergst'||o.hohl)continue;const dx=P[0]-o.x,dd=P[1]-o.d;if(Math.abs(dx)>70||Math.abs(dd)>70)continue;const ro=o.ro||0,c=Math.cos(ro),sn=Math.sin(ro),lx=dx*c-dd*sn,ld=dx*sn+dd*c;
  let in_,h;if(o.t==='bau'){in_=Math.abs(lx)<o.tf/2+.3&&Math.abs(ld)<o.b/2+.3;h=o.h}else if(LHAUS[o.art]){h=lhausH(o.art,lx,ld);in_=h>0}else if(o.g>=2){in_=Math.abs(lx)<13.8&&ld>-17.5&&ld<21.5;h=10}else{in_=lx>-5.3&&lx<8.3&&Math.abs(ld)<6.8;h=4.4}
  if(in_&&o.wallride){if(!(O.wrT>s.t)){O.wrT=s.t+.7;O.rot(Math.PI,s)}continue}
  if(in_&&s.y<O.real(()=>bergY(o.x,o.d))+h){crash(o.t==='bau'?'In die Hauswand':'In die Station gefahren');return}}
 if(O.um&&!W.surf&&!W.flieg){if(festNah(s,P))return}
 if(s.E.zeitO&&s.t>=s.E.zeitO&&!s.air&&!s.grind)return fertig();
 if(O.PIR&&!s.grind&&!s.pipe)for(const p of O.PIR){if(!p.vt)continue;const n=Math.sign(P[0]-p.x)||1,u=Math.abs(P[0]-p.x);if(P[1]<p.a+9||P[1]>p.b-12){if(s.piD===p)s.piD=null;continue}if(u<p.R-.6){s.piD=p;continue}if(s.piD!==p)continue;
   // Mini-Pipe (Nero 29.12., 12:00): die Wand endet senkrecht. Er steigt gerade hinauf und kommt wieder in der Pipe herunter, egal wie schräg oder langsam er ankommt
   if(u>p.R-.35){const c=Math.cos(O.th),sn=Math.sin(O.th),vo=n*(sn*s.v+c*(s.vx||0)),x=p.x+n*(p.R-.5);let e=-2*O.th;e-=Math.round(e/6.2832)*6.2832;if(vo>0){if(!s.air&&vo>2.2){s.y=O.real(()=>bergY(x,P[1]));hebAb('jump',klem(vo*.62,2,6.2));s.sprung=''}s.vx=-(s.vx||0)*.4;O.rot(e,s)}const v=O.r2v(x,P[1]);s.x=v[0];s.d=v[1];O.px=x;O.lp=[x,P[1]]}}
 if(W.ziel&&!s.air&&!s.grind&&W.ziel(P[0],P[1],s))return fertig();
 // Tal erreicht ohne Ende der Fahrt: Punkte gutschreiben, weiter mit dem Lift
 if(W.tal&&!s.talT&&W.tal(P[0],P[1])){s.talT=1;const E=s.E,m=E.med?E.med.filter(q=>s.score>=q).length:0;if(E.med&&m>(SAVE.med[E.id]||0))SAVE.med[E.id]=m;if(s.score>(SAVE.best[E.id]||0))SAVE.best[E.id]=s.score;sichern();toast('Tal erreicht · '+s.score+' Punkte'+(m?' · '+['','Bronze','Silber','Gold'][m]:'')+' · weiter mit dem Lift',1);sfx('win')}else if(W.tal&&s.talT&&!W.tal(P[0],P[1])&&s.t-(s.talZ||0)>20){s.talT=0;s.talZ=s.t}
 let dth=0;const boden=!s.air&&!s.grind&&!s.pipe,eng=s.grind?s.grind.o:(s.ramp||null);
 // Kicker führt (Nero 29.12., 15:21: «grundsätzlich Kicker sollte er eigentlich nicht müssen catchen»): ausgeschaltet, als Regler einschaltbar. Ohne Führung fährt er über den Kicker, wie er ihn anfährt, und kann seitlich darüber hinaus
 if(eng&&eng.rel!==undefined&&(eng.t!=='kick'||CFG.kfang>0))dth=klem(eng.rel*(eng.t==='kick'?Math.min(1,CFG.kfang*2):1),-5*dt,5*dt);
 else if(eng&&eng.t==='kick'){if(UEBER.an===1)s.vx*=Math.max(0,1-5*dt);else dth=Math.atan2(s.vx,Math.max(s.v2,3))*.8*dt}
 else if(typeof PIPE!=='undefined'&&PIPE&&PIPE.rel!==undefined&&s.d>PIPE.a-12&&s.d<PIPE.b&&Math.abs(s.x-PIPE.x)<PIPE.R+3)dth=klem(PIPE.rel,-3*dt,3*dt); // in der Halfpipe gilt der alte Motor: quer die Wand hoch
 else if(boden){
  // Wand oder Weltrand: zurück auf den letzten guten Ort und umdrehen
  // von der Seite oder von hinten in einen Kicker oder eine Fläche: das ist eine Wand
  let quer=false;for(const o of O.um||[]){if(o.t!=='kick'&&o.t!=='platt')continue;const p=O.prox.get(o);if(!p||p.rel!==undefined)continue;const ro=o.ro||0,a=P[0]-o.x,b=P[1]-o.d,u=a*Math.sin(ro)+b*Math.cos(ro),q=a*Math.cos(ro)-b*Math.sin(ro),L=o.t==='kick'?KICK[o.kind].dep:o.len;if(u>.3&&u<L&&Math.abs(q)<o.hw){quer=true;break}}
  // Rail oder Box quer zur Fahrt (Nero 28.12., 13:39): am Boden ist es ein Hindernis. Er prallt ab und richtet sich längs dazu aus
  let rq=null;for(const o of O.um||[]){if(o.t!=='rail')continue;const p=O.prox.get(o);if(!p||p.rel!==undefined)continue;const ro=o.ro||0,a=P[0]-o.x,b=P[1]-o.d,u=a*Math.sin(ro)+b*Math.cos(ro),q=a*Math.cos(ro)-b*Math.sin(ro);if(u>-.2&&u<o.len+.2&&Math.abs(q)<(o.box?.6:.4)){rq=o;break}}
  const raus=W.innen&&!W.innen(P[0],P[1]),stufe=quer||O.ly!==undefined&&s.y-O.ly>.75&&!(s.safe>1.5);
  if(rq&&!raus&&!stufe&&!(O.wend>0)&&!s.zuFuss){const c=Math.cos(O.th),sn=Math.sin(O.th);O.setz(O.th,O.lp[0]-(s.x*c+s.d*sn),O.lp[1]-(-s.x*sn+s.d*c));s.y=surf(s.x,s.d);s.v=Math.max(W.vmin||1.5,s.v*.6);s.vx=0;let e=(rq.ro||0)-O.th;e-=Math.round(e/Math.PI)*Math.PI;O.ws=Math.sign(e)||1;O.wend=Math.abs(e)+.05;sfx('land')}
  else if(raus||stufe){const c=Math.cos(O.th),sn=Math.sin(O.th);O.setz(O.th,O.lp[0]-(s.x*c+s.d*sn),O.lp[1]-(-s.x*sn+s.d*c));s.y=surf(s.x,s.d);s.v=Math.max(W.vmin||1.5,s.v*.55);s.vx=0;if(s.zuFuss)s.v=s.wv=0;else if(!O.wend){O.wend=Math.PI*.95;O.ws=tiltSm<0?-1:1;if(raus&&W.mitte){const m=W.mitte,w=Math.atan2(m[0]-O.lp[0],m[1]-O.lp[1]);let e=w-O.th;e-=Math.round(e/6.2832)*6.2832;O.ws=Math.sign(e)||1;O.wend=Math.abs(e)}}}
  if(O.wend>0){const q=Math.min(O.wend,4.2*dt);O.wend-=q;dth=O.ws*q;if(O.rb){yawZero+=dth*57.2958;if(!(O.wend>0))O.rb=0}} // beim Zurückrollen bleibt der Fahrer stehen, wie er steht: nur die Fahrtrichtung kehrt
  else{dth=Math.atan2(s.vx,Math.max(s.v2,3))*(W.dreh||1.5)*dt;
   // langsam bergauf: er dreht von selbst zur Falllinie (Kickturn an der Bank)
   const gd=(bergY(s.x,s.d+1.2,1)-bergY(s.x,s.d-1.2,1))/2.4;
   // Skaten (Nero 28.12., 13:37): bleibt er an einer Rampe stehen und lenkt nicht, rollt er rückwärts wieder hinunter (fakie). Mit Kippen macht er wie bisher den Kickturn
   const tl=tiltSm+keyTilt;
   if(SK&&!W.mx&&!(RAMPE.an()&&(s.ra||W.oase))&&gd>.1&&s.v<(W.vmin||1.5)+.45&&Math.abs(tl)<.3&&!s.halt&&!s.zuFuss){O.wend=Math.PI;O.ws=O.ws||1;O.rb=1;s.vx=0;sfx('land')}
   else if(gd>.07&&s.v<(W.vmin||1.5)+1.6&&!s.halt&&!s.zuFuss&&!(SK&&!W.mx&&Math.abs(tl)<.3)){const gx=(bergY(s.x+1.2,s.d,1)-bergY(s.x-1.2,s.d,1))/2.4;dth+=(gx>0?-1:1)*(Math.abs(gx)>.01||tl===0?1:Math.sign(tl)*(gx>0?-1:1))*3.4*dt}
   // kurz vor einem Kicker oder Rail: genau ausrichten
   let b=null,bd=1e9;for(const p of O.nah){if(p.rel===undefined||p.t==='kick'&&!(CFG.kfang>0))continue;const u=p.d-s.d;if(u>-.5&&u<15&&Math.abs(p.x-s.x)<(p.hw||.7)+1.5&&u<bd){bd=u;b=p}}
   if(b&&!s.zuFuss)dth+=klem(b.rel,-3.2*dt,3.2*dt)*(b.t==='kick'?CFG.kfang:1);
   // Lenken durch Drehen (Runde 60). Bisher rutschte er mit gedrehtem Brett nur seitlich weg, die Fahrt blieb gerade. Jetzt zieht das Brett die Kurve: je weiter gedreht, desto enger, bis zum Grenzwinkel. Darüber bremst er oder geht in den Butter
   else if(boden&&!CFG.hand&&CFG.spin&&haveYaw&&!s.bt&&!s.halt&&!s.zuFuss&&!WA()&&FUSS.sport()){const er=offDeg(),a=Math.abs(er),L=BUT.lim();if(a>2.5&&a<L+12){const f=Math.min(1,(a-2.5)/(L-10)),w=(SK?1.25:1.05)*Math.pow(f,1.15)*(CFG.kdreh===undefined?1:CFG.kdreh)*klem((L+12-a)/12,0,1);dth-=Math.sign(er)*CFG.dir*w*dt}}}
  {const gas=!W.mx||(!CFG.mxgas||pressDeg()>4)&&!(pressDeg()<-6)&&!(CFG.spin&&haveYaw&&Math.abs(offDeg())>48);if(W.schub&&FUSS.roll()&&s.v<W.schub&&!(O.wend>0)&&gas&&!s.halt&&!s.zuFuss&&!(SK&&!W.mx&&(bergY(s.x,s.d+1.2,1)-bergY(s.x,s.d-1.2,1))/2.4>.1))s.v+=(W.schubA||2.6)*dt;if(!gas)s.v=Math.max(3,s.v-2.2*dt)} // Motocross mit «Gas durch Lehnen»: ohne Lehnen rollt er aus
  if(W.mx&&(pressDeg()<-6||CFG.spin&&haveYaw&&Math.abs(offDeg())>48))s.v=Math.max(0,s.v-(pressDeg()<-6?9+.5*Math.min(8,-pressDeg()-6):12)*dt)} // Motocross (Testlauf 29.12.: Gas und Bremse gingen nicht, weil das Brett in Ruhe auf der Nose liegt und das als Bremse galt): nach vorn = Gas, Gewicht nach hinten oder quer stellen = bremsen bis zum Stillstand
 if(s.air&&!s.grind&&s.airT>.12&&s.vy<1.5){for(const o of O.um||[]){if(o.t!=='rail')continue;const p=O.prox.get(o);if(!p||p.rel!==undefined)continue;const ro=o.ro||0,a=P[0]-o.x,b=P[1]-o.d,u=a*Math.sin(ro)+b*Math.cos(ro),q=a*Math.cos(ro)-b*Math.sin(ro),h=s.y-surf(s.x,s.d),rh=o.rh||.6;
   if(u>.3&&u<o.len-2.3&&Math.abs(q)<1&&h<rh+.8&&h>rh-.6){let e=ro-O.th;e-=Math.round(e/Math.PI)*Math.PI;O.rot(e,s);yawZero+=e*57.2958;s.vx=0;break}}} // die Fahrt folgt dem Rail, das Brett bleibt quer: Boardslide
 if(s.bt)dth*=.05;else if(s.qb>.25)dth*=.3;
 dth*=KANTE.eng(s);
 // Brett auf der Kante (Runde 81, Nero 30.12., 00:45: «sehr realistisches Rutschen und Steuern und Carven … und Driften»). Vorher war der Drift ein Effekt auf der Kurve. Jetzt hat das Brett eine eigene Richtung: s.sa = Winkel zwischen Brett und Fahrt
 // Die Kante gibt Seitenkraft quer zum Brett: klein beim kleinen Winkel (Schnitt), Höchstwert bei rund 4 Grad, danach reisst sie ab und gleitet mit weniger Halt. Der Anteil quer zur Fahrt macht den Bogen, der Anteil gegen die Fahrt bremst. Darum: leicht kippen = Schnitt ohne Bremsen, zu viel für das Tempo = das Heck kommt, der Bogen wird weiter und er verliert Tempo, zurücknehmen = die Kante greift wieder und zieht in Brettrichtung
 if(!s.air&&!s.grind&&!s.pipe&&!(O.wend>0)&&dt>0&&!W.mx&&!W.flieg&&!W.surf&&(CFG.grip||1)<50){const pr=klem(praep(s.x,s.d)-WETTER.neuschnee(),0,1),nk=klem(1+s.v*s.v*(bergY(s.x,s.d+1.6,1)-2*bergY(s.x,s.d,1)+bergY(s.x,s.d-1.6,1))/2.56/9.81,.4,1.7); // nk: Anpressdruck. In der Mulde hält die Kante mehr, über der Kuppe wird er leicht und rutscht eher (Runde 60)
  const C=(SK?.6+.4*pr:WA()?.7:.62+.68*pr)*(CFG.grip||1)*WETTER.halt()*(CFG.phys===0?1:nk)*9.81,v=Math.max(s.v,2.5);
  if(CFG.phys===0||WA()||s.bt||s.ra){const m=C/v*dt;if(Math.abs(dth)>m)dth=Math.sign(dth)*m;s.sa=(s.sa||0)*Math.max(0,1-6*dt)}
  else{// Kantenwechsel (Runde 48): die Kante baut sich nicht schlagartig auf, Snowboard langsamer als Skateboard
   let w=dth/dt;{const q=(SK?11:3.8+2.6*pr)*dt,o=O.dr===undefined?w:O.dr;O.dr=w=o+klem(w-o,-q,q)}
   const wa=s.sa||0,ac=SK?.09:.07+.05*(1-pr),gl=SK?.74:.76+.16*(1-pr),F=x=>{const a=Math.abs(x),q=a<ac?a/ac*(2-a/ac):1-(1-gl)*klem((a-ac)/.22,0,1);return Math.sign(x)*C*q};
   // in vier Teilschritten, weil die Kante bei wenig Tempo steif ist
   let a=wa,sum=0,br=0;const h=dt/4;for(let i=0;i<4;i++){const f=F(a),wv=f*Math.cos(a)/v;sum+=wv*h;br+=Math.abs(f)*Math.sin(Math.max(0,Math.abs(a)-ac*.6))*h;const zu=Math.max(0,Math.abs(a)-ac)*(SK?2.4:1.05+.6*(1-pr));a+=klem((w-wv-Math.sign(a)*zu)*h,-.12,.12);a=klem(a,-1.2,1.2)}
   s.sa=a;dth=sum;if(s.v>3)s.v=Math.max(Math.min(s.v,O.vmin()),s.v-br*(SK?.8:.72))}
  const a=Math.abs(s.sa||0),df=klem((a-(SK?.1:.09))/.5,0,1);s.df=df;s.dw=Math.sign(s.sa||0)*Math.max(0,a-.04)*57.3;if(df>.22)s.rutsch=.12;s.dfM=Math.max((s.dfM||0)*Math.max(0,1-.6*dt),df);if(df<.05){if(s.dfM>.4&&s.v>5){s.sq=Math.max(s.sq||0,.2);s.kl=Math.max(s.kl||0,.35)}s.dfM=0}}
 else{s.sa=(s.sa||0)*Math.max(0,1-6*dt);s.df=(s.df||0)*Math.max(0,1-6*dt);s.dw=(s.dw||0)*Math.max(0,1-9*dt);O.dr=undefined}
 if(s.rutsch>0)s.rutsch-=dt;
 if(dt>0)KANTE.nach(s,dth/dt,dt);
 if(dth){const frei=boden&&!eng&&!(PIPE&&PIPE.rel!==undefined&&s.d>PIPE.a-12&&s.d<PIPE.b&&Math.abs(s.x-PIPE.x)<PIPE.R+3);O.rot(dth,s);if(frei)s.vx-=s.v2*Math.sin(dth)*.85}
 if(boden&&!(O.wend>0)){const Q=O.v2r(s.x,s.d);if(!W.innen||W.innen(Q[0],Q[1])){O.lp=Q;O.ly=s.y}}else if(!boden)O.ly=undefined}
// Radar statt Streckenkarte: Fahrtrichtung zeigt nach oben
function offenRadar(k){const s=S,O=OFFEN,W=O.W,rz=CFG.hand?112:150,w=rz*k,h=rz*k,x0=Math.max(18*k,window.RANDL||0),y0=8*k,R=W.radar||70,m=w/2/R,cx=x0+w/2,cy=y0+h*.62,G=g;window.RADAR=[x0,y0,w,performance.now()];
 G.save();G.beginPath();if(G.roundRect)G.roundRect(x0,y0,w,h,10*k);else G.rect(x0,y0,w,h);G.fillStyle='rgba(200,212,228,.5)';G.fill();G.clip();
 if(W.grenze){const q=W.grenze,E=[[q[0],q[2]],[q[1],q[2]],[q[1],q[3]],[q[0],q[3]]].map(p=>O.r2v(p[0],p[1]));G.strokeStyle='rgba(20,40,60,.55)';G.lineWidth=2*k;G.beginPath();E.forEach((p,i)=>{const X=cx+(p[0]-s.x)*m,Y=cy-(p[1]-s.d)*m;if(i)G.lineTo(X,Y);else G.moveTo(X,Y)});G.closePath();G.stroke()}
 for(const o of O.sicht){const v=O.r2v(o.x,o.d),X=cx+(v[0]-s.x)*m,Y=cy-(v[1]-s.d)*m;if(X<x0-20||X>x0+w+20||Y<y0-20||Y>y0+h+20)continue;const a=(o.ro||0)-O.th;
  if(o.t==='kick'){G.fillStyle='#d9641e';G.save();G.translate(X,Y);G.rotate(a);G.fillRect(-3*k,-7*k,6*k,7*k);G.restore()}
  else if(o.t==='rail'){G.strokeStyle='#d6336c';G.lineWidth=2.2*k;G.beginPath();G.moveTo(X,Y);G.lineTo(X+Math.sin(a)*o.len*m,Y-Math.cos(a)*o.len*m);G.stroke()}
  else if(o.t==='platt'){G.strokeStyle='#5a6672';G.lineWidth=3*k;G.beginPath();G.moveTo(X,Y);G.lineTo(X+Math.sin(a)*o.len*m,Y-Math.cos(a)*o.len*m);G.stroke()}}
 if(W.radarZ)W.radarZ(G,(X,D)=>{const v=O.r2v(X,D);return[cx+(v[0]-s.x)*m,cy-(v[1]-s.d)*m]},k);
 G.fillStyle='#ffd24a';G.strokeStyle='#1a2a3a';G.lineWidth=1.5*k;G.beginPath();G.moveTo(cx,cy-9*k);G.lineTo(cx+6*k,cy+7*k);G.lineTo(cx,cy+3*k);G.lineTo(cx-6*k,cy+7*k);G.closePath();G.fill();G.stroke();G.restore();
 // Norden
 {const a=-O.th+(W.nord||0),X=x0+w-14*k,Y=y0+14*k;G.save();G.translate(X,Y);G.rotate(a);G.fillStyle='rgba(20,40,60,.8)';G.beginPath();G.moveTo(0,-8*k);G.lineTo(4*k,4*k);G.lineTo(-4*k,4*k);G.closePath();G.fill();G.restore()}}

// ================= Stadt-Bausatz (Runde 49): Häuser, Autos und Strassenmöbel aus Blender (blender/stadt_bau.py) =================
// Ein Eintrag: m = Modell, x/d = Ort, ro = Drehung (0 = Front talwärts), f = Farbton, s = Grösse. Gezeichnet in r3zusatz.js als Serien, ein Aufruf je Modell
const FARBH=['#ffffff','#f3dfb8','#e9c79f','#dfe6da','#e8cdbd','#d8dfe6','#f1ead8'],FARBA=['#f2f2f0','#2b2f36','#9aa3ab','#b3261e','#1f4f8f','#2f6b4f','#d8a02a','#6f7780'];
function hausreihe(x0,a,b,r){const L=[],M=[['wohnblock',20,12],['ladenhaus',16,12],['altbau',13,11],['ladenhaus',16,12],['wohnblock',20,12],['altbau',13,11],['hochhaus',15,15]];for(const sd of [-1,1]){let d=a,i=sd<0?0:3;while(d<b){const m=M[i++%7];L.push({m:m[0],x:sd*(x0+m[2]/2),d:d+m[1]/2,ro:sd*Math.PI/2,f:m[0]==='ladenhaus'?['#ffffff','#e8d2b8','#cfd2d6'][Math.floor(r()*3)]:FARBH[Math.floor(r()*7)],s:1});d+=m[1]+(r()<.3?7+r()*5:.8)}}return L}
// Strasse aussen um den Platz: Gehweg mit Möbeln, parkierte Autos auf der Hausseite, Mittellinie. X = Rand des Platzes
function strasse(X,a,b,r){const L=hausreihe(X+18.5,a,b,r);for(const sd of [-1,1]){
  for(let d=a+6;d<b-6;d+=6.1)if(r()<.62){const li=r()<.16;L.push({m:li?'lieferwagen':'auto',x:sd*(X+12.4),d:d,ro:sd>0?0:Math.PI,f:li?'#ffffff':FARBA[Math.floor(r()*8)],s:1})}
  for(let d=a+4;d<b-4;d+=9)L.push({m:'strich',x:sd*(X+8.3),d:d,ro:0,f:'#ffffff',s:1});
  let i=0;for(let d=a+10;d<b-10;d+=11+r()*7,i++){const m=['bank','kuebel','velos','bank','saeule','kuebel','haltestelle'][(i+(sd>0?3:0))%7];L.push({m,x:sd*(X+(m==='haltestelle'?15.2:16.4)),d,ro:sd*Math.PI/2,f:'#ffffff',s:1})}
  for(let d=10;d<b-55;d+=22)L.push({m:'bank',x:sd*(X+2.2),d:d,ro:sd*Math.PI/2,f:'#ffffff',s:1},{m:'kuebel',x:sd*(X+2.3),d:d+1.7,ro:0,f:'#ffffff',s:1})}return L}
function verkehr(X,a,b,n){const L=[];for(const sd of [-1,1])for(let i=0;i<n;i++){const hin=i%2;L.push({x:sd*(X+(hin?9.6:7)),a,b,ph:i*(b-a)/n*1.13+sd*17,v:(7+((i*37)%5))*((hin?1:-1)*sd),m:i%5===3?'lieferwagen':'auto',f:i%5===3?'#ffffff':FARBA[(i*3+(sd>0?1:0))%8]})}return L}

// ================= Freistadt (Skate) =================
// Platz oben (d < 84, 1,8 m höher), unten der Park. Rundherum eine Bank wie eine Quarterpipe. Alle Masse in Metern, x quer, d nach Süden
{const X0=-60,X1=60,D0=0,D1=220,HO=1.8;
 const uebergang=x=>{const ax=Math.abs(x);return ax<9?7:ax>22&&ax<42?13:.9}; // Treppe in der Mitte, zwei Rampen, sonst Kante
 const Y=(x,d,ohne)=>{const e=Math.min(x-X0,X1-x,d-D0,D1-d);let y=0;
  // Platz oben mit Treppe, Rampen und Kante
  {const L=uebergang(x);y+=HO*(1-klem((d-(84-L))/L,0,1))}
  if(ohne===2)return y; // nur der Boden, für die Rampen am Rand
  y+=OW.ostadt.ramp.hoch(x,d); // Runde 80: Quarter rundherum, Bowl und Grat als echte Rundungen
  // Pyramide mit flachem Dach
  {const q=Math.max(Math.abs(x-30),Math.abs(d-112));if(q<9)y+=1.25*klem((9-q)/5.5,0,1)}
  // Buckel-Linie zum Pumpen
  if(Math.abs(x-44)<5&&d>132&&d<186)y+=.55*(.5-.5*Math.cos((d-132)/9*6.2832))*klem((5-Math.abs(x-44))/1.5,0,1);
  return y+formY(x,d)};
 OW.ostadt={Y:Y,grenze:[X0,X1,D0,D1],saum:70,kacheln:2,vmin:1.6,schub:8.4,dreh:1.7,radar:60,sicht:260,mitte:[0,110],
  innen:(x,d)=>x>X0+1.2&&x<X1-1.2&&d>D0+1.2&&d<D1-1.2,
  flug:t=>[25*Math.sin(t*.21),40+70*(1+Math.sin(t*.13))],
  bau(H){const {kick,rail,platt,O,r}=H,G=Math.PI/180;
   const K=(kind,x,d,ro,hw)=>{const o=kick(kind,x,d,hw||3.2,0,-1);o.ro=ro*G;return o},Rl=(x,d,len,ro,o)=>{const q=rail(x,d,len,Object.assign({rh:.55,dorf:1},o||{}));q.ro=ro*G;return q};
   // oben auf dem Platz
   Rl(-4.5,70,22,0,{rh:.85,col:2});Rl(4.5,70,22,0,{rh:.85,col:2});Rl(0,62,30,0,{rh:.9,col:1}); // Handläufe an der Treppe
   Rl(-30,30,16,0,{box:1,rh:.45,col:0});Rl(30,22,16,0,{box:1,rh:.45,col:3});Rl(-18,48,14,90,{box:1,rh:.4,col:1});Rl(40,52,12,-90,{rh:.5,col:2});
   Rl(-48,60,18,0,{rh:.6,col:3});Rl(14,30,12,45,{rh:.5,col:0});K('s',16,74,0,3);K('s',-16,74,0,3);K('pop',50,70,0,3); // über die Kante
   // unten: Linien in alle Richtungen
   K('m',0,104,0,3.4);K('m',0,150,180,3.4);Rl(-7,118,18,0,{rh:.6,col:1}); // Rail neben der Landung, nicht darin
   K('s',-34,112,90,3);K('s',34,150,-90,3);Rl(-22,140,20,90,{box:1,rh:.45,col:2});Rl(-46,96,22,0,{box:1,rh:.5,col:0});
   Rl(8,128,16,45,{rh:.55,col:3});Rl(18,170,16,-45,{rh:.55,col:0});Rl(-10,160,14,135,{box:1,rh:.4,col:1});
   Rl(30,190,22,-90,{rh:.7,col:2});Rl(52,96,26,0,{rh:.6,col:1});K('pop',-50,140,0,3);K('pop',-50,128,180,3);
   Rl(-52,186,20,0,{box:1,rh:.45,col:3});K('s',10,204,-90,3);K('s',-26,204,90,3);
   OW.ostadt.ramp.bau(O);
   // rundherum: Bäume, Lampen, Häuser an den Längsseiten
   OW.ostadt.moebel=strasse(62,-45,265,r);OW.ostadt.verkehr=verkehr(62,-45,265,5);for(const sd of [-1,1]){
    for(let d2=8;d2<216;d2+=26){O({t:'baum',x:sd*(65.5+r()*2),d:d2+r()*6,s:.8+r()*.4,k:Math.floor(r()*3)});O({t:'lampe',x:sd*63.5,d:d2+13})}}
   for(let x=-58;x<=58;x+=9){O({t:'baum',x:x+r()*3,d:-6-r()*8,s:.8+r()*.5,k:Math.floor(r()*3)});O({t:'baum',x:x+r()*3,d:226+r()*8,s:.8+r()*.5,k:Math.floor(r()*3)})}}};}

// ================= Nordquartier (Skate, grosse offene Karte; Wunsch Nero 28.12.2026: grösser, nach Art der besten Skate-Spiele) =================
// Eigene Anlage, 260 × 420 m, sechs Bereiche, die ineinander übergehen: Schulhof (Terrasse, Treppen, Handläufe, Tische), Plaza (drei Ebenen, Hubbas, Pflanzkübel), Strasse (Bordsteine, Bänke),
// Skatepark (Nieren-Bowl, Pool, Pyramide, Hip, Buckel), Kanal (betonierter Graben mit Böschungen und Kante oben), Rampenplatz (Miniramp, Vert, Funbox)
{const X0=-130,X1=130,D0=0,D1=420,R1=t=>klem(t,0,1);
 const Y=(x,d,ohne)=>{const e=Math.min(x-X0,X1-x,d-D0,D1-d);let y=0;
  if(x<-6&&d<120){const g=glatt((-6-x)/2),L=x>-76&&x<-54?5:x<-94?11:.8,L2=x>-40&&x<-22?3:.6;y+=g*1.6*(1-R1((d-(58-L))/L))+g*.9*(1-R1((d-(30-L2))/L2))}      // Schulhof: Terrasse, darauf ein Podest
  if(x>6&&d<120){const g=glatt((x-6)/2),L1=x>50&&x<72?4.5:x>100?9:.7,L2=x>30&&x<52?4.5:x>100?9:.7;y+=g*1.3*(1-R1((d-(48-L1))/L1))+g*1.3*(1-R1((d-(84-L2))/L2))}  // Plaza: drei Ebenen
  if(ohne===2)return y;
  y+=OW.ogross.ramp.hoch(x,d); // Runde 80: Rand, Bowl, Pool, Grat, Kanal, Miniramp, Spineramp und Vert als echte Rundungen
  {const q=Math.max(Math.abs(x+40),Math.abs(d-185));if(q<8)y+=1.2*klem((8-q)/5,0,1)}                                                    // Pyramide
  if(Math.abs(x+12)<4&&d>165&&d<225)y+=.55*(.5-.5*Math.cos((d-165)/8*6.2832))*klem((4-Math.abs(x+12))/1.2,0,1);                         // Buckel
  if(Math.abs(x)<6)y+=1.3*klem((16-Math.abs(d-340))/6,0,1)*klem((6-Math.abs(x))/.8,0,1);                                                // Funbox
  return y+formY(x,d)};
 const ZO=(x,d)=>d<112?(x<0?0:1):d<150?2:d<292?(x<12?3:4):5;
 OW.ogross={Y:Y,grenze:[X0,X1,D0,D1],saum:70,kacheln:2,vmin:1.6,schub:8.4,dreh:1.7,radar:75,sicht:300,mitte:[0,210],
  innen:(x,d)=>x>X0+1.2&&x<X1-1.2&&d>D0+1.2&&d<D1-1.2,zone:(x,d)=>WELTEN.ogross.zonen[ZO(x,d)],
  orte:[['Schulhof',-70,80],['Plaza',60,100],['Strasse',0,130],['Skatepark',-60,215],['Kanal',70,220],['Rampenplatz',0,372]],
  flug:t=>[70*Math.sin(t*.17),210+150*Math.sin(t*.11)],
  bau(H){const {kick,rail,O,r}=H,G=Math.PI/180;
   const K=(kind,x,d,ro,hw)=>{const o=kick(kind,x,d,hw||3.2,0,-1);o.ro=(ro||0)*G;return o},Rl=(x,d,len,ro,o)=>{const q=rail(x,d,len,Object.assign({rh:.55,dorf:1},o||{}));q.ro=ro*G;return q};
   // Schulhof
   Rl(-70,50,12,0,{rh:.85,col:2});Rl(-60,50,12,0,{rh:.85,col:1});Rl(-52,50,11,0,{box:1,rh:.5,col:0});Rl(-100,20,8,90,{box:1,rh:.75,col:3});Rl(-85,40,8,0,{box:1,rh:.75,col:3});Rl(-31,25,8,0,{rh:.7,col:2});
   Rl(-110,75,20,0,{box:1,rh:.45,col:0});Rl(-40,90,16,90,{box:1,rh:.4,col:1});Rl(-90,98,14,45,{rh:.5,col:2});K('s',-30,52,0,3);K('pop',-88,70,0,3);Rl(-16,66,18,0,{box:1,rh:.4,col:3});
   // Plaza
   Rl(56,40,11,0,{rh:.85,col:1});Rl(66,40,11,0,{rh:.85,col:1});Rl(74,40,10,0,{box:1,rh:.5,col:0});Rl(36,76,11,0,{rh:.85,col:2});Rl(46,76,11,0,{rh:.85,col:2});Rl(28,76,10,0,{box:1,rh:.5,col:3});
   Rl(20,20,18,0,{box:1,rh:.5,col:0});Rl(90,24,16,90,{box:1,rh:.45,col:1});Rl(84,62,18,0,{box:1,rh:.5,col:2});Rl(60,96,20,90,{box:1,rh:.45,col:3});Rl(104,96,14,0,{rh:.55,col:0});K('s',40,44,0,3);K('s',88,80,0,3);
   // Strasse
   Rl(-100,128,30,90,{box:1,rh:.25,col:1});Rl(-20,136,24,90,{box:1,rh:.3,col:0});Rl(40,124,26,90,{rh:.5,col:2});K('m',-60,118,90,3.2);K('m',100,140,-90,3.2);Rl(10,142,14,90,{rh:.45,col:3});Rl(70,144,8,90,{box:1,rh:.5,col:1});
   // Skatepark
   K('m',-50,160,0);K('m',-50,235,180);Rl(-22,180,18,0,{rh:.6,col:1});Rl(-60,228,20,90,{box:1,rh:.45,col:2});Rl(-112,232,20,0,{rh:.6,col:0});K('s',-20,240,90,3);Rl(-15,270,16,0,{box:1,rh:.5,col:3});Rl(-70,284,24,90,{rh:.7,col:2});K('pop',-112,165,0,3);Rl(-78,170,14,45,{rh:.55,col:3});
   // Kanal: unten Rails und Kicker, oben auf der Fläche Kanten
   Rl(70,170,20,0,{rh:.6,col:1});Rl(60,205,16,0,{box:1,rh:.45,col:0});K('m',70,225,0,3.4);Rl(80,250,18,0,{rh:.7,col:2});K('s',70,276,180,3);Rl(109,180,24,0,{box:1,rh:.4,col:3});Rl(31,200,22,0,{box:1,rh:.4,col:1});Rl(109,236,20,0,{rh:.55,col:0});
   // Rampenplatz: Miniramp, Spineramp und Vert stehen in ramp, dazu Funbox mit Rail, dazu Rails und Kanten
   Rl(0,333,14,0,{rh:.5,col:2});
   Rl(-30,384,24,90,{rh:.8,col:1});Rl(18,398,18,90,{box:1,rh:.5,col:0});K('s',-10,372,90,3);K('s',26,312,-90,3);Rl(-44,402,18,0,{rh:.6,col:3});Rl(-120,372,22,0,{box:1,rh:.45,col:2});K('pop',112,318,0,3);
   OW.ogross.ramp.bau(O);
   // rundherum: Häuser an den Längsseiten, Lampen, Bäume, Leute
   OW.ogross.moebel=strasse(132,-45,465,r);OW.ogross.verkehr=verkehr(132,-45,465,8);for(const sd of [-1,1]){
    for(let d2=8;d2<416;d2+=28){O({t:'baum',x:sd*(135.5+r()*2),d:d2+r()*6,s:.8+r()*.4,k:Math.floor(r()*3)});O({t:'lampe',x:sd*133.5,d:d2+14})}}
   for(let x=-126;x<=126;x+=9){O({t:'baum',x:x+r()*3,d:-6-r()*8,s:.8+r()*.5,k:Math.floor(r()*3)});O({t:'baum',x:x+r()*3,d:426+r()*8,s:.8+r()*.5,k:Math.floor(r()*3)})}
   for(const q of [[0,12,5],[-124,112,4],[131.4,150,6],[0,296,5],[131.4,300,4]])O({t:'leute',x:q[0],d:q[1],n:q[2],k:q[2],ro:0})}};}

// ================= Kabelpark (Wakeboard) =================
// Ein See als Oval, darüber das Seil im Fünfeck (Wunsch Nero: Lift im Kreis, aber als Vieleck). An jeder Seite Kicker und Slider in Seilrichtung
{const CX=0,CD=150,RX=100,RD=140,rho=(x,d)=>Math.hypot((x-CX)/RX,(d-CD)/RD);
 const ECK=[];for(let i=0;i<5;i++){const a=(i*72-126)*Math.PI/180;ECK.push([CX+68*Math.sin(a),CD+100*Math.cos(a)])}
 OW.osee={ECK:ECK,grenze:[-100,100,10,290],saum:90,kacheln:2,vmin:6,dreh:1.5,radar:95,sicht:300,mitte:[CX,CD],
  Y:(x,d)=>{const o=(rho(x,d)-1)*110;return o>0?Math.min(o,6)*.16+Math.max(0,o-6)*.05+(vnoise(x/13,d/17)-.5)*Math.min(1,o/8):formY(x,d)*(1-glatt((o+6)/6))},
  boden:(x,d)=>{const o=(rho(x,d)-1)*110,g=glatt((o-4.5)/2.5);return[g,0,0,1-g]},
  wasser:(x,d)=>rho(x,d)<1?.05:-1e9,
  ufer:d=>Math.max(.6,RX*Math.sqrt(Math.max(0,1-((d-CD)/RD)**2))),
  innen:(x,d)=>rho(x,d)<.955,
  flug:t=>[60*Math.sin(t*.17),150+90*Math.sin(t*.11)],
  radarZ(G,f,k){G.strokeStyle='rgba(30,40,50,.75)';G.lineWidth=1.3*k;G.beginPath();ECK.forEach((p,i)=>{const q=f(p[0],p[1]);if(i)G.lineTo(q[0],q[1]);else G.moveTo(q[0],q[1])});G.closePath();G.stroke()},
  bau(H){const {kick,rail,jib,O,r}=H;
   ECK.forEach((A,i)=>{const B=ECK[(i+1)%5],L=Math.hypot(B[0]-A[0],B[1]-A[1]),ro=Math.atan2(B[0]-A[0],B[1]-A[1]),fx=Math.sin(ro),fd=Math.cos(ro),qx=Math.cos(ro),qd=-Math.sin(ro);
    // Mast und Seil
    O({t:'mast',x:A[0],d:A[1],w:1});O({t:'kabel',x:A[0],d:A[1],len:L,h:11.2,ro:ro});
    // an jeder Seite: Kicker, Slider, Kicker; innen und aussen versetzt
    const an=(u,q)=>[A[0]+fx*u+qx*q,A[1]+fd*u+qd*q];
    {const p=an(L*.2,0),o=kick(['m','pop','m','xl','m'][i],p[0],p[1],5.5,0,-1);o.ro=ro}
    {const p=an(L*.42,(i%2?1:-1)*6),o=rail(p[0],p[1],26,{box:i%2===0?1:0,rh:.7,col:i%4,rb:i%2?1.4:0});o.ro=ro}
    {const p=an(L*.5,(i%2?-1:1)*8),o=kick(i%2?'m':'pop',p[0],p[1],5,0,-1);o.ro=ro}
    {const p=an(L*.72,0),o=rail(p[0],p[1],22,{rh:.85,col:(i+2)%4});o.ro=ro}});
   // quer über den See
   {const o=kick('xl',0,110,7,0,-1);o.ro=0}{const o=kick('xl',0,190,7,0,-1);o.ro=Math.PI}{const o=rail(14,150,30,{box:1,rh:.7,col:1});o.ro=Math.PI/2} // Kicker-Paar 80 m auseinander, Box neben der Bahn
   // Ufer: Bäume rundherum, Steg und Stände am Start
   for(let a=0;a<360;a+=4){const w=a*Math.PI/180,q=1.07+r()*.25;O({t:'baum',x:CX+RX*q*Math.sin(w)+r()*4,d:CD+RD*q*Math.cos(w)+r()*4,s:.9+r()*.8,k:Math.floor(r()*3)})}
   for(let a=0;a<360;a+=7){const w=a*Math.PI/180,q=1.4+r()*.5;O({t:'baum',x:CX+RX*q*Math.sin(w),d:CD+RD*q*Math.cos(w),s:1.1+r(),k:Math.floor(r()*3)})}}};}

// ================= Laax: der ganze Berg (Snowboard) =================
// Seit 28.12.2026 nach echten Höhen: Höhenmodell von swisstopo (laaxdem.js, Raster 50 m, über Neros Chrome geladen), Massstab 1:2 in Länge und Höhe, die Gefälle sind also echt.
// x zeigt nach Westen, d nach Süden (so bleibt die Karte seitenrichtig). Stationen an ihren echten Orten. Pisten, Lifte und Parks aus OpenStreetMap (laaxosm.js).
// ===== Variante 11, Runde 6 (Nero 30.12.: Park Curnius mit Lines, mehr Leute auf dem Berg) =====
// Belegt (laax.com, 30.12.2026): Snowpark P60 = Curnius, rund 1000 m Piste, Rails, Boxen, Slides, Industry Pipes, dazu die Pro Kicker Line mit vier grossen Kickern. Ils Plauns: mittel, Rails, Boxen, Kicker-Lines. Beginner: leicht, zwischen Crap Sogn Gion und Alp Dado
// Lage und Verlauf der Parks aus OpenStreetMap. Geschätzt: Reihenfolge und Platz jedes einzelnen Teils (der Park wird laufend umgebaut), Tischlängen. Die Hindernisse sind 1:1, der Berg 1:2
const PARK11=globalThis.PARK11={B:[
 {id:'p60',n:'PARK CURNIUS',hw:16,P:[[193,3346],[190,3400],[186,3460],[175,3512],[152,3557],[116,3602],[60,3640],[0,3672],[-70,3704],[-150,3728],[-215,3748],[-262,3782],[-290,3828]],
  // Tische: u der Absprungkante, v quer (plus = rechts beim Hinunterfahren), Kicker, Tischlänge, Landung
  J:[[52,7,'m',11,30],[118,7,'m',11,30],[184,7,'l',13,34],[350,6.5,'pro',18,45],[436,6.5,'pro',18,45],[522,6.5,'pro',18,45],[608,6.5,'pro',18,46]],
  // Jibs: u, v, Länge, Art
  R:[[20,-8,16,'rail'],[56,-8,18,'box'],[96,-8,20,'knick'],[138,-8,16,'rohr'],[176,-8,20,'dfd'],[222,-5,18,'box'],[222,5,18,'rail'],[262,0,20,'kanone'],[312,-9,18,'rohr'],[352,-9,20,'knick'],[396,-9,22,'dfd'],[442,-9,18,'box'],[482,-9,24,'rail'],[528,-9,16,'regen'],[570,-9,20,'kanone'],[614,-9,20,'dfd'],[690,-5,16,'box'],[690,5,16,'rail']]},
 {id:'plauns',n:'ILS PLAUNS',hw:12,P:[[498,3036],[468,3094],[436,3158],[408,3214],[390,3254]],J:[[38,5.5,'s',9,22],[84,5.5,'m',11,26],[135,5.5,'m',11,26],[190,5.5,'l',12,28]],R:[[20,-6,16,'box'],[60,-6,16,'rail'],[100,-6,18,'box'],[142,-6,18,'rail'],[184,-6,18,'regen']]},
 {id:'anfang',n:'ERSTE TRICKS',hw:8,P:[[284,3180],[306,3240],[329,3300],[347,3345]],J:[[60,4,'s',7,18],[112,4,'s',7,18]],R:[[18,-4,8,'flach'],[44,-4,10,'flach'],[74,-4,10,'flach'],[104,-4,12,'flach'],[134,-4,12,'flach']]}],
 init(roh){for(const b of this.B){const S=[],P=b.P,n=P.length;let l=0,q=null;for(let i=0;i<n-1;i++){const a=P[Math.max(0,i-1)],c=P[i],e=P[i+1],f=P[Math.min(n-1,i+2)],m=Math.ceil(Math.hypot(e[0]-c[0],e[1]-c[1])/4);for(let k=0;k<m+(i===n-2?1:0);k++){const t=k/m,t2=t*t,t3=t2*t,k1=[0,1].map(z=>.5*(2*c[z]+(e[z]-a[z])*t+(2*a[z]-5*c[z]+4*e[z]-f[z])*t2+(3*c[z]-a[z]-3*e[z]+f[z])*t3));if(q)l+=Math.hypot(k1[0]-q[0],k1[1]-q[1]);S.push([k1[0],k1[1],l,roh(k1[0],k1[1])]);q=k1}}
   // Höhe längs geglättet: ein geschobenes Bett ohne Buckel, das immer fällt
   const H=S.map((p,i)=>{let s=0,w=0;for(let k=-9;k<=9;k++){const z=S[Math.max(0,Math.min(S.length-1,i+k))],g=10-Math.abs(k);s+=z[3]*g;w+=g}return s/w});for(let i=0;i<S.length;i++)S[i][3]=H[i];b.S=S;b.len=l;
   b.bx=[Math.min(...S.map(p=>p[0]))-b.hw-16,Math.max(...S.map(p=>p[0]))+b.hw+16,Math.min(...S.map(p=>p[1]))-b.hw-16,Math.max(...S.map(p=>p[1]))+b.hw+16];
   // Raster 12 m: nächster Stützpunkt
   const g=b.g={nx:Math.ceil((b.bx[1]-b.bx[0])/12)+1,nd:Math.ceil((b.bx[3]-b.bx[2])/12)+1};g.i=new Int16Array(g.nx*g.nd);for(let j=0;j<g.nd;j++)for(let i=0;i<g.nx;i++){const x=b.bx[0]+i*12,d=b.bx[2]+j*12;let m=1e9,r=0;S.forEach((p,k)=>{const w=Math.hypot(p[0]-x,p[1]-d);if(w<m){m=w;r=k}});g.i[j*g.nx+i]=m<b.hw+36?r:-1}
   b.J=b.J.map(q=>({u:q[0],v:q[1],k:q[2],L:q[3],LL:q[4],dep:KICK[q[2]].dep,h0:q[2]==='s'?.5:1.1,w:q[2]==='pro'?7.5:5}));for(const j of b.J){const a=this.ort(b,j.u-j.dep),e=this.ort(b,Math.min(b.len,j.u+j.L+j.LL));j.sl=Math.max(.05,(a.h-e.h)/(j.dep+j.L+j.LL))}}},
 // Punkt auf der Mittellinie: Ort, Richtung (0 = nach d), Höhe
 ort(b,u,v){const S=b.S;u=Math.max(0,Math.min(b.len,u));let i=Math.min(S.length-2,Math.floor(u/b.len*(S.length-1)));while(i>0&&S[i][2]>u)i--;while(i<S.length-2&&S[i+1][2]<u)i++;const a=S[i],e=S[i+1],t=(u-a[2])/(e[2]-a[2]||1),ro=Math.atan2(e[0]-a[0],e[1]-a[1]);return{x:a[0]+(e[0]-a[0])*t+(v||0)*Math.cos(ro),d:a[1]+(e[1]-a[1])*t-(v||0)*Math.sin(ro),ro,h:a[3]+(e[3]-a[3])*t}},
 uv(b,x,d){if(b.cx===x&&b.cd===d)return b.cq;if(x<b.bx[0]||x>b.bx[1]||d<b.bx[2]||d>b.bx[3])return null;const g=b.g,i0=g.i[Math.round((d-b.bx[2])/12)*g.nx+Math.round((x-b.bx[0])/12)];b.cx=x;b.cd=d;b.cq=null;if(i0===undefined||i0<0)return null;const S=b.S;let m=1e18,j=i0;for(let i=Math.max(0,i0-4);i<Math.min(S.length,i0+5);i++){const p=S[i],q=(p[0]-x)*(p[0]-x)+(p[1]-d)*(p[1]-d);if(q<m){m=q;j=i}}m=1e18;let R=null;for(let i=Math.max(0,j-1);i<Math.min(S.length-1,j+1);i++){const a=S[i],e=S[i+1],ex=e[0]-a[0],ed=e[1]-a[1],ll=ex*ex+ed*ed,t0=((x-a[0])*ex+(d-a[1])*ed)/ll,t=t0<0?0:t0>1?1:t0,qx=x-a[0]-t*ex,qd=d-a[1]-t*ed,q=qx*qx+qd*qd;if(q<m){m=q;const l=Math.sqrt(ll);R=[a[2]+t*(e[2]-a[2]),((x-a[0])*ed-(d-a[1])*ex)/l,a[3]+t*(e[3]-a[3]),i===0&&t0<0?-t0*l:i===S.length-2&&t0>1?(t0-1)*l:0]}}return b.cq=R},
 tisch(b,u,v){let r=0;for(const j of b.J){const a=u-j.u;if(a<-j.dep-16||a>j.L+j.LL+1)continue;const q=1-glatt((Math.abs(v-j.v)-j.w)/4);if(q<=0)continue;const top=j.h0+j.sl*.85*j.L,w=a<-j.dep?j.h0*glatt((a+j.dep+16)/16):a<0?j.h0:a<j.L?j.h0+j.sl*.85*a:top*(1-klem((a-j.L)/j.LL,0,1));r=Math.max(r,w*q)}return r},
 grad(b,q){return(1-glatt((Math.abs(q[1])-b.hw)/15))*(1-glatt(q[3]/15))},
 // Gelände: das Bett ersetzt das Naturgelände, am Rand läuft es weich aus (hb = Meereshöhe null im Spiel)
 y(x,d,y,hb,ms){for(const b of this.B){const q=this.uv(b,x,d);if(!q)continue;const g=this.grad(b,q);if(g<=0)continue;const e=glatt(q[0]/22)*glatt((b.len-q[0])/22);y+=((q[2]-hb)/ms*1+this.tisch(b,q[0],q[1])-y)*g*(.0001+e)}return y},
 praep(x,d){let r=0;for(const b of this.B){const q=this.uv(b,x,d);if(q)r=Math.max(r,(1-glatt((Math.abs(q[1])-b.hw-2)/6))*(1-glatt(q[3]/8)))}return r},
 in(x,d,r){return this.B.some(b=>{const q=this.uv(b,x,d);return q&&Math.abs(q[1])<b.hw+(r||0)&&q[3]<(r||0)+4})},
 start(id,u,v){const b=this.B.find(b=>b.id===id),p=this.ort(b,u,v);return[p.x,p.d,p.ro]},
 bau(H,PFK){const {kick,rail,O,r}=H;for(const b of this.B){
   for(const j of b.J){const p=this.ort(b,j.u-j.dep,j.v),e=this.ort(b,j.u,j.v),o=kick(j.k,p.x,p.d,j.w-.8,0,-1);o.ro=Math.atan2(e.x-p.x,e.d-p.d);o.p11=1}
   b.R.forEach(([u,v,len,art],i)=>{const p=this.ort(b,u,v),e=this.ort(b,u+len,v),A={rail:{col:0,rh:.7},box:{box:1,rh:.55,col:2},flach:{box:1,rh:.32,col:i%2?3:1},knick:{col:1,pf:PFK.knick},dfd:{col:0,pf:PFK.dfd},kanone:{col:3,pf:PFK.kanone},rohr:{col:3,rh:.95},regen:{col:1,rb:1.6,rh:.6}}[art],o=rail(p.x,p.d,len,Object.assign({},A));o.ro=Math.atan2(e.x-p.x,e.d-p.d);o.p11=1});
   // Eingang, Fahnen am Rand, Zuschauer am Tisch
   {const p=this.ort(b,1);O({t:'park11',x:p.x,d:p.d,ro:p.ro,n:b.n,b:b.hw*2-6,w:1})}
   for(const j of b.J)for(const s of [-1,1]){const p=this.ort(b,j.u,j.v+s*(j.w+1.2));O({t:'flagge11',x:p.x,d:p.d,ro:p.ro,k:j.k==='pro'?1:0,w:1})}}
  if(CFG.bleute===2)return;const v=CFG.bleute===1?2:1,L=(x,d,n,k,ro,ab)=>O({t:'leute',x,d,n:Math.round(n*(v>1?1.6:1)),k,ab:ab||1.1,ro:ro||0});
  for(const b of this.B){const a=this.ort(b,6,-b.hw+4);L(a.x,a.d,4,b.n.length,a.ro+.5);b.J.forEach((j,i)=>{if(j.k==='s'||i%2&&v<2&&j.k!=='pro')return;const p=this.ort(b,j.u+j.L*.6,b.hw+1.5);L(p.x,p.d,j.k==='pro'?5:3,i*7+3,p.ro,1.25)})}},
 // Stationen: kleine Gruppen vor den Bahnen
 warten(H,ST,Y){if(CFG.bleute===2)return;const v=CFG.bleute===1?2:1;ST.forEach((l,i)=>{for(const [q,s] of [[l.a,-1],[l.b,1]])for(let k=0;k<v;k++){const w=l.ro+Math.PI/2,a=9+k*4,x=q[0]+Math.sin(w)*a*(i%2?1:-1)+Math.sin(l.ro)*s*(4+3*k),d=q[1]+Math.cos(w)*a*(i%2?1:-1)+Math.cos(l.ro)*s*(4+3*k);if(!this.in(x,d,3))H.O({t:'leute',x,d,n:2+(i+k)%3,k:i*5+k*3+(s>0?2:0),ab:1.15,ro:l.ro+.4*s})}})}};
{const D=LAAXDEM,MS=2,EM=2736000,NT=1195000,HB=995,LX=2750,LEN=4250;
 const g=(E,N)=>[(EM-E)/MS,(NT-N)/MS];
 const roh=(x,d)=>{const u=klem((EM-x*MS-D.e0)/D.de,0,D.nx-1.001),v=klem((NT-d*MS-D.n0)/D.dn,0,D.ny-1.001),i=Math.floor(u),j=Math.floor(v),fu=u-i,fv=v-j,o=j*D.nx+i,H=D.h;return((H[o]*(1-fu)+H[o+1]*fu)*(1-fv)+(H[o+D.nx]*(1-fu)+H[o+D.nx+1]*fu)*fv)/10};
 PARK11.init(roh);const ST={vorab:[2732857,1192817,'Vorab Gletscher',2570],masegn:[2732126,1190259,'Crap Masegn',2477],csg:[2735618,1188630,'Crap Sogn Gion',2228],nagens:[2736998,1191659,'Nagens',2127],grauberg:[2736938,1192629,'Grauberg',2228],startgels:[2738212,1191159,'Startgels',1590],foppa:[2739566,1190060,'Foppa',1420],curnius:[2736920,1187033,'Curnius',1644],laax:[2739230,1187060,'Laax Murschetg',1100],falera:[2735190,1188410,'Ils Plauns',2146],flims:[2740580,1188630,'Flims',1100],siala:[2734576,1193700,'La Siala',2810]};
 const P=k=>g(ST[k][0],ST[k][1]),zw=(a,b,t,q)=>{const A=P(a),B=P(b);return[A[0]+(B[0]-A[0])*t+(q||0),A[1]+(B[1]-A[1])*t]};
 // Pisten aus OpenStreetMap (laaxosm.js): blau, rot, schwarz sind präpariert, Freeride-Routen nicht
 const OS=LAAXOSM,PIS=OS.pisten.filter(q=>q[0]<3).map(q=>[[20,18,15][q[0]],q[1],q[0]]);
 const GR=12,NX=Math.ceil(2*LX/GR)+1,ND=Math.ceil(LEN/GR)+1;let PG=null;
 const pgBau=()=>{PG=new Float32Array(NX*ND);for(const [w,L] of PIS)for(let k=0;k<L.length-1;k++){const a=L[k],b=L[k+1],x0=Math.min(a[0],b[0])-w-10,x1=Math.max(a[0],b[0])+w+10,d0=Math.min(a[1],b[1])-w-10,d1=Math.max(a[1],b[1])+w+10,ex=b[0]-a[0],ed=b[1]-a[1],ll=ex*ex+ed*ed;
   for(let j=Math.max(0,Math.floor(d0/GR));j<=Math.min(ND-1,Math.ceil(d1/GR));j++)for(let i=Math.max(0,Math.floor((x0+LX)/GR));i<=Math.min(NX-1,Math.ceil((x1+LX)/GR));i++){const x=i*GR-LX,d=j*GR,t=klem(((x-a[0])*ex+(d-a[1])*ed)/ll,0,1),q=Math.hypot(x-a[0]-t*ex,d-a[1]-t*ed),v=1-glatt((q-w)/9);if(v>PG[j*NX+i])PG[j*NX+i]=v}}};
 // Runde 84: Rillen folgen der Piste. Je Rasterpunkt das nächste Pistenstück, daraus Abstand quer (mit Vorzeichen) und Weg längs
  let RS=null,RG=null;const rilBau=()=>{RS=[];RG=new Int32Array(NX*ND).fill(-1);const Q=new Float32Array(NX*ND).fill(1e9);PIS.forEach(([w,L],pi)=>{let cu=0;for(let k=0;k<L.length-1;k++){const a=L[k],b=L[k+1],ex=b[0]-a[0],ed=b[1]-a[1],ll=ex*ex+ed*ed||1e-6,le=Math.sqrt(ll),id=RS.length;RS.push([a[0],a[1],ex,ed,ll,le,cu,pi]);cu+=le;const m=w+30;
    for(let j=Math.max(0,Math.floor((Math.min(a[1],b[1])-m)/GR));j<=Math.min(ND-1,Math.ceil((Math.max(a[1],b[1])+m)/GR));j++)for(let i=Math.max(0,Math.floor((Math.min(a[0],b[0])-m+LX)/GR));i<=Math.min(NX-1,Math.ceil((Math.max(a[0],b[0])+m+LX)/GR));i++){const x=i*GR-LX,d=j*GR,t=klem(((x-a[0])*ex+(d-a[1])*ed)/ll,0,1),q=Math.hypot(x-a[0]-t*ex,d-a[1]-t*ed);if(q<Q[j*NX+i]){Q[j*NX+i]=q;RG[j*NX+i]=id}}}})};
  const rilL=(x,d)=>{if(!RG)rilBau();const i=Math.round((x+LX)/GR),j=Math.round(d/GR);if(i<0||j<0||i>=NX||j>=ND)return null;const id=RG[j*NX+i];if(id<0)return null;let B=null,m=1e9;for(let e=-2;e<=2;e++){const s=RS[id+e];if(!s||s[7]!==RS[id][7])continue;const px=x-s[0],pd=d-s[1],t=klem((px*s[2]+pd*s[3])/s[4],0,1),q=Math.hypot(px-t*s[2],pd-t*s[3]);if(q<m-1e-4){m=q;B=[(px*s[3]-pd*s[2]>=0?1:-1)*q,s[6]+t*s[5]]}}return B};
  const praepL=(x,d)=>Math.max(praepA(x,d),PARK11.praep(x,d)),praepA=(x,d)=>{if(RPAD&&Math.hypot(x-RPAD[0],d-RPAD[1])<25)return 1;if(!PG)pgBau();const u=(x+LX)/GR,v=d/GR;if(u<0||v<0||u>=NX-1||v>=ND-1)return 0;const i=Math.floor(u),j=Math.floor(v),fu=u-i,fv=v-j,o=j*NX+i;return (PG[o]*(1-fu)+PG[o+1]*fu)*(1-fv)+(PG[o+NX]*(1-fu)+PG[o+NX+1]*fu)*fv};
 // Bett der Pipe (Runde 62): gleichmässig geneigt vom Einstieg bis zum Auslauf, wie ein geschobenes Erdbett
 const bett=(p,d)=>{if(d<=p.a||d>=p.b)return roh(p.x,d);if(p.ha===undefined){p.ha=roh(p.x,p.a);p.hb=roh(p.x,p.b)}return p.ha+(p.hb-p.ha)*(d-p.a)/(p.b-p.a)};
 let RPAD=null; // ebener Platz des Resorts an der Talstation (Runde 89)
 const mue=(x,d)=>roh(x,d),Y=(x,d,ohne)=>{const pr=praepL(x,d),r=1-pr;let y=(roh(x,d)-HB)/MS;if(r>.01)y+=r*((vnoise(x/34+7,d/52)-.5)*3+(vnoise(x/11+3,d/17+9)-.5)*.8+(vnoise(x/4.3,d/5.1)-.5)*.16);
  // Halfpipes brauchen ein Bett ohne Quergefälle: rund um jede Pipe gilt die Höhe ihrer Mittellinie
  for(const p of WELTEN.laax.pipes)if(d>p.a-30&&d<p.b+30){const ax=Math.abs(x-p.x);if(ax<p.R+24){const g=(1-glatt((ax-p.R-9)/15))*glatt((d-p.a+30)/30)*(1-glatt((d-p.b)/30));y+=((bett(p,d)-HB)/MS-y)*g}}
  y=PARK11.y(x,d,y,HB,MS);if(RPAD){const q=Math.hypot(x-RPAD[0],d-RPAD[1]);if(q<78)y+=(RPAD[2]-y)*(1-glatt((q-43)/35))}
  y+=formY(x,d);if(!ohne){const sv=PIPES;if(OFFEN.PIR)PIPES=OFFEN.PIR;y+=pipeY(x,d);PIPES=sv}return y};
 const fallL=(x,d)=>Math.atan2(roh(x-20,d)-roh(x+20,d),roh(x,d-20)-roh(x,d+20)); // Richtung der Falllinie
 const waldD=(x,d)=>{const h=roh(x,d);if(h>2020||praepL(x,d)>.03)return 0;const sx=(roh(x+8,d)-roh(x-8,d))/16/MS,sd=(roh(x,d+8)-roh(x,d-8))/16/MS;return glatt((2020-h)/160)*(.3+.7*glatt((vnoise(x/95+11,d/120+4)-.4)*4))*(1-glatt((Math.hypot(sx,sd)-.75)*4))};
 WELTEN.laax.zonen=Object.keys(ST).map(k=>({id:'l'+k,name:ST[k][2],a:ST[k][3],sub:{vorab:'Ganz oben am Gletscher',masegn:'Der Kopf über dem Tal',csg:'Mitten im Berg',nagens:'Die Seite gegen Flims',laax:'Talstation',falera:'Übungslifte und Park',flims:'Talstation'}[k]||'',p:P(k)}));
 // Der Pipelift läuft neben den beiden Pipes (Nero 29.12., 12:00: er ging durch die Pipe). In Laax liegen Pipe und Lift schräg und nebeneinander; im Spiel liegen die Pipes gerade in der Falllinie, also dreht der Lift um seine Bergstation mit. Länge gleich
 for(const l of OS.lifte)if(/^Pipe/.test(l[0])){const [p,q]=l[1],o=p[1]<q[1]?p:q;l[1]=[[o[0],o[1]+Math.hypot(p[0]-q[0],p[1]-q[1])],o]}
 const TAL=['laax','flims'].map(P); // Falera selbst liegt ausserhalb der Karte. An seinem Platz stand bis Runde 61 ein falscher Name, dort sind die Lifte von Ils Plauns
 const PO=[['Vorab Gletscher',2620,857],['Vorab',1572,1079],['La Siala',712,650],['Cassons',-1217,717],['Mutta Rodunda',78,1276],['Segnes',-667,1359],['Nagens',-412,1677],['Fuorcla da Sagogn',2073,1885],['Startgels',-1097,1940],['Sogn Martin',281,2227],['Fuorcla',1308,2300],['Foppa',-1745,2498],['Plaun',-428,2594],['Lavadinas',2500,2803],['Crap Masegn',1585,2812],['Treis Palas',963,3157],['Crap Sogn Gion',217,3174],['Flims',-2290,3185],['Alp Dado',421,3686],['Laax Murschetg',-1613,3968],['Curnius',-460,3975],['Superpipe',152,3402]]; // aus den Endpunkten der Bahnen (OpenStreetMap)
 // Alle Pisten in Fahrtrichtung (oben zuerst), mit Freeride-Routen: für Stangen, Wegweiser und Plan
 const LPI=OS.pisten.map(q=>{const L=q[1],o=roh(L[0][0],L[0][1])>=roh(L[L.length-1][0],L[L.length-1][1]);return{w:[20,18,15,6][q[0]]||6,L:o?L:L.slice().reverse(),st:q[0]}}).filter(p=>p.L.length>1);
 OW.laax={Y:Y,praep:praepL,rille:rilL,grenze:[-LX,LX,0,LEN],saum:10,kacheln:3,vmin:1.5,schub:4,schubA:1.4,dreh:1.25,radar:230,sicht:330,mitte:P('csg'),mix:0,nord:Math.PI,ST:ST,ort:P,
  innen:(x,d)=>Math.abs(x)<LX-10&&d>10&&d<LEN-10,tal:(x,d)=>TAL.some(q=>Math.hypot(x-q[0],d-q[1])<70),
  zone:(x,d)=>{let b=null,m=1e9;for(const z of WELTEN.laax.zonen){const q=Math.hypot(x-z.p[0],d-z.p[1]);if(q<m){m=q;b=z}}return b},muem:a=>a>900?a:Math.round(mue(OFFEN.px,OFFEN.pd)),
  fernWald:(x,d)=>.85*waldD(x,d),flug:t=>{const a=P('vorab'),b=P('laax'),q=(t*.012)%1;return[a[0]+(b[0]-a[0])*q,a[1]+(b[1]-a[1])*q]},
  radarZ(G,f,k){G.lineJoin='round';for(const [w,L,st] of PIS){G.strokeStyle=['rgba(40,110,220,.8)','rgba(220,50,50,.8)','rgba(20,20,20,.8)'][st];G.lineWidth=4*k;G.beginPath();L.forEach((p,i)=>{const q=f(p[0],p[1]);if(i)G.lineTo(q[0],q[1]);else G.moveTo(q[0],q[1])});G.stroke()}G.strokeStyle='rgba(60,60,60,.6)';G.lineWidth=1.2*k;for(const l of OS.lifte){const a=f(l[1][0][0],l[1][0][1]),b=f(l[1][1][0],l[1][1][1]);G.beginPath();G.moveTo(a[0],a[1]);G.lineTo(b[0],b[1]);G.stroke()}},
  // Start (Nero 28.12.): direkt vor der Bergstation, auf der Talseite vor der Terrasse
  orte:Object.keys(ST).map(k=>[ST[k][2]].concat(P(k))),plan:1,planR:25,planOrte:PO,planH:(x,d)=>(roh(x,d)-HB)/MS,planM:(x,d)=>Math.round(mue(x,d)),pisten:LPI,startOrt(e){if(e.park)return PARK11.start(e.park,2);const q=P(e.ab),fr=fallL(q[0],q[1]);const ab=e.ab==='csg'?40:32;return[q[0]+Math.sin(fr)*ab,q[1]+Math.cos(fr)*ab]},
  start(s){const o=this.startOrt(s.E),q=P(s.E.ab);s.x=o[0];s.d=o[1];s.y=surf(s.x,s.d);s.E.th=s.E.park?o[2]*180/Math.PI:fallL(q[0],q[1])*180/Math.PI},
  bau(H){const {kick,rail,O,r}=H,fall=(x,d)=>Math.atan2(-(Y(x+6,d,1)-Y(x-6,d,1)),-(Y(x,d+6,1)-Y(x,d-6,1)));
   // Parks an ihren echten Orten (Snowpark Curnius, Ils Plauns; Superpipe und MiniPipe stehen als echte Halfpipes in welten10.js): Kicker und Rails in Falllinie
   // Park-Setup (Nero 28.12.): Linien in Falllinie nebeneinander, 15 m Abstand. Jede Linie hat ihren eigenen Takt: nach jedem Kicker kommt Platz für Flug, Landung und Anlauf, nach jedem Rail ein Auslauf. Nichts steht im Flug oder in der Landung eines anderen Teils.
   // Linien: Jibs (gerades Rail, Kink, Box, Cannon Rail, Down-Flat-Down, Rainbow), Kicker (s bis xl, steigend), aussen Sidehits (schräg nach aussen gestellt)
   const PFK={knick:[[0,1.15],[.42,1.15],[.58,.55],[1,.55]],dfd:[[0,1.35],[.3,.95],[.7,.95],[1,.45]],kanone:[[0,.3],[1,1.75]]},LANG={s:42,m:58,l:68,xl:86,pop:38},belegt=[],frei2=(x,d,r)=>!WELTEN.laax.pipes.some(p=>Math.abs(x-p.x)<p.R+7&&d>p.a-24&&d<p.b+20)&&belegt.every(q=>Math.hypot(q[0]-x,q[1]-d)>r+q[2]);
   PARK11.bau(H,PFK);for(const b of PARK11.B)for(let u=0;u<b.len;u+=20){const q=PARK11.ort(b,u);belegt.push([q.x,q.d,b.hw+4])}for(const [nm,pipe,L] of []){if(pipe)continue;let cx=0,cd=0;for(const p of L){cx+=p[0];cd+=p[1]}cx/=L.length;cd/=L.length;const fr=fallL(cx,cd),fx=Math.sin(fr),fd=Math.cos(fr),nx=Math.cos(fr),nd=-Math.sin(fr);
    let u0=1e9,u1=-1e9,v0=1e9,v1=-1e9;for(const p of L){const u=(p[0]-cx)*fx+(p[1]-cd)*fd,v=(p[0]-cx)*nx+(p[1]-cd)*nd;u0=Math.min(u0,u);u1=Math.max(u1,u);v0=Math.min(v0,v);v1=Math.max(v1,v)}
    const nl=Math.max(2,Math.min(4,Math.round(Math.max(v1-v0,30)/16))),vm=(v0+v1)/2;
    for(let li=0;li<nl;li++){const v=vm+(li-(nl-1)/2)*15,art=li===0?1:(nl>=3&&li===nl-1)?2:0,aus=Math.sign(li-(nl-1)/2)||1;let u=u0+12+li*9,i=li;
     while(u<u1-22){const x=cx+fx*u+nx*v,d=cd+fd*u+nd*v,ro=fallL(x,d);let lang=30;
      if(Math.abs(x)<LX-30&&d>20&&d<LEN-40&&Y(x,d,1)-Y(x+Math.sin(ro)*12,d+Math.cos(ro)*12,1)>.7&&frei2(x,d,8)){
       if(art===0){const k=['s','m','l','m','xl','l'][i%6],o=kick(k,x,d,k==='xl'?7.5:6,0,-1);o.ro=ro;lang=LANG[k]}
       else if(art===1){const t=i%6,len=[20,24,22,18,26,20][t],o=rail(x,d,len,t===0?{col:0,rh:.8}:t===1?{col:1,pf:PFK.knick}:t===2?{box:1,rh:.6,col:2}:t===3?{col:3,pf:PFK.kanone}:t===4?{col:0,pf:PFK.dfd}:{col:1,rb:1.8,rh:.7});o.ro=ro;lang=len+26}
       else{const o=kick(i%2?'pop':'s',x,d,5,0,-1);o.ro=ro+aus*.55;lang=44}
       belegt.push([x+Math.sin(ro)*lang*.4,d+Math.cos(ro)*lang*.4,lang*.5]);i++}
      u+=lang}}}
   // an den Pisten: alle rund 260 m ein Kicker oder ein Rail am Rand, in Pistenrichtung
   let n=0,rest=0;for(const [w,L] of PIS)for(let k=0;k<L.length-1;k++){const a=L[k],b=L[k+1],len=Math.hypot(b[0]-a[0],b[1]-a[1]),ro=Math.atan2(b[0]-a[0],b[1]-a[1]),qx=Math.cos(ro),qd=-Math.sin(ro);rest+=len;if(rest<260||len<16)continue;rest=0;n++;
    const sd=n%2?1:-1,px=(a[0]+b[0])/2+qx*sd*w*.5,pd=(a[1]+b[1])/2+qd*sd*w*.5;if(Y(px,pd,1)<Y(px+Math.sin(ro)*12,pd+Math.cos(ro)*12,1)+.7||!frei2(px,pd,34))continue;belegt.push([px+Math.sin(ro)*20,pd+Math.cos(ro)*20,26]);
    if(n%3===2){const o=rail(px,pd,16+4*(n%3),{box:n%2,rh:.6+.2*(n%2),col:n%4});o.ro=ro}else{const o=kick(['s','m','pop','m','l'][n%5],px,pd,5.5,0,-1);o.ro=ro}}
   // Lifte zum Benutzen (Nero 28.12.): Masten und Seil entlang der echten Linien (Runde 62: bahn10.js, Arten nach Lift-Tabelle). Wer unten in die Station fährt, wird hochgetragen (liftUpd)
   OW.laax.lifte=[];for(const l of OS.lifte){const p=l[1][0],q=l[1][1],unten=Y(p[0],p[1],1)<Y(q[0],q[1],1)?p:q,oben=unten===p?q:p,len=Math.hypot(q[0]-p[0],q[1]-p[1]),ro=Math.atan2(oben[0]-unten[0],oben[1]-unten[1]);
    if(len<120||Math.abs(unten[0])>LX-40||unten[1]<30||unten[1]>LEN-30||Math.abs(oben[0])>LX-40||oben[1]<30)continue;OW.laax.lifte.push(bahnBau({n:l[0]||'Lift',a:unten,b:oben,len:len,ro:ro,art:bahnArt(l[0]||'Laax-Larnags 2')},Y,(x,d)=>WELTEN.laax.pipes.some(p=>Math.abs(x-p.x)<p.R+6&&d>p.a-25&&d<p.b+25)?2:praepL(x,d)>.3?1:0))}
   for(const l of OW.laax.lifte)for(const m of l.masten)O({t:'mast',x:m.x,d:m.d,w:1,leer:1});
   PARK11.warten(H,OW.laax.lifte);{const fr=(x,d)=>!PARK11.in(x,d,-1)&&!WELTEN.laax.pipes.some(p=>Math.abs(x-p.x)<p.R+3&&d>p.a-6&&d<p.b+6)&&Object.keys(ST).every(k=>{const q=P(k);return Math.hypot(q[0]-x,q[1]-d)>24});OW.laax.stangen=pisteStangen(LPI,26,fr);OW.laax.tafeln=pisteTafeln(LPI,PO.slice(0,-1),fr)}
   // Stationen an beiden Enden jedes Lifts (Lage und Richtung aus der Karte); Gondeln und Seilbahnen bekommen oben die grosse Bergstation
   {const da=[],frei=(x,d,r)=>da.every(q=>Math.hypot(q[0]-x,q[1]-d)>r);for(const k of Object.keys(ST)){let q=P(k);
     // Runde 62: zwei Stationen standen mitten im Seil einer durchlaufenden Bahn. Nur das Gebäude rückt 24 m zur Seite, Start und Bahn bleiben
     for(const l of OW.laax.lifte){const u=(q[0]-l.a[0])*Math.sin(l.ro)+(q[1]-l.a[1])*Math.cos(l.ro),e=(q[0]-l.a[0])*Math.cos(l.ro)-(q[1]-l.a[1])*Math.sin(l.ro);if(u>45&&u<l.len-45&&Math.abs(e)<20){const v=(e<0?-1:1)*24-e;q=[q[0]+Math.cos(l.ro)*v,q[1]-Math.sin(l.ro)*v]}}
     if(Math.abs(q[0])<LX-40&&q[1]>30&&q[1]<LEN-30){da.push(q);const na=k==='nagens'&&OW.laax.lifte.find(l=>/Nagens$/.test(l.n)&&Math.hypot(l.b[0]-q[0],l.b[1]-q[1])<140);if(na){q=[na.b[0]-47.6,na.b[1]-5];da[da.length-1]=q}
     O({t:'bergst',x:q[0],d:q[1],g:2,art:k==='csg'||k==='vorab'||k==='masegn'||na?k:'',ro:na?.001:fallL(q[0],q[1]),w:1});if(k==='laax'){// Runde 89: Resort an der Talstation. Belegt: acht würfelförmige Häuser aus Valser Quarzit rund um einen Platz, direkt neben der Talstation (designhotels.com, myswitzerland.com). Genaue Lage und Masse sind geschätzt
      const fr=fallL(q[0],q[1]),W=(a,b)=>[q[0]+Math.cos(fr)*a+Math.sin(fr)*b,q[1]-Math.sin(fr)*a+Math.cos(fr)*b],RP=OW.laax.resort={h:[],m:[],c:null};let best=null;RPAD=null;
      for(const sd of [1,-1])for(let a=58;a<=110;a+=6)for(let b=-34;b<=34;b+=8){const c=W(sd*a,b);let z=0;for(let i=0;i<16;i++)for(const R of [14,30,42]){const w=i/8*Math.PI,x=c[0]+Math.sin(w)*R,d=c[1]+Math.cos(w)*R;if(praepL(x,d)>.1)z+=3;z+=Math.abs(Y(x,d,1)-Y(c[0],c[1],1))*.12;if(OW.laax.lifte.some(l=>{const u=(x-l.a[0])*Math.sin(l.ro)+(d-l.a[1])*Math.cos(l.ro),e=(x-l.a[0])*Math.cos(l.ro)-(d-l.a[1])*Math.sin(l.ro);return u>-12&&u<l.len+12&&Math.abs(e)<13}))z+=6}if(!best||z<best[0])best=[z,c]}
      const c=RP.c=best[1];{let z=0;for(let i=0;i<12;i++)z+=Y(c[0]+Math.sin(i*.524)*28,c[1]+Math.cos(i*.524)*28,1)/12;RPAD=[c[0],c[1],z]}const zu=Math.atan2(q[0]-c[0],q[1]-c[1]),G=[[17,15,17],[15,15,14],[18,16,20],[16,16,17],[15,17,14],[18,15,17],[16,15,20],[15,16,17]];
      for(let i=0;i<8;i++){const w=zu+.62+i*(2*Math.PI-1.24)/7,R=31+[0,4,1,5,0,4,2,0][i],x=c[0]+Math.sin(w)*R,d=c[1]+Math.cos(w)*R,shop=i===0,ro=Math.atan2(Math.cos(w),-Math.sin(w))+(shop?0:[0,.32,-.24,.18,-.3,.26,-.15,.2][i]),g=G[i];O({t:'bau',x,d,b:g[0],tf:g[1],h:g[2],k:i+90,ro,f:['#8d8c84','#85857f','#96948a','#8a8a80'][i%4],dach:'#55544f',wand:4,u:7,shop:shop?1:0,w:1});if(shop){const f=g[1]/2+5;RP.tuer=[x+Math.cos(ro)*f,d-Math.sin(ro)*f]}else if(i===2||i===5){const f=g[1]/2,c1=i===5;O({t:'tuer11',x:x+Math.cos(ro)*f,d:d-Math.sin(ro)*f,ro,club:c1?1:0,w:1});RP[c1?'club':'acad']=[x+Math.cos(ro)*(f+3),d-Math.sin(ro)*(f+3)]}}
      for(const [m,w,R,s] of [['bank',.6,13,1],['bank',2.4,13,1],['bank',4.1,14,1],['skistaender',zu+.35,17,1],['skistaender',zu-.4,17,1],['schirmtisch',2,9,1],['schirmtisch',2.9,11,1],['schirmtisch',3.7,8,1]])RP.m.push({m,x:c[0]+Math.sin(w)*R,d:c[1]+Math.cos(w)*R,ro:w,f:'#ffffff',s});
      // Railbox zum Schieben, zwischen Platz und Station
      {const o=rail(c[0]+Math.sin(zu)*4,c[1]+Math.cos(zu)*4,11,{box:1,rh:.42,col:1});o.ro=fallL(c[0],c[1])}}}}
    for(const l of OS.lifte){const a=l[1][0],b=l[1][1],oben=Y(a[0],a[1],1)>Y(b[0],b[1],1)?a:b,unten=oben===a?b:a,ro=Math.atan2(unten[0]-oben[0],unten[1]-oben[1]),len=Math.hypot(b[0]-a[0],b[1]-a[1]);
     for(const [q,g] of [[oben,len>700?2:1],[unten,1]]){if(Math.abs(q[0])>LX-40||q[1]<30||q[1]>LEN-30||!frei(q[0],q[1],g>1?90:45))continue;da.push(q);O({t:'bergst',x:q[0],d:q[1],g:g,ro:q===oben?ro:ro+Math.PI,f:['#d8321e','#1d6fd6','#f2c230','#2f8f5b'][da.length%4],w:1})}}}
   for(let i=0;i<2600;i++){const x=(r()*2-1)*(LX-30),d=20+r()*(LEN-40),h=roh(x,d);if(h<2050||praepL(x,d)>.02||vnoise(x/70+2,d/90)<.56)continue;O({t:'fels',x:x,d:d,s:.8+r()*1.6})}
   // Runde 50: Maiensässe an der Waldgrenze (Gruppen zu zwei bis vier), Schneekanonen an den Pisten; der Wald ist dichter
   {const L=OW.laax.moebel=OW.laax.resort?OW.laax.resort.m.slice():[],hut=[],da=[];for(let i=0;i<1400&&da.length<16;i++){const x=(r()*2-1)*(LX-120),d=300+r()*(LEN-420),h=roh(x,d);if(h>2060||h<1150||da.some(q=>Math.hypot(q[0]-x,q[1]-d)<260))continue;const g=Math.hypot(Y(x+9,d,1)-Y(x-9,d,1),Y(x,d+9,1)-Y(x,d-9,1))/18;if(g>.22||praepL(x,d)>.02||praepL(x+22,d)>.02||praepL(x-22,d)>.02||praepL(x,d+26)>.02||praepL(x,d-26)>.02)continue;if(OW.laax.lifte.some(l=>{const u=klem(((x-l.a[0])*Math.sin(l.ro)+(d-l.a[1])*Math.cos(l.ro)),0,l.len);return Math.hypot(l.a[0]+Math.sin(l.ro)*u-x,l.a[1]+Math.cos(l.ro)*u-d)<34}))continue;da.push([x,d]);
     const fr=fallL(x,d),n=2+Math.floor(r()*3);for(let k=0;k<n;k++){const hx=x+Math.cos(fr)*(k-(n-1)/2)*15+(r()-.5)*4,hd=d-Math.sin(fr)*(k-(n-1)/2)*15+(r()-.5)*8,ro=fr+(r()-.5)*.5;if(praepL(hx,hd)>.02)continue;hut.push([hx,hd]);L.push({m:'maiensaess',x:hx,d:hd,ro:-ro,f:['#ffffff','#e8dccb','#d9d2c8'][k%3],s:.9+r()*.25});O({t:'bau',x:hx,d:hd,b:7,tf:8,h:6,k:1,ro:ro,leer:1,w:1})}}
    let rest=0,n=0;for(const [w,Q] of PIS)for(let k=0;k<Q.length-1;k++){const a=Q[k],b=Q[k+1],len=Math.hypot(b[0]-a[0],b[1]-a[1]),ro=Math.atan2(b[0]-a[0],b[1]-a[1]);rest+=len;if(rest<170)continue;rest=0;n++;const sd=n%2?1:-1,x=(a[0]+b[0])/2+Math.cos(ro)*sd*(w*.5+4),d=(a[1]+b[1])/2-Math.sin(ro)*sd*(w*.5+4);if(praepL(x,d)>.35)continue;L.push({m:'schneekanone',x,d,ro:-ro+sd*.9,f:'#ffffff',s:1});O({t:'bau',x,d,b:.8,tf:.8,h:3.6,k:1,leer:1,w:1})}
    OW.laax.hut=hut}
   for(let d=20;d<LEN-10;d+=10)for(let x=-LX+20;x<=LX-20;x+=10){const X=x+(r()-.5)*9.5,Dd=d+(r()-.5)*9.5;if(r()<waldD(X,Dd)*.66&&OW.laax.hut.every(q=>Math.hypot(q[0]-X,q[1]-Dd)>9))O({t:'baum',x:X,d:Dd,s:.8+r()*.9,k:Math.floor(r()*3)})}}};}

// ================= Inselsee (Winchsurfen) =================
{const CX=0,CD=180,RX=120,RD=170,IX=42,ID=78,ro=(x,d)=>Math.hypot((x-CX)/RX,(d-CD)/RD),ri=(x,d)=>Math.hypot((x-CX)/IX,(d-CD)/ID);
 OW.oinsel={grund:()=>0,grenze:[-120,120,10,350],saum:90,kacheln:2,vmin:6,dreh:1.5,radar:95,sicht:320,mitte:[-80,180],
  Y:(x,d)=>{const o=(ro(x,d)-1)*130,i=ri(x,d);if(i<1.12)return 2.4*glatt((1.12-i)*5)+(vnoise(x/9,d/11)-.5)*.5*glatt((1-i)*4);return o>0?Math.min(o,6)*.16+Math.max(0,o-6)*.05+(vnoise(x/13,d/17)-.5)*Math.min(1,o/8):formY(x,d)*(1-glatt((o+6)/6))},
  boden:(x,d)=>{const o=(ro(x,d)-1)*130,i=ri(x,d),g=Math.max(glatt((o-4.5)/2.5),glatt((1.1-i)*12));return[g,0,0,1-g]},
  wasser:(x,d)=>ro(x,d)<1&&ri(x,d)>1.02?.05:-1e9,
  ufer:d=>Math.max(.6,RX*Math.sqrt(Math.max(0,1-((d-CD)/RD)**2))),
  innen:(x,d)=>ro(x,d)<.955&&ri(x,d)>1.2,
  flug:t=>[90*Math.sin(t*.15),180+120*Math.cos(t*.15)],
  bau(H){const {kick,rail,jib,O,r}=H;
   // rundherum auf der Mitte zwischen Insel und Ufer: abwechselnd Kicker und Slider, in Fahrtrichtung (im Uhrzeigersinn), Rails gehen in beide Richtungen
   for(let i=0;i<16;i++){const w=i/16*6.2832,x=CX+82*Math.sin(w),d=CD+125*Math.cos(w),t=Math.atan2(82*Math.cos(w),-125*Math.sin(w)),q=(i%2?1:-1)*7,qx=Math.cos(t)*q,qd=-Math.sin(t)*q;
    if(i%2){const o=rail(x+qx,d+qd,22+4*(i%3),{box:i%4===1?1:0,rh:.7,col:i%4,rb:i%4===3?1.4:0});o.ro=t}
    else{const o=kick(['m','pop','xl','m'][(i/2)%4],x+qx,d+qd,5.5,0,-1);o.ro=i%4?t:t+Math.PI}}
   O({t:'huette',x:CX,d:CD,s:.8});for(let i=0;i<26;i++){const w=r()*6.28,q=r()*.75;if(q<.25)continue;O({t:'baum',x:CX+IX*q*Math.sin(w),d:CD+ID*q*Math.cos(w),s:.8+r()*.6,k:Math.floor(r()*3)})}
   for(let a=0;a<360;a+=4){const w=a*Math.PI/180,q=1.07+r()*.3;O({t:'baum',x:CX+RX*q*Math.sin(w)+r()*4,d:CD+RD*q*Math.cos(w)+r()*4,s:.9+r()*.9,k:Math.floor(r()*3)})}}};}

// ================= Kiesgrube (Motocross, Idee Nero 26.12.2026, 08:51) =================
// Erste Fassung: die Maschine zieht von selbst (W.schub), lenken wie sonst, nach vorn lehnen bremst. Sprünge sind Gelände: Tables und Wellen auf der Piste
const mxWelt=(id,X0,X1,D0,D1,PT,o)=>{o=o||{};const N=PT.length,SEG=[],MD=(D0+D1)/2,HD=(D1-D0)/2,HX=(X1-X0)/2,BR=8,HS=o.h||1;let LG=0;
 for(let i=0;i<N;i++){const a=PT[i],b=PT[(i+1)%N],l=Math.hypot(b[0]-a[0],b[1]-a[1]);SEG.push({a:a,b:b,l:l,u0:LG,ex:(b[0]-a[0])/l,ed:(b[1]-a[1])/l});LG+=l}
 // Kurven: Drehsinn pro Ecke (für die Anlieger), k>0 = Kurve nach der einen Seite, k<0 nach der anderen
 SEG.forEach((s,i)=>{const v=SEG[(i+N-1)%N];s.k=v.ex*s.ed-v.ed*s.ex});
 // an(x,d) = [Abstand zur Mittellinie, Ort entlang der Piste, seitliche Lage mit Vorzeichen, Abschnitt]
 const an=(x,d)=>{let m=1e9,u=0,sl=0,si=0;for(let i=0;i<N;i++){const s=SEG[i],t=klem(((x-s.a[0])*s.ex+(d-s.a[1])*s.ed),0,s.l),qx=x-s.a[0]-t*s.ex,qd=d-s.a[1]-t*s.ed,q=Math.hypot(qx,qd);if(q<m){m=q;u=s.u0+t;sl=s.ex*qd-s.ed*qx;si=i}}return[m,u,sl,si]};
 const bahn=u=>{u=((u%LG)+LG)%LG;for(const s of SEG)if(u<=s.u0+s.l)return[s.a[0]+s.ex*(u-s.u0),s.a[1]+s.ed*(u-s.u0)];return PT[0]};
 // Sprünge wie auf einer echten Crosspiste (28.12.2026): Tables, Doubles, Step-up, Rhythmus-Sektion, Wellen. Keine Sprünge in den Kurven
 const F=[],ecke=u=>{for(const s of SEG){const e=Math.abs(u-s.u0);if(Math.min(e,LG-e)<16)return true}return false},frei=(u0,u1)=>{for(let u=u0;u<=u1;u+=4)if(ecke(u))return false;return !ecke(u1)};
 {const ART=['table','double','rhy','stepup','table','wellen','double','table','rhy','double'],LS=Math.pow((o.v||19)/19,2),
   mass=(k,i)=>{const a=(k==='rhy'?6:9)*HS,L=k==='table'?12*LS:k==='double'?15*LS:k==='stepup'?7*LS:k==='wellen'?44:8*LS,h=k==='wellen'?.38:HS*(k==='table'?1.7+.5*((i*7)%3)/2:k==='double'?2.1+.4*((i*5)%3)/2:k==='stepup'?3:1),
    ende=k==='table'?L+a*1.4:k==='double'?L+a*1.5:k==='stepup'?L+14+a*2.2:k==='wellen'?L:3*(L+a*1.5+a+2);return{k:k,a:a,L:L,h:h,ende:ende}};
   let u=46,i=0,zu=0;while(u<LG-40&&zu++<600){let m=null;for(const k of [ART[i%ART.length],'double','table']){const q=mass(k,i);if(frei(u-q.a-4,u+q.ende+4)){m=q;break}}
    if(!m){u+=5;continue}
    if(m.k==='rhy'){const ab=m.L+m.a*1.5+m.a+2;for(let j=0;j<3;j++)F.push({k:'double',u:u+j*ab,a:m.a,L:m.L,h:m.h})}else F.push({k:m.k,u:u,a:m.a,L:m.L,h:m.h});u+=m.ende+m.a+14;i++}}
 const lip=x=>Math.pow(klem(x,0,1),1.6),prof=(f,w)=>{const h=f.h,a=f.a,L=f.L;if(w<-a)return 0;
  if(f.k==='table')return w<0?h*lip(1+w/a):w<L?h:h*(1-glatt((w-L)/(a*1.4)));
  if(f.k==='double')return w<0?h*lip(1+w/a):w<1.2?h*(1-glatt(w/1.2)):w<L-2.5?0:w<L?.85*h*glatt((w-L+2.5)/2.5):.85*h*(1-glatt((w-L)/(a*1.5)));
  if(f.k==='stepup')return w<0?.55*h*lip(1+w/a):w<1.2?.55*h*(1-glatt(w/1.2)):w<L-2.5?0:w<L?h*glatt((w-L+2.5)/2.5):w<L+14?h:h*(1-glatt((w-L-14)/(a*2.2)));
  return w<0||w>L?0:h*(.5-.5*Math.cos(w/5.5*6.2832))*glatt(w/4)*glatt((L-w)/4)};
 // Freestyle-Ecke im Innenfeld: Rampe aus Stahl, dahinter ein Landehügel aus Erde
 const FMX=o.fmx||[[-45,118,Math.PI/2]],fmxL=(x,d)=>{let r=[0,0];for(const q of FMX){const ax=Math.sin(q[2]),ad=Math.cos(q[2]),al=(x-q[0])*ax+(d-q[1])*ad,qu=(x-q[0])*ad-(d-q[1])*ax,pad=glatt((al+22)/8)*(1-glatt((al-62)/10))*(1-glatt((Math.abs(qu)-9)/6));
   const hg=3.4*HS*Math.exp(-(qu/7.5)*(qu/7.5))*(al<19?glatt((al-15)/4):1-glatt((al-19)/17));r=[Math.max(r[0],pad),r[1]+hg]}return r};
 const Y=(x,d)=>{const e=Math.min(x-X0,X1-x,d-D0,D1-d),[q,u,sl,si]=an(x,d),t=1-glatt((q-BR)/5),fm=fmxL(x,d),fl=Math.max(t,fm[0]);let y=(vnoise(x/60+2,d/70)-.5)*7*(1-fl)+(vnoise(x/17,d/21+3)-.5)*1.1*(1-fl);
  if(e<10)y+=4.5*Math.pow(1-Math.max(e,-4)/10,2);
  if(t>.01)for(const f of F){const w=u-f.u;if(w>-f.a&&w<120)y+=t*prof(f,w)}
  // Anlieger: in den Kurven steigt die Aussenseite an
  {const s=SEG[si],v=SEG[(si+1)%N],d0=u-s.u0,d1=s.u0+s.l-u,nah=d0<d1?[d0,s.k]:[d1,v.k],fen=1-glatt((nah[0]-5)/11),aus=sl*(nah[1]>0?1:-1)*(Math.abs(nah[1])>.15?1:0);
   if(fen>.01&&aus>-3)y+=2.6*HS*fen*glatt((aus+3)/(BR+3))*(1-glatt((aus-BR-3)/6))}
  return y+fm[1]+formY(x,d)};
 OW[id]={mx:1,erde:1,Y:Y,grenze:[X0,X1,D0,D1],saum:80,kacheln:2,vmin:3,schub:o.v||19,schubA:7,dreh:1.35,radar:110,sicht:320,mitte:[0,MD],bahn:bahn,LG:LG,F:F,
  boden:(x,d)=>{const t=Math.max(1-glatt((an(x,d)[0]-BR)/3),fmxL(x,d)[0]);return[1-t,0,0,t]},
  innen:(x,d)=>x>X0+2&&x<X1-2&&d>D0+2&&d<D1-2,
  flug:t=>[HX*.5*Math.sin(t*.13),MD+HD*.6*Math.sin(t*.09)],
  radarZ(G,f,k){G.strokeStyle='rgba(120,90,50,.7)';G.lineWidth=6*k;G.lineJoin='round';G.beginPath();PT.forEach((p,i)=>{const q=f(p[0],p[1]);if(i)G.lineTo(q[0],q[1]);else G.moveTo(q[0],q[1])});G.closePath();G.stroke()},
  bau(H){const {kick,O,r}=H;
   for(const q of FMX){const k=kick('l',q[0],q[1],3.4,0,-1);k.ro=q[2];const ax=Math.sin(q[2]),ad=Math.cos(q[2]);O({t:'leute',x:q[0]+ax*30+ad*16,d:q[1]+ad*30-ax*16,n:9,k:3,ro:q[2]});O({t:'zelt',x:q[0]-ax*34,d:q[1]-ad*34,r:5,h:4.2,f:'#e2572b'})}
   // Zuschauer an Start und an den grossen Sprüngen, je neben der Piste
   for(const f of F){if(f.k!=='table'&&f.k!=='stepup')continue;const p=bahn(f.u+6),p2=bahn(f.u+8),ex=p2[0]-p[0],ed=p2[1]-p[1],l=Math.hypot(ex,ed)||1;O({t:'leute',x:p[0]+ed/l*17,d:p[1]-ex/l*17,n:6,k:Math.floor(f.u)%7,ro:Math.atan2(ex,ed)})}
   for(let i=0;i<(o.wald||260);i++){const x=X0+r()*(X1-X0),d=D0+r()*(D1-D0),q=an(x,d)[0];if(q<24||fmxL(x,d)[0]>.02)continue;if(r()<(o.wald?.06:.2))O({t:'fels',x:x,d:d,s:.5+r()*1.1});else O({t:'baum',x:x,d:d,s:.7+r()*.8,k:Math.floor(r()*3)})}
   for(let a=0;a<360;a+=3){const w=a*Math.PI/180;O({t:'baum',x:Math.sin(w)*(HX+20+r()*40),d:MD+Math.cos(w)*(HD+25+r()*40),s:1+r(),k:Math.floor(r()*3)})}}}};
mxWelt('omx',-150,150,0,400,[[-100,60],[90,60],[118,150],[45,200],[112,270],[80,350],[-90,350],[-122,250],[-50,200],[-122,140]]);
// Waldrunde: längere Piste im Wald, höhere Sprünge, schneller
mxWelt('omx2',-190,190,0,560,[[-140,60],[120,55],[160,150],[60,210],[150,300],[155,440],[60,510],[-60,470],[-150,510],[-165,380],[-70,330],[-160,250],[-90,170],[-165,130]],{h:1.45,ab:54,v:22,wald:900});
const MX=()=>OFFEN.an&&!!OFFEN.W.mx;

// ================= Halle 9 (Skate, zweite offene Welt) =================
// Kompakt wie die Hallen-Level der alten Skate-Spiele, aber eigene Anlage: in der Mitte eine lange Funbox, an den Stirnseiten hohe Wände zum Hin und Her, ein Kanal, Treppe mit Podest
{const X0=-48,X1=48,D0=0,D1=150;
 const Y=(x,d)=>{const ex=Math.min(x-X0,X1-x),ed=Math.min(d-D0,D1-d);let y=0;
  y+=OW.ohalle.ramp.hoch(x,d); // Runde 80: Stirnseiten und Längsseiten als echte Quarters
  {const a=Math.abs(x),b=Math.abs(d-75);if(a<5&&b<19)y+=1.3*klem((19-b)/6,0,1)*klem((5-a)/1.2,0,1)}        // Funbox längs
  {const a=Math.abs(x+30),b=Math.abs(d-48);if(b<16)y-=1.7*glatt((7-a)/4)*glatt((16-b)/5)}                  // Kanal
  {const a=Math.abs(x-30);if(a<13&&d>96&&d<126)y+=1.5*klem((d-96)/.9,0,1)*(1-klem((d-118)/7,0,1))*klem((13-a)/1,0,1)} // Podest: vorn Kante, hinten Rampe
  {const a=Math.abs(x-27),b=Math.abs(d-40);if(a<7&&b<7)y+=1.1*klem((7-Math.max(a,b))/4,0,1)}               // kleine Pyramide
  return y+formY(x,d)};
 OW.ohalle={Y:Y,grenze:[X0,X1,D0,D1],saum:60,kacheln:2,vmin:1.6,schub:8.6,dreh:1.8,radar:50,sicht:220,mitte:[0,75],
  innen:(x,d)=>x>X0+1&&x<X1-1&&d>D0+1&&d<D1-1,flug:t=>[20*Math.sin(t*.2),75+45*Math.sin(t*.13)],
  bau(H){const {kick,rail,O,r}=H,G=Math.PI/180,K=(k,x,d,ro,hw)=>{const o=kick(k,x,d,hw||3,0,-1);o.ro=ro*G},Rl=(x,d,l,ro,o)=>{const q=rail(x,d,l,Object.assign({rh:.55,dorf:1},o||{}));q.ro=ro*G};
   Rl(-6.5,60,30,0,{box:1,rh:.5,col:0});Rl(6.5,62,26,0,{rh:.7,col:1});Rl(30,86,12,0,{rh:.9,col:2});Rl(24,88,10,0,{rh:.9,col:2});
   Rl(-40,90,24,0,{box:1,rh:.45,col:3});Rl(-22,104,18,90,{rh:.55,col:1});Rl(-22,116,16,45,{rh:.5,col:0});Rl(12,24,16,-45,{box:1,rh:.45,col:2});Rl(-20,22,14,90,{rh:.6,col:3});
   K('m',0,36,0,3.2);K('m',0,114,180,3.2);K('s',-16,44,0);K('s',14,92,180);K('pop',-36,128,0);K('pop',38,22,180);K('s',14,134,-90);
   OW.ohalle.ramp.bau(O);OW.ohalle.moebel=hausreihe(62,-25,185,r);for(const sd of [-1,1]){for(let d2=10;d2<150;d2+=28)O({t:'lampe',x:sd*50,d:d2})}}};}

// ================= Hinterkar (Snowboard, Freeride-Berg; Runde 62 neu gebaut, Nero 29.12., 08:41) =================
// Ein steiler Berg ohne Lift, von oben nach unten in Abschnitten, jeder mit eigenem Charakter: Gipfelflanke, Wechte, Schneerippen (Spines), Couloir zwischen Felswänden, Felsband, Canyon als natürliche Pipe, Kissenfelder, Wald mit Baumstämmen und Hütten zum Überspringen.
// Die Neigung wechselt: steile Flanken um 27 Grad, dazwischen Absätze zum Atemholen. Alles eigene Anlage
// Bausteine für beide Schneeberge. rippen: Grate in Falllinie; schlucht: Rinne mit Felswänden; kissen: runde Schneekissen auf Blöcken; mulde: offene Rinne wie eine Naturpipe
const kasten=(x,d,x0,x1,d0,d1,rx,rd)=>glatt((x-x0)/rx)*glatt((x1-x)/rx)*glatt((d-d0)/rd)*glatt((d1-d)/rd);
const rippen=(x,d,per,h)=>{const u=(x+9*Math.sin(d/85)+4*Math.sin(d/31+x/60))/per,f=Math.abs(2*(u-Math.floor(u))-1);return h*Math.pow(1-f,1.15)*(.65+.7*vnoise(Math.floor(u)*7.3+2,d/70))};
const schlucht=(x,xc,b,h)=>{const q=Math.abs(x-xc)-b;return q<=0?0:q<9?h*glatt(q/9):h*(1-glatt((q-9)/42))};
const kissen=(x,d,z,h)=>{const i=Math.floor(x/z),j=Math.floor(d/z);let m=0;for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){const k=i+a,l=j+b,r1=vnoise(k*3.7+.5,l*5.1+.5),r2=vnoise(k*5.3+9.5,l*2.9+4.5);if(r1<.34)continue;const cx=(k+.2+.6*r2)*z,cd=(l+.2+.6*r1)*z,r=z*(.42+.3*r2),q=((x-cx)**2+((d-cd)*.9)**2)/(r*r);if(q<1)m=Math.max(m,h*(.6+.7*r1)*Math.pow(1-q,.42))}return m};
{const LX=520,LEN=2400;
 const NEI=[[-200,.34],[0,.34],[110,.5],[390,.48],[440,.24],[530,.26],[570,.53],[840,.5],[890,.18],[985,.2],[1030,.42],[1370,.42],[1440,.24],[1700,.28],[1800,.38],[2050,.34],[2140,.2],[2250,.06],[2800,.06]],HT=new Float32Array(1500);
 {let y=0,k=0;for(let i=0;i<1500;i++){const d=i*2-200;while(k<NEI.length-2&&NEI[k+1][0]<=d)k++;const a=NEI[k],b=NEI[k+1],m=a[1]+(b[1]-a[1])*klem((d-a[0])/(b[0]-a[0]),0,1);if(i)y-=m*2;HT[i]=y}const y0=HT[100];for(let i=0;i<1500;i++)HT[i]-=y0}
 const H0=d=>{const u=klem((d+200)/2,0,1498),i=Math.floor(u);return HT[i]+(HT[i+1]-HT[i])*(u-i)},CAN=d=>-10+70*Math.sin(d/165)+20*Math.sin(d/61),COU=d=>205+22*Math.sin(d/95),WEC=x=>548+20*Math.sin(x/95)+9*Math.sin(x/31);
 const BAND=[[700,12,-50,125],[1235,8,-520,-60],[1500,6,90,520],[1745,7,-520,520],[2010,6,-520,520]];
 // Hütten-Gaps: die Schneekante liegt auf Dachhöhe hinter der Hütte, man fliegt über das Dach
 const DACH=[[-95,1620],[150,1690],[-210,1890],[70,1935]],dachY=(x,d)=>{let y=0;for(const q of DACH){const a=d-q[1];if(a<-40||a>4||Math.abs(x-q[0])>15)continue;y=Math.max(y,5.6*glatt((a+38)/32)*(a<0?1:1-glatt(a/1.8))*(1-glatt((Math.abs(x-q[0])-7)/6)))}return y};
 const weg=[[-10,40],[-35,200],[-20,400],[20,530],[60,640],[140,760],[90,900],[CAN(1000),1000]].concat([1080,1160,1240,1320,1400,1480,1560,1640].map(d=>[CAN(d),d]),[[10,1760],[-20,1900],[40,2060],[60,2200],[60,2320]]),wegQ=(x,d)=>{for(let i=1;i<weg.length;i++)if(d<=weg[i][1]||i===weg.length-1){const a=weg[i-1],b=weg[i];return Math.abs(x-a[0]-(b[0]-a[0])*klem((d-a[1])/(b[1]-a[1]),0,1))}return 99};
 const Y=(x,d,ohne)=>{const ax=Math.abs(x);let y=H0(d)+(vnoise(x/260+5,d/300)-.5)*40+(vnoise(x/90+1,d/110+7)-.5)*13+(vnoise(x/30,d/36)-.5)*2.8+(vnoise(x/9,d/11)-.5)*.45;
  {const c=WEC(x),m=glatt((vnoise(x/70+4,2)-.3)*6);if(d>c-34&&d<c+40)y+=m*(d<c?1.7*glatt((d-c+30)/30):1.7-6*glatt((d-c)/1.9)+4.3*glatt((d-c-6)/44))} // Wechte: Kante hängt über der Flanke
  {const m=kasten(x,d,-430,-45,575,850,45,45);if(m>.01)y+=m*rippen(x,d,31,9)}
  {const m=glatt((d-556)/28)*glatt((872-d)/45);if(m>.01&&x>95&&x<330)y+=m*schlucht(x,COU(d),12.5,21+7*vnoise(x/16,d/19))}
  for(const s of BAND){const c=s[0]+34*Math.sin(x/90+s[0])+10*Math.sin(x/27),a=d-c;if(a<0||a>90)continue;const m=glatt((x-s[2])/22)*glatt((s[3]-x)/22)*glatt((vnoise(x/85+s[0],3)-.3)*6);y-=s[1]*m*(glatt(a/2.4)-glatt((a-10)/80))}      // Felsbänder: senkrecht hinunter, darunter läuft die Landung aus
  {const m=glatt((d-985)/60)*glatt((1720-d)/190);if(m>.01){const q=Math.abs(x-CAN(d));if(q<46)y+=m*(-9.5*(1-glatt((q-6)/15))+1.6*glatt((q-16)/6)*(1-glatt((q-24)/20)))}}      // Canyon: flacher Boden, runde Wände, kleine Lippe
  {const m=Math.max(kasten(x,d,-400,-110,1030,1400,30,30),kasten(x,d,130,420,1040,1470,30,30));if(m>.01)y+=m*kissen(x,d,11,2.9)}
  y+=dachY(x,d);
  if(ax>455){const e=Math.min(ax-455,130);y+=e*e*.011*(.5+1.0*vnoise(x/46,d/90+2))+Math.min(e,60)*.9*glatt((vnoise(x/19,d/27)-.42)*5)}if(d<10)y+=Math.min(10-d,40)*1.4;return y+formY(x,d)};
 const wald=(x,d)=>glatt((d-1350)/350)*(.25+.75*glatt((vnoise(x/80+3,d/100)-.42)*4))*(1-glatt((d-2330)/40));
 WELTEN.okar.zonen.forEach((z,i)=>{z.p=[[0,200],[0,700],[0,1300],[0,2000]][i]});
 const muem=(x,d)=>Math.round(1900+(Y(x,d,1)-H0(2350))*1.15);
 OW.okar={Y:Y,praep:()=>0,grenze:[-LX,LX,0,LEN],saum:10,kacheln:3,vmin:1.5,dreh:1.25,radar:200,sicht:330,mitte:[0,1200],mix:0,plan:1,planM:muem,
  pisten:[{w:7,L:weg,st:3,nach:'Tal'}],orte:[['Grat',0,50],['Wechte',-30,535],['Spines',-240,600],['Couloir',COU(570),570],['Canyon',CAN(1010),1010],['Kissen',-250,1050],['Hütten-Gaps',-95,1600],['Talhütte',60,2350]],
  innen:(x,d)=>Math.abs(x)<LX-8&&d>6&&d<LEN-10,ziel:(x,d)=>d>2290,
  zone:(x,d)=>{let b=null,m=1e9;for(const z of WELTEN.okar.zonen){const q=Math.abs(d-z.p[1]);if(q<m){m=q;b=z}}return b},muem:a=>a>900?a:muem(OFFEN.px,OFFEN.pd),
  fernWald:(x,d)=>.85*wald(x,d),flug:t=>[200*Math.sin(t*.06),200+(t*20)%1900],
  radarZ(G,f,k){G.strokeStyle='rgba(244,196,20,.95)';G.lineWidth=2.6*k;G.setLineDash([5*k,4*k]);G.beginPath();weg.forEach((p,i)=>{const q=f(p[0],p[1]);if(i)G.lineTo(q[0],q[1]);else G.moveTo(q[0],q[1])});G.stroke();G.setLineDash([])},
  bau(H){const {kick,rail,O,r}=H,fall=(x,d)=>Math.atan2(-(Y(x+7,d,1)-Y(x-7,d,1)),-(Y(x,d+7,1)-Y(x,d-7,1)));
   // Windlippen: nur wo es darunter steil weitergeht, in Falllinie
   let n=0;for(let i=0;i<520&&n<62;i++){const x=(r()*2-1)*430,d=120+r()*2000,g=Y(x,d+14,1)-Y(x,d+34,1);if(g<6||wegQ(x,d+6)<11||kasten(x,d,-430,-45,575,850,1,1)>0||(d>540&&d<880&&x>95&&x<330)||DACH.some(q=>Math.abs(x-q[0])<18&&d>q[1]-60&&d<q[1]+50))continue;const o=kick(['s','m','m','l','pop'][n%5],x,d,5.5,1,-1);o.ro=klem(fall(x,d),-.45,.45);n++}
   for(const q of DACH){const o=kick('s',q[0],q[1]-8.4,4.5,0,-1);o.ro=0}
   // Canyon: Absprünge schräg an beiden Wänden
   for(let i=0;i<9;i++){const d=1060+i*68,s=i%2?1:-1,o=kick(i%3?'pop':'s',CAN(d)+s*13.5,d,3.2,1,-1);o.ro=Math.atan((CAN(d+10)-CAN(d-10))/20)+s*.42}
   for(let i=0,m=0;i<120&&m<22;i++){const x=(r()*2-1)*400,d=1480+r()*760;if(DACH.some(q=>Math.abs(x-q[0])<20&&d>q[1]-70&&d<q[1]+50))continue;const o=rail(x,d,14+r()*9,{holz:1,rh:.6,col:0});o.ro=klem(fall(x,d),-.5,.5);m++}
   // Felsen: dicht an den Bändern, am Couloir und an den Rändern, sonst nur einzelne
   for(let i=0;i<2300;i++){const x=(r()*2-1)*505,d=70+r()*2150,ax=Math.abs(x),band=BAND.some(s=>x>s[2]&&x<s[3]&&Math.abs(d-s[0]-34*Math.sin(x/90+s[0])-10*Math.sin(x/27)-3)<7),cou=d>570&&d<860&&Math.abs(Math.abs(x-COU(d))-21)<7;if(wegQ(x,d)<16||DACH.some(q=>Math.abs(x-q[0])<16&&d>q[1]-50&&d<q[1]+40)||(d>980&&d<1720&&Math.abs(x-CAN(d))<30))continue;
    if(!(band&&r()<.42||cou&&r()<.6||ax>440&&r()<.4||vnoise(x/60,d/60+3)>.68&&r()<.3))continue;O({t:'fels',x:x,d:d,s:(ax>440?1.6:1)*(.8+r()*1.8)})}
   for(let d=1300;d<2370;d+=12)for(let x=-505;x<=505;x+=12){const X=x+(r()-.5)*11,D=d+(r()-.5)*11;if(wegQ(X,D)<13||D<1720&&Math.abs(X-CAN(D))<27||DACH.some(q=>Math.abs(X-q[0])<15&&D>q[1]-62&&D<q[1]+52))continue;if(r()<wald(X,D)*.62)O({t:'baum',x:X,d:D,s:.8+r()*1.0,k:Math.floor(r()*3)})}
   const L=OW.okar.dorf=[];for(const [i,q] of DACH.entries()){L.push({m:'maiensaess',x:q[0],d:q[1]+4.6,ro:0,f:['#ffffff','#e8dccb','#d9d2c8'][i%3],s:.72});O({t:'bau',x:q[0],d:q[1]+4.6,b:6,tf:6.4,h:4.6,k:1,ro:0,leer:1,w:1})}
   O({t:'kreuz',x:46,d:26,w:1});O({t:'tor',x:0,d:34,b:15,s:'HINTERKAR',f:'#f4c414',w:1});for(const [x,d] of [[-330,300],[-250,330],[330,250],[380,290]])O({t:'verbau',x,d,ro:0,n:5,w:1});
   O({t:'huette',x:60,d:2350,s:1.2});O({t:'leute',x:35,d:2322,n:5,k:3,ro:0});
   OW.okar.stangen=pisteStangen(OW.okar.pisten,26);OW.okar.tafeln=[]}};}

// ================= Firnkessel (Snowboard, offene Welt nach Art der Park- und Backcountry-Spiele; Wunsch Nero 28.12.2026, Runde 62 ausgebaut) =================
// Links der Park (Slopestyle mit Rails und vier Tischen, mittlere Kickerlinie, Jib-Linie, Sidehits, Big Air, Superpipe), dazwischen ein Wall mit Lücken zum Quersprung, daneben die schwarze Gratabfahrt.
// Rechts Freeride: Spines, Couloir, Kissen, Naturpipe. Unter dem Park das Firndorf: zwei Gassen über fünf Treppenstufen zwischen Häusern aus dem Blender-Bausatz, mit Handläufen, Hubbas und Treppengaps. Darunter Talabfahrt und Wald. Drei Lifte.
// Die Sprünge sind gebaut wie im echten Park: Anlauf auf einem Podest, Kicker, flacher Tisch, steile lange Landung
{const LX=420,LEN=2300,SL=.27;
 // Tische: x, d der Absprungkante, Kicker, Tischlänge, Landungslänge, halbe Breite
 const J=[[-170,520,'m',12,34],[-170,690,'l',14,40],[-170,875,'xl',16,46],[-170,1085,'pro',18,50],[-40,330,'s',10,30],[-40,455,'m',12,34],[-40,600,'m',12,34],[-40,770,'l',14,40],[-40,950,'xl',16,46],[70,640,'xxl',22,60],[70,930,'mega',20,54]].map(q=>({x:q[0],d:q[1],k:q[2],L:q[3],LL:q[4],w:q[2]==='xxl'||q[2]==='mega'?12:9,dep:KICK[q[2]].dep,h0:1.2}));
 const tisch=(x,d)=>{let r=0;for(const j of J){const a=d-j.d;if(a<-j.dep-18||a>j.L+j.LL+1)continue;const q=1-glatt((Math.abs(x-j.x)-j.w)/6);if(q<=0)continue;const top=j.h0+SL*.85*j.L,v=a<-j.dep?j.h0*glatt((a+j.dep+18)/18):a<0?j.h0:a<j.L?j.h0+SL*.85*a:top*(1-klem((a-j.L)/j.LL,0,1));r=Math.max(r,v*q)}return r};
 const park=(x,d)=>(1-glatt((x-130)/50))*glatt((x+300)/40)*glatt((d-90)/60)*(1-glatt((d-1760)/120));
 // Pisten: Gratabfahrt (schwarz) am Wall entlang, Talabfahrt (blau) vom Dorf zur Talstation
 const GRA=[[330,95],[270,170],[214,280],[206,420],[212,600],[204,800],[212,980],[200,1180],[208,1380],[196,1560],[150,1720],[80,1860],[20,1960]],TALA=[[-105,1745],[-95,1830],[-30,1910],[20,1970],[25,2060],[0,2150],[0,2222]];
 const abst=(L,x,d)=>{let m=1e9;for(let i=1;i<L.length;i++){const a=L[i-1],b=L[i];if(d<a[1]-60||d>b[1]+60)continue;const ex=b[0]-a[0],ed=b[1]-a[1],t=klem(((x-a[0])*ex+(d-a[1])*ed)/(ex*ex+ed*ed),0,1);m=Math.min(m,Math.hypot(x-a[0]-t*ex,d-a[1]-t*ed))}return m};
 const korr=(x,d)=>Math.max(x>-40?1-glatt((abst(GRA,x,d)-12)/9):0,d>1690?1-glatt((abst(TALA,x,d)-17)/9):0);
 const COU=d=>312+16*Math.sin(d/80),MUL=d=>300+26*Math.sin(d/110),GASSE=[-139,-71],D0=1395,ZL=60;
 // Firndorf: je 60 m eine Stufe von 4,8 m, dazwischen eine flache Gasse. Im Mittel gleich steil wie der Park
 const dorfM=(x,d)=>kasten(x,d,-190,-20,D0-8,D0+5*ZL+8,14,8),dorfY=d=>{const t=klem(d-D0,0,5*ZL-.001)%ZL;return SL*t-.19*t-4.8*klem((t-41)/8,0,1)};
 const STUFE=[[380,5],[640,7],[1040,8],[1400,5],[1640,6]];
 const roh=(x,d)=>{const ax=Math.abs(x),pk=park(x,d),ko=korr(x,d),nat=glatt((x-222)/34)*(1-ko),f=1-.93*Math.max(pk,ko*.9);let y=-d*SL-14*Math.sin(d/300)*(1-pk)+(vnoise(x/260+15,d/300)-.5)*40*(1-.93*pk)+(vnoise(x/90+11,d/110+7)-.5)*12*f+(vnoise(x/30+2,d/36)-.5)*2.6*f+(vnoise(x/9,d/11+4)-.5)*.45*f;
  if(nat>.01){for(const s of STUFE){const c=s[0]+60*Math.sin(x/170+s[0]),a=d-c,m=glatt((vnoise(x/120+s[0],3)-.35)*5);if(a>0&&a<90)y-=s[1]*m*(glatt(a/2.2)-glatt((a-12)/76))*nat}
   {const m=kasten(x,d,228,405,300,610,20,40);if(m>.01)y+=m*nat*rippen(x,d,27,8)}{const m=glatt((d-735)/25)*glatt((1010-d)/40);if(m>.01)y+=m*nat*schlucht(x,COU(d),12,17+6*vnoise(x/15,d/18))}
   {const m=glatt((d-1110)/50)*glatt((1640-d)/60);if(m>.01){const q=Math.abs(x-MUL(d));if(q<44)y+=m*nat*(-8.5*(1-glatt((q-6)/14))+1.5*glatt((q-15)/6)*(1-glatt((q-23)/18)))}}
   {const m=kasten(x,d,345,412,1080,1700,14,30);if(m>.01)y+=m*nat*kissen(x,d,10,2.6)}}
  // Wall zwischen Park und Gratabfahrt: Wellen mit Lücken, von beiden Seiten zum Quersprung
  {const q=(x-157)/12;if(q*q<6)y+=6.2*Math.exp(-q*q)*glatt((d-240)/60)*glatt((1360-d)/60)*glatt(.35+1.5*Math.sin(d/38))}
  {const m=dorfM(x,d);if(m>0)y+=m*dorfY(d)}
  if(ax>370){const e=Math.min(ax-370,130);y+=e*e*.0095*(.5+.95*vnoise(x/50,d/110+2))}if(d<10)y+=Math.min(10-d,40)*1.4;if(d>2180)y+=(d-2180)*SL*glatt((d-2180)/60);return y};
 const Y=(x,d,ohne)=>{let y=roh(x,d)+tisch(x,d);
  for(const p of WELTEN.oshred.pipes)if(d>p.a-30&&d<p.b+30){const ax=Math.abs(x-p.x);if(ax<p.R+24){const g=(1-glatt((ax-p.R-9)/15))*glatt((d-p.a+30)/30)*(1-glatt((d-p.b)/30));y+=(roh(p.x,d)-y)*g}}
  y+=formY(x,d);if(!ohne){const sv=PIPES;if(OFFEN.PIR)PIPES=OFFEN.PIR;y+=pipeY(x,d);PIPES=sv}return y};
 const wald=(x,d)=>(1-korr(x,d))*(glatt((d-1780)/250)*(.25+.75*glatt((vnoise(x/80+3,d/100)-.42)*4))*(1-glatt((d-2190)/40))+.5*glatt((x-225)/40)*glatt((d-1150)/300)*glatt((vnoise(x/60+8,d/80)-.5)*5)*(1-glatt((d-2190)/40)));
 const LIFT=[['Kessellift',[-345,2215],[-345,70],'gondel'],['Parklift',[-285,1345],[-285,95],'vierer'],['Gratlift',[385,2170],[385,110],'sechser']];
 WELTEN.oshred.zonen.forEach((z,i)=>{z.p=[[0,150],[-100,700],[60,1200],[-100,1530],[0,2100]][i]});
 const PIST=[{w:206,L:[[-88,100],[-88,1375]],st:1,nach:'Firndorf'},{w:13,L:GRA,st:2,nach:'Talstation'},{w:18,L:TALA,st:0,nach:'Talstation'}];
 OW.oshred={Y:Y,praep:(x,d)=>Math.max(park(x,d),korr(x,d)),grenze:[-LX,LX,0,LEN],saum:10,kacheln:3,vmin:1.5,schub:4,schubA:1.4,dreh:1.25,radar:200,sicht:330,mitte:[0,1100],mix:0,J:J,plan:1,planM:(x,d)=>Math.round(2400+Y(x,d,1)),pisten:PIST,
  innen:(x,d)=>Math.abs(x)<LX-8&&d>6&&d<LEN-10,tal:(x,d)=>d>2215,
  zone:(x,d)=>{let b=null,m=1e9;for(const z of WELTEN.oshred.zonen){const q=Math.abs(d-z.p[1]);if(q<m){m=q;b=z}}return b},muem:a=>a>900?a:Math.round(2400+(Y(OFFEN.px,OFFEN.pd,1)+0)*1.0),
  fernWald:(x,d)=>.85*wald(x,d),flug:t=>[150*Math.sin(t*.06),200+(t*20)%1900],
  orte:[['Slopestyle',-170,300],['Kickerlinie',-40,250],['Big Air',70,560],['Superpipe',70,1150],['Firndorf',-105,1400],['Spines',310,310],['Couloir',312,740],['Naturpipe',300,1120],['Talhütte',0,2230]],
  radarZ(G,f,k){G.lineJoin='round';for(const [L,c] of [[GRA,'rgba(20,20,20,.8)'],[TALA,'rgba(40,110,220,.85)']]){G.strokeStyle=c;G.lineWidth=3.4*k;G.beginPath();L.forEach((p,i)=>{const q=f(p[0],p[1]);if(i)G.lineTo(q[0],q[1]);else G.moveTo(q[0],q[1])});G.stroke()}G.fillStyle='rgba(40,110,220,.75)';for(const j of J){const q=f(j.x,j.d);G.beginPath();G.arc(q[0],q[1],(j.w>10?3.4:2.4)*k,0,6.3);G.fill()}G.strokeStyle='rgba(60,60,60,.6)';G.lineWidth=1.2*k;for(const l of LIFT){const a=f(l[1][0],l[1][1]),b=f(l[2][0],l[2][1]);G.beginPath();G.moveTo(a[0],a[1]);G.lineTo(b[0],b[1]);G.stroke()}},
  bau(H){const {kick,rail,O,r}=H,PFK={knick:[[0,1.15],[.42,1.15],[.58,.55],[1,.55]],dfd:[[0,1.35],[.3,.95],[.7,.95],[1,.45]],kanone:[[0,.3],[1,1.75]]};
   // Tische: der Kicker steht auf dem Podest, seine Kante am Anfang des Tisches. Daneben Fahnen und farbige Kanten
   for(const j of J){const o=kick(j.k,j.x,j.d-j.dep,j.w-1.5,0,-1);o.ro=0;for(const s of [-1,1])O({t:'fahne',x:j.x+s*(j.w+2.2),d:j.d-2,k:J.indexOf(j),h:j.w>10?6:4.4,w:1})}
   // Slopestyle oben: drei Rail-Sektionen vor dem ersten Tisch, je zwei Teile zur Wahl nebeneinander
   {const R=(x,d,len,o)=>{const q=rail(x,d,len,o);q.ro=0};R(-176,215,22,{col:0,rh:.8});R(-163,217,20,{box:1,rh:.6,col:2});R(-176,300,24,{col:1,pf:PFK.knick});R(-163,302,20,{col:3,pf:PFK.kanone});R(-176,385,26,{col:0,pf:PFK.dfd});R(-163,387,20,{col:1,rb:1.8,rh:.7});
    // Jib-Linie neben den Tischen und Sidehits aussen
    const T=[{col:0,rh:.8},{col:1,pf:PFK.knick},{box:1,rh:.6,col:2},{col:3,pf:PFK.kanone},{col:0,pf:PFK.dfd},{col:1,rb:1.8,rh:.7}];for(let i=0;i<11;i++)R(-108,250+i*84,[20,24,22,18,26,20][i%6],T[i%6]);
    for(let i=0;i<9;i++){const o=kick(i%2?'pop':'s',-232,330+i*100,5,0,-1);o.ro=-.5}for(let i=0;i<7;i++){const o=kick(i%2?'s':'pop',22,400+i*110,5,0,-1);o.ro=(i%2?1:-1)*.5}
    // Firndorf: an jeder Treppe links ein Handlauf, rechts eine Hubba, in der Mitte ein kleiner Kicker für den Treppengap. Auf den flachen Stücken Bänke und Kanten
    let n=0;for(const gx of GASSE)for(let k=0;k<5;k++,n++){const d=D0+k*ZL;R(gx-6.2,d+38.5,13,{col:[0,3,1][n%3],rh:.95});R(gx+6.2,d+38.5,12,{box:1,rh:.75,col:[2,0][n%2]});if(n%5===2)R(gx,d+37,16,{col:1,rb:1.8,rh:.9});else{const o=kick('pop',gx,d+30,3,0,-1);o.ro=0}
     R(gx+(n%2?-8.6:8.6),d+9,9,{box:1,rh:.5,col:n%4});if(n%2)R(gx+(n%4>1?2.5:-2.5),d+8,13,T[(n*2+1)%6]);else O({t:'bonk',x:gx+3,d:d+14,h:1.4,k:n%3,r:0})}}
   // Häuser des Dorfs: drei Reihen, die Fronten zu den Gassen. Nur was fest ist, steht als Block für die Kollision da
   {const L=OW.oshred.dorf=[],Hs=(m,x,d,ro,b,tf,h,s,f)=>{L.push({m,x,d,ro,f:f||'#ffffff',s:s||1,tief:1,schnee:1});O({t:'bau',x,d,b,tf,h:h,k:1,ro:0,leer:1,w:1})};
    const AR=[['altbau',14,12.6,17,1],['maiensaess',11.5,12,9,1.25],['ladenhaus',16.4,13,15,1],['maiensaess',11.5,12,9,1.35]],FB=['#ffffff','#f3dfb8','#dfe6da','#e8cdbd'],FM=['#ffffff','#e8dccb','#d9d2c8'];let n=0;
    // je Gasse zwei Häuserzeilen, 24 m auseinander, die Fronten zueinander; aussen Durchgänge zum Park
    for(const gx of GASSE)for(const sd of [-1,1])for(let k=0;k<5;k++)for(const t of [9.5,27,52]){n++;const a=t>40?AR[1+n%2*2]:AR[(n+k+(sd>0?1:0))%4];if(t>40&&n%4===0)continue;Hs(a[0],gx+sd*(12.4+a[2]/2),D0+k*ZL+t,sd*Math.PI/2,a[1],a[2],a[3],a[4],a[0]==='maiensaess'?FM[n%3]:FB[n%4])}
    for(const gx of GASSE)for(let k=0;k<5;k++){const d=D0+k*ZL;for(const s of [-1,1])O({t:'lampe',x:gx+s*10.8,d:d+(s>0?19:1.5),r:.3,w:1});L.push({m:k%2?'velos':'bank',x:gx+10.8,d:d+35.5,ro:-Math.PI/2,f:'#ffffff',s:1},{m:'kuebel',x:gx-11,d:d+18.6,ro:0,f:'#ffffff',s:1.2})}
    O({t:'tor',x:GASSE[0],d:D0-8,b:23,s:'FIRNDORF',f:'#d8321e',w:1});O({t:'tor',x:GASSE[1],d:D0-8,b:23,s:'FIRNDORF',f:'#1d6fd6',w:1});
    L.push({m:'pistenfahrzeug',x:-262,d:140,ro:.4,f:'#c8321f',s:1},{m:'pistenfahrzeug',x:112,d:1420,ro:2.4,f:'#e0a020',s:1});for(let d=300;d<1300;d+=190)L.push({m:'schneekanone',x:128,d,ro:-1.2,f:'#ffffff',s:1})}
   // freies Gelände rechts: Windlippen, Baumstämme, Felsen
   for(let i=0,n=0;i<260&&n<26;i++){const x=228+r()*150,d=200+r()*1560;if(korr(x,d)>.02||korr(x,d+25)>.02||(d>290&&d<620)||(d>720&&d<1020)||(d>1090&&d<1650&&Math.abs(x-MUL(d))<26))continue;const o=kick(['s','m','m','l','pop'][n%5],x,d,5.5,1,-1);o.ro=(r()-.5)*.5;n++}
   for(let i=0;i<7;i++){const d=1160+i*68,s=i%2?1:-1,o=kick(i%3?'pop':'s',MUL(d)+s*11.5,d,4,1,-1);o.ro=Math.atan((MUL(d+10)-MUL(d-10))/20)+s*.42}
   for(let i=0,n=0;i<90&&n<10;i++){const x=180+r()*190,d=1650+r()*450;if(korr(x,d)>.02||korr(x,d+22)>.02)continue;const o=rail(x,d,14+r()*8,{holz:1,rh:.6,col:0});o.ro=(r()-.5)*.6;n++}
   for(let i=0;i<1100;i++){const x=222+r()*192,d=200+r()*1750,cou=d>745&&d<1000&&Math.abs(Math.abs(x-COU(d))-20)<6;if(korr(x,d)>.01||Math.abs(x-385)<7||(d>1090&&d<1660&&Math.abs(x-MUL(d))<27)||!(cou&&r()<.6||vnoise(x/40+d,3)>.6&&r()<.35))continue;O({t:'fels',x:x,d:d,s:.8+r()*1.8})}
   // Lifte: durchgehendes Seil, Stützen, Stationen
   OW.oshred.lifte=[];for(const [nm,a,b,art] of LIFT){const len=Math.hypot(b[0]-a[0],b[1]-a[1]),ro=Math.atan2(b[0]-a[0],b[1]-a[1]),l=bahnBau({n:nm,a:a,b:b,len:len,ro:ro,art:art},Y,(x,d)=>Math.abs(tisch(x,d))>.1?2:0);OW.oshred.lifte.push(l);for(const m of l.masten)O({t:'mast',x:m.x,d:m.d,w:1,leer:1});
    O({t:'bergst',x:a[0],d:a[1],g:1,ro:ro,f:'#d8321e',w:1});O({t:'bergst',x:b[0],d:b[1],g:1,ro:ro+Math.PI,f:'#1d6fd6',w:1})}
   O({t:'tor',x:-88,d:104,b:30,s:'FIRNKESSEL PARK',f:'#e8642c',w:1});O({t:'tor',x:70,d:1138,b:26,s:'SUPERPIPE',f:'#1d9ae8',w:1});O({t:'kreuz',x:200,d:22,w:1});for(const x of [-330,-300,260,300,350])O({t:'verbau',x,d:26+Math.abs(x)%17,ro:0,n:4,w:1});
   O({t:'huette',x:0,d:2262,s:1.2});O({t:'huette',x:-60,d:40,s:.9});O({t:'leute',x:100,d:700,n:8,k:2,ro:0});O({t:'leute',x:-140,d:1110,n:6,k:4,ro:0});O({t:'leute',x:92,d:1210,n:9,k:1,ro:0});
   OW.oshred.stangen=pisteStangen(PIST,24,(x,d)=>!(x<-150&&d<115));OW.oshred.tafeln=pisteTafeln(PIST,OW.oshred.orte);
   for(let d=1100;d<2250;d+=12)for(let x=-405;x<=405;x+=12){const X=x+(r()-.5)*11,D=d+(r()-.5)*11;if(OW.oshred.lifte.some(l=>D>l.b[1]-10&&D<l.a[1]+10&&Math.abs(X-l.a[0])<11)||D>1090&&D<1660&&Math.abs(X-MUL(D))<25)continue;if(r()<wald(X,D)*.6)O({t:'baum',x:X,d:D,s:.8+r()*.9,k:Math.floor(r()*3)})}}};}

// Kippen lesen (28.12., 13:07): Gleitschirm, Flusswelle und Lift rechnen ohne den Fahr-Motor, darum kam das Kippen von Brett und Handy dort nie an (nur der Daumen). Gleiche Rechnung wie im Motor
function tiltLes(dt){let raw=CFG.hand===1?(q=>Math.sign(q)*Math.pow(Math.abs(q),1.25))(klem((typeof HAND!=='undefined'?HAND.deg||0:0)/24,-1,1)):CFG.hand===2?0:klem(steerDeg()/CFG.fine,-1,1);if(Math.abs(raw)<.04)raw=0;tiltSm+=(raw-tiltSm)*Math.min(1,dt*CFG.lag*(CFG.gef||.7))}
// Gleitschirm-Akro (Nero 28.12., 13:17; Tricks nach der Trickliste der Akro-Szene: Wingover, SAT, Helikopter, Misty Flip, Looping, Tumbling, Infinity Tumbling, dazu die Verbindungen Joker und Esfera)
// Knöpfe: Grab = Wingover, Dreh = SAT (gebremst: Helikopter), Flip = Looping (nochmals: Tumbling, dann Infinity Tumbling), Sprung = Misty Flip.
// Auf dem Brett zählt das Klatschen: neutral Misty Flip, seitlich gekippt SAT, nach hinten Helikopter, nach vorn oder schnell doppelt Looping. Nochmals drücken oder klatschen hängt eine Umdrehung an
const FLT={Looping:{D:1.8,art:'l',sink:4.5,p:400},Tumbling:{D:2.9,art:'l',sink:4.5,p:400,rev:2},SAT:{D:1.25,art:'s',sink:5,p:150},Helikopter:{D:1.6,art:'h',sink:3.2,p:220},Wingover:{D:2.4,art:'w',sink:1.5,p:80},'Misty Flip':{D:1.3,art:'m',sink:3,p:300}};
function flAkro(k,r){const s=S;if(!s||!s.fl||mode!=='play'||s.count>0)return;const F=s.fl,t=klem(tiltSm*(CFG.hand?1:CFG.inv)+keyTilt,-1,1),p=klem(pressDeg()/13,-1,1),a=F.ak;let brems=0;
 if(k==='sprung'){const q=s.t-(F.klT===undefined?-9:F.klT)<.33;F.klT=s.t;F.klN=q?(F.klN||1)+1:1;
  // Rhythmus: der erste Klatscher startet schon einen Trick; ein schneller zweiter oder dritter ersetzt ihn durch den gewählten
  if(q&&(!a||a.t<.75)&&(F.hg||0)>=70){const nm=F.klN>=3?CFG.ft||'Tumbling':CFG.fd||'Looping',T=FLT[nm];if(T){F.ak=Object.assign({n:nm,r:(F.b||0)<0?-1:1,t:0,rev:1},T);sfx('kick');return}}
  if(a)k=/Loop|Tumbl/.test(a.n)?'flip':'dreh';else if(q||p>.5)k='flip';else if(p<-.5){k='dreh';brems=1}else if(Math.abs(t)>.5){k='dreh';r=Math.sign(t)}else k='misty'}
 if(a){if(k==='flip'&&/Loop|Tumbl/.test(a.n)){a.n=a.n==='Looping'?'Tumbling':'Infinity Tumbling';a.D+=1.1;a.rev++;sfx('kick')}else if(k==='dreh'&&(a.n==='SAT'||a.n==='Helikopter')){a.D+=a.n==='SAT'?1.25:1.6;a.rev++;sfx('kick')}return}
 if((F.hg||0)<70){toast('Zu tief für Akro');return}
 const heli=k==='dreh'&&(p<-.4||brems),ri=r||((F.b||0)<0?-1:1);
 F.ak=k==='grab'?{n:'Wingover',D:2.4,art:'w',sink:1.5,p:80,r:ri}:k==='misty'?{n:'Misty Flip',D:1.3,art:'m',sink:3,p:300,r:t<0?-1:1}:k==='flip'?{n:'Looping',D:1.8,art:'l',sink:4.5,p:400,r:1}:heli?{n:'Helikopter',D:1.6,art:'h',sink:3.2,p:220,r:ri}:{n:'SAT',D:1.25,art:'s',sink:5,p:150,r:ri};
 F.ak.t=0;F.ak.rev=1;sfx('kick')}
// ================= Gleitschirm (neue Sportart, Wunsch Nero 27.12.2026) =================
// Eigene, einfache Flugrechnung statt des Fahr-Motors: Vorwärtsfahrt, Sinken, Kurven über die Schräglage, Thermik und Hangaufwind. Die Welt und der mitdrehende Rahmen sind dieselben wie bei den anderen offenen Welten
{const LX=700,LEN=2600,LP=[80,2250]; // Landeplatz
 const Y=(x,d)=>{const ax=Math.abs(x),tal=1-Math.exp(-Math.pow((x-60*Math.sin(d/500))/330,2));let y=620*Math.exp(-Math.pow(d/1500,2))*(.45+.55*tal)+210*tal*(1-glatt((d-2300)/500))-d*.02;
  y+=(vnoise(x/300+2,d/340)-.5)*90*tal+(vnoise(x/90+5,d/110)-.5)*22*(.3+.7*tal)+(vnoise(x/28,d/33)-.5)*4*tal;
  y+=120*Math.exp(-(x*x+d*d)/(260*260));                                             // Startgipfel
  const q=Math.hypot(x-LP[0],d-LP[1]);y*=1-.92*Math.exp(-q*q/(240*240));if(d<8)y+=(8-d)*1.2;return y};
 const wald=(x,d)=>{const h=Y(x,d);return glatt((330-h)/90)*(.3+.7*glatt((vnoise(x/85+3,d/95)-.4)*4))*glatt((Math.hypot(x-LP[0],d-LP[1])-70)/40)};
 const TH=[[-120,520,115,4.2],[170,900,125,4.4],[-60,1300,120,4.0],[260,1650,130,4.2],[-230,1900,115,3.8],[420,420,110,4.0]];  // Thermik: Ort, Radius, Steigen in m/s
 const RINGE={1:[[20,230,-18],[-70,480,-40],[-120,700,-20],[10,930,-55],[170,1080,-30],[110,1330,-60],[-50,1500,-45],[40,1740,-70],[160,1940,-60],[110,2110,-45]],2:[[150,260,-12],[300,470,-25],[410,700,-30],[440,960,-40],[400,1240,-50],[330,1500,-60]]};
 const WENDE=[[-230,1900],[-60,1300],[260,1650]]; // Streckenflug: talaus, zurück talauf, quer, dann landen. Ohne Aufdrehen reicht die Höhe nicht
 OW.oflug={flieg:1,Y:Y,grenze:[-LX,LX,0,LEN],saum:10,kacheln:3,radar:260,sicht:520,mitte:[0,1300],TH:TH,LP:LP,WINDX:1.6,LEE:.22,BASIS:540,thSt:(i,t)=>.8+.2*Math.sin(t/38+i*1.7),WENDE:WENDE,
  boden:(x,d)=>{const q=Math.hypot(x-LP[0],d-LP[1]),f=q<9?1:q<26&&q>22?1:0;return[1-f,0,0,f]},
  fernWald:(x,d)=>.8*wald(x,d),flug:t=>[150*Math.sin(t*.07),300+(t*25)%1900],
  radarZ(G,f,k){for(const t of TH){const q=f(t[0],t[1]);G.fillStyle='rgba(255,255,255,.55)';G.beginPath();G.arc(q[0],q[1],5*k,0,6.3);G.fill()}const q=f(LP[0],LP[1]);G.strokeStyle='#d6336c';G.lineWidth=2*k;G.beginPath();G.arc(q[0],q[1],6*k,0,6.3);G.stroke();if(OW.oflug.R)for(const o of OW.oflug.R){if(o.t!=='wende'||o.ok)continue;const w=f(o.x,o.d);G.strokeStyle='#ffb020';G.lineWidth=2*k;G.beginPath();G.arc(w[0],w[1],7*k,0,6.3);G.stroke();G.fillStyle='#ffb020';G.font='700 '+10*k+'px system-ui';G.textAlign='center';G.fillText(o.nr,w[0],w[1]+3.5*k)}},
  // Ringe des gewählten Levels, beim Start gesetzt: Höhe = Gleitpfad von Ring zu Ring mit etwas Reserve für die Kurven
  start(s){for(let i=OBJ.length-1;i>=0;i--)if(OBJ[i].t==='ring'||OBJ[i].t==='wende')OBJ.splice(i,1);const R=OW.oflug.R=[];if(s.E.ringe===3){WENDE.forEach((p,i)=>{const o={t:'wende',x:p[0],d:p[1],nr:i+1,i:900100+i};R.push(o);OBJ.push(o)});return}const L=RINGE[s.E.ringe]||[];let px=s.x,pd=s.d,h=Y(s.x,s.d)+26;
   L.forEach((p,i)=>{h-=Math.hypot(p[0]-px,p[1]-pd)*(s.E.ringe===2?.03:.088)+(s.E.ringe===2?.3:1);px=p[0];pd=p[1];const n=L[i+1]||LP,o={t:'ring',x:p[0],d:p[1],hy:Math.max(h,Y(p[0],p[1])+(s.E.ringe===2?32:16)),ro:Math.atan2(n[0]-p[0],n[1]-p[1]),i:900000+i};R.push(o);OBJ.push(o)})},
  bau(H){const {O,r}=H;
   TH.forEach((t,i)=>O({t:'thermik',x:t[0],d:t[1],R:t[2],k:i,B:540,lee:.22}));O({t:'huette',x:LP[0]+60,d:LP[1]+30,s:1});O({t:'huette',x:-30,d:20,s:.8});
   for(let d=20;d<2580;d+=15)for(let x=-680;x<=680;x+=15){const X=x+(r()-.5)*13,D=d+(r()-.5)*13;if(r()<wald(X,D)*.5)O({t:'baum',x:X,d:D,s:.9+r()*.9,k:Math.floor(r()*3)})}}};
 // Flugrechnung
 window.fliegUpd=function(s,dt){const O=OFFEN,W=O.W;if(s.count>0){const a=Math.ceil(s.count);s.count-=dt;if(Math.ceil(s.count)!==a)sfx(s.count>0?'star':'boost');s.v2=0;if(!s.fl){s.fl={v:10.5,vy:0,h0:s.y,max:0,ri:0};s.y=surf(s.x,s.d)+26;s.air=true;s.airT=.3;s.from='flug'}return}
  if(!s.fl){s.fl={v:10.5,vy:0,h0:s.y,max:0,ri:0};s.y=surf(s.x,s.d)+26}const F=s.fl;s.t+=dt;s.safe=0;tiltLes(dt);
  const t=klem(tiltSm*(CFG.hand?1:CFG.inv)+keyTilt,-1,1),p=klem(pressDeg()/13,-1,1),P=O.v2r(s.x,s.d);O.px=P[0];O.pd=P[1];
  // Fahrt und Sinken (28.12.2026): die Schräglage baut sich träge auf, leicht gebremst ist das Sinken am kleinsten, vorn schnell und mehr Sinken. Zu lange voll gebremst reisst die Strömung ab
  F.b=(F.b||0)+(t-(F.b||0))*Math.min(1,dt*2.6);const b=F.b;
  if(p<-.85)F.stT=(F.stT||0)+dt;else F.stT=Math.max(0,(F.stT||0)-dt*2);if(F.stT>1.7&&!(F.stall>0)){F.stall=1.5;F.stT=0;toast('Strömungsabriss');sfx('crash')}
  F.v+=((F.stall>0?6:10.5+4.5*Math.max(p,0)-3.5*Math.max(-p,0))-F.v)*Math.min(1,dt*1.2);let sink=1.1-.15*klem(-p/.5,0,1)+.65*b*b+1.7*Math.max(p,0)**2+.6*Math.max(-p-.6,0);if(F.stall>0){F.stall-=dt;sink+=5.5}
  // Akro läuft: mehr Sinken, weniger Fahrt; am Ende Punkte, Verbindungen geben mehr (Looping in Helikopter = Joker, SAT, Infinity, SAT = Esfera)
  if(F.ak){const a=F.ak,hg0=F.hg||99;a.t+=dt;sink+=a.sink;F.v+=(4-F.v)*Math.min(1,dt*2);const u=a.t/a.D,ein=Math.sin(Math.PI*klem(u,0,1)),um=6.2832*a.rev*u;
   F.akV=a.art==='w'?[0,0,1.25*Math.sin(6.2832*u)*a.r]:a.art==='s'?[0,a.r*um,a.r*.95*Math.min(1,ein*3)]:a.art==='h'?[-.25*Math.min(1,ein*3),a.r*um,0]:a.art==='m'?[-.9*ein,a.r*6.2832*u,0]:[um,0,0];
   if(hg0<22){toast('Zu tief, abgebrochen');F.ak=null;F.akV=null}
   else if(a.t>=a.D){const pk=Math.round(a.p*(a.n==='Infinity Tumbling'?a.rev*.8:a.n==='Tumbling'?1.5:a.rev)),H=F.hist=F.hist||[],v=H.length&&s.t-a.D-H[H.length-1][1]<1.2?H[H.length-1][0]:'',w=v&&H.length>1?H[H.length-2][0]:'';let nm=a.n+(a.rev>1&&!/Tumbl/.test(a.n)?' ×'+a.rev:''),bon=0;
    if(v==='Looping'&&a.n==='Helikopter'){nm='Joker';bon=500}else if(w==='SAT'&&/Tumbl/.test(v)&&a.n==='SAT'){nm='Esfera';bon=1200}else if(v){F.kb=(F.kb||1)+1;bon=Math.round(pk*.5*(F.kb-1));nm+=' (Kombo ×'+F.kb+')'}else F.kb=1;
    H.push([a.n,s.t]);s.score+=pk+bon;(s.pl=s.pl||[]).push([nm,pk+bon,s.t]);toast(nm+' +'+(pk+bon));sfx('trick');F.ak=null;F.akV=null}}
  // Thermik: der Kern lehnt sich mit der Höhe in den Wind, pulsiert langsam, ist unten schmal und oben breit; am Rand sinkt es leicht, unter der Wolke läuft sie aus. Sie dreht sanft
  const g=W.Y(P[0],P[1]),hg=s.y-g,wind=s.E.ringe===1||s.E.ringe===2?0:W.WINDX;let auf=0,wx=wind,wd=0;
  const ruhig=s.E.ringe===1||s.E.ringe===2;W.TH.forEach((q,i)=>{const fu=W.Y(q[0],q[1]),h0=s.y-fu,hr=Math.max(0,h0);const cx=q[0]+(ruhig?0:W.LEE*hr),R=q[2]*(ruhig?1:.72+.5*klem(hr/W.BASIS,0,1)),ex=P[0]-cx,ed=P[1]-q[1],r=Math.hypot(ex,ed)/R;if(r>2.2)return;
   const st=(ruhig?1:1.2*W.thSt(i,s.t)*(s.E.id==='fl4'?.65+.5*Math.sin(s.t/70+i*2.1):1))*q[3]*(s.E.ringe===1?.35:1),oben=klem((W.BASIS-h0)/70,0,1),kern=Math.exp(-r*r*1.6);auf+=st*(kern-(ruhig?0:.15*Math.exp(-Math.pow((r-1.3)/.3,2))))*(ruhig?1:klem(hg/25,0,1))*oben+(ruhig?0:.25*Math.sin(s.t*3.1+i*2)*Math.exp(-Math.pow((r-1)/.3,2))*oben);
   const dr=1.1*st/q[3]*kern*r*2;wx+=-ed/(r*R+1)*dr;wd+=ex/(r*R+1)*dr;
   if(r<.8&&hr>W.BASIS-22&&!(F.wb&&F.wb[i])){(F.wb=F.wb||{})[i]=1;s.score+=150;toast('Wolkenbasis erreicht +150');sfx('star')}});
  // Hangaufwind (Wind aus Westen, also in +x)
  {const gx=(W.Y(P[0]+12,P[1])-W.Y(P[0]-12,P[1]))/24;auf+=klem(gx*5.5*Math.sign(W.WINDX||1),0,3.2)*klem(1-hg/110,0,1);if(W.HANG){const gd=(W.Y(P[0],P[1]-12)-W.Y(P[0],P[1]+12))/24;auf+=klem(gd*3.4,0,2)*klem(1-hg/110,0,1)}}
  if(hg<5&&p<-.4)sink*=.45;                                                         // Abfangen vor dem Aufsetzen
  F.vy+=((auf-sink)-F.vy)*Math.min(1,dt*1.6);s.y+=F.vy*dt;s.d+=F.v*dt+(wx*O.s+wd*O.c)*dt;s.x+=(wx*O.c-wd*O.s)*dt;s.v=s.v2=F.v;s.vx=0;s.vy=F.vy;s.air=true;s.airT=.3;s.lean+=(b*.9-s.lean)*Math.min(1,dt*5);
  flKlapper(s,F,b,hg,ruhig,P,dt);O.rot((b*.82+(F.kl?F.kl.r*.9:0))*dt,s);F.hg=hg;F.auf=F.vy;
  // Vario: piepst beim Steigen, je stärker desto schneller und höher
  if(F.vy>.35&&CFG.vario!==0&&typeof SN!=='undefined'&&SN&&CFG.snd&&AC.state==='running'){F.vt=(F.vt||0)-dt;if(F.vt<=0){F.vt=klem(.5-.07*F.vy,.13,.5);const f=560+130*F.vy;tone(f,f*1.04,.07,.07,'sine')}}
  if(F.vy>0){F.st=(F.st||0)+F.vy*dt;if(s.E.steig&&F.st>=1){const n=Math.floor(F.st);F.st-=n;s.score+=n}}
  // Ringe
  if(W.R)for(const o of W.R){if(o.ok)continue;if(o.t==='wende'){if(Math.hypot(P[0]-o.x,P[1]-o.d)<45&&(!W.R[F.ri]||W.R[F.ri]===o)){o.ok=1;s.weg.add(o.i);F.ri++;s.score+=400;toast('Wendepunkt '+F.ri+' von '+W.R.length+' +400');sfx('star')}continue}if(Math.hypot(P[0]-o.x,P[1]-o.d)<11&&Math.abs(s.y-o.hy)<12){o.ok=1;s.weg.add(o.i);F.ri++;s.score+=250;toast('Ring '+F.ri+' von '+W.R.length);sfx('star')}}
  // Weltrand: sanft zurückdrehen
  if(P[0]<W.grenze[0]+30||P[0]>W.grenze[1]-30||P[1]<W.grenze[2]+15||P[1]>W.grenze[3]-30){const w=Math.atan2(W.mitte[0]-P[0],W.mitte[1]-P[1]);let e=w-O.th;e-=Math.round(e/6.2832)*6.2832;O.rot(klem(e,-1.5*dt,1.5*dt),s)}
  // Boden: jede Berührung beendet den Flug
  const g2=bergY(s.x,s.d);let baum=false;if(hg<14)inDerNaehe(s.d,o=>{if(o.t==='baum'&&Math.hypot(o.x-s.x,o.d-s.d)<1.6*(o.s||1)&&s.y<g2+7*(o.s||1))baum=true});
  if(s.y<=g2+.5||baum){s.y=Math.max(s.y,g2);s.air=false;const q=Math.hypot(P[0]-W.LP[0],P[1]-W.LP[1]);
   if(baum){toast('Im Baum gelandet')}else if(q<26&&F.vy>-3.2){const pk=Math.round(q<9?1000:1000-(q-9)*45);s.score+=pk;toast(q<9?'Punktlandung! +1000':'Gelandet, '+Math.round(q)+' m neben der Mitte +'+pk)}else if(F.vy>-3.2){s.score+=100;toast('Aussenlandung +100')}else toast('Hart aufgesetzt');
   return fertig()}
  if(s.E.zeitO&&s.t>=s.E.zeitO){toast('Zeit um');return fertig()}};
 {const u0=upd;upd=function(dt){if(OFFEN.an&&S&&S.offen){if(OFFEN.W.flieg)return fliegUpd(S,dt);if(OFFEN.W.surf)return welleUpd(S,dt)}return u0(dt)}}
 {const r0=offenRadar;offenRadar=function(k){r0(k);const s=S;if(OFFEN.W.flieg&&s&&s.fl){const x0=Math.max(18*k,window.RANDL||0),y0=(8+(CFG.hand?112:150)+(s.E.med?38:14))*k;g.font='700 '+13*k+'px system-ui,sans-serif';g.textAlign='left';g.fillStyle='#fff';g.strokeStyle='rgba(10,20,40,.7)';g.lineWidth=3*k;const tx=Math.round(s.fl.hg||0)+' m über Grund · '+((s.fl.auf||0)>=0?'+':'')+(s.fl.auf||0).toFixed(1)+' m/s';g.strokeText(tx,x0,y0);g.fillText(tx,x0,y0)}}}}

// ================= Flusssurfen: stehende Welle =================
// Der Fahrer bleibt am Ort, das Wasser kommt ihm entgegen (d zeigt flussaufwärts). Eigene kleine Rechnung: quer fahren, auf der Wellenflanke vor und zurück, Wenden an den Rändern
const surfWelt=(id,o)=>{const DC=38,L=o.L,H=o.H,B=o.B/2,FB=o.frei?o.frei/2:B; // Kamm, Länge der Flanke, Höhe, halbe Breite der Welle; frei = Breite des Flusses, wenn die Welle mitten im offenen Fluss steht
 const wl=d=>d<DC-3?-.25:d<DC?-.25+(H+.25)*glatt((d-DC+3)/3):d<DC+L?H*(.5+.5*Math.cos(Math.PI*(d-DC)/L)):Math.min(.5,(d-DC-L)*.02),fl=d=>d<DC?-.25:Math.min(.1,-.25+(d-DC)*.04);
 const wx=(x,d)=>{if(!o.frei)return wl(d);const g=glatt((Math.abs(x)-B)/3.5);return wl(d)*(1-g)+fl(d)*g};
 OW[id]={surf:{DC:DC,L:L,H:H,B:B,frei:o.frei?1:0},ohneSeil:1,grund:wl,grenze:[-(FB+34),FB+34,0,90],saum:o.saum||70,kacheln:2,radar:30,sicht:o.sicht||200,mitte:[0,45],
  wstep:.5,wasserM:(x,d)=>wx(x,d)+.05,Y:(x,d)=>{const ax=Math.abs(x);if(o.insel){const q=Math.hypot((x-o.insel[0])/o.insel[2],(d-o.insel[1])/o.insel[3]);if(q<1)return wx(x,d)-.6+(1.4+.5*vnoise(x/2,d/2))*glatt((1-q)*2.2)}return ax<FB-.4?wx(x,d)-.6:(wx(x,d)-.6)*(1-glatt((ax-FB+.4)/.5))+(o.mauer||1.4)*glatt((ax-FB+.4)/.8)+Math.max(0,ax-FB-3)*(o.hang||.04)},
  boden:(x,d)=>{let g=glatt((Math.abs(x)-FB+.3)/.6);if(o.insel){const q=Math.hypot((x-o.insel[0])/o.insel[2],(d-o.insel[1])/o.insel[3]);if(q<1)g=Math.max(g,glatt((1-q)*3))}return o.boden?o.boden(x,d,g):[g,0,0,1-g]},wasser:(x,d)=>Math.abs(x)<FB?wx(x,d)+.05:-1e9,ufer:d=>FB,
  flug:t=>[4*Math.sin(t*.3),30+8*Math.sin(t*.2)],bau(H2){o.deko(H2,B,DC,FB)}}};
// Pumpen auf der Welle: Gewicht im Takt vor und zurück oder tief und hoch. Jeder Wechsel gibt Schwung (Testlauf: gemessen schwingt das Brett dabei 6 bis 12 Grad in der Sekunde)
window.wellePump=function(s,F,dt){const r=AUS.roh&&!CFG.hand?AUS.roh():pressDeg();F.pl=F.pl===undefined?r:F.pl+(r-F.pl)*Math.min(1,dt*1.3);const h=r-F.pl,sg=h>3?1:h<-3?-1:0;F.pt=(F.pt||0)+dt;F.bob=(F.bob||0)*Math.max(0,1-dt*4);if(sg&&sg!==F.ps2){if(F.ps2&&F.pt>.16&&F.pt<1.5&&!F.luft){F.pn=(F.pn||0)+1;F.E=Math.min(1.2,F.E+.15);F.vx*=1.07;F.bob=1;s.sq=Math.max(s.sq||0,.3);if(F.pn%4===0){s.score+=20;toast('Gepumpt +20');sfx('kick')}}else F.pn=0;F.ps2=sg;F.pt=0}if(F.pt>2)F.pn=0};
// Fassung zwei (Runde 74, Nero 29.12., 15:41: «dass es wirklich Riversurfen entspricht»). Kräfte statt fester Bahn:
// Hangabtrieb zieht ihn die Wellenflanke hinunter (flussaufwärts), der Wasserwiderstand zieht ihn hinauf zum Kamm. Wo beide gleich sind, steht er still. Unter der steilsten Stelle fängt ihn die Welle selbst, darüber wird er über den Kamm gespült
// Schräg gestellt drückt das Wasser gegen die Kante und schiebt ihn quer (wie eine Fähre am Seil). Geradeaus steht er sicher, verliert aber Schwung (F.E), der Widerstand wächst, bis ihn die Welle nicht mehr hält. Bögen und Pumpen geben Schwung
// Recherche: Gleichgewicht aus Hangabtrieb und Strömung (apluse.de, Patente US 5628584 und 5899633 zu stehenden Wellen), Gewicht vorn = ins Tal, zu viel = Nase taucht ein, Schwung aus grossen Bögen (blue-tomato.com)
window.welleUpd=function(s,dt){const W=OFFEN.W,Q=W.surf,mid=Q.DC+Q.L*.62,G=9.81,neuF=()=>({vx:0,ud:0,th:0,om:0,ri:0,ko:0,ps:psi(),y0:psi(),rt:0,sv:0,svT:0,st:0,E:.85,tr:0,sp:0});
 if(s.count>0){const a=Math.ceil(s.count);s.count-=dt;if(Math.ceil(s.count)!==a)sfx(s.count>0?'star':'boost');s.v2=0;if(!s.sf)s.sf=neuF();s.sf.ps=s.sf.y0=psi();s.sf.ud=s.sf.th=s.sf.om=s.sf.sp=0;s.dw=0;s.x+=(0-s.x)*Math.min(1,dt*4);s.d+=(mid-s.d)*Math.min(1,dt*4);s.y=W.wasser(s.x,s.d);s.air=false;return}
 const F=s.sf||(s.sf=neuF());s.t+=dt;OFFEN.px=s.x;OFFEN.pd=s.d;s.safe=0;tiltLes(dt);
 const t=klem(tiltSm*(CFG.hand?1:CFG.inv*1.45)+keyTilt,-1,1),p=klem(pressDeg()/(CFG.hand?12:8),-1,1);wellePump(s,F,dt);
 const FS=r=>r*(CFG.foot===1?1:-1)>0?'Frontside ':'Backside ',ho=()=>klem(1-(s.d-Q.DC)/Q.L,0,1); // regular nach rechts = Gesicht zur Welle
 // Brett drehen: langsam gedreht ist Lenken, schnell gedreht ist der Trick (Shuvit). Zügig ganz herum mit dem Körper ist ein 360 auf der Fläche
 const q=psi();let dq=q-F.ps;dq-=Math.round(dq/360)*360;F.ps=q;F.rt+=(dq/Math.max(dt,.004)-F.rt)*Math.min(1,dt*20);
 if(Math.abs(F.rt)>300){F.sv+=dq;F.svT=.16;F.lg=0}else if(F.svT>0){F.sv+=dq;F.svT-=dt;if(F.svT<=0){const a=Math.abs(F.sv);if(a>=125){const n=a>=285?360:180,j=F.luft>0||F.lz>0,pk=n===360?(j?520:360):(j?270:180),fs=FS(F.sv);s.score+=pk;F.tr++;F.ko++;toast((j?(n===360?fs+'Air Reverse 360':fs+'Pop Shuvit'):fs+'Shuvit'+(n===360?' 360':''))+' +'+pk);sfx('star');F.E=Math.min(1.15,F.E+.1);F.sp=Math.max(F.sp,.8)}F.y0+=Math.round(F.sv/180)*180;F.sv=0}}
 else{if(Math.abs(F.rt)>95)F.lg=(F.lg||0)+dq;else if(F.lg)F.lg*=Math.max(0,1-dt*3);if(Math.abs(F.lg||0)>320){const pk=300;s.score+=pk;F.tr++;F.ko++;toast(FS(F.lg)+'360 Reverse +'+pk);sfx('star');F.y0+=Math.sign(F.lg)*360;F.lg=0;F.sp=1}}
 let yl=q-F.y0;yl-=Math.round(yl/180)*180;const im=F.svT>0||Math.abs(F.lg||0)>70;
 // Richtung des Bretts zur Strömung: Kippen legt die Kante, Drehen stellt das Brett. An der Mauer nimmt er von selbst etwas zurück
 const rd=Math.abs(s.x)/Q.B;let zi=klem(t*52+(im?0:klem(yl,-66,66)),-72,72);if(rd>.72&&zi*s.x>0)zi*=klem((1.02-rd)/.3,0,1);
 const th0=F.th;if(!F.luft)F.th+=klem((zi-F.th)*5.2,-330,330)*dt;const om=(F.th-th0)/Math.max(dt,.004);F.om+=(om-F.om)*Math.min(1,dt*14);
 const th=F.th*Math.PI/180,sn=Math.sin(th),cs=Math.cos(th),hg=e=>W.grund(e),sl=-(hg(s.d+.12)-hg(s.d-.12))/.24,Wt=Math.sqrt(Math.max(4,20*Q.H+9-2*G*(hg(s.d)-hg(Q.DC+Q.L)))),Wm=Math.sqrt(10*Q.H+9),sm=Math.PI*Q.H/2/Q.L;
 const quer=glatt((Math.abs(F.th)-50)/20),rx=F.vx,ry=F.ud+Wt,rl=rx*sn+ry*cs,rn=rx*cs-ry*sn;
 if(!F.luft){// Widerstand längs (gleitet er schlecht, wächst er), Kante quer, quer gestellt bremst die ganze Brettfläche
  const c=.56*G*sm/(Wm*Wm)*(1+1.15*Math.max(-.15,1-F.E))*(p>0?1-.42*p:1-1.0*p)*(im?1.35:1),kn=(4.2-3.5*quer)*(im?.35:1),dl=c*Wm*rl,br=quer*.42*Math.abs(rn);
  const ax=-dl*sn-kn*rn*cs-br*rx,ad=G*sl/(1+sl*sl)-dl*cs+kn*rn*sn*.5-br*ry*.55+Math.max(0,p)*.9-F.ud*1.1;
  F.vx+=ax*dt;F.ud+=ad*dt;F.vx=klem(F.vx,-7,7);F.ud=klem(F.ud,-4,4);
  // Schwung: geradeaus und beim Bremsen geht er verloren, im Bogen kommt er
  F.E=klem(F.E+(.13*Math.min(1,Math.abs(F.vx)/3.2)-.05-.2*quer-.05*Math.max(0,-p))*dt,.1,1.15);
  // Gischt von der Kante: je mehr Druck und je schneller die Drehung, desto mehr
  const sz=klem(Math.abs(F.om)*Math.abs(rl)/1100,0,1.3)+.25*quer;F.sp=Math.max(F.sp-dt*2.6,sz);F.spR=Math.sign(F.om)||1}
 s.x+=F.vx*dt;s.d+=F.ud*dt;
 // Quer gerutscht und wieder gerade gezogen: Tail Slide. Zu lang quer = über die Welle
 if(quer>.5&&!im&&!F.luft&&Math.abs(F.vx)>1){F.sl=(F.sl||0)+dt;s.rutsch=.12}else if(F.sl>0&&quer<.2){if(F.sl>.3){const pk=Math.round(80+110*Math.min(1.3,F.sl));s.score+=pk;F.tr++;F.ko++;F.E=Math.min(1.15,F.E+.18);toast(FS(F.lr||1)+'Tail Slide +'+pk);sfx('star')}F.sl=0}
 if(ho()>.8&&F.ud<-.15&&!F.luft&&!(F.wT>s.t)){F.wT=s.t+3;toast(quer>.4?'Brett gerade und nach vorn!':'Gewicht nach vorn!')}
 // Manöver: gewertet wird der Richtungswechsel, nach Höhe auf der Welle und Wucht
 F.wu=Math.max((F.wu||0)*Math.exp(-dt*2.2),Math.abs(F.om)/330);const rv=Math.abs(F.vx)>.5?Math.sign(F.vx):0;
 if(rv&&F.lr&&rv!==F.lr){if(F.vmax>2.2){const h=F.hm||ho(),hart=F.wu>.46,n=h>.6?(hart?'Snap':'Off the Lip'):h>.34?'Cutback':'Bottom Turn',pk=Math.round(((h>.6?130:h>.34?90:60)*(hart?1.5:1)+18*Math.min(F.ko,6))/5)*5;F.ko++;F.ri++;F.koT=s.t+5;F.E=Math.min(1.15,F.E+.12);s.score+=pk;if(hart)F.sp=1.4;if(h>.5)F.ud+=1.1*h;toast((hart&&h<=.6?'Harter ':'')+FS(F.lr)+n+(F.ko>1?' ×'+F.ko:'')+' +'+pk);sfx('star')}else F.ko=0;F.vmax=0;F.hm=0}if(rv)F.lr=rv;F.vmax=Math.max(F.vmax||0,Math.abs(F.vx));F.hm=Math.max((F.hm||0)*Math.exp(-dt*.9),ho());if(F.ko&&F.koT&&s.t>F.koT&&s.t-F.koT<dt*2)F.ko=0;
 // Sprung: Klatschen oder Ruck. Kurz danach zählt eine schnelle Drehung als gesprungen
 if(s.pop&&!F.luft){F.luft=1.2;s.pop=0;F.vy=2.5+.5*Math.min(1,F.E)+(ho()>.6?1.1:0);F.oh=ho();F.sp=Math.max(F.sp,.7);if(F.pend){const k=F.pend;F.pend=0;welleTrick(k,F.pendR)}}if(F.lz>0)F.lz-=dt;
 if(s.bf){s.bf.t+=dt;if(s.bf.t>=s.bf.D){s.bf=null;if(F.luft>0||F.lz>0){s.score+=260;F.tr++;toast('Pop Shuvit +260');sfx('star')}}}
 if(F.luft){F.luft-=dt;F.h=(F.h||0)+F.vy*dt;F.vy-=9.5*dt;if(F.luft<=0||F.h<=0){F.luft=0;F.h=0;F.lz=.25;const oben=F.oh>.6,gr=s.trickGrab,pk=(oben?220:90)+(gr?150:0);s.trickGrab=null;s.score+=pk;s.sq=Math.max(s.sq||0,.35);F.sp=Math.max(F.sp,.9);F.ko++;toast((oben?FS(F.lr||1)+'Air':'Ollie')+(gr?' mit '+gr:'')+' +'+pk)}}
 s.y=W.wasser(s.x,s.d)+(F.h||0);s.air=F.luft>0;s.airT=s.air?.3:0;s.v=s.v2=4.2+2*F.E;s.vx=F.vx*.55;s.dw=F.luft?s.dw||0:F.th-klem(yl,-62,62)*(im?0:1);s.lean+=(klem(zi/52,-1,1)*.95-s.lean)*Math.min(1,dt*7);s.sq=Math.max((s.sq||0)*Math.exp(-dt*5),Math.min(.5,Math.abs(F.om)/600));
 // Abgang: Mauer, hinten über den Kamm, vorn ins flache Wasser
 let ab=null;if(Q.frei){if(Math.abs(s.x)>Q.B+.8)ab='Aus der Welle gefahren'}else if(Math.abs(s.x)>Q.B-.45){s.x=Math.sign(s.x)*(Q.B-.45);if(Math.abs(F.vx)>2.4)ab='An die Mauer';F.vx=0}if(s.d<Q.DC-.2)ab='Hinten rausgespült';if(s.d>Q.DC+Q.L*.93&&p>.5&&!F.luft){F.na=(F.na||0)+dt;if(F.na>.55)ab='Nase eingetaucht'}else F.na=0;if(s.d>Q.DC+Q.L+1.6)ab='Vorn abgetaucht';
 if(ab){toast(ab);sfx('boost');F.st++;F.ko=0;F.vx=F.ud=F.th=0;F.sp=1.4;F.luft=0;F.h=0;F.E=.85;F.sl=F.na=F.lg=0;s.falls=(s.falls||0)+1;s.count=1.4}
 if(s.E.zeitO&&s.t>=s.E.zeitO){toast('Zeit um');return fertig()}};
{const baeume=(H,B,n,x0)=>{const {O,r}=H;for(let i=0;i<n;i++){const sd=i%2?1:-1;O({t:'baum',x:sd*(B+x0+r()*14),d:5+r()*80,s:.9+r()*.8,k:Math.floor(r()*3)})}},haeuser=(H,B,sd,x0,h)=>{const {O,r}=H;let d=-10;while(d<100){const w=9+r()*7;O({t:'haus',x:sd*(B+x0+w*.4),d:d+w/2,b:w,h:h+r()*5,k:Math.floor(r()*1e4),w:sd,z:2});d+=w+.5+r()*2}};
 // Umgebung nach Karte: Häuser nach echtem Grundriss, Lage und Drehung (laaxosm.js, © OpenStreetMap-Mitwirkende). dOff legt den Kartenpunkt der Welle auf die Mitte der Flanke. Im Spiel fliesst das Wasser gegen d (der Surfer schaut flussaufwärts in Richtung +d), die Karte ist darum um 180 Grad gedreht eingesetzt
 const osm=(H,id,dOff,R,ohne,um)=>{const S=SURFOSM[id];let n=0;for(const h of S.h){const [x,d,b,tf,hh,ro,nm]=h,cx=x+Math.cos(ro)*tf/2,cd=d-Math.sin(ro)*tf/2;if(Math.hypot(cx,cd)>R||(ohne&&ohne(cx,cd,h)))continue;n++;H.O({t:'bau',x:um?cx:-cx,d:um?dOff+cd:dOff-cd,b:b,tf:tf,h:hh||(6.5+(n*37)%5),k:n*3+1,ro:um?ro+Math.PI:ro,giebel:!hh&&b<22?1:0})}}; // um: Umgebung anders herum (Bremgarten, Nero 28.12., 13:16: der Surfer stand auf der falschen Seite des Buckels)
 // Bremgarten: die «Bremgartner Welle» steht mitten in der Reuss unterhalb der Altstadt. Fluss rund 64 m breit (angenommen), links das Bootshaus des Kanu-Verbands, Ufer mit Wald
 // Nach Fotos (28.12.): breiter grüner Fluss, die Welle läuft als lange Linie quer, daneben eine Kiesinsel mit Büschen, auf der die Surfer warten; bewaldete Ufer, flussaufwärts die Altstadt mit Turm und Giebelhäusern. Welche der zwei Bremgartner Wellen die Fotos zeigen, ist nicht sicher geklärt
 surfWelt('osurf1',{B:26,H:1.0,L:5,frei:70,mauer:1.6,hang:.09,sicht:340,saum:160,insel:[-17.5,40,5.5,10],deko(H,B,DC,FB){const {O,r}=H,dO=DC+2.5;osm(H,'osurf1',dO,250,(x,d)=>Math.abs(x)<FB+12,1);
   O({t:'bau',x:FB+4.5,d:dO-42.5,b:7.3,tf:6.9,h:4,k:2,ro:-1.739,f:'#8a6a4a',dach:'#3f352c',blind:1});
   for(let i=0;i<170;i++){const sd=i%2?1:-1,d=-5+r()*100;O({t:'baum',x:sd*(FB+3+r()*r()*45),d:d,s:1+r()*1,k:Math.floor(r()*3)})}
   for(let i=0;i<7;i++)O({t:'baum',x:17.5+(r()-.5)*5,d:44+r()*6,s:.5+r()*.4,k:1+Math.floor(r()*2)});O({t:'leute',x:16,d:38,n:5,k:3,ab:1,hy:1.2,ro:.5});
   // Altstadt flussaufwärts: Turm mit Spitzdach und eine Reihe Giebelhäuser am Ufer
   O({t:'bau',x:-(FB+14),d:112,b:7,tf:7,h:30,k:6,f:'#d8d2c4',giebel:1,blind:0});OW.osurf1.moebel=[0,1,2,3,4,5].map(i=>({m:'altbau',x:-(FB+10)-i*1.5,d:98+i*13.6,ro:-Math.PI/2+.11,f:['#e6d2ab','#d9a878','#cfd4c0','#e0b8a0'][i%4],s:.86+((i*5)%4)*.05}));
   O({t:'leute',x:FB+1.5,d:DC+3,n:6,k:3,ab:.9,hy:1.2})}});
 // Eisbach: Der Bach kommt unter der Prinzregentenstrasse hervor, die Welle steht direkt dahinter. Kanal 12 m, Steinmauern, Zuschauer auf beiden Seiten und auf der Brücke; links das Haus der Kunst, sonst Bäume des Englischen Gartens
 surfWelt('osurf2',{B:12,H:1.1,L:4.4,mauer:1.9,sicht:300,saum:150,deko(H,B,DC){const {O,r}=H,dO=DC+2.2;osm(H,'osurf2',dO,200,(x,d)=>Math.abs(x)<B+3);
   O({t:'bogen',x:0,d:dO+28,b:B,tf:30,hy:2.5});for(const sd of [-1,1])O({t:'bau',x:sd*(B/2+1.6),d:DC+5,b:14,tf:2.4,h:.35,k:1,f:'#8a6a4a',dach:'#7a5c3e',blind:1});for(let i=-1;i<=1;i++)O({t:'bau',x:i*24,d:dO+62,b:22,tf:14,h:16,k:i+5,ro:Math.PI/2,f:['#e6d9bf','#d8d2c4','#c9b8a0'][i+1]});O({t:'leute',x:0,d:dO+13.6,n:13,k:5,ab:.8,hy:3.2,ro:Math.PI/2});
   for(const sd of [-1,1]){O({t:'leute',x:sd*(B/2+2.2),d:DC+4,n:8,k:sd+8,ab:.85,hy:.5});O({t:'leute',x:sd*(B/2+3.2),d:DC-6,n:5,k:sd+20,ab:1,hy:.5})}
   for(let i=0;i<120;i++){const sd=i%2?1:-1,d=DC-2+r()*70;O({t:'baum',x:sd*(B/2+5+r()*38),d:d,s:1.1+r()*1.1,k:Math.floor(r()*3)})}}});
 surfWelt('osurf3',{B:9.5,H:1.1,L:4.6,mauer:1.5,deko(H,B){haeuser(H,B,1,9,16);haeuser(H,B,-1,9,14);for(const sd of [-1,1])for(let d=10;d<80;d+=14)H.O({t:'lampe',x:sd*(B+3),d:d})}});
 // Wellenhalle Ebikon: Indoor-Welle im Freizeitgebäude der Mall of Switzerland. Grundriss des Gebäudes 97 × 67 m aus der Karte, 15 m hoch; das Becken ist in die Mitte gelegt (seine Lage im Gebäude steht nicht in der Karte), Breite geschätzt
 surfWelt('osurf4',{B:8,H:1.35,L:3.6,mauer:1.2,hang:.0001,boden:(x,d,g)=>[0,g,0,1-g],deko(H,B,DC){const {O}=H,hl=SURFOSM.osurf4.halle,m=DC+2;
   O({t:'bau',x:0,d:m,b:hl[0],tf:hl[1],h:9,k:6,hohl:1,f:'#b98d5a',decke:'#2a2d31'});for(const sd of [-1,1]){O({t:'bau',x:sd*(B+.9),d:DC+2,b:16,tf:.12,h:1.1,k:1,f:'#9fd3e6',dach:'#cfe9f2',blind:1});for(let i=0;i<5;i++)O({t:'baum',x:sd*(B+4+i%2*3),d:DC-6+i*5,s:.42,k:1})}
   for(const sd of [-1,1]){O({t:'bau',x:sd*(B+9),d:DC+2,b:22,tf:5,h:.9,k:1,f:'#c9a36a',dach:'#b88d55',blind:1});O({t:'leute',x:sd*(B+2),d:DC+3,n:8,k:sd+4,ab:.9,hy:0});O({t:'leute',x:sd*(B+9),d:DC+2,n:10,k:sd+14,ab:1.6,hy:1.3});for(let d=10;d<75;d+=13)O({t:'lampe',x:sd*(B+16),d:d})}
   O({t:'bau',x:0,d:DC-9,b:B*2+8,tf:10,h:2.2,k:3,ro:Math.PI/2,f:'#3a4a58',dach:'#27323c',blind:1});O({t:'bau',x:0,d:DC+26,b:24,tf:8,h:3.2,k:2,ro:Math.PI/2,f:'#e6d9bf'})}});}

// ================= Foilbucht (Foilsurfen) =================
{const CX=0,CD=260,RX=180,RD=250,rho=(x,d)=>Math.hypot((x-CX)/RX,(d-CD)/RD),due=(x,d)=>.42*Math.sin(d/8.5+x/55)+.22*Math.sin(d/5.1-x/23+2);
 OW.ofoil={foil:1,ohneSeil:1,grund:()=>0,grenze:[-180,180,10,510],saum:100,kacheln:2,vmin:7,dreh:1.4,radar:120,sicht:340,mitte:[CX,CD],
  Y:(x,d)=>{const o=(rho(x,d)-1)*180;return o>0?Math.min(o,6)*.16+Math.max(0,o-6)*.05:-1.2*glatt(-o/6)+formY(x,d)},wstep:1.3,wasserM:(x,d)=>due(x,d)*glatt(-(rho(x,d)-1)*180/25)+.05,
  boden:(x,d)=>{const g=glatt(((rho(x,d)-1)*180-4.5)/2.5);return[g,0,0,1-g]},wasser:(x,d)=>rho(x,d)<1?due(x,d)*glatt(-(rho(x,d)-1)*180/25)+.05:-1e9,
  ufer:d=>Math.max(.6,RX*Math.sqrt(Math.max(0,1-((d-CD)/RD)**2))),innen:(x,d)=>rho(x,d)<.95,flug:t=>[100*Math.sin(t*.12),260+170*Math.sin(t*.08)],
  bau(H){const {kick,O,r}=H;for(let i=0;i<8;i++){const w=i/8*6.2832,o=kick(i%2?'m':'pop',CX+95*Math.sin(w),CD+140*Math.cos(w),5.5,0,-1);o.ro=w+Math.PI/2}
   for(let a=0;a<360;a+=3){const w=a*Math.PI/180,q=1.06+r()*.3;O({t:'baum',x:CX+RX*q*Math.sin(w)+r()*4,d:CD+RD*q*Math.cos(w)+r()*4,s:.9+r()*.9,k:Math.floor(r()*3)})}}};}

// Punkteliste (Nero 28.12.): Meldungen der Flusswelle mit «+Punkte» kommen in die gleiche Liste wie die Tricks
{const t0=toast;toast=function(tx,gr){t0(tx,gr);if(OFFEN.an&&OFFEN.W.surf&&S){const m=/^(.*?)(?: ×\d+)? \+(\d+)$/.exec(tx);if(m)(S.pl=S.pl||[]).push([m[1],+m[2],S.t])}}}

// Karte im Pausenmenü für offene Welten (Nero 28.12.): über das Gelände kommen die Grenze der Welt, Pisten oder Wege, Orte, alle Starts und ein Massstab
function offenKarteZu(){const W=OFFEN.W,c=$('kc'),G=c.getContext('2d'),br=KARTEN.w,ho=KARTEN.h,q=c.width/br,B=BERG.rand,L=BERG.len,f=(x,d)=>[d/L*br,(x+B)/(2*B)*ho],gr=W.grenze;
 const tx=(t,x,y,sz,col,al)=>{G.font='700 '+sz+'px system-ui,sans-serif';G.textAlign=al||'center';G.lineWidth=3;G.lineJoin='round';G.strokeStyle='rgba(10,20,40,.85)';G.strokeText(t,x,y);G.fillStyle=col;G.fillText(t,x,y)};
 G.save();G.setTransform(q,0,0,q,0,0);
 if(W.radarZ){G.save();G.globalAlpha=.9;W.radarZ(G,f,Math.min(1.2,br/L*7));G.restore()}
 if(gr){const a=f(gr[0],gr[2]),b=f(gr[1],gr[3]);G.setLineDash([9,6]);G.strokeStyle='#ff5a3c';G.lineWidth=2.5;G.strokeRect(Math.max(2,a[0]),Math.max(2,a[1]),Math.min(br-4,b[0]-a[0]),Math.min(ho-4,b[1]-a[1]));G.setLineDash([]);tx('Grenze der Welt',Math.max(2,a[0])+8,Math.max(2,a[1])+16,11,'#ff8a70','left')}
 if(W.orte)for(const o of W.orte){const p=f(o[1],o[2]);if(p[0]<0||p[0]>br||p[1]<0||p[1]>ho)continue;G.fillStyle='#fff';G.strokeStyle='#14202e';G.lineWidth=1.5;G.fillRect(p[0]-3.5,p[1]-3.5,7,7);G.strokeRect(p[0]-3.5,p[1]-3.5,7,7);tx(o[0],klem(p[0],50,br-50),p[1]-8,10.5,'#fff')}
 const E=(PARKS[WE]&&PARKS[WE].ev)||[];E.forEach((e,i)=>{const o=W.startOrt?W.startOrt(e):[e.x||0,e.a||0],p=f(o[0],o[1]);G.beginPath();G.arc(p[0],p[1],8,0,6.3);G.fillStyle='#2fbf6b';G.fill();G.strokeStyle='#0d2a18';G.lineWidth=2;G.stroke();tx(String(i+1),p[0],p[1]+4,11,'#fff')});
 if(E.length)tx('grün = Start der Aufgaben 1 bis '+E.length,10,ho-12,11,'#bff0cf','left');
 // Massstab
 {const m=[10,20,50,100,200,500,1000].find(v=>v/L*br>60)||1000,w=m/L*br,x0=br-w-14,y0=ho-26;G.strokeStyle='#fff';G.lineWidth=3;G.beginPath();G.moveTo(x0,y0);G.lineTo(x0+w,y0);G.moveTo(x0,y0-5);G.lineTo(x0,y0+5);G.moveTo(x0+w,y0-5);G.lineTo(x0+w,y0+5);G.stroke();tx(m>=1000?'1 km':m+' m',x0+w/2,y0-7,11,'#fff')}
 G.restore()}

// ================= Betonoase Aarau, zweite Fassung (Runde 73, Nero 29.12.: «zu 90 % der Realität … nicht so eine Playmobil-Welt») =================
// Quellen, am 29.12.2026 angesehen, keine Bilder gespeichert: Luftbild swisstopo (SWISSIMAGE, Mitte LV95 2'647'064 / 1'249'264, 20 Bildpunkte je Meter), Fotos auf terrain-sud.ch (Betonoase, Miniramp, Spineramp), Video «DIY Skatepark Betonoase, Torfeld Aarau» und «Miniramp Spine Aarau» (MBommeli). Belegte Masse: Miniramp rund 5 x 7 m, Spineramp rund 6 x 18 m. Lage der Betonteile aus dem Luftbild auf etwa 1 m, Höhen und Radien aus Video und Fotos geschätzt. Lage von Spineramp und Miniramp auf dem Platz geschätzt.
// Massstab 1:1, x nach Westen, d nach Süden. Mitte des Parks (Fichten) bei (0, 82)
// Lippe = Coping von A nach B. innen liegt links davon (Normale n), h Höhe, R Radius des Kreisbogens, dk Tiefe des Decks (0 = Spine), e0/e1 Auslauf an den Enden, bank = gerade Schräge
const LIP=(ax,ad,bx,bd,h,R,o)=>{const l=Math.hypot(bx-ax,bd-ad),ux=(bx-ax)/l,ud=(bd-ad)/l,q=Object.assign({ax,ad,bx,bd,l,ux,ud,nx:ud,nd:-ux,h,R,dk:.7,e0:0,e1:0,y0:0},o||{});q.t=q.bank||Math.sqrt(2*R*h-h*h);q.phi=q.bank?Math.atan(h/q.bank):Math.atan2(q.t,R-h);return q};
const lipLok=(L,x,d)=>{const X=x-L.ax,D=d-L.ad;return[X*L.ux+D*L.ud,X*L.nx+D*L.nd]}; // [längs, Abstand vom Coping nach innen]
const lipPro=(L,q)=>q<0?(q>-L.dk?L.h:0):q>=L.t?0:L.bank?L.h*(1-q/L.t):L.R-Math.sqrt(L.R*L.R-(L.t-q)*(L.t-q));
const lipY=(L,x,d)=>{const [a,q]=lipLok(L,x,d);return lipAQ(L,a,q)};
const lipAQ=(L,a,q)=>{if(a<0&&a>-1e-6)a=0;if(a>L.l&&a<L.l+1e-6)a=L.l;if(q>L.t||q<-L.dk||a<-L.e0||a>L.l+L.e1)return 0;const e=a<0?-a/L.e0:a>L.l?(a-L.l)/L.e1:0;if(!e)return lipPro(L,q);const k=1-e*e*(3-2*e);return lipPro(L,Math.min(L.t,Math.max(q,0)+e*e*L.t*.55))*(q<0&&L.dk?k:Math.sqrt(k))};
// Rampen aus Holz: Bahn mit ebener Fläche, beide Enden Lippen, dazu bei der Spineramp der Grat in der Mitte
const BAHN=(id,x,d,ro,b,len,h,R,dk,sp)=>{const c=Math.cos(ro),s=Math.sin(ro),W=(a,u)=>[x+a*c+u*s,d-a*s+u*c],y0=.14,L=[],lip=(u,rt,o)=>{const p=W(rt>0?-b/2:b/2,u),q=W(rt>0?b/2:-b/2,u);L.push(LIP(p[0],p[1],q[0],q[1],h,R,Object.assign({y0,holz:id},o)))};
 // n zeigt nach innen: am Ende u=+len/2 nach -u, am Ende -len/2 nach +u
 lip(len/2-dk,1,{dk});lip(-len/2+dk,-1,{dk});if(sp){lip(0,1,{dk:0,spine:1});lip(0,-1,{dk:0,spine:1})}
 return{id,x,d,ro,b,len,h,R,dk,sp:sp?1:0,y0,L,lok:(X,D)=>{const p=X-x,q=D-d;return[p*c-q*s,p*s+q*c]},W}};
const OASE={
 B:[BAHN('mini',-20,20,Math.PI/2,5,7,.95,1.9,.62,0),BAHN('spine',-33,98,-2.03,6,18,1.65,2.3,1.2,1)],
 L:[LIP(-9.6,84,-6.4,79.25,1.15,2.2,{dk:.8,e0:2.1,e1:2.6,bild:1}),        // lange bemalte Quarter im Osten
  LIP(2,81,5.9,83.6,.95,1.9,{dk:0,e1:1.9,rohr:1}),LIP(5.9,83.6,2,81,.95,1.9,{dk:0,e0:1.9,rohr:1}), // Grat mit Rohr, vorne rund ausgezogen
  LIP(-1.6,82.4,2,81,.95,1.9,{dk:.5,e0:1.2,rohr:1}),                       // Tasche daneben
  LIP(7.9,75.9,12.75,77.9,.9,1.9,{dk:.6,e0:1.4,e1:1.2,bild:2}),            // Quarter im Nordwesten
  LIP(2.9,68.6,5.1,69.5,1,2,{dk:.7}),                                       // schmale Quarter im Norden mit Betonzunge
  LIP(14.2,82.6,13.4,85,1.4,2,{dk:.25,bank:2.7,blech:1}),                   // Blechbank im Westen
  LIP(-10.3,99.6,-7.9,99,1.5,2.2,{dk:.5,blech:2}),LIP(-13.2,97.6,-11.7,98.4,.9,1.8,{dk:.3,blech:2}), // zwei Stahlrampen im Südosten
  LIP(-14.6,92.6,-14.4,91.2,.85,1.6,{dk:.12}),LIP(-14.4,91,-14.2,89.6,.85,1.6,{dk:.12}), // zwei kleine Quarters nebeneinander
  LIP(-3,95.4,-.75,92.6,.75,1.7,{dk:.9,rohr:1})]};                          // Quarter am Ende der langen Platte
OASE.curbs=[[-8.4,88,2.4,-25,.2],[3.6,90,3.2,140,.3],[-4.6,74,4.5,75,.42]];OASE.container=[[-14,58,90,'#2c63b8'],[-36,44,20,'#e0c22a'],[-41,41,24,'#c9502f']];OASE.fichten=[[-1.5,86.4,15],[-3.9,89.4,12.5]];OASE.alle=OASE.L.concat(...OASE.B.map(b=>b.L));
OASE.hoch=(x,d)=>{let y=0;for(const L of OASE.L)if(Math.abs(x-L.ax)<12&&Math.abs(d-L.ad)<12)y=Math.max(y,lipY(L,x,d));for(const b of OASE.B){const [a,u]=b.lok(x,d);if(Math.abs(a)<=b.b/2&&Math.abs(u)<=b.len/2){let z=0;for(const L of b.L)z=Math.max(z,lipY(L,x,d));y=Math.max(y,b.y0+z)}}return y};
{const X0=-64,X1=26,D0=4,D1=116,platte=(x,d)=>Math.min(x+62,24-x,d-6,114-d);
 const Y=(x,d)=>{let y=0;const e=platte(x,d);if(e<0)y+=.12*glatt(-e/3)+(vnoise(x/3,d/3)-.5)*.12*glatt(-e/2);const h=OASE.hoch(x,d);return y+(OFFEN.grob?(h>0?-.06:0):h)+formY(x,d)};
 OW.obeton={Y:Y,grenze:[X0,X1,D0,D1],saum:60,kacheln:2,vmin:1.6,schub:5.4,dreh:1.9,radar:40,sicht:260,mitte:[-18,60],oase:OASE,ramp:OASE,
  innen:(x,d)=>x>X0+1.2&&x<X1-1.2&&d>D0+1.2&&d<D1-1.2,flug:t=>[-18+30*Math.sin(t*.2),60+40*Math.sin(t*.13)],
  bau(H){const {rail,O,r}=H,G=Math.PI/180,n0=OBJ.length,Rl=(x,d,len,ro,o)=>{const q=rail(x,d,len,Object.assign({rh:.2,dorf:1},o||{}));q.ro=ro*G;return q};
   O({t:'oase',x:0,d:82});for(const b of OASE.B)O({t:'holzrampe',x:b.x,d:b.d,ro:0,B:b});
   // Curbs und Betonkanten auf dem Platz, kurze Stahlstange
   for(const c of OASE.curbs)Rl(c[0],c[1],c[2],c[3],{box:1,rh:c[4],col:0,leer:1});Rl(-22,66,5,20,{rh:.42,col:3});
   // Bunte Hütte neben dem Park, Container (gezeichnet in r3zusatz.js)
   O({t:'bau',x:-22.6,d:84.6,b:8,tf:5,h:3,k:1,ro:-30*G,f:'#b9863c',dach:'#4a4038',blind:1});for(const c of OASE.container)O({t:'bau',x:c[0],d:c[1],b:6.06,tf:2.44,h:2.6,k:1,ro:c[2]*G,f:c[3],leer:1});
   for(const f of OASE.fichten)O({t:'baum',x:f[0],d:f[1],s:1.6,k:0,leer:1});O({t:'baum',x:-13.8,d:86.4,s:.9,k:1});
   // Wohnhaus mit Holzfassade im Westen, Fabrikgebäude im Süden, Häuser im Osten, Bauabschrankung
   O({t:'bau',x:44,d:66,b:60,tf:30,h:17,k:4,f:'#6b4030',dach:'#3f3a36'});O({t:'bau',x:-8,d:134,b:30,tf:62,h:15,k:5,f:'#b9b39f',dach:'#5b5148'});O({t:'bau',x:-86,d:60,b:70,tf:22,h:11,k:0,f:'#d8d2c4',dach:'#5b5148'});
   O({t:'bau',x:-19,d:3,b:.25,tf:88,h:1.7,k:1,f:'#c8472c',dach:'#8a2f1c',blind:1});O({t:'bau',x:17.6,d:82,b:30,tf:.15,h:1.1,k:1,f:'#d8d8d4',dach:'#c8372c',blind:1});
   O({t:'bau',x:-50,d:64,b:9,tf:5,h:3.2,k:2,ro:10*G,f:'#8fa3a8',dach:'#6b4a32'});O({t:'bau',x:-54,d:40,b:4,tf:2.6,h:2.5,k:2,ro:15*G,f:'#d9703a',dach:'#6b4a32',blind:1});
   O({t:'tipi',x:-52,d:84,r:3.4,ro:200*G});O({t:'zelt',x:-46,d:74,r:5});O({t:'sandk',x:-34,d:60,b:3.2});
   for(let i=0;i<60;i++){const x=-61+r()*84,d=7+r()*107;if(platte(x,d)>3&&!(x>8&&d>86&&d<112)&&!(x>6&&d>64&&d<74))continue;if(OASE.hoch(x,d)>0||Math.abs(x+20)<8&&Math.abs(d-20)<7)continue;O({t:'baum',x,d,s:.4+r()*.55,k:1+Math.floor(r()*2)})}}};}
// ================= Hotelbad: zwei leere Schwimmbecken (Runde 77, Nero 29.12., 15:41: «realistische Pool-Games, wo einzelne Flips schon möglich sind») =================
// Frei erfunden. Masse nach üblichen Becken: Niere 13 x 9 m, 1,35 bis 2,5 m tief; runder Kessel 8,8 m, 3 m tief. Wand als Kreisbogen, oben fast senkrecht (82 Grad)
// Becken: Rand als geschlossener Zug, Abstand zum Rand auf einem Raster vorgerechnet. q = Abstand vom Coping nach innen, n = Richtung nach innen
const BECKEN=(id,K,tief,gl)=>{const m=[K.reduce((a,k)=>a+k[0],0)/K.length,K.reduce((a,k)=>a+k[1],0)/K.length],f=(x,d)=>{let v=null;for(const k of K){const s=k[2]-Math.hypot(x-k[0],d-k[1]);if(v===null)v=s;else{const h=Math.max(gl-Math.abs(v-s),0)/gl;v=Math.max(v,s)+h*h*gl*.25}}return v},N=200,R=[];
 for(let i=0;i<N;i++){const a=i/N*2*Math.PI,s=Math.sin(a),c=Math.cos(a);let u=0,o=22;for(let k=0;k<30;k++){const z=(u+o)/2;f(m[0]+s*z,m[1]+c*z)>0?u=z:o=z}R.push([m[0]+s*u,m[1]+c*u])}
 const xs=R.map(p=>p[0]),ds=R.map(p=>p[1]),g=.15,X=Math.min(...xs)-3.6,D=Math.min(...ds)-3.6,nx=Math.ceil((Math.max(...xs)+3.6-X)/g)+1,nd=Math.ceil((Math.max(...ds)+3.6-D)/g)+1;let F=null;
 const bau=()=>{F=new Float32Array(nx*nd);for(let j=0;j<nd;j++)for(let i=0;i<nx;i++){const x=X+i*g,d=D+j*g;let b=1e9;for(let k=0;k<N;k++){const p=R[k],q=R[(k+1)%N],ex=q[0]-p[0],ed=q[1]-p[1],t=klem(((x-p[0])*ex+(d-p[1])*ed)/(ex*ex+ed*ed),0,1),a=p[0]+ex*t-x,c=p[1]+ed*t-d;b=Math.min(b,a*a+c*c)}F[j*nx+i]=Math.sqrt(b)*(f(x,d)>0?1:-1)}};
 const P={id,m,rand:R,N,tiefe:tief,r:Math.max(...R.map(p=>Math.hypot(p[0]-m[0],p[1]-m[1])))+3.6,sd(x,d){if(!F)bau();const u=(x-X)/g,v=(d-D)/g,i=Math.floor(u),j=Math.floor(v);if(i<0||j<0||i>=nx-1||j>=nd-1)return -9;const a=u-i,b=v-j,o=j*nx+i;return(F[o]*(1-a)+F[o+1]*a)*(1-b)+(F[o+nx]*(1-a)+F[o+nx+1]*a)*b},
  norm(x,d){const e=.2,a=P.sd(x+e,d)-P.sd(x-e,d),b=P.sd(x,d+e)-P.sd(x,d-e),l=Math.hypot(a,b)||1;return[a/l,b/l]},
  form(D,q){const R=D*1.15,t=Math.sqrt(2*R*D-D*D);return q>=t?-D:-D+R-Math.sqrt(R*R-(t-q)*(t-q))},
  y(x,d,kl){let q=P.sd(x,d);if(q<0){if(!kl)return 0;q=.03}return P.form(tief(x,d),kl?Math.max(q,.03):q)},
  // Stück Lippe an dieser Stelle, wie LIP, für die Rampen-Physik
  lip(x,d,q){const n=P.norm(x,d),D=tief(x,d),R=D*1.15,ux=-n[1],ud=n[0];return{ax:x-n[0]*q-ux*50,ad:d-n[1]*q-ud*50,l:100,ux,ud,nx:n[0],nd:n[1],h:D,R,t:Math.sqrt(2*R*D-D*D),phi:Math.acos((R-D)/R),dk:.8,e0:0,e1:0,y0:0,becken:P}}};return P};
const BAD={B:[],L:[],alle:[],P:[BECKEN('niere',[[-1.8,25,4.7],[1.5,32.4,3.9]],(x,d)=>{const t=klem(((x+1.8)*3.3+(d-25)*7.4)/65.65,0,1);return 2.5-1.15*glatt((t-.15)/.75)},3),BECKEN('kessel',[[13,51,4.4]],()=>3,1)]};
BAD.hoch=(x,d)=>{let y=0;for(const p of BAD.P)if(Math.abs(x-p.m[0])<p.r&&Math.abs(d-p.m[1])<p.r)y=Math.min(y,p.y(x,d));return y};BAD.in=(x,d)=>{for(const p of BAD.P)if(Math.abs(x-p.m[0])<p.r&&Math.abs(d-p.m[1])<p.r&&p.sd(x,d)>=0)return p;return null};
{const X0=-24,X1=26,D0=4,D1=74,innen=(x,d)=>Math.min(x-X0,X1-x,d-D0,D1-d);
 OW.opool={Y:(x,d)=>{let y=0;const e=innen(x,d);if(e<0)y+=.5*glatt(-e/9)+(vnoise(x/4,d/4)-.5)*.3*glatt(-e/3);if(OFFEN.grob){for(const p of BAD.P)if(p.sd(x,d)>-2.2)return -4}else y+=BAD.hoch(x,d);return y+formY(x,d)},
  grenze:[X0,X1,D0,D1],saum:60,kacheln:2,vmin:1.6,schub:5.4,dreh:1.9,radar:28,sicht:240,mitte:[0,38],oase:BAD,ramp:BAD,pool:1,innen:(x,d)=>innen(x,d)>1.2,flug:t=>[14*Math.sin(t*.2),38+22*Math.sin(t*.13)],
  bau(H){const {rail,O,r}=H,G=Math.PI/180,n=(x,d,len,ro,o)=>{const q=rail(x,d,len,Object.assign({rh:.3,dorf:1},o||{}));q.ro=ro*G;return q};
   O({t:'bad',x:0,d:40});n(-14,16,4.5,0,{rh:.42,col:3});n(-13,48,3.2,90,{box:1,rh:.35,col:0});n(6,64,5,90,{rh:.42,col:3});
   O({t:'bau',x:44,d:36,b:64,tf:26,h:15,k:5,f:'#e6d3ae',dach:'#8d4b35'});O({t:'bau',x:-14,d:64,b:9,tf:5,h:3.1,k:2,f:'#f0ece0',dach:'#3f7f86'});
   for(const [x,d,tf,b] of [[-24.4,39,.4,70],[1,3.6,50,.4],[1,74.4,50,.4]])O({t:'bau',x,d,b,tf,h:1.5,k:1,f:'#d9d2c2',dach:'#c9c1ae',blind:1});
   for(const [x,d] of [[-20,10],[-20.5,30],[-20,56],[21,9],[21.5,66],[4,70]])O({t:'baum',x,d,s:1+r()*.4,k:1});for(let i=0;i<46;i++){const x=-60+r()*110,d=-26+r()*130;if(innen(x,d)>-4||x>27&&d>0&&d<72)continue;O({t:'baum',x,d,s:.9+r()*.8,k:1+Math.floor(r()*2)})}}};}
// ================= Rampen für die übrigen Skate-Parks (Runde 80): dieselbe Rampen-Physik wie in der Betonoase und im Hotelbad =================
// Ein Satz: B Bahnen (Miniramp, Spine, Vert), L Lippen (Quarters, Grate, Kanal), P Becken, Z was davon gezeichnet wird. basis = Boden ohne Rampen
const RSATZ=(basis,o)=>{const R=Object.assign({B:[],L:[],P:[],Z:[],basis},o);R.alle=R.L.concat(...R.B.map(b=>b.L));
 R.in=(x,d)=>{for(const p of R.P)if(Math.abs(x-p.m[0])<p.r&&Math.abs(d-p.m[1])<p.r&&p.sd(x,d)>=0)return p;return null};
 R.hoch=(x,d)=>{const G=OFFEN.grob;let y=0,zu=0;
  for(const p of R.P)if(Math.abs(x-p.m[0])<p.r&&Math.abs(d-p.m[1])<p.r){if(G){if(p.sd(x,d)>-2.2)return -p.tiefe(x,d)-1}else{const h=p.y(x,d);if(h<0)return h}}
  for(const L of R.L){const [a,q]=lipLok(L,x,d);if(q>L.t||a<-L.e0||a>L.l+L.e1)continue;const h=lipAQ(L,a,q);if(h<=0)continue;if(G&&!(L.dkz&&q<-2.4))zu=1;else y=Math.max(y,h)}
  for(const b of R.B){const [a,u]=b.lok(x,d);if(Math.abs(a)<=b.b/2&&Math.abs(u)<=b.len/2){if(G){zu=1;continue}let z=0;for(const L of b.L)z=Math.max(z,lipY(L,x,d));y=Math.max(y,b.y0+z)}}
  return y||(zu?-.06:0)};
 // zeichnen: lange Lippen in Stücken, damit nur die nahen im Bild sind. Schnitte liegen dort, wo der Boden darunter knickt
 R.bau=O=>{for(const b of R.B)O({t:'holzrampe',x:b.x,d:b.d,ro:0,B:b});for(const p of R.P)O({t:'bad',x:p.m[0],d:p.m[1],P:[p]});
  for(const L of R.L){const A=-(L.ex0||0),E=L.l+(L.ex1||0),c=[A,...(L.cut||[]).filter(v=>v>A+.05&&v<E-.05).sort((a,b)=>a-b),E];for(let i=1;i<c.length;i++){const n=Math.ceil((c[i]-c[i-1])/42);for(let k=0;k<n;k++){const a=c[i-1]+(c[i]-c[i-1])*k/n,e=c[i-1]+(c[i]-c[i-1])*(k+1)/n,l=LIP(L.ax+L.ux*a,L.ad+L.ud*a,L.ax+L.ux*e,L.ad+L.ud*e,L.h,L.R,{dk:L.dk,dkz:L.dkz,e0:a===A?L.e0:0,e1:e===E?L.e1:0});O({t:'lippe',x:(l.ax+l.bx)/2,d:(l.ad+l.bd)/2,ro:0,L:l,basis,mat:L.mat})}}}};
 return R};
// Quarter rundherum: Rechteck der Coping-Linie, hx an den Längsseiten, hd an den Stirnseiten. cut: Knicke im Boden [West, Ost, Nord, Süd] als Koordinaten
const RUNDUM=(X0,X1,D0,D1,hx,hd,rx,rd,cut)=>{const o={dk:1e9,dkz:4.1},C=cut||[[],[],[],[]];return[LIP(X0,D0,X0,D1,hx,rx,{...o,ex0:4.1,ex1:4.1,cut:C[0].map(v=>v-D0)}),LIP(X1,D1,X1,D0,hx,rx,{...o,ex0:4.1,ex1:4.1,cut:C[1].map(v=>D1-v)}),LIP(X1,D0,X0,D0,hd,rd,{...o,cut:C[2].map(v=>X1-v)}),LIP(X0,D1,X1,D1,hd,rd,{...o,cut:C[3].map(v=>v-X0)})]};
const GRAT=(xa,xb,d,h,R)=>[LIP(xa,d,xb,d,h,R,{dk:0,e0:2.6,e1:2.6}),LIP(xb,d,xa,d,h,R,{dk:0,e0:2.6,e1:2.6})];
OW.ostadt.ramp=RSATZ((x,d)=>OW.ostadt.Y(x,d,2),{L:[...RUNDUM(-57.8,57.8,2.2,217.8,2.3,2.3,2.9,2.9,[[83.1,84],[83.1,84],[],[]]),...GRAT(-20,4,196,1.35,2.2)],
 P:[BECKEN('schale',[[-38,168,7],[-28.5,176.5,6.4]],(x,d)=>2.3-.45*glatt((((x+38)*9.5+(d-168)*8.5)/162.5-.1)/.8),3.2)]});OW.ostadt.pool=1;
OW.ogross.ramp=RSATZ((x,d)=>OW.ogross.Y(x,d,2),{L:[...RUNDUM(-127.8,127.8,2.2,417.8,2.3,2.3,2.9,2.9,[[29.2,30,57.2,58],[39,48,75,84],[-8,-7.5,-7,-6.5,-6,6,6.5,7,7.5,8],[]]),...GRAT(-106,-84,262,1.35,2.2),
  LIP(43,160,43,276,2.6,4.2,{dk:17,e0:7,e1:7}),LIP(97,276,97,160,2.6,4.2,{dk:17,e0:7,e1:7})],
 P:[BECKEN('bohne',[[-86,192,8],[-76,200.5,6.6]],(x,d)=>2.6-1*glatt((((x+86)*10+(d-192)*8.5)/172.25-.1)/.8),3.4),BECKEN('tief',[[-35,257,5],[-34,265.5,4.4]],(x,d)=>2.9-1.3*glatt(((d-257)/8.5-.1)/.8),3)],
 B:[Object.assign(BAHN('mini2',-80,330,0,20,11.1,1.5,2.4,1.2,0),{}),BAHN('spine2',-46,332,0,6,18,1.65,2.3,1.2,1),Object.assign(BAHN('vert',70,365,0,24,16.6,3.2,3.3,1.8,0),{mat:'holzplatte'})]});OW.ogross.pool=1;
OW.ohalle.ramp=RSATZ(()=>0,{L:RUNDUM(-45.8,45.8,2.2,147.8,1.9,2.9,2.5,3.3)});
// Ein einzelner Flip geht im Becken, wenn er hoch genug herausschiesst
const poolHoch=()=>typeof S!=='undefined'&&S&&OFFEN.an&&OFFEN.W.pool&&S.air&&(S.traF||S.ra&&S.ra.pin&&S.ra.vy0>3.3)?1:0;
// Hoch aus dem Becken: nach hinten drücken und Flip (oder klatschen) = Backflip, nach vorn = Frontflip. Ohne Druck dreht wie immer das Brett
const poolFlip=()=>{if(!poolHoch()||S.flips||S.bf)return false;const p=CFG.hand?-(HAND.jy||0)*18:pressDeg(),d=p>8?1:p<-8?-1:0;if(!d)return false;if(restZeit()<flipDauer()*.94){toast('Zu wenig Höhe für den Flip');return true}S.flipDir=d;S.flips=1;sfx('kick');return true};
// Wo man oben aussteigt: vor der Bergstation, frei von Gebäuden
function liftAus(L){let ue=1-Math.min(.3,18/L.len);for(let k=0;k<12;k++){const ex=L.a[0]+(L.b[0]-L.a[0])*ue,ed=L.a[1]+(L.b[1]-L.a[1])*ue;if(OBJ.every(o=>o.t!=='bergst'||Math.hypot(o.x-ex,o.d-ed)>(o.art==='csg'?50:o.art==='nagens'?72:o.g>=2?34:14)))break;ue-=7/L.len}return Math.max(.5,ue)}
// Eingänge der Lifte: ein Tor mit Zaun auf beiden Seiten, neben der Talstation, in Falllinie offen. b halbe Breite, l Länge
const TOR={b:2.6,l:13};
function liftTore(){const W=OW[WE];if(!W||!W.lifte)return;for(const L of W.lifte){L.tor=null;if(W.innen&&!W.innen(L.a[0],L.a[1]))continue;let best=null,bw=1e9;
  const h=(a,b)=>W.Y(a,b,1);
  for(const rx of [11,14,17,21,25,30])for(let k=0;k<12;k++){const wi=k*Math.PI/6,x=L.a[0]+Math.sin(wi)*rx,d=L.a[1]+Math.cos(wi)*rx;let gx=h(x-5,d)-h(x+5,d),gd=h(x,d-5)-h(x,d+5);const g=Math.hypot(gx,gd)/10,ro=g>.03?Math.atan2(gx,gd):0,sr=Math.sin(ro),cr=Math.cos(ro);if(W.innen&&(!W.innen(x+sr*6,d+cr*6)||!W.innen(x-sr*26,d-cr*26)))continue; // offen zum Hang hin, man kommt in der Falllinie an
   let w=rx+Math.abs(g-.1)*70;for(let u=-26;u<=8;u+=4){const X=x+sr*u,D=d+cr*u;w+=Math.max(0,Math.abs(h(X+cr*3,D-sr*3)-h(X-cr*3,D+sr*3))/6-.12)*14;for(const p of PIPES)if(Math.abs(X-p.x)<p.R+5&&D>p.a-10&&D<p.b+12)w+=200}
   w+=Math.max(0,h(x-sr*4,d-cr*4)*2-h(x-sr*26,d-cr*26)-h(x+sr*8,d+cr*8))*2;if(h(x-sr*24,d-cr*24)<h(x,d)-.5)w+=40;
   for(const o of OBJ){const X=o.x-x,D=o.d-d;if(Math.abs(X)>70||Math.abs(D)>70||o.t==='baum'||o.t==='fels')continue;const a=Math.abs(X*cr-D*sr),c=X*sr+D*cr,r=o.t==='bergst'?(o.art==='csg'?34:o.art==='nagens'?46:o.g>=2?22:9.5):o.t==='bau'?Math.hypot(o.b||6,o.tf||6)/2+1:o.t==='mast'?2:o.t==='leute'||o.t==='huette'?5:o.t==='kick'||o.t==='rail'?3:0;if(r&&a<r+TOR.b&&c>-28-r&&c<7+r)w+=o.t==='bau'||o.t==='bergst'?200:80}
   for(const q of W.moebel||[]){const X=q.x-x,D=q.d-d;if(Math.abs(X*cr-D*sr)<TOR.b+3&&X*sr+D*cr>-28&&X*sr+D*cr<9)w+=60}
   for(const l of W.lifte)if(l!==L&&l.tor&&Math.hypot(l.tor.x-x,l.tor.d-d)<18)w+=150;
   if(w<bw){bw=w;best=[x,d,ro,sr,cr]}}
  if(!best)continue;const [x,d,ro,sr,cr]=best;L.tor={x,d,ro,w:bw};for(let i=OBJ.length-1;i>=0;i--){const o=OBJ[i];if(o.t!=='baum'&&o.t!=='fels'&&o.t!=='taler')continue;const X=o.x-x,D=o.d-d;if(Math.abs(X*cr-D*sr)<6&&X*sr+D*cr>-34&&X*sr+D*cr<9)OBJ.splice(i,1)}
  OBJ.push({t:'lifttor',x,d,w:1,ro,s:L.n,sd:Math.sign((L.a[0]-x)*cr-(L.a[1]-d)*sr)||1})}}
{const l0=landFrei;landFrei=function(){const n=l0.apply(this,arguments);liftTore();return n}}
// Liftfahrt: der Fahrer hängt am Sessel und fährt in der Lifttrasse hoch, schneller als echt (rund 20 Sekunden je Lift). Oben steigt er aus und fährt weiter
// Am Bügel (Nero 29.12., 12:58): Brett längs in Fahrtrichtung, Kippen und Drehen wirken wie auf der Piste. Er rutscht in der Spur ein Stück zur Seite, der Bügel zieht ihn zurück. Lange quer gestellt oder zu weit daneben: er verliert den Bügel
const BUEGEL={tick(s,q,dt){const t=klem(tiltSm*(CFG.hand?1:CFG.inv)+keyTilt,-1,1),o=CFG.spin&&haveYaw?offDeg():0,b=q.bg||(q.bg={x:0,v:0,w:0});b.v+=((t*2.6-Math.sin(o*.01745)*CFG.dir*2.2)-b.x*2.2-b.v*1.6)*dt*1.6;b.x=klem(b.x+b.v*dt,-1.9,1.9);s.edge=(s.edge||0)+(t*.8-(s.edge||0))*Math.min(1,dt*6);s.lean=(s.lean||0)*.1+t*.55;b.w=Math.abs(o)>55||Math.abs(b.x)>1.85?b.w+dt:0;if(b.w>1.6)q.ab=1;return b.x}};
function liftUpd(s,dt){const O=OFFEN,q=s.lift,L=q.L;const ue=q.ue;q.u=Math.min(ue,q.u+dt*q.v/L.len);s.t+=dt;tiltLes(dt);if(s.toastT>0)s.toastT-=dt;
 const lu=q.u*L.len,A=L.A,sp=A?A.sp*Math.min(1,lu/14,(ue*L.len-lu)/14+.02):0,xr=L.a[0]+(L.b[0]-L.a[0])*q.u+Math.cos(L.ro)*sp,dr=L.a[1]+(L.b[1]-L.a[1])*q.u-Math.sin(L.ro)*sp,sx=L.art==='schlepp'?BUEGEL.tick(s,q,dt):0,XR=xr+Math.cos(L.ro)*sx,DR=dr-Math.sin(L.ro)*sx,v=O.r2v(XR,DR);s.x=v[0];s.d=v[1];O.px=XR;O.pd=DR;O.lp=[XR,DR];
 // Runde 62: er hängt wirklich am Seil. Die Höhe kommt vom Seil der Bahn, beim Schlepplift bleibt das Brett im Schnee
 const zi=L.art==='schlepp',yz=!L.seil?surf(s.x,s.d)+6.6+.25*Math.sin(s.t*1.7):L.art==='schlepp'?surf(s.x,s.d):Math.max(surf(s.x,s.d)+.3,L.seil(lu)-A.hg);s.y+=(yz-s.y)*Math.min(1,dt*(L.seil?q.fest?30:7:4));if(Math.abs(yz-s.y)<.25)q.fest=1;s.air=!zi;s.airT=.4;s.from=zi?'':'lift';s.v=s.v2=q.v;s.vx=0;s.vy=0;s.lean*=.9;s.safe=0;
 if(zi){q.fest=1;s.y=yz;if(!SK){s.fuss=1;s.be=null;s.puP=undefined;s.puFr=0}} // Bügellift: das Brett bleibt im Schnee, der hintere Fuss ist aus der Bindung
 s.flips=0;s.spinA=0;s.trickGrab=null;
 if(q.ab){s.lift=null;s.air=false;s.from='';s.v=s.v2=1;O.liftT=s.t+4;s.y=surf(s.x,s.d);toast('Bügel verloren');sfx('land');offenVor(s,0);return}
 if(q.u>=ue){O.rot(Math.PI,s);s.lift=null;s.air=false;s.from='';s.y=surf(s.x,s.d);s.v=s.v2=4;O.liftT=s.t+6;s.safe=1.5;AN10.oben(s);toast('Oben: '+L.n,1);sfx('star');offenVor(s,0)}}
{const u1=upd;upd=function(dt){if(OFFEN.an&&S&&S.lift&&mode==='play')return liftUpd(S,dt);return u1(dt)}}

// Flips durch Lehnen (Nero 28.12.): in der Luft lang nach hinten oder vorn lehnen gibt Back- oder Frontflip, dazu seitlich gekippt gibt den Cork (halbe Drehung dazu). Gilt in allen Welten der Variante 10
{const u0=upd;upd=function(dt){u0(dt);const s=S;if(!s||mode!=='play')return;
 if(!s.air||s.pipe||s.grind||(OFFEN.an&&(OFFEN.W.surf||OFFEN.W.flieg||OFFEN.W.mx))){s.lehnT=0;s.kork=0;return}
 const w=whipDeg(),t=klem(tiltSm*(CFG.hand?1:CFG.inv)+keyTilt,-1,1);
 if(Math.abs(w)>10&&s.airT>.15)s.lehnT=(s.lehnT||0)+dt;else s.lehnT=0;if(Math.abs(w)<5)s.lehnAus=0;
 if(s.lehnT>.32&&!s.lehnAus&&s.flips<maxFlips()){const dreh=flipDauer(),rest=restZeit(),offen=s.flips-(s.flipP||0);s.lehnAus=1;if(rest>=(offen+1)*dreh*.94){if(!s.flips)s.flipDir=w>0?1:-1;s.flips++;sfx('kick');if(Math.abs(t)>.4)s.kork=(s.kork||0)+Math.sign(t)*180}}
 if(s.kork){const st=Math.sign(s.kork)*Math.min(Math.abs(s.kork),180*flipTempo(s)*dt);s.spin0-=st;s.spinA+=st;s.kork-=st}}} // der Motor rechnet die Drehung jedes Bild neu aus Brettwinkel minus Startwinkel: darum den Startwinkel schieben
// Flusswelle: die Knöpfe Sprung, Grab, Dreh, Flip geben die passenden Skate-Tricks (Nero 28.12., 13:22). Sprung = Ollie, Grab = Ollie mit Grab, Dreh = 180, Flip = Pop Shuvit. Vom Wasser aus springt er zuerst ab
function welleTrick(k,r){const s=S;if(!s||!s.sf||mode!=='play'||s.count>0)return;const F=s.sf;
 if(k==='dreh'){if(typeof HAND!=='undefined'&&CFG.hand){HAND.zr=0;HAND.zl=r||1;HAND.zt=Math.round(HAND.zt/180)*180+(r||1)*180;sfx('kick')}return}
 if(!(F.luft>0)){F.pend=k;F.pendR=r;s.pop=1;return}
 if(k==='grab'){if(!s.trickGrab){const x=CFG.hand?HAND.jx:0,y=CFG.hand?HAND.jy:0;s.trickGrab=y<-.5?'Nosegrab':y>.5?'Tailgrab':x<-.5?'Melon':x>.5?'Mute':'Indy';s.grabT=0;sfx('kick')}}
 else if(k==='flip'){if(!s.bf){s.bf={n:'Varial Flip',t:0,D:.5,m:1};sfx('kick')}}}
// Motocross-Tricks (Nero 28.12.2026). In der Luft: seitlich kippen = Whip (je weiter, desto extremer), nach vorn lehnen = Superman, nach vorn und seitlich = Nac-Nac, lang nach hinten lehnen = Backflip.
// Vor der Landung muss der Fahrer zurück auf dem Töff sein, sonst stürzt er. Punkte gibt es bei der Landung
{const u0=upd;upd=function(dt){const s0=S,mx0=s0&&mode==='play'&&MX(),war=mx0&&s0.air;u0(dt);const s=S;mxTon(s&&mode==='play'&&MX()?s:null);if(!s||!MX())return;const m=s.mxT=s.mxT||{w:0,su:0,na:0,wM:0,suT:0,naT:0,bT:0};
 if(mode!=='play'){m.w*=.9;m.su*=.9;m.na*=.9;return}
 const t=klem(tiltSm*(CFG.hand?1:CFG.inv)+keyTilt,-1,1),p=pressDeg(),at=Math.abs(t);
 if(s.air&&s.airT>.12&&!s.lift){s.spinA=0;
  const zw=p<6&&at>.22?Math.sign(t)*klem((at-.18)/.6,0,1):0,zs=p>9&&at<.35?1:0,zn=p>9&&at>=.35?Math.sign(t):0,k=Math.min(1,dt*6.5);m.w+=(zw-m.w)*k;m.su+=(zs-m.su)*k;m.na+=(zn-m.na)*k;
  m.wM=Math.max(m.wM,Math.abs(m.w));if(m.su>.7)m.suT+=dt;if(Math.abs(m.na)>.7)m.naT+=dt;
  if(p<-10)m.bT+=dt;else m.bT=0;if(p>-5)m.bAus=0;
  if(m.bT>.32&&!m.bAus&&(s.flips||0)<maxFlips()){const dr=flipDauer(),offen=(s.flips||0)-(s.flipP||0);m.bAus=1;if(restZeit()>=(offen+1)*dr*.94){s.flipDir=-1;s.flips=(s.flips||0)+1;sfx('kick')}}}
 else{const k=Math.min(1,dt*9);
  if(war&&!s.air&&mode==='play'){
   if(m.su>.45||Math.abs(m.na)>.45){s.safe=0;crash('Nicht zurück auf dem Töff')}else if(Math.abs(m.w)>.8){s.safe=0;crash('Quer gelandet')}
   else{const n=[];if(m.suT>.25){punkte(180+Math.round(200*Math.min(1,m.suT)),'Superman');n.push('Superman')}if(m.naT>.25){punkte(140+Math.round(150*Math.min(1,m.naT)),'Nac-Nac');n.push('Nac-Nac')}if(m.wM>.35){const nm=m.wM>.85?'Whip extrem':'Whip';punkte(60+Math.round(240*m.wM),nm);n.push(nm)}if(n.length){toast(n.join(' + '));sfx('trick')}}
   m.wM=m.suT=m.naT=m.bT=0}
  m.w+=(0-m.w)*k;m.su+=(0-m.su)*k;m.na+=(0-m.na)*k}}}
// Motorton: Benzin tief und rau, Elektro ein leises Surren. Leise gehalten, damit die Erkennung von Klatschen und Rufen nicht gestört wird
function mxTon(s){if(typeof AC==='undefined'||!AC||typeof SN==='undefined'||!SN)return;let q=SN.mx;const an=!!s&&CFG.snd&&AC.state==='running';if(!q){if(!an)return;const o=AC.createOscillator(),f=AC.createBiquadFilter(),g=AC.createGain();f.type='lowpass';g.gain.value=0;o.connect(f);f.connect(g);g.connect(SN.out);o.start();q=SN.mx={o:o,f:f,g:g}}
 const t=AC.currentTime,e=CFG.mxan?1:0,v=s?s.v2||0:0,gas=s&&!(s.air)?1:.75;q.o.type=e?'triangle':'sawtooth';q.f.frequency.setTargetAtTime(e?2200:420+v*14,t,.1);q.o.frequency.setTargetAtTime(e?150+v*26:48+v*4.6*gas+(s&&s.air?18:0),t,.08);q.g.gain.setTargetAtTime(an?(e?.035:.075):0,t,.12)}
// ===== Runde 60: Butter (Nero 29.12., 08:05) =====
// Bis zum Grenzwinkel ist Drehen ein Lenken. Wer bei Tempo darüber hinausdreht, geht in den Butter: das Tempo läuft in der alten Richtung weiter, er rutscht seitwärts auf Nose oder Tail, statt die Kurve enger zu ziehen.
// Druck auf Nose oder Tail wählt das Ende und lädt das Brett. Wechsel von Tail auf Nose (oder umgekehrt) lädt nach. Schnell entlasten, Klatschen oder ein Ollie poppt heraus, je mehr geladen, desto höher.
// Ganz herumdrehen gibt Butter 180, 360 und so weiter. Quer ohne Druck stehen bleiben heisst nach einem Moment bremsen, wie bisher. Beim Skateboard: Powerslide und Revert
const BUT={lim:()=>CFG.hand&&UEBER.an===1?34:CFG.blim||58,
 dreh(s,q){if(Math.abs(offDeg())<20)s.btQ=q;return Math.abs(q-(s.btQ===undefined?q:s.btQ))}, // Runde 64: Querstellen allein bremst. In den Butter geht er mit Druck auf Nose oder Tail oder wenn er über die Quere hinaus weiterdreht

 name(s,b,v){return SK?(b.dr?(b.n+(v?' Revert '+v:' Slide')):v?'Revert '+v:'Powerslide'):b.n+' Butter'+(v?' '+v:'')},
 pop(s,b,k){const v=Math.round(Math.abs(psi()-b.y0)/180)*180,n=this.name(s,b,v)+' Pop';if(k)s.vy+=.4+1.5*b.L+.45*Math.min(2,b.wx);else{hebAb('jump',(SK?3.3:3.5)*FR().pop+1.9*b.L+.5*Math.min(2,b.wx));}s.sprung=n;s.btO=n;const p=Math.round(40+60*b.L+v/4+25*b.wx);punkte(p,n);toast(n+' +'+p);sfx('pop');s.bt=null;s.btC=.5}};
{const u0=upd;upd=function(dt){const s0=S,b0=s0?s0.bt:null;u0(dt);const s=S;if(!s||mode!=='play'||s!==s0)return;if(s.btC>0)s.btC-=dt;
 const q=psi();if(s.btL===undefined||dt<=0)s.btL=q;s.btW=(s.btW||0)+((q-s.btL)/Math.max(dt,.004)-(s.btW||0))*Math.min(1,dt*14);s.btL=q;s.btM=Math.max(Math.abs(s.btW),(s.btM||0)-260*dt);
 if(!OFFEN.an||!FUSS.sport()||s.zuFuss||s.lift||s.pipe||s.count>0){s.bt=null;s.qb=0;return}
 // aus dem Butter in die Luft: Klatschen, Ollie oder eine Kuppe. Das geladene Brett gibt mit
 if(s.air||s.grind){if(b0&&s.air&&s.bt)BUT.pop(s,b0,1);s.bt=null;s.qb=0;return}
 const off=Math.abs(offDeg()),pd=pressDeg(),ap=Math.abs(pd),lim=BUT.lim();s.btP=Math.max(ap,(s.btP||0)-34*dt); // Spitze des Drucks der letzten Zehntel
 let b=s.bt;if(off<lim*.7)s.btX=0;
 if(!b){if(s.v2>5.5&&!s.ra&&off>lim&&!s.btX&&!(s.btC>0)&&(ap>7||BUT.dreh(s,q)>115)){b=s.bt={t:0,y0:q-offDeg(),n:ap>4&&pd>0?'Nose':'Tail',sg:ap>4&&pd>0?1:-1,L:.15,wx:0,ru:0,v:s.v,dr:ap>6?1:0};s.bu=null;s.halt=0;sfx(SK?'kick':'land');s.sq=Math.max(s.sq||0,.3)}else{s.qb=0;return}}
 b.t+=dt;s.bu=null;s.qb=1;s.halt=0;if(s.imp>0)s.imp=0;s.wh=null;
 if(ap>6){b.dr=1;b.ru=0;const sg=Math.sign(pd);if(sg!==b.sg){b.sg=sg;b.n=sg>0?'Nose':'Tail';if(b.t>.2){b.wx++;b.L=Math.min(1,b.L+.3);toast('Wechsel auf '+b.n);sfx('kick')}}}else b.ru+=dt;
 b.L=klem(b.L+dt*(ap>6?1.5:-.25),.1,1);s.pr+=(b.sg*(b.dr?.95:.4)-s.pr)*Math.min(1,dt*22);
 // das Tempo bleibt in der alten Richtung; Schnee nimmt wenig, Rollen quer auf Beton mehr
 const br=SK?3.4:.8+.9*Math.sin(off*.01745);if(s.v<b.v-br*dt)s.v=b.v-br*dt;b.v=s.v;s.brk=Math.max(s.brk,.97);s.rutsch=.12;
 // Pop: schnell entlasten
 if(!b.po&&b.t>.16&&s.btP>8&&ap<s.btP*.4&&s.btPl!==undefined&&(s.btPl-ap)/Math.max(dt,.004)>38&&!(s.btC>0))b.po=b.t;s.btPl=ap;
 if(b.po){if(ap>6)b.po=0;else if(b.t-b.po>.1){s.btP=0;BUT.pop(s,b,0);return}} // kurz warten: kommt gleich der Druck aufs andere Ende, ist es ein Wechsel und kein Pop
 // zu Ende gedreht: wieder fahren
 if(off<22&&Math.abs(s.btW)<65){const v=Math.round(Math.abs(q-b.y0)/180)*180,n=BUT.name(s,b,v);if(v||b.t>.45){const p=Math.round(v?v/3+20:18+30*b.L)+15*b.wx;punkte(p,n);s.trickN=n;s.trickS=Math.round(klem(55+v/12+20*b.L,0,98));s.trickT=2;if(v)toast(n+' +'+p)}s.bt=null;s.btC=.25;return}
 if(s.v2<3.2||(!CFG.hand&&b.ru>.9&&Math.abs(s.btW)<40&&off>lim*.8)){s.bt=null;s.btX=1;s.qb=0}}}
// Trick-Plätze (Nero 28.12.2026): auf jedes Klatschen in der Luft (1., 2., 3.) und auf jedes Wischen (hoch, runter, links, rechts, je einfach und doppelt) lässt sich im Menü ein Trick legen.
// «wie bisher» lässt den Platz, wie er war. Mehrere Platz-Tricks in einem Flug geben bei der Landung einen Kombo-Bonus
function trickTun(id){const s=S;if(!id||!s||!s.air||mode!=='play'||typeof TV==='undefined'||!TV[id])return false;const n=TV[id][0];
 if(id<=7){if(s.trickGrab)return false;s.trickGrab=n;s.grabT=0;sfx('kick')}
 else if(id<=11){if((s.flips||0)>=maxFlips()){toast(!maxFlips()?'Front- und Backflips nur hoch aus dem Pool oder mit wenig Schwerkraft':maxFlips()>3?'Mehr geht nicht':'Mehr Flips mit dem nächsten Stern');return true}const dreh=flipDauer(),offen=(s.flips||0)-(s.flipP||0);if(restZeit()<(offen+1)*dreh*.94){toast('Zu wenig Höhe für den Flip');return true}
  if(!s.flips)s.flipDir=id===9?1:-1;s.flips=(s.flips||0)+1;if(id>=10)s.kork=(s.kork||0)+(id===10?-180:180);sfx('kick')}
 else if(id<=13){if(CFG.hand&&typeof handSpin==='function')handSpin(id===12?-1:1);else{s.kork=(s.kork||0)+(id===12?-360:360);sfx('kick')}}
 else{if(!SB())return false;if(s.bf&&s.bf.t<s.bf.D)return true;brettFlip(n)}
 s.tkN=(s.tkN||0)+1;return true}
// Rhythmus (Nero 13:05): zwei Klatscher dicht hintereinander (unter 0,33 s) sind ein eigener Platz
// Runde 44: drei einfache Rhythmen als Grundeinstellung. Klatsch-Klatsch (schnell) = Backflip, Klatsch-Klatsch-Klatsch (schnell) = dazu 360, Klatsch, Pause, Klatsch = Frontflip
function trickPlatz(art,n){const s=S,dk=s.klT===undefined?9:s.t-s.klT,schnell=dk<.33,sk=id=>SB()&&id>=8&&id<=11?14:id;s.klT=s.t;s.klN=schnell?(s.klN||1)+1:1;
 if(schnell&&s.klN>=3&&(CFG.kt|0))return trickTun(sk(CFG.kt|0));
 if(schnell&&(CFG.kd|0))return trickTun(sk(CFG.kd|0));
 if(!schnell&&dk>.45&&dk<1.1&&n>=2&&(CFG.kp|0))return trickTun(sk(CFG.kp|0));
 return trickTun(CFG[art+Math.min(n,3)]|0)}
function trickWisch(r){const t=performance.now(),H=HAND,dp=H.wl===r&&t-(H.wt||0)<450;H.wl=r;H.wt=t;return trickTun((dp?(CFG['w'+r+r]||CFG['w'+r]):CFG['w'+r])|0)}
{const u0=upd;upd=function(dt){const s0=S,war=s0&&s0.air&&mode==='play';u0(dt);const s=S;if(!s)return;if(war&&!s.air){if(mode==='play'&&s.tkN>=2){const p=60*s.tkN*(s.tkN-1);punkte(p,'Kombo ×'+s.tkN);toast('Kombo ×'+s.tkN+' +'+p)}s.tkN=0}}}
// Karte zoomen: Knöpfe in der Karte der offenen Welten
{const kz=()=>{if(typeof karteAuf!=='function'||karteAuf.zoom)return;const k0=karteAuf;karteAuf=function(von){const h2=$('kartem').querySelector('h2');if(h2)h2.style.display=OW[WE]?'none':'';if(OW[WE]){const v=2*WELTEN[WE].rand/WELTEN[WE].len,ba=Math.min(W-24,(H-128)/v);KARTEN.z=klem((W-24)/ba,1,4)}else KARTEN.z=1;k0(von);if(!OFFEN.an||typeof PLAN!=='undefined'&&PLAN.offen)return;const R=$('kpipes'),mk=(tx,f)=>{const b=document.createElement('button');b.className='sec';b.textContent=tx;b.onclick=()=>{KARTEN.z=klem(f(KARTEN.z),1,5);karteZeichnen()};R.insertBefore(b,R.firstChild)};mk('Kleiner −',z=>z/1.6);mk('Grösser +',z=>z*1.6);const T=$('kartem').querySelector('p');T.textContent='Mit dem Finger verschieben, mit den Knöpfen zoomen.'};karteAuf.zoom=1;if($('tokarte'))$('tokarte').onclick=()=>karteAuf('menu');if($('tokarte2'))$('tokarte2').onclick=()=>karteAuf('pausem')};if(typeof karteAuf==='function')kz();else if(typeof window!=='undefined'&&window.addEventListener)window.addEventListener('load',kz)}

// ===== Runde 43 (Nero 28.12., 17:37: «Bau alles») =====
// Landebahnen frei: nach dem Bau einer offenen Welt fliegt jedes Rail und jeder später gesetzte Kicker hinaus, der in der Landebahn eines Kickers liegt (bis 14 m dahinter, Kickerbreite plus 0,4 m)
function landFrei(){if(typeof OBJ==='undefined')return 0;const weg=new Set(),K=OBJ.filter(o=>o.t==='kick');
 for(const k of K){if(weg.has(k))continue;const ro=k.ro||0,L=KICK[k.kind].dep,hw=(k.hw||1.5)+.4;for(const o of OBJ){if(o===k||weg.has(o)||(o.t!=='rail'&&o.t!=='kick'))continue;const frueher=o.t==='kick'&&OBJ.indexOf(o)<OBJ.indexOf(k);
   const ol=o.t==='kick'?KICK[o.kind].dep:(o.len||0),r2=o.ro||0;for(let t=0;t<=ol;t+=.5){const a=o.x+t*Math.sin(r2)-k.x,b=o.d+t*Math.cos(r2)-k.d,u=a*Math.sin(ro)+b*Math.cos(ro),q=a*Math.cos(ro)-b*Math.sin(ro);if(u>L+.3&&u<L+14&&Math.abs(q)<hw){weg.add(frueher?k:o);break}}if(weg.has(k))break}}
 // Kicker und Rails, die in oder dicht an einer Station stehen oder in sie hinein führen (Runde 50)
 {const B=OBJ.filter(o=>o.t==='bergst'&&o.art!=='csg');for(const o of OBJ){if(weg.has(o)||(o.t!=='rail'&&o.t!=='kick'))continue;const ro=o.ro||0;for(const b of B){const R=b.art==='nagens'?44:b.art==='vorab'?24:b.g>=2?22:11;if([-5,2,9,16].some(t=>Math.hypot(o.x+Math.sin(ro)*t-b.x,o.d+Math.cos(ro)*t-b.d)<R)){weg.add(o);break}}}}
 // Kicker und Rails mit einem Liftmast im Anlauf oder in der Landung (Runde 54, Masten sind jetzt fest)
 if(!WA()){const B=OBJ.filter(o=>o.t==='mast');if(B.length)for(const o of OBJ){if(weg.has(o)||(o.t!=='rail'&&o.t!=='kick'))continue;const ro=o.ro||0,c=Math.cos(ro),sn=Math.sin(ro),L=o.t==='kick'?KICK[o.kind].dep+16:(o.len||0)+5,hw=(o.t==='kick'?(o.hw||KICK[o.kind].hw||1.5):.6)+.8;if(B.some(b=>{const x=b.x-o.x,d=b.d-o.d,u=x*sn+d*c;return u>-10&&u<L&&Math.abs(x*c-d*sn)<hw}))weg.add(o)}}
 if(!weg.size)return 0;for(let i=OBJ.length-1;i>=0;i--)if(weg.has(OBJ[i]))OBJ.splice(i,1);if(typeof KICKS!=='undefined')for(let i=KICKS.length-1;i>=0;i--)if(weg.has(KICKS[i]))KICKS.splice(i,1);return weg.size}

// ===== Kamera-Erkennung (Nero 28.12.): das Handy liegt auf dem Brett, die Frontkamera sieht den Fahrer. Erkannt werden Grabs (Hand am Fuss oder Brett), Pushen (ein Fuss geht weit hinaus), tief gehen (Pumpen) und beim Gleitschirm die Bremsen (Hände nach unten) =====
// Erkennung der Körperpunkte: MediaPipe Pose Landmarker (Google, Apache 2.0), zur Laufzeit geladen. Die Regeln unten (kamLes) sind eigen
const KAM={an:0,ok:0,t:0,txt:'',lenk:0,brems:0};
function kamText(q){KAM.txt=q;if(typeof document==='undefined')return;let e=document.getElementById('kamtxt');if(!e){e=document.createElement('div');e.id='kamtxt';e.style.cssText='position:fixed;left:50%;bottom:6px;transform:translateX(-50%);font:600 12px system-ui;color:#fff;background:rgba(0,0,0,.45);padding:3px 9px;border-radius:9px;z-index:60;pointer-events:none';document.body.appendChild(e)}e.textContent=q;e.style.display=q&&(CFG.kam===2||!KAM.ok)?'block':'none'}
// Kamerafenster (Nero 29.12., 07:15): kleines Bild mit dem, was die Kamera sieht, dazu das erkannte Skelett, die gerade zählende Strecke in Orange und vier Balken (voll = löst aus). Das Bild bleibt im Handy, es wird nur auf diese Fläche gezeichnet. Gespiegelt wie ein Spiegel
function kamFenster(L){if(typeof document==='undefined'||!document.body)return;const K=KAM,g=CFG.kamb===undefined?1:CFG.kamb;let c=document.getElementById('kamfen');if(!g||!kamGilt()&&!TVK.an()||!K.v||mode!=='play'){if(c)c.style.display='none';return}
 // Nero 29.12., 07:36: gleich gross wie die Karte, direkt rechts daneben, ein- und ausklappbar (antippen oder Taste T)
 if(!c){c=document.createElement('canvas');c.id='kamfen';c.style.cssText='position:fixed;z-index:6;border-radius:10px;cursor:pointer;touch-action:none;opacity:.92';for(const n of ['pointerdown','touchstart'])c.addEventListener(n,e=>{e.stopPropagation();if(n==='pointerdown'){e.preventDefault();kamKlapp()}},{passive:n==='touchstart'});document.body.appendChild(c)}
 const cv=document.getElementById('c'),ra=cv&&cv.clientWidth?cv.clientWidth/cv.width:1/(window.devicePixelRatio||1),Q=window.RADAR&&performance.now()-window.RADAR[3]<600?window.RADAR:null,zu=K.zu===undefined?(K.zu=(()=>{try{return localStorage.getItem('kf10_kamzu')==='1'?1:0}catch(e){return 0}})()):K.zu;
 const kw=Q?Q[2]*ra:CFG.hand?112:150,W=zu?38:g===2?Math.min(260,innerHeight*.6):kw,H=zu?30:W,F=zu?0:Math.max(27,W*.2),q=2;if(c.width!==Math.round(W*q)||c.height!==Math.round(H*q)){c.width=Math.round(W*q);c.height=Math.round(H*q)}
 Object.assign(c.style,{display:'block',width:W+'px',height:H+'px',left:(Q?(Q[0]+Q[2])*ra+8:18)+'px',top:(Q?Q[1]*ra:8)+'px'});
 const x=c.getContext('2d');x.setTransform(q,0,0,q,0,0);
 if(zu){x.clearRect(0,0,W,H);x.fillStyle='rgba(11,24,34,.72)';x.fillRect(0,0,W,H);x.fillStyle=L?'#fff':'#8fa0ad';x.fillRect(8,10,15,11);x.beginPath();x.moveTo(24,14);x.lineTo(30,10);x.lineTo(30,21);x.lineTo(24,17);x.fill();if(K.was&&performance.now()-K.wT<700){x.fillStyle='#ff5a2b';x.beginPath();x.arc(31,7,4,0,7);x.fill()}return}
 const vw=K.v.videoWidth||K.v.width||480,vh=K.v.videoHeight||K.v.height||360,ms=Math.max(W/vw,H/vh),bw=vw*ms,bh=vh*ms,ox=(W-bw)/2,oy=(H-bh)/2;
 x.fillStyle='#0b1822';x.fillRect(0,0,W,H);x.save();x.translate(W,0);x.scale(-1,1);try{x.drawImage(K.v,ox,oy,bw,bh)}catch(e){}x.fillStyle='rgba(8,18,32,.3)';x.fillRect(0,0,W,H);
 const t=performance.now(),k=W/190,P=i=>[ox+L[i].x*bw,oy+L[i].y*bh],vi=i=>L[i]&&(L[i].visibility===undefined?1:L[i].visibility),lin=(a,b,f,w)=>{x.strokeStyle=f;x.lineWidth=w*k;x.lineCap='round';x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(b[0],b[1]);x.stroke()};
 if(L){for(const [a,b] of [[11,12],[11,13],[13,15],[12,14],[14,16],[11,23],[12,24],[23,24],[23,25],[25,27],[24,26],[26,28]])if(vi(a)>.06&&vi(b)>.06){x.globalAlpha=Math.min(vi(a),vi(b))>.25?.95:.35;lin(P(a),P(b),'#fff',1.6)}x.globalAlpha=1;
  const M=(a,b)=>[ox+(L[a].x+L[b].x)/2*bw,oy+(L[a].y+L[b].y)/2*bh],sm=M(11,12),hm=M(23,24),vl=CFG.foot===1,jetzt=K.was&&t-K.wT<700?K.was:'';
  if(K.grab||/^Grab/.test(jetzt)){const h=K.grab===1||K.grab===5||K.grab===7?(vl?16:15):(vl?15:16);lin(sm,P(h),'#ff5a2b',4)}if(K.raus)lin(hm,P(vi(vl?28:27)>.06?(vl?28:27):vl?26:25),'#ff5a2b',4);if(K.tief)lin(P(23),P(24),'#ff5a2b',5);
  if(K.weg&&K.cx!==undefined){const m=[ox+K.cx*bw,oy+K.cy*bh];lin([m[0]-6,m[1]],[m[0]+6,m[1]],'#fff',2);lin([m[0],m[1]-6],[m[0],m[1]+6],'#fff',2);lin(m,sm,'#ff5a2b',2.5);if(K.bx!==undefined)lin(sm,[sm[0]+K.bx*26*k,sm[1]+K.by*26*k],'#2fe0c4',4)}
  for(const i of [0,11,12,13,14,15,16,23,24,25,26,27,28])if(vi(i)>.06){x.globalAlpha=vi(i)>.25?1:.4;x.fillStyle=i===13||i===14||i>26?'#2fb7a6':'#ffc72e';const a=P(i);x.beginPath();x.arc(a[0],a[1],2.8*k,0,7);x.fill()}x.globalAlpha=1}
 if(K.hp){x.fillStyle='#ff5a2b';for(const p of K.hp){x.beginPath();x.arc(ox+p.x*bw,oy+p.y*bh,2.2*k,0,7);x.fill()}}
 x.restore();x.fillStyle='rgba(11,24,34,.78)';x.fillRect(0,H-F,W,F);const fs=Math.max(8,W*.066);x.textBaseline='middle';x.textAlign='left';x.fillStyle='#fff';x.font='700 '+(fs+1)+'px system-ui,sans-serif';const w=K.schwarz?'Kamera belegt':!L?'niemand im Bild':TVK.an()&&TVK.dbg?'Füsse nicht im Bild':K.was&&t-K.wT<1300?K.was:'';if(w){x.fillStyle='rgba(11,24,34,.78)';x.fillRect(0,0,W,fs+9);x.fillStyle='#fff';x.fillText(w,6,fs*.5+5,W-12)}
 const E=CFG.kame||1,D=[['Hand',Math.max(L?Math.max(...(K.hr||[1,1]))-1:0,(K.hg||0)*.55),.55],['Fuss',L?K.lq||0:0,1],['Hüfte',L?(K.hue||1)-1:0,.25],['Weg',L?K.ab||0:0,1.1*E]],b=(W-12-12)/4;if(TVK.an())D.splice(0,4,...TVK.balken());x.font='600 '+fs+'px system-ui,sans-serif';D.forEach(([n,v,m],i)=>{const X=6+i*(b+4),p=Math.max(0,Math.min(1,v/m));x.fillStyle='rgba(255,255,255,.22)';x.fillRect(X,H-F+5,b,5);x.fillStyle=p>=1?'#ff5a2b':'#ffc72e';x.fillRect(X,H-F+5,b*p,5);x.fillStyle='#dbe5ec';x.fillText(n,X,H-F*.32,b)})}
function kamKlapp(){KAM.zu=KAM.zu?0:1;try{localStorage.setItem('kf10_kamzu',KAM.zu?'1':'0')}catch(e){}if(KAM.v)kamFenster(KAM.L||null)}
// Modell laden, auch schon vor der Kamera möglich. Version fest: 0.10.21 schickt keine Nutzungsdaten, neuere schon
async function kamModell(){if(KAM.pl)return;
  const eig=typeof window!=='undefined'&&window.MPFAD||'',B=eig||'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.21',m=await import(B+(eig?'/vision_bundle.js':'/vision_bundle.mjs')),fs=await m.FilesetResolver.forVisionTasks(B+'/wasm');
  // Von unten sieht die Kamera Gesäss, hinteres Bein, vordere Hand und eine Schulter: dafür das genauere Modell und eine tiefere Schwelle (Nero 29.12., 07:48)
  const M='https://storage.googleapis.com/mediapipe-models/',po=n=>m.PoseLandmarker.createFromOptions(fs,{baseOptions:{modelAssetPath:eig?eig+'/pose.task':M+'pose_landmarker/pose_landmarker_'+n+'/float16/latest/pose_landmarker_'+n+'.task',delegate:'GPU'},runningMode:'VIDEO',numPoses:1,minPoseDetectionConfidence:.3,minPosePresenceConfidence:.35,minTrackingConfidence:.35});
  try{KAM.pl=await po('full')}catch(e){KAM.pl=await po('lite')}
  if(!CFG.tv&&!eig&&!KAM.hl)m.HandLandmarker.createFromOptions(fs,{baseOptions:{modelAssetPath:M+'hand_landmarker/hand_landmarker/float16/latest/hand_landmarker.task',delegate:'GPU'},runningMode:'VIDEO',numHands:2,minHandDetectionConfidence:.35,minHandPresenceConfidence:.35,minTrackingConfidence:.35}).then(h=>{KAM.hl=h}).catch(()=>{});}
async function kamStart(){if(KAM.an||typeof navigator==='undefined'||!navigator.mediaDevices)return;KAM.an=1;kamText('Kamera startet …');
 try{const st=await navigator.mediaDevices.getUserMedia({video:{facingMode:'user',width:{ideal:480},height:{ideal:360}},audio:false});
  const v=document.createElement('video');v.muted=true;v.playsInline=true;v.setAttribute('playsinline','');v.srcObject=st;v.style.cssText='position:fixed;left:0;bottom:0;width:2px;height:2px;opacity:.01;pointer-events:none';document.body.appendChild(v);await v.play();KAM.v=v;
  await kamModell();
  KAM.ok=1;kamText('Kamera bereit')}
 catch(e){KAM.an=0;KAM.fehler=String(e&&e.message||e);kamText('Kamera geht nicht: '+KAM.fehler)}}
// Das Körpermodell erwartet den Kopf oben. Von unten liegt er irgendwo: das Bild wird gedreht, bis der Körper gefunden ist, und bleibt dann so
function kamPose(t){const K=KAM,V=K.v,r=K.rot||0,w=V.videoWidth||V.width,h=V.videoHeight||V.height;let q=V;if(r){const c=K.rc||(K.rc=document.createElement('canvas')),W=r%2?h:w,H=r%2?w:h;if(c.width!==W||c.height!==H){c.width=W;c.height=H}const x=c.getContext('2d');x.setTransform(1,0,0,1,0,0);if(r===1){x.translate(W,0);x.rotate(Math.PI/2)}else if(r===2){x.translate(W,H);x.rotate(Math.PI)}else{x.translate(0,H);x.rotate(-Math.PI/2)}x.drawImage(V,0,0);q=c}
 const a=K.pl.detectForVideo(q,t),l=a&&a.landmarks&&a.landmarks[0],sch=l?([11,12,23,24].reduce((u,i)=>u+(l[i].visibility===undefined?1:l[i].visibility),0)/4<.42):1;
 K.rs=sch?(K.rs||0)+1:Math.max(0,(K.rs||0)-2);if(K.rs>=(l?10:3)){K.rs=0;K.rot=(r+1)%4}
 return l?l.map(p=>({x:r===1?p.y:r===2?1-p.x:r===3?1-p.y:p.x,y:r===1?1-p.x:r===2?1-p.y:r===3?p.x:p.y,z:p.z,visibility:p.visibility})):null}
// Grab ohne Körper: greift er ans Brett, kommt die Hand nah an die Kamera und wird gross. Die eigene Handerkennung läuft auf dem Brett in der Luft und immer, wenn der Körper nicht sicher zu sehen ist
function kamHand(t){const K=KAM,s=S;K.hp=null;K.hg=0;if(!K.hl||!s||s.zuFuss)return;let a;try{a=K.hl.detectForVideo(K.v,t)}catch(e){return}kamHandLes(a&&a.landmarks||[],t)}
function kamHandLes(H,t){const K=KAM,V=K.v||{},q=(V.videoWidth||V.width||4)/(V.videoHeight||V.height||3),T=K.Tf||kamT(),R=[T[1],-T[0]],vl=CFG.foot===1?1:0,E=CFG.kame||1;let b=null,g=0;for(const h of H){const d=Math.hypot((h[0].x-h[9].x)*q,h[0].y-h[9].y);if(d>g){g=d;b=h}}
 if(!b){K.hn=0;return}K.hp=b;K.h0=K.h0?K.h0+(Math.min(g,K.h0*1.15)-K.h0)*.04:Math.min(g,.13);K.hg=g/(Math.max(.15,K.h0*1.45)*E);
 if(K.hg<1){K.hn=0;return}K.hn=(K.hn||0)+1;if(K.hn!==2||t-(K.gT||0)<500)return;
 const x=((b[0].x+b[9].x)/2-.5)*q,y=(b[0].y+b[9].y)/2-.5,l=x*T[0]+y*T[1],u=(x*R[0]+y*R[1])*(vl?1:-1),hv=l>-.05,id=Math.abs(l)>Math.abs(u)*1.3&&Math.abs(l)>.22?(l>0?6:7):u>0?(hv?2:1):(hv?3:5);K.gT=t;K.was='Grab '+TV[id][0];K.wT=t;kamGrab(id)}
// Kamera-Wächter: das iPhone hält die Kamera an, wenn eine andere App sie oder das Mikrofon übernimmt (Anruf, Sprachmodus). Schwarzes oder stehendes Bild wird erkannt und die Kamera neu geholt; das Spiel läuft derweil normal weiter
function kamWache(t){const K=KAM,v=K.v;if(!v||!v.srcObject||t-(K.wa||0)<700)return;K.wa=t;const tr=v.srcObject.getVideoTracks()[0];let hell=9;try{const c=K.wc||(K.wc=document.createElement('canvas'));c.width=16;c.height=12;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(v,0,0,16,12);const d=x.getImageData(0,0,16,12).data;hell=0;for(let i=0;i<d.length;i+=4)hell=Math.max(hell,d[i],d[i+1],d[i+2])}catch(e){}
 const tot=!tr||tr.readyState==='ended'||tr.muted||v.currentTime===K.wz||hell<7;K.wz=v.currentTime;if(!tot){K.wn=0;K.schwarz=0;return}if(v.paused)v.play().catch(()=>{});K.wn=(K.wn||0)+1;if(K.wn<3)return;K.schwarz=1;K.L=null;if(K.holt||t-(K.hT||-1e9)<Math.min(20000,3000*(K.hn||1)))return;K.holt=1;K.hT=t;K.hn=(K.hn||0)+1;try{tr&&tr.stop()}catch(e){}
 navigator.mediaDevices.getUserMedia({video:{facingMode:'user',width:{ideal:480},height:{ideal:360}},audio:false}).then(st=>{v.srcObject=st;return v.play()}).catch(()=>{}).then(()=>{K.holt=0;K.wn=0;K.wz=-1})}
// Gehen ohne Skelett: neben dem Brett ist oft nur eine Körperseite im Bild. Dann zählt, wie viel sich im Bild bewegt, ohne den Teil mit dem Fernseher
function ruckMass(a,b,w,h,T){let n=0,g=0;for(let y=0;y<h;y++)for(let x=0;x<w;x++){const u=((x+.5)/w-.5)*T[0]+((y+.5)/h-.5)*T[1];if(u>.12)continue;g++;if(Math.abs(a[y*w+x]-b[y*w+x])>14)n++}return g?n/g:0}
// Auf dem Brett (Runde 76): Von ganz unten sieht die Kamera fast nur die Beine. Die Körpererkennung setzt dort Schultern auf die Knie und ist sich dabei sicher. Darum zählt auf dem Brett kein Skelett mehr, nur noch:
// das Brett (Drehrate), die dunkle Masse der Beine im hinteren Bildteil und die Hände, wenn eine zu sehen ist
function kamAufB(){const s=S;return !!s&&!s.zuFuss&&!CFG.hand&&FUSS.sport()}
// Lage der Beine hinten: Schwerpunkt der dunklen Fläche quer zum Brett, + = Zehenseite, dazu die Bewegung dort
function beinLage(b,v,T){const R=[T[1],-T[0]],h=new Float32Array(32);let n=0,su=0;const I=[];for(let y=0;y<24;y++)for(let x=0;x<18;x++){const X=((x+.5)/18-.5)*.75,Y=(y+.5)/24-.5;if(X*T[0]+Y*T[1]>-.03)continue;const g=b[y*18+x];h[Math.min(31,g>>3)]++;n++;su+=Math.min(31,g>>3);I.push([y*18+x,X*R[0]+Y*R[1]])}
 let w=0,sb=0,best=-1,th=12;for(let i=0;i<31;i++){w+=h[i];if(!w)continue;if(w===n)break;sb+=i*h[i];const m1=sb/w,m2=(su-sb)/(n-w),q=w*(n-w)*(m1-m2)*(m1-m2);if(q>best){best=q;th=i}}
 let c=0,sx=0,be=0;for(const [i,r] of I){if((b[i]>>3)<=th){c++;sx+=r}if(v&&Math.abs(b[i]-v[i])>14)be++}return{x:c>n*.06?sx/c*(CFG.foot===1?1:-1):0,c:c/n,be:be/n}}
// Push: das Brett liegt ruhig (ein Fuss drückt es), und ein Bein schwingt weit neben die Mitte. Beim Fahren wackelt das Brett, und die Beine stehen in der Mitte
function beinPush(b,t){const K=KAM,q=K.bb||(K.bb={x:0,be:0,n:0,tP:-1e9,v:null,hi:0}),l=beinLage(b,q.v,K.Tf||kamT());q.v=b;q.x+=(l.x-q.x)*.5;q.be+=(l.be-q.be)*.5;const ru=BRET.rs(),E=CFG.kame||1,weit=Math.abs(q.x)>.095*E&&ru<6&&!BRET.leer(t);q.n=weit?q.n+1:0;
 // jeder Schwung ist ein Stoss: die Bewegung steigt an und fällt wieder
 if(q.be>.24)q.hi=1;const los=q.n>=3&&q.hi&&q.be>.2&&t-q.tP>900;if(!los)return 0;q.tP=t;q.hi=0;return q.x>0?1:-1}
function kamBrett(t){const K=KAM;K.L=null;K.sic=0;K.weg=0;K.raus=0;K.geh=0;let H=[];if(K.hl&&S)try{const a=K.hl.detectForVideo(K.v,t);H=a&&a.landmarks||[]}catch(e){}K.da=1;kamHandLes(H,t);kamArme(H,t);
 const p=K.rv?beinPush(K.rv,t):0;if(p){K.was='Push '+(p>0?'vor der Zehenkante':'hinter der Fersenkante');K.wT=t;kamPush(p)}kamFenster(null);if(CFG.kam===2)kamText((K.was&&t-K.wT<1500?K.was.toUpperCase()+' · ':'')+'Hände '+H.length+' · Bein '+(K.bb?K.bb.x.toFixed(2):'-')+' · Brett '+BRET.rs().toFixed(1))}
// Arme aus den erkannten Händen: vorne im Bild = vordere Hand. Eine nicht sichtbare Hand macht die normale Bewegung der Figur mit
function kamArme(H,t){const K=KAM,V=K.v||{},q=(V.videoWidth||V.width||3)/(V.videoHeight||V.height||4),T=K.Tf||kamT(),R=[T[1],-T[0]],sg=CFG.foot===1?1:-1;K.arm=K.arm||[null,null];const P=H.map(h=>{let x=0,y=0;for(const p of h){x+=p.x/h.length;y+=p.y/h.length}x=(x-.5)*q;y-=.5;return[x*T[0]+y*T[1],(x*R[0]+y*R[1])*sg]}).sort((a,b)=>b[0]-a[0]),N=[null,null];if(P.length>1){N[0]=P[0];N[1]=P[P.length-1]}else if(P.length){const l=P[0][0],w=K.armW;N[w!==undefined&&Math.abs(l)<.12?w:K.armW=l>0?0:1]=P[0]}
 for(const z of [0,1]){const n=N[z];if(!n){if(K.arm[z]&&t-(K.arm[z].t||0)>500)K.arm[z]=null;continue}const al=klem(n[0]*1.15-(z?-.16:.16),-.5,.5),qu=klem(n[1]*1.25,-.5,.5),r=Math.min(.55,Math.hypot(al,qu)),m=[al,qu,Math.sqrt(.58*.58-r*r)*.55],o=K.arm[z];K.arm[z]=o?[0,1,2].map(i=>o[i]+(m[i]-o[i])*.5):m;K.arm[z].t=t}}
function kamRuck(t,nur){const K=KAM,v=K.v;try{const c=K.kc||(K.kc=document.createElement('canvas'));c.width=18;c.height=24;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(v,0,0,18,24);const d=x.getImageData(0,0,18,24).data,b=new Float32Array(432);for(let i=0;i<432;i++)b[i]=d[i*4]*.3+d[i*4+1]*.59+d[i*4+2]*.11;if(nur){KAM.rv=b;KAM.rt=t;KAM.ruck=KAM.rgeh=0}else ruckEin(b,t)}catch(e){}}
function ruckEin(b,t){const K=KAM;if(K.rv){const m=ruckMass(K.rv,b,18,24,K.Tf||kamT()),dt=Math.min(.4,(t-(K.rt||t))/1000);K.ruck=(K.ruck||0)+(m-(K.ruck||0))*(1-Math.exp(-dt/.5));K.rgeh=K.ruck>(K.rgeh?.03:.045)?klem(1.2+(K.ruck-.03)*22,1.2,4):0}else K.ruck=K.rgeh=0;K.rv=b;K.rt=t}
function kamTick(){if(KAM.ok)kamWache(performance.now());if(KAM.schwarz){kamFenster(null);return}if(!KAM.ok||!KAM.v||KAM.v.readyState<2)return;if(TVK.an())return TVK.tick();const t=performance.now();if(t-KAM.t<(KAM.takt||90))return;KAM.t=t;const aufB=kamAufB();kamRuck(t,aufB);if(aufB){kamBrett(t);const d=performance.now()-t;KAM.ms=KAM.ms?KAM.ms+(d-KAM.ms)*.1:d;KAM.takt=KAM.ms>70?400:KAM.ms>45?220:KAM.ms>28?130:90;if(KAM.ms>60&&KAM.hl)KAM.hl=null;return}
 // zu Fuss mit einem Fuss wieder auf dem Brett: der andere stösst ab, das ist gleich Pushen
 if(S&&S.zuFuss&&S.fussKam&&KAM.rv&&!BRET.leer(t)&&BRET.rT-(KAM.fT||0)>0){const p=beinPush(KAM.rv,t);if(p){KAM.was='Push vom Laufen';KAM.wT=t;kamPush(p);return}}else KAM.bb=null;let L;try{L=kamPose(t);KAM.hz=(KAM.hz||0)+1;if(KAM.hl&&KAM.hz%2&&S&&!S.zuFuss&&(S.air||!L||(KAM.sic||0)<3))kamHand(t);else if(!(KAM.hz%2))KAM.hp=null}catch(e){return}
 {const d=performance.now()-t;KAM.ms=KAM.ms?KAM.ms+(d-KAM.ms)*.1:d;KAM.takt=KAM.ms>70?400:KAM.ms>45?220:KAM.ms>28?130:90;if(KAM.ms>60&&KAM.hl){KAM.hl=null}} // langsames Handy: seltener schauen, damit das Spiel flüssig bleibt
if(!L){if(KAM.da)KAM.lT=t;if(KAM.lT&&t-KAM.lT>900&&KAM.cx!==undefined){KAM.geh=0;KAM.gl=0;KAM.b0=undefined}KAM.sic=0;KAM.raus=0;KAM.rn=0;KAM.da=0;KAM.lenk=0;KAM.brems=0;KAM.L=null;kamFenster(null);if(CFG.kam===2)kamText('Kamera: niemand im Bild');return}KAM.da=1;KAM.L=L;{const V=KAM.v,q=(V.videoWidth||V.width||4)/(V.videoHeight||V.height||3);KAM.xm=q/2;kamLes(L.map(p=>({x:.5+(p.x-.5)*q,y:p.y,visibility:p.visibility})),t)}kamFenster(L);if(CFG.kam===2)kamText((KAM.was&&t-KAM.wT<1500?KAM.was.toUpperCase()+' · ':'')+(KAM.dbg||''))}
// Aus den 33 Körperpunkten (x, y von 0 bis 1) die Bewegungen lesen. Zweite Fassung (Nero 28.12., 19:22: die Kamera erkennt ihn, aber es passiert nichts): Das Handy liegt auf dem Brett und sieht von unten. Die Füsse sind dabei meist nicht im Bild, darum braucht es sie nicht mehr. Massstab ist die Schulterbreite im Bild, verglichen wird mit der eigenen Ruhehaltung (lernt langsam mit)
// Brettachse = Schulterlinie (er steht quer auf dem Brett). Zehenseite = dort, wohin die Nase zeigt
// Aufbau (Nero 29.12., 07:47): Das Handy liegt längs auf dem Brett, die Kamera vorne beim Fernseher, der Bildschirm nach oben. Damit ist im Kamerabild fest, wo der Fernseher ist (T) und wo rechts vom Brett ist (R). Das Bild ist nicht gespiegelt: was rechts vom Handy ist, liegt im Hochformat links
function kamT(){let a=0;try{a=screen.orientation&&typeof screen.orientation.angle==='number'?screen.orientation.angle:typeof window.orientation==='number'?window.orientation:0}catch(e){}const n=(((Math.round(a/90)+(KAM.tq||0))%4)+4)%4;return [[0,-1],[1,0],[0,1],[-1,0]][n]}
function kamLes(L,t){const K=KAM,D=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),ok=i=>L[i]&&(L[i].visibility===undefined?1:L[i].visibility)>.25,mid=(a,b)=>({x:(L[a].x+L[b].x)/2,y:(L[a].y+L[b].y)/2});
 if(!ok(11)||!ok(12)){K.dbg='Schultern nicht im Bild';return''}
 const E=CFG.kame||1,sm=mid(11,12),sw=Math.max(.03,D(L[11],L[12])),hm=ok(23)&&ok(24)?mid(23,24):sm,vl=CFG.foot===1?1:0,lern=(k,v)=>{K[k]=K[k]?K[k]+(Math.min(v,K[k]*1.15)-K[k])*.02:v;return K[k]};
 const T=K.Tf||kamT(),R=[T[1],-T[0]],mx=(L[11].x-L[12].x)/sw*(vl?1:-1),my=(L[11].y-L[12].y)/sw*(vl?1:-1); // m: gemessene Richtung zur vorderen Schulter
 // Auf dem Brett zeigt die vordere Schulter zum Fernseher. Steht sie über vier Sekunden quer dazu, dreht der Browser das Kamerabild anders als erwartet: dann T nachstellen
 if(!K.Tf&&!K.weg&&K.sic>4&&t-BRET.t<800){const l=mx*T[0]+my*T[1],q=mx*-T[1]+my*T[0];K.tw=Math.abs(l)<.35&&Math.abs(q)>.9?(K.tw||0)+Math.sign(q):0;if(Math.abs(K.tw)>40){K.tq=(K.tq||0)+Math.sign(K.tw);K.tw=0}}
 const ux=T[0],uy=T[1],nz=vl?-1:1; // Nose = zum Fernseher. Zehenseite: regular rechts vom Brett, goofy links
 const nah=sw/lern('sw',sw);let was='';
 // Sicher heisst: die Schultern springen seit fünf Bildern nicht und sind gut zu sehen. Nur dann darf die Kamera absteigen oder pushen
 {const v=i=>L[i].visibility===undefined?1:L[i].visibility,d=K.smX===undefined?9:Math.hypot(sm.x-K.smX,sm.y-K.smY)/sw;K.smX=sm.x;K.smY=sm.y;K.sic=d<.9&&sw>.05&&Math.min(v(11),v(12))>.45?Math.min(9,(K.sic||0)+1):0}
 // Ganz abgestiegen: die Schultermitte steht neben der gelernten Mitte (in Schulterbreiten). Auf dem Brett lernt sie Mitte und Brettachse langsam mit, zu Fuss bleiben beide stehen
 {const zf=S&&S.zuFuss,wb=K.sw||sw,quer=((sm.x-.5)*R[0]+(sm.y-.5)*R[1])/wb,lang=((sm.x-.5)*T[0]+(sm.y-.5)*T[1])/wb,sl=Math.abs(mx*T[0]+my*T[1]);K.cx=K.cy=.5;K.seite=quer;K.lang=lang;
  K.ab=Math.max(Math.abs(quer),sl<.5?Math.abs(quer)*1.6:0,-lang*.6); // zum Fernseher gedreht und seitlich versetzt heisst gehen
  const neb=K.ab>1.1*E;if(neb){K.nT=K.nT||t;if(t-K.nT>350)K.weg=1;K.zT=0}else if(K.ab<.75){K.zT=K.zT||t;if(t-K.zT>350)K.weg=0;K.nT=0}else K.nT=K.zT=0;
  // Blickrichtung: Schaut er zum Fernseher, läuft er geradeaus. Nach links gedreht läuft er links, nach rechts rechts (bis 90 Grad)
  let bx=-(L[11].y-L[12].y)/sw,by=(L[11].x-L[12].x)/sw;const nv=(L[0].x-sm.x)*bx+(L[0].y-sm.y)*by,vs=ok(0)&&Math.abs(nv)>.12*sw?Math.sign(nv):K.bx!==undefined&&zf?Math.sign(bx*K.bx+by*K.by)||1:Math.sign(bx*T[0]+by*T[1])||1;bx*=vs;by*=vs;K.bx=bx;K.by=by;
  {let w=Math.atan2(bx*R[0]+by*R[1],bx*T[0]+by*T[1])*57.3;if(Math.abs(w)>125)w-=180*Math.sign(w);K.bw=K.bw===undefined?w:K.bw+(w-K.bw)*.35;{const nv=L[0].visibility===undefined?.86:L[0].visibility;K.nv=(K.nv===undefined||!zf?.86:K.nv)+(nv-(K.nv===undefined||!zf?.86:K.nv))*.15;const m=K.nv<.765?-1:K.nv>.925?1:0;if(m!==K.nvM){K.nvM=m;K.nvT=t}if(t-(K.nvT||0)>450)K.blick=m*-(Math.sign(quer)||1)*90}K.dreh=K.bw;K.gl=!zf||!K.geh||Math.abs(K.bw)<16?0:klem((K.bw-Math.sign(K.bw)*16)/50,-1,1)}
  if(K.weg!==K.wegV){if(K.wegV!==undefined||K.weg)was=K.weg?'Neben dem Brett':'Auf dem Brett';K.wegV=K.weg}if(K.weg!==undefined&&(!K.weg||K.sic>4))kamSteig(K.weg)}
 // Grab: eine Hand geht deutlich weiter hinaus als in Ruhe (zum Brett hinunter heisst von unten gesehen: nach aussen). Richtung sagt den Grab: zur Nose, zum Tail, sonst Zehen- oder Fersenseite
 // Nero 29.12., 07:12: vor allem die Handbewegung zählt. Beim Greifen kommt die Hand so nah an die Kamera, dass sie am Bildrand verschwindet: darum gelten auch geschätzte Punkte ausserhalb des Bildes, und eine Hand, die schnell nach aussen fährt und dann weg ist, gilt als gegriffen
 let grab=0,hr=[0,0],gb=0;K.hd=K.hd||{};for(const [i,li] of [[15,1],[16,0]]){const q=K.hd[i],vi=L[i]?(L[i].visibility===undefined?1:L[i].visibility):0;let dx,dy,r;const nahG=q&&t-q.t<450;
  if(vi>.25||(vi>.06&&nahG&&(Math.abs(L[i].x-.5)>(K.xm||.5)||L[i].y<0||L[i].y>1))){dx=L[i].x-sm.x;dy=L[i].y-sm.y;r=Math.hypot(dx,dy)/sw;const h=K.hd[i]={x:dx/sw,y:dy/sw,r:r,t:t,v:0};if(q&&t>q.t&&t-q.t<450)h.v=q.v*.4+.6*(r-q.r)*1000/(t-q.t)}
  else if(nahG&&(q.v>2.2||q.weg)&&q.r>1.0){dx=q.x*sw;dy=q.y*sw;r=q.r+1.2;q.weg=1;if(q.t0===undefined)q.t0=t;if(t-q.t0<350)q.t=t-90}else continue;
  const b=K['h'+i]?K['h'+i]:r;if(r<b*1.4||!K['h'+i])lern('h'+i,r);hr[li?0:1]=r/b;if(r<b*1.55*E||r<1.2||r/b<gb)continue;gb=r/b;
  const al=dx*ux+dy*uy,qu=(dx*-uy+dy*ux)*nz,hv=li===vl;grab=Math.abs(al)>Math.abs(qu)*1.2?(al>0?6:7):qu>0?(hv?2:1):(hv?3:5)}
 if(K.weg)grab=0; // neben dem Brett schwingen die Arme zum Gehen
 K.gn=grab?(K.gn||0)+1:0;if(K.gn===2&&t-(K.gT||0)>500){K.gT=t;was='Grab '+TV[grab][0];kamGrab(grab)}K.grab=grab;
 // Pumpen = die Hüfte geht auf und ab (Nero 29.12., 07:15). Von unten gesehen: geht die Hüfte tiefer, werden die beiden Hüftpunkte im Bild breiter. Verglichen wird mit der eigenen Ruhe; sind die Hüften nicht zu sehen, gelten die Schultern
 let hue=nah;if(ok(23)&&ok(24)){const h=D(L[23],L[24]),b=lern('hw',h);hue=h/b}K.hue=hue;
 const tief=hue>(K.tief?1.12:1.25)*E;if(tief&&!K.tief){K.tT=t;if(!grab&&!K.gn&&!K.weg){was=was||'Pumpen';kamPump()}}else if(!tief&&K.tief&&t-K.tT<1200&&!grab&&!K.weg)was=was||'Pumpen: hoch';K.tief=tief;
 // Pushen: ein Bein (Knie oder Fuss, was sichtbar ist) geht weit hinaus. Seite: vor der Zehenkante oder hinter der Fersenkante
 let lr=0,lp=null;for(const i of [25,26,27,28])if(ok(i)){const r=D(L[i],hm)/sw;if(r>lr){lr=r;lp=L[i]}}
 // Nero 29.12.: verglichen wird das hintere Bein mit dem vorderen. Beim Tiefgehen und Lehnen bewegen sich beide gleich, beim Pushen nur eines. Zwei Masse: Lage des Knies quer zum Brett (in Schulterbreiten) und Richtung des Unterschenkels (Grad zur Zehenseite)
 let lq=0,sei=0;{const vis=i=>L[i]&&(L[i].visibility===undefined?1:L[i].visibility)>.07,q=p=>((p.x-hm.x)*-uy+(p.y-hm.y)*ux)*nz/(K.sw||sw),kv=vl?25:26,kh=vl?26:25,fv=vl?27:28,fh=vl?28:27,ler=(k,v)=>{K[k]=K[k]===undefined?v:K[k]+(v-K[k])*.03;return v-K[k]};let kd=0,sd=0;
  const w=(k,f)=>{const dx=L[f].x-L[k].x,dy=L[f].y-L[k].y;return Math.atan2((dx*-uy+dy*ux)*nz,Math.abs(dx*ux+dy*uy))*57.3};
  if(vis(kv)&&vis(kh)){const v=q(L[kh])-q(L[kv]);kd=K.raus?v-(K.kd||0):ler('kd',v);if(vis(fv)&&vis(fh)){const g=w(kh,fh)-w(kv,fv);sd=K.raus?g-(K.sd||0):ler('sd',g)}}
  // Der Fuss zählt zuerst (Nero 29.12., 07:15): sind beide Füsse im Bild, gilt ihr Abstand quer zum Brett
  const fuss=a=>a.find(i=>L[i]&&(L[i].visibility===undefined?1:L[i].visibility)>.35&&Math.abs(L[i].x-.5)<(K.xm||.5)&&L[i].y>0&&L[i].y<1),iv=fuss(vl?[27,31,29]:[28,32,30]),ih=fuss(vl?[28,32,30]:[27,31,29]);let fd=0,fo=0;
  if(iv&&ih){const v=q(L[ih])-q(L[iv]);fd=K.raus?v-(K.fd||0):ler('fd',v);fo=1}
  if(fo){sei=fd>.8*E?1:fd<-.8*E?-1:0;lq=Math.abs(fd)/.8}else{sei=kd<-1.1*E||sd<-34*E&&kd<-.3?-1:sd>38*E||kd>1.1*E?1:0;lq=Math.max(Math.abs(kd)/1.1,Math.abs(sd)/38)}
  if(lp&&!sei&&!fo){const b=lern('lr',lr);if(lr>b*1.4*E&&!tief){sei=((lp.x-hm.x)*-uy+(lp.y-hm.y)*ux)*nz>0?1:-1;lq=Math.max(lq,lr/b/1.4)}}
  // Vom Laufen mit einem Fuss aufs Brett und mit dem anderen abstossen: das ist gleich Pushen (Nero 29.12., 07:49). Das Brett bewegt sich dabei, und er steht nah daran
  const rauf=S&&S.zuFuss&&S.fussKam&&t-BRET.t<600&&K.ab<1.5;if(K.weg&&!rauf||S&&S.zuFuss&&!rauf||K.sic<3)sei=0;K.rn=sei?(K.rn||0)+1:0;const raus=K.rn>=2;if(raus&&!K.raus&&t-(K.pT||0)>350){K.pT=t;K.pSeite=sei>0?'vor':'hinter';if(!grab)was='Push '+(sei>0?'vor der Zehenkante':'hinter der Fersenkante');kamPush(sei)}if(raus)K.rausT=t;K.raus=raus||(sei&&K.raus)?1:0}
 // Gleitschirm: Hände zur Hüfte hinunter = Bremse. Einseitig lenkt, beidseitig bremst
 if(ok(23)&&ok(24)){const rumpf=Math.max(.02,D(sm,hm)),bl=ok(15)?klem(1.25-D(L[15],L[23])/rumpf,0,1):0,br=ok(16)?klem(1.25-D(L[16],L[24])/rumpf,0,1):0;K.lenk=klem(br-bl,-1,1);K.brems=Math.min(bl,br);if(!was&&K.brems>.5&&OFFEN.an&&OFFEN.W.flieg)was='Bremse'}else{K.lenk=0;K.brems=0}
 // Haltung übernehmen (Nero 19:23): wo die Hände von unten gesehen gegenüber der eigenen Schulter stehen, dorthin gehen auch die Hände der Figur. Die Höhe sieht die Kamera von unten nicht: je weiter aussen, desto höher (gestreckter Arm), nahe am Körper hängt der Arm
 K.arm=K.arm||[null,null];for(const [i,sh,li] of [[15,11,1],[16,12,0]]){const z=li===vl?0:1;const eb=i-2,se=j=>L[j]&&(L[j].visibility===undefined?1:L[j].visibility)>.12;let hx=0,hy=0;if(se(i)){hx=L[i].x;hy=L[i].y}else if(se(eb)){hx=L[eb].x+(L[eb].x-L[sh].x)*.85;hy=L[eb].y+(L[eb].y-L[sh].y)*.85}else{if(K.arm[z]&&t-(K.arm[z].t||0)>700)K.arm[z]=null;continue}const dx=(hx-L[sh].x)/sw*.37,dy=(hy-L[sh].y)/sw*.37,al=klem(dx*ux+dy*uy,-.55,.55),qu=klem((dx*-uy+dy*ux)*nz,-.55,.55),r=Math.min(.57,Math.hypot(al,qu)),n=[al,qu,Math.sqrt(.58*.58-r*r)],o=K.arm[z];K.arm[z]=o?[o[0]+(n[0]-o[0])*.5,o[1]+(n[1]-o[1])*.5,o[2]+(n[2]-o[2])*.5]:n;K.arm[z].t=t}

 // Gehen: auf der Stelle marschieren. Gezählt werden Wechsel von Armen, Knien und Oberkörper in den letzten 1,5 s; das deutlichste der drei gibt das Tempo
 {const osz=(k,g,sch)=>{const o=K['o_'+k]||(K['o_'+k]={m:g,v:0,z:[]});o.m+=(g-o.m)*.08;const x=g-o.m,v=x>sch*E?1:x<-sch*E?-1:0;if(v&&v!==o.v){o.v=v;o.z.push(t)}while(o.z.length&&t-o.z[0]>1500)o.z.shift();return o.z.length>=3?o.z.length/1.5:0},wb=K.sw||sw,fx=K.bx||0,fy=K.by||0;let g=0;
  if(ok(15)&&ok(16))g=Math.max(g,osz('arm',(((L[15].x-L[11].x)-(L[16].x-L[12].x))*fx+((L[15].y-L[11].y)-(L[16].y-L[12].y))*fy)/sw,.18));
  if(ok(25)&&ok(26))g=Math.max(g,osz('knie',((L[25].x-L[26].x)*fx+(L[25].y-L[26].y)*fy)/wb,.26));
  g=Math.max(g,osz('wieg',((L[11].x+L[12].x)/2*-fy+(L[11].y+L[12].y)/2*fx)/wb,.17));K.geh=g;if(g&&!grab&&S&&S.zuFuss)was=was||(K.gl?'Gehen, dreht '+(K.gl>0?'rechts':'links'):'Gehen')}
 // Messwerte für die Anzeige: Hand links und rechts, Bein, Nähe, je im Verhältnis zur Ruhe (1,0 = Ruhe). Ausgelöst wird bei Hand 1,55, Bein 1,0 (0 = Ruhe), Hüfte 1,25
 K.hr=hr;K.lq=lq;K.dbg=(K.ab>.5?'Neben der Mitte '+K.ab.toFixed(1)+' · ':'')+'Hand '+hr[0].toFixed(1)+' / '+hr[1].toFixed(1)+' · Bein '+lq.toFixed(1)+' · Hüfte '+hue.toFixed(2);if(was){K.was=was;K.wT=t}
 return was}
function kamGrab(id){const s=S;if(!s||mode!=='play')return;if(OFFEN.an&&(OFFEN.W.surf||OFFEN.W.flieg)){handGrab();return}if(s.air&&!s.trickGrab){trickTun(id);return}
 // am Boden: der Grab wird für den nächsten Sprung vorgemerkt (2 s), damit Greifen kurz vor dem Absprung zählt
 s.kamVor=id;s.kamVT=s.t;toast('Kamera: '+TV[id][0]+' erkannt')}
// Auf der stehenden Welle heisst Klatschen (auch Knopf und Leertaste) Sprung. Vorher ging der Klatscher in den Absprung vom Schnee und verpuffte
{const c0=clap;clap=function(){const s=S;if(mode==='play'&&s&&!(s.count>0)&&s.sf&&OFFEN.an&&OFFEN.W.surf&&!(s.sf.luft>0)){const n=performance.now();if(n-lastClap<190)return;lastClap=n;s.pop=1;return}return c0.apply(this,arguments)}}
// ===== Tastatur (Nero 28.12., 23:08): Spielen am Computer. Die erste Spieltaste schaltet um, bewegt sich danach ein Handy-Sensor oder berührt jemand den Bildschirm, geht es zurück =====
// Pfeile oder WASD fahren, rechte Hand oder linke Hand macht Tricks: jede Trick-Taste gibt es auf beiden Seiten
const KB={an:0,t:{},seit:{},x:0,y:0,lad:0,laT:0,puT:0,seite:1,
 BEL:{ArrowLeft:'li',KeyA:'li',ArrowRight:'re',KeyD:'re',ArrowUp:'vor',KeyW:'vor',ArrowDown:'zur',KeyS:'zur',Space:'sprung',ShiftLeft:'schnell',ShiftRight:'schnell',KeyE:'grab',KeyJ:'grab',KeyQ:'flip',KeyK:'flip',KeyR:'dreh',KeyL:'dreh',KeyC:'nose',KeyU:'nose',KeyX:'tail',KeyI:'tail',KeyB:'fuss',KeyN:'neu',KeyM:'karte',KeyH:'hilfe',KeyT:'kamfen',KeyF:'foto',KeyV:'foto',KeyP:'pause',Escape:'pause',Digit1:1,Digit2:2,Digit3:3,Digit4:4,Digit5:5,Digit6:6,Digit7:7,Digit8:8,Digit9:9,Digit0:11},
 ein(){if(this.an)return;this.an=1;this.vorH=CFG.hand;CFG.hand=2;const s=S;if(CFG.spinB===undefined){CFG.spinB=CFG.spin;CFG.pressB=CFG.press;CFG.whipB=CFG.whip}CFG.spin=1;CFG.press=0;CFG.whip=0;HAND.nul=8;HAND.z=HAND.zt=HAND.zr=0;HAND.jx=HAND.jy=0;yaw=yawZero;haveYaw=true;if(s){s.spin0=yaw;s.spinA=0}this.tipp()},
 aus(){if(!this.an)return;this.an=0;this.t={};keyTilt=0;HAND.jx=HAND.jy=0;CFG.hand=typeof IDX!=='undefined'&&typeof OPT!=='undefined'&&OPT.hand&&IDX.hand!==undefined?OPT.hand.v[IDX.hand][1]:this.vorH||0;if(!CFG.hand&&CFG.spinB!==undefined){CFG.spin=CFG.spinB;CFG.press=CFG.pressB;CFG.whip=CFG.whipB;delete CFG.spinB;delete CFG.pressB;delete CFG.whipB}},
 tipp(){if(typeof document==='undefined'||!document.body||this.gez)return;this.gez=1;const d=document.createElement('div');d.id='kbtipp';const st=document.createElement('style');st.textContent='.ov button:focus-visible,.ov select:focus-visible,.ov input:focus-visible{outline:3px solid #ffd23e;outline-offset:3px}';document.head.appendChild(st);d.style.cssText='position:fixed;left:50%;bottom:14px;transform:translateX(-50%);z-index:60;width:max-content;max-width:94vw;font:600 12px system-ui;color:#fff;background:rgba(8,18,32,.6);padding:6px 12px;border-radius:12px;text-align:center;line-height:1.55;pointer-events:none';d.innerHTML='Pfeile oder WASD: fahren, bremsen · Leertaste halten und loslassen: Sprung<br>In der Luft: E Grab · Q Flip · R Dreh · 1 bis 0 einzelne Tricks · H zeigt alle Tasten';document.body.appendChild(d);setTimeout(()=>d.remove(),9000)},
 // Taste gedrückt (n = Bedeutung). Gibt zurück, ob sie verbraucht ist
 ab(n){const T=this.t,s=S;if(n==='pause'){if(mode==='play')pause();else if(typeof FOTO!=='undefined'&&FOTO.an)FOTO.zu();else if(mode==='pause')this.knopf('resume');return true}
  if(mode!=='play'&&mode!=='fall')return this.menue(n);
  if(n==='kamfen'){if(kamGilt())kamKlapp();return true}
  this.ein();T[n]=1;if(!s)return true;this.seit[n]=s.t;const fl=OFFEN.an&&(OFFEN.W.flieg||OFFEN.W.surf),dir=T.li&&!T.re?-1:1,mxl=OFFEN.an&&OFFEN.W.mx&&s.air;
  if(mxl&&(n==='grab'||n==='flip'||n==='dreh'||n==='sprung'))return true; // Motocross in der Luft: die Tasten lehnen ihn, siehe tick
  if(n==='sprung'){if(fl||s.air||s.grind||s.zuFuss)clap();else{this.lad=1;this.laT=s.t}}
  else if(n==='grab'){this.stick();handGrab()}else if(n==='flip'){this.stick();handFlip()}
  else if(n==='dreh'){if(s.air||s.grind||fl)handSpin(dir,1);else if(OFFEN.an&&!OFFEN.W.mx){HAND.zl=dir;HAND.zt=Math.round(HAND.zt/180)*180+dir*180}}
  else if(typeof n==='number'){if(s.air&&!fl)trickTun(SB()&&n>=8?{8:14,9:15,11:16}[n]:n)}
  else if(n==='fuss')FUSS.knopfGeh();else if(n==='foto'){s.puH=1;FUSS.knopfPush()}
  else if(n==='neu')start(s.ev,s.at);else if(n==='karte'){pause();this.knopf('tokarte2')}else if(n==='hilfe'){pause();if(typeof setFrom!=='undefined')setFrom='pause';show('help')}
  return true},
 auf(n){const s=S;this.t[n]=0;if(n==='foto'&&s)s.puH=0;if(n==='sprung'&&this.lad){this.lad=0;if(!s||mode!=='play'||s.air||s.grind)return;const c=klem((s.t-this.laT)/.55,0,1),war=s.from;lastClap=-1e9;clap();if(s.air&&s.from==='jump')s.vy+=1.9*c;else if(s.pop&&c>.5)s.popG=Math.max(s.popG||1,1.05)}},
 stick(){const T=this.t;HAND.jx=(T.re?1:0)-(T.li?1:0);HAND.jy=(T.zur?1:0)-(T.vor?1:0)},
 knopf(id){const b=document.getElementById(id);if(b)b.click()},
 // In Menüs: Pfeile wählen, Eingabe oder Leertaste drückt
 menue(n){if(typeof document==='undefined')return false;if(n==='foto'&&mode==='pause'){this.knopf('fotob');return true}if(n==='neu'&&(mode==='end'||mode==='pause')){this.knopf(mode==='end'?'again2':'again1');return true}
  const o=document.querySelector('.ov.on');if(!o)return false;const L=[...o.querySelectorAll('button,select,input')].filter(b=>b.offsetParent!==null&&!b.disabled);if(!L.length)return false;const i=L.indexOf(document.activeElement);
  const r=n==='re'||n==='zur'?1:n==='li'||n==='vor'?-1:0;if(!r)return false;if(L.length===1){L[0].focus({preventScroll:true});o.scrollBy(0,r*140);return true}const b=L[i<0?(r>0?0:L.length-1):(i+r+L.length)%L.length];b.focus();if(b.scrollIntoView)b.scrollIntoView({block:'nearest'});return true},
 // je Zeitschritt: weiche Lenkung statt Ruck, Bremse, Anschieben, Ausholen
 tick(dt){const s=S,T=this.t;if(!this.an||!s||mode!=='play')return;const W=OFFEN.an?OFFEN.W:{},luft=s.air&&s.airT>.06&&!W.flieg,zx=(T.re?1:0)-(T.li?1:0),zy=(T.zur?1:0)-(T.vor?1:0),k=zx===0?9:Math.sign(zx)!==Math.sign(this.x)&&this.x?11:s.v>12?3.6:5;
  // In der Luft zählt eine gehaltene Fahrtaste erst nach kurzer Zeit, eine frisch gedrückte sofort: wer mit Gas oder in der Kurve abhebt, macht so keinen ungewollten Trick
  const neu=(n,w)=>T[n]&&(s.airT>w||s.t-(this.seit[n]||0)<s.airT)?1:0,mx=W.mx&&luft,lx=neu('re',.3)-neu('li',.3),ly=s.trickGrab?0:neu('zur',9)-neu('vor',9);
  this.x+=klem(zx*(T.schnell&&!luft?.6:1)-this.x,-k*dt,k*dt);keyTilt=mx?lx*.95:luft||s.grind?zx*(s.grind?.45:0):this.x;HAND.jx=luft&&!mx?lx:0;
  let y=0;if(mx)y=T.flip?1:T.grab&&restZeit()>.4?-1:0;else if(luft)y=ly;else if(W.flieg||W.surf||WA())y=zy*.9;else if(!W.mx&&T.vor)y=-.45;if(!mx&&T.nose)y=-1;if(!mx&&T.tail)y=1;this.y+=klem(y-this.y,-7*dt,7*dt);HAND.jy=this.y;
  if(s.count>0)return;const boden=!s.air&&!s.grind&&!W.flieg&&!W.surf&&!WA()&&!s.zuFuss&&!s.lift;
  if(W.mx&&!s.air){if(T.zur)s.v=Math.max(2,s.v-10*dt);else if(T.vor)s.v=Math.min(s.v+5*dt,(W.schub||19)*1.15)}
  // Bremsen: Brett quer stellen, solange die Taste gedrückt ist
  if(boden&&!W.mx&&T.zur&&!T.tail){if(!this.br){this.br=1;this.seite=zx||(Math.abs(this.x)>.1?Math.sign(this.x):1);this.zb=Math.round(HAND.zt/180)*180}HAND.zr=0;HAND.zl=this.seite;HAND.zt=this.zb+this.seite*88;if(!OFFEN.an)s.v=Math.max(3,s.v-6*dt)}
  else if(this.br){this.br=0;if(!s.air&&!s.grind)HAND.zt=this.zb}
  // Anschieben: Skateboard immer, Snowboard nur im Langsamen
  this.puT-=dt;if(boden&&!W.mx&&T.vor&&!T.zur&&!this.lad&&FUSS.sport()){if(!(s.puN>0)&&s.v<FUSS.vMax()-1.5)FUSS.push(1)}else if(boden&&!W.mx&&!OFFEN.an&&T.vor&&!T.zur&&this.puT<=0&&!this.lad&&(SB()?s.v<9:s.v<4.4)){this.puT=SB()?.7:.6;kamPush()}
  if(this.lad){if(s.air){this.lad=0;if(s.from!=='jump')s.vy+=.9*klem((s.t-this.laT)/.55,0,1)}else s.sq=Math.max(s.sq||0,.62*klem((s.t-this.laT)/.4,0,1))}},
 hilfe(){const h=document.getElementById('help');if(!h||document.getElementById('kbhilfe'))return;const g=document.createElement('div');g.className='grp';g.id='kbhilfe';const Z=[['Fahren','← → oder A D'],['Anschieben, Tempo, Gas','↑ oder W'],['Bremsen bis zum Stillstand','↓ oder S'],['Feiner lenken, zu Fuss rennen','Umschalt halten'],['Sprung: halten holt aus, loslassen springt','Leertaste'],['Grab (Pfeile wählen welchen)','E oder J'],['Flip (↑ vorwärts oder 360 Flip)','Q oder K'],['Drehen: in der Luft 360, am Boden auf Fakie','R oder L'],['Drehen, solange du hältst (in der Luft)','← →'],['Nose Press, Tail Press, Buttern mit ← →','C oder U, X oder I'],['Motocross in der Luft: Whip, Superman (mit ← → Nac-Nac), Backflip. Vor der Landung loslassen','← →, E halten, Q halten'],['Gleitschirm: Kurve, Tempo, Bremse; Wingover, Looping, SAT','Pfeile; E, Q, R'],['Einzelne Tricks: Indy, Mute, Melon, Method, Stalefish, Nosegrab, Tailgrab','1 bis 7'],['Backflip, Frontflip, Cork (Skate: Kickflip, Heelflip, 360 Flip)','8, 9, 0'],['Pushen (Knopf im Bild, sobald er langsam genug ist)','F'],['Absteigen (fast im Stillstand), wieder aufs Brett','B'],['Zu Fuss: gehen, rennen, mit dem Skateboard aufspringen und abspringen','↑, Umschalt dazu, Leertaste'],['Pause, Karte, Neustart, diese Hilfe','P oder Esc, M, N, H'],['Foto-Modus','F in der Pause'],['Menüs','Pfeile wählen, Eingabe drückt']];
  g.innerHTML='<h3>Am Computer: Tastatur</h3>'+Z.map(z=>'<p><b>'+z[1]+':</b> '+z[0]+'</p>').join('');const e=h.querySelector('.grp');if(e)h.insertBefore(g,e);else h.appendChild(g)}};
if(typeof addEventListener==='function'&&typeof document!=='undefined'&&document.addEventListener){
 const feld=e=>/^(INPUT|TEXTAREA|SELECT)$/.test(e.target&&e.target.tagName||'')&&e.target.type!=='button';
 addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey||feld(e))return;const n=KB.BEL[e.code];if(n===undefined)return;const spiel=mode==='play'||mode==='fall';if(e.repeat&&spiel){e.preventDefault();return}if((n==='sprung')&&!spiel)return;if(KB.ab(n)){e.preventDefault();if(spiel&&document.activeElement&&document.activeElement.blur)document.activeElement.blur()}});
 addEventListener('keyup',e=>{const n=KB.BEL[e.code];if(n===undefined)return;if(mode==='play'||mode==='fall')e.preventDefault();KB.auf(n)});
 addEventListener('blur',()=>{KB.t={};KB.lad=0});addEventListener('touchstart',()=>KB.aus(),{passive:true});
 addEventListener('deviceorientation',e=>{if(e.beta===null)return;const q=[e.beta||0,e.gamma||0];if(!KB.an){KB.be=q;return}if(KB.be&&(Math.abs(q[0]-KB.be[0])>5||Math.abs(q[1]-KB.be[1])>5))KB.aus()});
 // Kommen keine Sensordaten (Freigabe verpasst oder abgelehnt), sagt es das Spiel und ein Tipp fragt noch einmal. Vorher blieb die Steuerung einfach tot
 if(document.body){let oT=0,bT=0;addEventListener('deviceorientation',e=>{if(e.beta!==null)oT=performance.now()});const sb=document.createElement('button');sb.id='sensb';sb.textContent='Keine Bewegungsdaten. Hier tippen und erlauben';sb.style.cssText='position:fixed;left:50%;top:38%;transform:translateX(-50%);z-index:40;display:none;font:700 17px system-ui,sans-serif;padding:14px 20px;border:0;border-radius:14px;background:#e8642c;color:#fff;min-height:52px;max-width:80vw';document.body.appendChild(sb);
 const frag=()=>{for(const D of [window.DeviceOrientationEvent,window.DeviceMotionEvent])if(D&&D.requestPermission)D.requestPermission().then(r=>{if(r!=='granted')sb.textContent='Abgelehnt. Safari ganz schliessen, neu öffnen und «Erlauben» wählen'}).catch(()=>{});removeEventListener('deviceorientation',onOri);removeEventListener('devicemotion',onMot);addEventListener('deviceorientation',onOri);addEventListener('devicemotion',onMot)};sb.addEventListener('click',e=>{e.stopPropagation();frag()});for(const n of ['touchstart','pointerdown'])sb.addEventListener(n,e=>e.stopPropagation(),{passive:true});
 const tast=typeof matchMedia==='function'&&matchMedia('(pointer:coarse)').matches;setInterval(()=>{const n=performance.now(),sp=mode==='play'&&!CFG.hand&&!CFG.tv&&!KB.an&&tast;if(!sp)bT=n;sb.style.display=sp&&n-bT>2500&&n-oT>2500?'block':'none'},300)}
 try{KB.hilfe()}catch(e){}}
{const u0=upd;upd=function(dt){KB.tick(dt);u0(dt)}}
{const st0=start;start=function(){const r=st0.apply(this,arguments);if(typeof matchMedia==='function'&&!CFG.hand&&matchMedia('(pointer:fine)').matches)KB.tipp();if(KB.an){CFG.whip=0;KB.br=0;KB.lad=0;KB.x=KB.y=0}return r}}

// ===== Pushen und Gehen (Runde 55, Auftrag Nero 29.12., 06:23) =====
// Drei Stufen: fahren · ein Fuss unten (pushen, unter SCHW.push) · ganz abgestiegen (gehen, erst fast im Stillstand, unter SCHW.geh). Der gleiche Knopf bringt ihn vom Gehen zurück aufs Brett: Skateboard mit Anlauf und Aufspringen, Snowboard hält an und schnallt sich an
// s.be = laufende Bewegung {n: loesen | abschn | anschn | absprung | auf, t, D}; s.fuss = hinterer Fuss frei (Snowboard); s.puN = Stösse, die noch kommen; s.puP = Phase des Stosses 0 bis 1; s.puSd = Seite des Fusses: 1 vor der Zehenkante, -1 hinter der Fersenkante
const FUSS={DAU:{loesen:.75,zu:1.0,abschn:1.5,anschn:2.1,absprung:.4,auf:.46},
 sport(){const W=OFFEN.an?OFFEN.W:null;return !!W&&!WA()&&!W.mx&&!W.flieg&&!W.surf},
 ok(){const s=S;return !!s&&mode==='play'&&!(s.count>0)&&this.sport()&&!s.grind&&!s.lift&&!s.pipe},
 vPush:()=>(SK?7.5:6)+(!CFG.hand&&kamGilt()?2.5:0),vGeh:()=>1.4,vMax:()=>SK?9.5:7.4,
 kannPush(){const s=S;return this.ok()&&!s.air&&!s.zuFuss&&(!s.be||s.be.n==='zu')&&s.v<this.vPush()},
 kannGeh(){const s=S;return this.ok()&&!s.air&&!s.zuFuss&&!s.be&&s.v<this.vGeh()},
 // rollt er von selbst an? Wer einen Knopf, die Tastatur oder die Kamera zum Pushen hat, muss selber pushen. Auf dem Brett ohne Kamera bleibt es wie bisher
 roll(){if(!this.sport()||CFG.roll===1)return true;if(CFG.roll===2)return false;return !(CFG.hand||KB.an)},
 los(n){S.be={n:n,t:0,D:this.DAU[n]}},
 gerade(){const s=S;s.halt=0;s.haltT=0;if(CFG.hand){HAND.zr=0;HAND.bu=0;HAND.mx=0;HAND.zt=Math.round(HAND.zt/180)*180}},
 // n Stösse, seite 1 oder -1. Ohne Angabe: Snowboard hinter der Fersenkante, Skateboard vor der Zehenkante
 push(n,seite){const s=S;if(!s)return false;if(s.puN>0&&this.ok()&&!s.air&&!s.zuFuss&&s.v<this.vMax()){s.puN=Math.max(s.puN,n||1);if(seite)s.puSd=seite;return true}if(!this.kannPush())return false;
  if(s.be)s.be=null;this.gerade();s.puSd=seite||(SK?1:-1);s.puN=n||1;s.puP=0;s.puI=0;s.puFr=0;if(!SK&&!s.fuss){s.fuss=1;this.los('loesen');toast('Hinterer Fuss aus der Bindung');sfx('land')}return true},
 // Snowboard: nach dem Pushen im Rollen mit dem hinteren Fuss wieder in die Bindung (Nero 29.12., 07:14)
 zu(){const s=S;if(!s||!s.fuss||s.be||s.puP!==undefined||s.air)return false;this.los('zu');sfx('kick');return true},
 ab(){const s=S;if(!this.kannGeh())return false;this.gerade();s.zuFuss=1;s.gb=undefined;s.fuss=0;s.fussKam=0;s.puN=0;s.puP=undefined;s.gehPh=0;s.gehT=s.abT=s.t;s.kp=null;s.wv=undefined;s.combo=null;this.los(SK?'absprung':'abschn');toast(SK?'Zu Fuss':'Bindung auf, zu Fuss');sfx('land');return true},
 // cave = gleich mit dem Aufspringen abspringen
 auf(cave){const s=S;if(!s||!s.zuFuss||s.air&&!SK||s.be&&s.be.n!=='absprung')return false;
  if(s.air){s.zuFuss=0;s.be=null;s.sprung='Caveman';toast('Caveman');sfx('kick');punkte(60,'Caveman');return true} // in der Luft unter die Füsse gelegt
 this.gerade();s.cave=cave?1:0;s.aufV=s.v;this.los(SK?'auf':'anschn');if(!SK)toast('Anhalten und anschnallen');sfx('kick');return true},
 knopfPush(){const s=S;if(this.push(3))return;if(s&&s.zuFuss)this.auf()},
 // Runde 73 (Nero 29.12., Test auf dem Brett): dort rollt er von selbst und wird nie langsam genug. Absteigen bremst darum zuerst ab (s.absT), über die Kamera und über den Knopf
 brett:()=>!CFG.hand&&!KB.an,
 knopfGeh(){const s=S;if(!s)return;if(s.zuFuss)this.auf();else if(this.brett()&&!s.be&&!s.air){s.absT=s.t+3;s.absK=0}else if(s.fuss&&s.v>=this.vGeh())this.zu();else if(!this.ab())toast(s.v>=this.vGeh()?'Zuerst fast anhalten':'Hier kann er nicht absteigen')},
 fertig(n){const s=S;s.be=null;if(n==='auf'){s.zuFuss=0;s.v=Math.max(s.aufV||0,1.2)+(s.aufV>3?.8:.2);this.gerade();if(s.aufV>3.6)punkte(40,'Anlauf');sfx('land');if(s.cave){s.cave=0;lastClap=-1e9;clap();if(s.air){s.sprung='Caveman';s.vy+=.4;punkte(60,'Caveman')}}}
  else if(n==='zu'){s.fuss=0;s.puFr=0;toast('Angeschnallt');sfx('land')}
  else if(n==='anschn'){s.zuFuss=0;s.fuss=0;this.gerade();toast('Angeschnallt');sfx('land')}},
 // Kippen mit einem Fuss auf dem Brett (Nero 29.12., 07:12): seitlich = Richtung, nach vorn = schneller, nach hinten = stehen. Null ist, wie das Brett nach dem Absteigen liegt; bleibt es 2,5 s ruhig, gilt die neue Lage als Null
 kipp(dt){const s=S,a=steerDeg()*CFG.inv,p=pressDeg(),k=s.kp||(s.kp={a,p,t:0,b:null,s:0,v:0});if(Math.abs(a-k.a)>1.3||Math.abs(p-k.p)>1.3){k.t=0}k.t+=dt;k.a+=(a-k.a)*Math.min(1,dt*7);k.p+=(p-k.p)*Math.min(1,dt*7);
  if(!k.b&&k.t>.45||k.b&&k.t>(k.p-k.b[1]>3?12:2.5)){k.b=[k.a,k.p];k.t=0}if(!k.b)return[0,0];const f=(x,n)=>Math.abs(x)<n?0:klem((x-Math.sign(x)*n)/8,-1,1);return[f(k.a-k.b[0],2.5),f(k.p-k.b[1],3)]},
 // Gehen mit der Kamera: er dreht sich um so viel, wie Nero sich dreht (90 Grad heisst 90 Grad), und dreht nicht weiter, solange er so stehen bleibt. Zurückdrehen zum Bildschirm lenkt nicht
 dreh(dt,s){const w=KAM.da&&KAM.sic>2?KAM.blick||0:(s.drS||0)*(s.drM||0),a=Math.max(0,Math.abs(w)-14)*90/76,g=Math.sign(w);if(a<=0||g!==s.drS){s.drS=g;s.drM=0}if(a>s.drM){s.drZ=(s.drZ||0)+g*(a-s.drM)/57.3;s.drM=a}const r=s.v>3?1.7:2.6,l=klem((s.drZ||0)/.3,-1,1);if(Math.abs(s.drZ||0)<.05)return 0;s.drZ-=l*r*dt;return l},
 // Eingabe beim Gehen: Tempo 0 bis 1 (gehen bis rennen) und Lenken -1 bis 1
 // Runde 80: wer weiter nach vorn drückt, kommt nach einer Sekunde von selbst ins Rennen; ganz leicht gedrückt bleibt er beim Gehen
 renn(z,ren,dt,vor){const s=S;s.reT=vor?Math.min(3,(s.reT||0)+dt):0;return z+(Math.max(z,ren)-z)*klem((s.reT-.9)/.9,0,1)},
 ein(dt,H){const s=S,ren=SK?5.9:4.8;if(KB.an){const T=KB.t;return[T.vor?(T.schnell?ren:this.renn(2.3,ren,dt,1)):this.renn(0,ren,dt,0),(T.re?1:0)-(T.li?1:0)]}
  if(CFG.hand){const y=-H[1];let z=y>.7?ren:y>.15?.8+1.9*(y-.15)/.55:0;
   // Runde 63 (Nero 29.12., 11:59): das Handy nach vorn neigen läuft los, je weiter, desto schneller. Null ist die Haltung beim Absteigen, zurück in diese Haltung heisst stehen
   if(CFG.hand===1){const b=HAND.bw||0;if(s.gb===undefined||HAND.nul>0)s.gb=b;const v=b-s.gb;s.gbL=v>(s.gbL?4.5:8)?1:0;if(s.gbL&&!(y<-.3))z=Math.max(z,klem(1.3+(ren-1.3)*(v-7)/9,1.2,ren))}z=this.renn(z,ren,dt,z>1.5);
   return[z,klem(H[0]+(CFG.hand===1?tiltSm:0),-1,1)]}
  // Auf dem Brett: marschieren (Kamera) gibt Tempo und Richtung, Kippen mit einem Fuss auch. Nach dem Absteigen läuft er vier Sekunden von selbst gemütlich los; ohne Kamera läuft er immer
  const k=this.kipp(dt),kam=kamGilt()&&KAM.ok,rg=KAM.rgeh&&performance.now()-(KAM.rt||0)<700?KAM.rgeh:0,ge=KAM.da&&KAM.geh?KAM.geh:rg,m=kam&&ge;if(kam&&!KAM.da&&!rg)return k[1]>0?[1.3+(ren-1.3)*k[1],klem(k[0]*.6,-1,1),1.4]:[0,0,0]; // niemand im Bild: stehen bleiben (Nero 29.12.: das leere Brett lag da, und er lief Kreise in den Schnee)
  let z=m?klem(.6+ge*.75,1.2,ren):!kam?2:s.t-(s.abT||0)<4?1.3:0;if(k[0])z=Math.max(z,1.3);if(k[1]>0)z=Math.max(z,1.3+(ren-1.3)*k[1]);else if(k[1]<-.25)z=0;
  return[z,klem(k[0]*.6+(m?this.dreh(dt,s):0),-1,1),kam&&!(k[1]<-.25)?1.4:0]}, // dritter Wert: so sanft wird er langsamer, damit der Anlauf beim Zurückspringen aufs Brett bleibt
 tick(dt,H){const s=S;if(!s||mode!=='play')return;if(!this.sport()){s.fuss=0;return}if(s.count>0)return;
  if(s.lift&&s.lift.L.art==='schlepp'){s.zuFuss=0;return}
  if(s.grind||s.pipe||s.lift){s.be=null;s.zuFuss=0;s.fuss=0;s.puN=0;s.puP=undefined;return}
  if(s.be){const b=s.be;if(b.n==='anschn'||b.n==='abschn'){s.v=Math.max(0,s.v-9*dt);s.vx=0;if(s.v<.25){s.v=0;b.t+=dt}}else b.t+=dt;if(b.t>=b.D)this.fertig(b.n)}
  if(s.zuFuss){const e=s.be&&s.be.n!=='absprung'?null:this.ein(dt,H);if(e){const z=e[0],a=z>s.v?(s.v<2?6:3):e[2]||8;if(!s.air){if(s.wv===undefined||s.be)s.wv=s.v;s.wv+=klem(z-s.wv,-a*dt,a*dt);s.v=s.wv;s.vx*=Math.max(0,1-10*dt);if(Math.abs(e[1])>.1&&!(OFFEN.wend>0))OFFEN.rot(e[1]*(s.v>3?1.7:2.6)*dt,s)}}
   else if(s.be.n==='auf')s.v=s.aufV||0;
   {const k=klem((s.v-2.5)/1.7,0,1),kk=k*k*(3-2*k),A=.1+.24*Math.min(1,s.v/2)+.1*kk;s.gehPh=(s.gehPh||0)+(s.air?0:Math.PI*(.56-.2*kk)*s.v/A*.8)*dt} // Schritte passend zum Tempo, damit die Füsse nicht rutschen
   if(!s.air&&s.v>1){const k=Math.floor(s.gehPh/Math.PI);if(k!==s.gehK){s.gehK=k;if(s.v>3)sfx('kick')}}
   if(!s.air)s.fussO=[OFFEN.px,OFFEN.pd,OFFEN.th];return}
  // Pushen
  if(s.air){s.puN=0;s.puP=undefined;if(s.fuss){s.fuss=0;s.be=null}return}
  if(s.puP!==undefined&&!(s.be&&s.be.n==='loesen')){const D=SK?.78:.66,p0=s.puP;s.puP+=dt/D;const a=.18,b=SK?.58:.55;if(s.puP>a&&p0<b){const k=(Math.min(s.puP,b)-Math.max(p0,a))/(b-a);s.v+=k*Math.max(0,SK?3.1*(1-s.v/12.5):2.6*(1-s.v/9.8))}if(p0<=a&&s.puP>a)sfx('boost');
   if(s.puP>=1){s.puN--;if(s.puH&&s.v<this.vMax())s.puN=Math.max(1,s.puN);if(s.puN>0&&s.v<this.vMax()){s.puP-=1;s.puI++}else{s.puN=0;s.puP=undefined;s.puE=s.t}}}
  // Snowboard: rollt er wieder, klickt der hintere Fuss von selbst ein; bleibt er langsam, steht der Fuss frei auf dem Brett
  if(s.fuss&&s.puP===undefined&&!s.be){const gd=(bergY(s.x,s.d+2,1)-bergY(s.x,s.d-2,1))/4;s.puFr=(s.puFr||0)+dt;const draus=kamGilt()&&KAM.ok&&KAM.raus;if(!draus&&(s.v>6.6||(gd<-.09&&s.v>2.6)||(s.puFr>1.6&&s.v>2.2)))this.zu()}
  // Auf dem Brett ohne Kamera wie bisher: im Flachen löst er den Fuss selbst und pusht
  if(!SK&&this.roll()&&!(kamGilt()&&CFG.kams)&&!s.be&&s.puP===undefined&&!s.halt){const gd=(bergY(s.x,s.d+2,1)-bergY(s.x,s.d-2,1))/4;s.fuT=s.v<4.4&&Math.abs(gd)<.07?(s.fuT||0)+dt:0;if(s.fuT>1.2){s.fuT=0;this.push(3)}}},
 knopf(){if(typeof document==='undefined'||!document.getElementById)return;const r=document.getElementById('recal');if(!r||!r.parentNode||document.getElementById('fussb'))return;const b=document.createElement('button');b.className='sec';b.id='fussb';b.textContent='Absteigen oder aufsteigen';b.onclick=()=>{const s=S;if(!s)return;mode='play';show('');last=performance.now();if(s.zuFuss)FUSS.auf();else{s.v=Math.min(s.v,1);if(!FUSS.ab())toast('Hier kann er nicht absteigen')}};r.parentNode.insertBefore(b,r);
  {const h=document.getElementById('help'),e=h&&h.querySelector('.grp');if(e){const g=document.createElement('div');g.className='grp';g.innerHTML='<h3>Pushen und Gehen (offene Welten)</h3><p><b>Push:</b> Der Knopf taucht auf, sobald du langsam genug bist. Einmal drücken gibt drei Stösse, halten pusht weiter. Beim Snowboard löst er dafür den hinteren Fuss.</p><p><b>Gehen:</b> Fast im Stillstand kommt der Knopf dazu. Er steigt ab und nimmt das Brett in die Hand. Stick ganz nach vorn heisst rennen.</p><p><b>Aufs Brett:</b> der gleiche Knopf. Mit dem Skateboard springst du aus dem Lauf auf, mit «Sprung» gleich in den Trick. Mit dem Snowboard hältst du an und schnallst dich an.</p><p><b>Mit der Kamera:</b> Ein Fuss neben das Brett heisst pushen, egal auf welcher Seite; mit dem anderen Fuss lenkst du durch Kippen. Ganz absteigen heisst gehen: auf der Stelle marschieren, je schneller, desto mehr rennt er. Dreh dich beim Marschieren dorthin, wohin er laufen soll, oder stell einen Fuss aufs Brett und kipp es. Wieder aufs Brett stehen heisst aufsteigen.</p>';e.after(g)}}
  // Knöpfe im Bild: tauchen erst auf, wenn er langsam genug ist
  const st=document.createElement('style');st.textContent='#beinui{position:fixed;z-index:6;display:flex;gap:12px;pointer-events:none;touch-action:none}#beinui button{pointer-events:auto;touch-action:none;user-select:none;-webkit-user-select:none;margin:0;border-radius:999px;border:2px solid #ffd23e;background:rgba(10,20,36,.62);color:#fff;font:700 15px system-ui,sans-serif;transition:transform .18s,opacity .18s;transform:scale(.4);opacity:0;visibility:hidden}#beinui button.da{transform:scale(1);opacity:1;visibility:visible}#beinui button:active{background:rgba(255,210,74,.6)}#beinui.hd{right:calc(212px + var(--sr,env(safe-area-inset-right)));bottom:16px}#beinui.hd button{width:78px;height:78px;padding:0;line-height:1.1}#beinui.tb{left:50%;bottom:6px;transform:translateX(-50%)}#beinui.tb button{padding:6px 16px}#beinui kbd{display:inline-block;min-width:1.3em;margin-right:7px;padding:1px 6px;border-radius:5px;background:#ffd23e;color:#14202e;font:800 13px system-ui;text-align:center}';document.head.appendChild(st);
  const U=document.createElement('div');U.id='beinui';const G=document.createElement('button'),Q=document.createElement('button');U.append(G,Q);(document.getElementById('root')||document.body).appendChild(U);
  const ab=(b,f,g)=>{b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();f()});if(g)for(const k of ['pointerup','pointercancel','pointerleave'])b.addEventListener(k,g);b.addEventListener('touchstart',e=>{e.stopPropagation()},{passive:true});b.addEventListener('contextmenu',e=>e.preventDefault())};
  ab(Q,()=>{if(S)S.puH=1;FUSS.knopfPush()},()=>{if(S)S.puH=0});ab(G,()=>FUSS.knopfGeh());let alt='';
  setInterval(()=>{if(mode!=='play'||!kamGilt()&&!TVK.an()){const q=document.getElementById('kamfen');if(q)q.style.display='none'}const s=S,an=!!s&&mode==='play'&&(CFG.hand>0||KB.an||s.zuFuss||s.v<(kamGilt()?6:3.4))&&FUSS.sport()&&!(typeof FOTO!=='undefined'&&FOTO.an),tb=KB.an?1:0,pu=an&&(FUSS.kannPush()||s.puN>0&&!s.zuFuss),ge=an&&(s.zuFuss?!(s.be&&s.be.n!=='absprung')&&(SK||!s.air):FUSS.kannGeh()||FUSS.brett()&&FUSS.ok()&&!s.air&&!s.be||s.fuss&&!s.be&&s.puP===undefined&&!s.air);
   const tx=s&&s.zuFuss?(SK?'Aufs Brett':'Anschnallen'):s&&s.fuss&&s.v>=FUSS.vGeh()?'Anschnallen':'Gehen',k=tb+tx;if(k!==alt){alt=k;U.className=tb?'tb':'hd';G.innerHTML=(tb?'<kbd>B</kbd>':'')+tx;Q.innerHTML=(tb?'<kbd>F</kbd>':'')+'Push';G.style.fontSize=!tb&&tx.length>9?'12px':''}
   G.classList.toggle('da',!!ge);Q.classList.toggle('da',!!pu)},90)}};
try{FUSS.knopf()}catch(e){console.error(e)}
// Beim Gehen und während er auf- oder absteigt gehen Stick und Neigen an die Beine, nicht ans Brett
// Die Kamera gilt nur auf dem Brett. In der Hand sieht sie den Spieler ganz anders und stieg für ihn ab, danach lenkte Kippen nur noch die Beine (Nero 29.12., 07:36: «die Bewegungssteuerung ist rausgefallen»)
function kamGilt(){return !!CFG.kam&&(!CFG.hand||KB.an&&!KB.vorH)}
// Spielweise unterwegs gewechselt: Mittellage neu nehmen, sonst zählt noch die Haltung von vorher
function handWechsel(){const s=S;if(!s||mode!=='play'||KB.an)return;if(s.hdA===undefined){s.hdA=CFG.hand;return}if(s.hdA===CFG.hand)return;s.hdA=CFG.hand;
 if(CFG.hand){if(CFG.spinB===undefined){CFG.spinB=CFG.spin;CFG.pressB=CFG.press;CFG.whipB=CFG.whip}CFG.spin=1;CFG.press=0;CFG.whip=1;HAND.nul=8;HAND.z=HAND.zt=HAND.zr=0;HAND.jx=HAND.jy=0;yaw=yawZero;haveYaw=true;tiltSm=0;if(s.zuFuss&&s.fussKam)FUSS.auf()}
 else{if(CFG.spinB!==undefined){CFG.spin=CFG.spinB;CFG.press=CFG.pressB;CFG.whip=CFG.whipB;delete CFG.spinB}HAND.jx=HAND.jy=0;tiltSm=0}s.spin0=yaw;s.spinA=0}
{const u0=upd;upd=function(dt){const s=S;let H=[HAND.jx||0,HAND.jy||0],kt=keyTilt;if(s&&s.puCd>0&&!SB())s.puCd-=dt;if(s&&FUSS.brett()&&CFG.kams&&kamGilt()&&!s.zuFuss&&!s.air&&!s.be&&!(s.count>0)&&FUSS.ok()&&BRET.leer(performance.now())){s.absT=s.t+.5;s.absK=1}if(s&&s.absT>s.t&&!s.zuFuss)s.halt=1;handWechsel();if(typeof kamTick==='function'&&(kamGilt()||TVK.an())){if(!KAM.an&&!KAM.fehler)kamStart();kamTick()}
  if(s&&s.zuFuss&&FUSS.sport()){HAND.jx=HAND.jy=0;keyTilt=0;const wb=bet,wg=gam;if(!CFG.hand)bet=gam=0;u0(dt);if(!CFG.hand){bet=wb;gam=wg}if(!KB.an){HAND.jx=H[0];HAND.jy=H[1];keyTilt=kt}s.halt=0;s.pr=0}else u0(dt);
  if(S===s&&s&&s.absT>s.t&&!s.zuFuss&&!s.air&&!s.grind&&!s.lift&&FUSS.ok()){s.v=Math.max(0,s.v-(6+s.v*.6)*dt);s.vx*=Math.max(0,1-6*dt);if(s.v<1.2){s.bt=null;s.be=null;if(FUSS.ab()){s.fussKam=s.absK?1:0;s.absT=0;s.absK=0}}}
  if(S===s)FUSS.tick(dt,H);if(s&&s.puT>0)s.puT-=dt}}
// Mit einem Fuss am Boden drückt der andere das Brett von selbst nach vorn: das ist kein Press und kein Ollie. Seitlich kippen lenkt weiter (Nero 29.12., 07:13). Zu Fuss zählen auch Schläge und Drehungen des liegenden Bretts nicht
// Das Brett hat immer Vorrang vor der Kamera (Nero 29.12., 07:46: Kompass, Ollie und Kippen waren weg, weil die Kamera ihn auf dem Brett verlor und das als «abgestiegen» galt)
// BRET.t: letzte Bewegung des Bretts, BRET.g: letzte kräftige Bewegung. Absteigen darf die Kamera nur, wenn das Brett ruhig liegt; bewegt es sich kräftig oder sieht ihn die Kamera nicht sicher daneben, steht er sofort wieder drauf
const BRET={t:-1e9,g:-1e9,w:0,ph:0,q:0,mx:0,bo:.1,rT:0,
 // Runde 73: Steht niemand auf dem Brett, liegt es ganz still (Drehrate im Mittel 0,1 Grad je Sekunde). Steht jemand noch so ruhig darauf, zittert es mindestens doppelt so stark. Daneben sieht die Kamera oft nur Rumpfseite und Hand, darum zählt das Brett zuerst
 mess(v,dt,t){this.s2=(this.s2||0)+(v*v-(this.s2||0))*(1-Math.exp(-dt/.3));const k=Math.min(v,.8);this.q+=(k*k-this.q)*(1-Math.exp(-dt/.35));const r=Math.sqrt(this.q);this.mx=Math.max(this.mx,v);if(this.mx>8)this.bo=r<this.bo?this.bo+(r-this.bo)*.05:Math.min(.2,this.bo+.0004*dt);if(r>klem(this.bo*1.6,.15,.32))this.rT=t},
 rs(){return Math.sqrt(this.s2||0)},
 leer(t){return this.mx>8&&t-(this.z||0)<400&&t-this.rT>900}};
function brettMot(e,t){const r=e.rotationRate;if(!r||r.alpha==null)return;const v=Math.hypot(r.alpha||0,r.beta||0,r.gamma||0),dt=Math.min(.05,BRET.z?(t-BRET.z)/1000:.016);BRET.z=t;BRET.mess(v,dt,t);if(v>5)BRET.t=t;BRET.w=v>5?BRET.w+v*dt:Math.max(0,BRET.w-20*dt);if(v>110)BRET.g=t;
 const s=S;if(!s||mode!=='play'||!s.zuFuss||!s.fussKam||!FUSS.sport())return;const neben=kamGilt()&&KAM.da&&KAM.weg&&KAM.sic>4;if(t-BRET.g<60||!neben&&BRET.w>7){s.zuFuss=0;s.fussKam=0;s.be=null;s.fuss=0;s.wv=undefined;BRET.w=0;KAM.weg=0;KAM.nT=t+1500;toast('Wieder auf dem Brett')}}
function EINF(){return false} // Runde 71: die Kamera nimmt Kippen, Kompass und Ollie nie mehr weg, auch nicht, wenn Absteigen über die Kamera an ist
// pressDeg (index.html) und whipDeg (spiel.js) fragen EINF ab, eingesetzt von patch10.py
// sinnMot (sinn.js) fragt STILL ab, eingesetzt von patch10.py
function STILL(){const s=S;return mode==='play'&&!!s&&FUSS.sport()&&(s.zuFuss||EINF())}
// Zu Fuss gibt es keinen Sturz: er bleibt vor dem Hindernis stehen
{const c0=crash;crash=function(m){const s=S;if(s&&s.zuFuss&&FUSS.sport()){if(s.fussO&&!s.air){const o=s.fussO,O=OFFEN,c=Math.cos(O.th),n=Math.sin(O.th),x=o[0]-n*.5,d=o[1]-c*.5;O.setz(O.th,x-(s.x*c+s.d*n),d-(-s.x*n+s.d*c));s.y=surf(s.x,s.d);O.fP=null}s.v=s.wv=0;s.vx=0;return}if(s){s.be=null;s.fuss=0;s.puN=0;s.puP=undefined}return c0.apply(this,arguments)}}
// Sprung beim Rennen mit dem Skateboard: aufspringen und gleich abspringen (Caveman). Sonst machen die Trick-Knöpfe zu Fuss nichts
{const c0=clap;clap=function(){const s=S;if(mode==='play'&&s&&FUSS.sport()&&(s.zuFuss||s.be&&s.be.n!=='loesen')){if(SK&&s.zuFuss&&!s.air&&s.v>1.6&&!s.be)FUSS.auf(1);return}return c0.apply(this,arguments)}}
{const zu=f=>function(){const s=S;if(mode==='play'&&s&&s.zuFuss&&FUSS.sport())return;return f.apply(this,arguments)};handGrab=zu(handGrab);handFlip=zu(handFlip);handSpin=zu(handSpin);trickTun=zu(trickTun)}
// alter Push-Knopf und ältere Aufrufe: in den offenen Welten der neue Push, sonst wie bisher
{const h0=handPush;handPush=function(){if(FUSS.sport()){FUSS.push(1);return}const s=S,c=s?s.puCd||0:0;h0();if(s&&(s.puCd||0)>c)s.puT=.5}}
function kamPump(){const s=S;if(!s||mode!=='play'||s.count>0||s.zuFuss)return;if(s.sf){s.sf.E=Math.min(1.2,s.sf.E+.14);sfx('kick');return}if(s.air||s.grind||!OFFEN.an||s.fl)return;const gd=(bergY(s.x,s.d+2,1)-bergY(s.x,s.d-2,1))/4;if(gd<-.04){s.v+=.7;sfx('kick')}}
// Push aus der Kamera, seite wie gesehen: 1 vor der Zehenkante, -1 hinter der Fersenkante. Beides gilt, auf beiden Brettern
function kamPush(seite){const s=S;if(!s||mode!=='play'||s.count>0||s.air||s.grind)return;if(FUSS.sport()){if(s.zuFuss){s.zuFuss=0;s.fussKam=0;s.be=null;s.fuss=SK?0:1;s.wv=undefined;KAM.weg=0;KAM.nT=performance.now()+900}FUSS.push(1,seite);return}if(typeof handPush==='function')handPush();if(!SB()&&s.v<6){s.v+=1.2;s.puT=.5;sfx('boost')}}
// Ganz vom Brett gestiegen (Kamera): der Körper ist neben der gewohnten Mitte oder nicht mehr im Bild. Wirkt erst fast im Stillstand. Steht er wieder über dem Brett, steigt die Figur auf
// Nero 29.12., 08:20: Kippen und Kompass waren immer noch weg. Die Kamera gibt nur noch dazu (Grab, Push, Pumpen) und nimmt nie die Brettsteuerung weg. Absteigen über die Kamera ist ein eigener Versuch (CFG.kams), bis die Erkennung mit echten Aufnahmen geprüft ist
// Runde 71 (Nero 29.12., 15:30: «absteigen mit der Kamera, dass das geht»): wieder an, mit engeren Bedingungen. Ab steigt er nur, wenn der Fahrer im Spiel steht, das Brett mehr als eine Sekunde ruhig liegt und die Kamera ihn mindestens 0,7 Sekunden lang sicher daneben sieht
// Arme der Figur: weich zwischen den Kamerabildern (rund zehn je Sekunde), blendet ein und aus, wenn die Hand verloren geht. Vierter Wert: wie stark die Kamera gilt
function kamArm(z){const K=KAM,q=K.armG||(K.armG=[null,null]),n=K.da&&K.arm&&K.arm[z],t=performance.now(),o=q[z];if(!n&&!o)return null;const e=o||(q[z]=[n[0],n[1],n[2],0]),dt=Math.min(.1,(t-(e.t||t))/1000),f=1-Math.exp(-dt*14);e.t=t;if(n)for(let i=0;i<3;i++)e[i]+=(n[i]-e[i])*f;e[3]+=((n?1:0)-e[3])*(1-Math.exp(-dt*5));if(!n&&e[3]<.02){q[z]=null;return null}return e}
function kamSteig(weg){const s=S,t=performance.now();if(!CFG.kams||!s||!FUSS.ok())return;if(weg){if(!KAM.wS||t-KAM.wL>400)KAM.wS=t;KAM.wL=t;if(!s.zuFuss&&t-KAM.wS>600&&t-BRET.t>800&&!s.be&&!s.air){s.absT=s.t+.7;s.absK=1}}else if(!BRET.leer(t)){KAM.wS=0;if(s.absK)s.absT=0;if(s.zuFuss&&s.fussKam)FUSS.auf()}}
// Kamera einschalten, sobald eine Fahrt beginnt (braucht einen Fingertipp, darum hier)
{const st0=start;start=function(){if(CFG.kam&&!CFG.hand&&!KAM.an)kamStart();return st0.apply(this,arguments)}}
// Gleitschirm: die Bremsen aus der Kamera lenken mit
{const t0=tiltLes;tiltLes=function(dt){t0(dt);if(kamGilt()&&KAM.da&&OFFEN.an&&OFFEN.W.flieg)tiltSm=klem(tiltSm+KAM.lenk*.8*Math.min(1,dt*6),-1,1)}}

// ===== Runde 44 (Nero 28.12., 19:04 «Weiter»): Tageschallenge und Foto-Modus =====
// Tageschallenge: jeden Tag eine Aufgabe, für alle gleich (aus dem Datum gerechnet). Geschafft wird gespeichert, Tage in Folge zählen als Serie
const TAGL=[['ostadt','Freistadt',1500],['laax','Laax',2500],['oshred','Firnkessel',3000],['ogross','Nordquartier',2000],['osee','Kabelpark',1500],['ohalle','Halle 9',1800],['okar','Hinterkar',2500],['obeton','Betonoase',1200],['opool','Hotelbad',1000],['omx','Kiesgrube',1500],['oinsel','Inselsee',1200],['osurf2','Eisbach',900],['oflug','Talwind',1200]];
const TAG={akt:0,
 datum(d){d=d||new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')},
 heute(){const q=this.datum();let h=7;for(const c of q)h=(h*31+c.charCodeAt(0))>>>0;return TAGL[h%TAGL.length]},
 lies(){try{return JSON.parse(localStorage.getItem('kf10_tag')||'{}')}catch(e){return{}}},
 fertig(){return this.lies().d===this.datum()},
 text(){const a=this.heute(),z=this.lies(),se=z.serie&&(z.d===this.datum()||z.d===this.datum(new Date(Date.now()-864e5)))?z.serie:0;return'Tageschallenge'+(this.fertig()?' ✓':'')+': '+a[1]+', '+a[2]+' Punkte in einer Fahrt'+(se?' · Serie '+se:'')},
 los(){const a=this.heute();weltStart(a[0]);start(0);this.akt=1;toast('Tageschallenge: '+a[2]+' Punkte')},
 schau(){const s=S;if(!this.akt||!s||mode!=='play')return;const a=this.heute();if(WE!==a[0]){this.akt=0;return}if(s.score>=a[2]){this.akt=0;const z=this.lies(),g=this.datum(new Date(Date.now()-864e5));try{localStorage.setItem('kf10_tag',JSON.stringify({d:this.datum(),serie:z.d===g?(z.serie||0)+1:z.d===this.datum()?z.serie||1:1}))}catch(e){}toast('Tageschallenge geschafft!');sfx('boost');this.knopf()}},
 knopf(){if(typeof document==='undefined'||!document.getElementById)return;const m=document.getElementById('tokarte');if(!m||!m.parentNode)return;let b=document.getElementById('tagb');if(!b){b=document.createElement('button');b.className='sec';b.id='tagb';b.onclick=()=>TAG.los();m.parentNode.insertBefore(b,m)}b.textContent=this.text()}};
{const u0=upd;upd=function(dt){u0(dt);TAG.schau()}}
{const u0=upd;upd=function(dt){u0(dt);const s=S;if(s&&s.kamVor&&mode==='play'){if(s.t-s.kamVT>2)s.kamVor=0;else if(s.air&&s.airT>.15&&!s.trickGrab){const id=s.kamVor;s.kamVor=0;trickTun(id)}}}}
try{TAG.knopf()}catch(e){}
// Foto-Modus: in der Pause die Kamera frei um den Fahrer drehen (ziehen), zoomen (zwei Finger oder Rad) und das Bild speichern. Die Anzeigen sind dabei weg
const FOTO={an:0,a:.6,e:.25,r:6,
 auf(){if(typeof document==='undefined'||this.an||mode!=='pause')return;this.an=1;window.FOTOK=this;show('');document.getElementById('pause').style.display='none';this.c=document.getElementById('c');if(this.c)this.c.style.visibility='hidden';
  const d=document.createElement('div');d.id='fotom';d.style.cssText='position:fixed;inset:0;z-index:70;touch-action:none';d.innerHTML='<div style="position:absolute;left:0;right:0;bottom:10px;display:flex;gap:10px;justify-content:center;pointer-events:none"><button class="sec" id="fotos" style="pointer-events:auto">Bild speichern</button><button class="sec" id="fotoz" style="pointer-events:auto">Zurück</button></div>';document.body.appendChild(d);this.d=d;
  const P=new Map();let z0=0;d.onpointerdown=e=>{if(e.target.tagName==='BUTTON')return;P.set(e.pointerId,[e.clientX,e.clientY]);z0=0};
  d.onpointermove=e=>{const q=P.get(e.pointerId);if(!q)return;if(P.size===1){this.a-=(e.clientX-q[0])*.008;this.e=klem(this.e+(e.clientY-q[1])*.006,-.05,1.3)}P.set(e.pointerId,[e.clientX,e.clientY]);if(P.size===2){const v=[...P.values()],w=Math.hypot(v[0][0]-v[1][0],v[0][1]-v[1][1]);if(z0)this.r=klem(this.r*z0/w,2,40);z0=w}};
  d.onpointerup=d.onpointercancel=e=>{P.delete(e.pointerId);z0=0};d.onwheel=e=>{this.r=klem(this.r*(e.deltaY>0?1.1:.9),2,40)};
  document.getElementById('fotoz').onclick=()=>this.zu();document.getElementById('fotos').onclick=()=>this.speicher()},
 zu(){if(!this.an)return;this.an=0;window.FOTOK=null;if(this.d)this.d.remove();if(this.c)this.c.style.visibility='';show('pausem')},
 speicher(){let gl=null;for(const c of document.querySelectorAll('canvas'))if(c.id!=='c'&&c.width>200){gl=c;break}if(!gl)return;if(!this.wr){this.wr=1;const r0=R3.render;R3.render=function(){const q=r0.apply(this,arguments);if(FOTO.snap){const f=FOTO.snap;FOTO.snap=null;f()}return q}}
  // das Bild muss im selben Takt wie das Zeichnen gelesen werden, sonst ist die Leinwand leer
  this.snap=()=>gl.toBlob(async b=>{if(!b)return;const n='kufenfuchs-'+TAG.datum()+'-'+Date.now()%100000+'.jpg';try{const f=new File([b],n,{type:'image/jpeg'});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f]});return}}catch(e){}const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=n;a.click();FOTO.letzt=b.size},'image/jpeg',.92)}};
if(typeof document!=='undefined'&&document.getElementById){try{const r=document.getElementById('recal');if(r&&r.parentNode&&!document.getElementById('fotob')){const b=document.createElement('button');b.className='sec';b.id='fotob';b.textContent='Foto-Modus';b.onclick=()=>FOTO.auf();r.parentNode.insertBefore(b,r)}}catch(e){}}

// ===== Runde 45 (Nero 28.12., 19:24): anhalten können. Brett ganz quer zur Fahrt = bremsen mit Bremsweg bis zum Stillstand (Hockey-Stopp), auch am Hang: die Kante hält die Hangkraft. Wieder gerade stellen = losfahren =====
{const u0=upd;upd=function(dt){u0(dt);const s=S,O=OFFEN;if(!s||mode!=='play'||!O.an){if(s)s.halt=0;return}const W=O.W;
 if(WA()||W.mx||W.flieg||W.surf||s.air||s.grind||s.pipe||s.lift||s.zuFuss||O.wend>0||s.bt||Math.abs(s.pr||0)>.35){s.halt=0;return} // Runde 64: auch der Daumen am Anschlag bremst wieder bis zum Stillstand (Nero 29.12., 12:56)
 const lo=AUS.an()?40:50,ae=Math.abs(offDeg()),f=klem((ae-lo)/(AUS.an()?22:30),0,1);if(f<=0){s.halt=0;return}
 const g0=-(bergY(s.x,s.d+2.5,1)-bergY(s.x,s.d-2.5,1))/5,pr=klem(praep(s.x,s.d)-WETTER.neuschnee(),0,1),reib=WETTER.halt()*(SK?5.9:3.4+1.6*(1-pr)); // m/s²: Rollen quer auf Asphalt bzw. Kante im Schnee, im Tiefschnee mehr
 s.halt=f>.5?1:0;s.v=Math.max(0,s.v-f*(reib+Math.max(0,11*klem(g0,-.25,.75)))*dt);if(s.v<.25&&s.halt){s.v=0;s.vx=0;if(!s.haltT){s.haltT=1;toast('Steht')}}else s.haltT=0}}

// ===== Runde 47 (Nero 28.12., 20:23 «Weiter»): Geister-Duell in den offenen Welten =====
// Jede Fahrt wird aufgezeichnet (Ort alle 0,4 s). Die Fahrt mit den meisten Punkten je Welt und Level bleibt als Geist. Der Geist lässt sich als Text teilen; ein geladener Geist eines Kollegen fährt beim nächsten Start in derselben Welt mit, und wer mehr Punkte holt, gewinnt
const GEIST={dt:.4,
 key(){return'kf10_geist_'+WE+'_'+(S&&S.E&&S.E.id||0)},
 lies(k){try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}},
 name(){let n='';try{n=localStorage.getItem('kf10_name')||''}catch(e){}return n},
 start(){const s=S;if(!s||!OFFEN.an)return;s.grec=[];s.gT=0;s.gSp=0;s.gWin=0;const k=this.key(),fr=this.lies(k+'_f'),g=fr||this.lies(k);s.gZiel=g&&g.p&&g.p.length>6?g:null;s.gName=fr?(fr.n||'Kollege'):'deine beste Fahrt';
  if(s.gZiel){s.opp=s.opp||[];s.opp.push({k:'hase',geist:g.p,real:1,x:g.p[0][0],d:g.p[0][1],v:0,vx:0,f:1,ph:0});s.gSag=1}},
 tick(dt){const s=S;if(!s||mode!=='play'||!OFFEN.an||!s.grec||s.count>0)return;s.gT+=dt;if(s.gSag&&s.gT>1){s.gSag=0;toast('Duell gegen '+s.gName+': '+s.gZiel.s+' Punkte')}
  while(s.grec.length<1500&&s.grec.length*this.dt<=s.gT)s.grec.push([Math.round(OFFEN.px*10)/10,Math.round(OFFEN.pd*10)/10]);
  if(s.gZiel&&!s.gWin&&s.score>s.gZiel.s){s.gWin=1;toast('Geist geschlagen: '+s.gName);sfx('boost')}
  if(s.gT-s.gSp>5){s.gSp=s.gT;const k=this.key(),alt=this.lies(k);if(s.score>0&&(!alt||s.score>alt.s)){try{localStorage.setItem(k,JSON.stringify({s:s.score,n:this.name(),p:s.grec}))}catch(e){}}}},
 // Text zum Teilen: KF1.<welt>.<level>.<punkte>.<name>.<orte als Unterschiede, Basis 36>
 code(){const g=this.lies(this.key());if(!g||!g.p||g.p.length<7)return'';let a=0,b=0;const z=[];for(const q of g.p){const x=Math.round(q[0]*10),d=Math.round(q[1]*10);z.push((x-a).toString(36),(d-b).toString(36));a=x;b=d}return['KF1',WE,S&&S.E&&S.E.id||0,g.s,encodeURIComponent(g.n||''),z.join(',')].join('.')},
 lade(c){const t=String(c||'').trim().split('.');if(t[0]!=='KF1'||t.length<6||!OW[t[1]])return null;const z=t.slice(5).join('.').split(','),p=[];let a=0,b=0;for(let i=0;i+1<z.length;i+=2){a+=parseInt(z[i],36);b+=parseInt(z[i+1],36);if(!isFinite(a)||!isFinite(b))return null;p.push([a/10,b/10])}if(p.length<7||p.length>1500)return null;
  const g={s:+t[3]||0,n:decodeURIComponent(t[4]||'').slice(0,24),p};try{localStorage.setItem('kf10_geist_'+t[1]+'_'+t[2]+'_f',JSON.stringify(g))}catch(e){}return{welt:t[1],name:g.n||'Kollege',s:g.s}},
 teilen(){const s=S;if(!s)return;if(!this.name()){const n=prompt('Dein Name für den Geist:','');if(n)try{localStorage.setItem('kf10_name',n.slice(0,24))}catch(e){}}const k=this.key(),alt=this.lies(k);if(s.grec&&s.score>0&&(!alt||s.score>alt.s))try{localStorage.setItem(k,JSON.stringify({s:s.score,n:this.name(),p:s.grec}))}catch(e){}
  const g=this.lies(k);if(g&&!g.n&&this.name()){g.n=this.name();try{localStorage.setItem(k,JSON.stringify(g))}catch(e){}}const c=this.code();if(!c){toast('Noch kein Geist: erst eine Fahrt mit Punkten machen');return}
  const txt='Kufenfuchs-Geist ('+(OW[WE].name||WE)+', '+this.lies(k).s+' Punkte). Im Spiel unter «Geist laden» einfügen:\n'+c;if(navigator.share)navigator.share({text:txt}).catch(()=>{});else if(navigator.clipboard)navigator.clipboard.writeText(txt).then(()=>toast('Geist kopiert: jetzt einfügen und schicken'),()=>{});},
 holen(){const c=prompt('Geist eines Kollegen einfügen (Text beginnt mit KF1.):','');if(!c)return;const i=c.indexOf('KF1.'),r=i>=0?this.lade(c.slice(i).split(/\s/)[0]):null;if(!r){toast('Das ist kein gültiger Geist');return}toast('Geist von '+r.name+' geladen ('+r.s+' Punkte)');weltStart(r.welt)},
 knoepfe(){if(typeof document==='undefined'||!document.getElementById)return;const r=document.getElementById('recal'),m=document.getElementById('tokarte');if(r&&r.parentNode&&!document.getElementById('geistt')){const b=document.createElement('button');b.className='sec';b.id='geistt';b.textContent='Geist teilen';b.onclick=()=>GEIST.teilen();r.parentNode.insertBefore(b,r)}
  if(m&&m.parentNode&&!document.getElementById('geistl')){const b=document.createElement('button');b.className='sec';b.id='geistl';b.textContent='Geist laden';b.onclick=()=>GEIST.holen();m.parentNode.insertBefore(b,m)}}};
try{GEIST.knoepfe()}catch(e){}
{const st0=start;start=function(){const r=st0.apply(this,arguments);try{GEIST.start()}catch(e){}return r}}
{const u0=upd;upd=function(dt){u0(dt);GEIST.tick(dt)}}
{const g0=geistTick;geistTick=function(o,s){if(!o.real)return g0(o,s);const G=o.geist,q=(s.gT||0)/GEIST.dt,i=Math.min(G.length-2,Math.floor(q)),f=Math.min(1,q-i),A=G[i],B=G[i+1],X=A[0]+(B[0]-A[0])*f,D=A[1]+(B[1]-A[1])*f,L=OFFEN.re?[X,D]:OFFEN.r2v(X,D);o.x=L[0];o.d=L[1];o.v=Math.hypot(B[0]-A[0],B[1]-A[1])/GEIST.dt;o.vx=0;o.rx=X;o.rd=D}}

// ===== Runde 48 (Nero 28.12., 21:14 «weiter»): Landungen, Pumpen, Gleitschirm nach den neusten Spielen =====
const BRETT=()=>OFFEN.an&&!WA()&&!OFFEN.W.mx&&!OFFEN.W.flieg&&!OFFEN.W.surf&&CFG.phys!==0;
// Landung: vom Flug bleibt nur der Teil der Geschwindigkeit übrig, der entlang des Bodens zeigt. In eine Landung hinein gibt das Tempo, im Flachen bremst der Aufprall, gegen den Hang kostet es viel
{const l0=land;land=function(){const s=S,an=BRETT()&&s.v2>2,vh=s.v2,vz=s.vy,x=s.x,d=s.d;const r=l0.apply(this,arguments);if(!an||s.fall||mode!=='play'||s.grind)return r;
 const m=klem((bergY(x,d+1.5,1)-bergY(x,d-1.5,1))/3,-1.2,1.2),imp=Math.max(0,(m*vh-vz)/Math.sqrt(1+m*m)),n=(vh+vz*m)/(1+m*m)-.09*imp;s.landF=klem(n/vh,.45,1.3);s.v*=s.landF;return r}}
// Pumpen: in der Mulde (Boden wölbt sich nach oben) das Gewicht zügig verlagern oder, mit der Kamera, aus den Knien hochkommen. Je enger die Mulde, desto mehr Tempo
function pumpe(){const s=S;if(!s||mode!=='play'||s.air||s.grind||s.halt||s.zuFuss||s.puwT>0||!BRETT())return 0;const k=(bergY(s.x,s.d+1.5,1)+bergY(s.x,s.d-1.5,1)-2*bergY(s.x,s.d,1))/2.25;if(k<.03||s.v<2)return 0;const g=klem(6*k,.3,1.5)*klem((V0*(CFG.diff||1)*1.35-s.v)/4,0,1);if(g<.1)return 0;s.v+=g;s.puwT=.6;s.sq=Math.max(s.sq||0,.3);sfx('kick');punkte(5,'Gepumpt');return g}
{const u0=upd;upd=function(dt){u0(dt);const s=S;if(!s||mode!=='play'||!BRETT())return;if(s.puwT>0)s.puwT-=dt;const p=pressDeg();s.pwm=s.pwm===undefined?p:s.pwm+(p-s.pwm)*Math.min(1,dt*4);if(Math.abs(p-s.pwm)>4)pumpe()}}
{const k0=kamPump;kamPump=function(){if(BRETT()){if(pumpe())return}return k0()}}

// Klapper: am Rand starker Thermik klappt manchmal eine Seite ein. Der Schirm dreht dorthin weg und sinkt; Gegenlehnen öffnet ihn schneller
function flKlapper(s,F,b,hg,ruhig,P,dt){const an=CFG.klap===undefined?1:CFG.klap;
 if(F.kl){const k=F.kl;k.t+=dt;if(b*k.r<-.3)k.g+=dt;F.vy-=3.2*dt;F.akV=[0,0,-(.4+.08*Math.sin(k.t*19))*k.r*Math.min(1,k.t*5)];if(k.g>.5||k.t>2.6){F.kl=null;F.akV=null;if(k.g>.5){s.score+=50;toast('Schirm wieder offen +50')}else toast('Schirm wieder offen');sfx('star')}return}
 if(!an||ruhig||s.E.schule||F.ak||F.stall>0||hg<90||s.t-(F.klZ||0)<25)return;const e=flFeld(P[0],P[1],s).rand;if(e>0&&Math.random()<e*.12*an*dt){F.kl={r:Math.random()<.5?-1:1,t:0,g:0};F.klZ=s.t;toast('Klapper '+(F.kl.r<0?'links':'rechts')+': dagegen lehnen!');sfx('crash')}}
// Aufwind an einem Ort (nur Thermik), dazu wie nah man am unruhigen Rand ist, und die nächste Thermik
function flFeld(x,d,s){const W=OFFEN.W;let a=0,rand=0,nah=null;W.TH.forEach((q,i)=>{const hr=Math.max(0,s.y-W.Y(q[0],q[1])),ru=s.E.ringe===1||s.E.ringe===2,cx=q[0]+(ru?0:W.LEE*hr),R=q[2]*(ru?1:.72+.5*klem(hr/W.BASIS,0,1)),w=Math.hypot(x-cx,d-q[1]),r=w/R,st=W.thSt(i,s.t);a+=q[3]*st*Math.exp(-r*r*1.6);if(r>.8&&r<1.5)rand=Math.max(rand,st);if(!nah||w<nah.w)nah={w,x:cx,d:q[1],r}});return{a,rand,nah}}
const PF=['↑','↗','→','↘','↓','↙','←','↖'],flPfeil=(X,D)=>{let e=Math.atan2(X-OFFEN.px,D-OFFEN.pd)-OFFEN.th;e-=Math.round(e/6.2832)*6.2832;return PF[(Math.round(e/.7854)+8)%8]};
// Flughilfe: wo der Aufwind besser ist, wo die nächste Thermik steht, ob die Höhe bis zum Landeplatz reicht
function flHilfe(s){const O=OFFEN,W=O.W,F=s.fl,f=flFeld(O.px,O.pd,s),L=[];if(f.nah&&f.nah.r<1.3){const c=Math.cos(O.th)*18,n=-Math.sin(O.th)*18,li=flFeld(O.px-c,O.pd-n,s).a,re=flFeld(O.px+c,O.pd+n,s).a;L.push(Math.abs(li-re)<.25?'Im Kern: weiter kreisen':li>re?'← links steigt es besser':'rechts steigt es besser →')}else if(f.nah)L.push('Thermik '+flPfeil(f.nah.x,f.nah.d)+' '+Math.round(f.nah.w/10)*10+' m');
 const q=Math.hypot(W.LP[0]-O.px,W.LP[1]-O.pd),rest=s.y-W.Y(W.LP[0],W.LP[1])-q*.115;L.push('Landeplatz '+flPfeil(W.LP[0],W.LP[1])+' '+Math.round(q/10)*10+' m · '+(rest>=0?'reicht, +':'reicht nicht, ')+Math.round(rest)+' m');return L}
{const r0=offenRadar;offenRadar=function(k){r0(k);const s=S;if(!OFFEN.W.flieg||!s||!s.fl||mode!=='play')return;const x0=Math.max(18*k,window.RANDL||0);let y0=(8+(CFG.hand?112:150)+(s.E.med?38:14)+17)*k;g.font='600 '+12*k+'px system-ui,sans-serif';g.textAlign='left';g.fillStyle='#fff';g.strokeStyle='rgba(10,20,40,.7)';g.lineWidth=3*k;
 if(CFG.flh!==0)for(const q of flHilfe(s)){g.strokeText(q,x0,y0);g.fillText(q,x0,y0);y0+=16*k}
 if(s.E.schule&&s.fl.sch<SCHULE.length){const q=(s.fl.sch+1)+'/'+SCHULE.length+' '+SCHULE[s.fl.sch][0];g.font='700 '+15*k+'px system-ui,sans-serif';g.textAlign='center';g.strokeText(q,W/2,H-46*k);g.fillText(q,W/2,H-46*k)}}}
// Flugschule: sechs Übungen der Reihe nach
const SCHULE=[['Lehn dich nach links, bis der Schirm dreht',(F,p,dt)=>F.b<-.35?dt/1.2:0],['Jetzt nach rechts',(F,p,dt)=>F.b>.35?dt/1.2:0],['Gewicht nach vorn: schneller fliegen',(F,p,dt)=>p>.35?dt/2:0],['Gewicht leicht nach hinten: bremsen, wenig sinken',(F,p,dt)=>p<-.2&&p>-.85?dt/2:0],['Flieg zur Wolke und kreise: 30 Meter steigen',(F,p,dt)=>Math.max(0,F.vy)*dt/30],['Flieg zum Landeplatz und bremse kurz vor dem Boden',()=>0]];
{const f0=fliegUpd;window.fliegUpd=function(s,dt){const F0=s.fl;f0(s,dt);const F=s.fl;if(!F||s.count>0)return;if(F.sch===undefined){F.sch=0;F.schP=0;F.tr=[];F.y0=s.y;F.weg=0;F.best=0;F.stg=0}
 F.weg+=F.v*dt;F.best=Math.max(F.best,F.vy);if(F.vy>0)F.stg+=F.vy*dt;if(F.tr.length<=s.t)F.tr.push([s.y,OFFEN.W.Y(OFFEN.px,OFFEN.pd)]);
 if(s.E.schule&&mode==='play'&&F.sch<SCHULE.length-1){const p=klem(pressDeg()/13,-1,1);F.schP+=SCHULE[F.sch][1](F,p,dt);if(F.schP>=1){F.schP=0;F.sch++;s.score+=150;toast('Geschafft +150');sfx('star')}}}}
fliegUpd=window.fliegUpd;
// Flugbericht nach der Landung: Höhenkurve über dem Boden, dazu die wichtigsten Zahlen
function flBericht(s){const F=s.fl,T=F.tr||[];if(T.length<4||typeof document==='undefined')return;const e=document.getElementById('epl');if(!e||!e.insertBefore)return;const c=document.createElement('canvas'),w=320,h=84;c.width=w*2;c.height=h*2;c.style.cssText='display:block;width:'+w+'px;height:'+h+'px;margin:6px auto 2px;border-radius:8px;background:rgba(255,255,255,.12)';const q=c.getContext('2d');q.scale(2,2);const en=document.getElementById('end');if(en)en.style.background='rgba(8,18,32,.72)';let lo=1e9,hi=-1e9;for(const a of T){lo=Math.min(lo,a[1]);hi=Math.max(hi,a[0])}const X=i=>4+(w-8)*i/(T.length-1),Yy=v=>h-5-(h-12)*(v-lo)/Math.max(1,hi-lo);
 q.beginPath();q.moveTo(X(0),h);T.forEach((a,i)=>q.lineTo(X(i),Yy(a[1])));q.lineTo(X(T.length-1),h);q.fillStyle='rgba(120,170,110,.75)';q.fill();q.beginPath();T.forEach((a,i)=>i?q.lineTo(X(i),Yy(a[0])):q.moveTo(X(i),Yy(a[0])));q.strokeStyle='#ffd34d';q.lineWidth=2;q.stroke();
 const t=document.createElement('div');t.id='flber';t.textContent='Flugbericht: '+(F.weg/1000).toFixed(1)+' km geflogen · '+Math.round(F.stg)+' m gestiegen · höchster Punkt '+Math.round(hi-F.y0)+' m über dem Start · bestes Steigen '+F.best.toFixed(1)+' m/s';e.insertBefore(t,e.firstChild);e.insertBefore(c,e.firstChild)}
{const f0=fertig;fertig=function(){const s=S,r=f0.apply(this,arguments);if(s&&s.fl&&OFFEN.an&&OFFEN.W.flieg)try{flBericht(s)}catch(e){console.error(e)}return r}}

// ===== Runde 50 (28.12.2026): Stationen und Liftmasten als Serien aus dem Berg-Bausatz (blender/berg_bau.py). Die Objekte bleiben für Kollision und Lifte bestehen, gezeichnet wird das Modell =====
function bergMoebel(){const W=OW[WE];if(!W||W.flieg||W.surf||W.mx||typeof OBJ==='undefined')return;const L=WE==='laax'?W.moebel||(W.moebel=[]):(W.dorf||[]).slice();let n=0;
 for(const o of OBJ){if(o.t==='mast'&&o.mr!==undefined){o.leer=1;n++;L.push({m:'liftmast',x:o.x,d:o.d,ro:-o.mr,f:'#ffffff',s:1})}
  else if(o.t==='bergst'&&LHAUS[o.art]){const ro=o.ro||0,v=(a,b)=>[o.x+Math.cos(ro)*a+Math.sin(ro)*b,o.d-Math.sin(ro)*a+Math.cos(ro)*b],Q=o.art==='csg'?[[14,8,.4],[19,2,.9]]:[[36,20,.2],[-38,2,1.2]];for(const [a,b,w] of Q){const p=v(a,b);L.push({m:'pistenfahrzeug',x:p[0],d:p[1],ro:-ro+w,f:a>15?'#c8321f':'#e0a020',s:1})}for(let k=0;k<5;k++){const q=o.art==='csg'?v(9.5+k*.3,-1-k*4.2):v(-20+k*4.4,24+k*.9);L.push({m:'skistaender',x:q[0],d:q[1],ro:-ro+(o.art==='csg'?Math.PI/2:0),f:'#ffffff',s:1})}}
  else if(o.t==='bergst'&&o.art!=='csg'){o.leer=1;n++;const g=o.art==='vorab'?'rundhaus':o.art==='masegn'?'holzhaus':o.g>=2?'bergstation':'liftstation',ro=o.ro||0,v=(a,b)=>[o.x+Math.cos(ro)*a+Math.sin(ro)*b,o.d-Math.sin(ro)*a+Math.cos(ro)*b];L.push({m:g,x:o.x,d:o.d,ro:-ro,f:g==='rundhaus'||g==='holzhaus'?'#ffffff':g==='bergstation'?['#6f4f33','#7c766c','#41362d','#5f3f2b','#6a6a66'][Math.abs(Math.round(o.x*.37+o.d*.11))%5]:({'#d8321e':'#b52f20','#f2c230':'#d9a92e','#1d6fd6':'#2560a8'})[o.f||'#d8321e']||o.f,s:1});
   if(o.g>=2){const p=v(-22,2);L.push({m:'pistenfahrzeug',x:p[0],d:p[1],ro:-ro+.3,f:n%2?'#c8321f':'#e0a020',s:1});for(let k=0;k<3;k++){const q=v(17+k*.2,14-k*5);L.push({m:'skistaender',x:q[0],d:q[1],ro:-ro+Math.PI/2,f:'#ffffff',s:1})}}
   else{const q=v(-6.5,3);L.push({m:'skistaender',x:q[0],d:q[1],ro:-ro+Math.PI/2,f:'#ffffff',s:1})}}}
 if((n||W.dorf)&&WE!=='laax')W.moebel=L}

// ===== Runde 61 (Nero 29.12., 08:26 bis 08:29): Leerlauf =====
// Liegt das Brett da und niemand fährt: nach 20 Sekunden bleibt er im Flachen stehen. Nach zwei Minuten übt er von selbst: Snowboard anschnallen und Butter an Ort, Skateboard Kickflips und Tre Flips. Am Hang kommt er dabei wieder ins Rutschen.
// Jede Bewegung des Bretts, jede Berührung, Taste oder jedes Klatschen beendet es sofort. Punkte gibt es dafür keine
const LEER={ein:0,an:0,off:0,n:0,t:0,zeit:120,wach(){this.ein=performance.now()},
 stopp(s){if(!this.an)return;this.an=0;yaw-=this.off;this.off=0;if(s){s.pr=0;if(this.pkt!==undefined&&!s.air)s.score=this.pkt}this.pkt=undefined},
 tick(dt){const s=S;if(!s||mode!=='play'||!OFFEN.an||!FUSS.sport()||s.count>0||s.lift||s.pipe||s.grind){this.stopp(s);if(!s||mode!=='play'||s.count>0)this.wach();return}
  if(s!==this.s){this.stopp(this.s);this.s=s;this.wach()}const ruhe=(performance.now()-Math.max(this.ein,BRET.t))/1000;if(ruhe<20){this.stopp(s);return}
  const g=Math.abs(bergY(s.x,s.d+1.5,1)-bergY(s.x,s.d-1.5,1))/3;if(g<.07&&!s.air){s.v=Math.max(0,s.v-5*dt);if(s.v<.1){s.v=0;s.vx=0}}
  if(ruhe<this.zeit)return;if(!this.an){this.an=1;this.t=1.2;this.n=0;this.off=0;this.pkt=s.score;toast('Er übt schon mal ohne dich')}
  if(s.zuFuss){if(!s.be)FUSS.auf();return}if(s.be||s.air)return;s.score=this.pkt;this.t-=dt;
  if(SK){if(this.t<=0){const tre=this.n%3===2;this.n++;hebAb('jump',tre?4.3:3.8);brettFlip(tre?'360 Flip':'Kickflip',tre?.55:.45);sfx('pop');this.t=2.6+(this.n%4)*.5}return}
  // Snowboard: abwechselnd Nose und Tail, 180, zurück, 360, dazwischen ein kleiner Ollie
  if(!this.b&&this.t<=0){const P=[[1,180],[-1,-180],[0,0],[-1,360],[1,-180],[1,180],[0,0]][this.n++%7];if(!P[1]){hebAb('jump',3);sfx('pop');this.t=2.2}else this.b={sg:P[0],w:P[1],p:0,D:Math.abs(P[1])/170+.5}}
  if(this.b){const b=this.b,q=Math.min(1,b.p+dt/b.D),e=x=>x*x*(3-2*x),d=(e(q)-e(b.p))*b.w;b.p=q;yaw+=d;this.off+=d;s.pr=b.sg*.95*Math.min(1,Math.sin(Math.PI*q)*2.2);s.imp=0;if(q>=1){this.b=null;s.pr=0;this.t=1.4+(this.n%3)*.6}}}};
{const u0=upd;upd=function(dt){u0(dt);LEER.tick(dt)}}
{const c0=clap;clap=function(){LEER.wach();return c0.apply(this,arguments)}}
if(typeof addEventListener==='function')for(const n of ['touchstart','keydown','mousedown'])addEventListener(n,()=>LEER.wach(),{passive:true,capture:true});
// ===== Einmitten (Nero 29.12., 11:58): danach steht das Brett genau in Fahrtrichtung, im rechten Winkel zum Bildschirm =====
// In der Hand hat «Mitte» bisher nur die Neigung genullt, das Brett blieb schräg oder quer. Auf dem Brett zählte der Moment des Antippens, wenn die Hand noch am Handy war: jetzt folgt die Mitte noch 0,7 Sekunden, bis das Brett ruhig liegt
const MITTE={t:0,tn:0,
 // alles, was vom Drehen übrig sein kann, auf Anfang: das Brett steht danach genau in Fahrtrichtung, also im rechten Winkel zur Kamera, und nicht mehr rückwärts
 neu(s){const H=HAND;if(LEER.an)LEER.stopp(s);this.w=0;H.w=H.deg=H.pr=0;H.sht=H.pt=0;H.gb=0;H.gs=0;this.frei();s.bu=null;s.wp=s.tp=null;s.pr=0;s.edge=0;s.kl=0;OFFEN.wend=0;OFFEN.rb=0;H.zr=H.bu=H.mx=H.mt=H.sh=H.vd=H.dh=H.sperr=H.sp0=0;UEBER.an=UEBER.p=UEBER.art=0;UEBER.zu=1;QUER.q=QUER.kt=0;if(CFG.hand){H.z=H.zt=0;H.zl=1;yaw=yawZero;s.spin0=yaw;s.spinA=0}else yawZero=yaw},
 frei(){const s=S;s.bt=null;s.btX=0;s.qb=0;s.halt=0;s.haltT=0;s.side=0},
 hand(){const s=S,H=HAND;H.nul=8;tiltSm=0;if(!s)return;if(s.grind||s.air)this.w=1;else{this.neu(s);if(AN10.steht(s)){AN10.tal(s);AN10.los(s)}}if(typeof toast==='function')toast('Eingemittet')},
 tick(dt){const s=S;if(CFG.hand||s.air||s.grind){this.t=this.tn=0;return}if(this.t>0){this.t-=dt;const e=yaw-yawZero;if(Math.abs(e)>30){this.t=0;return}yawZero+=e*Math.min(1,dt*9);headZero=head;calm=0;s.spin0=yaw;s.spinA=0}
  if(this.tn>0){this.tn-=dt;if(Math.abs(betR-NB)>12||Math.abs(gamR-NG)>12){this.tn=0;return}const f=Math.min(1,dt*9);NB+=(betR-NB)*f;NG+=(gamR-NG)*f}}};
{const ein=()=>{const c0=calibrate,n0=nullen;calibrate=function(){const l=S&&S.t>.3&&(mode==='play'||mode==='pause');if(l&&CFG.hand)return MITTE.hand();c0();if(l){MITTE.neu(S);MITTE.t=.7;if(AN10.steht(S)){AN10.tal(S);AN10.los(S)}}};nullen=function(){n0();if(!CFG.hand)MITTE.tn=.7}};
 if(typeof calibrate==='function')ein();else window.addEventListener('load',ein); // im Browser kommen die beiden erst nach dieser Datei
 const u0=upd;upd=function(dt){u0(dt);if(S&&mode==='play'&&(MITTE.t>0||MITTE.tn>0))MITTE.tick(dt);if(S&&mode==='play'&&CFG.hand)MITTE.halt(S,dt)}}
// Runde 80 (Nero 30.12., 00:26 bis 00:30): «Mitte» in der Luft oder auf dem Rail gilt, sobald er wieder steht. Und quer bleibt das Brett nur, solange etwas gehalten wird: Knopf Dreh kurz gedrückt ist ein kleiner Powerslide, danach rollt er in seiner Richtung weiter. Vorher blieb es quer stehen und bremste bis zum Stillstand
MITTE.halt=function(s,dt){const H=HAND;if(s!==this.s){this.s=s;this.w=0;H.gb=0;H.gs=H.gh=0}if(this.w&&!s.air&&!s.grind){this.w=0;this.neu(s);if(AN10.steht(s)){AN10.tal(s);AN10.los(s)}}
 if(s.air||s.grind||s.pipe||s.lift||s.zuFuss||LEER.an||s.bt||OFFEN.an&&(OFFEN.W.flieg||OFFEN.W.surf||OFFEN.W.mx)){H.gs=H.gh=0;return}
 const g=Math.round(H.zt/90),frei=!H.zr&&!H.dh&&!H.bu&&!H.mx&&!QUER.q&&!KB.br&&!UEBER.an;
 if(Math.abs(H.zt-g*90)<1&&g%2===0){H.gb=H.zt;H.gs=0}
 else if(frei){if(!H.gs)H.gv=s.v;H.gs=(H.gs||0)+dt;if(H.gs>.34){H.zt=Math.abs(H.zt-H.gb)<135?H.gb:Math.round(H.zt/180)*180;H.gs=0;H.gh=.25;if(s.v>2)punkte(15,SK?'Powerslide':'Slide')}}else H.gs=0;
 // kurz gedrückt kostet der Slide nur wenig Tempo, gehalten bremst er bis zum Stillstand
 if(H.gs>0||H.gh>0){if(!H.gs)H.gh-=dt;s.v=Math.max(s.v,Math.min(H.gv||0,20)*.86);s.halt=0}
 // das Brett im Bild und das Brett der Steuerung laufen nicht auseinander (nach Rails und langen schrägen Fahrten blieb sonst ein Rest stehen)
 if(frei&&Math.abs(H.z-H.zt)<.01&&!(H.sh)){const e=yaw-yawZero+H.z*CFG.dir,o=e-Math.round(e/180)*180;if(Math.abs(o)>.01)yaw-=klem(o,-260*dt,260*dt)}};

// ===== Runde 64 (Nero 29.12., 12:56): Querstellen und ganz abbremsen, Flips ruhiger =====
// Flip: er dreht so schnell, wie die Flugzeit es braucht, statt immer gleich schnell und dann gestreckt zu warten. Nie schneller als bisher
function flipTempo(s){const of=Math.max(.05,(s.flips||0)-(s.flipP||0)),mi=1/flipDauer();if(!(s.flT>s.t)||s.flN!==s.flips){s.flT=s.t+.12;s.flN=s.flips;s.flR=restZeit()}return klem(of/Math.max(.1,s.flR-(s.flT-.12<s.t?s.t-(s.flT-.12):0)-.24),1/2.1,mi)}
// Quer: Handy weiter als eine enge Kurve drehen (ab 36 Grad beginnt es, bei 58 Grad steht das Brett ganz quer), am Computer die Pfeiltaste gedrückt halten, mit dem Daumen am Anschlag bleiben. Quer heisst bremsen bis zum Stillstand
const QUER={q:0,kt:0,
 ziel(s,dt){if(CFG.hand===1&&!KB.an){const w=HAND.w||0,a=Math.abs(w),k=(CFG.bwb||30)+(this.q?1:4);return a>k?Math.sign(w)*klem((a-k)/9,.12,1):0}
  if(KB.an){const T=KB.t,r=(T.re?1:0)-(T.li?1:0);if(!r||T.schnell||T.vor){this.kt=0;return 0}this.kt=Math.sign(this.kt)===r?this.kt+r*dt:r*dt;const z=Math.abs(this.kt);return z>1.15?r*klem((z-1.15)/.75,.08,1):0}return 0},
 tick(dt){const s=S,H=HAND;if(!CFG.hand||!s||mode!=='play'||s.count>0)return;const boden=!s.air&&!s.grind&&!s.pipe&&!s.lift&&!s.zuFuss&&!H.bu&&!KB.br&&!(OFFEN.an&&(OFFEN.W.flieg||OFFEN.W.surf||OFFEN.W.mx))&&Math.abs(pressDeg())<9&&!UEBER.an&&!UEBER.zu;
  const z=boden?this.ziel(s,dt):0;if(!boden)this.kt=0;
  if(z){if(!this.q){this.b=Math.round(H.zt/180)*180;H.zr=0}this.q=z;H.zl=Math.sign(z);H.mt=0;H.zt=this.b+Math.sign(z)*90*Math.min(1,Math.abs(z))}else if(this.q){this.q=0;if(!s.air&&!s.grind)H.zt=this.b}}};
// ===== Runde 69 (Nero 29.12., 14:43): «lässt er sich nicht mehr einmitten und nicht mehr abfahren» =====
// Ursache: wer quer zum Hang zum Stehen kam, hatte in Fahrtrichtung kein Gefälle mehr. Ohne Tempo gibt es keine Lenkung, also blieb er für immer stehen, und «Mitte» richtete nur das Brett aus, nicht die Fahrt. Jetzt fällt die Nose von selbst in die Falllinie, sobald das Brett nicht mehr quer gehalten wird. «Mitte» im Stand dreht ihn sofort talwärts und rollt an, auch in der Ebene
const AN10={t:0,r:0,
 geht(s){return !!s&&mode==='play'&&OFFEN.an&&FUSS.sport()&&!s.zuFuss&&!s.air&&!s.grind&&!s.lift&&!s.pipe&&!s.be&&!(s.count>0)&&!s.fall},
 steht(s){return this.geht(s)&&(s.v2||0)<4.5},
 hang(s){const e=1.5;return[(bergY(s.x+e,s.d,1)-bergY(s.x-e,s.d,1))/(2*e),(bergY(s.x,s.d+e,1)-bergY(s.x,s.d-e,1))/(2*e)]},
 // Oben am Lift schaute er bisher einfach der Lifttrasse nach zurück, oft quer zum Hang oder bergauf (Nero 15:17: Ausrichtung stimmt nicht mehr, lässt sich nicht einmitten). Jetzt steht er in der Falllinie, gemessen über 16 m, und Handy oder Brett gelten so, wie er sie gerade hält, als Mitte
 oben(s){this.tal(s,1);MITTE.neu(s);if(CFG.hand)HAND.nul=8;else MITTE.t=MITTE.tn=.7},
 tal(s,im){const e=8,h=[(bergY(s.x+e,s.d,1)-bergY(s.x-e,s.d,1))/(2*e),(bergY(s.x,s.d+e,1)-bergY(s.x,s.d-e,1))/(2*e)];if(Math.hypot(h[0],h[1])<.04)return;const w=Math.atan2(-h[0],-h[1]);if(im||Math.abs(w)>.9){OFFEN.wend=0;OFFEN.rb=0;OFFEN.rot(w,s);s.vx=0}},
 los(s){this.r=2.2;s.halt=0;s.haltT=0;s.v=Math.max(s.v,2.6)},
 tick(s,dt){if(this.r>0)this.r-=dt;if(!this.geht(s)||s.halt||OFFEN.wend>0||s.bt||Math.abs(offDeg())>42&&!(this.r>0)){this.t=0;return}
  const h=this.hang(s),g=Math.hypot(h[0],h[1]);if(this.r>0){if(s.v<2.6)s.v=Math.min(2.6,s.v+6*dt)}
  else{this.t=(s.v2||0)<.9?this.t+dt:(s.v2||0)>2.6?0:this.t;if(this.t<.35)return}
  if(g<.035)return;const e=Math.atan2(-h[0],-h[1]),q=klem(e,-1.9*dt,1.9*dt);if(Math.abs(e)>.12)OFFEN.rot(q,s);else this.r=0;if(Math.abs(e)<1.2&&s.v<2.2)s.v+=Math.min(2.4,9*g)*dt}};
{const u0=upd;upd=function(dt){const s=S,x=s?s.x:0,k=s&&!s.air&&UEBER.an===1&&UEBER.art===2&&!!kickAn(s.x,s.d);u0(dt);if(k&&S===s&&Math.abs(s.x-x)<1){s.x=x;s.vx=0}if(S&&mode==='play')AN10.tick(S,dt)}} // rutscht er auf dem Kicker weg, dreht das Brett, die Fahrt geht weiter geradeaus über die Kante
// ===== Runde 68 (Nero 29.12., 14:40): Überdrehen beim Kippen. Über dem Maximalwinkel (36 Grad) fängt er an zu drehen =====
// In der Luft schon ab 30 Grad und sofort, darunter nur Shifty, der sich vor der Landung zurückdreht. Er dreht, solange das Handy über dem Winkel bleibt, und immer auf halbe Drehungen fertig; reicht die Zeit für die nächste halbe nicht mehr, hört er vorher auf. Am Boden siehe unten
const UEBER={an:0,zu:0,p:0,art:0,neu:0,
 // Runde 71 (Nero 29.12., 15:13): Daumen schräg nach hinten ziehen = Tail-Butter in diese Richtung, schräg nach vorn = Nose-Butter. Dreht, solange der Daumen dort bleibt
 // Auf dem Kicker rutscht das Brett schon aus starkem Einlenken weg, ohne nach hinten zu ziehen. Über einer Welle, wo er leicht wird, genügt ein schneller Zug zur Seite: Butter, und beim Loslassen schnippt er heraus (Nero 15:15 und 15:16)
 lw:0,lx:0,lt:0,
 leicht(s){if(s.air||s.grind||s.v2<5.5)return 0;if(kickAn(s.x,s.d))return 2;const e=2.2,k=(bergY(s.x,s.d+e+1,1)-2*bergY(s.x,s.d+1,1)+bergY(s.x,s.d-e+1,1))/(e*e);if(-k*s.v2*s.v2>3.2)this.lt=s.t;return s.t-this.lt<.22&&s.t>=this.lt?1:0},
 seite(s,dt){const H=HAND,x=H.jx||0,w=CFG.hand===1?H.w||0:0,L=this.leicht(s),dx=Math.abs(x)-Math.abs(this.lx),dw=Math.abs(w)-Math.abs(this.lw);this.lx+=(x-this.lx)*Math.min(1,dt*9);this.lw+=(w-this.lw)*Math.min(1,dt*9);
  if(this.an===1&&!this.art&&L===2)this.art=2;const halt=this.an===1&&this.art;if(halt)return Math.abs(x)>.45?Math.sign(x)*48:Math.abs(w)>(this.art===2?25:22)?Math.sign(w)*48:0;
  if(!L||this.an||this.zu)return 0;const nx=L===2?Math.abs(x)>.82:Math.abs(x)>.6&&dx>.25,nw=L===2?Math.abs(w)>30:Math.abs(w)>24&&dw>8;if(!nx&&!nw)return 0;this.neu=L;return nx?Math.sign(x)*48:Math.sign(w)*48},
 schraeg(){const H=HAND,x=H.jx||0,y=H.jy||0,m=Math.hypot(x,y),f=this.dau&&this.an===1;return m>(f?.5:.7)&&Math.abs(x)>(f?.22:.34)&&Math.abs(y)>(f?.22:.34)?Math.sign(x)*(31+klem((Math.abs(x)-.36)/.24,0,1.6)*15):0},
 tick(s,dt){const H=HAND,se=KB.an||s.air||s.zuFuss||s.lift||!CFG.hand?0:this.seite(s,dt),sw=KB.an||s.air?0:this.schraeg()||se,kipp=CFG.hand===1?H.w||0:0,w=sw||kipp,a=Math.abs(w),sg=Math.sign(w);if(sw)this.dau=1;else if(this.an!==1)this.dau=0;
  const O=OFFEN.an&&(OFFEN.W.flieg||OFFEN.W.surf||OFFEN.W.mx),geht=CFG.hand&&!KB.an&&!O&&!s.lift&&!s.zuFuss&&!s.grind&&!s.fall&&!H.dh;
  // g = Winkel auf der Skala 30 (Butter) bis 45 (Drehen), die beiden Regler legen fest, wie viel Kippen das ist. Wer das Handy dazu nach hinten oder vorn neigt (Tail- oder Nose-Press), kommt früher in den Butter (Nero 15:25)
  const BW=CFG.bwb||30,BD=Math.max(BW+6,CFG.bwd||45),pz=!sw&&CFG.hand===1?klem((Math.abs(H.pr||0)-4)/7,0,1):0,ak=a*(1+.6*pz),g=sw?a:ak<BW?ak*30/BW:30+(ak-BW)/(BD-BW)*15;
  if(g<26)this.zu=0;
  if(!geht){this.an=0;this.p=0;return 0}
  if(s.air){if(a>30)this.zu=1;if(H.sperr)return 0;if(this.an===1){this.an=0;this.ab=s.t;H.zt=(this.r>0?Math.ceil(H.z/180-.05):Math.floor(H.z/180+.05))*180}
   if(s.airT>.05&&a>BD*2/3&&(!this.an||sg===this.r)||this.an===2&&a>25&&sg===this.r){const n=(sg>0?Math.floor(H.z/180+.34)+1:Math.ceil(H.z/180-.34)-1)*180;
     if(!this.an){this.an=2;this.r=sg}
     if((n-H.zt)*sg>1&&Math.abs(n-H.z)/(430*SCHWUNG.f(s,sg))+.06<restZeit()){H.zt=n;H.zl=sg}H.zr=0;H.sh=0;return 1}
   this.an=0;return 2}
  if(this.an===2){this.an=0;H.zt=Math.round(H.z/180)*180;H.zr=0}
  // am Boden: ab dem Butter-Winkel stellt er das Brett quer auf Tail oder Nose und hält es dort, wie ein Shifty auf dem Schnee. Erst ab dem Dreh-Winkel dreht er weiter: 180, 360 (Nero 15:24). Beide Winkel sind Regler
  const v=s.v2||s.v,ps=!sw&&CFG.hand===1?klem((Math.abs(H.pr||0)-4)/7,0,1):0,n=sw?sw===se||Math.abs(H.jy)<.2?-1:-Math.sign(H.jy):ps>0?Math.sign(H.pr):-1;
  if(!this.an&&!this.zu&&!s.pipe&&g>30&&v>5.5){this.an=1;this.art=se&&sw===se?this.neu:0;this.r=sg;this.dr=0;this.z0=QUER.q?QUER.b:Math.round(H.z/180)*180;H.bu=0;H.mx=0;H.mt=0;QUER.q=0}
  if(this.an===1){if(g>(this.dr?38:26)&&sg===this.r&&v>4){H.zr=0;H.zl=sg;if(g>45)this.dr=1;if(this.art===2)s.vx*=Math.max(0,1-9*dt);
    if(this.dr)H.zt=H.z+sg*(210+klem((g-45)/20,0,1)*130)*dt;else{const z=this.z0+sg*(40+50*klem((g-30)/13,0,1));H.zt=H.z+klem(z-H.z,-300*dt,300*dt)}
    this.p+=(n*8.6-this.p)*Math.min(1,dt*14);s.pr+=(n*.95-s.pr)*Math.min(1,dt*20);return 1}
   if(this.art===1&&s.bt&&s.bt.t>.08&&!(s.btC>0)){s.bt.L=Math.max(s.bt.L,.45);this.ab=s.t;BUT.pop(s,s.bt,0);this.art=0;this.an=0;this.zu=g>26?1:0;H.zt=(this.r>0?Math.ceil(H.z/180-.1):Math.floor(H.z/180+.1))*180;return 0}
   this.an=0;this.art=0;this.zu=g>26?1:0;H.zt=this.dr?this.z0+this.r*180*Math.floor(Math.max(0,(H.z-this.z0)*this.r)/180+.62):this.z0}
  this.p-=Math.sign(this.p)*Math.min(Math.abs(this.p),30*dt); // langsam entlasten, sonst gälte das Zurückkippen als Pop
  return 0}};
{const ein=()=>{const d0=pressDeg;pressDeg=function(){const d=d0();return CFG.hand&&UEBER.p?(Math.abs(d)>Math.abs(UEBER.p)?d:UEBER.p):d}};if(typeof pressDeg==='function')ein();else window.addEventListener('load',ein)}
// Ollie nur bewusst (Nero 29.12., 15:14: «löst noch ein bisschen schnell aus … Der Ollie sollte eigentlich bewusst zuerst ausgelöst werden»): in der Hand zählt nur ein kurzes, gerades Antippen des Sticks nach hinten oder ein kurzer Ruck des Handys, während nicht gelenkt wird. Lenken, auch schnelles, löst nichts mehr aus
const TIPP={
 tick(s,dt){const H=HAND,f=[1.3,1,.85,.7][CFG.whs===undefined?1:CFG.whs]||1,x=H.jx||0,y=H.jy||0,T=s.tp||(s.tp={r:0,x:9,w:H.w||0,b:H.bw||0,l:H.bw||0,v:0,k:0});if(dt<=0)return 0;
  T.x=Math.abs(x)>.38?0:T.x+dt;let R=0;
  // Stick: aus der Mitte gerade nach hinten (oder vorn) und zurück, in höchstens 0,35 Sekunden
  if(!T.r){if(Math.abs(y)>.3&&T.x>.12&&Math.abs(y)>2.2*Math.abs(x)){T.r=Math.sign(y);T.t=0;T.p=0;T.g=1}}
  else{T.t+=dt;T.p=Math.max(T.p,y*T.r);if(Math.abs(x)>.42)T.g=0;if(y*T.r<.28){if(T.g&&T.t<.35&&T.p>(T.r>0?.62:.8)*Math.min(1.2,f))R=T.r>0?-(6+8*T.p):6+8*T.p;T.r=0}else if(T.t>.35)T.g=0}
  // Handy: Ruck nach hinten (oder kräftiger nach vorn) und zurück, ohne gleichzeitiges Lenken
  if(CFG.hand===1){const b=H.bw||0,w=H.w||0;T.v+=((b-T.l)/dt-T.v)*.5;T.l=b;if(!T.k){if(Math.abs(b-T.b)<4||Math.abs(T.v)<12)T.b+=(b-T.b)*Math.min(1,dt*2.5);const d=b-T.b;T.w+=(w-T.w)*Math.min(1,dt*6);if(Math.abs(d)>5*f&&T.v*d>0&&Math.abs(T.v)>45*f&&Math.abs(w)<22){T.k=Math.sign(d);T.kt=0;T.kp=0;T.kw=T.w;T.kg=1}}
   else{T.kt+=dt;const d=(b-T.b)*T.k;T.kp=Math.max(T.kp,d);if(Math.abs(w-T.kw)>Math.max(7,.55*T.kp)||Math.abs(w)>26)T.kg=0;if(d<T.kp*.55){if(T.kg&&T.kp>(T.k<0?10:14)*f&&!R)R=T.k*T.kp;T.k=0}else if(T.kt>.5)T.k=0}}
  return UEBER.an||UEBER.p||H.bu||s.bt?0:R}};
{const w0=whipSpur;whipSpur=function(s,dt){return CFG.hand&&!KB.an?TIPP.tick(s,dt):w0(s,dt)}}
// Drehen braucht einen Absprung: rollt er nur über eine Welle ab, während er lenkt, gibt das keinen 180. Erst wer in der Luft neu einlenkt, dreht
{const h0=handTick;handTick=function(s,dt){const H=HAND;if(s.air&&!s.grind){if(s.airT<.06&&!H.sp0){H.sp0=1;H.sperr=s.from==='roll'&&!s.sprung&&!(s.t-(UEBER.ab===undefined?-9:UEBER.ab)<.25)&&(Math.abs(H.jx||0)>.35||CFG.hand===1&&Math.abs(H.w||0)>14)?1:0}else if(H.sperr&&Math.abs(H.jx||0)<.3&&(CFG.hand!==1||Math.abs(H.w||0)<14))H.sperr=0}else H.sp0=H.sperr=0;
 if(!H.sperr)return h0(s,dt);const j=H.jx,t=tiltSm;H.jx=0;tiltSm=0;try{return h0(s,dt)}finally{H.jx=j;tiltSm=t}}}
{const h0=handTick;handTick=function(s,dt){const u=UEBER.tick(s,dt);QUER.tick(dt);if(!u)return h0(s,dt);const t=tiltSm,kt=keyTilt;if(u===1)keyTilt=0;tiltSm=u===2?klem(t,-.77,.77)*klem((restZeit()-.14)/.22,0,1):0;try{return h0(s,dt)}finally{tiltSm=t;keyTilt=kt}}}
// ===== Runde 65 (Nero 29.12., 12:55): Kulisse der Strecken-Welten. Zuschauer an den Sprüngen, Möbel, Autos und Velos am Rand, Stege und Boote am Ufer, Netze, Kanonen und Hütten am Berg =====
// Alles liegt neben den Linien; wer hineinfährt, stürzt. Kein Sprung, kein Rail und kein Taler ändert sich
const KULI={k:null,L:[],b:0};
function kulisse(){if(OFFEN.an||typeof OBJ==='undefined'||WE==='grotte')return null;const key=WE+'|'+OBJ.length+'|'+BERG.len;if(KULI.k===key)return KULI.L;KULI.k=key;const L=KULI.L=[],r=zufall([...WE].reduce((q,c)=>q*31+c.charCodeAt(0)|0,11)),R=BERG.rand,wa=WA(),sk=SK&&!wa,LEN=BERG.len;
 const F=OBJ.filter(o=>/^(kick|rail|platt|treppe|bonk|reifen|tramp|tunnel|taler|snack|kris|tor)$/.test(o.t)),Z=[];for(const o of F){const a=Math.floor((o.d-60)/40),b=Math.floor((o.d+(o.len||0)+75)/40);for(let i=a;i<=b;i++)(Z[i+4]=Z[i+4]||[]).push(o)}
 const FE=OBJ.filter(o=>/^(haus|cont|kran|lampe|mast|baum|fels|stand|auto|huette|station|plakat|pfeiler|bus|katze|stapel|kanone)$/.test(o.t)),ZF=[];for(const o of FE){const i=Math.floor(o.d/40)+4;(ZF[i]=ZF[i]||[]).push(o)}
 const frei=(x,d,br)=>{const i=Math.floor(d/40)+4;for(const o of Z[i]||[]){if(d<o.d-(o.t==='kick'?45:12)||d>o.d+(o.len||0)+(o.t==='kick'?62:14))continue;const hw=o.hw||(o.b||0)/2||1;if(Math.abs(x-o.x)<hw+br)return false}for(let k=i-1;k<=i+1;k++)for(const o of ZF[k]||[]){const w=o.t==='haus'?(o.b||12)/2+3:o.t==='cont'||o.t==='kran'||o.t==='station'?8:o.t==='fels'||o.t==='huette'||o.t==='bus'?5:1.8;if(Math.abs(o.x-x)<w&&Math.abs(o.d-d)<w)return false}for(const q of L)if(Math.abs(q.x-x)<1.1&&Math.abs(q.d-d)<1.1)return false;return true};
 const pu=(m,x,d,ro,q)=>L.push(Object.assign({m,x,d,ro:ro||0},q)),wv=wa||sk?0:8;
 const leute=(x,d,n)=>{for(let i=0;i<n;i++){const X=x+(r()-.5)*2.2,D=d+(i-(n-1)/2)*(.85+.4*r());if(frei(X,D,3))pu('person',X,D,(x>0?1:-1)*(Math.PI/2)+(r()-.5)*.9,{v:Math.floor(r()*8)+wv,s:.94+.12*r()})}};
 if(wa){const u=(d,s)=>uferX(d,s);if(WE!=='aare'||1){for(let d=40;d<LEN-40;d+=26+r()*46){const s=r()<.5?-1:1,X=u(d,s),k=r(),stadt=WE==='gracht'||WE==='becken';if(WE==='brand')continue;if(stadt||WE==='aare'){leute(s*(X+2.6),d,2+Math.floor(r()*4));continue}
   if(k<.2){pu('steg',s*(X+2.6),d,Math.PI/2);leute(s*(X+3.5),d+2.4,2)}else if(k<.42){pu('boot',s*(X+2.1+r()),d,r()*6.3,{f:['#ffffff','#e8c35a','#7fb0c8','#d9785a'][Math.floor(r()*4)]})}else if(k<.7&&!/^(eis|fjord|strom)$/.test(WE)){for(let i=0;i<2+r()*2;i++)pu('schirm',s*(X+4.5+r()*4),d+i*4.6,r()*6.3);leute(s*(X+2.8),d+1,2)}else leute(s*(X+2.4),d,2+Math.floor(r()*5))}}
  if(WE==='eis'||WE==='strom'||WE==='fjord')for(let d=20;d<LEN;d+=24+r()*30){const s=r()<.5?-1:1;pu('brocken',s*(u(d,s)+2+r()*5),d,r()*6,{v:WE==='eis'?0:2,s:.5+r()*1.3})}}
 else if(sk){const inn=Math.max(12,...F.filter(o=>o.t!=='taler').map(o=>Math.abs(o.x)+(o.hw||1)))+3.5,aus=Math.min(R+14,...OBJ.filter(o=>/^(haus|cont)$/.test(o.t)).map(o=>Math.abs(o.x)-1))-2;
  for(const s of [-1,1])for(let d=-10;d<LEN+30;d+=6+r()*9){const x=s*(inn+(Math.max(inn+1,aus)-inn)*r()),k=r();if(!frei(x,d,2.6))continue;const wand=s*Math.max(inn+1,aus);
   if(k<.17)pu('bank',x,d,s*Math.PI/2);else if(k<.3)pu('kuebel',x,d,r()*6);else if(k<.4&&aus>inn+3)pu('velos',wand,d,s*Math.PI/2);else if(k<.53&&aus>inn+4&&frei(wand,d,3))pu('auto',wand-s*.8,d,r()<.5?0:Math.PI,{f:['#8c2f28','#2c4a66','#d8d8d2','#3c4046','#b8892c','#4f6a52'][Math.floor(r()*6)]});else if(k<.58)pu('eimer',x,d,0);else if(k<.66)for(let i=0;i<4;i++)pu('kegel',x,d+i*1.6,r()*6);else if(k<.74)for(let i=0;i<3;i++)pu('gitter',x,d+i*2.3,Math.PI/2);else if(k<.78&&WE!=='kai')pu('schirmtisch',x,d,r()*6);else if(k<.94)leute(x,d,1+Math.floor(r()*4))}
  // Inseln in der weiten Mitte: Baum im Kübel mit Bänken, Kegelreihe, Säule. Nur wo keine Linie, kein Anlauf und keine Landung ist
  for(let d=30;d<LEN-30;d+=20+r()*18){const x=(r()*2-1)*(inn-4);if(Math.abs(x)<7||!frei(x,d,5.5))continue;const k=r();if(k<.55){pu('stadtbaum',x,d,r()*6,{v:Math.floor(r()*3),s:.9+.35*r()});if(r()<.6)pu('bank',x+2.1,d,Math.PI/2);if(r()<.5)pu('person',x+2.9,d+1.3,Math.PI/2,{v:Math.floor(r()*8)})}else if(k<.7)pu('saeule',x,d,r()*6);else if(k<.85)for(let i=0;i<5;i++)pu('kegel',x,d+i*1.4,0);else leute(x,d,3)}}
 else{const pi=d=>typeof praep==='function'?praep(0,d):1;
  for(let d=60;d<LEN-20;d+=110+r()*90)for(const s of [-1,1]){const x=s*(R-5-r()*6);if(pi(d)>.5&&r()<.6&&frei(x,d,6))pu('schneekanone',x,d,s*Math.PI/2)}
  for(let d=90;d<LEN;d+=420+r()*260){const s=r()<.5?-1:1,x=s*(R-12);if(pi(d)>.5&&frei(x,d,9))pu('pistenfahrzeug',x,d,r()*.8-.4)}
  for(const s of [-1,1])for(let d=0;d<LEN;d+=6){if(pi(d)<.6||vnoise(d*.011+s*9+50,3)<.56)continue;const x=s*(R-1.5);if(frei(x,d,4))pu('netz',x,d,Math.PI/2)}
  for(let i=0;i<8;i++){const s=i%2?1:-1,d=8+i*5,x=s*(26+r()*16);if(frei(x,d,5)){if(i<4){pu('skistaender',x,d,0);leute(x+s*2.5,d+2,3)}else{pu('schirmtisch',x+s*4,d,0);leute(x+s*5.5,d+1,3)}}}
  for(let i=0;i<Math.min(70,LEN/45);i++){const d=60+r()*(LEN-90),x=(r()*2-1)*(R-6);if(pi(d)<.45&&frei(x,d,8))pu('brocken',x,d,r()*6,{v:i%2,s:.8+1.9*r(),fest:1});}
  for(let i=0;i<Math.min(12,LEN/300);i++){const s=r()<.5?-1:1,d=120+r()*(LEN-200);pu(r()<.6?'maiensaess':'holzstoss',s*(R+10+r()*22),d,r()*6,{schnee:0})}}
 // Zuschauer neben den Sprüngen, je nach Grösse des Sprungs
 let n=0;for(const o of F){if(o.t!=='kick'||n>46||r()<.5)continue;const s=r()<.5?-1:1,x=o.x+s*((o.hw||2)+6.5+r()*2.5),d=o.d+4+r()*16;if(Math.abs(x)>R-3||wa)continue;if(frei(x,d,4.5)&&frei(x,d+3,4.5)){leute(x,d,2+Math.floor(r()*4));n++}}
 KULI.nr=n;return L}
// Zusammenstoss mit der Kulisse der Strecken-Welten: wie in den offenen Welten, der ganze Weg seit dem letzten Schritt wird geprüft
const KFEST={stadtbaum:[.75,.75,5,'In den Baum gefahren'],saeule:[.7,.7,3,'In die Säule gefahren'],person:[.35,.35,1.7,'In die Zuschauer gefahren'],bank:[.9,.35,.7,'In die Bank gefahren'],kuebel:[.6,.6,1,'In den Kübel gefahren'],velos:[1.4,.8,1.1,'In die Velos gefahren'],auto:[.9,2.1,1.4,'Auto erwischt'],gitter:[1.1,.15,1,'Ins Gitter gefahren'],eimer:[.27,.27,.9,'In den Abfalleimer gefahren'],schirmtisch:[1,1,2,'In den Tisch gefahren'],schneekanone:[.8,.8,3,'In die Schneekanone gefahren'],pistenfahrzeug:[2.5,3.5,2.8,'Ins Pistenfahrzeug gefahren'],skistaender:[1.75,.35,1.4,'In die Skiständer gefahren'],netz:[3,.2,1.7,'Ins Fangnetz gefahren'],brocken:[.9,.8,1,'Felsen erwischt']};
{const u0=upd;upd=function(dt){const x0=S?S.x:0,d0=S?S.d:0;u0(dt);const s=S;if(!s||OFFEN.an||mode!=='play'||s.safe>0||s.grind||s.fall||s.count>0||WA())return;const L=kulisse();if(!L||!L.length)return;
 if(KULI.zk!==KULI.k){KULI.zk=KULI.k;KULI.Z=[];for(const o of L)if(KFEST[o.m]){const i=Math.floor(o.d/20)+4;(KULI.Z[i]=KULI.Z[i]||[]).push(o)}}
 const i=Math.floor(s.d/20)+4,n=Math.hypot(s.x-x0,s.d-d0)<4?3:1;for(let k=i-1;k<=i+1;k++)for(const o of KULI.Z[k]||[]){if(Math.abs(o.x-s.x)>6||Math.abs(o.d-s.d)>6)continue;const f=KFEST[o.m],g=o.s||1,c=Math.cos(o.ro),q=Math.sin(o.ro);for(let a=1;a<=n;a++){const u=a/n,X=(n>1?x0+(s.x-x0)*u:s.x)-o.x,ZZ=-((n>1?d0+(s.d-d0)*u:s.d)-o.d);if(Math.abs(X*c-ZZ*q)<f[0]*g&&Math.abs(X*q+ZZ*c)<f[1]*g&&s.y<bergY(o.x,o.d)+f[2]*g){crash(f[3]);if(s.fall)s.fall.kind='splat';return}}}}}
// ===== Runde 65 (Testlauf Nero 29.12., 13:21 bis 13:44, und 14:04: «muss auch die Unbeweglichkeit von Anfängern ausgleichen»): das Spiel stellt sich auf den Fahrer ein =====
// Gemessen: 40 bis 78 % der Zeit liegt das Brett auf der Nose oder dem Tail auf (Druck 8 bis 10 Grad), auch beim ruhigen Stehen. Beim Lenken kommt er auf 6 bis 12 statt 14 Grad, beim Querstellen oft nur auf 50 statt 90, und nach dem Drehen bleibt das Brett 35 bis 50 Grad schräg stehen.
// Druck: liegt das Brett länger als etwa eine Sekunde auf einer Kante, gilt das als Ruhelage. Erst wieder abheben und neu drücken, oder auf die andere Seite wechseln, zählt als Bewegung
// Kippen: der eigene Bereich zählt. Wer nur 8 Grad kippen kann, lenkt mit 8 Grad voll. Drehen: bleibt das Brett ruhig schräg stehen, wird diese Lage langsam zur neuen Mitte
// Gleitschirm und Motocross (Nero 29.12., 14:05): das Brett steht quer zum Fernseher, er schaut geradeaus. Wiegen über Nose und Tail = links und rechts, Zehen = nach vorn, Fersen = nach hinten
const QS=()=>!CFG.hand&&CFG.qst!==0&&OFFEN.an&&!!(OFFEN.W.flieg||OFFEN.W.mx);
{const st0=start;start=function(){const r=st0.apply(this,arguments);if(QS()&&S&&typeof toast==='function')toast(OFFEN.W.mx?'Brett quer zum Fernseher, Töffhaltung einnehmen':'Brett quer zum Fernseher stellen');return r}}
// ===== Kamera vor dem Fernseher (Runde 79, Nero 29.12., 19:41): das Handy steht beim Fernseher und filmt den ganzen Körper, auf dem Brett liegt nichts =====
// Grundsatz: Die Kamera ersetzt nur die Sensoren. Aus dem Skelett entstehen dieselben Werte wie vom Brett (Kippen, Nose und Tail, Kompass), alles Weitere rechnet das Spiel wie bisher. Gleiche Steuerung für Vew-Do mit und ohne Rolle, Skateboard auf dem Teppich oder ganz ohne Brett
// Bild nicht gespiegelt: seine rechte Seite ist im Bild links. Weltpunkte in Metern: x nach rechts im Bild, y nach unten, z von der Kamera weg
const TVK={k:0,p:0,yz:null,ys:0,n0:0,lt:0,da:0,H:0,an(){return !!CFG.tv&&!CFG.hand&&!KB.an},
 z(){return CFG.verz===undefined?1:CFG.verz},
 // Ruhehaltung neu lernen: beim Countdown und beim Ausrichten
 null(n){this.n0=n||10;this.b=null;this.yl=undefined;this.yr=0},
 weich(x,z){const a=Math.abs(x);return z<=0?x:Math.sign(x)*(a<z?a*a/(2*z):a-z/2)},
 // L = Bildpunkte (x schon mit dem Seitenverhältnis gerechnet), W = Weltpunkte, t in Millisekunden
 mess(L,W,t){const V=i=>L[i]?(L[i].visibility===undefined?1:L[i].visibility):0,M=(P,a,b)=>({x:(P[a].x+P[b].x)/2,y:(P[a].y+P[b].y)/2,z:((P[a].z||0)+(P[b].z||0))/2}),dt=klem((t-(this.lt||t-33))/1000,.005,.2);this.lt=t;
  if(Math.min(V(11),V(12))<.3){this.da=0;this.dbg='Oberkörper nicht im Bild';return null}
  const fu=Math.min(V(27),V(28))>.28,sh=M(L,11,12),hu=M(L,23,24),kn=M(L,27,28),vl=CFG.foot===1;this.fuss=fu;
  if(fu){const h=kn.y-sh.y;if(h>.05)this.H=this.H?this.H+(h-this.H)*(h>this.H?.12:.004):h}const H=this.H||Math.max(.12,(hu.y-sh.y)*2.6);
  // Ausreisser: Rumpf plötzlich viel länger oder kürzer. Zwei Bilder lang nicht glauben
  {const ru=Math.hypot(sh.x-hu.x,sh.y-hu.y),a=this.ru||ru;if((ru>a*1.5||ru<a*.55)&&(this.rn=(this.rn||0)+1)<4)return null;this.rn=0;this.ru=a+(ru-a)*.1}
  const B=this.b||(this.b={n:0,k:0,e:0,f:0,hy:0,ay:0,ax:0,r:0}),mx=(sh.x+hu.x)/2,my=(sh.y+hu.y)/2;
  // Kippen: Schwerpunkt gegen die Füsse, in Grad. Seine rechte Seite = Bild links = rechts lenken
  const kr=fu?-Math.atan2(mx-kn.x,Math.max(.05,kn.y-my))*57.3:-(mx-(B.mx===undefined?B.mx=mx:B.mx))/H*70;
  // Richtung des Bretts, von oben gesehen, + = gegen den Uhrzeiger wie der Kompass des Handys. 0 = Gesicht zur Kamera, −90 = linke Schulter zum Fernseher
  // Die Tiefe ist in einem einzelnen Kamerabild ungenau (seitlich gestanden bis 40 Grad daneben). Genau ist, wie weit die Füsse, Hüften und Schultern im Bild auseinander stehen: daraus der Winkel. Die Tiefe entscheidet nur, welche Seite vorn ist
  const A=this.br||(this.br=[.42,.2,.32]);let c=0,g=0,z=0;[[27,28,fu?1:0],[23,24,.2],[11,12,.14]].forEach(([a,b,w],q)=>{w*=Math.min(1,.2+(V(a)+V(b))/2);if(!w)return;const x=(L[a].x-L[b].x)/H;if(Math.abs(x)>A[q])A[q]+=(Math.abs(x)-A[q])*.3;c+=w*(x-(B.dx?B.dx[q]*B.sn*Math.sin((this.ph||0)/57.3):0))/A[q];z+=w*klem((W[a].z-W[b].z)/.2,-1,1);g+=w});
  const C=klem(c/g,-1,1),ac=Math.acos(C)*57.3;if(this.ph===undefined){this.ph=(z/g>.15||Math.abs(z/g)<=.15&&!vl?1:-1)*ac;this.om=0}
  // Steht er mit dem Gesicht zur Kamera (Füsse gleich tief), ist die Breite im Bild seine wahre Standbreite
  if(Math.abs(z/g)<.22&&Math.abs(C)>.55&&Math.abs(C)<.97&&Math.abs(this.om)<40)this.br=A.map(v=>v*(1-(1-Math.abs(C))*Math.min(1,dt*1.5)));
  {const vor=this.ph+klem(this.om*.1,-45,45),nah=a=>a+360*Math.round((vor-a)/360),p1=nah(ac),p2=nah(-ac),zz=z/g>0?p1:p2;let zi=Math.abs(p1-vor)<Math.abs(p2-vor)?p1:p2;this.zs=zi!==zz&&Math.abs(z/g)>.35&&Math.abs(p1-p2)>50&&Math.abs(p1-p2)<310?(this.zs||0)+dt:0;this.cm=Math.max((this.cm||0)*(1-dt*.8),Math.abs(C));
   // Er hat sich durch die Mitte gedreht, der Winkel ist aber umgekehrt: Seite wechseln und merken, wie breit er wirklich steht
   if(this.zs>.22){this.zs=0;if(this.cm>.55&&this.cm<.97)this.br=A.map(v=>v*this.cm);this.ph=zi=zz;this.om=0;this.cm=0}
   const d=klem(zi-this.ph,-Math.max(8,950*dt),Math.max(8,950*dt)),q=d*Math.min(1,dt*(Math.abs(d)>20?20:11));this.ph+=q;this.om+=(q/dt-this.om)*Math.min(1,dt*10)}
  // Nose und Tail: das vordere Brettende geht hoch oder hinunter. Der Unterschied der Knöchelhöhen aus der Perspektive wird abgezogen und dreht mit
  const er=fu?((L[27].y-L[28].y)*(vl?1:-1))/H:0;let e=0,k=0;
  const lernt=this.n0>0||S&&S.count>0||B.n<8;if(lernt){B.n++;const q=1/Math.min(B.n,14);B.k+=(kr-B.k)*q;B.e+=(er-B.e)*q;if(fu&&B.n>2){const D=[[27,28],[23,24],[11,12]].map(([a,b])=>(L[a].x-L[b].x)/H),sg=this.ph>0?1:-1;if(Math.abs(D[0])/A[0]<.6){B.dx=B.dx?B.dx.map((v,i)=>v+(D[i]-v)*q):D;B.sn=sg;this.ph=sg*90;this.om=0}}B.f=this.ph;B.hy+=(hu.y-B.hy)*q;B.ay+=(kn.y-B.ay)*q;B.ax+=(kn.x-B.ax)*q;B.mx=B.mx===undefined?mx:B.mx+(mx-B.mx)*q;B.sy=B.sy===undefined?sh.y:B.sy+(sh.y-B.sy)*q;if(this.n0>0)this.n0--;this.yz=this.ph}
  const w=(this.ph-B.f)/57.3;k=kr-B.k;e=er-B.e*Math.cos(w);
  // Tempo der Änderung: grosse, schnelle Bewegungen kommen sofort durch, kleine Korrekturen werden weich
  const zf=this.z(),gl=(a,b,f)=>a+(b-a)*(1-Math.exp(-dt*f*(1+Math.min(3,Math.abs(b-a)/6))/(1+.5*zf)));this.kr=gl(this.kr||0,k,13);this.pr=gl(this.pr||0,klem(e*215,-26,26),15);
  this.k=this.weich(this.kr,3*zf)*1.35;this.p=this.weich(this.pr,3.4*zf)*(1-klem((Math.abs(this.om)-80)/140,0,1)); // beim Drehen stimmt der Höhenunterschied der Füsse nicht
  // Kompass: kleine Abweichungen zählen wenig, der Rest eins zu eins. Steht er länger schräg, wird das langsam zur neuen Mitte (macht AUS)
  {const o=this.ph-this.yz,r=Math.round(o/180)*180,a=o-r;this.ys=r+(Math.abs(a)<60?this.weich(a,11*zf):a)}
  // Körper: Hocke, Sprung, Greifen, Pushen
  const ho=klem((hu.y-B.hy-(kn.y-B.ay))/H,-.3,.6),heb=(B.ay-kn.y)/H,vh=((this.hyV===undefined?hu.y:this.hyV)-hu.y)/H/dt;this.hyV=hu.y;this.vh=(this.vh||0)+(vh-(this.vh||0))*.5;this.ho=(this.ho||0)+(ho-(this.ho||0))*.5;this.heb=heb;
  const ev=[];
  if(!lernt){
   // echter Hüpfer: beide Füsse gehen hoch und die Hüfte steigt schnell
   const f1=fu?Math.min(B.ay-L[27].y+(er*(vl?1:-1)*H)/2,B.ay-L[28].y-(er*(vl?1:-1)*H)/2)/H:0;if(fu&&f1>.045&&this.vh>.35&&t-(this.jt||-1e9)>650){this.jt=t;ev.push('hopp')}
   if(this.ho>.13&&!this.tief){this.tief=1;this.tT=t;ev.push('tief')}else if(this.ho<.07)this.tief=0;
   // Hand am Brett: Handgelenk nah am Knöchel oder tiefer als das Schienbein
   let gr=0;for(const i of [15,16]){if(V(i)<.3)continue;const dv=Math.hypot(L[i].x-L[27].x,L[i].y-L[27].y)/H,dh=Math.hypot(L[i].x-L[28].x,L[i].y-L[28].y)/H,tu=(kn.y-L[i].y)/H;if(fu&&(Math.min(dv,dh)<.2||tu<.17)){const vh_=(i===15)===vl,vx=[W[27].x-W[28].x,W[27].z-W[28].z].map(q=>q*(vl?1:-1)),l=Math.hypot(...vx)||1,mw=M(W,27,28),dx=W[i].x-mw.x,dz=W[i].z-mw.z,la=(dx*vx[0]+dz*vx[1])/l,qu=(-dx*vx[1]+dz*vx[0])/l*(vl?1:-1);gr=la>l*.5+.17?6:la<-l*.5-.17?7:qu>0?(vh_?2:1):(vh_?3:5)}}
   this.gn=gr?(this.gn||0)+1:0;if(this.gn===2&&t-(this.gT||-1e9)>500){this.gT=t;ev.push(['grab',gr])}
   // Pushen: ein Fuss schwingt weit neben das Brett, der andere bleibt
   if(fu){const v=W[27],h=W[28],br=Math.hypot(v.x-h.x,v.z-h.z);B.br=B.br||br;const hi=vl?28:27,vo=vl?27:28,q=Math.abs(L[hi].x-L[vo].x)/H,q0=B.q0===undefined?B.q0=q:B.q0,ruh=Math.abs(w)<.6;const w1=q-q0>.2&&ruh&&f1<.03;this.pu=w1?(this.pu||0)+1:0;if(this.pu===2&&t-(this.pT||-1e9)>650){this.pT=t;ev.push(['push',(L[hi].x<L[vo].x)===vl?1:-1])}
    // Fuss-Flick in der Luft (Skateboard): der vordere Fuss schnippt zur Seite. Fersenseite = Kickflip, Zehenseite = Heelflip, hinterer Fuss = Shove-it
    const fx=[(L[vo].x-kn.x)/H,(L[hi].x-kn.x)/H];if(this.fx){const a=(fx[0]-this.fx[0])/dt;this.fv=(this.fv||0)*.4+a*.6;if(Math.abs(this.fv)>1.5&&t-(this.fT||-1e9)>500){this.fT=t;const zeh=(this.fv<0)===vl;ev.push(['flick',zeh?'Heelflip':'Kickflip'])}}this.fx=fx}
  }
  // Arme für die Figur: Handgelenk gegen die eigene Schulter, längs (vorn +), quer (Zehenseite +), tiefer als die Schulter
  {const x=(W[27].x-W[28].x+W[11].x-W[12].x)*(vl?1:-1),z=(W[27].z-W[28].z+W[11].z-W[12].z)*(vl?1:-1),l=Math.hypot(x,z)||1,A=[null,null];for(const [i,sch,z_] of [[vl?15:16,vl?11:12,0],[vl?16:15,vl?12:11,1]])if(V(i)>.35){const dx=W[i].x-W[sch].x,dz=W[i].z-W[sch].z,la=(dx*x+dz*z)/l,qu=(-dx*z+dz*x)/l*(vl?1:-1);A[z_]=[klem(la,-.55,.55),klem(qu,-.55,.55),klem(W[i].y-W[sch].y,-.5,.56)]}this.arm=A}
  this.da=1;this.dbg=fu?'':'Füsse nicht im Bild: Handy tiefer stellen oder weiter weg gehen';return ev},
 // Ereignisse ins Spiel: dieselben Wege wie vom Brett
 tu(ev,t){const s=S,K=KAM;if(!ev||!s||mode!=='play'||s.count>0)return;const sag=q=>{K.was=q;K.wT=t};for(const e of ev){const n=e[0]&&e.length===2&&typeof e!=='string'?e[0]:e;
   if(n==='hopp'){if(s.sf){s.pop=1;sag('Sprung')}else if(!s.air&&!s.zuFuss){if(s.grind||kickAn(s.x,s.d)){if(typeof clap==='function')clap()}else{hebAb('jump',4.6*FR().pop);s.sprung='Echter Ollie';s.echt=true;sfx('pop')}sag('Ollie')}}
   else if(n==='tief'){if(!s.air){kamPump();sag('Tief')}}
   else if(n==='grab'){if(s.air||s.sf||s.fl){kamGrab(e[1]);sag('Grab '+TV[e[1]][0])}}
   else if(n==='push'){if(!s.air&&!s.sf&&!s.fl&&FUSS.sport()&&s.v<FUSS.vPush()){kamPush(e[1]);sag('Push')}}
   else if(n==='flick'&&SB()&&s.air&&s.airT>.08&&!s.bf&&restZeit()>.5){brettFlip(e[1]);sag(e[1])}}},
 // Haltung an die Figur: Arme, Hocke
 figur(t){const K=KAM;K.da=1;K.arm=K.arm||[null,null];for(const z of [0,1]){const n=this.arm&&this.arm[z];if(!n){if(K.arm[z]&&t-(K.arm[z].t||0)>500)K.arm[z]=null;continue}const o=K.arm[z];K.arm[z]=o?[0,1,2].map(i=>o[i]+(n[i]-o[i])*.6):n.slice();K.arm[z].t=t}},
 tick(){const K=KAM,V=K.v,t=performance.now();if(t-K.t<(this.takt||33))return;if(V.currentTime===this.vt)return;this.vt=V.currentTime;K.t=t;let a;try{a=K.pl.detectForVideo(V,t)}catch(e){return}const l=a&&a.landmarks&&a.landmarks[0],w=a&&a.worldLandmarks&&a.worldLandmarks[0];{const d=performance.now()-t;K.ms=K.ms?K.ms+(d-K.ms)*.1:d;this.takt=K.ms>55?120:K.ms>34?80:K.ms>22?50:33}
  if(!l||!w){this.da=0;K.L=null;this.wegT=this.wegT||t;if(t-this.wegT>700){this.k*=.8;this.p*=.8}kamFenster(null);return}this.wegT=0;const q=(V.videoWidth||V.width||4)/(V.videoHeight||V.height||3);K.L=l;K.sic=0;K.weg=0;K.hp=null;const ev=this.mess(l.map(p=>({x:p.x*q,y:p.y,z:p.z,visibility:p.visibility})),w,t);this.roh=[l,w];if(this.da){this.figur(t);this.tu(ev,t)}kamFenster(l)},
 balken(){return[['Kippen',Math.abs(this.k||0),12],['Nose/Tail',Math.abs(this.p||0),12],['Drehen',Math.abs((this.ys||0)-Math.round((this.ys||0)/180)*180),60],['Hocke',Math.max(0,this.ho||0),.13]]}};
{const ein=()=>{const p0=pressDeg,s0=steerDeg,c0=calibrate,n0=nullen;pressDeg=function(){return TVK.an()?(TVK.da?TVK.p:0):p0()};steerDeg=function(){const v=(CFG.verz===undefined?1:CFG.verz)-1;return TVK.an()?(TVK.da?TVK.k*CFG.inv:0):v>0?TVK.weich(s0(),v*6):s0()};
  calibrate=function(){if(TVK.an())TVK.null(10);return c0.apply(this,arguments)};nullen=function(){if(TVK.an()){TVK.null(10);tiltSm=0;return}return n0.apply(this,arguments)}};if(typeof calibrate==='function')ein();else window.addEventListener('load',ein);
 const l0=BRET.leer;BRET.leer=function(t){return TVK.an()?false:l0.call(this,t)};
 const k0=kamGilt;kamGilt=function(){return TVK.an()?false:k0()};const si=()=>{const m0=sinnMot;sinnMot=function(e,t){if(!TVK.an())m0(e,t)}};if(typeof sinnMot==='function')si();else window.addEventListener('load',si)}
{const st0=start;start=function(){if(CFG.tv&&!CFG.hand&&!KAM.an)kamStart();TVK.null(12);return st0.apply(this,arguments)}}
// Kompass aus dem Bild: die Änderung geht auf denselben Wert wie sonst vom Handy. Hocke geht in die Figur
TVK.dreh=function(dt){if(!this.an()||this.yz===null||!this.b)return;haveYaw=true;const s=S,z=this.ys,d=this.yl===undefined||this.n0>0||!s||s.count>0?0:z-this.yl;this.yl=z;this.yr=(this.yr||0)+d;const g=this.yr*Math.min(1,dt*18);this.yr-=g;yaw+=g;if(s&&!s.air&&this.ho>.05&&this.da)s.sq=Math.max(s.sq||0,Math.min(.6,this.ho*2.2))};
{const u0=upd;upd=function(dt){TVK.dreh(dt);u0(dt);const s=S;if(!s||mode!=='play'||!TVK.an()||!KAM.ok)return;TVK.hT=TVK.da&&!TVK.dbg?0:(TVK.hT||0)+dt;if(TVK.hT>2.5){TVK.hT=-5;toast(TVK.da?'Füsse nicht im Bild: Handy tiefer oder weiter weg':'Ich sehe dich nicht')}}}
const AUS={b:0,bt:0,c:0,k:14,pr:0,yt:0,q:0,roh:null,st:null,an(){return !CFG.hand&&CFG.ausg!==0},m(){return CFG.ausg===2?1:.7},
 null(){this.b=this.c=this.bt=this.yt=0;this.k=CFG.fine},
 druck(r){if(!this.an()||!this.b)return r;const b=this.b,g=Math.sign(b),x=r*g,B=Math.abs(b);return x>B?(x-B)*g:x>-2?0:(x+2)*g*1.15},
 kippen(r){if(!this.an())return r;const f=klem(this.k*.82,CFG.fine*(1-.45*this.m()),CFG.fine);return(r-this.c)*CFG.fine/f},
 tick(dt){if(!this.an()||!S||mode!=='play'||!this.roh)return;const s=S,p=this.roh(),q=this.st(),halt=s.grind||s.bt||s.zuFuss,frist=Math.abs(s.pr||0)>.35&&!(s.count>0)?2.4:.9;
  // Ruhelage auf Nose oder Tail
  if(QS())this.b=0;else if(!halt){this.pr+=(p-this.pr)*Math.min(1,dt*4);const ruhig=Math.abs(p-this.pr)<1.6&&Math.abs(p)>4;this.bt=ruhig?this.bt+dt:0;
   if(this.bt>frist)this.b+=(klem(p-Math.sign(p)*.4,-12,12)-this.b)*Math.min(1,dt*2.2*this.m());else if(this.b&&p*Math.sign(this.b)<Math.abs(this.b)-2.5)this.b*=Math.max(0,1-dt*2.4)}
  if(Math.abs(this.b)<.3&&this.bt<=0)this.b=0;
  // eigener Kippbereich und kleine Schieflage
  const a=Math.abs(q-this.c);if(a>this.k)this.k+=(Math.min(a,CFG.fine)-this.k)*Math.min(1,dt*3);else this.k+=(Math.max(7,Math.min(this.k,CFG.fine*.5))-this.k)*Math.min(1,dt*.045);if(Math.abs(q)<3.2)this.c+=(q-this.c)*Math.min(1,dt*.35);
  // nach dem Drehen nicht ganz zurückgekommen
  if(CFG.spin&&haveYaw){const e=yaw-yawZero,o=e-Math.round(e/180)*180,w=Math.abs(e-this.q)/Math.max(dt,.004);this.q=e;this.yt=Math.abs(o)>2.2&&Math.abs(o)<48&&w<16&&!s.air&&!s.grind&&!s.halt&&!s.bt?this.yt+dt:0;if(this.yt>1.8){const z=o*Math.min(1,dt*.55*this.m());yawZero+=z;if(typeof headZero==='number')this.q-=z}}}};
{const ein=()=>{const p0=pressDeg,s0=steerDeg,n0=nullen;AUS.roh=()=>QS()?-s0()*CFG.foot:p0();AUS.st=()=>QS()?p0()*CFG.foot:s0();pressDeg=function(){return EINF()?p0():AUS.druck(AUS.roh())};steerDeg=function(){return AUS.kippen(AUS.st())};nullen=function(){AUS.null();return n0.apply(this,arguments)}};
 if(typeof calibrate==='function')ein();else window.addEventListener('load',ein);
 const u0=upd;upd=function(dt){AUS.tick(dt);u0(dt)}}
// ===== Runde 67 (Nero 29.12.: «mit der Fahrdynamik weitermachen»): Kantendruck =====
// Im Bogen baut sich Druck auf: je länger er sauber auf der Kante steht, desto mehr biegt sich das Brett durch und desto enger zieht der Bogen zu. Löst er die Kante zügig in den nächsten Bogen, gibt das gebogene Brett die Kraft zurück: es entlastet, er wird leicht und nimmt Tempo mit. Wer über den Grip hinaus lenkt, rutscht, baut keinen Druck auf und bekommt nichts zurück
const KANTE={eng(s){return BRETT()&&s.kl>0&&!(s.rutsch>0)?.94+.2*s.kl:1},
 nach(s,w,dt){if(!BRETT()||s.air||s.grind||s.pipe||s.bt||s.halt||s.zuFuss||s.fuss){s.kl=0;s.klS=0;s.klT=0;return}
  const g=Math.abs(w)*s.v2/9.81,sg=g>.12?Math.sign(w):0,sauber=!(s.rutsch>0),ziel=sauber?klem((g-.12)/.62,0,1):.2,k=s.kl||0;
  if(sg&&s.klS&&sg!==s.klS){const p=s.klP||0;if(p>.4&&s.klZ<.55){const V=(typeof V0==='number'?V0:16)*(CFG.diff||1)*1.2,m=(SK?.55:.8)*(p-.25)*klem((V-s.v)/5,0,1);s.v+=m;s.sq=Math.max(s.sq||0,.12+.16*p);s.klN=(s.klN||0)+1;if(s.klN%4===0)punkte(10,'Kante auf Kante')}else s.klN=0;s.kl=0;s.klP=0;s.klS=sg;s.klZ=0;return}
  if(sg)s.klS=sg;s.kl=k+(ziel-k)*Math.min(1,dt*(ziel>k?2.1:4.5));if(s.kl>=(s.klP||0)){s.klP=s.kl;s.klZ=0}else{s.klZ=(s.klZ||0)+dt;if(s.klZ>.7){s.klP=s.kl;s.klN=0}}}};
// Am Boden dreht das Brett mit Schwung an und fängt sich weich, statt mit gleichbleibendem Tempo zu drehen (Runde 81)
function drehWeich(H,dz,Rs,dt){const m=Rs/dt*1.25,z=klem(dz*11,-m,m),q=4200*dt;H.om=(H.om||0)+klem(z-(H.om||0),-q,q);let d=H.om*dt;if(Math.abs(dz)<.4&&Math.abs(H.om)<40||Math.abs(d)>Math.abs(dz)&&d*dz>0&&Math.abs(H.om)<90){d=dz;H.om=0}return d}
// Schwung aus dem Bogen (Runde 77): wer aus einem belasteten Bogen abspringt und in dieselbe Richtung dreht, dreht schneller. Nur für gewollte Drehungen: ohne Eingabe dreht nichts
const SCHWUNG={ab(s){const p=BRETT()&&s.klS&&s.klZ<.7?klem(((s.klP||0)-.15)/.7,0,1)*(1-s.klZ/.9):0;s.dsA=p;s.dsS=p?s.klS:0;s.dsN=0},
 f(s,r){return s&&s.air&&s.dsA&&Math.sign(r)===s.dsS?1+.4*s.dsA:1}};
{const h0=hebAb;hebAb=function(from,v,keep){if(S&&!S.air)SCHWUNG.ab(S);h0(from,v,keep)};const l0=land;land=function(k){const s=S,a=s.dsA||0,w=(s.spinA||0)*CFG.dir;l0(k);if(a>.35&&!s.fall&&Math.abs(w)>150&&Math.sign(-w)===s.dsS)punkte(Math.round(20+30*a),'Aus dem Bogen');s.dsA=0}}
// ===== Rampen-Physik (Runde 73): Kreisbogen statt Schanze =====
// Recherche: Pumpen in der Halfpipe folgt dem Pendel mit veränderlicher Länge (Kogelbauer u. a., arXiv 2312.17671: tief in die Rundung hinein, aufrichten beim Hinauf, Reibung rund 0,02). True Skate: Druck halten = pumpen. Darum hier: Energie bleibt erhalten, die Schwerkraft wirkt entlang der Fläche, Pumpen gibt den Schwung
// Oben am Coping: schnell und gerade = Air und zurück, langsam = Stall und rückwärts hinunter, schräg = Grind am Coping, nach vorn drücken = aufs Deck, am Grat = Transfer auf die andere Seite
const RAMPE={G:8.6,MU:.02,
 an(){return OFFEN.an&&OFFEN.W.ramp&&SK},
 zone(x,d){const O=OFFEN.W.ramp;for(const b of O.B){const [a,u]=b.lok(x,d);if(Math.abs(a)<b.b/2&&Math.abs(u)<b.len/2-b.dk+.02)return b}return null},
 lip(x,d,hx,hd){let best=null,bq=9;for(const L of OFFEN.W.ramp.alle){const [a,q]=lipLok(L,x,d);if(a<-L.e0*.4||a>L.l+L.e1*.4||q<-.05||q>L.t)continue;const z=q+(L.spine&&(hx*L.nx+hd*L.nd)*q<0?0:0);if(z<bq){bq=z;best=L}}for(const p of OFFEN.W.ramp.P||[]){if(Math.abs(x-p.m[0])>p.r||Math.abs(d-p.m[1])>p.r)continue;const q=p.sd(x,d);if(q<-.05)continue;const L=p.lip(x,d,q);if(q<=L.t)best=L}return best},
 pump(s,dt){const p=CFG.hand?-(HAND.jy||0)*13+(CFG.hand===1?HAND.pr||0:0):pressDeg(),r=s.ra,sg=p>4?1:p<-4?-1:0;r.vT=p>9?(r.vT||0)+dt:0;r.pz=Math.max(0,(r.pz||0)-dt*(r.L&&r.L.becken||r.B?.3:.45));if(sg&&sg!==r.ps){r.ps=sg;r.pz=Math.min(1,r.pz+.42)}return r.pz},
 tick(s,dt,v0,x0,d0){const O=OFFEN;if(!this.an()||s.zuFuss||s.lift||s.count>0||mode!=='play'||s.fall){s.ra=null;return}
  const P=O.v2r(s.x,s.d),hx=Math.sin(O.th),hd=Math.cos(O.th),b=this.zone(P[0],P[1]);
  let B=O.W.ramp.in&&O.W.ramp.in(P[0],P[1]);
  // der alte Schritt hat ihn schon über den Rand geschoben: von vorher aus rechnen, dann entscheidet die Kante
  if(!B&&O.W.ramp.in&&s.ra&&!s.air&&!s.grind&&this.w0&&(B=O.W.ramp.in(this.w0[0],this.w0[1])))P[0]=this.w0[0],P[1]=this.w0[1];
  // Über den Rand ins Becken: Drop-in statt Sturz auf den Boden
  if(B&&!this.a0&&!s.grind&&this.w0&&!O.W.ramp.in(this.w0[0],this.w0[1])&&B.sd(P[0],P[1])<.9){const n=B.norm(P[0],P[1]),q=B.sd(P[0],P[1]),z=O.r2v(P[0]+n[0]*(.05-q),P[1]+n[1]*(.05-q));s.air=false;s.vy=0;s.airT=0;s.x=z[0];s.d=z[1];let e=Math.atan2(n[0],n[1])-O.th;e-=Math.round(e/6.2832)*6.2832;O.rot(e*.7,s);s.vx=0;s.ra={v:Math.max(1,v0*.8),pz:0};s.v=s.ra.v;s.y=surf(s.x,s.d);s.gv=0;const Q=O.v2r(s.x,s.d);O.px=Q[0];O.pd=Q[1];O.lp=[Q[0],Q[1]];O.ly=s.y;if(!(s.diT>s.t)){s.diT=s.t+4;punkte(20,'Drop-in');toast('Drop-in +20')}return}
  if(s.air&&s.ra&&s.ra.pin){const z=O.r2v(s.ra.pin[0],s.ra.pin[1]);s.x=z[0];s.d=z[1];s.vx=0;O.px=s.ra.pin[0];O.pd=s.ra.pin[1];O.lp=s.ra.pin.slice();s.vy=Math.min(s.vy,s.ra.vm)}
  if(s.air||s.grind){if(s.ra&&s.air&&s.ra.dreh){const w=Math.min(s.ra.dreh,dt*Math.PI/Math.max(.35,s.ra.T||.5));s.ra.dreh-=w;O.rot(w*s.ra.ds,s)}return}
  const L=this.lip(P[0],P[1],hx,hd);if(!L&&!b&&!B){s.ra=null;for(const Z of O.W.ramp.alle){const [a,q]=lipLok(Z,P[0],P[1]),c=hx*Z.nx+hd*Z.nd;if(q>0&&q<Z.t+2.2&&a>-1&&a<Z.l+1&&Math.abs(c)>.3&&!s.halt&&!(s.brk<.6)){s.v=Math.max(s.v,v0-.25*dt);break}}return}
  const r=s.ra||(s.ra={v:v0,ein:1,pz:0}),c=L?hx*L.nx+hd*L.nd:0;r.b=b;r.B=B;r.L=L;
  if(r.gr){this.grind(s,dt,r);return}
  if(r.luft){r.luft=0;r.v=Math.max(r.v,Math.min(7,Math.sqrt(2*this.G*Math.max(0,(r.top||0)-s.y+.02))*.93));if(r.pin){r.v=Math.sqrt(r.vy0*r.vy0*.94+2*this.G*Math.max(0,(r.top||0)-s.y)*.9);r.pin=null}if(r.dreh){O.rot(r.dreh*r.ds,s);r.dreh=0}if(r.tr){toast(r.tr);r.tr=''}}
  const [a,q]=L?lipLok(L,P[0],P[1]):[0,9],w=L?klem(L.t-q,0,L.t):0,m=B&&!L?klem((B.y(P[0]+hx*.04,P[1]+hd*.04,1)-B.y(P[0]-hx*.04,P[1]-hd*.04,1))/.08,-7,7):L?(L.bank?-L.h/L.t:-w/Math.sqrt(L.R*L.R-w*w))*c:0,phi=Math.atan(m),cp=Math.cos(phi),pz=this.pump(s,dt);
  if(r.st>0){r.st-=dt;s.x=x0;s.d=d0;s.v=s.v2=r.v=.05;if(r.st<=0){this.um(s,r)}return}
  // Schwung: Hang, Rollreibung (mit Anpressdruck im Bogen), Pushen vom Knopf
  r.v+=(-this.G*Math.sin(phi)-(r.v>.05?this.MU*(this.G*cp+(L&&!L.bank?r.v*r.v/L.R:0)):0))*dt;if(s.puP!==undefined&&!L)r.v=Math.max(r.v,s.v);
  // Eintritt in die Rundung hinauf: Pumpen. Ohne eigenes Pumpen hilft das Spiel in der Holzrampe bis knapp ans Coping (Anfängerhilfe), mit Pumpen geht es darüber hinaus
  if(L&&c<-.3&&!r.auf){r.auf=1;const h=L.h,E=r.v*r.v/2/this.G,z=h*(1.02+.62*pz)+(b?.05:0);if(b||B||pz>.2){if(E<z){r.v+=(Math.sqrt(2*this.G*z)-r.v)*(b||B?.55+.3*pz:.35*pz);s.sq=Math.max(s.sq||0,.22)}}}
  if(!L||c>0)r.auf=0;
  // unten im Becken fast stehen geblieben: er stösst sich einmal ab, statt liegen zu bleiben
  if(B&&!L&&r.v<2.4&&!this.a0)r.v+=1.9*dt;
  // im Becken zieht ihn die Schwerkraft auf der Wand schräg wieder hinunter: so entstehen die Bögen (Carves) durch die Rundung
  if(B&&L&&r.v>.3){const mn=-w/Math.sqrt(L.R*L.R-w*w)*(hd*L.nx-hx*L.nd);O.rot(klem(-this.G*mn/(1+m*m+mn*mn)/Math.max(r.v,1.6),-4.5,4.5)*dt*.8,s)}
  // rückwärts: steht er im Hang, rollt er wieder hinunter
  if(r.v<=0&&L&&c<0){r.v=0;const tl=tiltSm+keyTilt;if(Math.abs(tl)>.45){r.v=.4;O.rot(Math.PI*(1-.12*Math.sign(tl)),s);sfx('kick')}else this.um(s,r)}
  if(r.v<0)r.v=0;
  // Ort: entlang der Fläche statt waagrecht
  const f=r.v*cp*dt,ist=s.d-d0;s.d=d0+f;if(Math.abs(ist)>1e-4)s.x=x0+(s.x-x0)*klem(f/ist,0,1);s.v=r.v;s.v2=r.v;s.brk=1;s.halt=0;
  let Q=O.v2r(s.x,s.d);
  if(b){const [aa,u]=b.lok(Q[0],Q[1]),g=b.b/2-.32;if(Math.abs(aa)>g){const z=b.W(Math.sign(aa)*g,u),k=O.r2v(z[0],z[1]);s.x=k[0];s.d=k[1];Q=z;const e=O.th-b.ro;const zu=Math.round(e/Math.PI)*Math.PI-e;O.rot(zu*Math.min(1,dt*7),s);s.vx*=.5}
   // richtet sich langsam gerade zur Rampe aus, solange er nicht lenkt
   if(Math.abs(tiltSm+keyTilt)<.2){const e=O.th-b.ro,zu=Math.round(e/Math.PI)*Math.PI-e;O.rot(zu*Math.min(1,dt*1.6),s);s.vx*=1-Math.min(1,dt*3)}}
  if(L&&c<0){const q2=lipLok(L,Q[0],Q[1])[1];if(q2<(L.becken?.015:.05))this.kante(s,r,L,-c,b)}
  s.y=surf(s.x,s.d,s.y);s.gv=0;O.px=Q[0];O.pd=Q[1];O.lp=[Q[0],Q[1]];O.ly=s.y},
 um(s,r){OFFEN.rot(Math.PI,s);yawZero+=180;if(CFG.hand)yaw+=180;s.vx=0;r.v=.12;r.auf=0;s.sw_=!s.sw_},
 kante(s,r,L,c,b){const O=OFFEN,v=r.v,vy=Math.min(v*Math.sin(L.phi)*c,L.becken?Math.sqrt(1.9*this.G*L.h):6.2),tl=tiltSm+keyTilt,p=CFG.hand?-(HAND.jy||0)*13+(CFG.hand===1?HAND.pr||0:0):pressDeg(),top=s.y;r.top=surf(s.x,s.d,s.y);
  // genau auf die Lippe setzen
  const P=O.v2r(s.x,s.d),[a,q]=lipLok(L,P[0],P[1]),ra=L.becken?.015:.05,z=O.r2v(P[0]+L.nx*(ra-q),P[1]+L.nd*(ra-q));s.x=z[0];s.d=z[1];
  if(c<.62&&v>1.5&&!L.bank){const hx=Math.sin(O.th),hd=Math.cos(O.th);r.gr={sg:Math.sign(hx*L.ux+hd*L.ud)||1,v:v*Math.sqrt(1-c*c)+.4,m:0,L};sfx('kick');return}
  if(L.dk===0){if(v<1.1){r.st=.22;sfx('kick');return}const w=O.r2v(P[0]-L.nx*(.12+q),P[1]-L.nd*(.12+q));s.x=w[0];s.d=w[1];s.y=surf(s.x,s.d)+.05;s.v=Math.max(1.3,v*Math.cos(L.phi)*c);hebAb('jump',Math.max(1.6,vy*.95));s.sprung='Spine';r.luft=1;r.tr='Transfer';r.v=0;punkte(40,'Spine Transfer');return}
  if(p>9&&(!L.becken||(r.vT||0)>.6)||L.bank&&v>1.2){const w=O.r2v(P[0]-L.nx*(.32+q),P[1]-L.nd*(.32+q));s.x=w[0];s.d=w[1];s.y=surf(s.x,s.d);if(L.bank&&v>2.4){hebAb('jump',vy);s.v=v*Math.cos(L.phi)}else s.v=Math.max(1.2,v*.7);s.ra=null;sfx('land');return}
  if(vy>1.5){// Air: hinauf, umdrehen, wieder hinein
   const T=2*vy/this.G+.15;s.y=r.top;hebAb('jump',vy);s.sprung='Air';s.v=.55;s.vx=0;r.v=0;r.luft=1;r.dreh=Math.PI;r.ds=tl<0?-1:1;r.T=T;if(L.becken){r.pin=[P[0]+L.nx*(.16-q),P[1]+L.nd*(.16-q)];r.vy0=vy;r.vm=Math.sqrt(2.1*this.G*L.h)}punkte(20+Math.round(vy*18),(r.ds*CFG.foot>0?'Backside':'Frontside')+' Air');return}
  r.st=.24+.16*Math.min(1,v);r.v=.05;sfx('kick');if(v>.7&&!(r.sT>s.t)){r.sT=s.t+3;punkte(15,L.holz||L.rohr?'Rock Fakie':'Tail Stall')}},
 // Grind am Coping: gleitet die Kante entlang, Reibung bremst, am Ende oder beim Einlenken wieder hinein
 grind(s,dt,r){const O=OFFEN,g=r.gr;if(g.L.becken){const p=O.v2r(s.x,s.d);g.L=g.L.becken.lip(p[0],p[1],g.L.becken.sd(p[0],p[1]))}const L=g.L;g.v-=1.5*dt;g.m+=g.v*dt;const P=O.v2r(s.x,s.d),[a]=lipLok(L,P[0],P[1]),n=a+g.sg*g.v*dt,ende=n<.25||n>L.l-.25||g.v<.7||g.m>.7&&Math.abs(tiltSm+keyTilt)>.7,k=klem(n,.2,L.l-.2),w=[L.ax+L.ux*k+L.nx*.04,L.ad+L.ud*k+L.nd*.04],z=O.r2v(w[0],w[1]);s.x=z[0];s.d=z[1];s.vx=0;s.v=s.v2=g.v;s.y=surf(s.x,s.d,s.y)+.03;O.px=w[0];O.pd=w[1];O.lp=w;O.ly=s.y;s.gv=0;
  const zi=Math.atan2(L.ux*g.sg,L.ud*g.sg);let e=zi-O.th;e-=Math.round(e/6.2832)*6.2832;O.rot(e*Math.min(1,dt*12),s);
  if(ende){const m=g.m;r.gr=null;let f=Math.atan2(L.nx+L.ux*g.sg*.45,L.nd+L.ud*g.sg*.45)-O.th;f-=Math.round(f/6.2832)*6.2832;O.rot(f,s);const y=O.r2v(w[0]+L.nx*.14,w[1]+L.nd*.14);s.x=y[0];s.d=y[1];r.v=Math.max(.6,g.v*.6);if(m>.5)punkte(20+Math.round(m*25),'50-50 am Coping');sfx('land')}},
 kam(){const s=S;return this.an()&&s&&s.ra&&s.ra.b||null}};
{const u0=upd;upd=function(dt){const s=S,v0=s?(s.ra?s.ra.v:s.v):0,x0=s?s.x:0,d0=s?s.d:0,t0=OFFEN.th;u0(dt);if(S&&S===s&&RAMPE.an()){if(OFFEN.th!==t0&&s.ra&&!s.air){/* der Rahmen hat gedreht: alten Ort umrechnen */}RAMPE.tick(s,dt,v0,s.ra||!s.air?RAMPE.x0(s,x0,d0,t0)[0]:x0,s.ra||!s.air?RAMPE.x0(s,x0,d0,t0)[1]:d0)}}}
RAMPE.x0=(s,x,d,t)=>RAMPE.w0?OFFEN.r2v(RAMPE.w0[0],RAMPE.w0[1]):[x,d];
{const u1=upd;upd=function(dt){if(S&&RAMPE.an()){RAMPE.w0=OFFEN.v2r(S.x,S.d);RAMPE.a0=S.air}u1(dt)}}
// ===== Wakeboard, echter (Runde 74, Nero 29.12., 15:41: «geht ein bisschen zu einfach») =====
// Recherche: Die Höhe kommt aus dem Seil. Wer die Kante bis zur Rampe immer stärker belastet, baut Zug auf; wer flach anfährt oder erst am Schluss reisst, hat fast keinen (seabreeze.com.au, wakeboardingmag.com, scienceinsights.org)
// s.zg = Zug am Seil, 0 bis 1. Er bestimmt Absprunghöhe und ob ein Flip überhaupt drinliegt. Dazu: Kante einhaken beim langen Querfahren und beim schrägen Landen. Einstellung «Wakeboard» stellt auf «wie bisher»
const ZUG={an(){return CFG.wecht!==0&&typeof SPORTVON!=='undefined'&&SPORTVON[WE]==='Wakeboard'&&WA()&&!!S&&!S.aus},
 flips(){const z=S&&S.zgA||0;return z>.8?2:z>.42?1:0},
 tick(s,dt){if(!this.an()||mode!=='play'||s.count>0){s.zg=0;return}const e=Math.abs(s.edge||0),de=(e-(s.zgE||0))/Math.max(dt,.004);s.zgE=e;s.zgR=(s.zgR||0)+(de-(s.zgR||0))*Math.min(1,dt*9);if(s.zg===undefined)s.zg=0;
  if(s.air||s.grind)return;
  if(e>.22){if(s.zgR>5)s.zg*=Math.max(0,1-1.6*dt);else if(e*1.08>s.zg)s.zg=Math.min(1,s.zg+(.35+.85*e)*dt);else s.zg+=(e*1.08-s.zg)*Math.min(1,dt*.8);s.zgF=0;s.v=Math.max(0,s.v-.5*e*dt)}
  else{s.zgF=(s.zgF||0)+dt;if(s.zgF>.4)s.zg=Math.max(0,s.zg-dt*1.5)}
  const q=Math.abs(offDeg()),quer=q>62&&!s.bt&&Math.abs(s.pr||0)<.35&&s.v>9;s.zgQ=quer?(s.zgQ||0)+dt:Math.max(0,(s.zgQ||0)-dt*2);if(s.zgQ>.5&&!(s.zgW>s.t)){s.zgW=s.t+3;toast('Kante! Brett gerade stellen')}if(s.zgQ>1.3){s.zgQ=0;crash('Kante eingehakt')}}};
{const h0=hebAb;hebAb=function(from,v,keep){const s=S;if(!ZUG.an()||from==='roll'||from==='rail')return h0(from,v,keep);const z=s.zg||0;s.zgA=z;h0(from,v*(from==='jump'?.6+.62*z:.7+.5*z),keep);if(z>.8)toast('Voller Zug')};
 const l0=land;land=function(k){const s=S;if(ZUG.an()&&!s.pipe){const o=CFG.spin&&haveYaw?Math.abs(offDeg()):0;if(o>50&&Math.abs(s.spinA)>40){s.zg=s.zgA=0;s.air=false;s.vy=0;return crash('Kante eingehakt')}if(o>26)s.v*=.82;s.zg=0}return l0(k)};
 const u0=upd;upd=function(dt){u0(dt);if(S)ZUG.tick(S,dt)};
 const bal=()=>{const d0=hud;hud=function(){d0();const s=S;if(!s||mode!=='play'||!ZUG.an()||s.count>0)return;const k=klem(Math.min(H/390,W/430),.8,2),b=110*k,x=W/2-b/2,y=H-20*k,z=s.air?s.zgA||0:s.zg||0;g.save();g.fillStyle='rgba(10,20,36,.5)';g.fillRect(x-3*k,y-3*k,b+6*k,13*k);g.fillStyle=z>.8?'#ffd23e':z>.42?'#8fe388':'#9fc6e8';g.fillRect(x,y,b*z,7*k);g.fillStyle='rgba(255,255,255,.7)';g.fillRect(x+b*.42,y-2*k,1.5*k,11*k);g.fillRect(x+b*.8,y-2*k,1.5*k,11*k);g.font='700 '+11*k+'px system-ui,sans-serif';g.textAlign='center';g.fillStyle='#fff';g.fillText('Zug am Seil',W/2,y-11*k);g.restore()}};
 if(typeof hud==='function')bal();else window.addEventListener('load',bal)}
// ===== Runde 81 (Nero 30.12., 00:46 bis 00:49): echter Sturz mit Rutschen im Schnee, an Gebäuden abprallen und hinfallen. Er stürzt nicht bei jedem Fehler, erst wenn zu viel zusammenkommt =====
const STURZ={
 // Kurze Zeitlupe beim Einschlag (Nero 30.12., 00:57: «witzig … aber nicht zu lange»): gut eine halbe Sekunde
 lupe:(f,dt)=>{const r=f.rt=(f.rt||0)+dt;return r<.08?1:r<.6?.34:Math.min(1,.34+(r-.6)*2.4)},
 an(){return OFFEN.an&&!OFFEN.W.flieg&&!OFFEN.W.surf&&!OFFEN.W.mx&&!WA()&&!(S&&S.zuFuss)},
 WAND:/Haus|Station|Mast|Pisten|Lieferwagen|Auto|Skist|Hütte|Tanne|Baum|Felsen|Bühne|Zelt|Scheune|Container/,
 // Fehler bei der Landung zählen: schräg, hart, Flip nicht fertig. Unter 1 rettet er sich mit einem Wackler, der zweite Wackler kurz danach reicht zum Sturz
 rettet(s,m){let f;const off=Math.abs(offDeg());if(m==='Quer gelandet')f=.35+.5*klem((off-34)/45,0,1);else if(m==='Brett nicht gefangen')f=.6;else if(m==='Flip nicht fertig gedreht')f=.72;else return false;
  f+=.45*klem(((s.sq||0)-.5)/.6,0,1)+.2*klem((s.v2-14)/10,0,1)+(s.wobT>s.t?.5:0);if(f>=1)return false;s.wobT=s.t+4;s.wob=1;s.v*=.72;s.vx*=.4;s.combo=null;if(CFG.hand){HAND.zt=Math.round(HAND.zt/180)*180}toast('Knapp gerettet');sfx('land');return true},
 los(s,v0,vx0){const f=s.fall,m=f.msg,w=this.WAND.test(m);f.kind=w?'prall':'rutsch';f.v=w?-Math.min(5,.3*v0+.6):v0*.92;f.vx=w?(Math.random()-.5)*2:vx0*.6;f.h=.02;f.vh=w?1.8+.06*v0:1.4+.05*v0;f.ry=0;f.wy=(f.dir)*(w?1.6:1+.16*v0);f.roll=0;f.n=!w&&v0>9?1:0;f.D=w?1.7:klem(1.35+v0*.07,1.5,2.7);f.wild=1;f.sp=1},
 upd(dt){const s=S,f=s.fall;f.t+=dt;s.t+=dt;const e=1.2,hx=(bergY(s.x+e,s.d,1)-bergY(s.x-e,s.d,1))/(2*e),hd=(bergY(s.x,s.d+e,1)-bergY(s.x,s.d-e,1))/(2*e);
  if(f.h>0){f.vh-=9.81*dt;f.h+=f.vh*dt;if(f.h<=0){f.h=0;if(f.vh<-2.2){f.vh*=-.28;f.h=.01;f.v*=.86;f.boden=1}else f.vh=0}}
  // auf dem Rücken im Schnee gleitet er weiter: Hangkraft gegen Reibung. Beton und Asphalt bremsen stärker
  else{const mu=(SK?.62:.34+.3*(1-klem(praep(s.x,s.d),0,1)))*9.81,v=Math.hypot(f.v,f.vx)||1,b=Math.min(1,mu*dt/v);f.v-=f.v*b+9.81*hd*.9*dt;f.vx-=f.vx*b+9.81*hx*.9*dt}
  const v=Math.hypot(f.v,f.vx),x0=s.x,d0=s.d;s.x+=f.vx*dt;s.d+=f.v*dt;const P=OFFEN.v2r(s.x,s.d);if(OFFEN.W.innen&&!OFFEN.W.innen(P[0],P[1])||surf(s.x,s.d)-s.y>1.4&&!f.h){s.x=x0;s.d=d0;f.v*=-.2;f.vx*=-.2}else{OFFEN.px=P[0];OFFEN.pd=P[1]}
  s.y=surf(s.x,s.d)+f.h;s.v2=Math.max(0,f.v);f.ry+=f.wy*dt;f.wy*=Math.max(0,1-dt*(f.h?.6:1.9));
  const T1=f.n?.95:.42,q=klem(f.t/T1,0,1),k=q*q*(3-2*q),auf=klem((f.t-(f.D-.5))/.5,0,1),a=auf*auf*(3-2*auf);f.roll=f.dir*(Math.PI/2)*(k*(1+4*f.n))*(1-a);if(f.n&&a>0)f.roll=f.dir*(Math.PI/2)*(1-a);f.lieg=k*(1-a);f.wild=Math.max(0,1-f.t/(T1+.35));f.sp=f.h>.15||a>.2?0:klem(v/7,0,1.5);s.lean*=Math.max(0,1-dt*6);
  if(mode!=='fall')return;if(f.t>f.D){if(s.E.session)return start(s.ev,s.at);const v1=klem(f.v,2.2,7);if(CFG.hand&&S){HAND.z=HAND.zt=0;HAND.zr=0;yaw=yawZero}const pr=f.kind==='prall';crashEnd();if(pr){OFFEN.rot(Math.PI,s);s.vx=0}s.v=pr?1.6:v1;s.sa=0;s.dw=0;s.df=0;s.kl=0;s.safe=1.6}}};
{const c0=crash;crash=function(m){const s=S;if(!s||!STURZ.an()||s.safe>0)return c0.apply(this,arguments);if(STURZ.rettet(s,m))return;const v=s.v2||s.v,vx=s.vx||0;c0.apply(this,arguments);if(s.fall&&mode==='fall')STURZ.los(s,v,vx)};
 const f0=fallUpd;fallUpd=function(dt){const f=S&&S.fall;return f&&(f.kind==='rutsch'||f.kind==='prall')?STURZ.upd(dt*STURZ.lupe(f,dt)):f0(dt)};
 const u0=upd;upd=function(dt){u0(dt);if(S&&S.wob>0)S.wob=Math.max(0,S.wob-dt*1.15);
  // Seitenkraft im Bogen in g, für die Neigung des Körpers: er liegt so weit im Bogen, wie die Kraft es braucht
  if(S&&BRETT()&&dt>0){const w=S._th===undefined?0:OFFEN.th-S._th;S._th=OFFEN.th;const g=S.air||S.grind||Math.abs(w)>.2||OFFEN.wend>0?0:w/dt*(S.v2||0)/9.81;S.gq=(S.gq||0)+(klem(g,-1.5,1.5)-(S.gq||0))*Math.min(1,dt*9)}else if(S)S.gq=0}}

// ===== Runde 90 (Nero 30.12., Nacht): Wetter, das auch die Fahrt verändert, und ein Tag, der schneller vergeht =====
// w: n = Schnee oder Regen, f = Nebel, w = Wind, e = Eis, alle 0 bis 1 und weich gewechselt. Grundwert überall 0, dann fährt es sich genau wie vorher
var WETTER={w:{n:0,f:0,w:0,e:0},wind:{x:0,d:0},t:0,nass:0,ri:.7,zp:null,zt:0,
 ZIEL:{0:[0,0,0,0],1:[1,.12,.1,0],2:[0,1,0,0],3:[.95,.25,1,0],4:[0,0,.12,1]},
 hier(){return OFFEN.an&&!OFFEN.W.halle&&WE!=='osurf4'&&WE!=='grotte'},
 regen(){return !!(SK||WA()||OFFEN.W&&(OFFEN.W.erde||OFFEN.W.mx||OFFEN.W.flieg&&SK||OFFEN.W.surf))},
 art(){const a=CFG.wett||0;if(a!==5)return a;return[0,1,2,0,3,4][Math.floor(this.t/150)%6]},
 // Uhrzeit im Spiel, 0 bis 24. Ein ganzer Tag dauert zehn Minuten, die Nacht geht doppelt so schnell vorbei
 uhr(){if(CFG.zeit===5){const d=new Date();return d.getHours()+d.getMinutes()/60}if(this.h===undefined)this.h=9.5;return this.h},
 tick(dt){if(CFG.zeit===4&&mode==='play'){const h=this.uhr();this.h=(h+dt*(h>19.5||h<6.5?.08:.034))%24}
  const an=this.hier(),z=an?this.ZIEL[this.art()]:this.ZIEL[0],k=this.neu?1:1-Math.exp(-dt/3.2);this.neu=0;this.t+=dt;['n','f','w','e'].forEach((q,i)=>{this.w[q]+=(z[i]-this.w[q])*k;if(Math.abs(this.w[q]-z[i])<.002)this.w[q]=z[i]});
  const W=this.w.w,b=Math.max(0,Math.sin(this.t*.7)+.6*Math.sin(this.t*1.9+1)+.35*Math.sin(this.t*4.3))/1.95;this.boe=W*b;const v=W*(5+10*b)+(this.w.n>.05?.5:0),r=this.ri+.35*Math.sin(this.t*.05);this.wind.x=Math.sin(r)*v;this.wind.d=-Math.cos(r)*v;
  const nz=an&&this.regen()?Math.max(this.w.n,this.w.w*this.w.n):0;this.nass+=(nz-this.nass)*Math.min(1,dt/(nz>this.nass?5:14))},
 // Neuschnee deckt die Piste zu: sie fährt sich wie halb weicher Schnee. Auf Eis und nassem Boden hält die Kante weniger
 neuschnee(){return this.hier()&&!this.regen()?.55*this.w.n:0},
 halt(){return this.hier()?(1-.42*this.w.e)*(1-(SK?.3:0)*this.nass):1},
 fahrt(s,dt){if(!this.hier()||s.grind||s.lift||s.zuFuss||s.halt||WA())return;const w=this.w;if(s.air){if(w.w>.05){const O=OFFEN,q=this.wind.x*Math.cos(O.th)-this.wind.d*Math.sin(O.th);s.vx+=klem(q*.13,-1.7,1.7)*dt}return}
  if(s.v>2.2){s.v=Math.max(2,s.v-this.neuschnee()*.055*s.v*dt);if(w.w>.05){const O=OFFEN,g=this.wind.x*Math.sin(O.th)+this.wind.d*Math.cos(O.th);s.v=Math.max(2,s.v+klem(g*.07,-1,1)*dt)}if(w.e>.05&&!SK&&s.v<24)s.v+=.22*w.e*dt}}};
{const u0=upd;upd=function(dt){WETTER.tick(dt);u0(dt);const s=S;if(s&&mode==='play'&&!s.fall&&BRETT())WETTER.fahrt(s,dt)};const st0=start;start=function(){WETTER.neu=1;return st0.apply(this,arguments)}}
if(typeof document!=='undefined'&&document.getElementById&&typeof addEventListener==='function')addEventListener('load',()=>{try{const r=document.getElementById('recal');if(r&&r.parentNode&&!document.getElementById('wettb')){const K=(id,k)=>{const b=document.createElement('button');b.className='sec';b.id=id;const l=()=>{b.textContent=OPT[k].l+': '+OPT[k].v[IDX[k]][0]};b.onclick=()=>{IDX[k]=(IDX[k]+1)%OPT[k].v.length;CFG[k]=OPT[k].v[IDX[k]][1];try{localStorage.setItem('kf91_'+k,String(IDX[k]))}catch(e){}l()};l();r.parentNode.insertBefore(b,r);return l},a=K('wettb','wett'),b=K('zeitb','zeit');new MutationObserver(()=>{a();b();document.getElementById('wettb').style.display=WETTER.hier()?'':'none'}).observe(document.getElementById('pausem'),{attributes:true})}}catch(e){}});
// Ton: Wind und Regen liegen unter der Fahrt; der Schnee klingt je nach Belag anders
if(typeof document!=='undefined'&&typeof addEventListener==='function')addEventListener('load',()=>{const so0=soundTick;soundTick=function(){so0();const s=S;if(!SN||!OFFEN.an)return;const t=AC.currentTime;if(!SN.wind){const mk=(ty,f,q)=>{const r=AC.createBufferSource();r.buffer=SN.noise;r.loop=true;const b=AC.createBiquadFilter();b.type=ty;b.frequency.value=f;b.Q.value=q;const g=AC.createGain();g.gain.value=0;r.connect(b);b.connect(g);g.connect(SN.out);r.start(0,Math.random());return{b,g}};SN.wind=mk('bandpass',420,.9);SN.reg=mk('highpass',3200,.3)}
  const an=CFG.snd&&mode==='play'&&s,W=WETTER.w,h=WETTER.hier();SN.wind.g.gain.setTargetAtTime(an&&h?.02*W.n+.34*W.w*(.35+.65*Math.min(1,(WETTER.boe||0)*1.6)):0,t,.35);SN.wind.b.frequency.setTargetAtTime(300+520*(WETTER.boe||0),t,.3);SN.reg.g.gain.setTargetAtTime(an&&h&&WETTER.regen()?.075*W.n:0,t,.4);
  if(an&&!SK&&!WA()&&!OFFEN.W.flieg&&!OFFEN.W.mx&&!s.air&&!s.grind){const pr=klem(praep(s.x,s.d)-WETTER.neuschnee(),0,1),e=h?W.e:0,k=Math.min(1,(s.v2||0)/14),df=s.df||0;
   // Tiefschnee dumpf und leise, Piste ein Rauschen, Eis hell und kratzend; auf der Kante und im Rutschen lauter
   SN.cf.frequency.setTargetAtTime((520+880*pr+1500*e)*(1+.18*df)+260*k,t,.08);SN.cf.Q.setTargetAtTime(.7+.9*pr+2*e,t,.1);SN.carve.gain.setTargetAtTime(k*(.035+.075*pr+.07*e+(.09+.1*e)*Math.min(1,Math.abs(s.lean||0))+(.1+.14*e)*df),t,.07)}else SN.cf.Q.setTargetAtTime(1.6,t,.1)}});

// ===== Runde 91 (Nero 30.12.): kleine Aufgaben oder frei fahren, im Menü wählbar =====
// Aufgaben lesen nur mit: jede Landung und jeder Grind (s.log), jede Punktezeile (s.pl), Bögen, Tempo und Ort. Sie ändern nichts an der Fahrt
var AUFG={akt:null,nr:0,z:0,li:0,pi:0,
 POOL:{
  schnee:[['Lande drei Grabs',3,a=>a.log&&a.log.gr?1:0],['Bleib 1,2 Sekunden in der Luft',1,a=>a.log&&a.log.T>=1.2?1:0],['Lande einen 360 oder mehr',1,a=>a.log&&a.log.deg>=330?1:0],['Rutsche zwei Rails oder Boxen',2,a=>a.log&&a.log.m>2?1:0],
   ['Zieh acht saubere Bögen ohne Sturz',8,a=>a.bogen,1],['Mach einen Butter',1,a=>a.pl&&/Butter|Press|Slide/.test(a.pl[0])?1:0],['Fahr 60 km/h',1,a=>a.s.v2*3.6>=60?1:0],['Lande zwei verschiedene Drehungen',2,a=>a.log&&a.log.deg>=170&&a.neu('d'+Math.round(a.log.deg/180))?1:0],
   ['Hol 300 Punkte in einer Minute',300,a=>a.dp,0,60],['Lande dreimal hintereinander sauber',3,a=>a.log&&a.log.T>.5?1:0,1],'ort','ort'],
  skate:[['Lande drei Boardflips',3,a=>a.pl&&/flip|Shuvit|Varial|Tre/i.test(a.pl[0])?1:0],['Lande zwei verschiedene Boardflips',2,a=>a.pl&&/flip|Shuvit|Varial|Tre/i.test(a.pl[0])&&a.neu(a.pl[0])?1:0],['Grinde zwei Kanten oder Rails',2,a=>a.log&&a.log.m>1.5?1:0],['Hol 300 Punkte in einer Minute',300,a=>a.dp,0,60],
   ['Dreh einen 180 oder mehr',1,a=>a.log&&a.log.deg>=170?1:0],['Fahr eine Minute ohne Sturz',60,a=>a.s.v2>1.5?a.dt:0,1],['Drei Tricks ohne Sturz',3,a=>a.pl&&a.pl[1]>=20?1:0,1]],
  sonst:[['Hol 200 Punkte in einer Minute',200,a=>a.dp,0,60],['Drei Tricks ohne Sturz',3,a=>a.pl&&a.pl[1]>=20?1:0,1],['Hol 500 Punkte ohne Sturz',500,a=>a.dp,1]]},
 an(){return OFFEN.an&&CFG.aufg===1&&!!S&&(mode==='play'||mode==='fall')&&!(S.E&&S.E.zeitO)},
 pool(){const W=OFFEN.W;return this.POOL[W.mx||W.flieg||W.surf||WA()?'sonst':SK?'skate':'schnee']},
 ortZiel(){const W=OFFEN.W,O=OFFEN;if(!W.orte||W.orte.length<3)return null;const h=W.Y?(x,d)=>W.Y(x,d,1):()=>0,y0=h(O.px,O.pd),L=W.orte.map(o=>({n:o[0],x:o[1],d:o[2],w:Math.hypot(o[1]-O.px,o[2]-O.pd),dy:h(o[1],o[2])-y0})).filter(o=>o.w>220&&o.dy<-25).sort((a,b)=>a.w-b.w);return L.length?L[Math.floor(Math.random()*Math.min(3,L.length))]:null},
 neu(){const P=this.pool();let q,i,k=0;do{i=Math.floor(Math.random()*P.length);q=P[i];if(q==='ort'){const o=this.ortZiel();q=o?['Fahr nach '+o.n,1,a=>Math.hypot(o.x-OFFEN.px,o.d-OFFEN.pd)<65?1:0,0,0,o]:null}}while((!q||this.letzt===q[0])&&k++<20);if(!q)q=P[0];this.letzt=q[0];this.akt={t:q[0],n:q[1],f:q[2],ohne:q[3],zeit:q[4]||0,ort:q[5]||null,ist:0,rest:q[4]||0,set:new Set()};this.nr++;const s=S;this.li=s.log.length;this.pi=(s.pl||[]).length;this.sc=s.score;this.st=s.falls;this.seite=0},
 tick(dt){const s=S;if(CFG.aufg!==1||!this.an()){if(this.akt&&(!OFFEN.an||CFG.aufg!==1))this.akt=null;return}if(this.ss!==s){this.ss=s;this.akt=null;this.z=2.5}
  if(!this.akt){if(s.lift||s.count>0)return;this.z-=dt;if(this.z<=0)this.neu();return}if(mode!=='play')return;const A=this.akt;if(A.fertig){this.z-=dt;if(this.z<=0)this.akt=null;return}
  if(s.falls!==this.st){this.st=s.falls;if(A.ohne)A.ist=0}
  const a={s,dt,dp:Math.max(0,s.score-this.sc),neu:k=>!A.set.has(k)&&!!A.set.add(k),bogen:0};this.sc=s.score;
  // Bogen: von einer Kante auf die andere, mindestens eine halbe Sekunde richtig auf der Kante
  if(!s.air&&!s.grind&&s.v>4){const g=(s.lean||0)>.35?1:(s.lean||0)<-.35?-1:0;if(g){if(g!==this.seite){this.seite=g;this.bt=0;this.bz=0}this.bt+=dt;if(this.bt>.45&&!this.bz){this.bz=1;a.bogen=1}}}
  let p=A.f(a);a.dp=0;a.bogen=0;a.dt=0;while(this.li<s.log.length){a.log=s.log[this.li++];p+=A.f(a)}a.log=null;const L=s.pl||[];while(this.pi<L.length){a.pl=L[this.pi++];p+=A.f(a)}A.ist=Math.min(A.n,A.ist+p);
  if(A.zeit){A.rest-=dt;if(A.rest<=0&&A.ist<A.n){A.rest=A.zeit;A.ist=0;this.sc=s.score}}
  if(A.ist>=A.n){A.fertig=1;this.z=3.2;this.ges=this.gesamt()+1;try{localStorage.setItem('kf10_aufg',String(this.ges))}catch(e){}s.score+=100;this.sc=s.score;toast('Aufgabe geschafft +100')}},
 gesamt(){if(this.ges===undefined){this.ges=0;try{this.ges=parseInt(localStorage.getItem('kf10_aufg'))||0}catch(e){}}return this.ges},
 weiter(){this.akt=null;this.z=0},
 text(){const A=this.akt;if(!A)return null;if(A.ort){const w=Math.hypot(A.ort.x-OFFEN.px,A.ort.d-OFFEN.pd);return[A.t,A.fertig?'geschafft':flPfeil(A.ort.x,A.ort.d)+' '+(w>950?(w/1000).toFixed(1).replace('.',',')+' km':Math.round(w/10)*10+' m'),A.fertig?1:0]}return[A.t,A.fertig?'geschafft':(A.n>1?Math.floor(A.ist)+' von '+A.n:'')+(A.zeit?' · noch '+Math.ceil(A.rest)+' s':'')||'offen',A.ist/A.n]}};
{const u0=upd;upd=function(dt){u0(dt);AUFG.tick(dt)}}
if(typeof document!=='undefined'&&document.getElementById&&typeof addEventListener==='function')addEventListener('load',()=>{try{const R=document.getElementById('root'),st=document.createElement('style');st.textContent='#aufgk{position:absolute;z-index:3;left:50%;top:calc(8px + var(--st,0px));transform:translateX(-50%);display:none;flex-wrap:wrap;gap:1px 14px;align-items:baseline;justify-content:center;width:max-content;background:rgba(12,24,40,.72);color:#fff;border:0;border-radius:11px;padding:7px 14px 10px;font:650 14.5px system-ui,sans-serif;text-align:left;max-width:min(46%,420px);min-height:0;overflow:hidden}#aufgk i{font-style:normal;color:#ffd24a;white-space:nowrap;font-variant-numeric:tabular-nums}#aufgk u{position:absolute;left:0;bottom:0;height:3px;background:#ffd24a;width:100%;transform-origin:0 0;transition:transform .25s}#aufgk.ok{background:rgba(24,110,70,.88)}#root[data-hoch] #aufgk{top:calc(122px + var(--st,env(safe-area-inset-top)));max-width:88%}';document.head.append(st);
 const k=document.createElement('button');k.id='aufgk';k.innerHTML='<span></span><i></i><u></u>';k.setAttribute('aria-label','Aufgabe, antippen für eine andere');R.append(k);const [a,b,u]=k.children;for(const n of ['touchstart','pointerdown'])k.addEventListener(n,e=>e.stopPropagation(),{passive:true});k.onclick=()=>{if(mode==='play')AUFG.weiter()};
 setInterval(()=>{const t=mode==='play'&&AUFG.an()?AUFG.text():null;k.style.display=t?'flex':'none';if(!t)return;if(a.textContent!==t[0])a.textContent=t[0];if(b.textContent!==t[1])b.textContent=t[1];u.style.transform='scaleX('+Math.min(1,t[2]).toFixed(3)+')';k.classList.toggle('ok',!!(AUFG.akt&&AUFG.akt.fertig))},120);
 // Umschalten direkt im Hauptmenü und in der Pause
 const l=()=>{for(const id of ['aufgm','aufgp']){const q=document.getElementById(id);if(q)q.textContent=CFG.aufg===3?'Game of SKATE zu zweit':CFG.aufg===2?'Game of SKATE gegen den Computer':CFG.aufg===1?'Mit Aufgaben ('+AUFG.gesamt()+' geschafft)':'Frei fahren, ohne Aufgaben'}},mk=(id,vor)=>{const v=document.getElementById(vor);if(!v||!v.parentNode)return;const q=document.createElement('button');q.className='sec';q.id=id;q.onclick=()=>{IDX.aufg=(IDX.aufg+1)%(SK&&!WA()&&OFFEN.an?4:2);CFG.aufg=OPT.aufg.v[IDX.aufg][1];try{localStorage.setItem('kf91_aufg',String(IDX.aufg))}catch(e){}l()};v.parentNode.insertBefore(q,v)};mk('aufgm','tagb');mk('aufgp','recal');l();setInterval(()=>{if(mode!=='play')l()},900)}catch(e){console.error(e)}});

// ===== Runde 93 (Nero 30.12., 01:35): an der Winde wie in echt. Drei Starts, das Seil selber ausziehen, nach dem Sturz zum Handle paddeln oder ans Ufer. Alles überspringbar =====
// s.sw = {p, t, th, cam, hx, hd, hy, x0, d0}: p = lauf (Seil ausziehen) | bereit (am Ufer, Handle in der Hand) | anlauf (Landstart) | paddel | schwimm | wasser (Wasserstart). Solange s.sw steht, rechnet nur WST; die normale Fahrt wartet
var WST={
 an(){return WE==='aare'&&!!S&&!S.E.session},
 ufer(d,sd){return sd*(aareUfer(d,sd)+2.6)},
 // Mitteldamm: links im Bild, wenn man zur Winde schaut (rechtes Ufer flussabwärts). Oberhalb des Kraftwerks der Damm zwischen Kanal und Seitenkanal
 sd(d){const y=s=>{const x=this.ufer(d,s);return bergY(x,d,1)-wasserY(0,d)};const a=y(-1),b=y(1);return a>.1&&a<3.2?-1:b>.1&&b<3.2?1:a<b?-1:1},
 los(p,z){const s=S;s.sw=Object.assign({p:p,t:0,th:0,cam:0,hx:s.x,hd:s.d+2,hy:0,sd:this.sd(s.d),v:0},z||{});s.air=false;s.grind=null;s.vy=s.vx=0;s.v=s.v2=0;s.edge=0;s.lean=0;s.count=0;s.safe=0;return s.sw},
 // Start: je nach Einstellung am Ufer, im Wasser oder ganz oben bei der Winde mit dem Handle in der Hand
 start(){const s=S;if(!this.an()||!CFG.wstart)return;const w=windeBei(s.d);if(!w)return;if(s.E.id==='bhome'||s.d>STEG){s.d=Math.max(1866,HSTEG-(CFG.seill||1000));s.d0=s.d}
  if(CFG.wstart===3){s.d=w[1]-16;s.x=this.ufer(s.d,this.sd(s.d));this.los('lauf',{th:Math.PI,cam:Math.PI,ziel:s.E.id==='bhome'?Math.max(1866,HSTEG-(CFG.seill||1000)):Math.max(24,s.d0)});}
  else if(CFG.wstart===2){this.anUfer()}else this.wasser();s.y=this.boden(s)},
 anUfer(){const s=S,sd=this.sd(s.d);s.x=this.ufer(s.d,sd);this.los('bereit',{sd:sd});s.y=this.boden(s)},
 wasser(){const s=S;s.x=klem(s.x,-randAn(s.d,-1)*.6,randAn(s.d,1)*.6);this.los('wasser')},
 boden(s){return s.sw&&/lauf|bereit|anlauf/.test(s.sw.p)?Math.max(bergY(s.x,s.d,1),wasserY(s.x,s.d)+.05):wasserY(s.x,s.d)},
 // nach dem Sturz: das Handle zieht noch ein Stück davon, dann stoppt die Winde
 sturz(){const s=S;if(!this.an()||CFG.wfall===1||!windeBei(s.d)||Math.abs(s.x)>randAn(s.d,s.x))return false;const w=windeBei(s.d),n=Math.min(13,Math.max(5,w[1]-s.d-14));this.los('paddel',{hx:s.x*.8+(Math.random()-.5)*3,hd:s.d+4,he:s.d+n});return true},
 fahr(v,txt,p){const s=S;s.sw=null;s.v=s.v2=v;s.vx=0;s.safe=1.4;s.sq=.35;s.gv=undefined;last=performance.now();if(txt){toast(txt);if(p)punkte(p,txt)}sfx('kick');return true},
 // Knöpfe je Lage: [Text, Tat]. Der erste ist auch Klatschen und der Knopf Sprung
 wahl(){const s=S,q=s&&s.sw;if(!q||mode!=='play')return[];const hier=['Hier starten',()=>this.anUfer()];
  return{lauf:[hier,['Ganz ausziehen',()=>{s.d=q.ziel;this.anUfer()}],['Überspringen',()=>this.weiter()]],bereit:[['Los, Winde zieht',()=>{q.p='anlauf';q.t=0}],['Ins Wasser',()=>this.wasser()],['Überspringen',()=>this.weiter()]],anlauf:[],
   paddel:[['Kräftig paddeln',()=>{q.v=Math.min(6,q.v+1.5);sfx('kick')}],['Ans Ufer',()=>{q.p='schwimm';q.t=0;q.sd=Math.abs(s.x)>1?Math.sign(s.x):this.sd(s.d)}],['Überspringen',()=>this.weiter()]],schwimm:[['Überspringen',()=>this.weiter()]],wasser:[['Los, Winde zieht',()=>{q.zieh=1}]]}[q.p]||[]},
 weiter(){const s=S;s.x=klem(s.x,-randAn(s.d,-1)*.5,randAn(s.d,1)*.5);s.y=wasserY(s.x,s.d);this.fahr(7,'')},
 tu(i){const L=this.wahl();if(L[i||0]){L[i||0][1]();return true}return false},
 upd(dt){const s=S,q=s.sw;q.t+=dt;s.t+=dt;WETTER.tick(dt);const lenk=klem(CFG.hand===1?HAND.w/30:CFG.hand?HAND.jx||0:keyTilt||steerDeg()*CFG.inv/14,-1,1),vor=klem(CFG.hand===2?-(HAND.jy||0):pressDeg()/12,-1,1);
  if(q.p==='lauf'){ // er rennt von selbst; nach vorn lehnen rafft die Zeit
   q.v+=((vor>.3?30:5.2)-q.v)*Math.min(1,dt*2.5);s.d-=q.v*dt;s.v=Math.min(5.4,q.v);s.gehPh=(s.gehPh||0)+s.v*1.55*dt;const x=this.ufer(s.d,q.sd);s.x+=(x-s.x)*Math.min(1,dt*3);if(s.d<=q.ziel){this.anUfer();return}}
  else if(q.p==='bereit'){s.v=0;q.th=0}
  else if(q.p==='anlauf'){ // Landstart: das Seil spannt sich, drei Schritte, Sprung aufs Wasser
   const T=1.15,u=klem(q.t/T,0,1);q.v=1.5+6.5*u*u;s.v=Math.min(5.4,q.v);s.gehPh=(s.gehPh||0)+s.v*1.5*dt;s.d+=q.v*dt;const ein=q.sd*(aareUfer(s.d,q.sd)-3.2);s.x+=(ein-s.x)*Math.min(1,dt*(.4+3.6*u*u));
   if(u>=1){const y=s.y;s.x=klem(s.x,-randAn(s.d,-1)+.4,randAn(s.d,1)-.4);this.fahr(8.2,'Landstart',30);s.y=Math.max(y,wasserY(s.x,s.d)+.25);hebAb('roll',1.5);s.sprung='';s.safe=1.6;return}}
  else if(q.p==='paddel'){q.hd=Math.min(q.he,q.hd+5*Math.max(0,1-q.t/2.2)*dt);if(q.t>.9){q.v+=(2.7-q.v)*Math.min(1,dt*1.3);const dx=q.hx-s.x,dd=q.hd-s.d,w=Math.hypot(dx,dd);q.th=Math.atan2(dx,dd);const v=q.v*(vor>.3?1.5:1);s.x+=(dx/(w||1)*v+lenk*.8)*dt;s.d+=dd/(w||1)*v*dt;s.v=v;s.gehPh=(s.gehPh||0)+v*1.9*dt;if(w<1.1){this.wasser();return}}}
  else if(q.p==='schwimm'){const x=this.ufer(s.d,q.sd),dx=x-s.x;q.th=Math.sign(dx)*1.25;q.v+=(3.1-q.v)*Math.min(1,dt*2);s.x+=Math.sign(dx)*q.v*dt;s.d+=.6*dt;s.v=q.v;s.gehPh=(s.gehPh||0)+q.v*1.9*dt;if(Math.abs(dx)<.6||Math.abs(s.x)>aareUfer(s.d,q.sd)-.3){this.anUfer();return}}
  else if(q.p==='wasser'){ // Brett quer vor sich, die Winde zieht an und hebt ihn aus dem Wasser
   if(q.t>1.1)q.zieh=1;if(q.zieh){q.z=(q.z||0)+dt;const u=klem(q.z/1.25,0,1);q.v=7.2*u*u;s.d+=q.v*dt;s.x+=lenk*u*dt;s.v=q.v;if(u>=1){this.fahr(7.4,'Wasserstart',20);return}}}
  s.v2=s.v;s.y=this.boden(s)}};
{const st0=start;start=function(){const r=st0.apply(this,arguments);try{WST.start()}catch(e){console.error(e);if(S)S.sw=null}return r};
 const u0=upd;upd=function(dt){if(S&&S.sw&&mode==='play'){WST.upd(dt);return}u0(dt)};
 const ce=crashEnd;crashEnd=function(){const r=ce.apply(this,arguments);if(mode==='play'&&S)WST.sturz();return r};
 const c0=clap;clap=function(){if(mode==='play'&&S&&S.sw){const n=performance.now();if(n-lastClap<190)return;lastClap=n;WST.tu(0);return}return c0.apply(this,arguments)}}
if(typeof document!=='undefined'&&document.getElementById&&typeof addEventListener==='function')addEventListener('load',()=>{const R=document.getElementById('root'),st=document.createElement('style');st.textContent='#wstk{position:absolute;z-index:6;left:50%;bottom:calc(18px + env(safe-area-inset-bottom));transform:translateX(-50%);display:none;gap:8px;max-width:94%}#wstk button{font:650 15.5px system-ui,sans-serif;min-height:52px;padding:8px 16px;border-radius:13px;border:0;background:rgba(12,24,40,.78);color:#fff}#wstk button:first-child{background:#e8a23a;color:#14202e}#root[data-hoch] #wstk{flex-wrap:wrap;justify-content:center;width:94%}#root.wst #handui{visibility:hidden}';document.head.append(st);const D=document.createElement('div');D.id='wstk';R.append(D);let k='';for(const n of ['touchstart','pointerdown'])D.addEventListener(n,e=>e.stopPropagation(),{passive:true});
 setInterval(()=>{const L=WST.wahl(),t=L.map(q=>q[0]).join('|');R.classList.toggle('wst',L.length>0);if(t===k)return;k=t;D.style.display=t?'flex':'none';D.replaceChildren(...L.map((q,i)=>{const b=document.createElement('button');b.textContent=q[0];b.onclick=()=>WST.tu(i);return b}))},100);
 try{if(!localStorage.getItem('kf10_h93')){localStorage.setItem('kf10_h93','1');IDX.wstart=2;CFG.wstart=OPT.wstart.v[2][1];localStorage.setItem('kf91_wstart','2')}}catch(e){}});

// ===== Runde 95 (Nero 30.12.: «Lawinengelände: Warnung und Lawine»): abseits der Piste im steilen Hang =====
// Wer länger im Hang über 32 Grad fährt, bekommt eine Warnung; wer bleibt, kann eine Lawine auslösen. Neuschnee und Wind machen es heikler. Heraus geht es zur Seite oder ins Flache
var LAWI={an(){return OFFEN.an&&!SK&&!WA()&&CFG.lawi!==0&&!OFFEN.W.flieg&&!OFFEN.W.mx&&!OFFEN.W.surf&&WE!=='grotte'},
 // Neigung in Grad und Falllinie in Weltkoordinaten
 hang(x,d){const e=5;return OFFEN.real(()=>{const gx=(bergY(x+e,d,1)-bergY(x-e,d,1))/(2*e),gd=(bergY(x,d+e,1)-bergY(x,d-e,1))/(2*e),m=Math.hypot(gx,gd);return{a:Math.atan(m)*57.3,x:-gx/(m||1),d:-gd/(m||1)}})},
 tick(dt){const s=S,O=OFFEN;if(!s||mode!=='play'||!this.an()||s.lift||s.zuFuss||s.count>0){if(s&&s.lw&&mode==='play')s.lw=null;return}
  s.lwt=(s.lwt||0)-dt;if(s.lwt<=0){s.lwt=.25;const h=s.lwh=this.hang(O.px,O.pd),pi=klem(praep(s.x,s.d),0,1);if(!s.lw){const W=WETTER.w,q=1+1.1*W.n+.9*W.w;if(h.a>32&&pi<.25&&!s.air)s.lwG=(s.lwG||0)+.25*klem((h.a-30)/7,.3,1.8)*q;else s.lwG=Math.max(0,(s.lwG||0)-.3);
   if(s.lwG>2.6&&!(s.lwW>s.t)){s.lwW=s.t+28;toast('Lawinengefahr: raus aus dem steilen Hang');if(typeof vibr==='function')vibr([30,60,30]);sfx('kick')}
   if(s.lwG>7.5&&!(s.lwZ>s.t)&&Math.random()<.16*q){s.lw={dist:42,v:3,t:0,x0:O.px,d0:O.pd,x:h.x,d:h.d,fl:0};s.lwG=0;toast('Lawine! Zur Seite raus',1);if(typeof vibr==='function')vibr([60,40,60,40,120]);if(SN&&CFG.snd&&AC.state==='running'){thump(120,1.4,1.1);thump(420,.9,.5)}}}}
  const L=s.lw;if(!L)return;L.t+=dt;const h=s.lwh;L.x+=(h.x-L.x)*Math.min(1,dt*.8);L.d+=(h.d-L.d)*Math.min(1,dt*.8);const m=Math.hypot(L.x,L.d)||1;L.x/=m;L.d/=m;
  // Laufgeschwindigkeit folgt der Neigung; der Abstand zählt nur, was er in der Falllinie davonfährt
  const ab=s.v2*(Math.sin(O.th)*L.x+Math.cos(O.th)*L.d);L.v+=(klem((h.a-14)*.75,0,17)-L.v)*Math.min(1,dt*(L.t<2?.9:.5));L.dist-=(L.v-Math.max(-4,ab))*dt;L.sei=Math.abs((O.px-L.x0)*L.d-(O.pd-L.d0)*L.x);L.fl=h.a<17?L.fl+dt:0;
  if(L.dist>70)L.dist=70;const ende=(t,p)=>{s.lw=null;s.lwZ=s.t+40;s.lwW=s.t+20;toast(t+' +'+p);punkte(p,t)};
  if(L.sei>34&&L.t>1)return ende('Zur Seite entkommen',80);if(L.fl>1.6||L.v<1.2&&L.t>3)return ende('Lawine ausgefahren',120);if(L.t>26)return ende('Abgehängt',100);
  if(L.dist<3&&!s.air){s.lw=null;s.lwZ=s.t+45;s.safe=0;crash('Von der Lawine erwischt')}}};
{const u0=upd;upd=function(dt){u0(dt);LAWI.tick(dt)}}

// ===== Variante 11, Runde 2 (Nero 30.12.): Benzin- oder Elektrowinde, selber Gas geben, Nacht mit Stirnlampe =====
// CFG.wart 0 Benzin (laut, jemand bedient), 1 Elektro (leise, niemand daneben). CFG.wgas 0 jemand steuert, 1 selber mit Druck nach vorn oder Stick
var WG={g:1,z:0,
 an(){return WE==='aare'&&!!S&&!!windeBei(S.d)},
 tick(dt){const s=S;let z=0;if(this.an()&&(mode==='play'||mode==='fall')&&!s.aus){const q=s.sw;z=q?(q.p==='anlauf'||q.zieh?1:.12):.8;
   if(CFG.wgas&&!q&&!s.air){const v=CFG.hand===2?-(HAND.jy||0):CFG.hand===1?0:klem(pressDeg()/10,-1,1);z=klem(.62+.5*v,.14,1.15)}else if(CFG.wgas&&s.air)z=this.z}
  this.z+=(z-this.z)*Math.min(1,dt*(CFG.wart?6:3));return this.z},
 fak(){return CFG.wgas&&this.an()&&S&&!S.sw?klem(.35+.92*this.z,.5,1.1):1}};
{const u0=upd;upd=function(dt){if(WE!=='aare'){u0(dt);return}WG.tick(dt);const w=CFG.winch;CFG.winch=(w||1)*WG.fak();try{u0(dt)}finally{CFG.winch=w}}}
if(typeof document!=='undefined'&&typeof addEventListener==='function')addEventListener('load',()=>{const so0=soundTick;soundTick=function(){so0();if(!SN)return;const an=CFG.snd&&WE==='aare'&&S&&(mode==='play'||mode==='fall')&&windeBei(S.d);let M=SN.wm;if(!M){if(!an)return;
   const t=AC.currentTime,g=AC.createGain(),f=AC.createBiquadFilter(),o=AC.createOscillator(),o2=AC.createOscillator(),n=AC.createBufferSource(),nf=AC.createBiquadFilter(),ng=AC.createGain(),am=AC.createGain();g.gain.value=0;f.type='lowpass';o.type='sawtooth';o2.type='square';n.buffer=SN.noise;n.loop=true;nf.type='bandpass';nf.frequency.value=700;nf.Q.value=.5;ng.gain.value=.35;am.gain.value=.5;o.connect(f);o2.connect(f);n.connect(nf);nf.connect(ng);ng.connect(am);o.connect(am.gain);am.connect(f);f.connect(g);g.connect(SN.out);o.start(t);o2.start(t);n.start(t);M=SN.wm={g,f,o,o2,ng}}
  const t=AC.currentTime,w=an?windeBei(S.d):null,di=w?Math.hypot(w[0]-S.x,w[1]-S.d):999,z=WG.z,b=!CFG.wart,nah=1/(1+di/55),hz=b?34+62*z+1.5*Math.sin(t*9)*(1-z):120+520*z;
  M.o.frequency.setTargetAtTime(hz,t,.06);M.o2.frequency.setTargetAtTime(b?hz*.5:hz*2.01,t,.06);M.f.frequency.setTargetAtTime(b?260+900*nah*(.4+z):900+1500*nah,t,.1);M.ng.gain.setTargetAtTime(b?.55:.04,t,.1);
  M.g.gain.setTargetAtTime(an?(b?(.012+.3*nah)*(.45+.55*z):.05*nah*nah*z):0,t,.12)}});

// ===== Variante 11, Runde 3 (Nero 30.12.): Freestyle Academy in Laax und die Miniramp im Clubkeller =====
// Academy: belegt sind 2000 m², Skatebowl auf der untersten Ebene, Miniramp, Vert, Street, vier grosse Trampoline und eines für Skate und BMX, Sprungturm mit Airbag (weissearena.com, myswitzerland.com, x-aces.com). Grundriss, Masse und Anordnung sind geschätzt
// Club: 2022 stand im Riders Club in Laax eine Miniramp (confuzine.com). Raum und Masse sind frei gestaltet
const TRA={x:1,d:36.5,b:2.4,l:3.2,in(x,d){return Math.abs(x-this.x)<this.b&&Math.abs(d-this.d)<this.l}};
{const leer=[{x:0,a:-900,b:-880,R:1,flach:.5,tief:1}],G=Math.PI/180;
 SKW.oacad=(x,d)=>[0,0,0,1];SKW.oclub=(x,d)=>[0,0,0,1];
 WELTEN.oacad={len:54,rand:26,oben:1100,zonen:[{id:'oac',name:'Freestyle Academy',a:0,b:1e9,sub:'Bowl, Miniramp, Vert, Trampolin'}],gef:[[-80,0],[9300,0]],pipes:leer};
 WELTEN.oclub={len:18,rand:10,oben:1100,zonen:[{id:'ocl',name:'Clubkeller',a:0,b:1e9,sub:'Miniramp'}],gef:[[-80,0],[9300,0]],pipes:leer};TUNNEL.oacad=[];TUNNEL.oclub=[];
 PARKS.oacad={name:'Freestyle Academy',sport:'Skateboard',unter:'Freestyle Academy. Die Halle an der Talstation Laax: Bowl, Miniramp, Vert, Street und ein Trampolin, auf dem auch Flips gehen.',licht:SOMMER};
 PARKS.oclub={name:'Clubkeller',sport:'Skateboard',unter:'Clubkeller. Unter der Tanzfläche steht eine Miniramp. Wer sie findet, darf sie fahren.',licht:SOMMER.map(o=>Object.assign({},o,{si:1.1,hi:.75,s:'#ffc4e0',hs:'#8a78b8',hg:'#4a3a48',p:[.12,.97,-.2]}))};
 PARKS.oacad.ev=[{id:'acfrei',name:'Freie Fahrt',sub:'Ohne Uhr und ohne Ziel.',a:3,x:8,th:0},{id:'acbowl',name:'Bowl',sub:'Du stehst im Bowl. Pumpen: im Takt vor und zurück drücken.',a:12,x:-11,th:60},{id:'acmini',name:'Miniramp',sub:'Hin und her, 1,30 Meter hoch.',a:36,x:-13,th:0},{id:'acvert',name:'Vert',sub:'Fast drei Meter. Hier braucht es Schwung.',a:36,x:12,th:0},{id:'actramp',name:'Trampolin',sub:'Hüpfen mit dem Brett. Vor oder zurück drücken und Flip: weich gelandet wird immer.',a:35,x:1,th:0},{id:'acj',name:'Session: 2 Minuten',sub:'Die ganze Halle, alles zählt.',a:3,x:8,th:0,zeitO:120,med:[800,2000,4000]}];PARKS.oacad.sp=[];
 PARKS.oclub.ev=[{id:'clfrei',name:'Miniramp',sub:'Hin und her zwischen Bar und Boxen.',a:8.5,x:0,th:0},{id:'clj',name:'Session: 2 Minuten',sub:'Zwei Minuten, alles zählt.',a:8.5,x:0,th:0,zeitO:120,med:[500,1200,2500]}];PARKS.oclub.sp=[];
 const welt=(id,X,D,ramp,extra,bau)=>{const e=(x,d)=>Math.min(x+X,X-x,d,D-d);OW[id]=Object.assign({Y:(x,d)=>ramp.hoch(x,d)+(extra?extra(x,d):0)+formY(x,d),grenze:[-X,X,0,D],saum:30,kacheln:2,vmin:1.6,schub:5.4,dreh:1.9,radar:Math.max(12,D*.45),sicht:120,mitte:[0,D/2],oase:ramp,ramp,pool:1,halle:1,innen:(x,d)=>e(x,d)>.9,flug:t=>[X*.4*Math.sin(t*.2),D/2+D*.25*Math.sin(t*.13)],bau},{})};
 const bowl=BECKEN('schale',[[-10,12,4.9],[-3.4,15.2,4]],(x,d)=>1.9-.4*glatt(((x+10)*6.6+(d-12)*3.2)/53.8),3);bowl.leiter=0;
 const A=RSATZ(()=>0,{P:[bowl],B:[BAHN('mini3',-13,36,0,6,11,1.3,2.2,1,0),Object.assign(BAHN('vert3',12,36,0,8,15,2.9,3.1,1.5,0),{mat:'holzplatte'})]}),C=RSATZ(()=>0,{B:[BAHN('mini4',0,8.5,0,4.9,9,1.15,2,.9,0)]});
 welt('oacad',20,50,A,(x,d)=>{const a=Math.abs(x-11),b=Math.abs(d-15);return a<4.4&&b<4.4?.75*klem((4.4-Math.max(a,b))/2.6,0,1):0},H=>{const {rail,O}=H,R=(x,d,l,ro,o)=>{const q=rail(x,d,l,Object.assign({rh:.4,dorf:1},o||{}));q.ro=ro*G};A.bau(O);
  O({t:'halle11',x:0,d:25,b:50,tf:40,h:9,art:'acad'});R(4,12,6,0,{box:1,rh:.38,col:0});R(17.4,14,7,0,{rh:.42,col:3});R(11,24.5,6,90,{box:1,rh:.3,col:2});
  O({t:'tuch11',x:TRA.x,d:TRA.d,b:TRA.b,l:TRA.l,k:1});for(let i=0;i<4;i++)O({t:'tuch11',x:-15+i*5,d:46.3,b:1.9,l:2.6,k:0});O({t:'airbag11',x:14,d:46.6});
  O({t:'leute',x:-19,d:24,n:3,k:3,ab:.9,hy:0});O({t:'leute',x:19.2,d:25,n:3,k:9,ab:1,hy:0,ro:Math.PI})});
 welt('oclub',7,17,C,null,H=>{const {O}=H;C.bau(O);O({t:'halle11',x:0,d:8.5,b:17,tf:14,h:4.6,art:'club'});O({t:'leute',x:-5,d:6,n:3,k:5,ab:.8,hy:0});O({t:'leute',x:5.6,d:11,n:4,k:12,ab:.75,hy:0,ro:Math.PI})});
 if(typeof SPORTVON!=='undefined'){SPORTVON.oclub='Skateboard';WELTNACH.oclub='ogross';try{if(localStorage.getItem('kf11_club'))SPORTW.Skateboard.push('oclub')}catch(e){}}}
// Trampolin: wer darauf rollt, federt. Jeder Sprung wird etwas höher, Drücken hilft. Ganz nach vorn gedrückt fährt er hinunter. Auf dem Tuch stürzt niemand
{const u0=upd;upd=function(dt){const s=S;if(s&&WE==='oacad'&&mode==='play'&&!s.air&&!s.grind&&!s.zuFuss&&!(s.count>0)&&TRA.in(OFFEN.px,OFFEN.pd)){const vor=CFG.hand===2?-(HAND.jy||0):klem(pressDeg()/12,-1,1);if(!s.traW){if(vor>.75&&s.tra>1){s.v=4.5;s.tra=0;s.traW=.9}else{const n=s.tra=Math.min(6,(s.tra||0)+1);s.v=Math.min(s.v,1.1);if(!OFFEN.W.innen||Math.abs(OFFEN.pd+OFFEN.c*1.6-TRA.d)>TRA.l-.3)s.v=.15;s.safe=.5;hebAb('roll',3.6+.62*n+(Math.abs(vor)>.3?.5:0));s.vx=0;s.traF=1;sfx('land');if(typeof vibr==='function')vibr(10)}}}
  if(s&&s.traW)s.traW=Math.max(0,s.traW-dt);u0(dt);if(s&&s===S&&!s.air&&!TRA.in(OFFEN.px,OFFEN.pd)){s.tra=0;s.traF=0}};
 const c0=crash;crash=function(){if(S&&WE==='oacad'&&S.traF&&TRA.in(OFFEN.px,OFFEN.pd)){const s=S;s.air=false;s.y=surf(s.x,s.d);s.flips=0;s.flipP=0;s.bf=null;s.trick=null;s.safe=.6;toast('Weich gelandet');return}return c0.apply(this,arguments)}}
// Türen in Laax: Academy angeschrieben, der Clubkeller nicht. Zurück geht es über die Pause
const TUER={von:null,rein(w){const O=OFFEN;this.von=[O.px,O.pd,S.ev];if(w==='oclub'){let neu=1;try{neu=!localStorage.getItem('kf11_club');localStorage.setItem('kf11_club','1')}catch(e){}if(neu&&!SPORTW.Skateboard.includes('oclub'))SPORTW.Skateboard.push('oclub');this.neu=neu}const t=performance.now();S=null;weltStart(w);start(0);S.count=0;this.ms=performance.now()-t;if(this.neu){toast('Geheimer Spot: die Miniramp im Keller',1);this.neu=0}},
 raus(){const v=this.von;S=null;weltStart('laax');start(v?v[2]:0);if(v)this.ort(v[0],v[1]);S.count=0;this.von=null},
 ort(x,d){const O=OFFEN,s=S,r=OW.laax.resort,th=r&&r.c?Math.atan2(r.c[0]-x,r.c[1]-d):0;O.setz(th,x-(s.x*Math.cos(th)+s.d*Math.sin(th)),d-(-s.x*Math.sin(th)+s.d*Math.cos(th)));O.px=x;O.pd=d;O.lp=[x,d];O.ly=undefined;O.um=null;s.y=surf(s.x,s.d);s.v=s.v2=0},
 nah(){const r=WE==='laax'&&OFFEN.an&&OFFEN.W.resort,s=S;if(!r||!s||mode!=='play'||s.air||s.lift||s.v>4)return null;for(const [k,w,t] of [['acad','oacad','In die Academy'],['club','oclub','Kellertür öffnen']])if(r[k]&&Math.hypot(OFFEN.px-r[k][0],OFFEN.pd-r[k][1])<(k==='club'?4:7))return[w,t];return null}};
if(typeof document!=='undefined'&&typeof addEventListener==='function')addEventListener('load',()=>{const st=document.createElement('style');st.textContent='#shopb{bottom:calc(112px + env(safe-area-inset-bottom))!important}#root[data-hoch] #shopb{bottom:300px!important}#tuerb{position:fixed;z-index:6;left:50%;bottom:calc(112px + env(safe-area-inset-bottom));transform:translateX(-50%);display:none;border:0;border-radius:99px;background:#ffd23e;color:#14202e;font:800 17px system-ui,sans-serif;padding:13px 24px;touch-action:none}#root[data-hoch] #tuerb{bottom:300px}';document.head.append(st);const b=document.createElement('button');b.id='tuerb';(document.getElementById('root')||document.body).append(b);let w=null;
 b.addEventListener('touchstart',e=>e.stopPropagation(),{passive:true});b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();if(w&&mode==='play')TUER.rein(w)});
 const z=document.createElement('button');z.id='zurlaax';z.className='sec';z.textContent='Zurück nach Laax';z.onclick=()=>TUER.raus();const re=document.getElementById('resume');if(re)re.after(z);
 setInterval(()=>{const n=TUER.nah();w=n&&n[0];b.style.display=n?'block':'none';if(n&&b.textContent!==n[1])b.textContent=n[1];z.style.display=TUER.von&&(WE==='oacad'||WE==='oclub')?'':'none'},200)});

// ===== Variante 11, Runde 4 (Nero 30.12.: Gleitschirm an echten Orten, der ganze Laax-Berg): Laax aus der Luft =====
// Gelände, Häuser und Lifte sind die der Welt laax (Massstab 1:2). Startplätze Crap Sogn Gion Süd und Nord sowie Landeplätze Larnags, Plaun und Flims nach den Koordinaten des Vol Liber Grischun (LV95). Falera liegt ausserhalb der Karte
// Geschätzt: Starts am Vorab, an der La Siala und in Nagens, alle Thermikstellen
{const L=OW.laax,g=(E,N)=>[(2736000-E)/2,(1195000-N)/2],LPS={larnags:['Larnags',...g(2738547,1187490)],plaun:['Plaun',...g(2736926,1189912)],flims:['Flims',...g(2740555,1188855)]},
 TH=[[330,3330,95,3.6],[-300,3560,110,3.8],[-880,3700,100,3.4],[-700,2900,115,3.6],[-1500,3000,110,3.6],[-1250,2150,105,3.4],[1100,3050,110,3.4],[1450,1500,110,3.2],[300,2350,105,3.4],[-1950,2700,100,3.5]];
 const F=OW.olaaxf=Object.create(L);Object.assign(F,{flieg:1,TH,WINDX:-1.1,LEE:-.16,BASIS:430,HANG:1,LPS,thSt:(i,t)=>.8+.2*Math.sin(t/38+i*1.7),WENDE:[],kacheln:3,sicht:520,radar:420,start(s){F.R=[]},startOrt:e=>[e.x,e.a],
  fernWald:(x,d)=>Object.values(LPS).some(q=>Math.hypot(x-q[1],d-q[2])<75)?0:L.fernWald(x,d),
  radarZ(G,f,k){L.radarZ.call(F,G,f,k);for(const t of TH){const q=f(t[0],t[1]);G.fillStyle='rgba(255,255,255,.7)';G.strokeStyle='rgba(40,70,110,.6)';G.lineWidth=k;G.beginPath();G.arc(q[0],q[1],5*k,0,6.3);G.fill();G.stroke()}const l=F.LP,q=f(l[0],l[1]);G.strokeStyle='#d6336c';G.lineWidth=2.5*k;G.beginPath();G.arc(q[0],q[1],7*k,0,6.3);G.stroke()},
  bau(H){const {O}=H;L.bau(H);for(let i=OBJ.length-1;i>=0;i--){const o=OBJ[i];if((o.t==='baum'||o.t==='fels'||o.t==='kick'||o.t==='rail')&&Object.values(LPS).some(q=>Math.hypot(o.x-q[1],o.d-q[2])<45))OBJ.splice(i,1)}
   TH.forEach((t,i)=>O({t:'thermik',x:t[0],d:t[1],R:t[2],k:i,B:F.BASIS,lee:F.LEE}));for(const k in LPS)O({t:'lande11',x:LPS[k][1],d:LPS[k][2],n:LPS[k][0],w:1})}});
 Object.defineProperty(F,'LP',{get(){const q=LPS[typeof S!=='undefined'&&S&&S.E&&S.E.lp||'larnags'];return[q[1],q[2]]}});
 WELTEN.olaaxf=Object.assign({},WELTEN.laax);TUNNEL.olaaxf=TUNNEL.laax||[];
 PARKS.olaaxf={name:'Laax aus der Luft',sport:'Gleitschirm',unter:'Laax aus der Luft. Der ganze Berg nach echten Höhen, mit den Startplätzen am Crap Sogn Gion und den Landeplätzen Larnags, Plaun und Flims. Wiegen lenkt, nach vorn macht schnell, nach hinten bremst. Unter den Wolken steigt es.',licht:PARKS.spitz.licht};
 const [sx,sd]=g(2735547,1188521),[nx,nd]=g(2735710,1188630);
 PARKS.olaaxf.ev=[{id:'lf1',name:'Crap Sogn Gion Süd nach Larnags',sub:'Der Klassiker: Start nach Süden, Landung bei der Talstation.',a:sd,x:sx,th:22,lp:'larnags',med:[600,1100,1500]},{id:'lf2',name:'Crap Sogn Gion Nord nach Plaun',sub:'Der Winterstart Richtung Osten, kurzer Flug auf 1620 Meter.',a:nd,x:nx,th:-112,lp:'plaun',med:[600,1000,1400]},
  {id:'lf3',name:'Vorab Gletscher nach Larnags',sub:'Ganz oben los, über den halben Berg.',a:1125,x:1545,th:-35,lp:'larnags',med:[700,1300,2000]},{id:'lf4',name:'La Siala nach Flims',sub:'Über Nagens und Startgels bis auf die Wiese bei den Bergbahnen.',a:690,x:700,th:-48,lp:'flims',med:[700,1300,2000]},
  {id:'lf5',name:'Thermikflug am Crap Sogn Gion',sub:'Drei Minuten oben bleiben. Jeder Meter, den du steigst, zählt.',a:sd,x:sx,th:22,lp:'larnags',zeitO:180,steig:1,med:[300,700,1300]},{id:'lf6',name:'Freier Flug ab Nagens',sub:'Ohne Ziel. Flieg, solange dich die Luft trägt.',a:1720,x:-440,th:-30,lp:'flims'}];PARKS.olaaxf.sp=[]}
// ===== Variante 11, Runde 4 (Nero 30.12.: Kameraposition frei wählbar beim Foto, auch mit Bild-in-Bild) =====
// Das Spiel steht still: zuerst die eine Sicht als kleines Bild festhalten, dann die Kamera weiterdrehen und beide zusammen speichern. Das kleine Bild lässt sich verschieben
const FOTO2={ein:null,u:.03,v:.05,w:.3,
 nimm(f){if(!FOTO.wr){FOTO.wr=1;const r0=R3.render;R3.render=function(){const q=r0.apply(this,arguments);if(FOTO.snap){const g=FOTO.snap;FOTO.snap=null;g()}return q}}FOTO.snap=()=>f([...document.querySelectorAll('canvas')].find(c=>c.id!=='c'&&c.width>200&&!c.dataset.pip))},
 root:()=>document.getElementById('root')||document.body,
 setz(q,w,h,spiegel){this.weg();const c=document.createElement('canvas');c.dataset.pip='1';const a=q===undefined?0:Math.min(1,1100/w);c.width=Math.round(w*a);c.height=Math.round(h*a);const x=c.getContext('2d');if(spiegel){x.translate(c.width,0);x.scale(-1,1)}x.drawImage(q,0,0,c.width,c.height);c.style.cssText='position:absolute;z-index:2;border:3px solid #fff;border-radius:12px;box-shadow:0 4px 18px rgba(0,0,0,.4);touch-action:none;box-sizing:border-box;cursor:move;height:auto';c.setAttribute('aria-label','Kleines Bild, verschiebbar');this.ein=c;
  c.onpointerdown=e=>{e.stopPropagation();c.setPointerCapture(e.pointerId);const p=HXY(e),R=this.root();this.z=[p[0]-this.u*R.clientWidth,p[1]-this.v*R.clientHeight]};c.onpointermove=e=>{e.stopPropagation();if(!this.z)return;const p=HXY(e),R=this.root();this.u=(p[0]-this.z[0])/R.clientWidth;this.v=(p[1]-this.z[1])/R.clientHeight;this.lage()};c.onpointerup=c.onpointercancel=e=>{e.stopPropagation();this.z=null};
  FOTO.d.append(c);this.lage();this.knopf()},
 lage(){const c=this.ein,R=this.root(),W1=R.clientWidth,H1=R.clientHeight;if(!c)return;const hoch=c.height>c.width,w=hoch?.3*H1*1.35*c.width/c.height:this.w*W1,h=w*c.height/c.width;this.u=klem(this.u,.01,Math.max(.01,1-w/W1-.01));this.v=klem(this.v,.015,Math.max(.015,1-h/H1-.015));this.b=[w/W1,h/H1];c.style.left=this.u*100+'%';c.style.top=this.v*100+'%';c.style.width=w+'px'},
 weg(){if(this.ein)this.ein.remove();this.ein=null;this.knopf()},
 knopf(){const b=document.getElementById('fotok');if(b)b.textContent=this.ein?'Kleines Bild weg':'Als kleines Bild'},
 async ich(){let st=null;try{st=await navigator.mediaDevices.getUserMedia({video:{facingMode:'user',width:{ideal:1280}},audio:false});const v=document.createElement('video');v.muted=true;v.playsInline=true;v.srcObject=st;await v.play();for(let i=3;i>0;i--){toast('Foto in '+i);const b=document.getElementById('fotoi');if(b)b.textContent='Foto in '+i;await new Promise(r=>setTimeout(r,800))}if(FOTO.an)this.setz(v,v.videoWidth,v.videoHeight,1)}catch(e){const b=document.getElementById('fotoi');if(b){b.textContent='Kamera gesperrt';setTimeout(()=>{b.textContent='Mein Gesicht'},2200)}return}finally{if(st)st.getTracks().forEach(t=>t.stop())}const b=document.getElementById('fotoi');if(b)b.textContent='Mein Gesicht'},
 bild(gl){const c=document.createElement('canvas');c.width=gl.width;c.height=gl.height;const x=c.getContext('2d');x.drawImage(gl,0,0);if(this.ein){const W1=c.width,H1=c.height,X=this.u*W1,Y=this.v*H1,w=this.b[0]*W1,h=this.b[1]*H1,r=w*.035,ra=Math.max(3,w*.012);x.save();x.shadowColor='rgba(0,0,0,.4)';x.shadowBlur=w*.05;x.fillStyle='#fff';x.beginPath();x.roundRect(X,Y,w,h,r);x.fill();x.restore();x.save();x.beginPath();x.roundRect(X+ra,Y+ra,w-2*ra,h-2*ra,r*.8);x.clip();x.drawImage(this.ein,X,Y,w,h);x.restore()}return c}};
const FOTOP=[['Hinten',.05,.2,6],['Vorn',3.05,.12,4.5],['Seite',1.6,.08,5],['Boden',2.5,-.04,3.6],['Oben',.4,1.15,9],['Weit',.9,.3,16]];
{const a0=FOTO.auf;FOTO.auf=function(){const an=this.an;a0.apply(this,arguments);if(an||!this.an)return;const d=this.d;d.style.position='absolute';FOTO2.root().append(d);const R=d.firstElementChild;R.style.flexWrap='wrap';R.style.padding='0 8px';const kn=(id,t,f)=>{const b=document.createElement('button');b.className='sec';if(id)b.id=id;b.textContent=t;b.style.pointerEvents='auto';b.onclick=f;return b};
  R.insertBefore(kn('fotok','Als kleines Bild',()=>{if(FOTO2.ein){FOTO2.weg();return}FOTO2.nimm(gl=>{FOTO2.setz(gl,gl.width,gl.height)})}),R.firstChild);R.insertBefore(kn('fotoi','Mein Gesicht',()=>FOTO2.ich()),R.children[1]);
  const o=document.createElement('div');o.style.cssText='position:absolute;right:max(8px,var(--sr,env(safe-area-inset-right)));top:8px;display:flex;flex-direction:column;gap:6px;pointer-events:none';for(const q of FOTOP){const b=kn('',q[0],()=>{this.a=q[1];this.e=q[2];this.r=q[3]});b.style.cssText+=';min-height:40px;font-size:14px;padding:6px 12px';o.append(b)}d.append(o)};
 const z0=FOTO.zu;FOTO.zu=function(){FOTO2.ein=null;return z0.apply(this,arguments)};
 FOTO.speicher=function(){FOTO2.nimm(gl=>FOTO2.bild(gl).toBlob(async b=>{if(!b)return;const n='kantenfuchs-'+TAG.datum()+'-'+Date.now()%100000+'.jpg';FOTO.letzt=b.size;try{const f=new File([b],n,{type:'image/jpeg'});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f]});return}}catch(e){if(e&&e.name==='AbortError')return}const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=n;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),20000)},'image/jpeg',.92))}}
// Häuser, Gleise und Hardbrücke rund um die Welle an der Geroldstrasse in Zürich: © OpenStreetMap-Mitwirkende (ODbL), geladen am 30.12.2026. Meter, x nach rechts, d flussaufwärts
const ZHOSM={"h":[[-204.0,311.3,35.2,26.9,27.2,-1.297,"",""],[266.9,77.0,169.6,84.9,6.8,1.591,"","SBB Depot G"],[-80.4,341.2,48.5,37.2,23.8,0.233,"","Iselihof"],[3.8,379.5,132.7,29.8,23.8,1.815,"",""],[-226.0,93.9,52.6,29.9,126.0,-0.123,"#7ac2b4","Prime Tower"],[-150.5,40.5,15.9,9.9,5.5,2.949,"",""],[219.9,99.6,31.3,11.4,34.0,1.591,"",""],[28.1,51.4,35.9,12.1,9,-0.005,"",""],[29.3,104.1,13.7,11.8,6.8,-0.036,"",""],[49.6,80.6,59.7,15.8,8.0,0.025,"lightsteelblue","Yonex Badminton Halle"],[-93.6,31.1,21.5,20.8,6.8,-3.136,"","Brockenhaus"],[-95.7,68.1,32.4,13.9,9,-0.215,"",""],[-17.7,99.5,20.6,15.8,3.4,-0.03,"",""],[6.3,93.8,33.1,17.9,9,-0.001,"",""],[-131.9,59.1,42.9,22.5,6.8,-0.196,"",""],[102.7,303.0,52.6,34.8,13,1.811,"","Energiezentrale Josefstrasse"],[2.3,290.6,99.8,22.3,13,0.217,"",""],[-82.5,284.6,40.7,14.6,9,0.223,"",""],[-111.9,266.0,11.2,10.7,17.0,-1.349,"",""],[-47.3,267.9,37.5,24.6,26.2,1.812,"","Zentralwäscherei Zurich"],[182.6,247.0,14.1,8.4,6.8,-2.941,"#745",""],[210.4,279.7,17.6,8.4,3.4,1.778,"","Pétanque Club Zürich"],[197.0,158.1,48.5,14.5,20.4,1.684,"",""],[119.6,131.2,75.6,18.7,20.4,0.327,"",""],[-70.1,220.6,37.2,15.1,5.5,1.788,"",""],[1.7,204.9,37.7,15.5,5.5,1.783,"",""],[-244.8,218.0,35.6,29.6,17.0,0.293,"",""],[-285.0,157.7,74.2,51.1,13,-1.354,"",""],[-210.8,252.9,73.8,18.8,27.2,1.841,"","Parkhaus Pfingstweid"],[-125.1,35.4,12.4,5.8,5.5,1.349,"",""],[-166.4,48.1,40.4,5.9,5.5,-2.913,"",""],[-138.1,-2.8,86.1,23.8,13,-1.55,"",""],[-257.6,-1.1,76.0,23.7,13,-1.555,"",""],[-55.9,104.0,12.6,6.0,30.6,-1.575,"","Freitag Flagship Store"],[197.7,-114.5,25.9,8.4,6.8,1.594,"","Stellwerk 8"],[317.1,126.4,51.4,8.6,10.2,1.592,"",""],[165.8,18.6,57.7,9.6,9,-1.499,"",""],[-211.4,149.0,33.7,29.5,25.0,-2.906,"#ffffff","Cubus"],[-265.1,105.6,55.4,12.7,9,0.878,"","Diagonal"],[-300.5,54.0,92.1,42.2,25.0,-1.549,"#222222","Platform"],[28.8,81.1,17.5,10.5,5.5,0.003,"",""],[-56.5,38.8,22.6,13.5,9,-3.132,"",""],[-154.1,97.6,13.2,2.6,5.5,-0.028,"",""],[-99.8,87.0,14.5,4.3,5.5,-1.787,"",""],[-60.6,77.9,23.9,12.3,9,0.004,"","Gerolds Markt"],[-37.9,103.4,12.4,11.4,6.8,1.582,"",""],[-48.7,86.0,15.2,9.1,5.5,3.123,"","Braschler‘s Bar"],[-97.3,104.2,25.8,10.2,3.4,1.553,"","blankTon GmbH"],[-168.2,-223.1,37.2,34.2,9,-1.153,"",""],[-212.9,-203.4,50.6,31.0,13,1.985,"",""],[-300.3,242.3,61.0,60.4,23.8,-1.301,"","Prime 2"],[-240.1,235.9,25.0,4.7,5.5,1.857,"",""],[-88.0,260.1,15.1,8.0,5.5,-1.354,"",""],[-104.9,296.1,10.4,9.3,17.0,-1.345,"",""],[-66.4,253.7,11.2,5.4,5.5,-1.359,"",""],[-102.4,306.8,12.7,10.3,17.0,-2.91,"",""],[-109.4,277.1,11.4,10.3,17.0,0.235,"",""],[-107.0,287.1,10.4,9.2,17.0,1.796,"",""],[11.7,71.4,13.6,2.9,5.5,-1.557,"",""],[-34.0,85.2,23.2,19.3,9,-3.131,"",""],[-147.8,104.2,10.2,9.1,3.4,1.552,"",""],[77.8,100.2,15.5,5.9,5.5,1.676,"",""],[89.8,169.9,15.2,8.1,6.8,-1.279,"",""],[137.5,263.3,13.4,8.3,6.8,-0.934,"",""],[79.3,48.3,17.9,8.1,6.8,1.431,"",""],[157.1,286.8,13.2,8.3,6.8,-0.816,"",""],[80.6,131.3,16.4,8.2,6.8,-1.42,"",""],[-131.8,88.8,13.8,11.7,5.5,2.946,"",""],[125.9,246.8,13.6,8.4,6.8,-1.002,"",""],[77.0,77.9,17.5,8.2,6.8,1.536,"",""],[131.5,255.2,13.5,8.3,6.8,-0.965,"",""],[115.3,229.5,13.8,8.3,6.8,-1.073,"",""],[120.5,238.1,13.7,8.3,6.8,2.107,"",""],[86.8,160.2,15.4,8.0,6.8,1.812,"",""],[96.1,188.5,14.7,8.1,6.8,-1.227,"",""],[78.1,111.6,16.9,8.0,6.8,-1.495,"",""],[110.5,220.5,14.1,8.2,6.8,-1.106,"",""],[92.8,179.2,15.1,8.2,6.8,1.882,"",""],[150.3,279.0,13.5,8.3,6.8,2.275,"",""],[84.6,150.6,15.9,8.0,6.8,1.779,"",""],[77.5,67.9,17.6,8.2,6.8,-1.64,"",""],[82.5,141.0,16.2,8.1,6.8,1.746,"",""],[78.2,58.1,17.8,8.2,6.8,-1.665,"",""],[77.4,89.2,18.0,6.5,5.5,-1.471,"",""],[143.8,271.3,13.5,8.3,6.8,-0.897,"",""],[163.9,294.1,12.0,7.3,5.5,-0.817,"",""],[-87.4,73.2,26.1,10.0,9,-3.119,"",""],[-63.1,312.4,81.7,2.9,5.5,0.231,"",""],[138.4,25.6,22.9,5.6,5.5,1.643,"",""],[-193.5,-22.0,71.1,4.6,9,-2.91,"",""],[-300.8,115.9,37.6,36.3,13,1.742,"","Lichthalle Maag"],[-282.3,192.8,71.8,12.5,9,1.788,"",""],[-226.7,-195.2,14.9,5.2,5.5,-1.109,"",""],[-177.2,306.0,24.5,16.2,3.4,-2.872,"",""],[-160.5,300.1,29.7,19.9,27.2,0.232,"",""],[0.9,-178.6,16.0,9.0,5.5,-1.158,"",""],[-229.8,-148.4,17.1,5.9,3.0,1.797,"",""],[-165.8,-179.1,50.8,25.5,10.2,1.976,"",""],[-216.6,-10.1,67.5,4.8,9,0.205,"",""],[-42.9,-220.5,55.0,26.4,3.4,-2.728,"",""],[-16.7,-232.0,54.8,18.8,9,0.413,"",""],[-181.1,292.1,16.5,3.8,5.5,-1.301,"",""],[-191.9,-234.8,72.3,4.9,9,1.983,"",""],[15.3,248.5,17.9,9.1,6.8,0.217,"",""],[-67.4,-181.9,11.5,4.8,5.5,1.978,"",""],[-78.1,-235.9,11.5,4.8,5.5,1.978,"",""],[-86.2,-223.4,11.5,4.8,5.5,-1.163,"",""],[-99.3,-226.4,11.5,4.8,5.5,1.979,"",""],[-107.1,-214.3,11.5,4.8,5.5,1.978,"",""],[-120.4,-217.4,11.5,4.8,5.5,1.978,"",""],[-133.3,-203.0,11.5,4.8,5.5,1.978,"",""],[-35.4,316.8,71.5,40.3,26.2,-2.894,"","Zentralwäscherei Zurich"],[125.3,363.8,77.2,60.0,13,-1.303,"","Bürogebäude Josef"],[-42.2,175.5,148.4,74.8,18.0,1.782,"",""]],"gl":[[0,[[100.3,-6.6],[80.7,-6.7],[72.9,-6.8],[63.8,-7.2],[56.4,-7.7],[50.0,-8.1],[43.5,-8.7],[36.5,-9.3],[15.5,-11.8],[-8.6,-14.7],[-17.0,-15.7],[-28.1,-16.9],[-39.3,-17.8],[-45.4,-18.2],[-54.3,-18.8],[-63.4,-19.2]]],[0,[[100.3,-6.6],[80.7,-6.4],[62.9,-6.5],[48.0,-6.8],[36.0,-7.0],[23.7,-7.5],[-24.3,-9.4],[-54.5,-9.6],[-177.0,-6.9]]],[1,[[77.6,25.2],[76.9,29.2],[75.4,38.7],[74.4,45.9],[73.7,52.4],[72.6,66.1],[72.2,77.4],[72.4,92.2],[73.1,104.1],[74.4,118.5],[76.0,129.7],[78.8,144.8],[81.7,157.0],[84.7,167.6],[88.1,178.6],[93.6,193.2],[99.2,206.4],[114.6,236.9],[133.7,265.1],[150.7,286.0],[166.0,302.9],[270.5,411.9],[284.4,427.6],[306.4,453.9],[324.6,480.7],[337.6,502.5],[345.8,519.1],[352.0,533.4],[356.8,547.8],[361.3,562.3],[365.2,577.0]]],[0,[[-205.0,-41.0],[-227.8,-40.3],[-237.6,-40.3],[-245.8,-40.4],[-256.7,-40.7],[-268.7,-40.9],[-275.5,-40.9],[-281.8,-40.8],[-383.7,-38.5]]],[0,[[-272.0,-136.4],[-472.0,-131.9]]],[0,[[-70.7,-148.2],[-82.9,-146.2],[-94.4,-144.4],[-106.8,-142.9],[-122.8,-141.5],[-134.2,-140.6],[-143.2,-140.0],[-156.1,-139.4],[-175.0,-138.6],[-250.1,-136.9],[-272.0,-136.4]]],[0,[[-176.8,2.9],[-24.2,-0.4],[0.3,-1.0],[24.9,-1.6],[112.1,-2.9]]],[0,[[-63.9,-23.9],[-53.5,-23.4],[-45.4,-22.9],[-37.5,-22.4],[-28.1,-21.5],[-15.6,-20.3],[-11.8,-19.9],[23.0,-15.6],[34.5,-14.3],[46.4,-13.2],[58.8,-12.3],[70.1,-11.7],[82.2,-11.4],[117.0,-11.5],[310.9,-14.5],[340.5,-15.5],[364.8,-17.4],[382.5,-18.9],[400.1,-20.8],[420.3,-23.4],[432.6,-25.2],[446.9,-27.5],[463.3,-30.4],[472.6,-32.3],[496.1,-37.2],[508.1,-39.9],[521.0,-43.1],[554.4,-52.2],[573.1,-57.9],[585.9,-62.0],[603.4,-67.7]]],[0,[[-64.0,-27.7],[-54.0,-27.3],[-45.6,-26.8],[-35.5,-26.0],[-22.2,-24.9],[-15.2,-24.0],[23.2,-19.4],[36.4,-17.9],[55.7,-16.3],[69.3,-15.5],[83.8,-15.1],[117.0,-15.2],[310.5,-18.3],[340.3,-19.4],[364.7,-21.2],[382.1,-22.7],[399.6,-24.6],[419.9,-27.2],[432.1,-28.9],[445.1,-31.0],[462.8,-34.2],[471.8,-36.0],[483.9,-38.4],[495.5,-40.9],[507.7,-43.8],[520.0,-46.8],[554.0,-56.5],[572.4,-62.3],[606.8,-73.7]]],[0,[[-238.1,-86.9],[-227.6,-87.4],[3.7,-92.5],[10.6,-92.7]]],[0,[[-298.9,-85.5],[-238.1,-86.9]]],[0,[[-180.2,-73.6],[-174.0,-72.9],[-143.7,-69.8]]],[0,[[-611.9,-70.4],[-603.8,-69.9],[-596.3,-69.6],[-592.4,-69.6],[-588.3,-69.7],[-565.6,-70.5],[-246.8,-77.8],[-239.1,-77.9],[-230.2,-77.9],[-215.7,-77.2]]],[0,[[-263.0,-81.9],[-215.7,-77.2]]],[0,[[-578.9,-67.1],[-571.6,-66.6],[-567.2,-66.4],[-562.0,-66.3],[-555.6,-66.3],[-205.4,-74.2],[-197.9,-74.4],[-191.0,-74.3],[-180.2,-73.6]]],[0,[[-237.8,-82.4],[-187.7,-83.7],[-16.9,-87.6],[-9.0,-87.7]]],[0,[[-687.3,-78.2],[-679.8,-77.6],[-672.0,-77.4],[-663.3,-77.4],[-553.5,-79.8],[-298.9,-85.5]]],[0,[[-298.9,-85.5],[-263.0,-81.9]]],[0,[[-215.7,-77.2],[-180.2,-73.6]]],[0,[[257.3,-312.1],[252.5,-302.5],[248.6,-294.5],[243.5,-285.1],[239.4,-277.8],[234.7,-270.5],[230.4,-264.5],[224.8,-257.1],[218.5,-249.3],[212.2,-242.2],[205.9,-235.5],[198.7,-228.4],[190.3,-220.3],[180.0,-211.6],[169.0,-202.8],[150.2,-189.4],[130.6,-177.1],[121.1,-171.8],[108.4,-164.9],[93.8,-157.7],[80.4,-151.8],[63.3,-144.5],[38.1,-136.1],[14.6,-129.7],[-11.7,-124.4],[-38.5,-121.0],[-77.8,-118.1],[-237.7,-114.5],[-248.3,-114.1],[-268.3,-113.4],[-283.2,-112.4],[-298.6,-111.3],[-315.9,-110.0],[-329.3,-108.8],[-338.7,-108.2],[-352.9,-107.4],[-371.8,-106.8],[-462.8,-104.7],[-520.0,-103.4],[-547.7,-102.7],[-580.3,-102.0]]],[0,[[-176.0,-94.3],[-113.8,-102.7]]],[0,[[-578.9,-67.1],[-542.8,-63.3],[-535.8,-62.8],[-529.2,-62.6],[-521.4,-62.5],[-174.1,-70.5],[-169.6,-70.6],[-160.6,-70.6],[-156.3,-70.6],[-152.2,-70.4],[-143.7,-69.8]]],[0,[[-238.1,-86.9],[-228.3,-87.9],[-227.6,-87.9],[-221.4,-88.4],[-214.0,-89.3],[-176.0,-94.3]]],[0,[[-237.8,-82.4],[-227.1,-82.4],[-219.2,-82.0],[-197.2,-80.0]]],[0,[[-719.1,-80.9],[-685.0,-81.8],[-663.9,-82.3],[-356.4,-89.2],[-346.7,-89.3],[-338.7,-89.2],[-330.7,-88.7],[-298.9,-85.5]]],[0,[[-651.3,-74.5],[-645.7,-74.0],[-638.6,-73.7],[-627.9,-73.6],[-263.0,-81.9]]],[0,[[-197.2,-80.0],[-156.5,-76.5],[-149.6,-76.1],[-144.2,-75.9],[-139.1,-75.9],[-50.4,-77.9],[-43.2,-78.1]]],[0,[[-263.0,-81.9],[-237.8,-82.4]]],[0,[[-197.2,-80.0],[-187.5,-79.5],[-178.5,-79.3],[-168.0,-79.6],[-149.5,-80.1],[-29.3,-82.8],[-22.7,-83.0]]],[0,[[-281.7,-47.5],[-238.0,-48.5]]],[0,[[-238.0,-48.5],[-194.0,-49.5],[-186.4,-50.0],[-179.8,-50.6],[-171.7,-51.7],[-139.1,-56.9]]],[0,[[-762.4,-69.8],[-751.5,-67.5],[-742.4,-66.1],[-716.6,-63.4],[-703.3,-61.2],[-674.9,-55.2],[-662.4,-53.0],[-647.7,-51.5],[-634.7,-51.0],[-480.3,-54.5],[-464.5,-54.5],[-447.9,-54.3],[-423.8,-53.9],[-406.3,-53.7],[-133.2,-59.9]]],[0,[[-802.2,-77.5],[-763.7,-73.3],[-759.4,-72.9],[-716.4,-68.0],[-706.3,-66.4],[-697.9,-64.9],[-669.4,-58.6],[-658.3,-56.9],[-644.7,-55.8],[-633.7,-55.4],[-445.9,-59.7],[-426.6,-59.9],[-413.4,-59.7],[-385.9,-59.2],[-370.0,-59.1],[-348.2,-59.5],[-197.4,-62.9],[-190.0,-63.0],[-183.6,-63.0],[-175.5,-62.6],[-153.3,-60.6],[-147.6,-60.1],[-142.3,-59.9],[-133.2,-59.9]]],[0,[[-281.7,-47.5],[-274.5,-47.5],[-267.1,-47.2],[-261.1,-46.7],[-255.0,-46.0],[-205.0,-41.0]]],[0,[[-205.0,-41.0],[-184.9,-41.2],[-176.1,-41.4],[-172.5,-41.5],[-168.8,-41.7],[-162.3,-42.1],[-159.2,-42.4],[-155.8,-42.9],[-152.2,-43.3],[-147.2,-44.1],[-141.6,-45.2],[-134.6,-46.9],[-113.9,-52.3]]],[0,[[-205.0,-41.0],[-165.3,-36.8],[-139.7,-34.1],[-132.3,-33.4],[-128.5,-33.2],[-125.3,-33.0],[-122.2,-32.9],[-115.0,-32.9]]],[0,[[-731.5,-62.6],[-667.3,-48.2],[-652.7,-45.7],[-638.0,-44.4],[-623.0,-44.1],[-195.0,-53.9],[-163.9,-54.9],[-139.1,-56.9]]],[0,[[-215.6,-30.7],[-206.1,-31.4],[-197.3,-32.3],[-188.8,-33.5],[-165.3,-36.8],[-152.0,-38.7]]],[0,[[-506.3,-42.6],[-281.7,-47.5]]],[0,[[-139.1,-56.9],[-102.9,-62.0]]],[0,[[-238.0,-48.5],[-193.3,-46.8],[-182.3,-46.2],[-174.5,-45.8],[-163.1,-46.0],[-155.0,-46.6],[-149.1,-47.2],[-113.9,-52.3]]],[0,[[-133.2,-59.9],[-122.7,-60.2],[-119.0,-60.4],[-114.8,-60.7],[-110.5,-61.1],[-102.9,-62.0]]],[0,[[-215.6,-30.7],[-115.0,-32.9]]],[0,[[-695.7,-1.5],[-688.1,-2.7],[-683.4,-3.5],[-678.7,-4.5],[-671.8,-6.3],[-664.1,-8.6],[-656.8,-10.6],[-650.0,-12.1],[-643.8,-13.3],[-637.4,-14.3],[-630.8,-15.1],[-622.3,-15.8],[-613.1,-16.8],[-605.0,-17.9],[-596.0,-19.5],[-588.3,-20.7],[-581.4,-21.5],[-571.4,-22.3],[-546.4,-24.0],[-529.7,-25.4],[-513.2,-27.2],[-497.4,-28.6],[-462.7,-30.7],[-458.8,-30.8],[-313.0,-34.3],[-308.2,-34.3],[-301.5,-34.2],[-297.7,-34.1],[-294.2,-33.9],[-290.1,-33.5],[-286.6,-33.2],[-280.5,-32.4],[-274.2,-31.7],[-267.5,-30.9],[-262.5,-30.5],[-258.5,-30.3],[-254.4,-30.1],[-245.8,-30.0]]],[0,[[-695.7,-1.5],[-662.7,-5.8],[-646.1,-7.9],[-631.1,-9.3],[-495.8,-22.0],[-470.1,-24.0],[-454.2,-25.0],[-434.7,-25.8],[-415.2,-26.2],[-245.8,-30.0]]],[0,[[-245.8,-30.0],[-215.6,-30.7]]],[0,[[-471.4,21.4],[-314.3,17.5]]],[0,[[-614.8,32.1],[-599.6,29.4],[-552.3,21.2],[-545.0,20.1],[-536.7,19.2],[-529.3,18.5],[-520.4,18.1],[-510.5,17.6],[-375.1,14.6],[-368.0,14.4],[-362.1,14.6],[-358.9,14.8],[-355.7,15.0],[-340.2,16.4],[-331.5,17.0],[-324.1,17.3],[-314.3,17.5]]],[0,[[-12.1,6.7],[22.3,2.7],[33.6,1.6],[44.6,0.5],[59.0,-0.7],[70.6,-1.3],[81.0,-1.9],[95.6,-2.6],[112.1,-2.9]]],[0,[[-185.0,17.8],[-166.3,18.1],[-157.1,18.2],[-147.6,18.2],[-135.7,18.0],[-99.8,17.2],[-38.4,15.7]]],[0,[[-383.4,9.8],[-367.2,10.2],[-329.1,11.3],[-301.2,12.4],[-287.8,12.9],[-274.6,13.2],[-217.7,13.2],[-176.1,12.8],[-103.4,12.2],[-92.2,12.0],[-78.7,11.5],[-65.7,11.0],[-52.2,10.1],[-38.9,9.2],[-28.7,8.3],[-12.1,6.7]]],[0,[[-314.3,17.5],[-303.7,17.4],[-293.2,17.4],[-271.9,17.5],[-247.9,17.5],[-214.3,17.3],[-185.0,17.8]]],[1,[[150.5,-119.5],[142.6,-110.7],[135.0,-101.2],[127.5,-91.1],[120.9,-81.4],[114.4,-71.1],[108.6,-61.2],[103.3,-50.8],[100.7,-45.4],[98.3,-40.0],[95.2,-33.1],[92.4,-26.0],[90.2,-20.3],[87.9,-13.8],[85.8,-7.2],[84.2,-2.2],[82.5,3.5],[80.4,11.9],[78.8,18.9],[77.6,25.2]]],[1,[[124.8,-80.5],[130.8,-89.3],[134.2,-94.1]]],[1,[[79.1,39.2],[80.5,29.7],[82.5,19.6],[84.7,10.2],[86.1,4.7],[87.8,-1.0],[89.4,-6.3],[91.5,-12.5],[93.8,-18.9],[95.9,-24.6],[98.8,-31.8],[101.8,-38.7],[104.1,-43.8],[106.7,-49.2],[111.8,-59.6],[124.8,-80.5]]],[1,[[368.7,576.8],[364.5,561.2],[359.9,546.8],[354.3,531.6],[347.9,517.5],[340.4,501.2],[327.6,478.9],[308.9,451.4],[287.1,425.3],[272.4,408.7],[167.8,299.5],[153.7,283.9],[136.6,263.0],[117.8,235.0],[103.0,204.8],[97.6,191.8],[92.3,177.3],[89.0,166.8],[86.1,156.1],[83.1,144.2],[80.1,129.1],[78.5,118.5],[76.9,103.7],[76.2,92.1],[76.0,77.4],[76.4,66.5],[77.4,53.0],[78.1,46.5],[79.1,39.2]]],[1,[[124.8,-80.5],[112.6,-62.4],[106.0,-49.5],[103.1,-44.3],[100.3,-38.9],[97.2,-32.5],[93.8,-25.4],[91.4,-19.8],[88.8,-13.4],[86.5,-7.0],[84.8,-2.1],[82.9,3.7],[80.6,12.1],[78.9,19.0],[77.6,25.2]]],[1,[[134.2,-94.1],[138.4,-99.5],[142.7,-104.9],[146.5,-109.5],[149.3,-112.6],[153.8,-117.6],[156.5,-120.4],[161.6,-125.8],[166.2,-130.2],[170.6,-134.1]]],[1,[[79.1,39.2],[80.7,29.7],[82.8,19.7],[85.3,10.4],[86.9,4.9],[88.8,-0.7],[90.7,-5.8],[93.0,-12.0],[95.5,-18.0],[97.9,-23.7],[101.2,-30.7],[105.3,-38.7],[109.1,-45.9],[113.9,-54.3],[118.4,-61.7],[123.3,-69.4],[128.8,-77.4],[136.0,-87.2],[140.5,-92.8],[145.0,-98.3],[150.7,-105.0],[156.5,-111.2],[162.2,-116.9],[167.3,-121.9],[173.8,-127.8],[181.5,-134.3]]],[1,[[164.5,-134.0],[157.5,-126.9],[150.5,-119.5]]],[1,[[173.0,-134.2],[167.4,-129.4],[162.6,-125.1],[157.1,-119.9],[154.2,-117.1],[149.6,-112.3],[146.8,-109.3],[142.9,-104.8],[138.5,-99.5],[134.2,-94.1]]],[0,[[-73.1,-58.3],[-33.4,-63.9]]],[0,[[183.6,-121.6],[199.2,-122.7],[202.4,-123.0]]],[0,[[-113.9,-52.3],[-93.4,-55.3],[-73.1,-58.3]]],[0,[[-176.0,-94.3],[-112.9,-95.8]]],[0,[[200.1,-124.8],[205.2,-126.1],[210.6,-127.5],[217.0,-129.4],[221.9,-130.9],[227.6,-133.0],[237.7,-136.4],[244.9,-138.5],[250.5,-139.8],[256.0,-140.8],[264.2,-141.9],[269.0,-142.2],[271.1,-142.4]]],[0,[[-152.0,-38.7],[-145.0,-40.0],[-139.2,-41.2],[-128.6,-43.9],[-121.1,-45.8]]],[0,[[125.4,-141.5],[138.1,-148.3]]],[0,[[210.0,-126.9],[219.2,-128.5],[224.7,-129.3],[229.4,-129.8],[235.6,-130.4],[242.1,-131.0],[250.4,-131.6],[257.6,-131.9],[264.5,-132.3],[269.3,-132.5],[271.3,-132.6]]],[0,[[138.1,-148.3],[158.6,-161.7],[172.7,-171.5],[194.9,-185.7]]],[0,[[-143.7,-69.8],[-106.5,-66.2],[-99.9,-65.8],[-93.9,-65.6],[-90.1,-65.5],[-86.7,-65.6],[-80.2,-65.9],[-74.5,-66.3],[-66.3,-67.3]]],[0,[[-44.1,-70.4],[-20.7,-73.9],[-3.4,-76.4]]],[0,[[-113.9,-52.3],[-65.7,-64.9]]],[0,[[136.7,-117.5],[164.9,-122.8],[169.8,-123.7],[174.3,-124.8],[178.5,-125.9],[182.7,-127.2],[184.8,-127.9],[186.9,-128.6]]],[0,[[120.6,-89.5],[170.2,-96.2]]],[0,[[-66.3,-67.3],[-44.1,-70.4]]],[0,[[196.1,-132.1],[225.1,-142.2],[237.9,-146.5],[250.1,-149.1],[257.6,-150.2],[265.3,-151.2],[268.7,-151.5],[270.9,-151.6]]],[0,[[18.0,-82.0],[48.4,-89.8],[53.3,-91.1],[59.0,-92.8],[64.6,-94.6],[69.0,-96.0],[73.1,-97.6],[86.6,-103.1],[93.4,-105.8],[100.9,-108.5]]],[0,[[113.0,-88.5],[116.1,-89.0],[120.6,-89.5]]],[0,[[-3.4,-76.4],[-20.3,-72.0],[-73.1,-58.3]]],[0,[[36.3,-82.1],[53.9,-86.7],[62.1,-89.0],[71.7,-92.1],[80.2,-95.2],[86.8,-98.0],[95.0,-101.3],[105.4,-104.9]]],[0,[[202.4,-123.0],[209.5,-123.1],[216.6,-123.2],[223.2,-122.9],[233.3,-122.3],[244.0,-121.6]]],[0,[[273.1,-109.1],[263.6,-108.5],[257.1,-107.8],[249.4,-106.9],[210.5,-101.6]]],[0,[[186.9,-128.6],[193.7,-131.3],[199.4,-133.8],[204.8,-136.1],[211.6,-139.5]]],[0,[[-33.4,-63.9],[-18.8,-66.1],[5.0,-69.5],[14.1,-70.9],[25.1,-72.6],[34.7,-74.3],[44.7,-76.4],[60.8,-80.4],[67.4,-81.8],[73.5,-83.0],[82.1,-84.4],[113.0,-88.5]]],[0,[[200.1,-124.8],[210.0,-126.9]]],[0,[[-152.0,-38.7],[-113.1,-44.4],[-106.1,-45.5],[-100.0,-46.8],[-95.6,-47.8],[-89.6,-49.4],[-33.4,-63.9]]],[0,[[138.1,-148.3],[161.5,-161.9],[174.8,-169.8],[190.5,-179.0],[207.2,-188.2],[222.7,-196.0],[234.0,-201.1]]],[0,[[170.2,-96.2],[137.1,-95.6],[119.1,-94.1]]],[0,[[-102.9,-62.0],[-66.3,-67.3]]],[0,[[186.9,-128.6],[196.1,-132.1]]],[0,[[-112.9,-95.8],[-88.6,-96.6],[-63.6,-97.7],[-56.2,-98.3],[-48.1,-99.0],[-39.0,-99.9],[-30.5,-100.9],[-20.7,-102.0],[-2.4,-104.6],[8.9,-106.4],[22.1,-108.9],[34.8,-111.6],[47.2,-114.7],[59.2,-118.2],[69.8,-121.7],[80.0,-125.3],[92.8,-130.2],[99.9,-133.4],[107.3,-136.8],[121.8,-143.7],[143.9,-156.1],[194.9,-185.7]]],[0,[[210.0,-126.9],[246.8,-134.7],[257.5,-136.2],[264.5,-137.0],[269.2,-137.3],[271.2,-137.5]]],[0,[[-3.4,-76.4],[36.3,-82.1]]],[0,[[183.6,-121.6],[199.0,-124.6],[200.1,-124.8]]],[0,[[-73.1,-58.3],[-121.1,-45.8]]],[0,[[136.7,-117.5],[144.5,-118.6],[148.5,-119.1],[152.8,-119.6],[183.6,-121.6]]],[0,[[-112.9,-95.8],[-76.6,-96.2],[-50.0,-96.7],[-37.4,-97.3],[-24.5,-98.0],[-12.6,-99.2],[0.1,-100.7],[16.0,-103.4],[31.3,-106.5],[42.2,-109.2],[53.6,-112.0],[64.6,-115.7],[75.7,-119.6],[86.2,-123.4],[94.0,-126.6],[101.1,-129.7],[109.0,-133.2],[125.4,-141.5]]],[0,[[157.4,-99.3],[177.5,-101.1],[210.5,-101.6]]],[0,[[-65.7,-64.9],[-44.1,-70.4]]],[0,[[18.0,-82.0],[12.6,-80.6],[-3.4,-76.4]]],[0,[[196.1,-132.1],[205.4,-134.9],[214.8,-137.3],[225.1,-139.8],[235.9,-142.0],[244.3,-143.5],[252.8,-144.9],[262.0,-146.0],[266.4,-146.5],[268.9,-146.7],[271.0,-146.9]]],[0,[[-33.4,-63.9],[-19.2,-67.6],[36.3,-82.1]]],[0,[[-121.1,-45.8],[-110.2,-49.0],[-103.4,-51.4],[-93.4,-55.3],[-84.9,-58.8],[-76.2,-61.7],[-65.7,-64.9]]],[0,[[339.3,-115.1],[236.4,-112.4],[227.2,-112.3]]],[0,[[157.4,-99.3],[194.7,-104.2],[203.9,-105.5],[211.5,-106.4],[218.0,-107.1],[225.3,-107.7],[234.7,-108.1],[273.1,-109.1]]],[0,[[210.5,-101.6],[170.2,-96.2]]],[0,[[36.3,-82.1],[88.3,-89.9],[115.5,-93.5],[119.1,-94.1],[157.4,-99.3]]],[0,[[202.4,-123.0],[269.5,-127.4],[271.5,-127.6]]],[0,[[273.1,-109.1],[281.0,-109.2]]],[0,[[-44.1,-70.4],[-21.4,-76.4],[-11.4,-79.4],[7.3,-86.4],[19.9,-91.5],[26.7,-94.4],[38.6,-99.5],[52.5,-105.6],[66.5,-112.0],[88.6,-122.6],[100.9,-128.7],[125.4,-141.5]]],[0,[[769.0,-150.2],[737.0,-149.4],[701.3,-150.3],[689.2,-151.5],[678.3,-152.9],[667.3,-154.7],[656.6,-156.9],[647.6,-159.2],[637.0,-162.1],[626.2,-165.6],[611.0,-171.2],[599.1,-176.1],[587.2,-181.3],[571.1,-188.5],[554.9,-195.9],[542.9,-201.3],[533.4,-205.2],[523.7,-209.2],[514.6,-212.7],[507.7,-215.1],[500.6,-217.5],[480.9,-223.0],[471.0,-225.2],[458.8,-227.5],[447.6,-229.2],[436.2,-230.4],[426.0,-231.1],[415.8,-231.3],[406.2,-231.4],[395.9,-231.0],[384.4,-230.2],[373.1,-229.0],[362.1,-227.4],[349.6,-225.1],[340.9,-223.3],[330.5,-220.6],[317.5,-217.1],[304.9,-213.3],[290.4,-208.5],[274.6,-202.4],[259.1,-195.8],[246.1,-189.6],[232.9,-182.8],[223.1,-177.4],[212.7,-171.2],[202.8,-164.8],[192.7,-157.6],[183.7,-150.7],[173.2,-141.8],[164.5,-134.0]]],[0,[[181.5,-134.3],[187.0,-138.7],[192.5,-142.9],[198.6,-147.3],[209.2,-154.3],[217.3,-159.4],[221.4,-161.7],[225.7,-164.0],[234.1,-168.5],[245.3,-173.8],[257.5,-178.9],[266.8,-182.4],[275.9,-185.5],[283.8,-188.0],[292.8,-190.5],[299.4,-192.2],[310.7,-194.7],[318.1,-196.1],[326.1,-197.4],[333.8,-198.5],[341.8,-199.5],[347.1,-199.9],[352.5,-200.4],[363.5,-200.9],[370.0,-201.1],[376.7,-201.0],[382.3,-200.8],[388.5,-200.5],[395.4,-200.0],[403.0,-199.2],[411.6,-198.2],[419.7,-196.9],[428.5,-195.2],[437.5,-193.3],[447.3,-190.7],[457.3,-187.8],[464.6,-185.5],[475.5,-181.8],[486.0,-178.1],[497.4,-173.8],[519.1,-165.4],[569.2,-145.5],[576.8,-142.5],[584.6,-139.6],[592.6,-136.6],[600.4,-133.9],[606.0,-132.0],[611.2,-130.3],[617.6,-128.4],[623.7,-126.7],[629.6,-125.1],[635.9,-123.6],[642.4,-122.2],[647.9,-121.1],[655.5,-119.9],[661.5,-119.0],[667.5,-118.3],[675.2,-117.5],[682.0,-117.0],[688.3,-116.7],[695.5,-116.4],[707.4,-116.3],[713.2,-116.3],[719.3,-116.3],[771.4,-117.4]]],[0,[[734.7,-121.1],[708.1,-120.6],[693.0,-121.0],[686.3,-121.3],[679.0,-121.8],[672.5,-122.3],[660.4,-123.6],[652.7,-124.8],[645.6,-126.1],[641.0,-127.0],[637.6,-127.7],[632.3,-128.8],[624.8,-130.7],[618.2,-132.5],[611.8,-134.4],[606.3,-136.1],[600.2,-138.2],[593.1,-140.6],[585.8,-143.2],[578.7,-146.0],[560.1,-153.2],[520.7,-168.8],[499.3,-177.1],[487.0,-181.7],[476.1,-185.6],[466.1,-189.0],[458.0,-191.5],[448.1,-194.4],[438.3,-196.9],[429.4,-198.9],[420.7,-200.5],[412.0,-201.9],[403.4,-202.9],[395.3,-203.7],[387.8,-204.3],[382.0,-204.6],[375.9,-204.7],[370.1,-204.7],[363.5,-204.7],[352.1,-204.1],[346.7,-203.7],[341.5,-203.2],[332.9,-202.2],[325.3,-201.1],[317.5,-199.8],[310.2,-198.4],[298.0,-195.7],[292.2,-194.2],[283.1,-191.7],[273.8,-188.8],[264.8,-185.7],[255.5,-182.3],[243.3,-177.1],[233.3,-172.5],[223.8,-167.8],[214.7,-162.8],[206.3,-157.9],[195.0,-150.5],[191.5,-148.1],[183.9,-142.7],[173.0,-134.2]]],[0,[[170.6,-134.1],[181.8,-144.1],[192.1,-152.3],[203.9,-160.8],[214.6,-167.9],[226.0,-174.7]]],[0,[[173.0,-36.1],[208.5,-41.4]]],[0,[[-51.1,-34.1],[-15.7,-34.8],[183.4,-39.5],[191.5,-39.7],[199.1,-40.3],[208.5,-41.4]]],[0,[[14.0,-60.7],[21.9,-62.5],[29.0,-64.0],[36.7,-65.4],[110.5,-75.4],[114.6,-76.0]]],[0,[[134.1,-25.0],[165.7,-25.7]]],[0,[[94.3,-68.8],[103.3,-69.6],[111.8,-70.2],[133.3,-70.6],[261.6,-73.9],[304.6,-75.4],[474.2,-81.9],[484.0,-82.6],[494.4,-83.7]]],[0,[[-79.3,-36.5],[-58.2,-39.7],[-47.4,-41.3],[-40.7,-42.2],[-32.4,-43.0],[-25.2,-43.4],[254.2,-50.0],[263.7,-50.4],[272.3,-51.1],[279.4,-51.9]]],[0,[[274.8,-23.8],[284.0,-24.4],[291.1,-25.1],[298.7,-26.0],[444.9,-47.6],[467.5,-51.1],[492.4,-56.7],[519.5,-64.6],[563.1,-78.6],[570.7,-80.9],[578.2,-83.0],[586.8,-85.0],[595.2,-86.7],[628.2,-91.7]]],[0,[[-17.3,-32.0],[-8.8,-31.3],[-0.8,-31.1],[8.3,-31.0],[148.1,-34.2],[154.9,-34.6],[160.5,-34.9],[166.4,-35.4],[173.0,-36.1]]],[0,[[134.1,-25.0],[151.8,-24.5],[174.7,-22.6],[181.8,-22.2],[188.4,-22.0],[195.0,-22.0],[202.0,-22.1]]],[0,[[-16.4,-52.0],[14.0,-60.7]]],[0,[[54.1,-63.2],[64.7,-64.2],[77.7,-64.8],[127.7,-66.1],[261.6,-69.4],[306.3,-70.6],[442.9,-76.0]]],[0,[[-41.8,-44.8],[-33.5,-46.8],[-25.8,-48.4],[-17.0,-49.9],[-11.3,-50.8],[-5.1,-51.6],[2.7,-52.4],[10.7,-53.1],[17.8,-53.4],[260.9,-59.2],[325.6,-60.6],[334.5,-60.9],[342.7,-61.5],[350.8,-62.4]]],[0,[[134.6,-74.2],[193.5,-82.4],[201.3,-83.0],[209.9,-83.6],[429.8,-89.1],[547.2,-93.2],[559.3,-93.9],[571.9,-95.1]]],[0,[[9.4,-57.2],[21.1,-58.3],[33.2,-58.7],[123.8,-61.0],[261.4,-64.3],[369.9,-67.1],[378.4,-67.4],[385.7,-67.9],[394.6,-69.0]]],[0,[[-82.2,-33.5],[-51.1,-34.1]]],[0,[[152.3,-91.3],[161.2,-91.2],[167.1,-90.9],[177.5,-90.2],[189.2,-89.1],[197.3,-88.5],[203.4,-88.2],[210.1,-88.2],[412.4,-93.2],[589.6,-99.3],[595.2,-99.5],[600.9,-99.9],[606.7,-100.5],[612.9,-101.2]]],[0,[[9.4,-57.2],[54.1,-63.2]]],[0,[[279.4,-51.9],[309.9,-56.4]]],[0,[[16.8,-28.4],[22.0,-28.0],[27.0,-27.7],[35.3,-27.5],[51.7,-27.6],[118.9,-29.0],[126.6,-29.6],[131.6,-30.1],[137.0,-30.7],[142.3,-31.5],[173.0,-36.1]]],[0,[[274.8,-23.8],[311.1,-24.6]]],[0,[[202.0,-22.1],[209.5,-22.5],[215.8,-23.0],[222.2,-23.7],[449.2,-57.7],[462.4,-59.9],[473.3,-62.0],[484.3,-64.3],[503.5,-69.1],[513.2,-72.0],[523.9,-75.3],[537.4,-79.6],[548.3,-82.7],[557.8,-85.4],[566.5,-87.6],[573.1,-89.1],[580.0,-90.5]]],[0,[[165.7,-25.7],[175.6,-26.3],[182.3,-27.1],[189.8,-27.9],[458.7,-68.1],[466.4,-69.4],[473.3,-70.8],[480.7,-72.7],[497.4,-77.4],[501.6,-78.4],[505.9,-79.3],[514.0,-80.8]]],[0,[[238.4,-22.9],[247.6,-23.5],[254.5,-24.2],[262.2,-25.1],[450.3,-53.0],[463.9,-55.3],[477.0,-57.9],[490.6,-61.0],[503.1,-64.3],[517.4,-68.4],[531.2,-72.7],[551.9,-79.5],[562.4,-82.7],[575.5,-86.4],[587.8,-89.8],[595.1,-91.7],[602.7,-93.5],[614.2,-95.5]]],[0,[[16.8,-28.4],[41.2,-25.8],[54.2,-24.6],[59.6,-24.2],[67.0,-23.8],[74.9,-23.7],[82.5,-23.6],[124.3,-24.7]]],[0,[[-82.2,-33.5],[-73.1,-34.1],[-64.9,-34.8],[-55.9,-35.9],[-47.1,-37.0],[-39.0,-37.9],[-31.3,-38.5],[-22.8,-39.0],[216.4,-45.0],[224.9,-45.1],[235.0,-45.8],[244.7,-46.8]]],[0,[[202.0,-22.1],[238.4,-22.9]]],[0,[[14.0,-60.7],[55.4,-72.6],[58.4,-73.7],[84.5,-82.7],[96.5,-85.5],[104.7,-87.2],[113.0,-88.5]]],[0,[[-79.3,-36.5],[-72.2,-37.9],[-64.5,-39.3],[-52.9,-41.8],[-41.8,-44.8]]],[0,[[309.9,-56.4],[299.6,-55.3],[291.7,-54.8],[283.1,-54.3],[252.3,-54.5],[159.6,-52.2],[151.4,-52.1]]],[0,[[-113.1,-32.9],[-82.2,-33.5]]],[0,[[54.1,-63.2],[94.3,-68.8]]],[0,[[244.7,-46.8],[279.4,-51.9]]],[0,[[-17.3,-32.0],[16.8,-28.4]]],[0,[[-113.1,-32.9],[-104.2,-33.5],[-97.6,-33.9],[-89.4,-34.9],[-79.3,-36.5]]],[0,[[311.1,-24.6],[317.6,-25.0],[323.2,-25.5],[330.7,-26.3],[336.5,-27.0],[454.3,-44.4],[480.0,-49.2],[505.9,-55.7],[531.8,-63.7],[576.8,-78.3],[595.2,-83.8],[610.9,-88.1],[618.9,-89.9],[628.2,-91.7]]],[0,[[124.3,-24.7],[130.3,-25.2],[136.4,-25.6],[143.5,-26.4],[172.9,-30.7],[207.6,-35.5],[478.6,-75.6],[504.0,-79.3]]],[0,[[-115.0,-32.9],[-113.1,-32.9]]],[0,[[124.3,-24.7],[134.1,-25.0]]],[0,[[210.5,-101.6],[411.4,-106.0],[590.2,-113.2],[598.1,-113.4],[606.1,-113.5],[610.8,-113.4],[615.3,-113.3],[623.8,-112.7]]],[0,[[-41.8,-44.8],[-17.4,-51.7],[-16.4,-52.0]]],[0,[[120.6,-89.5],[134.8,-90.9],[152.3,-91.3]]],[0,[[-16.4,-52.0],[-8.7,-54.1],[-1.2,-55.5],[9.4,-57.2]]],[0,[[152.3,-91.3],[412.0,-97.6],[592.9,-104.3],[610.7,-104.8],[653.9,-105.8]]],[0,[[238.4,-22.9],[274.8,-23.8]]],[0,[[170.2,-96.2],[411.7,-102.0],[581.2,-108.3],[595.0,-108.8],[608.8,-109.2],[636.3,-109.8],[659.8,-110.3]]],[0,[[94.3,-68.8],[134.6,-74.2]]],[0,[[165.7,-25.7],[195.4,-26.4],[203.4,-26.7],[209.7,-27.1],[216.0,-27.7],[222.3,-28.5],[452.4,-62.6],[459.9,-63.8],[466.5,-65.1],[472.1,-66.2],[478.6,-67.6],[485.8,-69.4],[493.5,-71.4],[510.0,-76.1],[521.3,-79.2],[529.4,-81.4],[536.8,-83.3],[542.4,-84.6],[547.4,-85.6],[552.5,-86.5]]],[0,[[208.5,-41.4],[244.7,-46.8]]],[0,[[-51.1,-34.1],[-43.9,-34.1],[-36.1,-33.8],[-28.8,-33.1],[-17.3,-32.0]]],[0,[[311.1,-24.6],[343.4,-25.3],[350.1,-25.6],[357.3,-26.0],[363.3,-26.6],[370.3,-27.5],[447.3,-38.9],[470.7,-43.0],[482.9,-45.4],[510.7,-52.5],[600.7,-81.4],[628.9,-89.9],[637.4,-92.2],[643.0,-93.6],[653.5,-95.5]]],[0,[[134.6,-74.2],[143.4,-75.1],[150.9,-75.6],[174.4,-76.2],[230.6,-77.5],[261.7,-78.3],[509.6,-87.4],[517.1,-87.7],[524.1,-88.3],[531.9,-89.2]]],[0,[[309.9,-56.4],[350.8,-62.4]]],[0,[[704.2,-91.7],[693.9,-89.7],[685.8,-87.9],[674.7,-85.2],[669.5,-83.8],[659.8,-81.2],[648.7,-77.9],[637.9,-74.5],[629.1,-71.6],[586.8,-57.3],[574.5,-53.4],[556.3,-47.8],[521.9,-38.5],[508.8,-35.2],[496.9,-32.5],[473.5,-27.6],[464.4,-25.8],[449.1,-23.0],[433.4,-20.6],[420.9,-18.7],[400.6,-16.1],[382.9,-14.2],[364.7,-12.5],[340.8,-11.0],[310.7,-9.8],[270.7,-9.2],[269.1,-9.1],[243.4,-8.7]]],[0,[[106.6,-6.7],[100.3,-6.6]]],[0,[[178.2,-4.0],[198.2,-4.9],[208.6,-5.9],[221.3,-7.6],[243.4,-8.7]]],[0,[[106.6,-6.7],[118.7,-6.6],[126.9,-6.3],[135.5,-5.7],[143.3,-4.9],[150.5,-4.5],[158.1,-4.1],[164.7,-4.0],[172.0,-4.0]]],[0,[[243.4,-8.7],[106.6,-6.7]]],[0,[[178.2,-4.0],[269.1,-5.5],[270.8,-5.5],[312.4,-6.1],[340.7,-7.1],[364.8,-8.8],[383.2,-10.5],[401.0,-12.5],[421.5,-15.0],[434.0,-16.8],[451.1,-19.5],[465.1,-22.1],[474.5,-24.0],[497.4,-28.8],[509.9,-31.6],[522.8,-34.8],[556.9,-44.0],[575.2,-49.7],[587.7,-53.6],[627.2,-67.0],[662.1,-78.0]]],[0,[[172.0,-4.0],[178.2,-4.0]]],[0,[[115.5,32.1],[124.3,32.2],[132.8,32.0],[141.7,31.5],[149.4,30.6],[156.3,29.5],[163.6,28.0],[167.0,27.1],[172.6,25.8],[179.2,24.5],[185.1,23.5],[191.0,22.9],[198.7,22.5],[253.3,21.3]]],[0,[[343.2,86.5],[286.7,87.8]]],[0,[[361.6,41.0],[166.8,45.5]]],[0,[[246.8,133.1],[241.1,131.2],[237.3,129.8],[233.2,128.1],[227.1,125.4],[221.5,122.7],[215.9,119.7],[211.0,116.7],[205.9,113.6],[200.2,109.8]]],[0,[[115.5,32.1],[112.2,32.0],[104.8,31.7],[96.0,31.0],[88.1,30.1]]],[0,[[132.7,58.5],[125.9,54.8],[118.9,51.4],[111.6,48.1]]],[0,[[85.7,38.6],[71.8,34.7],[63.2,32.0],[51.5,28.0],[46.6,26.4],[41.7,25.0],[36.9,23.8],[32.4,22.7],[28.7,21.9],[24.5,21.2],[20.7,20.6],[12.7,19.6]]],[0,[[253.3,21.3],[319.2,19.6],[332.3,18.9],[345.6,17.4],[352.4,16.5],[361.3,14.6],[368.6,12.9],[375.5,10.9],[382.6,8.7],[392.4,5.4],[398.2,3.5],[404.7,1.7],[414.3,-0.5]]],[0,[[343.0,51.8],[203.8,54.8]]],[0,[[101.8,32.3],[88.1,30.1]]],[0,[[128.2,50.9],[108.1,45.2],[96.9,42.0]]],[0,[[343.1,66.7],[204.2,70.0]]],[0,[[141.6,60.3],[111.6,48.1]]],[0,[[342.9,46.8],[203.7,50.0]]],[0,[[88.1,30.1],[60.7,25.0],[52.1,23.6],[41.8,22.5],[12.7,19.6]]],[0,[[343.1,81.5],[286.6,82.8]]],[0,[[362.0,36.0],[166.7,40.5]]],[0,[[137.7,53.6],[128.2,50.9]]],[0,[[85.7,38.6],[96.9,42.0]]],[0,[[343.1,71.6],[204.3,75.0]]],[0,[[343.0,56.7],[203.9,59.8]]],[0,[[343.0,61.7],[204.1,65.0]]],[0,[[130.0,48.5],[115.0,45.9],[110.5,45.2],[108.2,44.8],[105.7,44.2],[96.9,42.0]]],[0,[[200.2,109.8],[195.2,106.1],[190.4,102.3],[184.7,97.5],[176.9,90.7],[170.0,84.6],[165.6,81.0],[160.7,77.2],[155.0,72.8]]],[0,[[155.0,72.8],[151.3,70.2],[147.2,67.5],[141.1,63.6],[139.0,62.4],[132.7,58.5]]],[0,[[141.4,63.3],[132.7,58.5]]],[0,[[339.9,30.2],[288.0,31.9]]],[0,[[248.3,128.7],[244.6,127.5],[240.6,126.0],[231.6,122.5],[226.0,120.0],[220.6,117.4],[214.9,114.3],[209.4,111.1],[203.6,107.2],[184.5,93.4],[155.0,72.8]]],[0,[[111.6,48.1],[107.7,46.5],[106.4,46.0],[101.6,44.2],[85.7,38.6]]],[0,[[12.7,19.6],[4.8,18.7],[-10.8,17.1],[-24.4,16.0],[-30.5,15.8],[-38.4,15.7]]],[0,[[343.1,76.6],[286.5,77.6]]],[0,[[123.3,11.0],[131.0,10.5],[138.7,9.7],[153.4,7.9],[165.5,6.0],[175.1,4.7],[183.9,3.9],[195.3,3.2],[358.1,-0.4],[368.0,-0.7],[376.9,-1.1],[383.7,-1.4],[390.9,-1.9],[394.6,-2.3],[398.3,-2.7],[405.2,-3.6],[413.1,-4.9]]],[0,[[-8.3,15.0],[31.6,14.1],[42.9,13.8],[49.9,14.1],[56.8,14.5],[64.9,15.5],[75.4,17.4],[89.5,19.5],[94.2,20.2],[99.1,20.8],[105.5,21.2],[112.2,21.4],[117.7,21.3],[123.1,21.0],[131.0,20.4],[134.4,20.1]]],[0,[[-12.1,6.7],[-4.8,6.0],[-0.8,5.7],[6.5,5.2],[13.4,4.9],[21.5,4.7],[29.9,4.6],[35.7,4.7],[42.1,5.0],[50.0,5.6],[56.8,6.2],[79.5,9.0]]],[0,[[123.3,11.0],[217.3,8.7],[333.5,6.1],[341.7,5.7],[349.0,5.3],[355.6,4.8],[362.7,4.2],[368.2,3.5],[372.9,2.9],[380.3,1.7]]],[0,[[79.5,9.0],[98.9,10.9],[107.9,11.3],[116.3,11.2],[123.3,11.0]]],[0,[[208.4,15.0],[248.0,12.3],[318.8,10.8],[326.4,10.5],[334.8,9.9],[342.0,9.0],[348.5,8.0],[354.5,6.9],[380.3,1.7]]],[0,[[208.4,15.0],[215.5,14.8],[222.4,14.7],[232.3,15.0],[254.1,16.1],[269.0,16.3],[318.2,15.3],[327.9,14.9],[334.5,14.4],[341.0,13.7],[348.3,12.6],[356.2,11.1],[414.3,-0.5]]],[0,[[-8.3,15.0],[-0.2,14.5],[3.6,14.2],[7.1,13.9],[10.6,13.5],[14.4,12.9],[18.4,12.2],[26.8,10.8],[31.2,10.0],[36.0,9.4],[40.9,8.8],[48.1,8.3],[52.6,8.1],[56.8,7.9],[63.1,8.0],[67.5,8.0],[71.4,8.3],[79.5,9.0]]],[0,[[-38.4,15.7],[-8.3,15.0]]],[0,[[120.5,-219.8],[99.4,-208.8],[85.7,-201.5],[64.6,-191.2],[49.5,-184.8],[26.7,-175.7],[13.8,-171.1],[-5.1,-164.7],[-23.5,-159.4],[-36.5,-155.9],[-51.3,-152.2],[-63.4,-149.7],[-70.7,-148.2]]],[0,[[-443.8,-99.9],[-425.4,-100.1],[-418.9,-100.1],[-410.5,-100.0],[-402.6,-99.8],[-393.6,-99.6],[-339.9,-98.0],[-323.2,-97.7],[-311.0,-97.8],[-294.9,-97.9]]],[0,[[-446.3,-94.4],[-350.2,-96.7],[-294.9,-97.9]]],[0,[[-446.3,-94.4],[-418.6,-94.7],[-391.4,-94.6],[-336.8,-93.8],[-320.4,-93.4],[-303.6,-93.2],[-287.4,-93.0],[-271.3,-92.9],[-257.7,-92.8],[-243.9,-92.9],[-240.6,-93.0],[-202.1,-93.8],[-176.0,-94.3]]],[0,[[112.1,-2.9],[172.0,-4.0]]],[0,[[132.5,-169.5],[115.9,-160.9],[104.5,-155.3],[92.8,-149.9],[79.5,-144.5],[65.6,-139.8],[38.2,-130.9],[15.9,-125.1],[-0.3,-121.5]]],[0,[[287.0,103.0],[344.0,101.6]]],[0,[[266.4,78.0],[214.6,79.6],[208.2,79.6],[204.4,79.4]]],[0,[[134.4,20.1],[197.1,15.8]]],[0,[[286.9,92.6],[315.7,91.9]]],[0,[[287.1,97.6],[315.5,96.9]]],[0,[[287.0,107.3],[344.3,105.9]]],[0,[[287.1,112.7],[344.5,111.4]]],[0,[[288.0,31.9],[166.6,34.4]]],[0,[[197.1,15.8],[208.4,15.0]]],[0,[[266.7,88.3],[223.7,89.4],[215.0,89.2],[208.9,88.8],[204.6,88.4]]],[0,[[228.4,84.2],[217.4,84.5],[210.3,84.5],[204.5,84.2]]],[0,[[203.7,50.0],[157.7,50.9],[150.0,50.7],[144.3,50.2],[137.3,49.5],[130.0,48.5]]],[0,[[166.7,40.5],[162.1,40.6],[156.2,40.3],[150.1,39.6],[141.4,38.3],[126.1,35.9],[111.8,33.7],[101.8,32.3]]],[0,[[166.6,34.4],[156.0,34.7],[148.1,34.7],[139.2,34.2],[115.5,32.1]]],[0,[[203.8,54.8],[188.0,55.5],[179.1,55.4],[170.6,54.9],[163.0,54.0],[154.4,52.8],[130.0,48.5]]],[0,[[204.3,75.0],[198.5,74.8],[192.9,74.2],[185.4,73.1],[179.1,71.8],[170.8,69.7],[158.4,66.2],[150.5,63.7],[141.6,60.3]]],[0,[[204.5,84.2],[201.5,83.9],[197.4,83.5],[191.6,82.5],[185.1,81.0],[178.4,79.1],[171.3,76.5],[163.9,73.6],[156.8,70.5],[150.2,67.7],[141.4,63.3]]],[0,[[203.9,59.8],[192.4,60.3],[182.5,60.4],[174.9,60.1],[168.5,59.6],[161.7,58.7],[153.2,57.2],[146.4,55.7],[137.7,53.6]]],[0,[[204.1,65.0],[198.6,65.1],[192.2,65.0],[186.1,64.7],[180.3,64.1],[173.3,63.1],[166.6,61.7],[159.7,59.8],[137.7,53.6]]],[0,[[204.2,70.0],[199.8,69.9],[192.7,69.5],[186.3,68.8],[180.4,67.9],[174.8,66.8],[169.2,65.4],[163.4,63.7],[157.7,61.7],[153.1,59.9],[146.3,57.2],[140.2,54.9],[135.2,53.1],[128.2,50.9]]],[0,[[204.4,79.4],[201.3,79.2],[196.9,78.7],[192.1,77.9],[186.3,76.7],[179.7,75.1],[172.1,72.7],[164.6,69.7],[141.6,60.3]]],[0,[[204.6,88.4],[202.0,88.0],[199.5,87.7],[194.3,86.7],[188.6,85.3],[183.2,83.8],[178.4,82.1],[173.0,79.9],[167.7,77.4],[162.1,74.5],[154.1,70.2],[141.4,63.3]]],[0,[[166.8,45.5],[162.0,45.5],[155.5,44.8],[150.1,44.1],[144.7,43.2],[139.0,41.9],[132.9,40.2],[124.4,37.7],[117.4,35.7],[111.7,34.3],[106.9,33.3],[101.8,32.3]]],[0,[[-113.8,-102.7],[-61.7,-104.1],[-46.1,-105.1],[-33.0,-106.2],[-22.6,-107.4],[-12.8,-108.7],[-3.2,-110.3]]],[0,[[-113.8,-102.7],[-181.0,-101.0],[-244.2,-99.2],[-294.9,-97.9]]],[0,[[-0.3,-121.5],[-34.0,-114.6],[-44.5,-112.6],[-64.9,-109.2],[-75.1,-107.7],[-113.8,-102.7]]],[0,[[-0.3,-121.5],[-34.1,-116.4],[-44.5,-115.4],[-59.8,-114.3],[-74.6,-113.6],[-104.8,-113.0],[-248.1,-109.6],[-255.6,-109.3],[-266.4,-108.9],[-276.9,-108.2],[-289.4,-107.3],[-311.6,-105.3],[-322.8,-104.3],[-333.9,-103.4],[-341.1,-102.8],[-348.3,-102.4],[-362.9,-101.8],[-378.8,-101.4],[-443.8,-99.9]]],[0,[[358.9,-236.3],[348.1,-234.6],[336.5,-232.5],[325.1,-230.0],[313.9,-227.0],[302.0,-223.5],[291.2,-219.8],[280.5,-215.7],[270.3,-211.3],[260.4,-206.6],[251.5,-202.1],[243.3,-197.6],[228.7,-189.1],[187.3,-164.8],[146.0,-140.6],[121.3,-126.3],[111.4,-120.8],[105.2,-117.5],[96.4,-113.0],[88.2,-108.9],[71.5,-101.2],[61.5,-96.9],[53.7,-93.7],[42.4,-89.5],[36.4,-87.5],[28.8,-85.1],[18.0,-82.0]]],[0,[[-3.2,-110.3],[8.3,-112.5],[20.2,-115.0],[32.8,-118.1],[47.4,-122.2],[58.3,-125.6],[69.7,-129.6],[81.7,-134.1],[94.8,-139.4],[105.7,-144.3],[116.5,-149.6],[126.7,-154.8],[137.3,-160.7],[157.8,-172.6],[177.4,-184.5],[201.7,-198.8],[217.0,-207.0],[231.0,-213.9],[253.0,-223.2],[275.1,-230.6],[293.4,-235.6],[312.8,-240.1],[325.9,-242.2],[340.3,-244.0],[352.4,-245.1],[361.9,-245.7],[371.3,-245.9],[382.2,-245.9],[393.2,-245.5],[404.6,-244.9],[416.5,-244.0],[437.3,-240.7],[447.1,-238.9],[456.3,-236.9],[465.3,-234.7],[474.4,-232.1]]],[0,[[-471.4,21.4],[-463.2,21.4],[-457.0,21.7],[-449.5,22.2],[-439.1,23.5],[-426.5,25.1],[-418.9,26.2],[-411.0,27.6],[-404.3,29.2],[-397.9,30.8],[-392.5,32.6],[-387.2,34.4],[-382.7,36.3],[-378.3,38.2],[-372.7,40.9],[-368.3,43.2],[-363.6,45.7],[-358.3,48.8],[-352.6,52.5],[-347.1,56.4],[-345.0,57.9],[-341.4,60.7],[-337.3,64.0],[-331.5,68.7],[-323.4,75.4],[-315.4,82.2],[-284.9,107.7],[-264.0,125.1],[-240.6,144.5],[-216.5,164.8],[-211.0,169.6],[-207.0,173.4],[-203.8,176.5],[-201.2,179.2],[-198.5,182.2],[-196.4,184.6],[-192.5,189.1],[-186.4,197.0],[-182.3,202.9],[-177.4,210.3],[-168.0,224.4],[-165.7,227.7],[-159.2,237.3]]],[0,[[273.7,-408.5],[273.3,-398.5],[272.7,-388.1],[271.6,-378.5],[269.7,-366.1],[267.3,-355.2],[265.9,-349.5],[263.9,-342.1],[261.3,-333.5],[258.6,-325.7],[254.5,-315.1],[251.1,-307.7],[248.0,-301.1],[242.6,-290.7],[238.6,-283.9],[234.3,-276.5],[229.2,-269.0],[224.3,-262.3],[217.7,-254.0],[212.5,-248.0],[205.3,-240.1],[199.8,-234.5],[190.7,-226.0],[182.0,-218.5],[166.5,-206.8],[152.8,-197.6],[143.9,-191.9],[134.1,-186.1],[124.9,-181.1],[114.6,-175.7],[106.3,-171.7],[95.6,-166.8],[84.4,-162.1],[73.3,-157.8],[61.3,-153.7],[48.5,-149.6],[36.1,-146.3],[19.6,-142.4],[6.9,-139.9],[-5.1,-137.9],[-17.0,-136.3],[-34.5,-134.6],[-48.9,-133.8],[-79.0,-132.9],[-127.3,-131.8]]],[0,[[-70.7,-148.2],[-82.9,-146.0],[-94.3,-144.0],[-106.7,-142.1],[-115.4,-140.9],[-123.8,-139.9],[-129.7,-139.3],[-137.0,-138.5],[-145.1,-137.7],[-158.2,-136.7],[-172.1,-135.8],[-199.8,-134.1],[-249.9,-130.9],[-266.9,-129.9],[-316.1,-126.9],[-340.8,-125.0],[-365.4,-122.9],[-406.4,-118.8],[-441.3,-115.1],[-461.7,-113.1],[-485.0,-111.1],[-494.8,-110.3],[-508.2,-109.4],[-533.3,-108.1]]],[0,[[-127.3,-131.8],[-139.3,-131.7],[-151.0,-131.8],[-199.8,-134.1],[-238.2,-135.8],[-250.1,-136.2],[-259.7,-136.4],[-272.0,-136.4]]],[0,[[-159.2,237.3],[-156.7,241.2],[-154.3,244.5],[-149.7,251.5],[-148.4,253.0],[-143.7,260.5],[-142.9,261.7],[-140.3,265.5],[-139.2,267.1],[-136.8,270.8],[-134.2,274.6],[-134.0,274.9],[-130.3,280.4],[-126.3,286.4],[-120.7,295.7],[-119.8,297.2],[-116.4,304.8],[-113.4,311.2],[-112.4,313.9],[-110.3,319.9],[-107.5,328.8],[-102.6,350.0],[-99.7,362.2],[-96.0,377.6],[-94.2,385.3],[-77.8,456.1],[-57.9,539.7],[-55.6,549.0],[-51.5,566.4],[-40.6,613.3],[-38.3,622.4],[-34.5,634.1],[-29.3,648.3],[-23.2,662.6],[-19.5,669.6],[-15.3,676.3],[-11.8,681.2],[-4.0,690.2],[0.5,694.8],[2.6,696.8],[4.0,698.2],[5.3,699.4],[6.7,700.5],[7.9,701.7],[9.3,702.9],[10.1,703.6],[11.9,705.0],[15.2,707.8],[20.4,711.6],[25.8,715.1],[36.1,721.1],[46.8,725.6],[57.8,729.1],[70.6,731.6],[87.4,734.6],[104.6,737.2],[115.2,738.0],[124.2,738.3]]],[0,[[-533.3,-108.1],[-469.2,-109.0],[-422.6,-110.1],[-405.9,-110.9],[-388.8,-112.2],[-370.8,-114.2],[-337.3,-118.8],[-304.4,-122.6],[-262.6,-125.8],[-249.6,-126.5],[-196.1,-129.8],[-185.2,-130.3],[-168.0,-130.8],[-127.3,-131.8]]],[0,[[-63.4,-19.2],[-74.9,-19.4],[-82.9,-19.5],[-96.2,-19.3],[-177.8,-17.5],[-347.4,-13.7],[-366.8,-13.2],[-370.5,-13.1],[-386.1,-12.5],[-402.6,-11.8],[-406.2,-11.6],[-425.7,-10.5]]],[0,[[-426.0,-15.7],[-406.5,-16.6],[-389.3,-17.3],[-388.1,-17.3],[-386.3,-17.4],[-367.6,-17.9],[-178.0,-22.2],[-100.5,-24.0],[-90.4,-24.1],[-77.3,-24.1],[-70.5,-24.0],[-63.9,-23.9]]],[0,[[-426.2,-19.5],[-408.0,-20.4],[-389.6,-21.0],[-388.2,-21.1],[-367.5,-21.6],[-177.8,-26.0],[-100.0,-27.7],[-89.4,-27.9],[-79.0,-27.9],[-71.6,-27.8],[-64.0,-27.7]]],[0,[[100.9,-108.5],[109.4,-111.2],[118.0,-113.5],[126.0,-115.4],[136.7,-117.5]]],[0,[[105.4,-104.9],[113.9,-107.7],[122.0,-109.9],[130.0,-111.9],[138.8,-113.6],[147.8,-115.4],[183.6,-121.6]]],[0,[[244.0,-121.6],[253.4,-121.0],[260.3,-120.7],[268.0,-120.6],[274.0,-120.6],[282.3,-120.8]]],[0,[[-447.8,3.2],[-402.1,2.4],[-387.9,2.4],[-370.4,2.5],[-345.2,3.1],[-342.3,3.1],[-320.0,3.8],[-300.4,4.3],[-269.3,4.6],[-257.8,4.6],[-176.8,2.9]]],[0,[[-177.0,-6.9],[-296.4,-4.3],[-345.1,-3.0],[-355.9,-2.8],[-387.8,-2.0],[-402.2,-1.7],[-447.9,-0.8]]]],"hb":[[[-279.4,-343.4],[-278.7,-341.6],[-258.1,-251.6],[-248.0,-208.8],[-242.8,-188.7],[-239.0,-178.3]],[[-24.4,767.9],[-25.5,756.6],[-39.0,701.8],[-105.0,422.9],[-111.9,393.9],[-114.7,382.1],[-148.8,237.9]],[[-174.3,85.2],[-169.9,104.0],[-164.2,128.5]],[[-196.4,34.3],[-199.1,23.6],[-214.6,-44.5],[-232.5,-119.7]],[[-240.7,-197.9],[-240.2,-189.3],[-239.0,-178.3]],[[-232.5,-119.7],[-243.7,-166.2],[-252.9,-205.9],[-263.4,-250.8],[-267.3,-264.9]],[[-239.0,-178.3],[-217.0,-84.4]],[[-164.2,128.5],[-153.1,177.4]],[[-217.0,-84.4],[-195.5,7.7],[-192.4,21.1],[-187.6,39.0]],[[-150.8,127.6],[-157.3,128.7],[-164.2,128.5]],[[-153.1,177.4],[-137.7,244.4]],[[-175.9,123.4],[-186.8,75.3],[-191.3,56.7],[-192.6,51.1],[-196.4,34.3]],[[-187.6,39.0],[-186.6,42.4],[-179.2,66.1],[-174.3,85.2]],[[-137.7,244.4],[-111.3,366.6],[-103.0,401.0],[-100.5,411.7],[-60.7,576.7]],[[-164.2,128.5],[-175.9,123.4]],[[-148.8,237.9],[-171.3,142.8],[-175.9,123.4]]],"zug":[[[-471.4,21.4],[-314.3,17.5],[-303.7,17.4],[-293.2,17.4],[-271.9,17.5],[-247.9,17.5],[-214.3,17.3],[-185.0,17.8],[-166.3,18.1],[-157.1,18.2],[-147.6,18.2],[-135.7,18.0],[-99.8,17.2],[-38.4,15.7],[-30.5,15.8],[-24.4,16.0],[-10.8,17.1],[4.8,18.7],[12.7,19.6],[41.8,22.5],[52.1,23.6],[60.7,25.0],[88.1,30.1],[96.0,31.0],[104.8,31.7],[112.2,32.0],[115.5,32.1],[124.3,32.2],[132.8,32.0],[141.7,31.5],[149.4,30.6],[156.3,29.5],[163.6,28.0],[167.0,27.1],[172.6,25.8],[179.2,24.5],[185.1,23.5],[191.0,22.9],[198.7,22.5],[253.3,21.3],[319.2,19.6],[332.3,18.9],[345.6,17.4],[352.4,16.5],[361.3,14.6],[368.6,12.9],[375.5,10.9],[382.6,8.7],[392.4,5.4],[398.2,3.5],[404.7,1.7],[414.3,-0.5]],[[342.9,46.8],[203.7,50.0],[157.7,50.9],[150.0,50.7],[144.3,50.2],[137.3,49.5],[130.0,48.5],[115.0,45.9],[110.5,45.2],[108.2,44.8],[105.7,44.2],[96.9,42.0],[85.7,38.6],[71.8,34.7],[63.2,32.0],[51.5,28.0],[46.6,26.4],[41.7,25.0],[36.9,23.8],[32.4,22.7],[28.7,21.9],[24.5,21.2],[20.7,20.6],[12.7,19.6],[4.8,18.7],[-10.8,17.1],[-24.4,16.0],[-30.5,15.8],[-38.4,15.7],[-99.8,17.2],[-135.7,18.0],[-147.6,18.2],[-157.1,18.2],[-166.3,18.1],[-185.0,17.8],[-214.3,17.3],[-247.9,17.5],[-271.9,17.5],[-293.2,17.4],[-303.7,17.4],[-314.3,17.5],[-471.4,21.4]],[[-471.4,21.4],[-314.3,17.5],[-303.7,17.4],[-293.2,17.4],[-271.9,17.5],[-247.9,17.5],[-214.3,17.3],[-185.0,17.8],[-166.3,18.1],[-157.1,18.2],[-147.6,18.2],[-135.7,18.0],[-99.8,17.2],[-38.4,15.7],[-8.3,15.0],[31.6,14.1],[42.9,13.8],[49.9,14.1],[56.8,14.5],[64.9,15.5],[75.4,17.4],[89.5,19.5],[94.2,20.2],[99.1,20.8],[105.5,21.2],[112.2,21.4],[117.7,21.3],[123.1,21.0],[131.0,20.4],[134.4,20.1],[197.1,15.8],[208.4,15.0],[248.0,12.3],[318.8,10.8],[326.4,10.5],[334.8,9.9],[342.0,9.0],[348.5,8.0],[354.5,6.9],[380.3,1.7]]],"plat":[[-13.2,60.3],[-7.8,60.3],[18.4,60.5],[18.5,28.9],[-13.1,28.6],[-13.2,60.3]]};

// ===== Variante 11, Runde 5 (Nero 30.12.: reale Spots): die Stadtwelle an der Geroldstrasse in Zürich =====
// Aus der Karte: Lage, Plattform 32 × 32 m, Becken 9,1 × 17,3 m, Häuser, Gleise, Hardbrücke, Prime Tower. Nach Fotos: blaue Polster, Terrasse mit Zeltdächern und Schirmen am Einlauf, schräge Betonwand mit Bildschirm am unteren Ende, Palmen, Gleisfeld dahinter
// Geschätzt: alle Höhen auf der Plattform (sie steht rund 4 m über den Gleisen), Wellenhöhe, Möblierung. Keine echten Schriftzüge
{const DU=30.3,DO=47.6,BO=-1.9,PL=ZHOSM.plat,PX=[-13.2,18.5],PD=[28.6,60.5];
 surfWelt('osurf3',{B:9.1,H:1.15,L:4.8,mauer:1.7,hang:.0001,sicht:460,saum:300,deko(H,B,DC){const {O,r}=H;
  for(const [i,h] of ZHOSM.h.entries()){const [x,d,b,tf,hh,ro,f,n]=h;if(n==='Prime Tower'){O({t:'turm11',x,d,b,tf,h:hh,ro,w:1});continue}O({t:'bau',x,d,b,tf,h:hh,ro,k:i*3+1,u:1,f:/^#|steel/.test(f)?(f==='lightsteelblue'?'#a9b9cc':f):['#cfc8ba','#b8b4aa','#d6cbb6','#a9a49b','#c4b49c'][i%5]})}
  O({t:'zuerich11',x:0,d:38,w:1});
  // Gäste: Terrasse am Einlauf, Ränder links und rechts
  for(let i=0;i<30;i++){const x=-12+r()*29,d=49+r()*7.6;O({t:'leute',x,d,n:1+Math.floor(r()*3),k:i*7+2,ab:.75+r()*.5,hy:1,ro:r()*6.28,dreh:r()<.7?undefined:r()*6})}
  for(const [x,d,n,k,ro] of [[-7.4,41.5,2,33,.2],[-9.3,38,2,5,.9],[7.4,44,2,38,-.2],[8.6,34.5,2,41,.4],[-10.6,33.4,1,12,2]])O({t:'leute',x,d,n,k,ab:1.15,hy:.32,ro});
  for(let i=0;i<46;i++){const a=r(),x=-62+a*22+(r()-.5)*10,d=74+a*16+(r()-.5)*40;O({t:'baum',x,d,s:.7+r()*.6,k:Math.floor(r()*3)})}}});
 const W=OW.osurf3,Y0=W.Y,b0=W.boden,w0=W.wasser,m0=W.wasserM,drin=d=>d>DU&&d<DO;
 const platt=(x,d)=>glatt((x-PX[0]+1.4)/1)*glatt((PX[1]+1.4-x)/1)*glatt((d-PD[0]+1.4)/1)*glatt((PD[1]+1.4-d)/1);
 W.Y=(x,d)=>{if(d>DU-1&&d<DO+1&&Math.abs(x)<5.9)return Y0(0,Math.max(DU,Math.min(DO,d)))-.5;const p=platt(x,d);return BO+(1.7-BO)*p};
 W.boden=()=>[0,1,0,0];W.wasserM=(x,d)=>drin(d)?m0(x,d):-30;W.wasser=(x,d)=>drin(d)?w0(x,d):-1e9;W.flug=t=>[9*Math.sin(t*.12),30+14*Math.sin(t*.09)];
 PARKS.osurf3.unter='Stadtwelle Zürich, bei der Hardbrücke. Das Becken steht auf einer Plattform neben dem Gleisfeld, vor dir die Terrasse, hinter dir fahren die Züge. Nach Karte und Fotos gebaut, Höhen geschätzt. Du bleibst auf der Welle stehen: links und rechts lehnen fährt Bögen, nach vorn rutschst du ins Tal, nach hinten hoch zur Lippe.'}

for(const b of PARK11.B){const p=PARK11.ort(b,30),m=PARK11.ort(b,b.len/2);for(const q of [p,m])WELTEN.laax.zonen.push({id:'l'+b.id,name:{p60:'Park Curnius',plauns:'Park Ils Plauns',anfang:'Erste Tricks'}[b.id],a:Math.round(q.h/10)*10,sub:'Snowpark',p:[q.x,q.d]})}
PARKS.laax.ev.push({id:'lx5',name:'Park Curnius',sub:'Zuerst Jibs und mittlere Kicker, nach der Kurve links die Rails und rechts vier grosse Kicker. Mit dem Lift ab Curnius wieder hoch.',a:3346,x:193,ab:'csg',park:'p60',nach:'curnius',med:[2000,6000,12000]},{id:'lx6',name:'Park Ils Plauns',sub:'Mittel: vier Kicker und eine Linie Rails und Boxen. Der Schlepplift steht daneben.',a:3036,x:498,ab:'falera',park:'plauns',nach:'csg',med:[1200,3500,7000]},{id:'lx7',name:'Erste Tricks',sub:'Leicht: fünf niedrige Boxen und zwei kleine Kicker.',a:3180,x:284,ab:'csg',park:'anfang',nach:'csg',med:[500,1500,3500]});

// ===== Variante 11, Runde 7 (Nero 30.12.: Kabelpark, Vorbild Estavayer-le-Lac) =====
// Abgelesen im Luftbild (© swisstopo, 30.12.2026), 1:1, d zeigt nach Norden, Nullpunkt LV95 2554860 / 1189597: fünf Masten, Startplattform, Stege, Steindamm, Palisade, Uferlinie, zwei Slider und drei Kicker auf der Hinfahrt. Die Runde misst damit 848 m, laut Tourismusbüro sind es 800 m
// Geschätzt: alle Höhen, Form und Farbe der Bauten. Erfunden, weil im Luftbild auf der Rückfahrt nichts steht: ein Kicker und ein Rail (x unter -50)
{const ECK=[[-12,160],[82,459],[28,511],[-45,489],[-81,178]],
 UF=[[-1400,-500],[-300,-120],[-120,-30],[-61,25],[-43,59],[-18,76],[10,91],[33,108],[50,118],[68,108],[81,84],[112,81],[149,83],[179,95],[207,112],[229,124],[266,139],[290,170],[318,213],[358,257],[383,294],[470,350],[600,460],[1400,900]];
 // Abstand zum Ufer, plus = Land
 const ab=(x,d)=>{let m=1e18,s=1;for(let i=1;i<UF.length;i++){const a=UF[i-1],b=UF[i],ex=b[0]-a[0],ed=b[1]-a[1],px=x-a[0],pd=d-a[1],t=klem((px*ex+pd*ed)/(ex*ex+ed*ed),0,1),q=(px-t*ex)**2+(pd-t*ed)**2;if(q<m)m=q;if(x>=a[0]&&x<b[0])s=d<a[1]+ed*(x-a[0])/ex?1:-1}return s*Math.sqrt(m)};
 const bau1=(x,d)=>Math.hypot(x-12,d-152)<12||Math.hypot(x-20,d-177)<7.5||Math.abs(x-54.5)<4&&d<152||x>-29&&x<20&&d>120&&d<135+.25*(x+29);
 const sand=(x,d)=>glatt((x-72)/10)*(1-glatt((x-188)/14));
 OW.oesta={ECK,grund:()=>0,grenze:[-230,330,20,640],saum:260,kacheln:2,vmin:6,dreh:1.5,radar:130,sicht:420,mitte:[0,330],
  Y:(x,d)=>{const o=ab(x,d);return o>0?Math.min(o,8)*.11+Math.max(0,o-8)*.012+(vnoise(x/13,d/17)-.5)*.5*Math.min(1,o/14):formY(x,d)*(1-glatt((o+6)/6))},
  boden:(x,d)=>{const o=ab(x,d),g=glatt((o-(2+16*sand(x,d)))/2.5);return[g,0,0,1-g]},wasser:(x,d)=>ab(x,d)<0?.05:-1e9,ufer:d=>760,uferAb:ab,UF,
  innen:(x,d)=>x>-225&&x<325&&d<635&&ab(x,d)<-2.5&&!bau1(x,d),flug:t=>[60*Math.sin(t*.17),300+130*Math.sin(t*.11)],
  radarZ(G,f,k){G.strokeStyle='rgba(30,40,50,.75)';G.lineWidth=1.3*k;G.beginPath();ECK.forEach((p,i)=>{const q=f(p[0],p[1]);if(i)G.lineTo(q[0],q[1]);else G.moveTo(q[0],q[1])});G.closePath();G.stroke();G.strokeStyle='rgba(214,196,140,.95)';G.lineWidth=2.2*k;G.beginPath();UF.forEach((p,i)=>{const q=f(p[0],p[1]);if(i)G.lineTo(q[0],q[1]);else G.moveTo(q[0],q[1])});G.stroke()},
  bau(H){const {kick,rail,O,r}=H,g=Math.PI/180;ECK.forEach((A,i)=>{const B=ECK[(i+1)%5];O({t:'mast',x:A[0],d:A[1],w:1});O({t:'kabel',x:A[0],d:A[1],len:Math.hypot(B[0]-A[0],B[1]-A[1]),h:11.2,ro:Math.atan2(B[0]-A[0],B[1]-A[1])})});
   const K=(k,x,d,w,ro)=>{kick(k,x,d,w,0,-1).ro=ro*g},R=(x,d,l,ro,o)=>{rail(x,d,l,o).ro=ro*g};
   K('s',-3,218,2.6,5);K('m',9,204,2.8,25);R(15,274,17,20,{box:1,rh:.75,col:0});R(28,266,17,16,{box:1,rh:.9,col:2});K('m',50,345,3,20);
   K('m',-57,392,4,-173.4);R(-66,310,20,-173.4,{rh:.8,col:1});
   O({t:'esta11',x:12,d:152,w:1});
   // Strandbad: Restaurant mit roten Schirmen, langes Garderobengebäude, Hütten, Wohnwagen
   O({t:'bau',x:50,d:56,b:23,tf:17,h:4.2,k:2,ro:.45,f:'#d9d6cf',dach:'#8d9196'});O({t:'bau',x:139,d:41,b:62,tf:9,h:3.6,k:3,ro:66*g,f:'#e3ded2',dach:'#b9bdc0'});O({t:'bau',x:212,d:86,b:9,tf:6,h:3,k:5,ro:.9,f:'#8a5a40'});O({t:'bau',x:200,d:74,b:9,tf:6,h:3,k:7,ro:.9,f:'#8a5a40'});
   for(let i=0;i<5;i++)for(let j=0;j<7;j++){if(r()<.25)continue;const x=-52+i*13+j*4,d=-8+j*9-i*2;if(ab(x,d)>14&&d>-40)O({t:'bau',x,d,b:5.4,tf:2.3,h:1.9,k:i*7+j,ro:.5+(j%2)*1.57,f:['#f1efe8','#e6e8ea','#efe6d4'][(i+j)%3],dach:'#dfe2e4',blind:(i+j)%2})}
   for(const [x,d,n,k] of [[88,96,4,2],[104,92,3,5],[122,94,5,8],[143,95,4,11],[166,100,4,14],[36,88,3,17],[14,72,3,20],[60,92,2,23],[196,108,3,26]])if(ab(x,d)>1)O({t:'leute',x,d,n,k,ab:1.5,ro:r()*3});O({t:'leute',x:14,d:157,n:5,k:31,ab:1,hy:2.2,ro:1.2});O({t:'leute',x:20,d:176,n:3,k:36,ab:1.4,hy:1.05,ro:.3});
   // Bäume: am Kap, hinter dem Strand, Auenwald nach Osten
   for(const [x,d,s] of [[38,98,1.2],[46,104,1.4],[58,104,1.3],[64,96,1.2],[72,84,1.1],[126,72,1.2],[134,70,1.3],[-10,58,1],[-24,48,1.1],[4,66,1],[24,80,1.1]])O({t:'baum',x,d,s,k:1});
   for(let i=0;i<620;i++){const x=205+r()*330,d=20+r()*400,o=ab(x,d);if(o>6&&(o<46||r()<.35)&&vnoise(x/34,d/34)>.36)O({t:'baum',x,d,s:.8+r()*.9,k:Math.floor(r()*3)})}for(let i=0;i<260;i++){const x=-260+r()*440,d=-190+r()*180;if(ab(x,d)>18)O({t:'baum',x,d,s:.9+r()*.8,k:Math.floor(r()*3)})}}};
 PARKS.oesta={name:'Estavayer-le-Lac',sport:'Wakeboard',unter:'Estavayer-le-Lac. Die Seilbahn auf dem Neuenburgersee: fünf Masten, rund 800 Meter Runde. Masten, Plattform, Stege und die Hindernisse der Hinfahrt stehen nach dem Luftbild, Höhen geschätzt.',licht:SOMMER};WAW.oesta=1;TUNNEL.oesta=[];
 WELTEN.oesta={len:900,rand:770,ufer:760,oben:430,zonen:[{id:'oes',name:'Estavayer-le-Lac',a:0,b:1e9,sub:'Seilbahn auf dem Neuenburgersee'}],gef:[[-80,0],[9300,0]],pipes:[{x:0,a:-900,b:-880,R:1,flach:.5,tief:1}]};
 PARKS.oesta.ev=[{id:'oesf',name:'Freie Fahrt',sub:'Ohne Uhr und ohne Ziel. Aufhören über die Pause.',a:176,x:-6,th:16},{id:'oesj',name:'Session: 3 Minuten',sub:'Drei Minuten, alles zählt.',a:176,x:-6,th:16,zeitO:180,med:[1500,4000,8000]}];PARKS.oesta.sp=[]}

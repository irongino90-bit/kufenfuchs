// ---- Fahren, Paddeln, Laufen. Auf der Welle: Schwerkraft zieht die Wand hinunter, das Wasser strömt im Bezug zur Welle die Wand hinauf, Finnen und Kante halten quer zum Brett. Daraus entstehen Trimmen, Bottom Turn und Tempo von selbst
Object.assign(MEER,{D:{kd:.0165,kl:7,g:1.55,R:2.1},p1:{},p2:{},
 an(){return OFFEN.an&&!!OFFEN.W.meer},press(){return CFG.hand?-(HAND.jy||0)*13:KB.an?((KB.t.vor?1:0)-(KB.t.zur?1:0))*13:pressDeg()},
 kipp(){return klem(tiltSm*(CFG.hand?1:CFG.inv*1.25)+keyTilt,-1,1)},
 start(s){const E=s.E,W=OFFEN.W;this.neu({H:E.H||2.3,tide:E.tide||0,seed:Math.floor(Date.now()/864e5)%7,d0:E.direkt?262:300});W.surf.H=this.H;s.me={a:E.strand?'lauf':'paddel',x:s.x,d:s.d,ps:E.strand?0:Math.PI,v:0,vx:0,va:0,u:10,th:0,t:0,ko:0,tube:0,sp:0,n:0,best:0};s.sf=null;if(E.direkt)this.los(s);this.setz2(s)},
 // auf eine Welle setzen, die gerade zu brechen beginnt
 los(s){const M=s.me;let w=null;for(const q of this.wn){const b=this.db(q,this.bx);if(q.d>b+4&&(!w||q.d<w.d))w=q}if(!w){this.setz(300);w=this.wn[this.wn.length-1]}const vor=this.db(w,this.bx)+9-w.d;if(vor<0)for(const q of this.wn)q.d+=vor;this.wn=this.wn.filter(q=>q===w||q.d>w.d+20);const sd=s.E.seite||(this.links=!this.links,this.links?-1:1);M.x=this.bx+sd*13;this.auf(s,w,sd)},
 auf(s,w,sd){const M=s.me,o=this.spalte(w,M.x,this.o1);this.form(o.k,this.X,this.Y);const xi=(w.d-M.d)/o.H;let u=9.6;if(M.a==='paddel'&&xi>.2){let b=9;for(u=7.4;u<13;u+=.2)if(Math.abs(this.punkt(this.X,this.Y,u,this.p1).x-xi)<b){b=Math.abs(this.p1.x-xi);M.u=u}u=Math.min(M.u,12)}Object.assign(M,{a:'ritt',w,u,sg:sd,th:sd>0?-1.15:-Math.PI+1.15,vx:sd*1.2,va:-.6,t:0,ko:0,tube:0,tz:0,fo:0,st:s.score,steh:.75,hm:0,ups:0,x0:M.x,vm:0,fl:0,E:0});s.safe=0;sfx('boost');toast(this.nm(s,sd)+' · Aufstehen!')},
 nm(s,sd){return sd<0?'Rechts':'Links'}, // aus Sicht des Surfers, der zum Strand schaut: Norden (plus x) liegt links
 sturz(s,t){const M=s.me;if(M.a==='wasch')return;toast(t);sfx('boost');s.falls++;M.a='wasch';M.t=0;M.dw=M.w;M.w=null;M.sp=2;M.ko=0;M.la=null;s.combo=null;M.roll=0},
 ende(s,t){const M=s.me,pk=s.score-M.st;toast(t+(pk>0?' · Welle '+pk:''),1);M.best=Math.max(M.best,pk);M.a='paddel';M.t=0;M.v=1.4;M.ps=Math.atan2(Math.cos(M.th),Math.sin(M.th));M.w=null;M.la=null;M.n++;M.aus=s.t},
 punkte(s,p,t){const M=s.me;M.ko++;M.koT=s.t+4.5;p=Math.round(p*(1+.12*Math.min(8,M.ko-1))/5)*5;s.score+=p;toast(t+(M.ko>1?' ×'+M.ko:'')+' +'+p);sfx('star')},
 ritt(s,M,dt){const w=M.w,k=this.kipp(),pr=klem(this.press()/12,-1,1),D=this.D,o=this.spalte(w,M.x,this.o1),H=o.H,X=this.X,Y=this.Y;this.form(o.k,X,Y);const p=this.punkt(X,Y,M.u,this.p1),L=Math.hypot(p.dx,p.dy)*H,sb=-p.dy*H/L,h=klem(p.y,0,1),c=this.c(w);M.t+=dt;if(M.steh>0)M.steh-=dt;
  const f0=o.k,hx=Math.cos(M.th),ha=Math.sin(M.th),wa=c*(1-.62*h),rx=M.vx,ra=M.va-wa,al=rx*hx+ra*ha,la=-rx*ha+ra*hx,v=Math.hypot(rx,ra);
  // Druck auf die Finnen wächst in der gekrümmten Wand
  const cb=Math.sqrt(Math.max(0,1-sb*sb)),N=9.81*(.55+.45*cb)+Math.min(9,al*al/(H*1.9))*(h>.05&&h<.75?.6:.15),gr=D.g*N;let q=klem(-la*D.kl,-gr,gr);M.rut=Math.abs(la*D.kl)>gr*1.02?1:0;
  const mE=M.E||0,ad=-9.81*sb,kd=D.kd*(pr<0?1-4*pr:1-.18*pr)*(M.fo>0?2.2:1)*(M.rut?1.35:1)*(CFG.hilfeM===0||M.t<.8?1:1+2.6*klem((-1.0-o.k)/2,0,1)*Math.max(0,1-Math.abs(k)/.25)),ax=q*-ha-kd*Math.abs(al)*al*hx+mE*hx,aa=q*hx-kd*Math.abs(al)*al*ha+ad+mE*ha;M.vx+=ax*dt;M.va+=aa*dt;M.E=mE*Math.exp(-dt*2.2);
  // Pumpen: Gewicht im Takt vor und zurück gibt Schub
  {const sg=pr>.3?1:pr<-.3?-1:0;M.pt=(M.pt||0)+dt;if(sg&&sg!==M.ps2){if(M.ps2&&M.pt>.16&&M.pt<1.3){M.E=Math.min(4.2,M.E+2.4);s.sq=.35;M.bob=1}M.ps2=sg;M.pt=0}}
  // Lenken: Radius nach Tempo, enger bei Gewicht hinten
  const av=Math.max(2,Math.abs(al)),om=Math.min(av/(D.R*(pr<0?1+.25*pr:1)),D.g*13/av)*Math.sign(k)*Math.pow(Math.abs(k),1.25);M.om=(M.om||0)+(-om-(M.om||0))*Math.min(1,dt*11);let hi=0;
  if(Math.abs(hx)>.3)M.sg=Math.sign(hx);const ruh=Math.max(0,1-Math.abs(k)/.22)*(CFG.hilfeM===0?.35:1),zu=Math.asin(klem(wa/Math.max(wa+.4,v),0,.96))+klem((h-.45)*1.1,-.4,.5),zt=M.sg>0?-zu:-(Math.PI-zu);hi=zt-M.th;hi-=Math.round(hi/6.2832)*6.2832;M.th+=(M.om+klem(hi,-1,1)*2.4*ruh)*dt;M.th-=Math.round(M.th/6.2832)*6.2832;
  if(CFG.hilfeM!==0&&M.u<9&&f0<.3&&M.va>0&&!s.pop){M.va-=(9-M.u)*11*dt;M.th+=klem(hi,-1,1)*3*dt}M.x+=M.vx*dt;M.u-=M.va*dt/Math.max(.2,L);
  // Wertung aus dem Verlauf: tiefster und höchster Punkt, Richtungswechsel
  const zz=Math.sin(M.th);M.vm=Math.max((M.vm||0)*Math.exp(-dt*.5),v);M.wu=Math.max((M.wu||0)*Math.exp(-dt*2.5),Math.abs(M.om));
  if(M.va>.9&&h<.5&&!M.ups){M.ups=1;if(M.t>1.2&&M.wu>1.1)this.punkte(s,50,'Bottom Turn')}if(M.ups)M.hm=Math.max(M.hm,h);if(M.ups&&M.va<-.7){M.ups=0;if(M.hm>.6&&M.wu>1.3){const hart=M.wu>2.3;this.punkte(s,(M.hm>.85?170:110)*(hart?1.4:1),hart?'Snap':M.hm>.85?'Off the Lip':'Top Turn');M.sp=hart?1.6:1}M.hm=0}
  const ri=Math.sign(hx)*(Math.abs(hx)>.45?1:0);if(ri&&M.ri&&ri!==M.ri&&M.t>1){this.punkte(s,h>.3?130:80,ri===M.hr?'Roundhouse':'Cutback');M.sp=1.3}if(ri){if(!M.ri)M.hr=ri;M.ri=ri}
  M.sp=Math.max((M.sp||0)*Math.exp(-dt*2.6),Math.min(1.5,Math.abs(M.om)*v/16));M.bob=(M.bob||0)*Math.exp(-dt*4);
  // Tube: Lippe fällt vor ihm, er ist noch in der Wand
  const f=o.k,rohr=f>.85&&f<3.7&&M.u>9.7&&M.u<13.4;M.rohr=(M.rohr||0)+((rohr?1:0)-(M.rohr||0))*Math.min(1,dt*7);
  if(rohr){s.sq=Math.max(s.sq||0,.55);M.tz+=dt;if(M.tz>.35){M.tube+=dt;s.score+=Math.round(260*dt);if(!M.tT||s.t>M.tT){M.tT=s.t+.5;toast('In der Tube '+M.tz.toFixed(1)+' s',1)}}}else if(M.tz>0){if(M.tz>.45&&f<=.9)this.punkte(s,200+Math.round(260*M.tz),'Tube '+M.tz.toFixed(1)+' s');M.tz=0}
  // Weisswasser: gerade zum Strand trägt es, sonst holt es ihn
  if(f>3.7){M.fo=Math.min(1.6,M.fo+dt);const ger=Math.abs(hx)<.5;M.vx*=1-dt*(ger?.6:1.1);if(M.u<11.6)M.u+=dt*3;if(M.u>12.6&&M.va<0)M.va*=1-dt*3;s.wob=Math.min(.5,M.fo*.4);if(!ger&&M.fo>1.15)return this.sturz(s,'Vom Weisswasser geholt')}else M.fo=Math.max(0,M.fo-dt*1.6);
  // Lippe: mit Schwung hinauf ist ein Air, sonst zieht sie ihn mit
  if(M.u<9.5&&f>.35&&f<3.4){if(M.va>1.6||s.pop){this.ab(s,M,p,o,L);return}return this.sturz(s,'Mit der Lippe gefallen')}
  if(s.pop){s.pop=0;this.ab(s,M,p,o,L);return}
  if(M.u<6.7){if(M.va>2.6&&f>-3){this.ab(s,M,p,o,L);return}return this.ende(s,'Hinten ausgestiegen')}
  if(M.u>15.4){M.u=15.4;M.va=Math.max(M.va,0)}
  if(w.d<this.wl()+13)return this.ende(s,'Bis an den Strand');if(H<.55&&M.t>2||f<-7.6&&M.t>2&&v<4.4)return this.ende(s,'Welle verloren');if(Math.abs(M.x)>236)return this.ende(s,'Aus der Welle')},
 // Sprung: im Bezug zur Welle, gelandet wird auf derselben Kurve
 ab(s,M,p,o,L){const H=o.H,ex=-p.dx*H/L,ey=-p.dy*H/L,pop=s.pop?2.1:0;s.pop=0;M.la={x:p.x*H,y:p.y*H,vx:M.va*ex*.55+.5,vy:Math.max(M.va*ey,.6)*.92+pop+.7,t:0,dr:0,h:p.y,gr:M.vg?'mit Grab':null,z:M.vz||0};M.vz=M.vg=0;M.a='luft';sfx('kick');M.sp=1.3},
 luft(s,M,dt){const A=M.la,w=M.w,o=this.spalte(w,M.x,this.o1),H=o.H;this.form(o.k,this.X,this.Y);A.t+=dt;M.t+=dt;A.vy-=9.2*dt;A.x+=A.vx*dt;A.y+=A.vy*dt;M.x+=M.vx*dt;const k=this.kipp();A.dr+=-k*5.6*dt;if(A.z){const e=Math.min(Math.abs(A.z),8.5*dt)*Math.sign(A.z);A.z-=e;A.dr+=e}let ym=-9,um=0;for(let u=6;u<15.9;u+=.2){const q=this.punkt(this.X,this.Y,u,this.p2);if(Math.abs(q.x*H-A.x)<.16*H&&q.y*H>ym){ym=q.y*H;um=u}}
  if(A.vy<0&&A.y<=ym){A.dr+=A.z||0;const n=Math.round(Math.abs(A.dr)/Math.PI),rest=Math.abs(Math.abs(A.dr)-n*Math.PI);if(o.k>3.9&&um<11)return this.sturz(s,'Im Weisswasser gelandet');if(rest>1.15)return this.sturz(s,'Quer gelandet');if(um<=6.6)return this.ende(s,'Über die Lippe hinaus');M.a='ritt';M.u=Math.max(um,9.7);M.va=Math.min(-1.2,A.vy*.5);M.th=M.sg>0?-.7:-Math.PI+.7;s.sq=.7;M.sp=1.5;const hoch=A.h>.7;if(A.t>.3)this.punkte(s,(hoch?260:90)+n*140+(A.gr?120:0),(hoch?'Air':'Ollie')+(n?' '+n*180:'')+(A.gr?' '+A.gr:''));M.la=null}},
 wl(){return 88-this.tide*7.6}, // Wasserlinie ungefähr
 // Höhe der Oberfläche samt brechender Welle, für alles, was darauf schwimmt
 hoch(x,d){let y=this.tide;for(const w of this.wn){const q=w.d-d;if(Math.abs(q)>w.H*7)continue;const o=this.spalte(w,x,this.o2=this.o2||{}),X=this.X2=this.X2||new Float32Array(17),Y=this.Y2=this.Y2||new Float32Array(17);this.form(o.k,X,Y);const xi=q/o.H;let m=0;for(let i=1;i<17;i++){const a=X[i-1],b=X[i];if((a-xi)*(b-xi)<=0&&a!==b)m=Math.max(m,Y[i-1]+(Y[i]-Y[i-1])*(xi-a)/(b-a))}y+=m*o.H}return y},
 paddel(s,M,dt){const k=this.kipp(),pr=this.press();M.t+=dt;if(M.an>0)M.an-=dt;if(M.tau>0)M.tau-=dt;const see=Math.cos(M.ps);
  let nah=null,ab=1e9;for(const w of this.wn){const q=w.d-M.d;if(q>-3&&q<ab){ab=q;nah=w}}const o=nah&&this.spalte(nah,M.x,this.o1),weiss=o&&o.k>.6,draussen=nah&&o.k<.4;
  if(s.pop){s.pop=0;if(weiss&&ab<16&&see>.2)M.tau=1.7;else M.an=7}if(pr>7&&weiss&&ab<13&&see>.2&&!(M.tau>0))M.tau=1.7;
  const wo=nah?this.db(nah,M.x):215,raus=M.an>0&&ab>17&&M.d<wo+5;if(raus)M.an=Math.max(M.an,3);
  if(M.an>0){let e=(raus?0:Math.PI)-M.ps;e-=Math.round(e/6.2832)*6.2832;M.ps+=klem(e,-2.6*dt,2.6*dt)}else M.ps+=k*1.35*dt;M.ps-=Math.round(M.ps/6.2832)*6.2832;
  const z=raus?3:M.an>0?(ab<9||!nah||M.d>wo+7?3.1:.3):pr<-6?0:pr>5?2.8:see>.2&&M.d<wo+9?1.9:0; // ohne Druck paddelt er bis hinter den Brechpunkt und wartet dort. Beim Anpaddeln hält er sich dort, wo die Welle gerade steil wird
  M.v+=(z-M.v)*Math.min(1,dt*1.6);M.ph=(M.ph||0)+M.v*dt*2.1;M.x+=Math.sin(M.ps)*M.v*dt;M.d+=see*M.v*dt;
  // Strömung: neben der Bank zieht es hinaus, auf der Bank zum Strand
  {const tief=glatt((Math.abs(M.x-this.bx)-88)/30);M.d+=(tief*.9-.12)*dt*(M.d<235?1:0)}
  if(o){const xi=ab/o.H;if(weiss&&xi<2.1&&xi>-1&&!(M.tau>0)){const f=glatt((xi+1)/1)*(o.H/this.H);M.d-=5.2*f*dt;M.v*=1-dt*2;s.wob=.4;if(!M.hit){M.hit=1;toast('Weisswasser: vorher abtauchen')}}else if(M.hit&&xi<-1)M.hit=0;if(M.tau>0&&weiss&&xi<0&&!M.du){M.du=1;s.score+=20;toast('Durchgetaucht +20')}if(!weiss)M.du=0;
   // die Welle nehmen
   if(draussen&&see<-.35&&xi>.1&&xi<2.3&&o.k>-4.6&&M.t>.6){const b=this.bx,sd=Math.abs(M.x-b)>4?Math.sign(M.x-b):(Math.sin(M.ps)>=0?1:-1);return this.auf(s,nah,sd)}
   if(draussen&&ab<34&&ab>9&&o.k<-1&&!(M.an>0)&&M.d>this.db(nah,M.x)-9&&M.d<this.db(nah,M.x)+26&&s.t>(M.hT||0)){M.hT=s.t+6;toast('Welle kommt: '+(CFG.hand?'Sprung':'klatschen')+' zum Anpaddeln',1)}}
  if(M.d<this.wl()+3&&this.tide-this.boden(M.x,M.d)<.75){M.a='lauf';M.t=0;M.v=1}M.x=klem(M.x,-236,236);M.d=Math.min(M.d,372)},
 lauf(s,M,dt){const k=this.kipp(),pr=this.press();M.t+=dt;M.ps+=k*2.1*dt;const ti=this.tide-this.boden(M.x,M.d),z=(pr<-6?0:pr>5?3.9:1.7)*(ti>.1?Math.max(.45,1-ti*.7):1);M.v+=(z-M.v)*Math.min(1,dt*4);M.ph=(M.ph||0)+M.v*dt*2.3;const nx=M.x+Math.sin(M.ps)*M.v*dt,nd=M.d+Math.cos(M.ps)*M.v*dt;if(!this.fest||!this.fest(nx,nd)){M.x=nx;M.d=nd}M.x=klem(M.x,-236,236);M.d=Math.max(6,M.d);if(ti>.95&&Math.cos(M.ps)>-.3){M.a='paddel';M.t=0;toast('Hinauspaddeln')}},
 wasch(s,M,dt){M.t+=dt;const w=M.dw,f=Math.max(0,1-M.t/2.2);M.roll=(M.roll||0)+dt*7*f;M.d-=(w?this.c(w)*.72:3)*f*dt;M.v=0;if(M.t>2.4){if(s.E.direkt){this.los(s);return}M.a=this.tide-this.boden(M.x,M.d)>.9?'paddel':'lauf';M.t=0;M.ps=0;M.w=null}},
 // Für die Wiederholung: Stand der Wellen je Bild, dazwischen gemischt
 merk(s){const M=s.me,q=[this.t,M.w?M.w.n:M.a==='wasch'&&M.dw?M.dw.n:-1];for(const w of this.wn)q.push(w.n,w.d,w.H);s.mw=q;if(M.la)M.la=Object.assign({},M.la)},
 misch(a,b,u,s){const A=a.me,B=b.me,M=Object.assign({},A);if(A.a===B.a)for(const k of ['x','d','u','vx','va','ps','ph','sx','ty','td','k','rohr','steh','om','roll','v'])if(typeof A[k]==='number'&&typeof B[k]==='number'&&Math.abs(B[k]-A[k])<(k==='ps'?2:6))M[k]=A[k]+(B[k]-A[k])*u;let e=B.th-A.th;e-=Math.round(e/6.2832)*6.2832;if(A.a===B.a&&Math.abs(e)<1)M.th=A.th+e*u;if(A.la&&B.la){M.la=Object.assign({},A.la);for(const k of ['x','y','dr'])M.la[k]=A.la[k]+(B.la[k]-A.la[k])*u}
  const p=a.mw,q=b.mw,r=[p[0]+(Math.abs(q[0]-p[0])<1?(q[0]-p[0])*u:0),p[1]];for(let i=2;i<p.length;i+=3){let d=p[i+1];for(let j=2;j<q.length;j+=3)if(q[j]===p[i]&&Math.abs(q[j+1]-d)<3)d+=(q[j+1]-d)*u;r.push(p[i],d,p[i+2])}s.mw=r;s.me=M;return s},
 // Stand für ein Bild einsetzen; gibt zurück, was danach wieder gilt
 stand(s){const alt=[this.wn,this.t],q=s.mw;this.t=q[0];this.wn=[];for(let i=2;i<q.length;i+=3)this.wn.push({n:q[i],d:q[i+1],H:q[i+2],L:this.LH[q[i+2]]||(this.LH[q[i+2]]=this.linie(q[i+2]))});const h=this.wn.find(w=>w.n===q[1])||null;if(s.me.a==='wasch')s.me.dw=h;else s.me.w=h;return alt},
 setz2(s){const M=s.me,w=M.w;if((M.a==='ritt'||M.a==='luft')&&w){const o=this.spalte(w,M.x,this.o1);this.form(o.k,this.X,this.Y);if(M.la){s.d=w.d-M.la.x;s.y=this.tide+M.la.y;M.nx=0;M.ny=.8;M.nd=-.6;M.d=s.d}else{const p=this.punkt(this.X,this.Y,M.u,this.p1),l=Math.hypot(p.dx,p.dy)||1;s.d=w.d-p.x*o.H;s.y=this.tide+p.y*o.H;M.d=s.d;M.ty=-p.dy/l;M.td=p.dx/l;M.k=o.k;M.Hj=o.H;
    // Neigung der Wand der Welle entlang
    const o2=this.spalte(w,M.x+1,this.p2);this.form(o2.k,this.X,this.Y);const p2=this.punkt(this.X,this.Y,M.u,{});M.sx=klem(p2.y*o2.H-(s.y-this.tide),-.6,.6)}s.v=s.v2=Math.hypot(M.vx,M.va-this.c(w)*.6);s.vx=M.vx*.3}
  else{s.d=M.d;const b=this.boden(M.x,M.d);M.wy=this.hoch(M.x,M.d);s.y=M.a==='lauf'?b:M.wy-(M.a==='wasch'?.5:M.tau>0?.55*Math.sin(Math.min(1,M.tau/1.7)*Math.PI):.02);s.v=s.v2=M.v;s.vx=0}
  this.merk(s);s.x=M.x;s.air=M.a==='luft';s.airT=s.air?.3:0;s.dw=0},
 upd(s,dt){const M=s.me;if(s.count>0){const a=Math.ceil(s.count);s.count-=dt;if(Math.ceil(s.count)!==a)sfx(s.count>0?'star':'boost');tiltLes(dt);if(!s.E.direkt)this.lauf0(dt);this.setz2(s);return}
  s.t+=dt;if(s.toastT>0)s.toastT-=dt;if(s.trick&&(s.trick.t+=dt)>1.1)s.trick=null;s.safe=0;s.sq=(s.sq||0)*Math.exp(-dt*4);s.wob=(s.wob||0)*Math.exp(-dt*3);tiltLes(dt);this.lauf0(dt);this[M.a](s,M,dt);
  if(M.a==='paddel'&&s.E.direkt&&!(M.an>0)&&M.t>1.6)this.los(s);if(M.ko&&s.t>M.koT)M.ko=0;M.sp=(M.sp||0)*(M.a==='ritt'?1:Math.exp(-dt*2));
  s.lean+=(klem((M.om||0)/-3,-1,1)*.9-s.lean)*Math.min(1,dt*7);this.setz2(s);OFFEN.px=s.x;OFFEN.pd=s.d;if(s.E.zeitO&&s.t>=s.E.zeitO){toast('Zeit um');return fertig()}},
 lauf0(dt){let r=dt;while(r>0){const h=Math.min(r,1/50);this.lauf_(h);r-=h}},lauf_(dt){this.wellen(dt)}});
// Knöpfe: Dreh und Flip springen und drehen in der Luft (180 und 360), Grab greift das Brett
{const w0=welleTrick;welleTrick=function(k,r){const s=S,M=s&&s.me;if(!M||!MEER.an())return w0.apply(this,arguments);if(mode!=='play'||s.count>0)return;const a=k==='dreh'?Math.PI:k==='flip'?2*Math.PI:0,sg=r?-Math.sign(r):M.sg;if(M.a==='luft'){if(a)M.la.z=(M.la.z||0)+sg*a;else M.la.gr='mit Grab'}else if(M.a==='ritt'){s.pop=1;M.vz=sg*a;M.vg=a?0:1}else if(M.a==='paddel')s.pop=1}}
{const u0=upd;upd=function(dt){if(MEER.an()&&S&&S.offen){if(!S.me)MEER.start(S);return MEER.upd(S,dt)}return u0(dt)};
 const c0=clap;clap=function(){const s=S;if(mode==='play'&&s&&s.me&&MEER.an()){const n=performance.now();if(n-lastClap<190)return;lastClap=n;s.pop=1;return}return c0.apply(this,arguments)}}
// ---- La Gravière, Hossegor. Strand, Düne und Bank nach Beschreibung und Fotos geschätzt
OW.ohoss={meer:1,surf:{DC:200,L:4,H:2,B:200,meer:1},ohneSeil:1,grund:d=>MEER.boden(0,d),grenze:[-260,260,0,400],saum:60,kacheln:2,radar:60,sicht:420,mitte:[0,150],start:s=>MEER.start(s),
 Y:(x,d)=>MEER.boden(x,d)-1.6*glatt((d+34)/5),wasser:(x,d)=>MEER.wn.length&&d>MEER.wl()-2?MEER.tide:-1e9,boden:(x,d)=>{const g=glatt((30-d)/12)*glatt((vnoise(x/5,d/5)-.35)/.2);return[g*.8,0,0,1-g*.8]},ufer:()=>250,flug:t=>[40*Math.sin(t*.1),150+30*Math.sin(t*.07)],
 bau(H){const {O,r}=H;O({t:'hoss11',x:0,d:40,len:260,w:1});}};
PARKS.ohoss={name:'Hossegor',sport:'Surfen',unter:'Hossegor, La Gravière. Die Sandbank vor dem Strand entscheidet, wo die Welle bricht: links und rechts läuft sie hohl weiter. Links und rechts lehnen lenkt, nach vorn schneller, nach hinten bremst in die Tube. Form der Bank, Strand und Düne geschätzt.',licht:SOMMER};WAW.ohoss=1;TUNNEL.ohoss=[];
WELTEN.ohoss={len:400,rand:260,ufer:250,oben:0,zonen:[{id:'ohz',name:'La Gravière',a:0,b:1e9,sub:'Strand und Sandbank'}],gef:[[-80,0],[9300,0]],pipes:[{x:0,a:-900,b:-880,R:1,flach:.5,tief:1}]};
PARKS.ohoss.ev=[{id:'hodir',name:'Direkt auf die Welle',sub:'Du stehst gleich auf. Welle vorbei oder gestürzt: Die nächste kommt sofort.',a:220,x:12,th:0,direkt:1},{id:'hostr',name:'Vom Strand aus',sub:'Mit dem Brett ins Wasser laufen, hinauspaddeln, unter dem Weisswasser durchtauchen und deine Welle nehmen.',a:58,x:70,th:0,strand:1},{id:'holin',name:'Draussen im Line-up',sub:'Du liegst auf dem Brett und wartest auf die Welle. Klatschen oder Sprung: anpaddeln.',a:238,x:14,th:0},{id:'hogr',name:'Grosser Tag',sub:'Gut drei Meter, bricht weiter draussen, läuft schneller.',a:240,x:12,th:0,direkt:1,H:3.4},{id:'hoses',name:'Session: 3 Minuten',sub:'Drei Minuten, alles zählt.',a:220,x:12,th:0,direkt:1,zeitO:180,med:[1500,4500,9000]}];PARKS.ohoss.sp=[];
MEER.neu();


// ===== Variante 11, Runde 40 (Nachtliste: «Aarau: Brücken und Unterführungen»): zwei Ebenen in Aarau. Personenunterführungen am Bahnhof, Pont Neuf und die Brücke am Zollrain =====
// Lage und Länge nach OpenStreetMap, Höhen der Widerlager nach swisstopo. Geschätzt: Tiefe und Breite der Gänge, Wände, Licht. Vereinfacht: schiefe Rampen statt Treppen, sechzehn von rund zwanzig Aufgängen
// Runde 47: Sauerländertunnel (Strasse, 230 m). Verlauf nach OpenStreetMap, Gelände darüber nach swisstopo; Boden dazwischen gleichmässig fallend, Breite, Höhe und Portale geschätzt. Die zwei Ausfahrten im Westen sind zu einer zusammengezogen, Autos fahren keine hindurch
// Es gibt weiter nur eine Höhe je Ort und Fahrer: Y wählt die Ebene nach der Höhe, auf der er gerade ist
const UNT=(()=>{const A0=(x,d)=>AAR.y(x,d)+PER.lift(x,d),HOCH=2.75,sg=(x,d,p,h)=>{let m=1e9;for(let i=1;i<p.length;i++){const a=p[i-1],b=p[i],ex=b[0]-a[0],ed=b[1]-a[1],l=Math.hypot(ex,ed),t=((x-a[0])*ex+(d-a[1])*ed)/(l*l),k=klem(t,0,1);let q=Math.hypot(x-a[0]-k*ex,d-a[1]-k*ed)-h;if(t<0&&i===1||t>1&&i===p.length-1)q=Math.max(Math.abs((x-a[0])*ed-(d-a[1])*ex)/l-h,(t<0?-t:t-1)*l);if(q<m)m=q}return m};
 // Gänge: [Breite, Punkte]
 const G=[{w:5,p:[[228.2,237.9],[236,219],[247,190],[248,182],[255,162],[261,146],[267,131],[278,101],[286,85],[285.6,71],[287.5,64.6]]},{w:4,p:[[231.3,236.9],[203,226],[198.4,223]]},{w:4,p:[[162.4,146.4],[161.2,141],[171,119]]},{w:4,p:[[158.8,115.6],[165,107],[170,93],[176,77],[181,63],[186.3,51]]},{w:4,p:[[158.2,113.2],[171,119],[196,130],[203,139],[225,148],[233,146],[258,156]]}];
 // Strassentunnel: Boden von -3,4 m im Osten auf -12,1 m im Westen
 const TU=[[306.3,405.5],[292.2,409.9],[274.4,416],[263.4,420.4],[253.6,424.9],[236,435],[223.4,444.3],[213.8,454.8],[202,469.1],[165.9,518],[156.4,530.2],[143.5,549.6]],TL=[0];for(let i=1;i<TU.length;i++)TL.push(TL[i-1]+Math.hypot(TU[i][0]-TU[i-1][0],TU[i][1]-TU[i-1][1]));
 const TE=TL[TL.length-1],TB=[122,336,386,572],GT=[{w:8.6,p:TU,H:4.6,a:1}],TR=[[306.3,405.5,323.5,400.4,8.6,0,1],[143.5,549.6,134.6,561.4,8.6,0,1]],imT=(x,d)=>d>TB[2]&&d<TB[3]&&x>TB[0]&&x<TB[1];
 const tb=(x,d)=>{let b=1e9,s=0;for(let i=1;i<TU.length;i++){const a=TU[i-1],e=TU[i],l=TL[i]-TL[i-1],k=klem(((x-a[0])*(e[0]-a[0])+(d-a[1])*(e[1]-a[1]))/(l*l),0,1),q=Math.hypot(x-a[0]-k*(e[0]-a[0]),d-a[1]-k*(e[1]-a[1]));if(q<b){b=q;s=TL[i-1]+k*l}}return -3.4-8.7*s/TE};
 // Runde 88: Unterführung an der Aare unter der Flösserstrasse, vom Parkplatz zum Weg am Ufer und weiter unter dem Pont Neuf durch. Lage nach OpenStreetMap, Breite, Tiefe und Rampen geschätzt
 const fl=t=>[-482.1+t*.4653,511.2-t*.8851],FB=-12.25,GF=[{w:3.2,p:[fl(3.6),fl(8),fl(12.2)]}],imF=(x,d)=>d>484&&d<521&&x>-492&&x<-464,FR=[[...fl(4.6),...fl(-5.2),3.2,0,0,1],[...fl(11.4),...fl(25.6),3.2,0,0,1]];
 // Rampen: unten, Richtung nach oben, Länge, Breite
 const R=[[235.6,219.9,248.4,224.8],[198.4,223,185.6,217.9],[287.5,64.6,300.7,69.1],[185.6,52.6,198.8,56.8],[162,144.6,175.2,149.6],...PER.R,...TR,...FR].map(q=>{const l=Math.hypot(q[2]-q[0],q[3]-q[1]);return{x:q[0],d:q[1],ux:(q[2]-q[0])/l,ud:(q[3]-q[1])/l,l,w:q[4]||3.2,p:q[5],a:q[6],s:q[7],H:q[6]?4.6:HOCH}});
 const B0=[150,308,42,242],DACH=2.6,hh=(x,d)=>imT(x,d)?4.6:HOCH,boden=(x,d)=>imT(x,d)?tb(x,d):imF(x,d)?FB:-1+.0052*klem(d-60,0,175);
 // Brücken: Anfang, Ende, halbe Breite, Wölbung
 const br=(n,A,B,w,wo,a,b)=>{const l=Math.hypot(B[0]-A[0],B[1]-A[1]),ux=(B[0]-A[0])/l,ud=(B[1]-A[1])/l;return{n,x:A[0],d:A[1],ux,ud,l,w,wo,a,b,h0:A0(A[0]+ux*a,A[1]+ud*a),h1:A0(A[0]+ux*b,A[1]+ud*b)}};
 const B=[br('pont',[-469,519.4],[-520.7,620.7],8.2,1.05,-9,126),br('zoll',[-459,500],[-425,436],7,.25,-1,61)];
 const lok=(q,x,d)=>{const X=x-q.x,D=d-q.d;return[X*q.ux+D*q.ud,-X*q.ud+D*q.ux]};
 // Fahrbahn der Brücke an einer Stelle, sonst null. Am Anfang und Ende geht sie in den Boden über
 const deck=(x,d,rand=0)=>{if(x>-405||d<420)return null;for(const q of B){const [u,v]=lok(q,x,d);if(u<q.a||u>q.b||Math.abs(v)>q.w+rand)continue;const t=(u-q.a)/(q.b-q.a),k=klem(u/q.l,0,1),y=q.h0+(q.h1-q.h0)*t+q.wo*(1-(2*k-1)**2),e=Math.min(glatt((u-q.a)/7),glatt((q.b-u)/7));return{q,u,v,y:y*e+A0(x,d)*(1-e)}}return null};
 const nah=(x,d)=>imT(x,d)||imF(x,d)||x>B0[0]&&x<B0[1]&&d>B0[2]&&d<B0[3];
 const rampe=(x,d,r=0)=>{if(!nah(x,d))return null;for(const q of R){const [u,v]=lok(q,x,d);if(u>-r&&u<q.l+r&&Math.abs(v)<q.w/2+r)return{q,u,v}}return null};
 const rY=m=>{const q=m.q,t=klem(m.u/q.l,0,1),a=boden(q.x,q.d);return a+(A0(q.x+q.ux*q.l,q.d+q.ud*q.l)+.03-a)*(t*.6+glatt(t)*.4)};
 // Abstand zur Wand unten: kleiner als 0 = im Gang oder in der Rampe. Rampen sind oben offen
 const gang=(x,d)=>{let m=1e9;for(const g of imT(x,d)?GT:imF(x,d)?GF:G)m=Math.min(m,sg(x,d,g.p,g.w/2));return m},sd=(x,d)=>{let m=gang(x,d);for(const q of R){const [u,v]=lok(q,x,d);m=Math.min(m,Math.max(Math.abs(v)-q.w/2,(q.p?-1.4:-.6)-u,u-q.l-4))}return m};
 const U={G:[...G,...GT,...GF],hh,imT,TU,R,B,HOCH,DACH,boden,deck,rampe,rY,gang,sd,nah,lok,war:0,tief:0,
  // Ist etwas auf Höhe y an dieser Stelle unter dem Boden?
  unter(x,d,y){return nah(x,d)&&y<A0(x,d)-.9&&sd(x,d)<.5},
  hoehe(x,d,y,Y0){if(nah(x,d)){const m=rampe(x,d);if(m&&(m.u>DACH||this.tief||y!==undefined&&y<Y0-1.2))return rY(m);if(m)return Y0;if(y!==undefined&&(this.tief||y<boden(x,d)+hh(x,d)-.05&&y<Y0-1.2)&&gang(x,d)<0)return boden(x,d)}const b=deck(x,d);if(b&&(y===undefined||y>b.y-1.3))return b.y+(Y0-A0(x,d));return Y0},
  // Hauswände über den Gängen reichen nur so tief wie der Boden vor ihnen, sonst hängt der Sockel in den Gang
  fuss(a,b,y0){if(WE!=='oaarau'||!nah((a[0]+b[0])/2,(a[1]+b[1])/2))return y0;let m=1e9;const n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/2)+1;for(let i=0;i<=n;i++)m=Math.min(m,A0(a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n));return Math.max(y0,m-.4)},
  // Autos: wer der Brücke entlang fährt, ist oben, wer quer fährt, ist unten
  auto(c,x,d){const b=deck(x,d,1);return b&&Math.abs(Math.sin(c.h)*b.q.ux+Math.cos(c.h)*b.q.ud)>.75?b.y:A0(x,d)},
  // Fürs Strassenbild: Belag weglassen, wo die Rampe offen ist, und wo die Strasse auf der Brücke liegt
  loch(p,e){if(rampe(p[0],p[1],.3))return true;if(imT(p[0],p[1]))for(const q of R){if(!q.a)continue;const [u,v]=lok(q,p[0],p[1]);if(u>-5&&u<q.l-1.5&&Math.abs(v)<q.w/2+3.5&&p[1]>540)return true}if(!e)return false;const b=deck(p[0],p[1],1);if(!b||b.q.n!=='zoll')return false;const l=Math.hypot(e[0]-p[0],e[1]-p[1])||1;return Math.abs((e[0]-p[0])/l*b.q.ux+(e[1]-p[1])/l*b.q.ud)>.75},
  schieb(s,X,D,nx,nd){const O=OFFEN,c=Math.cos(O.th),n=Math.sin(O.th),q=n*nx+c*nd;O.setz(O.th,X-(s.x*c+s.d*n),D-(-s.x*n+s.d*c));O.px=X;O.pd=D;if(q>0){let z=Math.atan2(-nd,nx);if(Math.sin(z)*n+Math.cos(z)*c<0)z+=Math.PI;let e=z-O.th;e-=Math.round(e/6.283185)*6.283185;O.rot(e*.55+Math.sign(e||1)*.03,s);s.v*=1-.35*q;s.vx*=.2;if(s.v>4&&!(this.kr>s.t)){this.kr=s.t+.5;sfx('land')}}},
  // vor jedem Schritt der offenen Welt: Wände in den Gängen, Geländer oben, Decke, Anschieben auf der Rampe
  wand(s,dt){const O=OFFEN;if(WE!=='oaarau'||mode!=='play'||s.grind)return;const P=O.v2r(s.x,s.d);let [x,d]=P;
   if(nah(x,d)){const o=A0(x,d),m=rampe(x,d);
    // oben: das Geländer hält, wer rollt. Darüber springen geht. O.ly ist die Höhe im letzten Schritt
    if(m&&m.u>DACH-.1&&this.war===0&&O.ly!==undefined&&O.ly>o-.5&&(!s.air||(s.airT||0)<.13&&s.vy<1)&&o-rY(m)>.7){const h=m.q.w/2,z=m.v<0?-1:1,hinten=m.u-DACH<h-Math.abs(m.v),nx=hinten?-m.q.ux:-m.q.ud*z,nd=hinten?-m.q.ud:m.q.ux*z,k=(hinten?m.u-DACH:h-Math.abs(m.v))+.4;s.air=false;s.vy=0;this.schieb(s,x+nx*k,d+nd*k,-nx,-nd);s.y=surf(s.x,s.d);O.ly=s.y}
    else if(s.y<o-.55&&(sd(x,d)<1.6||this.war)){const w=sd(x,d);this.war=1;if(w>-.38){const e=.05,gx=(sd(x+e,d)-sd(x-e,d))/(2*e),gd=(sd(x,d+e)-sd(x,d-e))/(2*e),l=Math.hypot(gx,gd)||1,k=w+.4;this.schieb(s,x-gx/l*k,d-gd/l*k,gx/l,gd/l);if(!s.air)s.y=surf(s.x,s.d)}
     const f=boden(x,d);if(s.air&&(!m||m.u<DACH-.4)&&s.y>f+hh(x,d)-1.85){s.y=f+hh(x,d)-1.85;s.vy=Math.min(s.vy,0)}
     if(m&&!s.air&&!s.halt&&!s.zuFuss&&Math.sin(O.th)*m.q.ux+Math.cos(O.th)*m.q.ud>.2&&s.v<4.6)s.v=Math.min(4.6,s.v+7*dt)}
    else if(!m||s.y>o-.4)this.war=0}
   else this.war=0;
   const b=deck(x,d,1.5);if(b&&!s.air&&s.y>b.y-1.6&&Math.abs(b.v)>b.q.w-.65){const z=Math.sign(b.v),y=A0(x-b.q.ud*z*1.2,d+b.q.ux*z*1.2);if(b.y-y>.6){const k=Math.abs(b.v)-b.q.w+.7,nx=-b.q.ud*z,nd=b.q.ux*z;this.schieb(s,x-nx*k,d-nd*k,nx,nd);s.y=surf(s.x,s.d)}}},
  // Kamera: im Gang bleibt sie im Gang, tiefer und so nah wie nötig
  kd:0,kam(R,w,di,ho,yb){if(!OFFEN.an||WE!=='oaarau')return null;const P=OFFEN.v2r(R.x,R.d),t=nah(P[0],P[1])&&R.y<A0(P[0],P[1])-1.1&&sd(P[0],P[1])<.4;if(!t){if(this.kd){this.kd=Math.min(di,this.kd+.12);if(this.kd<di){const k=this.kd/di;if(this.kd>=di-.1)this.kd=0;return[di*k,ho-(1-k)*.7]}this.kd=0}return null}
   let f=1.6;for(let u=1.6;u<=Math.min(di,6.2);u+=.3){const q=OFFEN.v2r(R.x-Math.sin(w)*u,R.d-Math.cos(w)*u);if(sd(q[0],q[1])>-.55)break;f=u}const a=this.kd||di;this.kd=f<a?Math.max(f,a-.35):Math.min(f,a+.08);const q=OFFEN.v2r(R.x-Math.sin(w)*this.kd,R.d-Math.cos(w)*this.kd);this.tief=1;const m=rampe(q[0],q[1]);return[this.kd,m&&m.u>DACH+.2?Math.min(ho,2):Math.min(ho,hh(q[0],q[1])-1.05,boden(q[0],q[1])+hh(q[0],q[1])-.35-yb)]}};
 return U})();
window.UNT=UNT;
{const W=OW.oaarau,Y0=W.Y,m0=W.mauer,b0=W.boden,i0=W.innen,bau0=W.bau;
 W.unten=1;
 // o = 4: nur das Gelände, für Häuser und Strassen. OFFEN.grob: Bodennetz, immer das Gelände; über den Rampen fehlen dort die Felder (r3.js, stueck)
 W.Y=(x,d,o)=>{if(o===4)return Y0(x,d,4);if(OFFEN.grob)return Y0(x,d,1);return UNT.hoehe(x,d,S?S.y:undefined,Y0(x,d,o))};
 W.mauer=(x,d)=>S&&(UNT.unter(x,d,S.y)||UNT.rampe(x,d))?0:m0(x,d);
 W.boden=(x,d)=>UNT.rampe(x,d)||S&&UNT.unter(x,d,S.y)||(q=>q&&S&&S.y>q.y-1.3)(UNT.deck(x,d))?[0,1,0,0]:b0(x,d);
 W.innen=(x,d)=>{const b=UNT.deck(x,d,.4);if(b&&(!S||S.y>b.y-2))return true;return i0(x,d)||Math.hypot(x+525,d-630)<13};
 // Was auf einer Rampe, über einem Gang (es stünde sonst unten im Gang) oder im Weg der Brücke stünde, fällt weg. Alles andere bleibt an seinem Platz
 W.bau=function(H){const n=OBJ.length;bau0.call(this,H);const weg=o=>{const q=UNT.deck(o.x,o.d,.6);return UNT.rampe(o.x,o.d,1)||q&&q.y-AAR.y(o.x,o.d)>.3||UNT.nah(o.x,o.d)&&UNT.gang(o.x,o.d)<1};let z=0;for(let i=OBJ.length-1;i>=n;i--)if(OBJ[i].t!=='aarau11'&&weg(OBJ[i])){OBJ.splice(i,1);z++}this.moebel=this.moebel.filter(o=>!weg(o)||(z++,false));this.immer=[OBJ.find(o=>o.t==='aarau11')];this.wegen=z};
 PARKS.oaarau.ev.push({id:'oaau',name:'Unterführungen',sub:'Vom Bahnhofplatz hinunter und unter den Gleisen durch auf die andere Seite.',a:154,x:186.8,th:249},{id:'oaap',name:'Pont Neuf, oben',sub:'Über die Brücke auf die andere Seite der Aare und zurück.',a:505,x:-461.6,th:333},{id:'oaag',name:'Auf dem Perron',sub:'Unter dem Dach zwischen den Gleisen. Aufgänge führen in die Unterführungen, Bänke zum Sliden.',a:101.7,x:186.4,th:68.3},{id:'oaas',name:'Sauerländertunnel',sub:'Durch den Strassentunnel unter dem Quartier hinunter Richtung Aare, 230 Meter ohne Autos.',a:393.6,x:350,th:285},{id:'oaaf',name:'Unterführung an der Aare',sub:'Vom Parkplatz unter der Flösserstrasse durch ans Ufer, dann unter dem Pont Neuf weiter.',a:484.5,x:-468.0,th:332.3});
 PARKS.oaarau.unter=PARKS.oaarau.unter.replace('Fassaden, viele Dächer','Dazu die Unterführungen am Bahnhof und zwei Brücken; Tiefe und Breite der Gänge geschätzt, Rampen statt Treppen. Am Bahnhof Perrons und Dächer nach Karte, ihre Höhen geschätzt. Fassaden, viele Dächer');
 {const o0=offenNach;offenNach=function(s,dt){if(OFFEN.W.unten){PER.wand(s,dt);if(mode==='play')UNT.wand(s,dt)}return o0(s,dt)}}
 {const f0=festNah;festNah=function(s,P){if(OFFEN.W.unten&&UNT.unter(P[0],P[1],s.y)){OFFEN.fP=[P[0],P[1]];return false}return f0(s,P)}}}

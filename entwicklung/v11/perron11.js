
// ===== Variante 11, Runde 46: Bahnhof Aarau. Perrons mit Kanten, elf Aufgänge aus den Unterführungen, offene Dächer statt Klötze, Züge fahren durch den Bahnhof und halten =====
// Nach OpenStreetMap: Lage der Dächer und des Perrons im Süden, Lage und Richtung der Aufgänge, Gleise. Geschätzt: Kante 55 cm (üblich in der Schweiz), Länge der mittleren Perrons (so lang wie ihr Dach), Dachhöhe, Stützen, Bänke, schiefe Enden. Vereinfacht: Rampen statt Treppen, keine Lifte und Fahrleitungen
// u läuft den Gleisen entlang nach Osten, v quer dazu nach Norden
const PER=(()=>{const C=.92881,N=.37057,uv=(x,d)=>[(x-200)*C+(d-100)*N,-(x-200)*N+(d-100)*C],xd=(u,v)=>[200+u*C-v*N,100+u*N+v*C],HO=.55,ENDE=7;
 // s: so breit läuft der Rand nach Süden schief aus (dort liegt kein Gleis)
 const P=[{n:1,lo:[[-72,15.9],[100,16.3],[150,16.5],[180,16.7],[214,16.4]],hi:[[-72,23.4],[-60,23.5],[130,25],[146,22.9],[214,22.6]]},
  {n:2,lo:[[-72,.7],[-40,.1],[0,-.3],[60,-.6],[100,-.4],[152,1]],hi:[[-72,8.5],[60,8.5],[152,9]]},
  {n:3,lo:[[-72,-15],[-40,-15.8],[0,-16.6],[40,-17],[100,-16.2],[152,-14.4]],hi:[[-72,-7.1],[60,-7.4],[152,-6.7]]},
  {n:4,s:2.6,lo:[[-164,-25.4],[-100,-26.2],[-46,-29.2],[182,-29.4],[200,-25],[227,-22.3],[287,-18.3],[315,-15.5]],hi:[[-164,-21.6],[-102,-22.2],[-46,-23.2],[25,-24.5],[62,-24.5],[99,-23.8],[154,-21.8],[210,-18.7],[263,-15.3],[315,-12.6]]}];
 for(const q of P){q.a=q.lo[0][0];q.b=q.lo[q.lo.length-1][0]}
 const ip=(L,u)=>{let i=1;while(i<L.length-1&&L[i][0]<u)i++;const a=L[i-1],b=L[i];return a[1]+(b[1]-a[1])*klem((u-a[0])/(b[0]-a[0]),0,1)};
 const wo=(x,d)=>{if(x<30||x>520||d<0||d>270)return null;const [u,v]=uv(x,d);for(const q of P){if(u<=q.a||u>=q.b)continue;const l=ip(q.lo,u),h=ip(q.hi,u);if(v<l-(q.s||0)||v>h)continue;return{q,u,v,l,h,y:HO*Math.min(1,(u-q.a)/ENDE,(q.b-u)/ENDE)*(v<l?1-(l-v)/q.s:1)}}return null};
 // Aufgänge: von der Wand des Gangs weg, u, v, Richtung, Breite
 const LANG=14,auf=[[-31.7,19.1,-1],[76,19.6,1],[-32.3,4.2,-1],[-28.6,4.3,1],[76,4.4,1],[-32.7,-12.1,-1],[-28.9,-12.3,1],[75.6,-12.7,1],[-33.2,-27.3,-1,2.6],[-29.4,-27.5,1,2.6],[70.4,-27.9,-1,2.6]];
 const R=auf.map(([u,v,z,w])=>{const a=xd(u,v),b=xd(u+z*LANG,v);return[a[0],a[1],b[0],b[1],w||3.2,1]});
 // Stützen der Perrondächer in der Mitte, nicht auf einem Aufgang
 const S=[];for(const [k,a,b,v,d] of [[1,-58,142,4.6,12.5],[2,-58,142,-11.9,12.5],[3,-58,178,-25.4,12.5],[0,145,208,20.4,12.5]])for(let u=a;u<=b;u+=d)if(!auf.some(r=>Math.abs(r[1]-v)<(k===3?2.1:3)&&(u-r[0])*r[2]>-2&&(u-r[0])*r[2]<LANG+6)){const p=xd(u,v);S.push({x:p[0],d:p[1],u,v,k})}
 const ZUG=[[-32.3,23.2,1.6,37.4,39.7,52.2,71.5,64.4,156.7,97.9,228.9,127.0,364.0,181.6,464.2,220.4,539.5,249.2,646.5,290.0,656.8,293.6,674.6,299.9,693.6,306.0,745.5,321.7,768.4,329.2,784.5,334.7,827.4,347.9,835.2,350.2,887.2,365.2,931.6,377.3,955.0,383.2,1007.6,395.7,1566.5,520.6],[-19.5,-5.7,32.3,16.2,86.9,38.0,192.9,77.7,241.1,96.2,300.6,120.9,345.0,140.4,382.1,157.6,468.6,198.8,500.0,213.0,522.7,222.7,546.7,232.4,578.1,244.8,600.3,254.1,638.5,271.6,648.6,275.9,665.8,282.7,672.3,285.1,710.4,298.9,750.0,312.7,788.2,325.4,824.9,336.8,847.0,343.4,889.5,355.4,933.9,367.0,984.0,379.1,1009.7,385.0,1357.6,462.7]].map(q=>{const p=[];for(let i=0;i<q.length;i+=2)p.push([q[i],q[i+1]]);return p});
 const G={P,R,S,ZUG,uv,xd,ip,wo,HO,ENDE,z:null,lift(x,d){const m=wo(x,d);return m?m.y:0},
  saeule(x,d){if(x<120||x>420||d<30||d>210)return false;for(const s of S)if(Math.abs(s.x-x)<.32&&Math.abs(s.d-d)<.32)return true;return false},
  // Wo ein Zug auf seinem Weg am Bahnhof hält: Mitte der Dächer
  halt(z){let s=0,b=1e9;for(let i=1;i<z.P.length;i++){const p=z.P[i-1],q=z.P[i],a=uv(p[0],p[1])[0],e=uv(q[0],q[1])[0];if(a<=40&&e>40)b=z.L[i-1]+(z.L[i]-z.L[i-1])*(40-a)/(e-a)}return b},
  // Tempo eines Zuges: vor dem Halt bremsen, dort 16 Sekunden stehen, dann anfahren
  tempo(z){const a=(z.ha-z.s)*Math.sign(z.v),v=Math.abs(z.v);if(a>0&&!z.war){if(a<.4){z.war=1;z.pause=16;return 0}return Math.min(1,Math.sqrt(1.7*a)/v+.012)}if(a<-160||a>160)z.war=0;return z.war?Math.min(1,Math.sqrt(1.4*Math.abs(a))/v+.03):1},
  // vor jedem Schritt: die Kante hält, wer von den Gleisen kommt und nicht springt. Züge
  wand(s,dt){const O=OFFEN;if(mode!=='play'||s.grind)return;const [x,d]=O.v2r(s.x,s.d),m=wo(x,d);
   if(m&&m.y>.3&&!UNT.rampe(x,d)&&!UNT.unter(x,d,s.y)){const top=AAR.y(x,d)+m.y;if(s.air?s.y<top-.35:O.ly!==undefined&&O.ly<top-.32){const un=m.v-m.l,ob=m.h-m.v,e=Math.min(m.u-m.q.a,m.q.b-m.u);if(!m.q.s||ob<un){const z=un<ob?-1:1,k=Math.min(un,ob)+.3;if(k<2){s.air=false;s.vy=0;UNT.schieb(s,x-N*z*k,d+C*z*k,N*z,-C*z);s.y=surf(s.x,s.d);O.ly=s.y}}}}
   if(this.z&&!(s.safe>0)&&x>-40)for(const z of this.z)for(const w of z.W){if(!w.visible)continue;const X=x-w.position.x,D=d+w.position.z;if(X*X+D*D>170||s.y>w.position.y+4.2||s.y<w.position.y-.8)continue;const c=Math.cos(w.rotation.y),n=Math.sin(w.rotation.y),q=X*c+D*n,l=X*n-D*c;if(Math.abs(q)<1.6&&Math.abs(l)<11.7){if(z.pause>0||Math.abs(z.ha-z.s)<1){const k=(1.68-Math.abs(q))*Math.sign(q||1),t=Math.sign(q||1);UNT.schieb(s,x+c*k,d+n*k,-c*t,-n*t)}else crash('Zu nah am Zug');return}}}};
 return G})();
window.PER=PER;
// Die offenen Dächer sind in den Kartendaten Häuser mit 3,5 m Höhe
for(const h of AAR.P)h.frei=AARI.h[h.n][0]===35;
{const W=OW.oaarau,Y0=W.Y,b0=W.boden,bau0=W.bau;
 // o = 1: Bodennetz, o = 4: Gelände für Häuser und Strassen; beide ohne Perron
 W.Y=(x,d,o)=>Y0(x,d,o)+(o===1||o===4?0:PER.lift(x,d));
 W.mauer=(x,d)=>{if(PER.saeule(x,d))return AAR.y(x,d)+5;const q=AAR.haus(x,d,.3,1);return q&&!AAR.gang(x,d)?AAR.oben(q):0};
 W.boden=(x,d)=>PER.lift(x,d)>.05?[0,1,0,0]:b0(x,d);
 W.nachher=H=>{const {rail,O}=H;for(const [u,v,l] of [[9,4.6,3.4],[34,4.6,3.4],[109,4.6,3.4],[9,-11.9,3.4],[34,-11.9,3.4],[109,-11.9,3.4],[12,22.4,3.4],[62,22.4,3.4],[9,-27.6,3],[34,-27.6,3]]){const p=PER.xd(u,v),R=rail(p[0],p[1],l,{rh:.45,box:1,col:0,dorf:1});R.ro=1.19115}
  for(const [u,v,n,k] of [[20,2,3,3],[60,2,2,5],[-10,-14.6,2,4],[52,-9.4,3,6],[24,18.4,3,2],[18,-26.4,2,5]]){const p=PER.xd(u,v);O({t:'leute',x:p[0],d:p[1],n,k,ab:1,ro:u})}};
 W.bau=function(H){bau0.call(this,H);W.nachher(H)}}

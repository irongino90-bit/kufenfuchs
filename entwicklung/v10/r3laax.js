// ===== Laax: Crap Sogn Gion und Nagens (Runde 78) =====
// Grundrisse aus dem Luftbild (© swisstopo), Ansichten nach Fotos, Massstab 0,85. Höhen geschätzt. Ohne Schriftzüge und Logos, das Pixelmuster ist eigen (Zufall)
// Achsen: a = quer, c = talwärts (wird -z), y = oben
class Haus{constructor(s){this.p=[];this.f=[];this.m=[];this.g=[];this.r=nr2(s);this.t=new T.Color()}
 tri(a,b,c,o,f,m){const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[c[0]-a[0],c[1]-a[1],c[2]-a[2]],n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];if(n[0]*o[0]+n[1]*o[1]+n[2]*o[2]<0){const h=b;b=c;c=h}if(m==='g'){this.g.push(...a,...b,...c);return}this.p.push(...a,...b,...c);this.t.set(f);for(let i=0;i<3;i++){this.f.push(this.t.r,this.t.g,this.t.b);this.m.push(m||0)}}
 quad(a,b,c,d,o,f,m){this.tri(a,b,c,o,f,m);this.tri(a,c,d,o,f,m)}
 // Kiste um (a,y,c) mit Breite, Höhe, Tiefe, gedreht um w
 kiste(a,y,c,b,h,t,f,m,w){const C=Math.cos(w||0),S=Math.sin(w||0),P=(i,j,k)=>{const u=i*b/2,v=k*t/2;return[a+u*C+v*S,y+j*h/2,-(c-u*S+v*C)]},N=(x,z)=>[x*C+z*S,0,x*S-z*C];
  this.quad(P(-1,1,-1),P(1,1,-1),P(1,1,1),P(-1,1,1),[0,1,0],f,m);this.quad(P(-1,-1,-1),P(1,-1,-1),P(1,-1,1),P(-1,-1,1),[0,-1,0],f,m);for(const s of [-1,1]){this.quad(P(s,-1,-1),P(s,1,-1),P(s,1,1),P(s,-1,1),N(s,0),f,m);this.quad(P(-1,-1,s),P(1,-1,s),P(1,1,s),P(-1,1,s),N(0,s),f,m)}}
 // Balken von Punkt zu Punkt [a,y,c]
 stab(p,q,d,f,m){const l=Math.hypot(q[0]-p[0],q[1]-p[1],q[2]-p[2]),u=[(q[0]-p[0])/l,(q[1]-p[1])/l,(q[2]-p[2])/l],s=Math.abs(u[1])>.9?[1,0,0]:[0,1,0],x=[u[1]*s[2]-u[2]*s[1],u[2]*s[0]-u[0]*s[2],u[0]*s[1]-u[1]*s[0]],xl=Math.hypot(...x),X=x.map(v=>v/xl*d/2),Y=[(u[1]*X[2]-u[2]*X[1]),(u[2]*X[0]-u[0]*X[2]),(u[0]*X[1]-u[1]*X[0])],e=[[1,1],[1,-1],[-1,-1],[-1,1]].map(([i,j])=>[X[0]*i+Y[0]*j,X[1]*i+Y[1]*j,X[2]*i+Y[2]*j]),W=(b,o)=>[b[0]+o[0],b[1]+o[1],-(b[2]+o[2])];for(let i=0;i<4;i++){const A=e[i],B=e[(i+1)%4];this.quad(W(p,A),W(q,A),W(q,B),W(p,B),[A[0]+B[0],A[1]+B[1],-(A[2]+B[2])],f,m)}}
 // Säule mit n Ecken, unten r1, oben r2
 rund(a,c,r1,r2,y0,y1,n,f,m,deckel){const P=(r,i,y)=>{const w=(i+.5)/n*2*Math.PI;return[a+Math.sin(w)*r,y,-(c+Math.cos(w)*r)]};for(let i=0;i<n;i++){const w=(i+1)/n*2*Math.PI;this.quad(P(r1,i,y0),P(r1,i+1,y0),P(r2,i+1,y1),P(r2,i,y1),[Math.sin(w),0,-Math.cos(w)],f,m);if(deckel)this.tri([a,y1,-c],P(r2,i,y1),P(r2,i+1,y1),[0,1,0],deckel,4)}}
 // Körper über einem Grundriss: Wände und Dach
 koerper(G,y0,y1,f,m,df,dm){const n=G.length,z=[G.reduce((s,p)=>s+p[0],0)/n,G.reduce((s,p)=>s+p[1],0)/n];for(let i=0;i<n;i++){const p=G[i],q=G[(i+1)%n],o=this.aus(G,i);this.quad([p[0],y0,-p[1]],[q[0],y0,-q[1]],[q[0],y1,-q[1]],[p[0],y1,-p[1]],[o[0],0,-o[1]],f,m);this.tri([z[0],y1,-z[1]],[p[0],y1,-p[1]],[q[0],y1,-q[1]],[0,1,0],df||f,dm===undefined?m:dm)}
  // Dachrand
  for(let i=0;i<n;i++){const p=G[i],q=G[(i+1)%n];this.stab([p[0],y1+.18,p[1]],[q[0],y1+.18,q[1]],.42,f,m)}}
 aus(G,i){const n=G.length,p=G[i],q=G[(i+1)%n];let A=0;for(let k=0;k<n;k++){const u=G[k],v=G[(k+1)%n];A+=u[0]*v[1]-v[0]*u[1]}const l=Math.hypot(q[0]-p[0],q[1]-p[1]),s=A>0?1:-1;return[(q[1]-p[1])/l*s,-(q[0]-p[0])/l*s]}
 // Fläche auf der Wand G[i]: von s0 bis s1 (Meter ab G[i]), y0 bis y1, vor der Wand um v
 wand(G,i,s0,s1,y0,y1,v,f,m){const p=G[i],q=G[(i+1)%G.length],l=Math.hypot(q[0]-p[0],q[1]-p[1]),u=[(q[0]-p[0])/l,(q[1]-p[1])/l],o=this.aus(G,i),P=(s,y)=>[p[0]+u[0]*s+o[0]*v,y,-(p[1]+u[1]*s+o[1]*v)];this.quad(P(s0,y0),P(s1,y0),P(s1,y1),P(s0,y1),[o[0],0,-o[1]],f,m)}
 lang(G,i){const p=G[i],q=G[(i+1)%G.length];return Math.hypot(q[0]-p[0],q[1]-p[1])}
 // Fensterband: n Fenster der Breite b, mit hellem Rahmen
 band(G,i,y0,y1,n,b,rf,rand){const l=this.lang(G,i),r=rand===undefined?1.2:rand,w=(l-2*r)/n;for(let k=0;k<n;k++){const m=r+w*(k+.5);this.wand(G,i,m-b/2-.13,m+b/2+.13,y0-.13,y1+.13,.05,rf,0);const h=b>1.7?2:1;for(let j=0;j<h;j++)this.wand(G,i,m-b/2+j*b/h+.05,m-b/2+(j+1)*b/h-.05,y0,y1,.09,0,'g')}}
 // Pixelmuster: graue Platten in Gruppen, Dichte d
 pixel(G,i,y0,y1,d,s){const l=this.lang(G,i),e=s||.8,nx=Math.floor(l/e),ny=Math.floor((y1-y0)/e*1.6),x0=(l-nx*e)/2,h=(y1-y0)/ny,F=['#23272b','#4b5157','#7d848a','#a9afb4','#c9cdd0'],B=new Map();let n=Math.round(nx*ny*d/3);while(n-->0){let x=Math.floor(this.r()*nx),y=Math.floor(this.r()*ny);const f=F[Math.floor(this.r()*5)];for(let k=0;k<2+this.r()*4;k++){if(x>=0&&x<nx&&y>=0&&y<ny)B.set(x+','+y,f);this.r()<.62?x+=this.r()<.5?1:-1:y+=this.r()<.5?1:-1}}for(const [k,f] of B){const [x,y]=k.split(',').map(Number);this.wand(G,i,x0+x*e,x0+(x+1)*e,y0+y*h,y0+(y+1)*h,.025,f,0)}}
 gelaender(L,y,f){for(let i=0;i<L.length-1;i++){const p=L[i],q=L[i+1],l=Math.hypot(q[0]-p[0],q[1]-p[1]),n=Math.max(1,Math.round(l/2));for(const h of [.55,1.05])this.stab([p[0],y+h,p[1]],[q[0],y+h,q[1]],.05,f,8);for(let k=0;k<=n;k++){const a=p[0]+(q[0]-p[0])*k/n,c=p[1]+(q[1]-p[1])*k/n;this.stab([a,y,c],[a,y+1.05,c],.06,f,8)}}}
 // Tisch mit zwei Bänken, Holz
 tisch(a,y,c,w){const C=Math.cos(w),S=Math.sin(w),K=(u,v,h,b,hh,t,f,m)=>this.kiste(a+u*C+v*S,y+h,c-u*S+v*C,b,hh,t,f,m,w);K(0,0,.74,2,.07,.8,'#8a6646',1);K(0,.62,.44,2,.06,.3,'#8a6646',1);K(0,-.62,.44,2,.06,.3,'#8a6646',1);for(const u of [-.75,.75])K(u,0,.36,.08,.72,1.4,'#4a4f55',8)}
 fertig(){const g=new T.Group(),G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(this.p,3));G.setAttribute('color',new T.Float32BufferAttribute(this.f,3));G.setAttribute('aM',new T.BufferAttribute(new Float32Array(this.m),1));G.computeVertexNormals();const a=new T.Mesh(G,SMAT.matt);a.castShadow=a.receiveShadow=true;g.add(a);const Q=new T.BufferGeometry(),n=this.g.length/3;Q.setAttribute('position',new T.Float32BufferAttribute(this.g,3));Q.setAttribute('color',new T.Float32BufferAttribute(new Float32Array(n*3).map((_,i)=>[.035,.06,.085][i%3]),3));Q.setAttribute('aW',new T.BufferAttribute(fensterNr(Q),1));Q.computeVertexNormals();g.add(new T.Mesh(Q,SMAT.glas));return g}}
const nr2=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const LX_WS='#eceef0',LX_BT='#a5a9ab',LX_SN='#f3f7fb',LX_ST='#8d969e',LX_HO='#8f6b49';
// Crap Sogn Gion: Rundbau auf Stiel mit zwei Fensterringen und Rippen, geknickter Trakt, Blechdach-Halle, Bahnhalle oben, Terrassen
function csgHaus(){const h=new Haus(78),V=P=>P.map(p=>[p[0]-9,p[1]+22]),X=-9,Z=22,N=16;
 // Stiel und schräge Unterseite
 h.rund(X,Z,5.6,5.6,-13,5,20,LX_WS,3);h.rund(X,Z,5.6,11.7,4.9,7.6,N,'#c3c7ca',3);
 const R=y=>11.8-(y-7.6)*.07,ring=(y0,y1,f)=>h.rund(X,Z,R(y0),R(y1),y0,y1,N,f,3),pk=(i,r,y)=>{const w=(i+.5)/N*2*Math.PI;return[X+Math.sin(w)*r,y,Z+Math.cos(w)*r]};
 ring(7.6,8.7,LX_WS);ring(10.6,12.4,LX_WS);ring(14.2,16,LX_WS);
 const F=['#2a2e32','#585e64','#8b9197','#b4b9bd'];
 for(let i=0;i<N;i++){const w=(i+1)/N*2*Math.PI,o=[Math.sin(w),0,-Math.cos(w)],q=(t,y,v)=>{const a=pk(i,R(y)+v,y),b=pk(i+1,R(y)+v,y);return[a[0]+(b[0]-a[0])*t,y,-(a[2]+(b[2]-a[2])*t)]};
  for(const [y0,y1] of [[8.7,10.6],[12.4,14.2]]){h.quad(q(.04,y0,-.25),q(.96,y0,-.25),q(.96,y1,-.25),q(.04,y1,-.25),o,0,'g');h.stab([q(.5,y0,-.2)[0],y0,-q(.5,y0,-.2)[2]],[q(.5,y1,-.2)[0],y1,-q(.5,y1,-.2)[2]],.1,'#50575d',8);for(const y of [y0,y1])h.stab([q(0,y,-.1)[0],y,-q(0,y,-.1)[2]],[q(1,y,-.1)[0],y,-q(1,y,-.1)[2]],.16,'#d4d8da',3)}
  // Rippe an jeder Ecke, etwas über den Dachrand hinaus
  h.stab(pk(i,R(7.4)+.12,7.4),pk(i,R(16.3)+.12,16.3),.36,LX_WS,3);
  for(const [y0,y1,n] of [[7.7,8.6,2],[10.7,12.3,3],[14.3,15.9,3]])for(let k=0;k<n;k++)if(h.r()<.62){const t=.06+h.r()*.6,b=.12+h.r()*.2,y=y0+Math.floor(h.r()*2)*(y1-y0)/2,f=F[Math.floor(h.r()*4)];h.quad(q(t,y,.03),q(t+b,y,.03),q(t+b,y+(y1-y0)/2,.03),q(t,y+(y1-y0)/2,.03),o,f,0)}
  // Platten auf der Unterseite
  if(h.r()<.8){const f=F[Math.floor(h.r()*4)],u=.2+h.r()*.4,U=(t,s)=>{const r=5.6+(11.7-5.6)*s,y=4.9+2.7*s,a=pk(i,r,y),b=pk(i+1,r,y);return[a[0]+(b[0]-a[0])*t,y-.05,-(a[2]+(b[2]-a[2])*t)]},s=.45+h.r()*.35;h.quad(U(u,s),U(u+.3,s),U(u+.3,s+.16),U(u,s+.16),[0,-1,0],f,0)}
  // Dachring mit Schnee, Innenhof tiefer
  const a=pk(i,R(16)-.2,16),b=pk(i+1,R(16)-.2,16),c=pk(i+1,5.6,16.15),d=pk(i,5.6,16.15);h.quad([a[0],15.7,-a[2]],[b[0],15.7,-b[2]],[c[0],16,-c[2]],[d[0],16,-d[2]],[0,1,0],LX_SN,4);h.quad([d[0],16,-d[2]],[c[0],16,-c[2]],[c[0],14.6,-c[2]],[d[0],14.6,-d[2]],[-o[0],0,-o[2]],LX_BT,3);h.tri([X,14.7,-Z],[d[0],14.6,-d[2]],[c[0],14.6,-c[2]],[0,1,0],LX_SN,4)}
 h.gelaender(Array.from({length:N+1},(_,i)=>{const p=pk(i,R(16)-.1,16);return[p[0],p[2]]}),16.1,LX_ST);h.stab([X,14.6,Z],[X,19.5,Z],.14,LX_ST,8);h.kiste(X,18.8,Z,.8,.5,.8,LX_WS,0);
 // Anbau am Rundbau und geknickter Trakt
 const AN=V([[8.4,-18.8],[-2.1,-20.9],[-4.4,-7],[6.1,-5.5]]),FL=V([[9.7,-32.1],[-1.1,-33.2],[-3.6,-19.6],[8,-18.5]]),KN=V([[10.2,-53.3],[.3,-45.3],[-1.1,-33.2],[9.7,-32.1],[17.9,-37.9]]),BL=V([[28.2,-60],[11.1,-49.4],[18.1,-38],[34.8,-49.5]]),B1=V([[3.6,-65.9],[-8.6,-54.3],[-.1,-45.2],[10.6,-54.2]]),B2=V([[15.3,-70.6],[3.6,-65.9],[10.6,-54.2],[22.1,-61.9]]);
 h.koerper(AN,-12,8.6,LX_WS,3,LX_SN,4);for(const [i,n] of [[1,3],[3,4]]){h.pixel(AN,i,-1,8.4,.3);h.band(AN,i,5.4,7,n,1.7,'#dfe3e5');h.band(AN,i,2,3.5,n,1.5,'#dfe3e5')}
 h.koerper(FL,-9,11,LX_WS,3,LX_SN,4);h.koerper(KN,-6,11.6,LX_WS,3,LX_SN,4);
 for(const [G,i,n] of [[FL,1,5],[FL,3,5],[KN,0,4],[KN,1,4],[KN,3,3]]){h.pixel(G,i,-2,10.8,.42);h.band(G,i,8.1,9.7,n,1.75,'#dfe3e5');h.band(G,i,4.9,6.4,n,1.6,'#dfe3e5')}
 h.kiste(-2,12.4,-22,3.2,1.5,2.4,LX_ST,8,.3);h.kiste(-5,12.1,-7,1.2,.8,1.2,LX_WS,0);h.kiste(-1,12.1,-14,1.2,.8,1.2,LX_WS,0);
 // Halle mit hellem Blechdach (leicht geneigt), Glasfront zur Terrasse
 h.koerper(BL,-3,9.4,LX_WS,3,'#dbe4ec',8);{const l=h.lang(BL,2);for(let k=0;k<Math.floor(l/2.6);k++)h.wand(BL,2,1+k*2.6,1+k*2.6+2.35,3.6,7.6,.08,0,'g');for(let k=0;k<=8;k++){const p=BL[0],q=BL[1],r=BL[3],s=BL[2],t=k/8;h.stab([p[0]+(r[0]-p[0])*t,9.5,p[1]+(r[1]-p[1])*t],[q[0]+(s[0]-q[0])*t,9.5,q[1]+(s[1]-q[1])*t],.1,'#c4d0da',8)}}h.pixel(BL,3,1,9,.36);h.pixel(BL,2,7.9,9.2,.4,.7);
 // Bahnhalle: zwei hohe Körper, offene Einfahrten für die Kabinen
 h.koerper(B2,-2,13.2,LX_WS,3,LX_SN,4);h.koerper(B1,-6,14.8,LX_WS,3,LX_SN,4);h.pixel(B1,1,0,14.4,.34,.95);h.pixel(B1,0,4,14.4,.3,.95);h.pixel(B2,0,4,13,.3,.95);h.pixel(B2,3,3,13,.34,.95);
 {const l=h.lang(B1,1);h.wand(B1,1,1.4,l-1.4,5.2,11.8,.07,'#15191d',0);h.wand(B1,1,l/2-.2,l/2+.2,5.2,11.8,.12,LX_BT,3);for(const y of [5,11.9])h.wand(B1,1,1.1,l-1.1,y-.2,y+.2,.14,'#e2b13a',0)}{const l=h.lang(B2,3);h.wand(B2,3,1.5,l-1.5,5.5,11.3,.07,'#15191d',0)}
 // Terrassen aus Holz mit Tischen, Treppe hinunter auf den Platz
 const D1=V([[14.9,-37],[8.2,-31.4],[6.6,-18.8],[4.6,-9],[10.2,-5],[15.6,-23.3],[22,-34.8]]),yD=3.6;h.koerper(D1,-6,yD,LX_BT,3,LX_HO,1);h.gelaender([D1[3],D1[4],D1[5],D1[6]],yD,LX_ST);h.pixel(D1,4,-2,3.2,.22,.95);h.pixel(D1,3,-4,3.2,.25,.95);h.pixel(D1,5,0,3.2,.2,.95);for(const [a,c,w] of [[2.6,3.8,.2],[3.6,-.2,.24],[4.4,-4.4,.28],[2,-7.5,.24],[7.2,-9.2,.7],[3.6,-11,.5]])h.tisch(a,yD,c,w);
 for(let k=0;k<9;k++)h.kiste(8.4+k*.42,yD-.2-k*.38,-2.6+k*.12,.46,.16,3,LX_ST,8,.29);
 // Masten und Antennen
 for(const [a,c,y,H] of [[-16,-26,14.8,13],[-7,-34,14.8,8],[4,-40,13.2,6]]){h.stab([a,y,c],[a,y+H,c],.2,'#c9ced2',8);for(let k=1;k<4;k++)h.stab([a-.7,y+H*k/4,c],[a+.7,y+H*k/4,c],.07,'#c9ced2',8);h.kiste(a+.3,y+H*.7,c,.35,1.2,.25,LX_WS,0)}
 return h.fertig()}
// Berghaus Nagens: braunes Holzhaus mit Satteldach, zwei achteckige Glaspavillons, grosse Terrasse auf Stützen, weisse Stationshalle
function nagensHaus(){const h=new Haus(79),BR='#5a4536',HB='#7a4f34',DA='#4a4641',yT=2.4;
 const HA=[[13.2,-13.4],[-9.2,-13.4],[-9.2,1],[13.2,1]],TE=[[33.9,-6.2],[26.5,-3.7],[13.2,1],[-9.2,1],[-28.9,-1.2],[-31.7,3],[-28.3,9.5],[20.9,20],[30.2,12.5]],NO=[[29,-17.5],[13,-17.5],[13,-22],[-22.2,-24.6],[-22.8,-12],[-9.2,-12],[13.2,-12],[29,-5]];
 // Nordteil mit flachem Dach
 h.koerper(NO,-3,5.6,LX_WS,3,LX_SN,4);for(const i of [0,2,3])h.band(NO,i,2.9,4.6,Math.max(3,Math.round(h.lang(NO,i)/4)),1.7,'#8a8f93');
 // Erdgeschoss weiss, darüber Holz, Satteldach mit First quer zum Hang
 h.koerper(HA,-4,5.6,LX_WS,3);h.band(HA,2,2.9,5,6,2.5,'#4d4a46');const O=[[12.8,-13],[-8.8,-13],[-8.8,.4],[12.8,.4]];h.koerper(O,5.6,11,BR,1);
 for(const [i,n] of [[1,4],[3,4],[0,5],[2,6]])h.band(O,i,7.1,8.6,n,1.25,'#eceae4');
 {const f=-6.3,yf=14.6,yt=10.7,a0=-10.6,a1=14.6,c0=-14.9,c1=2.3;for(const [c,s] of [[c0,-1],[c1,1]]){h.quad([a0,yt,-c],[a1,yt,-c],[a1,yf,-f],[a0,yf,-f],[0,1,-s*.4],DA,0);h.quad([a0,yt-.3,-c],[a1,yt-.3,-c],[a1,yf-.3,-f],[a0,yf-.3,-f],[0,-1,0],HB,1);h.quad([a0+.5,yt+.32,-(c-s*.5)],[a1-.5,yt+.32,-(c-s*.5)],[a1-.5,yf+.24,-f],[a0+.5,yf+.24,-f],[0,1,-s*.4],LX_SN,4);h.stab([a0,yt-.1,c],[a1,yt-.1,c],.34,HB,1)}
  for(const a of [-8.8,12.8]){const s=a>0?1:-1;h.tri([a,11,13],[a,11,-.4],[a,14.35,-f],[s,0,0],BR,1);for(const c of [c0,c1])h.stab([s>0?a1:a0,yt-.1,c],[s>0?a1:a0,yf-.1,f],.36,HB,1);h.quad([a+s*.06,11.4,7.6],[a+s*.06,11.4,5],[a+s*.06,12.7,5],[a+s*.06,12.7,7.6],[s,0,0],0,'g')}
  // Balkone an beiden Giebeln und zur Terrasse
  h.kiste(2,6.4,1.1,21,.16,1.5,HB,1);for(let k=0;k<40;k++)h.kiste(-8.3+k*.53,7,1.8,.36,.95,.05,HB,1);h.kiste(2,7.55,1.8,21.2,.1,.12,HB,1);
  h.kiste(5,15.2,-8.6,1.3,2.4,1.3,LX_BT,3);h.kiste(5,16.5,-8.6,1.6,.14,1.6,DA,0);h.kiste(-2,14.6,-7.6,.8,1.4,.8,LX_BT,3)}
 // Terrasse auf Stützen
 h.koerper(TE,yT-.7,yT,LX_BT,3,LX_HO,1);h.quad([33.9,yT-.72,6.2],[-31.7,yT-.72,-3],[-28.3,yT-.72,-9.5],[20.9,yT-.72,-20],[0,-1,0],'#6f7376',3);
 for(let k=0;k<=9;k++){const t=k/9,a=-27.6+t*48,c=9+t*10.4;h.kiste(a,yT-6,c-.6,.75,10.6,.75,LX_BT,3,.2);if(k%2===0)h.kiste(a*.9,yT-6,c-8,.75,10.6,.75,LX_BT,3,.2)}h.kiste(27,yT-6,13.4,.75,10.6,.75,LX_BT,3);
 // Untergeschoss hinter den Stützen
 {const U=[[19,1],[-24,1],[-24,4],[17,11.5]];h.koerper(U,-10,yT-.75,LX_WS,3);h.band(U,2,-1.2,.9,9,2,'#4d4a46')}
 h.gelaender([TE[4],TE[5],TE[6],TE[7],TE[8],TE[0]],yT,LX_ST);
 // Pavillons: Holzpfosten, hohe Glasfelder, flaches Zeltdach mit Schnee
 for(const [a,c] of [[19.5,5.8],[-19.2,-1.6]]){const n=8,rr=10.2,E=(r,i)=>{const w=(i+.5)/n*2*Math.PI;return[a+Math.sin(w)*r,c+Math.cos(w)*r]},G=Array.from({length:n},(_,i)=>E(rr,i));
  h.koerper(G,yT-.2,yT+.9,LX_BT,3);for(let i=0;i<n;i++){const l=h.lang(G,i),m=6;for(let k=0;k<m;k++)h.wand(G,i,l*k/m+.1,l*(k+1)/m-.1,yT+1.1,yT+3.9,-.05,0,'g');for(let k=0;k<=m;k++){const p=G[i],q=G[(i+1)%n],t=k/m;h.stab([p[0]+(q[0]-p[0])*t,yT+.9,p[1]+(q[1]-p[1])*t],[p[0]+(q[0]-p[0])*t,yT+4.3,p[1]+(q[1]-p[1])*t],k%m?.16:.4,HB,1)}for(const y of [1,2.9,4.1])h.stab([G[i][0],yT+y,G[i][1]],[G[(i+1)%n][0],yT+y,G[(i+1)%n][1]],y>4?.4:.14,HB,1);
   const p=E(11.4,i),q=E(11.4,i+1),p2=E(10.9,i),q2=E(10.9,i+1),v=(i+1)/n*2*Math.PI,o=[Math.sin(v)*.3,1,-Math.cos(v)*.3];h.tri([a,yT+7.2,-c],[p[0],yT+4.4,-p[1]],[q[0],yT+4.4,-q[1]],o,DA,0);h.tri([a,yT+7,-c],[p[0],yT+4.25,-p[1]],[q[0],yT+4.25,-q[1]],[-o[0],-1,-o[2]],HB,1);h.tri([a,yT+7.5,-c],[p2[0],yT+4.78,-p2[1]],[q2[0],yT+4.78,-q2[1]],o,LX_SN,4);h.stab([p[0],yT+4.35,p[1]],[q[0],yT+4.35,q[1]],.3,HB,1)}h.kiste(a,yT+7.7,c,.7,.9,.7,LX_BT,3)}
 // Tische auf der Terrasse
 for(let i=0;i<13;i++){const a=-7+i%7*2.9,c=5+Math.floor(i/7)*4.2+(i%7)*.35;h.tisch(a,yT,c,-.2)}
 // Stationshalle: lang, weiss, flaches Satteldach, vorn und hinten offen
 {const cx=47.6,c0=-8,c1=27,b=6;for(const s of [-1,1]){const G=[[cx+s*b,c0],[cx+s*(b-.5),c0],[cx+s*(b-.5),c1],[cx+s*b,c1]];h.koerper(G,-9,7.4,LX_WS,3);for(let k=0;k<7;k++)h.wand(G,s>0?3:3,2+k*4.8,2+k*4.8+3.4,3.6,5.8,.06,0,'g')}
  for(const s of [-1,1]){h.quad([cx+s*6.6,7.5,-c0+.6],[cx+s*6.6,7.5,-c1-.6],[cx,9,-c1-.6],[cx,9,-c0+.6],[s*.2,1,0],LX_SN,4);h.quad([cx+s*6.6,7.3,-c0+.6],[cx+s*6.6,7.3,-c1-.6],[cx,8.8,-c1-.6],[cx,8.8,-c0+.6],[0,-1,0],LX_ST,8)}
  for(const c of [c0-.5,c1+.5]){h.tri([cx-6.5,7.4,-c],[cx+6.5,7.4,-c],[cx,8.9,-c],[0,0,c<0?1:-1],LX_WS,0);h.stab([cx-6.6,7.4,c],[cx,8.9,c],.3,LX_ST,8);h.stab([cx+6.6,7.4,c],[cx,8.9,c],.3,LX_ST,8)}
  h.kiste(cx,-3.8,9.5,11,11,34.6,LX_BT,3);for(let k=0;k<3;k++)h.kiste(cx,6.6,c1-3-k*12,10.8,.5,.5,LX_ST,8);
  // Steg zur Terrasse
  h.kiste(37.6,yT-.15,1.5,9,.3,3.4,LX_HO,1);h.gelaender([[41.5,3.2],[33.5,3.2]],yT,LX_ST)}
 return h.fertig()}

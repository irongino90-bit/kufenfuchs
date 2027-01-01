
// ===== Variante 11, Runde 31 (Nachtliste, Nero 30.12.): Erlinsbach, der Ortskern rund um den LABOR9-Shop =====
// Nach Karte und Höhen: Lage und Umriss aller Häuser, Strassen, Wege, Parkplätze, Zebrastreifen, Gelände. Nach Luftbild: Vorplatz neben dem Shop und Parkplatz gegenüber
// Geschätzt: Haushöhen, Farben, Breite der Trottoirs, Schaufenster und Eingang des Shops. Erfunden: Rail, Box und kleine Rampe auf dem Parkplatz gegenüber
const ERL=(()=>{let H=null,K=null;const G=ERLI.G,NX=G[1]-G[0],ND=G[3]-G[2],hol=()=>{const b=atob(ERLI.H);H=new Float32Array(b.length/2);for(let i=0;i<H.length;i++)H[i]=(b.charCodeAt(2*i)|b.charCodeAt(2*i+1)<<8)/100-23;K=new Uint8Array(NX*ND);let n=0;for(let i=0;i<ERLI.kl.length;i+=2){const v=+ERLI.kl[i],l=ERLI.kl.charCodeAt(i+1)-96;K.fill(v,n,n+l);n+=l}};
 // Höhen: Raster 4 m ab x -240, d -100; 0 = 403 m ü. M.
 const y=(x,d)=>{if(!H)hol();const u=klem((x+240)/4,0,119.999),v=klem((d+100)/4,0,119.999),i=Math.floor(u),j=Math.floor(v),a=u-i,b=v-j,o=j*121+i,A=a*a*(3-2*a)*.35+a*.65,B=b*b*(3-2*b)*.35+b*.65;return(H[o]*(1-A)+H[o+1]*A)*(1-B)+(H[o+121]*(1-A)+H[o+122]*A)*B};
 const kl=(x,d)=>{if(!K)hol();const i=Math.floor(x-G[0]),j=Math.floor(d-G[2]);return i<0||j<0||i>=NX||j>=ND?0:K[j*NX+i]};
 const P=ERLI.h.map(h=>{const p=[];for(let i=3;i<h.length;i+=2)p.push([h[i]/10,h[i+1]/10]);const X=p.map(q=>q[0]),D=p.map(q=>q[1]);return{p,h:h[0]/10,dach:h[1],neben:h[2],b:[Math.min(...X),Math.max(...X),Math.min(...D),Math.max(...D)]}});
 for(const q of P)q.o=null;
 const oben=q=>q.o===null?q.o=Math.max(...q.p.map(p=>y(p[0],p[1])))+q.h:q.o;
 const nah=(q,x,d,r)=>{let a=false,m=1e9;for(let i=0,j=q.p.length-1;i<q.p.length;j=i++){const A=q.p[j],B=q.p[i],ex=B[0]-A[0],ed=B[1]-A[1],t=klem(((x-A[0])*ex+(d-A[1])*ed)/(ex*ex+ed*ed||1),0,1);m=Math.min(m,Math.hypot(x-A[0]-t*ex,d-A[1]-t*ed));if((A[1]>d)!==(B[1]>d)&&x<(B[0]-A[0])*(d-A[1])/(B[1]-A[1])+A[0])a=!a}return a||m<r};
 const haus=(x,d,r)=>{for(const q of P)if(x>q.b[0]-r&&x<q.b[1]+r&&d>q.b[2]-r&&d<q.b[3]+r&&nah(q,x,d,r))return q;return null};
 // Front des Shops: die längste Wand gegen die Strasse im Osten
 const S_=P[ERLI.shop];let f=null;S_.p.forEach((a,i)=>{const b=S_.p[(i+1)%S_.p.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]),nx=(b[1]-a[1])/l,nd=-(b[0]-a[0])/l;if(nx>.8&&(!f||l>f.l))f={a,b,l,nx,nd,x:(a[0]+b[0])/2,d:(a[1]+b[1])/2}});
 return{y,kl,P,oben,haus,f}})();
{const G=ERLI.G,f=ERL.f,tx=(f.b[0]-f.a[0])/f.l,td=(f.b[1]-f.a[1])/f.l,f0=ERL.y(f.a[0]+tx*4.72+f.nx,f.a[1]+td*4.72+f.nd),
  // im Laden liegt der Boden eben und tiefer, sonst schaut das Gelände durch den Schieferboden
  Y=(x,d,o)=>{const y=ERL.y(x,d)+(o===2?0:formY(x,d)),u=(x-f.x)*f.nx+(d-f.d)*f.nd;if(u<-1.2&&u>-13&&Math.abs((x-f.a[0])*tx+(d-f.a[1])*td-4.72)<3.4)return Math.min(y,f0-.5);return y};
 const W=OW.oerli={Y,grenze:G,saum:60,kacheln:2,vmin:1.6,schub:5.2,dreh:1.9,radar:55,sicht:300,mitte:[8,150],nord:0,
  innen:(x,d)=>x>G[0]+2&&x<G[1]-2&&d>G[2]+2&&d<G[3]-2,flug:t=>[8+60*Math.sin(t*.12),150+70*Math.sin(t*.09)],
  mauer:(x,d)=>{const q=ERL.haus(x,d,.3);return q?ERL.oben(q):0},
  boden:(x,d)=>{let g=0,k3=0,n=0;for(const [a,b] of [[0,0],[.8,0],[-.8,0],[0,.8],[0,-.8]]){const k=ERL.kl(x+a,d+b);n++;if(k===0||k===2)g++;if(k===3)k3++}g/=n;k3/=n;return[g,Math.max(0,1-g-k3),0,Math.min(k3,1-g)]},
  resort:{h:[],m:[],c:[f.x+f.nx*20,f.d+f.nd*20],tuer:[f.x+f.nx*3,f.d+f.nd*3]},
  radarZ(g,q,k){g.lineJoin='round';for(const s of ERLI.st){if(s[1]===1)continue;g.strokeStyle='rgba(90,95,102,.55)';g.lineWidth=Math.max(1.5,s[0]/10*k*1.1);g.beginPath();for(let i=3;i<s.length;i+=2){const p=q(s[i]/10,s[i+1]/10);i>3?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])}g.stroke()}
   ERL.P.forEach((h,i)=>{if(h.h<3)return;g.fillStyle=i===ERLI.shop?'#13a698':'rgba(120,84,66,.8)';g.beginPath();h.p.forEach((p,j)=>{const z=q(p[0],p[1]);j?g.lineTo(z[0],z[1]):g.moveTo(z[0],z[1])});g.fill()})},
  bau(H){const {rail,O,r}=H;O({t:'erli11',x:0,d:145,w:1});this.moebel=[];const M=this.moebel,F=['#f2f2f0','#2b2f36','#9aa3ab','#7f1d1d','#1f3a5f','#5b6168'];
   // parkierte Autos: eine Reihe entlang der langen Seite jedes Parkplatzes
   for(const p of ERLI.p){const Q=[];for(let i=0;i<p.length;i+=2)Q.push([p[i]/10,p[i+1]/10]);let m=null;Q.forEach((a,i)=>{const b=Q[(i+1)%Q.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(!m||l>m.l)m={a,b,l}});const ux=(m.b[0]-m.a[0])/m.l,ud=(m.b[1]-m.a[1])/m.l;let cx=0,cd=0;for(const q of Q){cx+=q[0]/Q.length;cd+=q[1]/Q.length}let nx=-ud,nd=ux;if((cx-m.a[0])*nx+(cd-m.a[1])*nd<0){nx=-nx;nd=-nd}
    for(let u=2;u<m.l-1.6;u+=2.7)if(r()<.5){const x=m.a[0]+ux*u+nx*2.9,d=m.a[1]+ud*u+nd*2.9;if(!ERL.haus(x,d,2.6))M.push({m:r()<.12?'lieferwagen':'auto',x,d,ro:-Math.atan2(nx,nd)+(r()<.3?Math.PI:0),f:F[Math.floor(r()*6)]})}}
   // Velos und Bank vor dem Shop
   M.push({m:'velos',x:-6,d:135.5,ro:0,f:'#ffffff',s:1},{m:'bank',x:-1,d:139.4,ro:0,f:'#ffffff',s:1},{m:'kuebel',x:1.6,d:139.2,ro:0,f:'#ffffff',s:1});
   O({t:'leute',x:-3.4,d:133.6,n:2,k:4,ab:1,ro:.4});
   // Bäume: im Garten dicht, nie auf Belag oder am Haus
   for(let i=0,n=0;i<2600&&n<150;i++){const x=G[0]+r()*(G[1]-G[0]),d=G[2]+r()*(G[3]-G[2]),k=ERL.kl(x,d);if(k!==0&&k!==2)continue;if(k===0&&r()<.72)continue;if(ERL.kl(x+2,d)===1||ERL.kl(x-2,d)===1||ERL.haus(x,d,3.4))continue;n++;O({t:'baum',x,d,s:k===2?.9+r()*.7:.35+r()*.6,k:Math.floor(r()*3)})}
   for(const b of ERLI.b)O({t:'baum',x:b[0],d:b[1],s:.8,k:1});
   // Session gegenüber (erfunden): Rail, Curb-Box, Kicker
   {const q=rail(34,151,6,{rh:.38,col:3,dorf:1});q.ro=Math.PI/2;const c=rail(48,161,5,{rh:.36,box:1,col:0,dorf:1});c.ro=-Math.PI/2}
   // Strassenlampen auf dem Trottoir der zwei Hauptstrassen, alle 34 m (Lage geschätzt)
   for(const s of ERLI.st)if(s[0]>=66){let w=12;for(let i=5;i<s.length;i+=2){const a=[s[i-2]/10,s[i-1]/10],b=[s[i]/10,s[i+1]/10],l=Math.hypot(b[0]-a[0],b[1]-a[1]);while(w<l){for(const z of [1,-1]){const v=z*(s[0]/20+1.1),x=a[0]+(b[0]-a[0])*w/l+(b[1]-a[1])/l*v,d=a[1]+(b[1]-a[1])*w/l-(b[0]-a[0])/l*v;if(x>G[0]&&x<G[1]&&d>G[2]&&d<G[3]&&!ERL.haus(x,d,.6)&&Math.hypot(x-f.x,d-f.d)>9){O({t:'lampe',x,d,h:6});break}}w+=34}w-=l}}}};
 PARKS.oerli={name:'Erlinsbach',sport:'Skateboard',unter:'Erlinsbach. Der Ortskern im Massstab 1:1, du startest beim LABOR9-Shop. Strassen, Häuser und Gelände nach Karte und Höhenmodell, Ladenfront und Blick in den Laden nach Fotos, Fassaden und Haushöhen geschätzt. Auf dem Parkplatz gegenüber stehen Rail und Box, die gibt es dort nicht.',licht:SOMMER};
 {const b0=W.boden,h=ERL.P[ERLI.shop];W.boden=(x,d)=>x>h.b[0]&&x<h.b[1]&&d>h.b[2]&&d<h.b[3]?[0,0,0,1]:b0(x,d)}SKW.oerli=(x,d)=>W.boden(x,d);WELTEN.oerli={len:270,rand:170,oben:403,zonen:[{id:'oer',name:'Erlinsbach',a:0,b:1e9,sub:'Rund um den LABOR9-Shop'}],gef:[[-80,0],[9300,0]],pipes:[{x:0,a:-900,b:-880,R:1,flach:.5,tief:1}]};TUNNEL.oerli=[];
 PARKS.oerli.ev=[{id:'oerf',name:'Freie Fahrt ab Shop',sub:'Der Laden liegt rechts vor dir. Ohne Uhr und ohne Ziel.',a:172,x:7,th:180},{id:'oerp',name:'Parkplatz gegenüber',sub:'Rail und Box, frei erfunden.',a:156,x:22,th:90},{id:'oerj',name:'Session: 2 Minuten',sub:'Zwei Minuten durchs Dorf, alles zählt.',a:172,x:7,th:180,zeitO:120,med:[500,1300,2600]}];PARKS.oerli.sp=[];
 if(typeof SPORTVON!=='undefined'){SPORTVON.oerli='Skateboard'}}

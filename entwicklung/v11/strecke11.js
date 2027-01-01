
// ===== Variante 11, Runde 87 (Auftrag Nero 31.12.: offene Schweiz, Autofahrt in 3D, jederzeit selber fahren oder vorspulen, Karte mit dem kleinen Auto dazu): die Strasse von Erlinsbach nach Aarau, 2,8 km im Massstab 1:1 =====
// Nach Karte und Höhen: Verlauf der Strasse, Nebenstrassen, Umriss der Häuser, Wald, Aare, Gelände. Geschätzt: Haushöhen ohne Angabe, Farben, Strassenbreiten, Wasserspiegel. Erfunden: Lage von Bäumen, Lampen, parkierten Autos und der Verkehr
const STRA=(()=>{let H=null,K=null,D=null,SN=null;const q=STRED,B=q.B,NX=(B[1]-B[0])/q.S,ND=(B[3]-B[2])/q.S,H0=365,
 hol=()=>{const b=atob(q.H);H=new Float32Array(b.length/2);for(let i=0;i<H.length;i++)H[i]=(b.charCodeAt(2*i)|b.charCodeAt(2*i+1)<<8)/100+340-H0;K=new Uint8Array(NX*ND);let n=0;for(let i=0;i<q.kl.length;i+=2){const c=q.kl[i+1],l=(c==='~'?92:c.charCodeAt(0))-39;K.fill(+q.kl[i],n,n+l);n+=l}},
 y=(x,d)=>{if(!H)hol();const r=q.hr[2],u=klem((x-B[0])/r,0,q.hr[0]-1.001),v=klem((d-B[2])/r,0,q.hr[1]-1.001),i=Math.floor(u),j=Math.floor(v),a=u-i,b=v-j,o=j*q.hr[0]+i,A=a*a*(3-2*a)*.35+a*.65,C=b*b*(3-2*b)*.35+b*.65,n=q.hr[0];return(H[o]*(1-A)+H[o+1]*A)*(1-C)+(H[o+n]*(1-A)+H[o+n+1]*A)*C},
 kl=(x,d)=>{if(!K)hol();const i=Math.floor((x-B[0])/q.S),j=Math.floor((d-B[2])/q.S);return i<0||j<0||i>=NX||j>=ND?0:K[j*NX+i]},
 kante=(p,b)=>{const L=[0];for(let i=1;i<p.length;i++)L.push(L[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));return{b,p,L,l:L[L.length-1]}},paar=(l,s)=>{const p=[];for(let i=s;i<l.length;i+=2)p.push([l[i]/10,l[i+1]/10]);return p},
 W=kante(paar(q.w,0),7.4),st=[{b:7.4,a:0,r:1,p:W.p}].concat(q.st.map(s=>({b:s[0]/10,a:s[1],r:s[1]===0&&s[0]>=66?1:0,p:paar(s,2)}))),
 P=q.h.map((h,n)=>{const p=paar(h,3);let a=1e9,b=-1e9,c=1e9,d=-1e9,x=0,z=0;for(const e of p){a=Math.min(a,e[0]);b=Math.max(b,e[0]);c=Math.min(c,e[1]);d=Math.max(d,e[1]);x+=e[0]/p.length;z+=e[1]/p.length}return{p,h:h[0]/10,dach:h[1],neben:h[2],b:[a,b,c,d],c:[x,z],o:null,n}}),Z=60,F=new Map();
 for(const e of P)for(let i=Math.floor((e.b[0]-6)/Z);i<=Math.floor((e.b[1]+6)/Z);i++)for(let j=Math.floor((e.b[2]-6)/Z);j<=Math.floor((e.b[3]+6)/Z);j++){const k=i*1000+j;let l=F.get(k);if(!l)F.set(k,l=[]);l.push(e)}
 const oben=e=>e.o===null?e.o=Math.max(...e.p.map(p=>y(p[0],p[1])))+e.h:e.o,
 nah=(e,x,d,r)=>{let a=false,m=1e9;for(let i=0,j=e.p.length-1;i<e.p.length;j=i++){const A=e.p[j],C=e.p[i],ex=C[0]-A[0],ed=C[1]-A[1],t=klem(((x-A[0])*ex+(d-A[1])*ed)/(ex*ex+ed*ed||1),0,1);m=Math.min(m,Math.hypot(x-A[0]-t*ex,d-A[1]-t*ed));if((A[1]>d)!==(C[1]>d)&&x<(C[0]-A[0])*(d-A[1])/(C[1]-A[1])+A[0])a=!a}return a||m<r},
 haus=(x,d,r)=>{const l=F.get(Math.floor(x/Z)*1000+Math.floor(d/Z));if(l)for(const e of l)if(x>e.b[0]-r&&x<e.b[1]+r&&d>e.b[2]-r&&d<e.b[3]+r&&nah(e,x,d,r))return e;return null},
 // Gleicher Grundriss in den Daten der Ferne? Dann steht das Haus schon nah da
 doppelt=(x,d)=>{const l=F.get(Math.floor(x/Z)*1000+Math.floor(d/Z));return!!l&&l.some(e=>Math.hypot(e.c[0]-x,e.c[1]-d)<9||x>e.b[0]&&x<e.b[1]&&d>e.b[2]&&d<e.b[3]&&nah(e,x,d,0))},
 // Ort auf der Route: Weg u ab Erlinsbach, Abstand r, Seite s (rechts der Richtung Aarau positiv)
 weg=(x,d)=>{let m=1e9,o=null;for(let i=1;i<W.p.length;i++){const A=W.p[i-1],C=W.p[i],ex=C[0]-A[0],ed=C[1]-A[1],l=ex*ex+ed*ed||1,t=klem(((x-A[0])*ex+(d-A[1])*ed)/l,0,1),a=x-A[0]-t*ex,b=d-A[1]-t*ed,r=a*a+b*b;if(r<m){m=r;const w=Math.sqrt(l);o={u:W.L[i-1]+t*w,s:(a*ed-b*ex)/w}}}o.r=Math.sqrt(m);return o},
 // Abstand zur Route als Raster, 4 m
 fern=(x,d)=>{if(!D){D=new Uint8Array(NX*ND).fill(255);for(let k=0;k<W.l;k+=6){const p=AVK.bei(W,k,1),i0=Math.floor((p[0]-B[0])/q.S),j0=Math.floor((p[1]-B[2])/q.S);for(let j=-45;j<=45;j++)for(let i=-45;i<=45;i++){const a=i0+i,b=j0+j;if(a<0||b<0||a>=NX||b>=ND)continue;const r=Math.hypot(B[0]+(a+.5)*q.S-p[0],B[2]+(b+.5)*q.S-p[1]),o=b*NX+a;if(r<D[o])D[o]=r}}}const i=Math.floor((x-B[0])/q.S),j=Math.floor((d-B[2])/q.S);return i<0||j<0||i>=NX||j>=ND?255:D[j*NX+i]},
 // Belag als Raster, 2 m: 1 Fahrbahn und Platz neben den Strassen, damit das Bodennetz darunter bleibt
 N2=(B[1]-B[0])/2,M2=(B[3]-B[2])/2,netz=()=>{SN=new Uint8Array(N2*M2);for(const s of st){const w=s.b/2+(s.r?1.7:.2),k=s.a?1:2;for(let i=1;i<s.p.length;i++){const a=s.p[i-1],b=s.p[i],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=(b[1]-a[1])/l,nd=-(b[0]-a[0])/l;for(let u=0;u<=l;u++)for(let v=-w;v<=w;v+=Math.max(.7,w/4)){const I=Math.floor((a[0]+(b[0]-a[0])*u/l+nx*v-B[0])/2),J=Math.floor((a[1]+(b[1]-a[1])*u/l+nd*v-B[2])/2);if(I>=0&&J>=0&&I<N2&&J<M2&&SN[J*N2+I]<k)SN[J*N2+I]=k}}}},
 belag=(x,d)=>{if(!SN)netz();const i=Math.floor((x-B[0])/2),j=Math.floor((d-B[2])/2);return i<0||j<0||i>=N2||j>=M2?0:SN[j*N2+i]},
 tief=(x,d)=>belag(x,d)?Math.min(.8,.05+3*Math.hypot(y(x+1.5,d)-y(x-1.5,d),y(x,d+1.5)-y(x,d-1.5))/3):0,
 sp=x=>{const s=q.sp,u=klem((x-s[0])/s[1],0,s.length-3.001),i=Math.floor(u);return s[i+2]+(s[i+3]-s[i+2])*(u-i)-H0};
 return{B,y,kl,P,oben,haus,doppelt,W,st,weg,fern,belag,tief,sp,H0,zi:1}})();
{const G=STRA.B,Y=(x,d,o)=>STRA.y(x,d)+(o===2?0:formY(x,d))-(o===1?STRA.tief(x,d):0),NASS=(x,d)=>STRA.kl(x,d)===2&&x>900,
 frei=(x,d,r)=>x>G[0]+4&&x<G[1]-4&&d>G[2]+4&&d<G[3]-4&&!STRA.haus(x,d,r)&&!NASS(x,d)&&!NASS(x,d-9)&&!STRA.belag(x,d),RAND=138,
 W=OW.ostrecke={Y,grenze:G,saum:60,kacheln:2,vmin:1.6,schub:5.2,dreh:1.9,radar:75,sicht:340,mitte:[1200,-150],nord:0,
  innen:(x,d)=>x>G[0]+3&&x<G[1]-3&&d>G[2]+3&&d<G[3]-3&&STRA.fern(x,d)<RAND&&!NASS(x,d),flug:t=>{const p=AVK.bei(STRA.W,STRA.W.l*(.5+.45*Math.sin(t*.03)),1);return[p[0],p[1]]},
  mauer:(x,d)=>{const q=STRA.haus(x,d,.3);return q?STRA.oben(q):0},
  boden:(x,d)=>{let g=0,a=0,k=0;for(const [u,v] of [[0,0],[1,0],[-1,0],[0,1],[0,-1]]){const b=STRA.belag(x+u,d+v),c=STRA.kl(x+u,d+v);if(b===2||!b&&c===3)a+=.2;else if(b===1)k+=.2;else if(c===4){g+=.11;k+=.09}else g+=.2}return[g,a,0,k]},
  // Häuser der Ferne nur, wo nah keines steht; ferne Bäume nie auf Strassen oder an Häusern
  weg11:(x,d,b)=>b?x>G[0]&&x<G[1]&&d>G[2]&&d<G[3]&&(STRA.fern(x,d)<118||!!STRA.belag(x,d)||!!STRA.belag(x+3,d)||!!STRA.belag(x-3,d)||!!STRA.belag(x,d+3)||!!STRA.belag(x,d-3)||!!STRA.haus(x,d,4)||NASS(x,d)):STRA.doppelt(x,d),
  radarZ(g,q,k){g.lineJoin='round';const px=OFFEN.px,pd=OFFEN.pd,R=140,zug=(p)=>{g.beginPath();p.forEach((e,i)=>{const z=q(e[0],e[1]);i?g.lineTo(z[0],z[1]):g.moveTo(z[0],z[1])});g.stroke()};
   for(const s of STRA.st){if(s.a===1||s.r&&s.p===STRA.W.p)continue;const a=s.p[0],e=s.p[s.p.length-1];if(Math.min(Math.abs(a[0]-px),Math.abs(e[0]-px))>R+90||Math.min(Math.abs(a[1]-pd),Math.abs(e[1]-pd))>R+90)continue;g.strokeStyle=s.a?'rgba(150,120,80,.5)':'rgba(90,95,102,.55)';g.lineWidth=Math.max(1.5,s.b*k*1.1);zug(s.p)}
   {const u=STRA.weg(px,pd).u,p=STRA.W.p.filter((_,i)=>Math.abs(STRA.W.L[i]-u)<R+60);g.lineCap='round';g.strokeStyle='#fff';g.lineWidth=7;zug(p);g.strokeStyle='#e8862a';g.lineWidth=4.5;zug(p)}
   for(const h of STRA.P){if(h.h<3||h.b[1]<px-R||h.b[0]>px+R||h.b[3]<pd-R||h.b[2]>pd+R)continue;g.fillStyle='rgba(120,84,66,.8)';g.beginPath();h.p.forEach((p,j)=>{const z=q(p[0],p[1]);j?g.lineTo(z[0],z[1]):g.moveTo(z[0],z[1])});g.fill()}},
  bau(H){const {O,r}=H;O({t:'strecke11',x:1200,d:-180,w:1});this.immer=[OBJ[OBJ.length-1]];this.moebel=[];const M=this.moebel,F=['#f2f2f0','#2b2f36','#9aa3ab','#7f1d1d','#1f3a5f','#5b6168'];
   for(let i=0,n=0;i<14000&&n<560;i++){const u=r()*STRA.W.l,p=AVK.bei(STRA.W,u,1),v=(r()<.5?-1:1)*(7+Math.pow(r(),1.5)*95),x=p[0]+p[3]*v,d=p[1]-p[2]*v,k=STRA.kl(x,d);if(k===3||k===4||k===0&&r()<.62||!frei(x,d,3.2)||STRA.belag(x+2.6,d)||STRA.belag(x-2.6,d)||STRA.belag(x,d+2.6)||STRA.belag(x,d-2.6))continue;n++;O({t:'baum',x,d,s:k===1?1+r()*.8:.4+r()*.75,k:Math.floor(r()*3)})}
   // Lampen entlang der Route, wo Häuser stehen
   for(let u=20;u<STRA.W.l-15;u+=36){const p=AVK.bei(STRA.W,u,1);for(const z of [1,-1]){const x=p[0]+p[3]*z*6.1,d=p[1]-p[2]*z*6.1;if(STRA.haus(x,d,24)&&x>G[0]&&!STRA.haus(x,d,.6)&&STRA.belag(x,d)!==2){O({t:'lampe',x,d,h:6.5});break}}}
   // Parkierte Autos in den Quartierstrassen
   for(const s of STRA.st){if(s.a||s.r||s.b<5)continue;let w=9;for(let i=1;i<s.p.length;i++){const a=s.p[i-1],b=s.p[i],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1e-3,ux=(b[0]-a[0])/l,ud=(b[1]-a[1])/l;while(w<l){const z=r()<.5?1:-1,x=a[0]+ux*w+ud*z*(s.b/2+.2),d=a[1]+ud*w-ux*z*(s.b/2+.2);if(r()<.3&&M.length<120&&STRA.fern(x,d)>13&&STRA.fern(x,d)<RAND&&x>G[0]+5&&!STRA.haus(x,d,1.5)&&!NASS(x,d))M.push({m:r()<.1?'lieferwagen':'auto',x,d,ro:-Math.atan2(ux,ud)+(z<0?Math.PI:0),f:F[Math.floor(r()*6)]});w+=17}w-=l}}}};
 SKW.ostrecke=(x,d)=>W.boden(x,d);TUNNEL.ostrecke=[];WELTEN.ostrecke={len:900,rand:1400,oben:380,zonen:[{id:'ost',name:'Erlinsbach bis Aarau',a:0,b:1e9,sub:'Unterwegs'}],gef:[[-80,0],[9300,0]],pipes:[{x:0,a:-9000,b:-8980,R:1,flach:.5,tief:1}]};
 const an=(u,z,v)=>{const p=AVK.bei(STRA.W,u,z);return[p[0]+p[3]*v,p[1]-p[2]*v,Math.atan2(p[2],p[3])]},ev=(id,name,sub,u,z,v,auto)=>{const p=an(u,z,v);return{id,name,sub,x:p[0],a:p[1],th:p[2]*180/Math.PI,auto}};STRA.an=an;
 PARKS.ostrecke={name:'Strasse nach Aarau',sport:'Skateboard',unter:'Die Strasse von Erlinsbach nach Aarau, 2,8 km im Massstab 1:1. Verlauf, Häuser, Wald, Aare und Gelände nach Karte und Höhenmodell. Fassaden, viele Haushöhen und der Verkehr sind geschätzt oder erfunden.',licht:SOMMER,sp:[],
  ev:[ev('osta','Fahrt nach Aarau','Im eigenen Auto, los in Erlinsbach.',70,1,1.85,1),ev('ostb','Fahrt nach Erlinsbach','Im eigenen Auto, los beim Pont Neuf.',110,-1,1.85,-1),ev('ostf','Zu Fuss und mit dem Brett','Du stehst an der Strasse, das Auto ist in der Nähe.',200,1,7.5,0)]};
 if(typeof SPORTVON!=='undefined')SPORTVON.ostrecke='Skateboard'}

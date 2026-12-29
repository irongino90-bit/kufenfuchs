// Kantenfuchs 10, Runde 62 (Nero 29.12., 08:41 bis 08:45): Bahnen mit durchgehendem Seil, Pistenstangen, Pistenplan
// ===== Bahnen =====
// Jede Bahn hat eine Art. Laax: Arten nach den Lift-Tabellen von bergfex und skiresort.info (29.12.2026), Lage und Länge aus OpenStreetMap, unverändert
// sp = halber Abstand der beiden Seile, h = Höhe des Seils an der Stütze, st = Seilhöhe in der Station, ab = Abstand der Stützen, fr = kleinste Höhe des Seils über dem Schnee, dh = Durchhang (Anteil je m²), kab = Abstand der Kabinen, v = Tempo, hg = Rolle bis Standfläche des Fahrers
const BAHNART={
 bahn:{n:'Luftseilbahn',sp:4.4,h:24,st:10.6,ab:340,fr:13,dh:.00011,v:9,hg:8.15},
 gondel:{n:'Gondelbahn',sp:3,h:11,st:5.9,ab:88,fr:7.2,dh:.0002,kab:46,v:5,hg:4.55},
 sechser:{n:'6er-Sesselbahn',sp:3.1,h:9.4,st:5.2,ab:66,fr:6,dh:.00022,kab:30,v:4.5,hg:4,pl:6},
 vierer:{n:'4er-Sesselbahn',sp:2.6,h:9,st:5.2,ab:62,fr:6,dh:.00022,kab:27,v:4,hg:4,pl:4},
 schlepp:{n:'Schlepplift',sp:1.5,h:6,st:4.4,ab:46,fr:4.3,dh:.00018,kab:15,v:3,hg:0}};
const LAAXBAHN=[[/^LAAX - Crap|^Crap Sogn Gion - Crap Masegn/,'bahn'],[/^Mutta|^Plaun - Crap|^Alp Dado|^Treis Palas|^Lavadinas/,'sechser'],[/^Falera|^Curnius - Crap/,'vierer'],[/^Arena Express|^FlemXpress|^Sogn Martin|Larnags|^Fuorcla/,'gondel'],[/^Vorab Gletscher|^Ils Plauns|^Craplift|^Pipe|^Nagens|^Spalegna/,'schlepp']];
const bahnArt=n=>{for(const [r,a] of LAAXBAHN)if(r.test(n||''))return a;return 'schlepp'};
const BAHNF=['#d8321e','#1d6fd6','#f2b21a','#2f8f5b','#e8642c','#7a3fd0'];
// Stützen setzen und Seil rechnen. L = {n,a,b,len,ro,art}. weg(x,d) = hier darf keine Stütze stehen
function bahnBau(L,Y,weg){const A=BAHNART[L.art],sn=Math.sin(L.ro),co=Math.cos(L.ro),bo=u=>Y(L.a[0]+sn*u,L.a[1]+co*u,1),n=Math.max(1,Math.round(L.len/A.ab)),U=[{u:0,y:bo(0)+A.st,s:1}];
 // Strafe: auf der Piste nur, wenn es nicht anders geht; nie im Anlauf, in der Landung oder in der Pipe (weg gibt 2 zurück)
 const straf=u=>{if(!weg)return 0;let m=0;for(const s of [-1,0,1])m=Math.max(m,+weg(L.a[0]+sn*u+co*A.sp*s,L.a[1]+co*u-sn*A.sp*s)||0);return m>1?90:m?14:0};
 for(let i=1;i<n;i++){const u0=L.len*i/n,sp=L.len/n;let b=null,bw=-1e9;for(let k=-7;k<=7;k++){const u=u0+k*sp*.055,w=bo(u)*2-bo(u-sp*.35)-bo(u+sp*.35)-Math.abs(k)*.12-straf(u);if(w>bw){bw=w;b=u}}
  if(b-U[U.length-1].u>12&&bw>-60)U.push({u:b,y:bo(b)+A.h,s:0})}
 U.push({u:L.len,y:bo(L.len)+A.st,s:1});L.U=U;L.A=A;
 // Wo das Seil dem Hang zu nahe kommt, werden die Stützen daneben höher; reicht das nicht, kommt auf der Kuppe eine dazu
 const feh=(p,q)=>{let m=0,w=0;for(let u=p.u+3;u<q.u-2;u+=4){const e=Math.min(u,L.len-u),z=Math.min(A.fr,A.st-.6+e*.12)-seilH(p,q,A,u)+bo(u);if(z>m){m=z;w=u}}return[m,w]},hoch=L.art==='bahn'?48:L.art==='schlepp'?10:20;
 for(let neu=0;neu<9;neu++){for(let r=0;r<14;r++){let ok=1;for(let i=1;i<U.length;i++){const p=U[i-1],q=U[i],m=feh(p,q)[0];if(m>.15){ok=0;for(const s of [p,q])if(!s.s&&s.y-bo(s.u)<hoch)s.y+=Math.min(m*.7,hoch-s.y+bo(s.u)+.01)}}if(ok)break}
  let dazu=0;for(let i=U.length-1;i>0;i--){const p=U[i-1],q=U[i],[m,w]=feh(p,q);if(m>.8&&q.u-p.u>22){let b=null,bw=1e9;for(let u=Math.max(p.u+9,w-16);u<=Math.min(q.u-9,w+16);u+=3){const k=straf(u)+Math.abs(u-w)*.4;if(k<bw){bw=k;b=u}}if(b!==null&&bw<60){U.splice(i,0,{u:b,y:bo(b)+A.h,s:0});dazu=1}}}if(!dazu)break}
 L.seil=u=>{u=Math.max(0,Math.min(L.len,u));let i=1;while(i<U.length-1&&U[i].u<u)i++;return seilH(U[i-1],U[i],A,u)};
 L.ort=(u,seite)=>[L.a[0]+sn*u+co*A.sp*seite,L.a[1]+co*u-sn*A.sp*seite];L.masten=U.filter(p=>!p.s).map(p=>({x:L.a[0]+sn*p.u,d:L.a[1]+co*p.u,u:p.u,y:p.y,b:bo(p.u)}));return L}
function seilH(p,q,A,u){const l=q.u-p.u,t=(u-p.u)/l;return p.y+(q.y-p.y)*t-A.dh*l*l*4*t*(1-t)}
// ===== Pisten und ihre Stangen =====
// P = [{w,L:[[x,d],...],st,nach}], st 0 blau, 1 rot, 2 schwarz, 3 gelb (nicht präpariert). Stangen in der Farbe der Piste auf beiden Seiten; rechts (in Fahrtrichtung) mit orangem Kopf, so sieht man auch bei Nebel, auf welcher Seite man ist
const PISTF=['#1f5fd0','#d5222b','#15171a','#f4c414'];
function pisteStangen(P,ab,frei){const Z=24,G=new Map(),sl=(x,d)=>Math.floor(x/Z)+','+Math.floor(d/Z);
 P.forEach((p,pi)=>{if(p.st>2)return;for(let k=0;k<p.L.length-1;k++){const a=p.L[k],b=p.L[k+1],R=p.w+4,x0=Math.floor((Math.min(a[0],b[0])-R)/Z),x1=Math.floor((Math.max(a[0],b[0])+R)/Z),d0=Math.floor((Math.min(a[1],b[1])-R)/Z),d1=Math.floor((Math.max(a[1],b[1])+R)/Z);for(let i=x0;i<=x1;i++)for(let j=d0;j<=d1;j++){const s=i+','+j;let l=G.get(s);if(!l)G.set(s,l=[]);l.push([a,b,p.w,pi])}}});
 const drin=(x,d,pi)=>{for(const [a,b,w,q] of G.get(sl(x,d))||[]){const ex=b[0]-a[0],ed=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*ex+(d-a[1])*ed)/(ex*ex+ed*ed||1)));if(Math.hypot(x-a[0]-t*ex,d-a[1]-t*ed)<w-(q===pi?.6:1.5))return true}return false},S=[];
 P.forEach((p,pi)=>{let rest=ab*.4;for(let k=0;k<p.L.length-1;k++){const a=p.L[k],b=p.L[k+1],len=Math.hypot(b[0]-a[0],b[1]-a[1]);if(!len)continue;const ro=Math.atan2(b[0]-a[0],b[1]-a[1]);let u=rest;for(;u<len;u+=p.st>2?ab*2.2:ab){const x=a[0]+Math.sin(ro)*u,d=a[1]+Math.cos(ro)*u;
    for(const s of p.st>2?[0]:[-1,1]){const X=x+Math.cos(ro)*s*(p.w+.8),D=d-Math.sin(ro)*s*(p.w+.8);if(s&&drin(X,D,pi)||frei&&!frei(X,D))continue;S.push([X,D,p.st,s>0?1:0])}}rest=u-len}});return S}
// Wegweiser am Anfang jeder längeren Piste: Farbe und Ziel. Ziel = nächste Station beim unteren Ende
function pisteTafeln(P,orte,frei){const T=[];for(const p of P){let l=0;for(let k=1;k<p.L.length;k++)l+=Math.hypot(p.L[k][0]-p.L[k-1][0],p.L[k][1]-p.L[k-1][1]);if(l<110)continue;const a=p.L[0],b=p.L[Math.min(2,p.L.length-1)],e=p.L[p.L.length-1],ro=Math.atan2(b[0]-a[0],b[1]-a[1]);let z=p.nach;if(!z){let m=420;for(const o of orte){const q=Math.hypot(o[1]-e[0],o[2]-e[1]);if(q<m&&Math.hypot(o[1]-a[0],o[2]-a[1])>q){m=q;z=o[0]}}}if(!z)continue;
  const x=a[0]+Math.sin(ro)*8+Math.cos(ro)*(p.w+2.2),d=a[1]+Math.cos(ro)*8-Math.sin(ro)*(p.w+2.2);if(T.some(t=>Math.hypot(t.x-x,t.d-d)<16)||frei&&!frei(x,d))continue;T.push({x,d,ro,st:p.st,t:z})}return T}
// ===== Pistenplan (Nero 29.12., 08:45): gemaltes Panorama wie auf den Tafeln der Schweizer Skigebiete =====
// Gerechnet aus dem Gelände des Spiels, vom Tal aus gesehen. Eigenes Bild, keine Vorlage übernommen. Zeile für Zeile von vorn nach hinten, je Bildpunkt bleibt gemerkt, welcher Ort dort liegt (für Antippen und Verdecken)
const PLAN={w:null,z:1,an:1};
function planBau(W){const gr=W.grenze,X0=gr[0],X1=gr[1],L0=gr[2],L1=gr[3],br=X1-X0,la=L1-L0,schmal=br<la,w=schmal?1150:1700,s=w/(br*1.02),H_=W.planH||((x,d)=>W.Y(x,d,1)),a=schmal?.13:.46,b=schmal?1.35:1.2;
 let hmin=1e9,hmax=-1e9;for(let i=0;i<=30;i++)for(let j=0;j<=30;j++){const h=H_(X0+br*i/30,L0+la*j/30);hmin=Math.min(hmin,h);hmax=Math.max(hmax,h)}
 const himmel=Math.round(w*(schmal?.11:.07)),h=Math.round(himmel+(la*a+(hmax-hmin)*b)*s*.98+w*.05),mx=(X0+X1)/2,sx=x=>w/2-(x-mx)*s,by=h-w*.03,sy=(d,y)=>by-((L1-d)*a+(y-hmin)*b)*s,c=document.createElement('canvas');c.width=w;c.height=h;const G=c.getContext('2d');
 // Neigung auf einem eigenen Raster, weich dazwischen: sonst sieht man die Kacheln des Höhenmodells
 const rz=W.planR||3,rx=Math.ceil(br/rz)+3,rd=Math.ceil(la/rz)+3,NX_=new Float32Array(rx*rd),ND_=new Float32Array(rx*rd);{const e=W.planR?rz*1.3:rz;if(W.planR)for(let j=0;j<rd;j++)for(let i=0;i<rx;i++){const x=X0+(i-1)*rz,d=L0+(j-1)*rz;NX_[j*rx+i]=(H_(x+e,d)-H_(x-e,d))/2/e;ND_[j*rx+i]=(H_(x,d+e)-H_(x,d-e))/2/e}else{const Q=new Float32Array(rx*rd);for(let j=0;j<rd;j++)for(let i=0;i<rx;i++)Q[j*rx+i]=H_(X0+(i-1)*rz,L0+(j-1)*rz);for(let j=0;j<rd;j++)for(let i=0;i<rx;i++){const l=Math.max(0,i-1),r=Math.min(rx-1,i+1),o=Math.max(0,j-1),u=Math.min(rd-1,j+1);NX_[j*rx+i]=(Q[j*rx+r]-Q[j*rx+l])/(r-l)/rz;ND_[j*rx+i]=(Q[u*rx+i]-Q[o*rx+i])/(u-o)/rz}}}
 const nei=(F,x,d)=>{const u=Math.max(0,Math.min(rx-1.01,(x-X0)/rz+1)),v=Math.max(0,Math.min(rd-1.01,(d-L0)/rz+1)),i=Math.floor(u),j=Math.floor(v),p=u-i,q=v-j,o=j*rx+i;return(F[o]*(1-p)+F[o+1]*p)*(1-q)+(F[o+rx]*(1-p)+F[o+rx+1]*p)*q};
 // Himmel und ferne Kette
 {const g=G.createLinearGradient(0,0,0,h*.5);g.addColorStop(0,'#3f86cf');g.addColorStop(.35,'#a9d0f0');g.addColorStop(1,'#e8f3fb');G.fillStyle=g;G.fillRect(0,0,w,h);for(const [y0,am,f,sd] of [[himmel*1.0,himmel*.75,'#c3d8ec',3],[himmel*1.35,himmel*.6,'#dbe8f5',9]]){G.fillStyle=f;G.beginPath();G.moveTo(0,h);for(let x=0;x<=w;x+=3)G.lineTo(x,y0-am*(vnoise(x/70+sd,sd)*.6+vnoise(x/21+sd,sd+4)*.28+vnoise(x/7,sd)*.1));G.lineTo(w,h);G.fill()}}
 const I=G.getImageData(0,0,w,h),D=I.data,T=new Float32Array(w*h).fill(-1),st=Math.max(1.2,la/1500),wald=W.fernWald||(()=>0),pr=W.praep||(()=>0),nr=Math.ceil(la/st);
 for(let i=0;i<w;i++){const x=mx-(i-w/2)/s;let top=h;if(x<X0||x>X1)continue;for(let j=0;j<=nr;j++){const d=L1-j*st,y=H_(x,d),Y=Math.round(sy(d,y));if(j===0){ // vordere Kante: Nebel im Tal statt Schnittfläche
     for(let v=h-1;v>=Math.max(0,Y);v--){const q=(v*w+i)*4,m=Math.min(1,(v-Y)/70);D[q]=236-14*m;D[q+1]=243-10*m;D[q+2]=250-6*m;D[q+3]=255}top=Math.min(h,Y+1);continue}if(Y>=top)continue;const gx=nei(NX_,x,d),gd=nei(ND_,x,d);
   // Licht von links oben (Westen), Schatten blau
   const n=1/Math.sqrt(1+gx*gx+gd*gd),li=Math.max(0,Math.min(1.25,(-.55*gx-.14*gd+.72)*n/.78)),stl=Math.sqrt(gx*gx+gd*gd),fe=j/nr;let k=Math.max(0,Math.min(1,(li-.45)/.6)),R=150+103*k,Gn=178+74*k,B=218+36*k;
   const fs=Math.max(0,Math.min(1,(stl-.78+.3*(vnoise(x/14,d/9)-.5))*4));if(fs>0){const q=.55+.45*vnoise(x/5,d/3+y/6);R+=(118*q*(.6+.5*k)-R)*fs*.85;Gn+=(110*q*(.6+.5*k)-Gn)*fs*.85;B+=(112*q*(.62+.5*k)-B)*fs*.85}
   const wa=wald(x,d);if(wa>.05){const q=Math.min(.55,wa*.6);R+=(92-R)*q;Gn+=(124-Gn)*q;B+=(112-B)*q}
   const p=pr(x,d);if(p>.3){R+=(255-R)*.35;Gn+=(255-Gn)*.35;B+=(255-B)*.25}
   const dn=fe*fe*.22;R+=(214-R)*dn;Gn+=(230-Gn)*dn;B+=(246-B)*dn;
   const y0=Math.max(0,Y);for(let v=top-1;v>=y0;v--){const o=v*w+i,q=o*4;D[q]=R;D[q+1]=Gn;D[q+2]=B;D[q+3]=255;T[o]=d}top=y0}}
 G.putImageData(I,0,0);
 const auf=(x,d,y)=>[sx(x),sy(d,(y===undefined?H_(x,d):y))],sicht=(x,d,p)=>{const i=Math.round(p[0]),v=Math.round(p[1])+1;if(i<0||v<0||i>=w||v>=h)return false;return Math.abs(T[v*w+i]-d)<Math.max(26,la*.012)};
 // Bäume: von hinten nach vorn
 {const n=schmal?3.2:3.6,ab=Math.max(10,la/210);for(let d=L0+4;d<L1;d+=ab*.6)for(let x=X0+4;x<X1;x+=ab){const X=x+(vnoise(x*.7,d*.3)-.5)*ab*1.6,E=d+(vnoise(x*.31+9,d*.9)-.5)*ab;if(vnoise(X*1.7+3,E*1.3)>wald(X,E)*1.05)continue;const p=auf(X,E);if(!sicht(X,E,p))continue;const g=n*(.8+.5*vnoise(X,E+5));G.fillStyle='#2f5a49';G.beginPath();G.moveTo(p[0],p[1]-g*2.1);G.lineTo(p[0]+g*.75,p[1]);G.lineTo(p[0]-g*.75,p[1]);G.fill();G.fillStyle='rgba(245,250,255,.75)';G.beginPath();G.moveTo(p[0],p[1]-g*2.1);G.lineTo(p[0]-g*.55,p[1]-g*.55);G.lineTo(p[0]-g*.05,p[1]-g*.9);G.fill()}}
 // Pisten: weisser Rand, darüber die Farbe. Verdeckte Stücke bleiben weg
 const linie=(L,fl,dick,muster)=>{G.lineCap='round';G.lineJoin='round';G.setLineDash(muster||[]);G.strokeStyle=fl;G.lineWidth=dick;G.beginPath();let an=0;for(let k=0;k<L.length-1;k++){const A=L[k],B=L[k+1],l=Math.hypot(B[0]-A[0],B[1]-A[1]),n=Math.max(1,Math.ceil(l*s/5));for(let i=k?1:0;i<=n;i++){const x=A[0]+(B[0]-A[0])*i/n,d=A[1]+(B[1]-A[1])*i/n,p=auf(x,d);if(sicht(x,d,p)){if(an)G.lineTo(p[0],p[1]);else G.moveTo(p[0],p[1]);an=1}else an=0}}G.stroke();G.setLineDash([])};
 const PI=W.pisten||[];for(const p of PI)linie(p.L,'rgba(255,255,255,.95)',p.st>2?5:7.5);for(const q of [3,0,1,2])for(const p of PI)if(p.st===q)linie(p.L,PISTF[q],q>2?2.6:4.2,q>2?[7,6]:null);
 // Kicker und Pipes
 for(const o of (typeof OBJ!=='undefined'&&OFFEN.W===W?OBJ:[]))if(o.t==='kick'&&!o.nat){const p=auf(o.x,o.d);if(sicht(o.x,o.d,p)){G.fillStyle='#ff7a1a';G.fillRect(p[0]-1.7,p[1]-3,3.4,3.4)}}
 // Häuser
 {const h_=[];for(const o of (W.dorf||[]).concat(W===OW.laax?W.moebel||[]:[]))if(/altbau|ladenhaus|maiensaess/.test(o.m)){const p=auf(o.x,o.d);if(sicht(o.x,o.d,p))h_.push([p,o.d,/maien/.test(o.m)?0:1])}h_.sort((a,b)=>a[1]-b[1]);for(const [p,,g] of h_){const e=schmal?(g?11:8):5,hh=schmal?(g?13:6):4;G.fillStyle=g?'#c98f5e':'#7a4a2c';G.fillRect(p[0]-e/2,p[1]-hh,e,hh);G.fillStyle='#fff';G.strokeStyle='#56606c';G.lineWidth=.8;G.beginPath();G.moveTo(p[0]-e/2-1.5,p[1]-hh);G.lineTo(p[0],p[1]-hh-e*.55);G.lineTo(p[0]+e/2+1.5,p[1]-hh);G.closePath();G.fill();G.stroke()}}
 for(const p of (WELTEN[WE]&&OW[WE]===W?WELTEN[WE].pipes:[]))if(p.a>0){const q=[auf(p.x,p.a),auf(p.x,p.b)];G.strokeStyle='#0b3a63';G.lineCap='butt';G.lineWidth=Math.max(5,p.R*2*s+3);G.beginPath();G.moveTo(...q[0]);G.lineTo(...q[1]);G.stroke();G.strokeStyle='#59c8ff';G.lineWidth=Math.max(2.5,p.R*2*s);G.beginPath();G.moveTo(...q[0]);G.lineTo(...q[1]);G.stroke()}
 // Bahnen: Linie mit Stützen, Zeichen in der Mitte
 const BA=[];for(const l of W.lifte||[]){const A=auf(l.a[0],l.a[1],l.seil?l.seil(0):undefined),B=auf(l.b[0],l.b[1],l.seil?l.seil(l.len):undefined);G.strokeStyle='rgba(255,255,255,.9)';G.lineWidth=4.4;G.beginPath();G.moveTo(...A);G.lineTo(...B);G.stroke();G.strokeStyle='#20252c';G.lineWidth=l.art==='schlepp'?1.6:2.2;G.setLineDash(l.art==='schlepp'?[5,3]:[]);G.beginPath();G.moveTo(...A);G.lineTo(...B);G.stroke();G.setLineDash([]);for(const e of [A,B]){G.fillStyle='#fff';G.strokeStyle='#20252c';G.lineWidth=2;G.beginPath();G.rect(e[0]-3.5,e[1]-3.5,7,7);G.fill();G.stroke()}BA.push([l,A,B])}
 const belegt=[],platz=(x,y,bw,bh)=>{x=Math.max(2,Math.min(w-bw-2,x));for(const dy of [0,-bh-3,bh+3,-2*bh-6,2*bh+6]){const r=[x,y+dy,x+bw,y+dy+bh];if(r[1]>2&&r[3]<h-2&&!belegt.some(q=>r[0]<q[2]&&r[2]>q[0]&&r[1]<q[3]&&r[3]>q[1])){belegt.push(r);return r}}return null};
 for(const [l,A,B] of BA){const x=(A[0]+B[0])/2,y=(A[1]+B[1])/2;if(Math.hypot(A[0]-B[0],A[1]-B[1])<26||belegt.some(q=>x+11>q[0]&&x-11<q[2]&&y+11>q[1]&&y-11<q[3]))continue;belegt.push([x-10,y-10,x+10,y+10]);planZeichen(G,l.art,x,y,9.5)}
 // Orte: rote Tafel mit Name und Höhe
 for(const o of W.planOrte||W.orte||[]){const p=auf(o[1],o[2]),m=W.muem&&W.planM?W.planM(o[1],o[2]):null,t=o[0]+(m?'  '+m+' m':'');G.font='700 '+(schmal?15:15.5)+'px system-ui,sans-serif';const bw=G.measureText(t).width+14,r=platz(p[0]-bw/2,p[1]-31,bw,21);if(!r)continue;G.strokeStyle='#20252c';G.lineWidth=1.4;G.beginPath();G.moveTo(p[0],p[1]);G.lineTo(Math.max(r[0]+4,Math.min(r[2]-4,p[0])),r[1]<p[1]?r[3]:r[1]);G.stroke();G.fillStyle='#fff';G.strokeStyle='#c8202a';G.lineWidth=1.8;G.beginPath();if(G.roundRect)G.roundRect(r[0],r[1],bw,21,4);else G.rect(r[0],r[1],bw,21);G.fill();G.stroke();G.fillStyle='#1a2230';G.textAlign='center';G.textBaseline='middle';G.fillText(t,r[0]+bw/2,r[1]+11);G.fillStyle='#c8202a';G.beginPath();G.arc(p[0],p[1],4,0,6.3);G.fill()}
 return{c,w,h,T,auf,von:(i,v)=>{i=Math.round(i);v=Math.round(v);for(let k=0;k<60;k++){const o=(v+k)*w+i;if(T[o]>=0)return[mx-(i-w/2)/s,T[o]]}return null}}}
function planZeichen(G,art,x,y,r){G.save();G.translate(x,y);G.fillStyle='#fff';G.strokeStyle='#20252c';G.lineWidth=1.8;G.beginPath();G.arc(0,0,r,0,6.3);G.fill();G.stroke();G.scale(r/10,r/10);G.fillStyle='#20252c';G.lineWidth=1.5;G.beginPath();G.moveTo(-7,-3.5);G.lineTo(7,-6);G.stroke();
 if(art==='bahn'){G.fillRect(-5.5,-1.5,11,6);G.fillRect(-.7,-5,1.4,4);G.fillStyle='#9fd3f2';G.fillRect(-4.5,-.5,2.5,2.5);G.fillRect(-1.2,-.5,2.5,2.5);G.fillRect(2.1,-.5,2.5,2.5)}
 else if(art==='gondel'){G.beginPath();if(G.roundRect)G.roundRect(-3.6,-1.6,7.2,7,2);else G.rect(-3.6,-1.6,7.2,7);G.fill();G.fillRect(-.6,-5,1.2,4);G.fillStyle='#9fd3f2';G.fillRect(-2.4,-.4,4.8,2.6)}
 else if(art==='schlepp'){G.beginPath();G.moveTo(0,-5);G.lineTo(2,3.5);G.moveTo(-1.5,4.2);G.lineTo(5.2,2.8);G.stroke()}
 else{G.lineWidth=1.7;G.beginPath();G.moveTo(0,-5);G.lineTo(0,-1);G.moveTo(-3.4,-1);G.lineTo(-3.4,3.4);G.lineTo(3.2,3.4);G.lineTo(3.2,5.6);G.stroke()}G.restore()}
// Anzeige: Bild, eigener Standort, Legende
function planZeichnen(){const W=OW[WE],c=$('kc'),k=WE+(typeof OBJ!=='undefined'?OBJ.length:0);if(PLAN.k!==k||!PLAN.b){PLAN.k=k;PLAN.b=OFFEN.real?OFFEN.real(()=>planBau(W)):planBau(W)}const b=PLAN.b,br=Math.min(innerWidth-24,b.w)*PLAN.z,q=b.w/br;c.width=b.w;c.height=b.h;c.style.width=br+'px';c.style.height=br*b.h/b.w+'px';KARTEN.w=br;KARTEN.h=br*b.h/b.w;const G=c.getContext('2d');G.drawImage(b.c,0,0);
 const f=Math.max(.8,q*1.05),da=S&&KARTEN.von==='pausem';
 // Starts der Aufgaben
 ((PARKS[WE]&&PARKS[WE].ev)||[]).forEach((e,i)=>{const o=W.startOrt?W.startOrt(e):[e.x||0,e.a||0],p=b.auf(o[0],o[1]);G.beginPath();G.arc(p[0],p[1]+11*f,8*f,0,6.3);G.fillStyle='#1f9d55';G.fill();G.strokeStyle='#fff';G.lineWidth=2*f;G.stroke();G.fillStyle='#fff';G.font='800 '+11*f+'px system-ui,sans-serif';G.textAlign='center';G.textBaseline='middle';G.fillText(i+1,p[0],p[1]+11.5*f)});
 if(da){const x=OFFEN.px,d=OFFEN.pd,p=b.auf(x,d);PLAN.ich=[p[0]/q,p[1]/q];const v=b.auf(x+Math.sin(OFFEN.th)*40,d+Math.cos(OFFEN.th)*40,undefined),w=Math.atan2(v[1]-p[1],v[0]-p[0]);
  if(PLAN.spur&&PLAN.spur.length>1){G.strokeStyle='rgba(255,60,160,.9)';G.lineWidth=2.6*f;G.lineJoin='round';G.beginPath();PLAN.spur.forEach((o,i)=>{const e=b.auf(o[0],o[1]);if(i&&!o[2])G.lineTo(...e);else G.moveTo(...e)});G.stroke()}
  for(const [r,al] of [[30,.18],[21,.3]]){G.fillStyle='rgba(255,40,120,'+al+')';G.beginPath();G.arc(p[0],p[1],r*f,0,6.3);G.fill()}
  G.save();G.translate(...p);G.rotate(w);G.beginPath();G.moveTo(17*f,0);G.lineTo(-9*f,10*f);G.lineTo(-4*f,0);G.lineTo(-9*f,-10*f);G.closePath();G.fillStyle='#ff2878';G.fill();G.strokeStyle='#fff';G.lineWidth=2.6*f;G.stroke();G.restore();
  {const t='Du bist hier · '+(OFFEN.W.muem?OFFEN.W.muem(0):Math.round(hoeheM(d)))+' m';G.font='800 '+14*f+'px system-ui,sans-serif';const bw=G.measureText(t).width+18*f,x0=Math.max(4,Math.min(b.w-bw-4,p[0]-bw/2)),y0=p[1]<70*f?p[1]+26*f:p[1]-56*f;G.fillStyle='#ff2878';G.beginPath();if(G.roundRect)G.roundRect(x0,y0,bw,25*f,6*f);else G.rect(x0,y0,bw,25*f);G.fill();G.beginPath();G.moveTo(p[0]-6*f,y0<p[1]?y0+24*f:y0);G.lineTo(p[0]+6*f,y0<p[1]?y0+24*f:y0);G.lineTo(p[0],y0<p[1]?y0+34*f:y0-9*f);G.fill();G.fillStyle='#fff';G.textAlign='center';G.textBaseline='middle';G.fillText(t,x0+bw/2,y0+13*f)}}else PLAN.ich=null}
function planLegende(){const W=OW[WE],e=document.createElement('span');e.id='planleg';e.style.cssText='display:flex;flex-wrap:wrap;gap:1px 11px;justify-content:center;align-items:center;font-size:11px;line-height:1.35';const st=new Set((W.pisten||[]).map(p=>p.st)),ar=new Set((W.lifte||[]).map(l=>l.art));const mk=(h)=>{const s=document.createElement('span');s.style.cssText='display:inline-flex;gap:5px;align-items:center';s.innerHTML=h;e.appendChild(s);return s};
 mk('<b>Antippen = dort starten</b>');['leicht','mittel','schwer','nicht präpariert'].forEach((t,i)=>st.has(i)&&mk('<i style="width:20px;height:5px;border-radius:3px;border:1px solid #fff;background:'+PISTF[i]+'"></i>'+t));
 for(const a of ['bahn','gondel','sechser','vierer','schlepp'])if(ar.has(a)){const s=mk(BAHNART[a].n),c=document.createElement('canvas');c.width=c.height=44;c.style.cssText='width:17px;height:17px';planZeichen(c.getContext('2d'),a,22,22,19);s.insertBefore(c,s.firstChild)}if(WE==='laax')mk('<small>Karte: © OpenStreetMap-Mitwirkende, © swisstopo</small>');return e}
if(typeof window!=='undefined'&&window.addEventListener)window.addEventListener('load',()=>{if(typeof karteAuf!=='function'||typeof $!=='function'||!$('kc'))return;const k0=karteAuf,z0=karteZeichnen,hat=()=>OFFEN.an&&OW[WE]&&OW[WE].plan;
 karteZeichnen=function(){if(PLAN.offen&&hat())return planZeichnen();return z0()};
 const mitte=()=>{const w=$('kwrap'),p=PLAN.ich;if(p){w.scrollLeft=p[0]-w.clientWidth/2;w.scrollTop=p[1]-w.clientHeight/2}};
 karteAuf=function(von){PLAN.offen=hat()&&PLAN.an;$('kwrap').style.maxHeight=PLAN.offen?'calc(100vh - 150px)':'calc(100vh - 112px)';if(PLAN.offen&&von!==undefined)PLAN.z=von==='pausem'?1.7:1;k0(von);const alt=$('planleg');if(alt)alt.remove();if(!hat())return;const R=$('kpipes'),B=(t,f)=>{const b=document.createElement('button');b.className='sec';b.textContent=t;b.onclick=f;return b};
  if(PLAN.offen){const h2=$('kartem').querySelector('h2');if(h2)h2.style.display='none';for(const b of [...R.children])if(/^(Kleiner|Grösser)/.test(b.textContent))b.remove();const T=$('kartem').querySelector('p');T.textContent='';T.style.margin='4px 0';T.appendChild(planLegende());
   const zo=f=>{const w=$('kwrap'),m=[(w.scrollLeft+w.clientWidth/2)/PLAN.z,(w.scrollTop+w.clientHeight/2)/PLAN.z];PLAN.z=Math.max(1,Math.min(4,PLAN.z*f));planZeichnen();w.scrollLeft=m[0]*PLAN.z-w.clientWidth/2;w.scrollTop=m[1]*PLAN.z-w.clientHeight/2};
   const L=[B('Von oben',()=>{PLAN.an=0;karteAuf(KARTEN.von)}),B('Kleiner −',()=>zo(1/1.5)),B('Grösser +',()=>zo(1.5))];if(PLAN.ich)L.push(B('Zu mir',mitte));for(const b of L.reverse())R.insertBefore(b,R.firstChild);const zu=$('kback');if(zu){zu.className='';R.insertBefore(zu,R.firstChild)}setTimeout(mitte,30)}
  else R.insertBefore(B('Pistenplan',()=>{PLAN.an=1;karteAuf(KARTEN.von)}),R.firstChild)};
 const o0=$('kc').onclick;$('kc').onclick=e=>{if(!PLAN.offen||!hat())return o0(e);const b=PLAN.b,p=b.von(e.offsetX/KARTEN.w*b.w,e.offsetY/KARTEN.h*b.h);if(p)startBei(p[1],p[0])};
 $('tokarte').onclick=()=>karteAuf('menu');$('tokarte2').onclick=()=>karteAuf('pausem');
 // eigene Spur für den Plan, auch in der offenen Welt
 setInterval(()=>{if(mode!=='play'||!S||!hat())return;if(PLAN.sg!==S.gen){PLAN.sg=S.gen;PLAN.spur=[]}const l=PLAN.spur[PLAN.spur.length-1],q=l?Math.hypot(l[0]-OFFEN.px,l[1]-OFFEN.pd):99;if(q>7){PLAN.spur.push([OFFEN.px,OFFEN.pd,q>90?1:0]);if(PLAN.spur.length>3000)PLAN.spur.splice(0,500)}},400)});

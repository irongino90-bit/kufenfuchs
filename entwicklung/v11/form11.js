
// ===== Variante 11, Runde 66 (Nero 31.12., 19:07: «bleib bei LABOR9, aber mach bessere Shapes … im Detail, so dass wir nachher nur noch Designs ändern können») =====
// Form und Grafik sind getrennt: RIDER.FORM hält die Masse, RIDER.BRETTER nur Name, Form und Bild. Ein neues Design braucht nur ein neues `bild`
// Masse in mm wie im Datenblatt eines Snowboards: l Länge, no/w/t Breite an Nose, Taille, Tail, nl/tl Länge von Nose und Tail, ee Kantenlänge, r Radien vorn/Mitte/hinten in m, set Bindung nach hinten, st Stumpfheit der Enden (2 = rund, 3 = stumpf), sw Schwalbenschwanz tief, vor Vorspannung
RIDER.FORM={twin:{l:1560,no:296.5,w:251,t:296.5,nl:193.5,tl:193.5,ee:1223,r:[8.7,7.8,8.7],set:0,st:[2.9,2.9],vor:6,a:'gleich vorn und hinten'},
 berg:{l:1560,no:293.2,w:251,t:293.2,nl:213.5,tl:203.5,ee:1193,r:[8.7,7.8,8.7],set:10,st:[2.3,2.4],vor:6,a:'leicht gerichtet'},
 frei:{l:1590,no:299,w:258,t:293,nl:300,tl:230,ee:1160,r:[8.7,7.8,8.7],set:20,st:[2.05,2.3],vor:7,a:'gerichtet, hinten schmaler'},
 pulver:{l:1540,no:309,w:265,t:303,nl:300,tl:280,ee:1110,r:[7.2,6.3,7.2],set:30,st:[1.95,2.2],sw:95,vor:3,a:'breite Nose, Schwalbenschwanz'},
 kurz:{l:1500,no:291.2,w:248,t:291.2,nl:193.5,tl:193.5,ee:1169,r:[8.4,7.5,8.4],set:0,st:[2.5,2.5],vor:5,a:'kurz und schmal'}};
const SHAPE={f(q){return RIDER.FORM[q&&q.form]||RIDER.FORM.twin},
 // Breiteste Stellen: der Rest neben der Kante verteilt sich auf Nose und Tail im Verhältnis ihrer Längen
 k(f){if(!f.K){const re=f.l-f.ee,n=re*f.nl/(f.nl+f.tl),b=f.l-(re-n),m=(n+b)/2+f.set*.5;f.K={n,b,m,p0:this.bogen(m-n,f.r[0],f.r[1]),p1:this.bogen(b-m,f.r[2],f.r[1])}}return f.K},
 // Taillierung aus zwei Radien je Seite: innen der mittlere, aussen der äussere. Zurück kommt der Verlauf 0 bis 1
 bogen(L,ra,ri){const a=L*.42,R=ri*1e3,A=ra*1e3,y=x=>x<a?x*x/(2*R):a*a/(2*R)+a/R*(x-a)+(x-a)*(x-a)/(2*A),E=y(L);return x=>y(Math.min(L,Math.max(0,x)))/E},
 // halbe Breite in mm, s = Abstand von der Nasenspitze
 hw(f,s){const K=this.k(f),E=(W,u,n)=>W*Math.pow(Math.max(0,1-Math.pow(Math.min(1,Math.max(0,u)),n)),1/Math.min(2.15,n));if(s<=K.n)return E(f.no/2,(K.n-s)/K.n,f.st[0]);if(s>=K.b)return E(f.t/2,(s-K.b)/(f.l-K.b),f.st[1]);const w=f.w/2,v=s<K.m?w+(f.no/2-w)*K.p0(K.m-s):w+(f.t/2-w)*K.p1(s-K.m);
  // vier kleine Kontaktpunkte neben den Bindungen, 2 mm
  let z=0;for(const q of [-1,1])z+=1.1*Math.exp(-Math.pow((s-K.m-q*280)/38,2));return v+z},
 // Einschnitt im Schwanz: innen weiter vorn, mit runder Kerbe
 kerbe(f,s,u){if(!f.sw)return s;const K=this.k(f),g=K.b-40,q=Math.max(0,(s-g)/(f.l-g));return s-q*f.sw*Math.pow(1-Math.min(1,Math.abs(u)*1.15),1.25)},
 // Höhe der Unterseite in mm: Vorspannung in der Mitte, davor und dahinter hochgezogen
 hy(f,s){const K=this.k(f),a=K.n+35,b=K.b-35;if(s<a){const u=(a-s)/a;return 88*Math.pow(u,2)}if(s>b){const u=(s-b)/(f.l-b);return 76*Math.pow(u,2)*(f.sw?.6:1)}const u=(s-(a+b)/2)/((b-a)/2);return f.vor*Math.pow(1-u*u,2)},
 dick(f,s){const u=Math.min(s,f.l-s)/420;return 6+6*Math.min(1,Math.max(0,u))},
 max(f){return Math.max(f.no,f.t)/2*1.03},
 rand(f,n){const P=[],Q=[];for(let i=0;i<=n;i++){const v=i/n,s=f.l*(.5-.5*Math.cos(Math.PI*v));P.push([s,this.hw(f,s)])}if(f.sw){const h=this.hw.bind(this);for(let i=n;i>=0;i--){const s=f.l*(.5-.5*Math.cos(Math.PI*i/n));Q.push([s,-h(f,s)])}return P.map(p=>[this.kerbe(f,p[0],p[1]/Math.max(1,this.max(f))),p[1]]).concat(Q.map(p=>[this.kerbe(f,p[0],p[1]/Math.max(1,this.max(f))),p[1]]))}for(let i=n;i>=0;i--)Q.push([P[i][0],-P[i][1]]);return P.concat(Q)},
 zeile(q){const f=this.f(q),z=v=>String(v).replace('.',',');return z(f.l/10)+' cm, Taille '+z(Math.round(f.w))+' mm, Kante '+Math.round(f.ee/10)+' cm, Radius '+z(f.r[1])+' m'}};
window.SHAPE=SHAPE;
{const F=['twin','berg','frei','pulver','kurz'],A=['Freestyle, stumpfe Enden, gleich vorn und hinten','Ganzer Berg, leicht gerichtet','Freeride, lange Nose, hinten schmaler','Tiefschnee, kurz und breit, Schwalbenschwanz','Schmal und kurz, dreht schnell'];RIDER.BRETTER.forEach((b,i)=>{const f=RIDER.FORM[F[i]];b.form=F[i];b.l=f.l/10;b.no=f.no;b.w=f.w;b.t=f.t;b.art=A[i]})}

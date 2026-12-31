
// ===== Variante 11, Runde 72 (Nero 31.12.: «Surfen in Hossegor, als erster Spot und erste Welt … allerhöchste Physics und GTA-Modus»): Meer mit brechenden Wellen =====
// x = der Küste entlang nach Norden, d = hinaus aufs Meer (Westen). Höhe 0 = mittlerer Wasserstand.
// Wo eine Welle bricht, ist nirgends eingezeichnet: Jede Spalte x hat den Punkt, an dem das Wasser für die Wellenhöhe zu flach wird (Höhe / 0,9). Weil die Sandbank eine Spitze hat und nach beiden Seiten zurückweicht, läuft die Welle nach links und rechts auf
// Querschnitt: 17 Stützpunkte vom Rücken über Lippe, Decke und Wand bis ins Tal, dazwischen eine glatte Kurve. Bild und Fahrt rechnen mit derselben Kurve
const MEER={T0:0,wn:[],seed:0,G:9.81,
 K:[[-8,[-7,-5,-3.4,-2.2,-1.3,-.6,0,.35,.7,1.05,1.4,1.8,2.2,2.7,3.4,4.6,6.5],[.002,.016,.09,.28,.58,.87,1,.96,.87,.75,.6,.44,.3,.18,.09,.024,.003]],
  [0,[-7,-5,-3.3,-2.05,-1.15,-.5,0,.14,.23,.27,.31,.42,.66,1.08,1.75,3.2,6.5],[.002,.016,.085,.27,.57,.87,1,.985,.93,.84,.7,.45,.2,.03,-.05,-.02,0]],
  [1,[-7,-5,-3.2,-1.95,-1.05,-.38,.16,.5,.86,.5,.22,.14,.36,.92,1.72,3.2,6.5],[.002,.016,.08,.25,.55,.85,1,1.02,.78,.82,.71,.42,.11,-.04,-.05,-.02,0]],
  [1.9,[-7,-5,-3.1,-1.85,-.95,-.28,.28,.9,1.55,.78,.3,.14,.34,.86,1.66,3.2,6.5],[.002,.015,.075,.235,.52,.8,.96,.95,.1,.7,.74,.42,.1,-.04,-.03,-.01,0]],
  [3.3,[-7,-5,-3.05,-1.75,-.8,-.1,.5,1.08,1.7,.95,.46,.24,.4,.86,1.72,3.2,6.5],[.002,.013,.07,.21,.46,.7,.82,.76,.06,.42,.54,.34,.09,-.03,-.02,-.01,0]],
  [4.6,[-7,-5,-3,-1.6,-.6,.1,.65,1.02,1.3,1.5,1.64,1.75,1.86,1.98,2.3,3.4,6.5],[.002,.012,.06,.18,.38,.54,.6,.58,.51,.42,.32,.22,.13,.06,.01,0,0]]],
 // Wassertiefe unter Mittelwasser als Boden: Düne, Strand, Bank
 bank(x){const q=x-this.bx,a=q>0?this.sr:this.sl;return this.bd-a*(Math.sqrt(q*q+90)-9.49)+3*Math.sin(x*.045+this.seed)},
 boden(x,d){d=Math.min(d,300);const du=d<34?5.2+3.6*glatt((34-d)/20)*(.55+.9*vnoise(x/17+3,d/15)):0,st=d<34?0:d<62?5.2-(d-34)*.066:d<92?3.35-(d-62)*.128:-.49-(d-92)*.036;let z=d<34?du:st+(d<70?.18*vnoise(x/6,d/6):.06);if(d>88){const u=(d-this.bank(x))/(d>this.bank(x)?23:30),b=-1.45-1.2*u*u,k=.35;const m=Math.max(z,b);z=m+Math.log(Math.exp((z-m)/k)+Math.exp((b-m)/k))*k}return z},
 // Brechpunkt je Spalte für eine Wellenhöhe: von aussen nach innen, bis die Tiefe nicht mehr reicht
 linie(H){const L=new Float32Array(261);for(let i=0;i<261;i++){const x=(i-130)*2;let d=330;while(d>80&&this.tide-this.boden(x,d)>H/.9)d-=1;const a=this.tide-this.boden(x,d+1)-H/.9,b=this.tide-this.boden(x,d)-H/.9;L[i]=d+(a>b?klem(-b/(a-b),0,1):0)}
  for(let k=0;k<3;k++){let v=L[0];for(let i=1;i<260;i++){const m=(v+2*L[i]+L[i+1])/4;v=L[i];L[i]=m}}return L},
 db(w,x){const u=klem(x/2+130,0,259.99),i=Math.floor(u),f=u-i;return w.L[i]*(1-f)+w.L[i+1]*f},
 c(w){const D=Math.max(.3,this.tide+.49+(w.d-92)*.036);return Math.sqrt(9.81*(Math.min(D,2.6+.12*D)+.35*w.H))},
 neu(o={}){this.tide=o.tide===undefined?0:o.tide;this.H=o.H||2.3;this.seed=o.seed||0;this.bd=o.bd||214;this.bx=0;this.sr=o.sr||.82;this.sl=o.sl||.92;this.per=o.per||12;this.t=0;this.wn=[];this.nr=0;this.na=0;this.LH={};const d0=o.d0===undefined?300:o.d0;this.ab_=78*this.per/12;for(let i=0;i<4;i++)this.setz(d0+i*this.ab_);},
 setz(d){const n=this.nr++,f=.82+.18*Math.sin(n*2.4+this.seed)+(n%5===2?.12:0),H=Math.round(this.H*f*20)/20;const w={d,H,n,L:this.LH[H]||(this.LH[H]=this.linie(H))};this.wn.push(w);return w},
 wellen(dt){this.t+=dt;for(const w of this.wn)w.d-=this.c(w)*dt;this.wn=this.wn.filter(w=>w.d>58);let m=0;for(const w of this.wn)m=Math.max(m,w.d);if(m<520)this.setz(m+this.ab_+14*Math.sin(this.nr*1.7))},
 // Zustand einer Spalte: k = Zeit seit dem Brechen in Einheiten Wurzel(H/g) (negativ: noch nicht), H = Höhe jetzt
 spalte(w,x,o={}){const b=this.db(w,x),v=this.c(w),T=Math.sqrt(w.H/9.81),s=(b-w.d)/v;o.k=s/T;o.s=s;o.H=s<0?w.H*(.62+.38*glatt(1+(b-w.d)/75)):w.H*Math.max(.16,Math.exp(-Math.max(0,s-2.2*T)/7.5));if(s<-3)o.H*=1-.3*glatt((-s-3)/8)*(.5+.5*Math.sin(x*.021+w.n*2.3));if(w.d<104)o.H*=glatt((w.d-58)/46);return o},
 form(k,X,Y){const K=this.K;let i=0;if(k<=K[0][0]){for(let j=0;j<17;j++){X[j]=K[0][1][j];Y[j]=K[0][2][j]}return}while(i<K.length-2&&k>K[i+1][0])i++;let f=klem((k-K[i][0])/(K[i+1][0]-K[i][0]),0,1);if(i===0)f=f*f*(.35+.65*f);const A=K[i],B=K[i+1];for(let j=0;j<17;j++){X[j]=A[1][j]+(B[1][j]-A[1][j])*f;Y[j]=A[2][j]+(B[2][j]-A[2][j])*f}},
 // Punkt und Ableitung auf der Kurve (Catmull-Rom)
 punkt(X,Y,u,o){u=klem(u,0,15.999);const i=Math.floor(u),t=u-i,a=Math.max(0,i-1),b=i,c=i+1,d=Math.min(16,i+2),f=(P)=>{const p0=P[a],p1=P[b],p2=P[c],p3=P[d];return[.5*(2*p1+(p2-p0)*t+(2*p0-5*p1+4*p2-p3)*t*t+(3*p1-p0-3*p2+p3)*t*t*t),.5*(p2-p0+2*(2*p0-5*p1+4*p2-p3)*t+3*(3*p1-p0-3*p2+p3)*t*t)]},x=f(X),y=f(Y);o.x=x[0];o.y=y[0];o.dx=x[1];o.dy=y[1];return o},
 // Höhe der übrigen Wellen und Dünung an einem Ort (ohne Überhang)
 hoehe(x,d,ohne){let y=this.tide;for(const w of this.wn){if(w===ohne)continue;const q=(w.d-d);if(Math.abs(q)>w.H*8)continue;const o=this.spalte(w,x,this.o1),u=q/o.H;if(o.k<-1)y+=o.H/Math.cosh(.95*(u>0?u*.95:u*.85))**2;else{const v=u-.65;y+=o.H*.6*(v<0?Math.exp(-v*v*.32):Math.exp(-v*v*1.3))}}return y+.05*Math.sin(x*.21+this.t*.9)+.06*Math.sin(d*.17+x*.05+this.t*1.1)+(this.ch>.2?(this.ch-.2)*(.22*Math.sin(d*.62+x*.23+this.t*2.1)+.16*Math.sin(d*.41-x*.35+this.t*1.7)):0)},
 o1:{},X:new Float32Array(17),Y:new Float32Array(17)};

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

// ===== Variante 11, Runde 11: Eisbach, Steinbrücke mit Bögen, Strasse, Podest, Haus der Kunst =====
INNEN11.eis11=o=>{const g=new T.Group(),A=new T.Group(),t=new Teile(),y0=bergY(o.x,o.d),W=OFFEN.W,r=zz(411),S=W.STR;g.add(A);A.position.set(-o.x,-y0,o.d);
 const stM=halleTex(512,256,(q,w,h)=>{q.fillStyle='#8d8674';q.fillRect(0,0,w,h);const z=h/8;for(let j=0;j<8;j++)for(let i=-1;i<8;i++){q.fillStyle='hsl('+(38+r()*10)+' '+(8+r()*8)+'% '+(40+r()*17)+'%)';q.fillRect(i*74+(j%2)*37+1,j*z+1,72,z-2)}for(let i=0;i<900;i++){q.fillStyle='rgba('+(r()<.5?'35,38,28,':'190,184,160,')+(.05+.12*r())+')';q.beginPath();q.arc(r()*w,r()*h,1+r()*7,0,7);q.fill()}for(let i=0;i<26;i++){const x=r()*w,l=30+r()*150;q.fillStyle='rgba(38,42,30,.16)';q.fillRect(x,0,3+r()*14,l)}});stM.wrapS=stM.wrapT=T.RepeatWrapping;stM.repeat.set(1/6,1/3);
 const stein=new T.MeshStandardMaterial({map:stM,roughness:.95}),dunkel=M('#2b2a26',{roughness:1});
 // Rahmen der Brücke: u läuft der Brüstung nach (nach rechts), s in die Strasse hinein
 const D=new T.Group(),wi=Math.atan2(8.1,25.5);D.position.set(-8.8,0,-51.8);D.rotation.y=-wi;A.add(D);
 // Wasser liegt zwischen u 3,8 und 15,6. Drei Bögen: einer in der Mitte, seitlich je ein kleinerer (Zahl und Masse geschätzt)
 const L0=-1.6,L1=20.4,b=[[3.7,6.6,1.25],[7.4,12.4,1.75],[13.2,16.6,1.35]];
 {const s=new T.Shape();s.moveTo(L0,-1.6);s.lineTo(L1,-1.6);s.lineTo(L1,S);s.lineTo(L0,S);for(const [a,c,h] of b){const p=new T.Path();p.moveTo(a,-1.5);p.lineTo(c,-1.5);p.lineTo(c,h*.35);const m=(a+c)/2,R=(c-a)/2;for(let i=1;i<=18;i++){const w=i/18*Math.PI;p.lineTo(m+R*Math.cos(w),h*.35+(h*.65+.35)*Math.sin(w))}p.lineTo(a,-1.5);s.holes.push(p)}
  const G=new T.ExtrudeGeometry(s,{depth:.9,bevelEnabled:false,curveSegments:4}),m=new T.Mesh(G,stein);m.position.z=-.9;m.castShadow=m.receiveShadow=true;D.add(m);
  // Keilsteine rund um die Bögen, Pfeilervorlagen, Gesims
  const u=new Teile();for(const [a,c,h] of b){const q=(a+c)/2,R=(c-a)/2;for(let i=0;i<13;i++){const w=(i+.5)/13*Math.PI,x=q+(R+.18)*Math.cos(w),y=h*.35+(h*.65+.53)*Math.sin(w);u.add(new T.BoxGeometry(.4,(Math.PI*R/13)*.94,.12),['#a39c88','#938c79','#aea792'][i%3],x,y,.04,0,0,w)}}
  for(const x of [7,12.8])u.add(new T.BoxGeometry(.66,S+1.4,.34),'#978f7c',x,(S-1.4)/2,.12).add(new T.BoxGeometry(.9,.22,.5),'#a8a18d',x,1.15,.14);
  u.add(new T.BoxGeometry(L1-L0+.3,.24,.42),'#a8a18d',(L0+L1)/2,S-.02,.05);
  // Brüstung mit Feldern, über den Pfeilern Pfosten mit Giebel, an den Enden mit Kugel
  u.add(new T.BoxGeometry(L1-L0,.82,.34),'#8c8472',(L0+L1)/2,S+.45,-.2).add(new T.BoxGeometry(L1-L0+.2,.16,.5),'#a59d89',(L0+L1)/2,S+.93,-.2);for(let x=L0+1.1;x<L1-.8;x+=1.55)u.add(new T.BoxGeometry(1.15,.46,.06),'#a09883',x,S+.46,-.02);
  for(const x of [L0,7,12.8,L1]){u.add(new T.BoxGeometry(.95,1.22,.62),'#999180',x,S+.6,-.2);if(x===7||x===12.8){const f=new T.Shape();f.moveTo(-.62,0);f.lineTo(.62,0);f.lineTo(0,.42);u.add(new T.ExtrudeGeometry(f,{depth:.7,bevelEnabled:false}),'#a59d89',x,S+1.2,-.55)}else u.add(new T.BoxGeometry(1.1,.14,.76),'#a59d89',x,S+1.27,-.2).add(new T.SphereGeometry(.34,14,10),'#8f8775',x,S+1.62,-.2)}
  const q=new T.Mesh(u.fertig(),BKUN);q.castShadow=q.receiveShadow=true;D.add(q);
  // Gewölbe innen: dunkle Wände, Zwischenpfeiler, Decke und Rückwand
  const k=(b,h,l,x,y,z)=>{const m=new T.Mesh(new T.BoxGeometry(b,h,l),dunkel);m.position.set(x,y,z);m.castShadow=true;D.add(m)};k(26,.5,36,9.4,S-.55,-19);{const p=new T.Mesh(new T.BoxGeometry(25,.3,36.6),M('#a9a498',{roughness:.95}));p.position.set(9.4,S-.14,-18.7);p.receiveShadow=true;D.add(p)}k(26,4,.4,9.4,.6,-36);for(const x of [7,12.8])k(.6,4,34,x,.6,-18.2);for(const x of [2.6,17.4])k(1.6,4,35,x,.6,-18.4)}
 // Flügelmauern an beiden Ufern
 {const f=(x0,d0,x1,d1,h)=>{const l=Math.hypot(x1-x0,d1-d0),G=new T.BoxGeometry(l,h+1.4,.55),m=new T.Mesh(G,stein),u=G.attributes.uv,p=G.attributes.position;for(let i=0;i<u.count;i++)u.setXY(i,p.getX(i),p.getY(i));m.position.set((x0+x1)/2,(h-1.4)/2,-(d0+d1)/2);m.rotation.y=Math.atan2(d1-d0,x1-x0);m.castShadow=m.receiveShadow=true;A.add(m)};f(-5.3,50.7,-6.8,45.2,2.6);f(10.4,45.4,11,41.6,1.5)}
 const B=(b,h,l,f,x,y,d,ry=0,rx=0)=>t.add(new T.BoxGeometry(b,h,l),f,x,y,-d,rx,ry);
 // Ufermauern: Betonkante links, Podest aus Holzbalken rechts
 for(let i=1;i<EISOSM.W.length;i++){const a=EISOSM.W[i-1],c=EISOSM.W[i],l=Math.hypot(c[0]-a[0],c[1]-a[1]),m=(a[1]+c[1])/2;if(m>49||m<-75||Math.abs(c[1]-a[1])<Math.abs(c[0]-a[0]))continue;const n=Math.ceil(l/2.4);for(let k=0;k<n;k++){const u=(k+.5)/n;B(.42,1.5,l/n*.985,['#8e897c','#99947f','#858170'][(k+i)%3],a[0]+(c[0]-a[0])*u,-.2+.03*r(),a[1]+(c[1]-a[1])*u,-Math.atan2(c[0]-a[0],c[1]-a[1]))}}
 for(let i=0;i<7;i++)B(.4,.24,12.6,['#4e3d2d','#5d4936','#433526','#66523d'][i%4],6.1+i*.44,.62,38.4,-.07);for(const y of [.2,.42])B(.26,.2,12.8,'#3a2e22',5.7,y,38.4,-.07);for(let i=0;i<6;i++)B(.24,1.5,.24,'#3a2e22',5.66,-.1,33+i*2.2);
 // Holzschwelle im Wasser am Rand (Strasser, 1980er): hält die Welle
 B(.3,.3,5.4,'#4a3a2b',5.35,.02,36.2);B(.22,.24,4.6,'#4a3a2b',-5.4,.0,36.4);
 // Zaun am linken Ufer, Rettungsringe, Schild
 for(let i=0;i<9;i++){const d=24+i*2.1,x=-9.6-i*.12,y=W.Y(x,d);t.stab([x,y,-d],[x,y+1.1,-d],.03,'#4a5148',5);if(i<8){const x2=x-.12,d2=d+2.1,y2=W.Y(x2,d2);for(const h of [.55,1.05])t.stab([x,y+h,-d],[x2,y2+h,-d2],.02,'#4a5148',4)}}
 for(const [x,d] of [[-10.6,36.1],[11.3,15.5]]){const y=W.Y(x,d);t.stab([x,y,-d],[x,y+1.9,-d],.04,'#d9d9d4',6);const G=new T.TorusGeometry(.32,.075,8,18);t.add(G,'#d8402c',x,y+1.5,-d+.08)}
 {const x=11.6,d=44.2,y=W.Y(x,d);t.stab([x,y,-d],[x,y+2.2,-d],.04,'#8c9196',6);B(.75,.95,.04,'#f0efe9',x,y+1.8,d-.06,.5);B(.55,.12,.05,'#c23a2c',x,y+2.1,d-.09,.5)}
 // Bretter am Podest und am linken Ufer
 for(let i=0;i<6;i++){const G=new T.SphereGeometry(1,10,8);G.scale(.24,.035,.9);t.add(G,['#f2efe6','#e2574c','#58b7c9','#f2c94c','#efe7ff','#2d6fb0'][i],i<4?8.1+(i%2)*.7:-8.3-(i-4)*.6,i<4?.85:W.Y(-8.6,40)+.12,i<4?-(34.4+i*.8):-(39.6+i*.4),0,.2+i*.3)}
 // Strasse, Gehwege, Markierung, Tramgleise
 const as=[],gw=[],mk=[],gl=[];for(const [P,b] of EISOSM.ST)bandGeo(P,b,0,S+(b>12?.075:.05),as);for(const P of EISOSM.WG)for(let i=1;i<P.length;i++)if(W.ST((P[i][0]+P[i-1][0])/2,(P[i][1]+P[i-1][1])/2)>-.5)bandGeo([P[i-1],P[i]],3.6,0,S+.035,gw);
 for(const [P,b] of EISOSM.ST)if(b===20){for(const v of [-.12,.12])bandGeo(P,.12,v,S+.09,mk);for(let i=1;i<P.length;i++){const a=P[i-1],c=P[i],l=Math.hypot(c[0]-a[0],c[1]-a[1]);for(let s=0;s<l-3;s+=6)for(const v of [-6.6,-3.3,3.3,6.6])bandGeo([[a[0]+(c[0]-a[0])*s/l,a[1]+(c[1]-a[1])*s/l],[a[0]+(c[0]-a[0])*(s+3)/l,a[1]+(c[1]-a[1])*(s+3)/l]],.13,v,S+.09,mk)}}
 for(const P of EISOSM.TR)for(const v of [-.72,.72])bandGeo(P.filter(p=>W.ST(p[0],p[1])>-1),.1,v,S+.1,gl);
 A.add(bandNetz(as,M('#5b5e61',{roughness:.95})),bandNetz(gw,M('#b5b0a5',{roughness:.95})),bandNetz(mk,M('#e8e8e2',{roughness:.8})));if(gl.length)A.add(bandNetz(gl,M('#aab0b5',{roughness:.35,metalness:.7})));
 for(const [x,d] of EISOSM.L){const y=Math.max(S,W.Y(x,d));t.stab([x,y,-d],[x,y+7.6,-d],.08,'#979fa5',7);const s=W.ST(x,d)>12?-1:1;t.stab([x,y+7.6,-d],[x+.4*s,y+7.9,-d-1.7*s],.05,'#979fa5',6);B(.3,.1,.8,'#c9ced2',x+.45*s,y+7.9,d+2*s)}
 // Wartehäuschen der Bushaltestelle, laut Karte links neben der Brücke
 {const x=-14.6,d=57.7,q=.35;B(4.6,.12,1.7,'#59626a',x,S+2.5,d,q);B(4.4,2.2,.06,'#9fc0cc',x+.2,S+1.25,d-.72,q);for(const s of [-2.1,2.1])B(.1,2.5,.1,'#59626a',x+s*Math.cos(q),S+1.25,d+.6+s*Math.sin(q),q);B(3,.08,.45,'#8a5a3a',x,S+.5,d-.3,q)}
 // Haus der Kunst: heller Stein, lange Säulenhalle zur Strasse, flaches Dach (Grundriss aus der Karte, Höhe und Säulen geschätzt)
 {const P=EISOSM.HK,s=new T.Shape();P.forEach((p,i)=>i?s.lineTo(p[0],p[1]):s.moveTo(p[0],p[1]));const G=new T.ExtrudeGeometry(s,{depth:14,bevelEnabled:false});G.rotateX(-Math.PI/2);const m=new T.Mesh(G,M('#cfc6ae',{roughness:.9}));m.position.y=W.STR-1.2;m.castShadow=m.receiveShadow=true;A.add(m);
  const h=S-1.2,a=P[0],c=P[2],l=Math.hypot(c[0]-a[0],c[1]-a[1]),ux=(c[0]-a[0])/l,ud=(c[1]-a[1])/l,ry=Math.atan2(ud,ux);const nx=-ud,nd=ux,N=22;for(let i=0;i<N;i++){const e=(i+.5)/N*l;t.add(new T.CylinderGeometry(.75,.8,11.6,12),'#ddd5bf',a[0]+ux*e+nx*3.4,h+5.8,-(a[1]+ud*e+nd*3.4))}t.add(new T.BoxGeometry(l+2,2.2,5.6),'#d6cdb6',a[0]+ux*l/2+nx*2.2,h+12.7,-(a[1]+ud*l/2+nd*2.2),0,ry);t.add(new T.BoxGeometry(l+3,.8,7),'#c2b99f',a[0]+ux*l/2+nx*2.6,h+.2,-(a[1]+ud*l/2+nd*2.6),0,ry);
  // Seite zum Bach: hohe Fenster in dunklen Nischen
  for(const [p,q] of [[P[19],P[20]],[P[18],P[19]]]){const L=Math.hypot(q[0]-p[0],q[1]-p[1]),n=Math.floor(L/5);for(let i=0;i<n;i++){const u=(i+.5)/n;t.add(new T.BoxGeometry(2,4.6,.16),'#4f4b42',p[0]+(q[0]-p[0])*u,h+7,-(p[1]+(q[1]-p[1])*u),0,Math.atan2(q[1]-p[1],q[0]-p[0]))}}}
 // Laub und Wurzeln am Hang
 for(let i=0;i<420;i++){const x=(r()<.6?1:-1)*(7+r()*13),d=22+r()*24,a=W.ab(x,d);if(a>-1.4||W.ST(x,d)>-1.4)continue;const G=new T.CircleGeometry(.09+.12*r(),5);G.rotateX(-Math.PI/2);t.add(G,['#8a5a32','#a87238','#6f4a2c','#b98a45','#77603a'][i%5],x,W.Y(x,d)+.03,-d,(r()-.5)*.5,r()*6)}
 for(const [x,d] of [[14.5,33],[15.4,24.2],[9.2,2.4],[9.2,-9]]){const y=W.Y(x,d);B(.45,.1,1.9,'#7a6249',x,y+.45,d,.1);for(const s of [-.7,.7])B(.4,.42,.12,'#8f8a7d',x,y+.2,d+s,.1)}
 const m=new T.Mesh(t.fertig(),BKUN);m.castShadow=m.receiveShadow=true;A.add(m);return g};

// ===== Variante 11, Runde 9: Bremgarten, Steine an der Insel, Bootshaus, Einstieg =====
INNEN11.reuss11=o=>{const g=new T.Group(),A=new T.Group(),t=new Teile(),y0=bergY(o.x,o.d),W=OFFEN.W,r=zz(733);g.add(A);A.position.set(-o.x,-y0,o.d);
 const stein=(x,d,s,y)=>{const G=new T.IcosahedronGeometry(s,1),p=G.attributes.position;for(let i=0;i<p.count;i++){const a=p.getX(i),b=p.getY(i),c=p.getZ(i),f=.78+.4*vnoise(a*2.1+x,c*2.1+b+d);p.setXYZ(i,a*f,b*f*.72,c*f)}G.computeVertexNormals();t.add(G,['#a7a297','#8f8b82','#bcb6a8','#7f7b72'][Math.floor(r()*4)],x,y,-d,0,r()*6)};
 // Blocksteine rund um die Insel, am Kopf dichter
 const P=BREM.IN;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[j],b=P[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.ceil(l*((a[1]+b[1])/2>30?1.7:.9));for(let k=0;k<n;k++){const u=r(),x=a[0]+(b[0]-a[0])*u+(r()-.5)*1.6,d=a[1]+(b[1]-a[1])*u+(r()-.5)*1.6;stein(x,d,.35+.5*r(),W.wasserM(x,d)+.12+.35*r())}}
 for(let i=0;i<60;i++){const x=-23.5+(r()-.5)*7,d=54+(r()-.5)*9;if(W.abI(x,d)<.5)stein(x,d,.45+.6*r(),.75+.5*r())}
 // rechtes Ufer: Blöcke am Wasser, Steinstufen als Einstieg
 const N=BREM.NE;for(let i=1;i<N.length;i++){const a=N[i-1],b=N[i];if(a[1]>140||a[1]<-70)continue;const l=Math.hypot(b[0]-a[0],b[1]-a[1]);for(let k=0;k<l*.8;k++){const u=r(),x=a[0]+(b[0]-a[0])*u+(r()-.3)*1.4,d=a[1]+(b[1]-a[1])*u;stein(x,d,.3+.5*r(),W.wasserM(x,d)+.1+.4*r())}}
 for(let i=0;i<8;i++)t.add(new T.BoxGeometry(.8,.3,3.4),'#b9b2a2',20.6+i*.85,.35+i*.34,-48,0,.12);
 // Bootshaus am Waldufer
 {const E=2668202.7-2668144.5,Nn=1245394.7-1245403,x=E*.6+Nn*.8,d=38-E*.8+Nn*.6,y=W.Y(x,d);const G=(b,h,l,f,ox,oy,oz)=>t.add(new T.BoxGeometry(b,h,l),f,x+ox,y+oy,-d+oz);G(5,2.8,7,'#7a5a3c',0,1.3,0);for(let i=0;i<12;i++)G(5.06,.03,.05,'#5a4029',0,1.3,-3.2+i*.58);G(.08,2,2.4,'#4b3524',-2.52,1.1,0);for(const s of [-1,1]){const q=new T.BoxGeometry(3.5,.14,7.8);q.rotateZ(s*-.62);t.add(q,'#4a423a',x+s*1.35,y+3.6,-d)}const d3=new T.Shape();d3.moveTo(-2.5,0);d3.lineTo(2.5,0);d3.lineTo(0,1.75);for(const s of [-3.45,3.35]){const q=new T.ExtrudeGeometry(d3,{depth:.1,bevelEnabled:false});t.add(q,'#7a5a3c',x,y+2.7,-d+s)}}
 // Bretter auf der Insel
 for(let i=0;i<4;i++){const G=new T.SphereGeometry(1,10,8);G.scale(.25,.035,.92);t.add(G,['#f2efe6','#58b7c9','#f2c94c','#e2574c'][i],-23.4+i*.9,1.35,-(39.5-i*.5),0,.5+i*.2)}
 const m=new T.Mesh(t.fertig(),BKUN);m.castShadow=m.receiveShadow=true;A.add(m);return g};

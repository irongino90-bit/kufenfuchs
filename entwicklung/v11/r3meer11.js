// ===== Variante 11, Runde 72: Meer im Bild. Ein Netz: Spalten der Küste entlang, dicht beim Fahrer, je Spalte Reihen vom Horizont bis auf den Strand. Bei der Welle des Fahrers liegen die Reihen auf ihrem Querschnitt, darum kann sie überhängen =====
window.meerNetzT=()=>meerNetz();window.MB_=()=>foxP.position.toArray().map(v=>+v.toFixed(2));
const MB={g:null,m:null,NX:112,V:30,Q:46,H:30};
function meerBau(){const NX=MB.NX,NR=MB.V+MB.Q+MB.H,n=NX*NR,g=new T.BufferGeometry(),A=MB.A={p:new Float32Array(n*3),n:new Float32Array(n*3),f:new Float32Array(n*4)};MB.NR=NR;
 g.setAttribute('position',new T.BufferAttribute(A.p,3).setUsage(T.DynamicDrawUsage));g.setAttribute('normal',new T.BufferAttribute(A.n,3).setUsage(T.DynamicDrawUsage));g.setAttribute('fo',new T.BufferAttribute(A.f,4).setUsage(T.DynamicDrawUsage));
 const ix=[];for(let i=1;i<NX;i++)for(let j=1;j<NR;j++){const a=(i-1)*NR+j-1,b=a+1,c=i*NR+j-1,d=c+1;ix.push(a,b,c,b,d,c)}g.setIndex(ix);
 // feste Gewichte der Kurve
 MB.W=[];for(let q=0;q<MB.Q;q++){const t=q/(MB.Q-1),u=t<.2?t/.2*5:t<.86?5+(t-.2)/.66*9:14+(t-.86)/.14*2,i=Math.min(15,Math.floor(u)),f=u-i,f2=f*f,f3=f2*f;MB.W.push([Math.max(0,i-1),i,i+1,Math.min(16,i+2),.5*(-f+2*f2-f3),.5*(2-5*f2+3*f3),.5*(f+4*f2-3*f3),.5*(-f2+f3),u])}
 const m=new T.ShaderMaterial({side:T.DoubleSide,transparent:true,uniforms:{o:{value:new T.Color()},m:{value:new T.Color()},h:{value:new T.Color()},s:{value:new T.Color()},fg:{value:new T.Color()},L:{value:new T.Vector3()},t:{value:0},n:{value:0},nf:{value:new T.Vector2(120,1200)}},
  vertexShader:`attribute vec4 fo;varying vec4 F;varying vec3 N,W;void main(){F=fo;N=normal;W=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec4 F;varying vec3 N,W;uniform vec3 o,m,h,s,fg,L;uniform float t,n;uniform vec2 nf;
float h2(vec2 q){q=fract(q*vec2(.1031,.1030));q+=dot(q,q.yx+33.33);return fract((q.x+q.y)*q.x);}
float n2(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 q){return n2(q)*.5+n2(q*2.13+7.1)*.28+n2(q*4.31+3.7)*.15+n2(q*8.7)*.07;}
vec3 him(vec3 r){float y=max(r.y,0.);return mix(mix(h,m,smoothstep(0.,.32,y)),o,smoothstep(.25,.95,y));}
void main(){vec3 V=normalize(cameraPosition-W);float ab=distance(cameraPosition,W);vec3 G=normalize(N);if(!gl_FrontFacing)G=-G;
 // F.x Schaum, F.y Laufweg auf der Wand (Muster klebt am Wasser), F.z Dicke der Lippe, F.w Wassertiefe
 vec2 q=vec2(W.x,F.y);float na=exp(-ab*.018);
 vec2 e=vec2(.07,0.);vec2 a1=q*vec2(1.1,.8)+vec2(t*.35,t*.6),a2=q*vec2(3.1,2.2)-vec2(t*.5,t*.9);
 float b0=fb(a1),bx=fb(a1+e.xy)-b0,by=fb(a1+e.yx)-b0,c0=n2(a2),cx=n2(a2+e.xy)-c0,cy=n2(a2+e.yx)-c0;
 vec3 tx=normalize(vec3(1.,0.,0.)-G*G.x),ty=cross(G,tx);G=normalize(G-(tx*(bx*2.4+cx*.7)+ty*(by*2.4+cy*.7))*(.05+1.1*na));
 float vn=clamp(dot(V,G),0.,1.),fr=.02+.98*pow(1.-vn,5.);
 vec3 R=reflect(-V,G);vec3 sk=him(R);
 // Farbe im Wasser: tief blaugrün, über Sand türkis, in der dünnen Lippe scheint die Sonne durch
 float ti=clamp(F.w/5.,0.,1.);vec3 tf=mix(vec3(.10,.36,.36),vec3(.012,.10,.15),sqrt(ti));
 float ge=pow(clamp(dot(-V,normalize(L+G*.35))*.5+.5,0.,1.),3.);vec3 dl=vec3(.10,.52,.42)*F.z*(.35+1.25*ge);
 float li=.35+.65*clamp(dot(G,L)*.6+.4,0.,1.);vec3 c=(tf*li+dl)*mix(vec3(1.),s,.35)*(1.-.8*n);
 c=mix(c,sk,fr*.85);
 vec2 fq=q*vec2(2.2,1.7)+vec2(0.,t*.12);float fz=fb(fq),fxz=fb(fq+vec2(.12,0.))-fz,fyz=fb(fq+vec2(0.,.12))-fz;vec3 FN=normalize(normalize(N)*(gl_FrontFacing?1.:-1.)-(tx*fxz+ty*fyz)*(2.6*na+.3));float sp=pow(clamp(dot(R,L),0.,1.),mix(60.,260.,na))*(.25+.75*na);c+=s*sp*1.1*(1.-n*.7);
 // Schaum: Bläschen mit Löchern, dicht bei viel Schaum
 float w1=fb(q*vec2(1.5,1.1)+vec2(0.,t*.15)),w2=fb(q*vec2(5.5,4.)-vec2(t*.1,0.));float net=1.-abs(w1*2.-1.);float k=F.x;
 float sf=smoothstep(1.02-k*1.05,1.22-k*.95,net*.72+w2*.42);sf=max(sf,smoothstep(.82,1.05,k)*(.82+.18*w2));
 vec3 sc=mix(vec3(.62,.76,.82),vec3(1.),smoothstep(.25,.7,fz))*(.5+.55*clamp(dot(FN,L)*.8+.2,0.,1.)+.16*(w2-.5))*mix(vec3(1.),s,.25)*(1.-.75*n);
 c=mix(c,sc,sf*.96);
 float al=max(smoothstep(.02,.55,F.w),sf*.95);
 c=mix(c,h,smoothstep(160.,1150.,ab)*.97);gl_FragColor=vec4(c,al);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`});MB.g=g;MB.o1={};MB.cx=[];MB.cd=[];return MB.m=new T.Mesh(g,m)}
function meerNetz(){const S_=S,M=S_&&S_.me,NX=MB.NX,NR=MB.NR,Q=MB.Q,V=MB.V,HR=MB.H,A=MB.A,p=A.p,f=A.f,E=MEER,X=E.X3=E.X3||new Float32Array(17),Y=E.Y3=E.Y3||new Float32Array(17),x0=M?M.x:0,d0=M?M.d:150,t=E.t,ti=E.tide,wl=E.wl();
 // Leitwelle: die des Fahrers, sonst die nächste vor ihm
 let w=M&&(M.w||M.a==='wasch'&&M.dw)||null;if(!w){let b=1e9;for(const q of E.wn){const a=q.d-d0;const z=a<-6?-a*3+30:a;if(z<b){b=z;w=q}}}if(!w)w=E.wn[0];const c=E.c(w);
 for(let i=0;i<NX;i++){const s=i/(NX-1)*2-1,as=Math.abs(s),x=x0+Math.sign(s)*(as*54+Math.pow(as,7)*2400),o=E.spalte(w,klem(x,-259,259),MB.o1),H=o.H,b=E.db(w,x);E.form(o.k,X,Y);const k=o.k,yv=ti,AW=[];for(const q of E.wn)if(q!==w&&E.db(q,x)>q.d)AW.push(q.d);
  const auss=(d,j,rolle)=>{ // Fläche ausserhalb der Leitwelle: die anderen Wellen als Buckel oder Walze
   const I=(i*NR+j)*3,y=d>760?ti:E.hoehe(klem(x,-259,259),d,w),bo=E.boden(klem(x,-400,400),d);let fo=0;for(const e of AW){const z=d-e;if(z>-3&&z<70)fo=Math.max(fo,z<4?1:.8*Math.exp(-(z-4)/16))}
   {const kk=(b-w.d)/c;if(kk>0&&d>w.d&&d<b+6)fo=Math.max(fo,.82*Math.exp(-(d-w.d)/20))}
   fo=Math.max(fo,.55*glatt((wl+16-d)/14)*(.5+.5*Math.sin(d*.5+t*.8+x*.05)));p[I]=x;p[I+1]=y;p[I+2]=-d;const J=(i*NR+j)*4;f[J]=fo;f[J+1]=d+t*.2;f[J+2]=0;f[J+3]=Math.max(0,y-bo)};
  const dh=w.d+7*H,dv=w.d-6.5*H;
  for(let j=0;j<V;j++){const u=1-j/V;auss(dh+Math.pow(u,3)*3700+u*34,j)}
  let sl=dh;let px=0,py=0;for(let q=0;q<Q;q++){const W=MB.W[q],xi=(X[W[0]]*W[4]+X[W[1]]*W[5]+X[W[2]]*W[6]+X[W[3]]*W[7])*H,et=(Y[W[0]]*W[4]+Y[W[1]]*W[5]+Y[W[2]]*W[6]+Y[W[3]]*W[7])*H,d=w.d-xi,j=V+q,I=(i*NR+j)*3,J=(i*NR+j)*4,uu=W[8];if(q)sl-=Math.hypot(xi-px,et-py);px=xi;py=et;
   // kleine Wellen und bei der Walze Buckel
   const rau=k>1?Math.min(1,(k-1)/2)*H*.16:0,bu=rau?(vnoise(x*1.3+9,uu*1.7-t*3.2)-.4)*rau*(uu>4&&uu<14.5?1:.3):0;
   const y=yv+et+bu+.05*Math.sin(x*.21+t*.9)*(uu<5||uu>15?1:.4)+(E.ch>.2?(E.ch-.2)*(.22*Math.sin(d*.62+x*.23+t*2.1)+.16*Math.sin(d*.41-x*.35+t*1.7))*(uu<5||uu>13.5?1:.3):0);p[I]=x;p[I+1]=y;p[I+2]=-(d-bu*.7);
   let fo=0;const lip=uu>6.2&&uu<8.6?1:0;if(k>-.6&&lip)fo=glatt((k+.6)/1.1)*(uu>7.2?1:.6);if(k>1.7){const z=glatt((k-1.7)/1.7);fo=Math.max(fo,uu>=6?z:z*.85*Math.exp(-(xi<0?-xi:0)/9));if(uu>8)fo=Math.max(fo,glatt((k-2.4)/.6));if(uu>14)fo=Math.min(fo,z*Math.max(0,1-(uu-14)/1.1))}
   if(k>.9&&uu>11.6&&uu<14.6)fo=Math.max(fo,.42*glatt((k-.9)/.8));
   if(k<=1.7&&k>-7&&uu>8&&uu<14)fo=Math.max(fo,.1+.13*glatt((k+3)/3)); // feine Schaumstreifen, die die Wand hinaufziehen
   f[J]=fo;f[J+1]=sl+(uu>6?t*c*.75:0);f[J+2]=(uu>6&&uu<11.8?1-Math.abs(uu-8.6)/3.4:0)*glatt((k+4)/4)*glatt((5-k)/2)*Math.min(1,H/1.6);f[J+3]=Math.max(.6,ti-E.boden(x,d)+Math.max(0,et))}
  const e=Math.min(dv,1e9),z=Math.min(e-4,wl-14);for(let j=0;j<HR;j++){const u=(j+1)/HR;auss(e+(z-e)*u,V+Q+j)}}
 const nn=A.n;for(let i=0;i<NX;i++){const a=Math.max(0,i-1)*NR,b=Math.min(NX-1,i+1)*NR;for(let j=0;j<NR;j++){const c0=Math.max(0,j-1),c1=Math.min(NR-1,j+1),I=(i*NR+j)*3,a3=(a+j)*3,b3=(b+j)*3,e3=(i*NR+c0)*3,g3=(i*NR+c1)*3,ux=p[b3]-p[a3],uy=p[b3+1]-p[a3+1],uz=p[b3+2]-p[a3+2],vx=p[g3]-p[e3],vy=p[g3+1]-p[e3+1],vz=p[g3+2]-p[e3+2];let X_=vy*uz-vz*uy,Y_=vz*ux-vx*uz,Z_=vx*uy-vy*ux;const l=1/(Math.hypot(X_,Y_,Z_)||1);nn[I]=X_*l;nn[I+1]=Y_*l;nn[I+2]=Z_*l}}
 for(const k of ['position','normal','fo'])MB.g.attributes[k].needsUpdate=true}
// Bild je Frame: Netz, Lage von Brett und Fahrer, Kamera
function meerBild(dt){if(OFFEN.an&&OFFEN.W.meer&&typeof WIED!=='undefined'&&WIED.an&&S&&S.mw){const a=MEER.stand(S);try{meerBild0(dt)}finally{MEER.wn=a[0];MEER.t=a[1]}}else meerBild0(dt)}
function meerBild0(dt){const an=OFFEN.an&&OFFEN.W.meer;if(MB.m)MB.m.visible=!!an;if(!an){if(MB.bus)MB.bus.visible=false;if(MB.mi)MB.mi.visible=false}if(an&&!MB.rg){MB.rg=1}if(an){P.rg.visible=P.rgS.visible=false}else if(MB.rg){MB.rg=0;MB.rz=1}if(!an){if(MB.po){MB.po=0;MB.fu=undefined;if(P.mensch)for(const k of P.mensch.surf.children)if(k.name==='bindung')k.visible=true;foxG.position.set(0,0,0);foxT.position.set(0,0,0);if(P.mensch){P.mensch.g.position.set(0,0,0);P.mensch.surf.position.set(0,0,0);P.mensch.surf.quaternion.identity();if(P.mgr0!==undefined){P.mensch.g.rotation.y=P.mgr0;P.mgr0=undefined}}}return}
 if(!MB.m){meerBau();MB.m.frustumCulled=false;scene.add(MB.m)}
 if(mode==='menu'||!S)MEER.wellen(Math.min(.05,dt));meerNetz();{const U=MB.m.material.uniforms,Hm=P.himmel.material.uniforms;for(const k of ['o','m','h','s'])U[k].value.copy(Hm[k].value);U.fg.value.copy(scene.fog.color);U.nf.value.set(scene.fog.near,scene.fog.far);U.t.value=MEER.t%2000;U.n.value=P.nacht||0;U.L.value.copy(sun.position).sub(sun.target.position).normalize()}
 busBild();mitBild();const s=S,M=s&&s.me,mg=P.mensch;if(!M||!mg||mode==='menu')return;const f=foxP.position,E=MEER;MB.po=1;
 // Achsen des Bretts: nach vorn entlang der Fahrt auf der Wand, oben senkrecht zur Wand
 const F=new T.Vector3(),U=new T.Vector3();f.set(s.x,s.y,-s.d);foxP.rotation.set(0,0,0);
 if(M.a==='ritt'||M.a==='luft'){const a=M.la,th=M.th+(a?a.dr:0),h=Math.cos(th),v=Math.sin(th),ty=a?.35:M.ty,td=a?.93:M.td,sx=a?0:M.sx||0;const A1=new T.Vector3(1,sx,0),A2=new T.Vector3(0,ty,-td);F.copy(A1.multiplyScalar(h)).addScaledVector(A2,v).normalize();U.crossVectors(new T.Vector3(1,sx,0),new T.Vector3(0,ty,-td)).normalize();
  // in den Bogen legen: das Brett auf die Kante
  const la=klem((M.om||0)*-.16,-.62,.62);U.applyAxisAngle(F,la)}
 else if(M.a==='wasch'){F.set(Math.sin(M.ps),0,-Math.cos(M.ps));U.set(0,1,0).applyAxisAngle(F,M.roll||0)}
 else{const y=(x,d)=>M.a==='lauf'?E.boden(x,d):E.hoch(x,d),n=Math.sin(M.ps),c=Math.cos(M.ps);F.set(n,0,-c);const st=M.a==='lauf'?0:klem((y(s.x+n*.8,s.d+c*.8)-y(s.x-n*.8,s.d-c*.8))/1.6,-1,1)-(M.tau>1?.35:0);F.y=st;F.normalize();U.set(0,1,0);U.addScaledVector(F,-U.dot(F)).normalize()}
 const Rr=new T.Vector3().crossVectors(F,U).normalize(),q=new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(Rr,U,F.clone().negate()));
 if(!MB.q||M.a!==MB.la&&M.a!=='luft'&&MB.la!=='luft')MB.q=q.clone();else MB.q.slerp(q,1-Math.exp(-dt*16));MB.la=M.a;foxG.position.set(0,M.a==='lauf'?0:.03,0);foxG.rotation.set(0,0,0);foxT.rotation.order='XYZ';foxT.quaternion.copy(MB.q);foxT.position.set(0,0,0);
 // Haltung
 const lieg=M.a==='paddel'||M.a==='wasch',lauf=M.a==='lauf',auf=M.a==='ritt'&&M.steh>0?M.steh/.75:0;
 if(lieg||lauf||auf>.35){if(P.mgr0===undefined)P.mgr0=mg.g.rotation.y;mg.g.rotation.y=P.mgr0+Math.PI/2;foxT.updateMatrixWorld(true);const pt=(x,y,z)=>mg.g.worldToLocal(foxT.localToWorld(new T.Vector3(x,y,z)));
  if(lauf){const a=M.ph||0,g=Math.min(1,M.v/1.2),b=Math.sin(a)*.34*g,he=(z)=>Math.max(0,z)*.2*g;mg.poseMoto({t:s.t,gL:pt(-.34,.98,-.05),gR:pt(.33,.86,.12*Math.sin(a)*-g),pL:pt(-.1,he(Math.cos(a)),-b),pR:pt(.1,he(-Math.cos(a)),b),sitz:pt(0,.76,.02),heck:pt(0,1,.7),steh:1,sup:0,nac:0,whip:0,wind:.15,lz:.06})}
  else{const a=M.ph||0,g=M.a==='paddel'?Math.min(1,M.v/.8):.3,arm=(i)=>{const w=a+i*Math.PI,z=Math.cos(w),h=Math.sin(w);return pt((i?.36:-.36),.08+.34*Math.max(0,h)*g-.16*Math.max(0,-h),-.52-.42*z*g)};const au=auf>.35?(1-auf)/.65:0;mg.poseMoto({t:s.t,gL:auf?pt(-.24,.1,-.55):arm(0),gR:auf?pt(.24,.1,-.55):arm(1),pL:pt(-.1,.1,.95-.7*au),pR:pt(.1,.1,1-.5*au),sitz:pt(0,.02+.3*au,.28),heck:pt(0,.3,.9),steh:0,sup:0,nac:0,whip:0,wind:.1,lz:1.42-.75*au})}}
 else if(P.mgr0!==undefined){mg.g.rotation.y=P.mgr0;P.mgr0=undefined}
 // Brett: beim Laufen unter dem Arm, beim Liegen unter dem Bauch. Die Figur ist dabei gedreht, das Brett nicht
 {const b=mg.surf;b.visible=true;const li=P.mgr0!==undefined;if(MB.fu!==li){MB.fu=li;for(const k of b.children)if(k.name==='bindung')k.visible=!li}if(P.mgr0!==undefined){foxT.updateMatrixWorld(true);const L0=lauf?new T.Matrix4().compose(new T.Vector3(-.4,.92,-.02),new T.Quaternion().setFromEuler(new T.Euler(.06,0,Math.PI/2-.12,'XYZ')),new T.Vector3(1,1,1)):new T.Matrix4(),m=b.parent.matrixWorld.clone().invert().multiply(foxT.matrixWorld).multiply(L0).multiply(new T.Matrix4().makeRotationY(P.mgr0)),c=new T.Vector3();m.decompose(b.position,b.quaternion,c);MB.bl=1}else if(MB.bl){b.position.set(0,0,0);b.quaternion.identity();MB.bl=0}}
 // Gischt
 if(M.a==='ritt'&&QL.lv<4){const r=Math.random,n=Math.min(1.6,M.sp||0),om=Math.sign(M.om||0);MB.gi=(MB.gi||0)+(n>.12?n*n*200:0)*dt;while(MB.gi>1){MB.gi--;const v=(2+3.6*r())*n,b=(r()-.5)*.5;spray(f.x-F.x*.8+Rr.x*b,f.y+.08,s.d+F.z*.8-Rr.z*b,Rr.x*-om*v*.8+U.x*v*.6-F.x*v*.3,U.y*v*.7+Math.max(0,Rr.y*-om)*v+.6,-(Rr.z*-om*v*.8+U.z*v*.6),.16+.3*r(),.4+.5*r())}
  if(M.k>1&&M.w){MB.g2=(MB.g2||0)+70*dt;while(MB.g2>1){MB.g2--;const x=f.x-M.sg*(3+r()*14),w=M.w,o=E.spalte(w,x,{});if(o.k>1.2&&o.k<9)spray(x,E.tide+o.H*(.5+.5*r()),w.d-o.H*(1+r()),(r()-.5)*2,1.5+r()*3.2,-1.5-r()*2,.3+.5*r(),.6+.5*r())}}}
 // Kamera
 if(window.FOTOK||typeof FOTO!=='undefined'&&FOTO.an)return;const C=MB.c=MB.c||{p:new T.Vector3(),l:new T.Vector3(),n:1};let zp,zl;const sg=M.sg||1,H=E.H;
 if(M.a==='ritt'||M.a==='luft'){const ro=M.rohr||0,di=6.2-2.6*ro,vo=.55+.35*Math.min(1,H/3);zp=new T.Vector3(s.x-sg*di*.8,Math.max(E.tide+.7+.25*H,s.y+1.5-.7*ro),-(s.d-di*vo*(1-.72*ro)));zl=new T.Vector3(s.x+sg*2.6,s.y+.75,-(s.d-.4));if(M.w){const o=E.spalte(M.w,zp.x,MB.o2=MB.o2||{}),z=glatt((o.k+1.6)/1.6)*(1-ro)*(o.k<4.2?1:.8);zp.z=Math.max(zp.z,-(M.w.d-z*(o.H*2+1.3)));zp.y+=z*.35;
  // in der Tube: Kamera in der Mitte der Röhre, höchstens so weit hinten, wie sie noch offen ist
  if(ro>.02&&M.a==='ritt'){let x=s.x,q=E.spalte(M.w,x,MB.o2);for(let i=0;i<14;i++){const n=E.spalte(M.w,x-sg*.25,MB.o3=MB.o3||{});if(n.k>2.7&&i>5)break;x-=sg*.25}q=E.spalte(M.w,x,MB.o2);E.form(q.k,E.X,E.Y);const X=E.X,Y=E.Y;zp.lerp(new T.Vector3(x,E.tide+(Y[12]*.45+Y[9]*.55)*q.H+.12,-(M.w.d-(X[11]*.45+X[8]*.55)*q.H)),ro)}}}
 else{const n=Math.sin(M.ps),c=Math.cos(M.ps),di=M.a==='lauf'?4.6:5.2;zp=new T.Vector3(s.x-n*di,s.y+(M.a==='lauf'?2:1.9),-(s.d-c*di));zl=new T.Vector3(s.x+n*4,s.y+.9,-(s.d+c*4))}
 {const g=Math.max(E.boden(zp.x,-zp.z)+.8,E.tide+.45);if(zp.y<g)zp.y=g}
 if(C.n||C.p.distanceTo(zp)>26){C.p.copy(zp);C.l.copy(zl);C.n=0}else{C.p.lerp(zp,1-Math.exp(-dt*(M.a==='ritt'?5.5:4)));C.l.lerp(zl,1-Math.exp(-dt*9))}
 cam.position.copy(C.p);cam.up.set(0,1,0);cam.lookAt(C.l);cam.fov=cam.aspect>1?62:78;cam.updateProjectionMatrix()}
// Strand: Dünengras, Holzsteg, Rettungsturm, Sonnenschirme. Nichts davon ist ein Nachbau
INNEN11.hoss11=o=>{const g=new T.Group(),A=new T.Group(),t=new Teile(),y0=bergY(o.x,o.d),r=zz(640),Y=(x,d)=>MEER.boden(x,d);g.add(A);A.position.set(-o.x,-y0,o.d);

 {const xs=[],ds=[];for(let x=-900;x<=900;x+=Math.abs(x)<150?2.5:Math.abs(x)<270?6:30)xs.push(x);for(let d=-34;d<=150;d+=d<100?1.5:5)ds.push(d);const p=[],uv=[],c=[],ix=[],n=ds.length,K=new T.Color();xs.forEach((x,i)=>ds.forEach((d,j)=>{const y=Y(x,d);p.push(x,y,-d);uv.push(x/7,d/7);const pa=x>30&&x<112?glatt((2-d)/3):0,na=Math.max(pa,glatt((d-66)/16)),f=.9+.16*vnoise(x/9,d/7);K.set('#e6cf9f').lerp(new T.Color('#9a8056'),na*.85).lerp(new T.Color('#8d8a84'),pa*.9).multiplyScalar(f);c.push(K.r,K.g,K.b);if(i&&j){const a=(i-1)*n+j-1;ix.push(a,a+n,a+1,a+1,a+n,a+n+1)}}));
  const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(p,3));G.setAttribute('uv',new T.Float32BufferAttribute(uv,2));G.setAttribute('color',new T.Float32BufferAttribute(c,3));G.setIndex(ix);G.computeVertexNormals();
  const bm=halleTex(512,512,(q,w,h)=>{q.fillStyle='#808080';q.fillRect(0,0,w,h);for(let i=0;i<5200;i++){const v=r()<.5?70:190;q.fillStyle='rgba('+v+','+v+','+v+','+(.05+.12*r())+')';q.beginPath();q.ellipse(r()*w,r()*h,1+r()*9,1+r()*4,r()*.5,0,7);q.fill()}for(let i=0;i<34;i++){const x=r()*w,y=r()*h,a=r()*6.3;for(let k=0;k<7;k++){q.fillStyle='rgba(30,30,30,.4)';q.beginPath();q.ellipse(x+Math.cos(a)*k*32+(k%2?7:-7)*Math.sin(a),y+Math.sin(a)*k*32-(k%2?7:-7)*Math.cos(a),7,3.4,a,0,7);q.fill()}}});bm.wrapS=bm.wrapT=T.RepeatWrapping;
  const sm=new T.MeshStandardMaterial({vertexColors:true,roughness:.96,bumpMap:bm,bumpScale:5}),me=new T.Mesh(G,sm);me.receiveShadow=true;me.frustumCulled=false;A.add(me)}
 for(let i=0;i<11;i++){const x=-150+i*30+r()*14,d=44+r()*24,q=gruppe({t:'leute',x,d,n:1+Math.floor(r()*4),k:i*3+1,ab:1.2,ro:r()*6});q.position.set(x,Y(x,d),-d);A.add(q)}
 for(let i=0;i<900;i++){const x=-250+r()*500,d=4+r()*28,y=Y(x,d),h=.4+r()*.6;for(let k=0;k<3;k++){const w=r()*6.3;t.stab([x,y-.05,-d],[x+Math.cos(w)*h*.45,y+h,-d+Math.sin(w)*h*.45],.018,['#8f9a55','#a3a765','#7b8a4a','#b5ae74'][(i+k)%4],3)}}
 for(let d=1;d<38;d+=.42){const y=Math.max(Y(70,d),Y(68.8,d),Y(71.2,d));t.add(new T.BoxGeometry(2.4,.06,.34),['#a88a62','#9c7f59','#b39670'][Math.floor(d*2.4)%3],70,y+.12,-d)}
 {const x=26,d=60,y=Y(x,d);for(const a of [-1,1])for(const b of [-1,1])t.stab([x+a*1.1,y-.4,-d+b*1.1],[x+a*.9,y+2.7,-d+b*.9],.07,'#e9e4d8',6);t.add(new T.BoxGeometry(2.5,.12,2.5),'#d9cdb4',x,y+2.7,-d).add(new T.BoxGeometry(2,1.7,1.9),'#e8542f',x,y+3.6,-d).add(new T.BoxGeometry(1.7,.7,1.95),'#1d2a33',x,y+3.9,-d-.02).add(new T.BoxGeometry(2.8,.12,2.7),'#f3efe6',x,y+4.55,-d);t.stab([x+1,y+4.5,-d],[x+1,y+6.6,-d],.03,'#cfcfcf',5);t.add(new T.BoxGeometry(.02,.5,.8),'#ffd23c',x+1,y+6.3,-d+.4)}
 for(let i=0;i<11;i++){const x=-120+i*24+r()*14,d=42+r()*18,y=Y(x,d),f=['#e8542f','#1f8f9a','#f2b632','#f3efe6','#3a6ea8'][i%5];t.stab([x,y,-d],[x,y+2,-d],.025,'#e8e4da',5);t.add(new T.ConeGeometry(1.25,.5,10,1,true),f,x,y+2,-d);t.add(new T.BoxGeometry(.9,.03,1.8),['#e3e0d6','#c4d7dd','#e6c1a8'][i%3],x+1.2,y+.04,-d+.2)}
 for(let x=32;x<=110;x+=2.6)if(Math.abs(x-70)>2){t.stab([x,Y(x,3)-.2,-3],[x,Y(x,3)+.9,-3],.05,'#8a6d4d',5);if(Math.abs(x+2.6-70)>2&&x<108)t.stab([x,Y(x,3)+.75,-3],[x+2.6,Y(x+2.6,3)+.75,-3],.03,'#a88a62',4)}
 for(const [x,d,f,h] of [[44,-14,'#c9ccce',.2],[50.5,-13.5,'#7f9aa8',.1],[78,-13,'#d8d2c4',-.1],[84,-14.4,'#b5533c',.15],[97,-13.2,'#3f4a52',0]]){const y=Y(x,d);t.add(new T.BoxGeometry(1.8,.75,4.2),f,x,y+.72,-d,0,h).add(new T.BoxGeometry(1.6,.62,2.3),'#20282f',x,y+1.36,-d+.2,0,h).add(new T.BoxGeometry(1.5,.08,2),f,x,y+1.7,-d+.2,0,h);for(const a of [-.86,.86])for(const b of [-1.35,1.35])t.add(new T.CylinderGeometry(.33,.33,.2,12),'#17191c',x+a*Math.cos(h)+b*Math.sin(h),y+.33,-d-a*Math.sin(h)+b*Math.cos(h),0,h,Math.PI/2)}
 for(let i=0;i<7;i++){const x=58+i*1.1,d=39.5,y=Y(x,d);t.add(new T.CapsuleGeometry(.24,1.5,4,10),['#f4f2ea','#f2b632','#cfe3e4','#e8542f'][i%4],x,y+.8,-d,.2,0,0)}
 for(let i=0;i<330;i++){const x=-420+r()*840,d=-4-r()*70,y=Y(x,d),h=7+r()*6;if(x>28&&x<114&&d>-34)continue;t.stab([x,y-.5,-d],[x+r()-.5,y+h,-d],.2,['#7a5a44','#6b4d3a'][i%2],5);for(let k=0;k<3;k++)t.add(new T.IcosahedronGeometry(1.9+r()*1.1,0).scale(1,.55,1),['#3f5f34','#4a6b3a','#36532f','#557540'][(i+k)%4],x+(r()-.5)*2.4,y+h+(k-1)*.7,-d+(r()-.5)*2.4)}
 const m=new T.Mesh(t.fertig(),BKUN);m.castShadow=m.receiveShadow=true;A.add(m);return g};

// Bus auf dem Parkplatz, dasselbe Modell wie in Aarau
function busBild(){let g=MB.bus;if(!g){g=MB.bus=autoNetz(typeof PARKT!=='undefined'&&PARKT.m?PARKT.m.a:1);g.userData.K.visible=false;const q=g.getObjectByName('rot');if(q)q.visible=false}if(g.parent!==world)world.add(g);g.visible=true;g.rotation.order='YXZ';g.position.set(BUSP[0],MEER.boden(BUSP[0],BUSP[1])+.09,-BUSP[1]);g.rotation.set(0,-BUSP[2],0)}
// Andere Surfer: drei einfache Haltungen, eigenes Brett
function mitBild(){if(!MB.mi){const G=MB.mi=new T.Group(),F=['#f4f2ea','#f2b632','#cfe3e4','#e8542f'],HA=['#d39a76','#a8714e','#e0b08c','#c98d68'],HR=['#3a2a1e','#c9a45c','#1c1a18','#6b4a30'],A=['#191d24','#23303a','#1d2a24','#2a2430'];G.userData.L=[0,1,2,3].map(i=>{const g=new T.Group(),h={},kap=(t,r,a,b,f)=>{const p=new T.Vector3(...a),q=new T.Vector3(...b),l=p.distanceTo(q),k=new T.CapsuleGeometry(r,l,4,8);k.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),q.clone().sub(p).normalize()));const m=p.add(q).multiplyScalar(.5);t.add(k,f,m.x,m.y,m.z)};
   const bau=f=>{const t=new Teile();t.add(new T.SphereGeometry(1,16,8).scale(.27,.045,.98),F[i],0,.02,0);f(t);const m=new T.Mesh(t.fertig(),BKUN);m.castShadow=true;g.add(m);return m},kopf=(t,x,y,z)=>{t.add(new T.SphereGeometry(.12,12,9),HA[i],x,y,z).add(new T.SphereGeometry(.128,12,8,0,6.3,0,1.5),HR[i],x,y+.02,z+.01)};
   h.sitz=bau(t=>{kap(t,.15,[0,.16,.18],[0,.62,.14],A[i]);kopf(t,0,.9,.1);for(const s of [-1,1]){kap(t,.075,[s*.12,.12,.12],[s*.33,.02,-.22],A[i]);kap(t,.06,[s*.33,.0,-.22],[s*.34,-.4,-.16],A[i]);kap(t,.05,[s*.2,.62,.13],[s*.24,.3,-.1],A[i]);kap(t,.045,[s*.24,.3,-.1],[s*.14,.16,-.3],A[i])}});
   h.pad=bau(t=>{kap(t,.14,[0,.16,.3],[0,.24,-.22],A[i]);kopf(t,0,.38,-.46);for(const s of [-1,1]){kap(t,.07,[s*.09,.13,.4],[s*.1,.1,1.05],A[i]);kap(t,.05,[s*.2,.22,-.24],[s*.36,.02,-.62],A[i])}});
   h.ritt=bau(t=>{const X=.06;kap(t,.075,[X,.72,.08],[.12,.4,-.26],A[i]);kap(t,.065,[.12,.4,-.26],[0,.08,-.3],A[i]);kap(t,.075,[X-.04,.72,.16],[.14,.42,.36],A[i]);kap(t,.065,[.14,.42,.36],[0,.08,.4],A[i]);kap(t,.15,[X-.05,.78,.1],[.16,1.18,-.02],A[i]);kopf(t,.2,1.44,-.1);kap(t,.05,[.16,1.2,-.16],[.34,1.02,-.6],A[i]);kap(t,.05,[.12,1.2,.14],[-.1,1.1,.6],A[i])});
   G.add(g);g.userData.h=h;g.scale.setScalar(1.12);return g})}
 const G=MB.mi;if(G.parent!==world)world.add(G);G.visible=true;const E=MEER,Q=typeof WIED!=='undefined'&&WIED.an&&S&&S.mt||MITS.L,X=E.X4=E.X4||new Float32Array(17),Y=E.Y4=E.Y4||new Float32Array(17),o=MB.o5=MB.o5||{},p=MB.p5=MB.p5||{};G.userData.L.forEach((g,i)=>{const m=Q[i];if(!m){g.visible=false;return}g.visible=true;const a=m.a==='pad'?'pad':m.a;for(const k in g.userData.h)g.userData.h[k].visible=k===a;const w=m.w||(m.n>=0?E.wn.find(v=>v.n===m.n):null);
  if(a==='ritt'&&w){E.spalte(w,m.x,o);E.form(o.k,X,Y);E.punkt(X,Y,m.u,p);const l=Math.hypot(p.dx,p.dy)||1,ty=-p.dy/l,td=p.dx/l,F=new T.Vector3(m.sg,0,0).multiplyScalar(.88).add(new T.Vector3(0,ty,-td).multiplyScalar(-.42)).normalize(),U=new T.Vector3().crossVectors(new T.Vector3(1,0,0),new T.Vector3(0,ty,-td)).normalize(),R=new T.Vector3().crossVectors(F,U).normalize();g.position.set(m.x,E.tide+p.y*o.H,-(w.d-p.x*o.H));g.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(R,U,F.negate()));g.scale.x=m.sg<0?-1.12:1.12}
  else{const y=E.hoch(m.x,m.d),y2=E.hoch(m.x,m.d+1);g.scale.x=1.12;g.position.set(m.x,y,-m.d);g.rotation.set(klem(y2-y,-.7,.7),a==='pad'?-m.ps:0,0)}})}

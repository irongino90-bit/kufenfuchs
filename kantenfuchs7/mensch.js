// Mika, der menschliche Fahrer. Kleidung aus weichen Schläuchen, die jedes Bild neu durch Hüfte, Knie, Schulter und Ellbogen gelegt werden: so knicken Stoff und Gelenke ohne Nähte.
export function menschBau(T,fill){
 const g=new T.Group(),V=(x,y,z)=>new T.Vector3(x,y,z);
 const M=(c,o)=>{const m=new T.MeshStandardMaterial(Object.assign({color:c,roughness:.92},o||{}));fill(m);return m};
 const stoff=M('#ffffff',{vertexColors:true,side:T.DoubleSide}),haut=M('#d9a07c'),muetze=M('#a33a2a'),schwarz=M('#1c2028',{roughness:.7}),haar=M('#3a2417'),glas=new T.MeshPhysicalMaterial({color:'#e07a2c',roughness:.08,metalness:.55,clearcoat:1,emissive:'#7a2f08',emissiveIntensity:.35});
 const C=c=>new T.Color(c),JA=C('#c98a1e'),JB=C('#1f3a3d'),JC=C('#e9dfca'),HO=C('#2c2f36'),HO2=C('#23262c'),HS=C('#15181d');
 // Schlauch: Achse aus drei Punkten mit rundem Knick; r(t) gibt halbe Tiefe und Breite, col(t,w) die Farbe
 function schlauch(N,K,r,col,falten){const n=(N+1)*(K+1),pos=new Float32Array(n*3),nor=new Float32Array(n*3),c=new Float32Array(n*3),ix=[],R=[];
  for(let i=0;i<=N;i++)for(let k=0;k<=K;k++){const t=i/N,w=k/K*6.2832,q=r(t),f=1+falten*(Math.sin(t*31+Math.cos(w*2)*2.2)*.6+Math.sin(w*5+t*17)*.4)*Math.min(1,Math.min(t,1-t)*7);R.push(Math.cos(w)*q[0]*f,Math.sin(w)*q[1]*f);const e=col(t,w),o=(i*(K+1)+k)*3,sh=.93+.07*Math.sin(t*31+Math.cos(w*2)*2.2);c[o]=e.r*sh;c[o+1]=e.g*sh;c[o+2]=e.b*sh;if(i<N&&k<K){const a=i*(K+1)+k,b=a+K+1;ix.push(a,a+1,b,a+1,b+1,b)}}
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(pos,3));geo.setAttribute('normal',new T.BufferAttribute(nor,3));geo.setAttribute('color',new T.BufferAttribute(c,3));geo.setIndex(ix);
  const m=new T.Mesh(geo,stoff);m.castShadow=m.receiveShadow=true;m.frustumCulled=false;g.add(m);const p=V(),p2=V(),ta=V(),bx=V(),bz=V();
  // Punkt auf der geknickten Achse: Ecke zwischen .5-e und .5+e ausgerundet
  const e=.2,ax=(t,A,B,D,o)=>{if(t<.5-e)return o.lerpVectors(A,B,t*2);if(t>.5+e)return o.lerpVectors(B,D,t*2-1);const u=(t-.5+e)/(2*e),a=1-2*e,x=1-u;o.set(0,0,0);o.addScaledVector(A,x*x*(1-a)).addScaledVector(B,x*x*a+2*u*x+u*u*a).addScaledVector(D,u*u*(1-a));return o};
  m.userData.leg=(A,B,D,quer)=>{for(let i=0;i<=N;i++){const t=i/N;ax(t,A,B,D,p);ax(Math.min(1,t+.04),A,B,D,p2);ax(Math.max(0,t-.04),A,B,D,ta);ta.subVectors(p2,ta).normalize();bx.crossVectors(quer,ta).normalize();bz.crossVectors(ta,bx);
    for(let k=0;k<=K;k++){const j=i*(K+1)+k,a=R[j*2],b=R[j*2+1],o=j*3,x=bx.x*a+bz.x*b,y=bx.y*a+bz.y*b,z=bx.z*a+bz.z*b,l=1/Math.max(.001,Math.hypot(x,y,z));pos[o]=p.x+x;pos[o+1]=p.y+y;pos[o+2]=p.z+z;nor[o]=x*l;nor[o+1]=y*l;nor[o+2]=z*l}}
   geo.attributes.position.needsUpdate=geo.attributes.normal.needsUpdate=true};return m.userData.leg}
 const L=(a,b,t)=>a+(b-a)*t,prof=P=>t=>{let i=0;while(i<P.length-2&&t>P[i+1][0])i++;const A=P[i],B=P[i+1],u=Math.max(0,Math.min(1,(t-A[0])/(B[0]-A[0]))),s=u*u*(3-2*u);return[L(A[1],B[1],s),L(A[2],B[2],s)]};
 // Jacke: weit geschnitten, unten dunkel, in der Mitte senfgelb, Schulterpartie hell
 const rumpf=schlauch(22,20,prof([[0,.225,.27],[.06,.24,.285],[.35,.215,.265],[.68,.2,.27],[.84,.165,.235],[.94,.11,.135],[1,.085,.09]]),t=>t<.3?JB:t<.335?JC:t<.7?JA:JC,.05);
 const bein=()=>schlauch(20,14,prof([[0,.165,.165],[.25,.155,.15],[.5,.135,.13],[.8,.135,.135],[.94,.15,.15],[1,.135,.14]]),t=>t>.93?HS:t>.46&&t<.6?HO2:HO,.07);
 const arm=()=>schlauch(18,12,prof([[0,.09,.09],[.1,.112,.112],[.45,.095,.095],[.55,.095,.095],[.86,.082,.082],[.95,.088,.088],[1,.05,.05]]),t=>t<.2?JC:t<.62?JA:t<.66?JC:JB,.07);
 const bF=bein(),bB=bein(),aF=arm(),aB=arm();
 const kug=(r,m,sx,sy,sz)=>{const o=new T.Mesh(new T.SphereGeometry(r,18,14),m);o.scale.set(sx||1,sy||1,sz||1);o.castShadow=true;g.add(o);return o};
 const becken=kug(.2,M('#2c2f36'),1,.8,1.12);
 // Handschuhe mit Daumen
 const hand=()=>{const h=new T.Group(),a=new T.Mesh(new T.SphereGeometry(.075,12,10),schwarz);a.scale.set(1,1.25,.8);h.add(a);const d=new T.Mesh(new T.SphereGeometry(.032,8,8),schwarz);d.position.set(.065,.02,0);h.add(d);a.castShadow=true;g.add(h);return h},hF=hand(),hB=hand();
 // Kopf: Mütze mit Umschlag, Brille, Halstuch vor dem Mund, Haare im Nacken. Gesicht schaut nach +x
 const kopf=new T.Group();g.add(kopf);{const add=(geo,m,x,y,z,rx,ry,rz)=>{const o=new T.Mesh(geo,m);o.position.set(x||0,y||0,z||0);o.rotation.set(rx||0,ry||0,rz||0);o.castShadow=true;kopf.add(o);return o};
  const sch=add(new T.SphereGeometry(.13,20,16),haut);sch.scale.set(1.02,1.18,.94);
  const tuch=add(new T.SphereGeometry(.142,18,12,0,6.3,1.72,1.1),M('#24484b'),.012,-.005,0);tuch.scale.set(1.08,1.1,.98);const kr=add(new T.TorusGeometry(.105,.045,10,20),M('#24484b'),0,-.165,0,Math.PI/2);kr.scale.set(1.05,1,1);
  const nk=add(new T.SphereGeometry(.137,18,10,1.1+Math.PI,4.1,1.0,1.2),haar,-.012,-.005,0);nk.scale.set(1.03,1.15,1);nk.rotation.y=Math.PI*1.35;const nase=add(new T.SphereGeometry(.024,8,8),haut,.143,-.012,0);nase.scale.set(1,1.2,.9);
  const mz=add(new T.SphereGeometry(.146,22,14,0,6.3,0,1.5),muetze,-.014,.052,0);mz.scale.set(1.05,1.02,1);const um=add(new T.TorusGeometry(.139,.017,10,28),muetze,-.012,.078,0,Math.PI/2,.16,0);um.scale.set(1.06,1,2.1);const lb=add(new T.BoxGeometry(.012,.034,.05),M('#e9dfca'),.137,.062,0);
  // Brille über der Mütze: Band und gewölbtes Glas
  const bd=add(new T.TorusGeometry(.137,.012,8,28),schwarz,-.002,.018,0,Math.PI/2);bd.scale.set(1.07,1.0,2);
  const gl=add(new T.SphereGeometry(.118,24,14,Math.PI-1.0,2.0,1.16,.8),glas,.05,.012,0);gl.scale.set(1.02,1,1.1);const ra=add(new T.SphereGeometry(.118,24,14,Math.PI-1.12,2.24,1.04,1.04),schwarz,.043,.012,0);ra.scale.set(1.02,1,1.12);
  for(let i=0;i<8;i++){const w=2.0+i*.33;const h=add(new T.CapsuleGeometry(.027,.07,3,6),haar,Math.cos(w)*.112,-.105,Math.sin(w)*.108);h.rotation.set(-.2*Math.sin(w),0,.2*Math.cos(w))}}
 kopf.scale.setScalar(.96);
 // Kapuze im Nacken und kleiner Rucksack: das sieht man von hinten am meisten
 const ruecken=new T.Group();g.add(ruecken);{const k=new T.Mesh(new T.TorusGeometry(.13,.062,10,20,3.7),M('#e9dfca'));k.position.set(-.03,.53,0);k.rotation.set(Math.PI/2+.0,0,Math.PI/2-.3);k.scale.set(1.15,1,1.1);k.castShadow=true;ruecken.add(k);
  const r=new T.Mesh(new T.CapsuleGeometry(.125,.15,6,12),schwarz);r.position.set(-.235,.27,0);r.scale.set(.62,1,1.05);r.castShadow=true;ruecken.add(r);const s=new T.Mesh(new T.BoxGeometry(.03,.05,.2),M('#c98a1e'));s.position.set(-.312,.31,0);ruecken.add(s)}
 const brett=new T.Group();g.add(brett);{
  const bild=(unten)=>{const c=document.createElement('canvas');c.width=1024;c.height=256;const x=c.getContext('2d');x.fillStyle=unten?'#e0d6bf':'#20272e';x.fillRect(0,0,1024,256);x.save();x.translate(512,128);x.transform(1,0,-.45,1,0,0);const F=unten?['#b5462c','#c98a1e','#1f3a3d']:['#c98a1e','#e9dfca','#b5462c'];F.forEach((f,i)=>{x.fillStyle=f;x.fillRect(-330+i*52,-140,34,280);x.fillRect(250+i*52-70,-140,34,280)});x.restore();x.fillStyle=unten?'#20272e':'#e9dfca';x.font='900 '+(unten?150:84)+'px system-ui,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(unten?'NORD':'NORD',512,134);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t};
  const LZ=1.0,hw=z=>{const a=Math.abs(z);return a<.76?.255-.032*(1-(a/.76)**2):.255*Math.sqrt(Math.max(0,1-((a-.76)/(LZ-.76))**2.4))},hy=z=>{const a=Math.max(0,Math.abs(z)-.72);return .045+a*a*2.1},blatt=(oben)=>{const p=[],uv=[],ix=[],nz=56,nx=6;for(let i=0;i<=nz;i++){const z=-LZ+2*LZ*i/nz,w=hw(z);for(let k=0;k<=nx;k++){const u=-1+2*k/nx;p.push(u*w,hy(z)+(oben?.03:0),z);uv.push(i/nz,.5+.5*u*w/.255);if(i<nz&&k<nx){const a=i*(nx+1)+k,b=a+nx+1;oben?ix.push(a,b,a+1,a+1,b,b+1):ix.push(a,a+1,b,a+1,b+1,b)}}}const e=new T.BufferGeometry();e.setAttribute('position',new T.Float32BufferAttribute(p,3));e.setAttribute('uv',new T.Float32BufferAttribute(uv,2));e.setIndex(ix);e.computeVertexNormals();const m=new T.Mesh(e,M('#ffffff',{map:bild(!oben),roughness:.35}));m.castShadow=m.receiveShadow=true;brett.add(m)};blatt(true);blatt(false);
  {const p=[],ix=[],nz=56;for(const s of [-1,1])for(let i=0;i<=nz;i++){const z=-LZ+2*LZ*i/nz,w=hw(z)*s,b=p.length/3;p.push(w,hy(z),z,w,hy(z)+.03,z);if(i<nz)ix.push(b,b+1,b+2,b+1,b+3,b+2)}const e=new T.BufferGeometry();e.setAttribute('position',new T.Float32BufferAttribute(p,3));e.setIndex(ix);e.computeVertexNormals();brett.add(new T.Mesh(e,new T.MeshStandardMaterial({color:'#aab4c0',metalness:.6,roughness:.35,side:T.DoubleSide})))}
  const schuh=M('#8a5f38'),sohle=M('#e4dccb'),bin=M('#23282f',{roughness:.5,side:T.DoubleSide});
  for(const z of [-.44,.44]){const b=new T.Group();b.position.set(0,.075,z);b.rotation.y=z<0?.26:-.1;brett.add(b);const add=(geo,m,x,y,q,rz)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,q);o.rotation.z=rz||0;o.castShadow=true;b.add(o);return o};
   add(new T.BoxGeometry(.36,.03,.15),bin,.01,.012,0);const fu=add(new T.CapsuleGeometry(.068,.17,6,12),schuh,.035,.105,0,Math.PI/2);fu.scale.set(1,1,1.02);add(new T.BoxGeometry(.29,.03,.12),sohle,.02,.042,0);const sf=add(new T.CapsuleGeometry(.079,.1,6,12),schuh,-.05,.2,0,-.12);
   const hb=add(new T.CylinderGeometry(.112,.095,.24,12,1,true,Math.PI*1.18,Math.PI*.64),bin,-.05,.17,0,.1);const s1=add(new T.TorusGeometry(.09,.014,6,18),bin,-.012,.175,0,0);s1.rotation.set(Math.PI/2,.55,0);s1.scale.set(1.05,1,1.5);const s2=add(new T.TorusGeometry(.076,.013,6,18),bin,.095,.1,0);s2.rotation.y=Math.PI/2;s2.scale.set(1,1.03,1.4)}}
 const E=new T.Euler(),q=new T.Quaternion(),X1=V(1,0,0),Z1=V(0,0,1);
 function gelenk(a,b,bend,len){const d=b.clone().sub(a);let l=d.length();if(l>len*.995){d.multiplyScalar(len*.995/l);l=len*.995;b.copy(a).add(d)}const u=d.clone().divideScalar(l||1),h=bend.clone().addScaledVector(u,-bend.dot(u)).normalize();return a.clone().addScaledVector(d,.5).addScaledVector(h,Math.sqrt(Math.max(0,len*len-l*l))/2)}
 function pose(o){const {f,roll,prs,vxn,spinR,crouch,S,st,k,G,cl,spr}=o,t=S.t,foot=st.foot,gk=G?k:0,toe=G!=='Stalefish'&&G!=='Melon'&&G!=='Method',first=S.air&&S.airT<.35?1:0;
  // Grundhaltung: Knie weich, Oberkörper leicht über den Zehen, Blick talwärts. Alles federt.
  const kan=(!S.air&&!S.grind&&!f)?cl(o.edge||0,-1,1):0,ka=Math.abs(kan); // Kante: tief in den Bogen, hoch beim Wechsel
  const c=f?.25:cl(spr('mc',.1+.2*ka*ka+crouch*1.35+Math.abs(vxn)*.12+(S.grind?.05:0)+(gk?.17*gk:0)-(first?.12:0),150,15),.02,.5);
  const lean=f?-.3:spr('ml',-.16-c*1.0-roll*.3-(gk?(toe?.4:-.25)*gk:0)+(G==='Method'?.45*gk:0),105,14),fk=Math.cos(st.th)<-.2?-1:1;
  const tw=f?0:spr('mt',.42*fk-vxn*.3*foot+spinR*1.6*foot+(gk?(G==='Stalefish'||G==='Tailgrab'?-.55:G==='Indy'?-.3:.35)*gk:0),80,11),sd=f?0:spr('ms',-prs*.3+(S.grind?Math.sin(t*6)*.07:0)+vxn*.05+(1-S.brk)*.08,90,12);
  const H=V(-c*.42+(f?0:roll*.12),1.0-c,-prs*.3);q.setFromEuler(E.set(sd,tw,lean,'YXZ'));const an=(x,y,z)=>V(x,y,z).applyQuaternion(q).add(H),quer=Z1.clone().applyQuaternion(q);
  const hals=an(.015,.6,0);rumpf(an(0,-.1,0),an(-.035-c*.05,.26,0),hals,quer);becken.position.copy(H);becken.quaternion.setFromEuler(E.set(0,tw*.35,lean*.4));ruecken.position.copy(H);ruecken.quaternion.copy(q);
  for(const [leg,z] of [[bF,-1],[bB,1]]){const a=H.clone().add(V(0,-.03,.1*z)),b=V(-.04,.29,.44*z),m=gelenk(a,b,V(1,.12,.42*z),.9);leg(a,m,b,V(0,.12*z,1).normalize())}
  // Arme locker und breit, sie führen Drehungen an und fangen Landungen ab; beim Grab geht die Hand ans Brett
  const u=o.aUp+(first?.22:0)+(st.sq>0?.12*st.sq:0),sw=Math.sin(t*2.3)*.025,A=o.aOut,zF=an(.24+A*.2,.17+sw+u*.8+o.aTl,-.46-A*.55),zB=an(.02+A*.15,.15-sw+u*.7-o.aTl,.47+A*.55);
  if(f&&f.kind!=='splat'){zF.add(V(.2*Math.sin(t*15),.3+.2*Math.sin(t*12),-.1));zB.add(V(.2*Math.cos(t*14),.3+.2*Math.cos(t*11),.1))}
  // tief im Bogen streift die innere Hand den Schnee, die äussere führt
  if(ka>.62&&!gk){const w=(ka-.62)/.38*.9,cy=Math.cos(o.yaw||0)<0?-1:1,sn=kan*cy*foot>0?1:-1;zF.lerp(V(.5*sn,.2,-.62),w*(sn>0?.35:.9));zB.lerp(V(.46*sn,.16,.5),w*(sn>0?.9:.35))}
  if(gk){const w={Indy:[zB,.27,.08],Stalefish:[zB,-.27,.1],Mute:[zF,.27,-.08],Melon:[zF,-.27,-.08],Method:[zF,-.28,.02],Nosegrab:[zF,.03,-.93],Tailgrab:[zB,.03,.93]}[G]||[zB,.27,.08];w[0].lerp(V(w[1],Math.abs(w[2])>.5?.2:.11,w[2]),gk);
   if(w[0]===zB)zF.lerp(an(.05,.62,-.62),gk*.8);else zB.lerp(an(-.1,.66,.6),gk*.8)} // freier Arm geht hoch und hält das Gleichgewicht
  for(const [arm,h,z,b] of [[aF,hF,-1,zF],[aB,hB,1,zB]]){const a=an(.0,.47,.185*z),m=gelenk(a,b,V(-.55,-.55,.6*z),.66+.1*gk);arm(a,m,b,V(.3,1,0).normalize());h.position.copy(b);h.quaternion.setFromUnitVectors(V(0,-1,0),b.clone().sub(m).normalize())}
  kopf.position.copy(an(.045,.775,0));const want=f?.3:(fk<0?-1:1)*1.36-vxn*.3*foot+spinR*1.2*foot;E.set(0,spr('mh',want,100,14),spr('mn',-.05-c*.12-(st.sq>0?.25*st.sq:0),100,12),'YXZ');kopf.quaternion.setFromEuler(E)}
 return{g:g,pose:pose,brett:brett}}

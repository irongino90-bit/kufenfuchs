// Kantenfuchs 5: echte 3D-Darstellung mit three.js. Die Spiel-Logik bleibt in index.html, hier wird nur gezeichnet.
import * as T from './three.module.min.js';
import {GLTFLoader} from './jsm/loaders/GLTFLoader.js';
import {mergeGeometries} from './jsm/utils/BufferGeometryUtils.js';
const X=6,Y=2.7,Z=1.5; // Umrechnung Spiel-Einheiten -> Meter: quer, hoch, in Fahrtrichtung
const SLOPE=.2;        // Gefälle des Hangs im Bild (Bogenmass)
const NT=270; // Tannen am Rand
let rn,scene,cam,world,sun,foxP,foxG,foxT,P={},objs=null,gtex,poles=[],puffs=[],last={};
const M=(c,o)=>new T.MeshStandardMaterial(Object.assign({color:c,roughness:.95,metalness:0},o||{}));
// Plüsch: samtiger Glanz an den Kanten
const FURM=(c)=>new T.MeshPhysicalMaterial({color:c,roughness:1,sheen:1,sheenRoughness:.45,sheenColor:new T.Color(c).lerp(new T.Color('#ffffff'),.55)});
const mat={snow:M('#f4f8fd'),fur:FURM('#e8742c'),fur2:FURM('#d9661f'),cream:FURM('#fff3e6'),dark:FURM('#3a2418'),teal:FURM('#1f8f8f'),board:M('#1b2231',{roughness:.5}),red:M('#e8452c',{roughness:.6}),
 gog:M('#23344a',{roughness:.4}),lens:M('#2f7fc4',{roughness:.15,metalness:.3}),bind:M('#2a3142',{roughness:.7}),wood:M('#6b3f1c'),leaf:M('#17493f'),leaf2:M('#1f6a58'),
 kick:M('#eef4fc'),gold:M('#f7bd24',{roughness:.35,metalness:.2,emissive:'#7a5200',emissiveIntensity:.5}),pole:M('#e8452c'),side:M('#dfeafa')};
function mesh(geo,m,x,y,z,sh){const o=new T.Mesh(geo,m);o.position.set(x||0,y||0,z||0);o.castShadow=sh!==false;o.receiveShadow=true;return o}
function sph(r,m,x,y,z,sx,sy,sz){const o=mesh(new T.SphereGeometry(r,20,14),m,x,y,z);o.scale.set(sx||1,sy||1,sz||1);return o}
function limb(m,r){const g=new T.Group(),c=mesh(new T.CapsuleGeometry(r,1,6,10),m,0,-.5,0);g.add(c);g.userData.c=c;return g} // Drehpunkt oben, zeigt nach unten, Länge über scale.y
function setLimb(l,ax,ay,az,bx,by,bz){const d=new T.Vector3(bx-ax,by-ay,bz-az),len=d.length();l.position.set(ax,ay,az);l.scale.set(1,len,1);l.quaternion.setFromUnitVectors(new T.Vector3(0,-1,0),d.normalize())}

// Arm oder Bein mit Gelenk: von a nach b, das Gelenk knickt in Richtung bend aus, wenn die Strecke kürzer ist als das Glied lang
function setLimb2(u,l,a,b,bend,len){const dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],d=Math.min(len*.999,Math.hypot(dx,dy,dz)),k=Math.sqrt(Math.max(0,len*len/4-d*d/4)),bl=Math.hypot(bend[0],bend[1],bend[2])||1;
 const m=[a[0]+dx/2+bend[0]/bl*k,a[1]+dy/2+bend[1]/bl*k,a[2]+dz/2+bend[2]/bl*k];setLimb(u,a[0],a[1],a[2],m[0],m[1],m[2]);setLimb(l,m[0],m[1],m[2],b[0],b[1],b[2]);return m}
// ---- Skelett (aus Blender): Haltung und Gelenke werden für jedes Bild neu berechnet ----
const RB={huefte:[[0,.7,0],[0,.92,0]],brust:[[0,.95,0],[0,1.3,0]]},V3=(a)=>new T.Vector3(a[0],a[1],a[2]);
for(const q of [['F',-1],['B',1]]){const z=q[1],n=q[0];RB['bein'+n+'1']=[[0,.76,.15*z],[.17,.53,.3*z]];RB['bein'+n+'2']=[[.17,.53,.3*z],[.02,.27,.44*z]];RB['arm'+n+'1']=[[.01,1.2,.23*z],[-.06,1,.5*z]];RB['arm'+n+'2']=[[-.06,1,.5*z],[.08,.84,.7*z]]}
const TB=[-.1,.25,.55,.85,1.05,1.2];{let x=-.22,y=.78;TB.forEach((a,i)=>{const n=[x-Math.cos(a)*.16,y+Math.sin(a)*.16,0];RB['schwanz'+(i+1)]=[[x,y,0],n];x=n[0];y=n[1]})}
const RR={};for(const k in RB){const a=V3(RB[k][0]),d=V3(RB[k][1]).sub(a),l=d.length();RR[k]={a:a,d:d.normalize(),l:l}}
const m1=new T.Matrix4(),m2=new T.Matrix4(),q1=new T.Quaternion(),v1=new T.Vector3();
// Knochen von A nach B legen; er darf sich ein wenig strecken
function boneTo(n,A,B){const r=RR[n],b=P.sk[n],d=v1.copy(B).sub(A),l=d.length()||.001,k=Math.max(.8,Math.min(1.3,l/r.l))-1,u=r.d;q1.setFromUnitVectors(u,d.divideScalar(l));
 m2.set(1+k*u.x*u.x,k*u.x*u.y,k*u.x*u.z,0,k*u.x*u.y,1+k*u.y*u.y,k*u.y*u.z,0,k*u.x*u.z,k*u.y*u.z,1+k*u.z*u.z,0,0,0,0,1);
 b.matrix.makeTranslation(A.x,A.y,A.z).multiply(m1.makeRotationFromQuaternion(q1)).multiply(m2).multiply(m1.makeTranslation(-r.a.x,-r.a.y,-r.a.z))}
// Gelenk zwischen a und b, knickt Richtung bend aus; b wird höchstens max entfernt gesetzt
function joint(a,b,bend,len,max){const d=b.clone().sub(a);let l=d.length();if(l>max){d.multiplyScalar(max/l);l=max;b.copy(a).add(d)}const u=d.clone().divideScalar(l||1),h=V3(bend);h.addScaledVector(u,-h.dot(u)).normalize();const c=Math.min(l,len*.998);return a.clone().addScaledVector(d,.5).addScaledVector(h,Math.sqrt(Math.max(0,len*len-c*c))/2)}
const PV=new T.Vector3(0,.78,0),QI=new T.Quaternion();
function poseSkel(o){
 const {f,roll,prs,vxn,spinR,cl,spr,S,st,k,G}=o,foot=st.foot,toeG=G==='Indy'||G==='Mute',gk=G?k:0;
 const first=S.air&&S.airT<.4?1:0,cr=f?.12:cl(spr('c2',o.crouch*1.2+(gk?.2*gk:0)+Math.abs(vxn)*.07+(S.air&&!first?.05:0),190,16),-.05,.44);
 // Hüfte geht beim Kauern nach hinten, der Oberkörper beugt sich darüber und hält gegen die Schräglage des Bretts
 const lean=f?0:spr('l2',-cr*.95-roll*.38-(gk?(toeG?.5:-.12)*gk:0)-(S.grind?.1:0),120,14),tw=f?0:spr('t2',o.uy-vxn*.28*foot+spinR*1.3*foot+(gk?(G==='Stalefish'?-.7:G==='Indy'?-.35:.35)*gk:0),95,12),sd=f?0:spr('s2',o.ux*1.6+(S.grind?Math.sin(S.t*7)*.09:0)+(1-S.brk)*.05,100,12);
 const now=new T.Vector3(-cr*.32+(f?0:roll*.1),.78-cr,-prs*.26),R=new T.Quaternion().setFromEuler(new T.Euler(sd,tw,lean,'YXZ')),Rh=QI.clone().slerp(R,.38);
 P.up.quaternion.copy(R);P.up.position.copy(now).sub(v1.copy(PV).applyQuaternion(R));P.up.updateMatrix();
 const H=new T.Matrix4().makeTranslation(now.x,now.y,now.z).multiply(new T.Matrix4().makeRotationFromQuaternion(Rh)).multiply(new T.Matrix4().makeTranslation(-PV.x,-PV.y,-PV.z));
 P.sk.huefte.matrix.copy(H);P.sk.brust.matrix.copy(P.up.matrix);
 // Beine: die Füsse bleiben in der Bindung, die Knie nehmen alles auf
 for(const q of [['F',-1],['B',1]]){const z=q[1],n=q[0],a=V3(RB['bein'+n+'1'][0]).applyMatrix4(H),b=new T.Vector3(.02,.27,.44*z),m=joint(a,b,[1,.15,.45*z],.65,.64);boneTo('bein'+n+'1',a,m);boneTo('bein'+n+'2',m,b)}
 // Arme: hängen am Oberkörper und schwingen mit; beim Griff geht die Hand ans Brett
 const u=S.t,fl=f&&f.kind!=='splat'?1:0,aU=o.aUp+(first?.2:0);
 const tF=new T.Vector3(.27+o.aOut*.25,.95+o.sw+aU+o.aTl,-.58-o.aOut*.7),tB=new T.Vector3(.06+o.aOut*.2,.92-o.sw+aU-o.aTl,.58+o.aOut*.7);
 if(fl){tF.set(.4*Math.sin(u*17),1.35+.3*Math.sin(u*13),-.6);tB.set(.4*Math.cos(u*15),1.3+.3*Math.cos(u*12),.6)}
 tF.applyMatrix4(P.up.matrix);tB.applyMatrix4(P.up.matrix);
 if(gk){const w=toeG?.3:-.3,t=G==='Indy'?tB:G==='Stalefish'?tB:tF;t.lerp(new T.Vector3(w,.14,G==='Mute'||G==='Melon'?-.1:.1),gk)}
 for(const q of [['F',-1,tF],['B',1,tB]]){const z=q[1],n=q[0],a=V3(RB['arm'+n+'1'][0]).applyMatrix4(P.up.matrix),m=joint(a,q[2],[-.7,-.35,.55*z],.63,.62+.16*gk);boneTo('arm'+n+'1',a,m);boneTo('arm'+n+'2',m,q[2])}
 // Schwanz: jedes Glied folgt dem vorderen mit Verzögerung
 {let p=new T.Vector3(-.22,.78,0).applyMatrix4(H);TB.forEach((b,i)=>{const w=(i+1)/6,lag=spr('q'+i,-vxn*.75*foot-spinR*1.5,64-i*8,8-i*.9),lift=spr('h'+i,cl(-S.vh*.16,-.5,.7)*(S.air?1:0)-cr*.6,70-i*8,8-i*.8);
   const pit=b+lift*w*1.2+Math.sin(u*4.6-i*.75)*.13*w,yw=lag*w*1.1+Math.sin(u*3.4-i*.8)*.2*w,d=new T.Vector3(-Math.cos(pit)*Math.cos(yw),Math.sin(pit),Math.sin(yw)*Math.cos(pit)).multiplyScalar(.16).applyQuaternion(Rh),n=p.clone().add(d);boneTo('schwanz'+(i+1),p,n);p=n})}
 // Kopf schaut in Fahrtrichtung, egal wie der Körper steht
 const want=(Math.cos(st.th)<-.2?-1:1)*Math.PI/2*.92-vxn*.35*foot;P.head.rotation.set(spr('k1',-sd*.7-vxn*.12*foot,90,13),spr('k2',f?.4:want-tw,110,14),spr('k3',-lean*.75+(st.sq>0?-.22*st.sq:0),110,12));
 P.flap.rotation.set(0,Math.sin(u*(8+S.v*.4))*.35-vxn*.5*foot,-.25+Math.sin(u*9)*.15)}
function loadBody(){new GLTFLoader().load('body.glb?v='+encodeURIComponent(window.STAND||''),g=>{try{
  let src=null;g.scene.traverse(o=>{if(o.isSkinnedMesh)src=o});if(!src)throw new Error('kein Skelett');
  const mt=new T.MeshPhysicalMaterial({color:'#ffffff',vertexColors:true,roughness:.95,sheen:.7,sheenRoughness:.5,sheenColor:new T.Color('#ffd9bd')});fill(mt);
  const m=new T.SkinnedMesh(src.geometry,mt),bs=src.skeleton.bones.map(b=>{const n=new T.Bone();n.name=b.name;n.matrixAutoUpdate=false;m.add(n);return n});
  m.bind(new T.Skeleton(bs,bs.map(()=>new T.Matrix4())),new T.Matrix4());m.frustumCulled=false;m.castShadow=m.receiveShadow=true;
  const sk={};for(const b of bs)sk[b.name]=b;for(const k in RB)if(!sk[k])throw new Error('Knochen fehlt: '+k);
  foxT.add(m);P.sk=sk;P.body=m;for(const k of ['armF','armB','armF2','armB2','legF','legB','legF2','legB2','pawF','pawB','elF','elB','knF','knB'])P[k].visible=false;P.tail.visible=false;for(const o of P.up.children.slice())if(o.name==='KF_Torso')P.up.remove(o);
  const sc=mesh(new T.TorusGeometry(.185,.085,12,26),mat.teal,.02,1.35,0);sc.rotation.x=Math.PI/2;sc.scale.set(1,1.05,1.1);P.up.add(sc);const kn=sph(.1,mat.teal,-.17,1.33,.05);P.up.add(kn);api.skel=true;
 }catch(e){console.log('Körper-Modell unvollständig',e)}},undefined,e=>console.log('Körper-Modell nicht geladen',e))}
// Aufhellung, damit der Fuchs im Gegenlicht nicht absäuft
function fill(m){m.onBeforeCompile=q=>{q.fragmentShader=q.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*.17;')};m.needsUpdate=true}
function makeFox(){
 foxG=new T.Group();foxT=new T.Group();foxG.add(foxT);
 // Brett: Spitze zeigt nach -z (talwärts), der Fuchs steht seitlich und schaut nach +x
 const b=new T.Group();
 const deck=mesh(new T.BoxGeometry(.36,.05,1.5),mat.board,0,.05,0);b.add(deck);
 for(const s of [-1,1]){const tip=mesh(new T.CylinderGeometry(.18,.18,.05,20),mat.board,0,.05+(.03),s*.76);tip.rotation.x=s*-.28;b.add(tip)}
 const st=mesh(new T.BoxGeometry(.345,.052,.16),mat.red,0,.05,.06);st.rotation.y=.5;b.add(st);
 const st2=mesh(new T.BoxGeometry(.345,.053,.06),mat.teal,0,.05,.2);st2.rotation.y=.5;b.add(st2);
 for(const s of [-1,1]){b.add(mesh(new T.BoxGeometry(.3,.06,.2),mat.bind,0,.1,s*.34));b.add(mesh(new T.BoxGeometry(.06,.22,.2),mat.bind,-.15,.2,s*.34));
  b.add(mesh(new T.BoxGeometry(.24,.2,.2),mat.dark,.01,.2,s*.34));b.add(mesh(new T.BoxGeometry(.25,.05,.21),mat.red,.01,.24,s*.34))}
 foxT.add(b);P.board=b;P.prim=[];
 const up=new T.Group();foxT.add(up);P.up=up; // Körper ab Hüfte, senkt sich beim Kauern
 for(const m of [sph(.34,mat.fur,0,.98,0,.95,1.15,1.05),sph(.25,mat.cream,.13,.95,0,.8,1,.85)]){up.add(m);P.prim.push(m)}
 // Schwanz
 // buschig und beweglich: eine Kette aus Kugeln, die der Bewegung nachschwingt
 const tail=new T.Group();tail.position.set(-.24,.78,0);P.tailS=[];[[.14,mat.fur],[.18,mat.fur],[.21,mat.fur],[.2,mat.fur],[.16,mat.cream],[.1,mat.cream]].forEach(q=>{const m=sph(q[0],q[1],0,0,0);tail.add(m);P.tailS.push(m)});up.add(tail);P.tail=tail;
 // Kopf
 const head=new T.Group();head.position.set(.04,1.6,0);
 head.add(sph(.33,mat.fur,0,0,0,1,.92,1.08));
 head.add(sph(.19,mat.cream,.2,-.1,0,1.1,.7,1.15));
 const sn=mesh(new T.ConeGeometry(.12,.26,14),mat.cream,.36,-.08,0);sn.rotation.z=-Math.PI/2;head.add(sn);
 head.add(sph(.045,mat.gog,.49,-.07,0));
 for(const s of [-1,1]){const e=mesh(new T.ConeGeometry(.11,.26,12),mat.fur,-.02,.34,s*.2);e.rotation.x=s*.25;head.add(e);const t=mesh(new T.ConeGeometry(.06,.13,12),mat.dark,-.02,.42,s*.215);t.rotation.x=s*.25;head.add(t)}
 const band=mesh(new T.TorusGeometry(.325,.045,10,28),mat.gog,0,.06,0);band.rotation.x=Math.PI/2;band.scale.set(1,1.08,1);head.add(band);
 head.add(mesh(new T.BoxGeometry(.1,.15,.42),mat.gog,.29,.06,0));head.add(mesh(new T.BoxGeometry(.06,.11,.36),mat.lens,.33,.06,0));
 up.add(head);P.head=head;
 // Schal
 const sc=mesh(new T.TorusGeometry(.2,.075,10,24),mat.teal,.02,1.31,0);sc.rotation.x=Math.PI/2;up.add(sc);P.prim.push(sc);
 const fl=new T.Group();fl.position.set(-.16,1.3,.06);fl.add(mesh(new T.BoxGeometry(.42,.1,.04),mat.teal,-.22,0,0));up.add(fl);P.flap=fl;
 // Arme und Beine
 P.armF=limb(mat.fur,.085);P.armB=limb(mat.fur,.085);P.armF2=limb(mat.fur,.08);P.armB2=limb(mat.fur,.08);P.legF=limb(mat.dark,.105);P.legB=limb(mat.dark,.105);P.legF2=limb(mat.dark,.1);P.legB2=limb(mat.dark,.1);
 P.pawF=sph(.11,mat.teal,0,0,0,1,.9,1);P.pawB=sph(.11,mat.teal,0,0,0,1,.9,1); // Fäustlinge in der Farbe des Schals
 P.elF=sph(.085,mat.fur);P.elB=sph(.085,mat.fur);P.knF=sph(.105,mat.dark);P.knB=sph(.105,mat.dark);
 for(const k of ['armF','armB','armF2','armB2','legF','legB','legF2','legB2','pawF','pawB','elF','elB','knF','knB'])foxT.add(P[k]);
 foxG.scale.setScalar(1.25);
 // Fuchs aus Blender laden; gelingt das nicht, bleibt der einfache Fuchs aus Grundformen
 new GLTFLoader().load('fox.glb?v='+encodeURIComponent(window.STAND||''),g=>{try{
  const get=n=>{const o=g.scene.getObjectByName(n);if(!o)throw new Error(n);o.traverse(c=>{if(c.isMesh){c.castShadow=true;c.receiveShadow=true}});o.position.set(0,0,0);o.rotation.set(0,0,0);return o};
  const B=get('KF_Board'),Tr=get('KF_Torso'),Tl=get('KF_Tail'),H=get('KF_Head');
  P.board.clear();P.board.add(B);for(const m of P.prim)P.up.remove(m);P.up.add(Tr);P.head.clear();P.head.add(H);for(const o of [B,H])o.traverse(c=>{if(c.isMesh)for(const m of [].concat(c.material))fill(m)});api.model=true;loadBody();
 }catch(e){console.log('Fuchs-Modell unvollständig',e)}},undefined,e=>console.log('Fuchs-Modell nicht geladen',e));
 return foxG;
}
function star3(){const s=new T.Shape();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?.2:.46;s[i?'lineTo':'moveTo'](Math.cos(a)*r,-Math.sin(a)*r)}s.closePath();
 return new T.ExtrudeGeometry(s,{depth:.12,bevelEnabled:true,bevelSize:.03,bevelThickness:.03,bevelSegments:2})}
// kleine feste Zufallsfolge, damit alles bei jedem Start gleich aussieht
const rnd=n=>{const v=Math.sin(n*127.1+311.7)*43758.5453;return v-Math.floor(v)};
// Tanne: gezackte Etagen, oben Schnee, unten Nadeln, alles in einer Geometrie (schnell zu zeichnen)
function treeGeo(sd){
 const pos=[],col=[],W1=new T.Color('#f3f8ff'),W2=new T.Color('#cfdff4'),G1=new T.Color('#123d36'),G2=new T.Color('#1f6353'),B=new T.Color('#5a3a22');
 const tri=(a,b,c,ca,cb,cc)=>{pos.push(...a,...b,...c);for(const q of [ca,cb,cc])col.push(q.r,q.g,q.b)};
 for(let i=0;i<7;i++){const a=i/7*6.283,b=(i+1)/7*6.283,r=.19;tri([Math.cos(a)*r,0,Math.sin(a)*r],[Math.cos(b)*r*.8,1,Math.sin(b)*r*.8],[Math.cos(b)*r,0,Math.sin(b)*r],B,B,B);tri([Math.cos(a)*r,0,Math.sin(a)*r],[Math.cos(a)*r*.8,1,Math.sin(a)*r*.8],[Math.cos(b)*r*.8,1,Math.sin(b)*r*.8],B,B,B)}
 const n=11,T0=[[1.62,.75,1.75],[1.36,1.65,1.6],[1.1,2.5,1.45],[.82,3.3,1.3],[.52,4.05,1.35]];
 T0.forEach((t,k)=>{const R=t[0],y0=t[1],h=t[2],ox=(rnd(sd*9+k)-.5)*.14,oz=(rnd(sd*7+k+5)-.5)*.14,ap=[ox,y0+h,oz];
  for(let i=0;i<n;i++){const A=(i+rnd(sd+k)*.8)/n*6.283,Bq=(i+1+rnd(sd+k)*.8)/n*6.283,M0=(A+Bq)/2;
   const jr=q=>.86+.22*rnd(sd*31+k*17+(q%n)*3),ra=R*jr(i),rb=R*jr(i+1),ya=y0-.16*rnd(sd+k*5+(i%n)),yb=y0-.16*rnd(sd+k*5+((i+1)%n)),sn=.5+.22*rnd(sd*3+k*11+i);
   const P=(a,r,y)=>[ox*(1-r/R)+Math.cos(a)*r,y,oz*(1-r/R)+Math.sin(a)*r];
   const ma=P(A,ra*sn,y0+h*(1-sn)*.92),mb=P(Bq,rb*sn,y0+h*(1-sn)*.92),a=P(A,ra,ya),b=P(Bq,rb,yb),m=P(M0,(ra+rb)/2*.84,y0+.1),gg=k%2?G2:G1,g2=k%2?G1:G2;
   tri(ap,mb,ma,W1,W1,W2);tri(ma,mb,m,W1,W1,g2);tri(ma,m,a,W2,g2,gg);tri(mb,b,m,W2,gg,g2);
   const c=[ox,y0+.35,oz];tri(c,a,m,G1,G1,G1);tri(c,m,b,G1,G1,G1)}});
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.computeVertexNormals();return g}
const treeG=[],treeM=new T.MeshStandardMaterial({vertexColors:true,roughness:.92,side:T.DoubleSide});
function treeMesh(k){k=Math.abs(k||0)%3;if(!treeG[k])treeG[k]=treeGeo(k+1);return mesh(treeG[k],treeM,0,0,0)}
// Felsen mit Schneehaube
const rockG=[];
function rockMesh(k,sc){k=Math.abs(k)%3;if(!rockG[k]){let g=new T.IcosahedronGeometry(1,2);const p=g.attributes.position,c=[],R1=new T.Color('#6f7890'),R2=new T.Color('#4d566d'),W1=new T.Color('#f6faff');
  for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),f=1+.24*Math.sin(x*3.1+k*2)*Math.cos(z*2.7+k)+.14*Math.sin(y*5+x*4+k);p.setXYZ(i,x*f*1.15,y*f*.85,z*f)}
  g.computeVertexNormals();const n=g.attributes.normal;for(let i=0;i<p.count;i+=3){const ny=(n.getY(i)+n.getY(i+1)+n.getY(i+2))/3,q=ny>.52?W1:(rnd(i+k)>.5?R1:R2);for(let e=0;e<3;e++)c.push(q.r,q.g,q.b)}
  g.setAttribute('color',new T.Float32BufferAttribute(c,3));rockG[k]=g}
 const m=mesh(rockG[k],treeM,0,.35*sc,0);m.scale.setScalar(sc);const g=new T.Group();g.add(m);return g}
function chevTex(col,xl){const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.strokeStyle=col;g.lineWidth=24;g.lineCap='round';g.lineJoin='round';
 if(xl){g.fillStyle=col;g.font='900 104px system-ui,sans-serif';g.textAlign='center';g.fillText('XL',128,246)}
 for(const y of xl?[142,82]:[200,120]){g.beginPath();g.moveTo(70,y);g.lineTo(128,y-56);g.lineTo(186,y);g.stroke()}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t}
const kickMats={};
function kickMesh(o,K){
 const col=o.kind==='xl'?'#c22f3d':o.kind==='speed'?'#2f7fc4':o.kind==='boost'?'#2f9e58':'#e8642c',w=o.hw*X,L=K.dep*Z,h=K.top*Y,fl=P.natural?1.9:1.1,g=new T.Group(),n=10,v=[];
 // oben genau die Fläche, auf der der Fuchs fährt; die Flanken laufen schräg in den Schnee aus, hinten fällt er steil ab
 const pt=(t,sd,out)=>{const y=h*t,wob=P.natural?.18*Math.sin(t*9+sd*2+o.x):0;return out?[sd*(w*(1-.06*t)+fl*(.25+t)+wob),-.25,-L*t]:[sd*w*(1-.06*t),y,-L*t]};
 const q=(a,b,c,d)=>v.push(...a,...b,...c,...a,...c,...d);
 for(let i=0;i<n;i++){const a=i/n,b=(i+1)/n;q(pt(a,-1),pt(a,1),pt(b,1),pt(b,-1));q(pt(a,1),pt(a,1,1),pt(b,1,1),pt(b,1));q(pt(a,-1,1),pt(a,-1),pt(b,-1),pt(b,-1,1))}
 const bk=fl*.7,E=[-w*.94-fl,-.25,-L-bk],F=[w*.94+fl,-.25,-L-bk];q(pt(1,-1),pt(1,1),F,E);v.push(...pt(1,1),...pt(1,1,1),...F,...pt(1,-1,1),...pt(1,-1),...E);
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(v,3));geo.computeVertexNormals();
 g.add(mesh(geo,P.natural?mat.snow:mat.kick,0,0,0));
 if(P.natural){for(const sgn of [-1,1]){const tw=mesh(new T.CylinderGeometry(.03,.04,1.1,6),mat.wood,sgn*w*.94,h+.45,-L);tw.rotation.z=sgn*.2;g.add(tw)}return g}
 // aufgemalte Pfeile und Farblinie an der Kante, wie im Park
 if(!kickMats[o.kind]){const t=chevTex(col,o.kind==='xl');kickMats[o.kind]=[new T.MeshStandardMaterial({map:t,roughness:.9,transparent:true,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),M(col,{roughness:.6})]}
 const km=kickMats[o.kind],dw=Math.min(w*1.5,5.5),a=Math.atan2(h,L),dc=mesh(new T.PlaneGeometry(dw,Math.hypot(L,h)*.8),km[0],0,h*.5+.03,-L*.5,false);dc.rotation.x=-Math.PI/2+a;g.add(dc);
 const lip=mesh(new T.BoxGeometry(w*1.88,.04,.34),km[1],0,h+.02,-L+.17,false);lip.rotation.x=a;g.add(lip);
 for(const sgn of [-1,1]){g.add(mesh(new T.CylinderGeometry(.04,.04,1.7,6),mat.gog,sgn*(w*.94+.25),h+.5,-L));g.add(mesh(new T.BoxGeometry(.62,.42,.03),km[1],sgn*(w*.94+.25)+.33,h+1.12,-L))}
 return g}
function logMesh(o){const g=new T.Group(),r=o.high?.42:.3,len=o.hw*2*X;
 for(let i=0;i<(o.high?2:1);i++){const c=mesh(new T.CylinderGeometry(r,r,len,14),mat.wood,0,r+i*r*1.8,0);c.rotation.z=Math.PI/2;g.add(c)}
 const s=mesh(new T.CylinderGeometry(r*.9,r*.9,len*.98,14,1,false,-.9,1.8),mat.snow,0,r+(o.high?r*1.8:0)+.06,0,false);s.rotation.z=Math.PI/2;s.rotation.x=Math.PI/2;g.add(s);return g}
// Rail aus kurzen Stücken, damit es den Kuppen und Kurven des Hangs folgt und nie im Schnee steckt
function railMesh(o){const nat=P.natural,g=new T.Group(),L=o.len*Z,h=o.rh*Y,pk=P.park,box=o.box!==undefined?o.box:pk&&Math.round(o.len*10)%2===0,pc=['#f7bd24','#e8452c','#2f7fc4','#1f8f8f'][o.col!==undefined?o.col:Math.round(o.len*10)%4],m=nat?mat.wood:pk?M(pc,{roughness:.4,metalness:.3}):M('#8794ab',{roughness:.3,metalness:.7}),n=Math.max(3,Math.round(L/2.2)),sl=L/n,rad=nat?.26:.19;g.userData.rail=[];
 for(let i=0;i<n;i++){const sg=new T.Group();if(box){sg.add(mesh(new T.BoxGeometry(.9,h,sl*1.04),m,0,h/2,0));sg.add(mesh(new T.BoxGeometry(.94,.07,sl*1.04),mat.gog,0,h+.02,0))}else{const bar=mesh(new T.CylinderGeometry(rad,rad,sl*1.06,12),m,0,h-(nat?.1:0),0);bar.rotation.x=Math.PI/2;sg.add(bar)}
  if(nat){const sn=mesh(new T.BoxGeometry(rad*1.3,.06,sl*1.04),mat.snow,0,h+rad-.12,0,false);sg.add(sn);if(i%3===0)sg.add(mesh(new T.CylinderGeometry(.2,.26,h,8),mat.wood,0,h/2-.1,0))}
  else if(i%2===0&&!box)sg.add(mesh(new T.CylinderGeometry(.06,.06,h,8),mat.gog,0,h/2,0));
  if(i===0){ // flache Auffahrt vom Schnee aufs Rail
   const E=1.5*Z,hh=box?h:h-(nat?.1:0),ln=Math.hypot(E,hh),en=box?mesh(new T.BoxGeometry(.9,.1,ln),m,0,hh/2,sl/2+E/2):mesh(new T.CylinderGeometry(rad,rad,ln,12),m,0,hh/2,sl/2+E/2);
   en.quaternion.setFromUnitVectors(box?new T.Vector3(0,0,-1):new T.Vector3(0,1,0),new T.Vector3(0,hh,-E).normalize());sg.add(en)}
  sg.userData.dz=(i+.5)*sl;g.add(sg);g.userData.rail.push(sg)}
 const rp=mesh(new T.BoxGeometry(.5,.06,1.3),mat.red,0,h*.45,.55);rp.rotation.x=.55;g.add(rp);return g}
function finishMesh(){const g=new T.Group(),w=P.hw*1.02;for(const s of [-1,1])g.add(mesh(new T.CylinderGeometry(.12,.12,5,8),mat.gog,s*w,2.5,0));
 const c=document.createElement('canvas');c.width=512;c.height=64;const x=c.getContext('2d');x.fillStyle='#e8452c';x.fillRect(0,0,512,64);x.fillStyle='#fff';x.font='700 48px system-ui,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('ZIEL',256,34);
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;g.add(mesh(new T.BoxGeometry(w*2,1.1,.08),new T.MeshStandardMaterial({map:t,roughness:.8}),0,4.5,0));return g}

// ---- Gelände: die Piste windet sich den Berg hinunter, mit Kuppen und Senken. d = gefahrene Strecke in Metern ----
let seed=0;
const cx=d=>30*Math.sin(d/105+seed)+15*Math.sin(d/47+seed*2.3)+6*Math.sin(d/23+seed*.7);
const cy=d=>7*Math.sin(d/68+seed*1.7)+2.2*Math.sin(d/29+seed); // sanfte Grundform; Wellen, Wechten und Landehänge kommen aus dem Spiel dazu
let BM=[];
function bumpY(d){let y=0;for(const b of BM){const u=(d-b.c)/b.w;if(b.drop)y+=u>12?0:u<-12?b.a:b.a/(1+Math.exp(u));else if(u>-4&&u<4)y+=b.a*Math.exp(-u*u)}return y}
const dv=(f,d)=>(f(d+.5)-f(d-.5));
let D0=0,by0=0,cx0=0,cxd=0,cy0=0,cyd=0;
// Lage eines Punktes zm Meter vor dem Fuchs, gemessen vom Fuchs aus (direkt vor ihm ist die Piste gerade)
const offX=zm=>cx(D0+zm)-cx0-zm*cxd,offY=zm=>cy(D0+zm)-cy0-zm*cyd+bumpY(D0+zm)-by0,head=zm=>-Math.atan(dv(cx,D0+zm)-cxd);
// Gitter des Geländes: beim Fuchs fein (Wechten und Wellen brauchen das), gegen den Horizont grob
const NS=132,ZM=[];for(let k=0,z=-24;k<=NS;k++){ZM.push(z);z+=k<62?1.15:1.15+(k-62)*.115}
const INN=[0,.25,.5,.75,.92,1,1.1,1.28],OUT=[5,12,22,36,56,84,122,175],COL=[];for(let i=OUT.length-1;i>=0;i--)COL.push([-1.28,-OUT[i]]);for(let i=INN.length-1;i>0;i--)COL.push([-INN[i],0]);for(const v of INN)COL.push([v,0]);for(const v of OUT)COL.push([1.28,v]);
const colX=c=>c[0]*P.hw+c[1];
// Höhe neben der Fahrfläche: x = Abstand von der Mitte in Metern, d = Strecke. Innen flach, aussen Hänge mit Mulden und Rücken
function hillAt(x,d){const a=Math.abs(x),h=P.hw,sg=x>0?1:-1;if(a<=h)return .5*Math.max(0,(a-h*.6)/(h*.4))**2;
 const o=a-h,b=o<h*.28?.5+o/(h*.28)*1.5:0,e=a-h*1.28;const base=o<h*.28?b:e<60?2+e/60*17.5:19.5+(e-60)/110*30;
 const k=Math.min(1,o/14);return base*(1+.35*Math.sin(d/37+sg*2.4))+k*(1.5*Math.sin(x*.11+d*.052)+.8*Math.sin(x*.23-d*.12)+(P.open?1.4*Math.sin(d*.034+x*.05):0))}
let rib,ribPos,ribUv;
// Schnee: Rillen auf der Piste, weiche Wellen im Pulver, Glitzern in der Nähe. uv = Lage in Metern (quer, längs)
const SU={uHw:{value:16},uOpen:{value:0},uGl:{value:new T.Color('#ffffff')}};
function snowMat(){const m=new T.MeshStandardMaterial({color:'#ffffff',roughness:.88,vertexColors:true});
 m.onBeforeCompile=q=>{Object.assign(q.uniforms,SU);
  q.vertexShader=q.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 vSn;').replace('#include <begin_vertex>','#include <begin_vertex>\nvSn=uv;');
  q.fragmentShader=q.fragmentShader.replace('#include <common>',`#include <common>
varying vec2 vSn;uniform float uHw,uOpen;uniform vec3 uGl;
float h21(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float pw(vec2 p){return vn(p*vec2(.55,.32))*.62+vn(p*vec2(1.7,.9)+7.)*.26;}`)
   .replace('#include <color_fragment>',`#include <color_fragment>
float sD=length(vViewPosition),sG=(1.-uOpen)*smoothstep(uHw*1.02,uHw*.97,abs(vSn.x));
diffuseColor.rgb*=mix(vec3(1.),mix(vec3(.93,.955,.99),vec3(1.),smoothstep(-.12,.12,sin(vSn.y*.5236))),sG*.85);
diffuseColor.rgb*=mix(vec3(1.),vec3(.955,.97,1.)+.05*vn(vSn*.09),1.-sG);`)
   .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
{vec3 ax=normalize((viewMatrix*vec4(1.,0.,0.,0.)).xyz),az=normalize((viewMatrix*vec4(0.,-.2,-1.,0.)).xyz);
float fa=1.-smoothstep(.6,2.2,fwidth(vSn.x)*15.);
float gx=cos(vSn.x*15.)*.2*fa*sG,gz=0.;
float fp=(1.-sG*.9)*(1.-smoothstep(16.,75.,sD)*.8)*.72;float e=.22,p0=pw(vSn);
gx-=(pw(vSn+vec2(e,0.))-p0)/e*.62*fp;gz-=(pw(vSn+vec2(0.,e))-p0)/e*.62*fp;
normal=normalize(normal+ax*gx+az*gz);}`)
   .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
{vec2 c=floor(vSn*17.);float h=h21(c),t=fract(h*61.+dot(normalize(vViewPosition),vec3(5.,9.,4.))*1.7);
totalEmissiveRadiance+=uGl*step(.962,h)*smoothstep(.9,1.,t)*(1.-smoothstep(9.,34.,sD))*.9;}`)};
 return m}
function makeRibbon(pw){
 const nx=COL.length,geo=new T.BufferGeometry();ribPos=new Float32Array((NS+1)*nx*3);ribUv=new Float32Array((NS+1)*nx*2);const idx=[];
 for(let k=0;k<NS;k++)for(let i=0;i<nx-1;i++){const a=k*nx+i,b=a+1,c=a+nx,d=c+1;idx.push(a,b,c,b,d,c)}
 geo.setAttribute('position',new T.BufferAttribute(ribPos,3));geo.setAttribute('uv',new T.BufferAttribute(ribUv,2));geo.setIndex(idx);
 P.col=new Float32Array((NS+1)*nx*3).fill(1);geo.setAttribute('color',new T.BufferAttribute(P.col,3));
 rib=new T.Mesh(geo,snowMat());rib.receiveShadow=true;rib.frustumCulled=false;P.hw=pw*X;setMode(false,pw);return rib}
// Stimmung: Himmel, Licht und Dunst je Level
const THEME={
 day:{sky:['#1c4c9c','#4f8fdc','#c4def8','#eef6ff'],fog:'#d3e4f8',hs:'#a9ccff',hg:'#e9f0fb',hi:1.25,sun:'#ffe9c8',si:3.5,sp:[34,21,-15]},
 park:{sky:['#0f4bab','#3f93e6','#b4dcff','#e4f4ff'],fog:'#cfe5fb',hs:'#a4cdff',hg:'#eaf2fd',hi:1.3,sun:'#fff2dc',si:3.6,sp:[-32,22,-10]},
 dusk:{sky:['#1a1b4d','#64408c','#ff8a55','#ffc08a'],fog:'#d99b9c',hs:'#8f86e6',hg:'#a79ad6',hi:1.3,sun:'#ff9a55',si:3.6,sp:[34,14,-18]},
 back:{sky:['#0a2f7c','#2f74d0','#bcdcff','#eaf5ff'],fog:'#cbe0f8',hs:'#9cc6ff',hg:'#e6effb',hi:1.2,sun:'#ffedcf',si:3.7,sp:[36,18,-20]}};
function setTheme(name){P.theme=name;const t=THEME[name]||THEME.day,g=P.sky[0],gr=g.createLinearGradient(0,0,0,256);[0,.45,.62,1].forEach((p,i)=>gr.addColorStop(p,t.sky[i]));g.fillStyle=gr;g.fillRect(0,0,8,256);P.sky[1].needsUpdate=true;
 scene.fog.color.set(t.fog);P.hemi.color.set(t.hs);P.hemi.groundColor.set(t.hg);P.hemi.intensity=t.hi;sun.color.set(t.sun);sun.intensity=t.si;P.sp=t.sp}
// Fress-Flash: Licht, Himmel und Spur wandern langsam durch die Farben (a = Stärke 0 bis 1), kein Blitzen
const TC=[0,1,2,3].map(()=>new T.Color());
function trip(a,t){
 if(a<.01){if(P.tripOn){P.tripOn=false;setTheme(P.theme);P.trail.material.color.set('#b9cdea')}return}
 setTheme(P.theme);P.tripOn=true;const h=t*.11;TC.forEach((c,i)=>c.setHSL((h+i*.24)%1,.9,.66));
 P.hemi.color.lerp(TC[0],.6*a);P.hemi.groundColor.lerp(TC[1],.7*a);sun.color.lerp(TC[2],.55*a);scene.fog.color.lerp(TC[1],.5*a);
 const g=P.sky[0],gr=g.createLinearGradient(0,0,0,256);[0,.4,.62,1].forEach((p,i)=>gr.addColorStop(p,'#'+TC[i].getHexString()));g.globalAlpha=.7*a;g.fillStyle=gr;g.fillRect(0,0,8,256);g.globalAlpha=1;P.sky[1].needsUpdate=true;
 P.trail.material.color.set('#b9cdea').lerp(TC[3],a)}
// Piste (Streifen, Zäune) oder offener Berg (ganze Breite befahrbar, Wald als Rand)
function setMode(open,pw){P.open=open;P.hw=pw*X;SU.uHw.value=P.hw;SU.uOpen.value=open?1:0}
function updRibbon(){
 const nx=COL.length;
 for(let k=0;k<=NS;k++){const zm=ZM[k],d=D0+zm,ox=offX(zm),oy=offY(zm);
  for(let i=0;i<nx;i++){const x=colX(COL[i]),o=(k*nx+i)*3,u=(k*nx+i)*2;
   ribPos[o]=ox+x;ribPos[o+1]=oy+hillAt(x,d);ribPos[o+2]=-zm;ribUv[u]=x;ribUv[u+1]=d%6000}}
 rib.geometry.attributes.position.needsUpdate=true;rib.geometry.attributes.uv.needsUpdate=true;rib.geometry.computeVertexNormals();
}
// Berge am Horizont: zwei Ketten mit Graten, Fels und Schnee
function ridge(z,H,sd,rock,snow,k){
 const nx=150,ny=16,pos=[],col=[],hgt=x=>{let y=0,a=1,f=.0042;for(let o=0;o<4;o++){y+=a*(1-Math.abs(Math.sin(x*f+sd*(o+1.3))));a*=.5;f*=2.17}return y/1.875},cR=new T.Color(rock),cR2=cR.clone().multiplyScalar(.78),cS=new T.Color(snow),cS2=cS.clone().lerp(new T.Color('#8fb0e0'),.35);
 const V=(i,j)=>{const x=-1300+i/nx*2600,t=j/ny,y=hgt(x)*H*Math.pow(t,1.25)*(1+.16*Math.sin(x*.05+j*1.9+sd)*t);return[x+14*Math.sin(j*2.3+i*.9)*t,y-150,z-t*190+26*Math.sin(x*.021+j*.8)*(1-t)]};
 for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=V(i,j),b=V(i+1,j),c=V(i,j+1),d=V(i+1,j+1);for(const t of [[a,b,d],[a,d,c]]){pos.push(...t[0],...t[1],...t[2]);
  const y=(t[0][1]+t[1][1]+t[2][1])/3+150,s=y/H+.2*Math.sin(i*1.7+j*2.9+sd)+.1*Math.sin(i*.6)>k,q=s?(t===0||(i+j)%3?cS:cS2):((i*7+j*3)%4?cR:cR2);for(let e=0;e<3;e++)col.push(q.r,q.g,q.b)}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.computeVertexNormals();
 const m=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,flatShading:true,roughness:1,fog:false}));m.frustumCulled=false;return m}
// Schneestaub und Flocken: weiche Punkte
function pts(n,op){const g=new T.BufferGeometry(),a={p:new Float32Array(n*3),s:new Float32Array(n),o:new Float32Array(n)};
 g.setAttribute('position',new T.BufferAttribute(a.p,3));g.setAttribute('sz',new T.BufferAttribute(a.s,1));g.setAttribute('al',new T.BufferAttribute(a.o,1));
 const m=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{c:{value:new T.Color('#ffffff')},px:{value:600}},vertexShader:'attribute float sz,al;varying float vA;uniform float px;void main(){vA=al;vec4 q=modelViewMatrix*vec4(position,1.);gl_PointSize=min(160.,sz*px/max(.5,-q.z));gl_Position=projectionMatrix*q;}',fragmentShader:'varying float vA;uniform vec3 c;void main(){float r=length(gl_PointCoord-.5)*2.;float a=vA*(1.-smoothstep(.25,1.,r));if(a<.01)discard;gl_FragColor=vec4(c,a);\n#include <colorspace_fragment>\n}'});
 const o=new T.Points(g,m);o.frustumCulled=false;o.userData=a;return o}
const SP=[];let spI=0;
function spray(x,d,h,vx,vd,vh,s,l){const q=SP[spI=(spI+1)%SP.length];q.x=x;q.d=d;q.h=h;q.vx=vx;q.vd=vd;q.vh=vh;q.s=s;q.l=q.L=l}
function updSpray(dt){const a=P.sprayP.userData;SP.forEach((q,i)=>{if(q.l>0){q.l-=dt;q.x+=q.vx*dt;q.d+=q.vd*dt;q.h+=q.vh*dt;q.vh-=6.5*dt;q.vx*=1-1.6*dt;q.vd*=1-1.6*dt;if(q.h<.05){q.h=.05;q.vh=0}
   const zm=q.d-D0,t=1-q.l/q.L;a.p[i*3]=q.x+offX(zm);a.p[i*3+1]=offY(zm)+q.h;a.p[i*3+2]=-zm;a.s[i]=q.s*(.6+1.9*t);a.o[i]=.62*(1-t)*Math.min(1,t*9)}else a.o[i]=0});
 for(const k of ['position','sz','al'])P.sprayP.geometry.attributes[k].needsUpdate=true}
function init(root,pw){
 const cv=document.createElement('canvas');cv.id='c3';cv.style.cssText='position:absolute;left:0;top:0;width:100%;height:100%';root.insertBefore(cv,root.firstChild);
 rn=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});rn.shadowMap.enabled=true;rn.shadowMap.type=T.PCFSoftShadowMap;rn.toneMapping=T.ACESFilmicToneMapping;rn.toneMappingExposure=1.0;
 scene=new T.Scene();
 // Himmel als Verlauf
 const sc=document.createElement('canvas');sc.width=8;sc.height=256;const sg=sc.getContext('2d'),gr=sg.createLinearGradient(0,0,0,256);gr.addColorStop(0,'#1d3d78');gr.addColorStop(.45,'#5d8fd0');gr.addColorStop(.62,'#ffd8b5');gr.addColorStop(1,'#ffe9d2');sg.fillStyle=gr;sg.fillRect(0,0,8,256);
 const st=new T.CanvasTexture(sc);st.colorSpace=T.SRGBColorSpace;scene.background=st;P.sky=[sg,st];
 scene.fog=new T.Fog('#dfe9f7',90,330);
 P.hemi=new T.HemisphereLight('#e6f0ff','#c9dcf5',1.5);scene.add(P.hemi);
 sun=new T.DirectionalLight('#fff3e0',1.9);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);const sc2=sun.shadow.camera;sc2.left=-28;sc2.right=28;sc2.top=45;sc2.bottom=-25;sc2.near=1;sc2.far=160;sun.shadow.bias=-.0008;sun.shadow.normalBias=.04;
 world=new T.Group();world.rotation.x=-SLOPE;scene.add(world);world.add(sun);world.add(sun.target);
 P.rg=[ridge(-760,330,2.1,'#7f93bb','#dfe8f7',.34),ridge(-560,235,5.3,'#4f6188','#fbf3ee',.36)];for(const m of P.rg)scene.add(m);
 world.add(makeRibbon(pw));
 for(let k=0;k<3;k++){treeG[k]=treeGeo(k+1);const m=new T.InstancedMesh(treeG[k],treeM,NT/3);m.castShadow=m.receiveShadow=true;m.frustumCulled=false;world.add(m);P['ti'+k]=m}
 P.sprayP=pts(220);for(let i=0;i<220;i++)SP.push({l:0,L:1});world.add(P.sprayP);
 P.fall=pts(260);for(let i=0;i<260;i++){P.fall.userData.p[i*3]=(rnd(i)-.5)*60;P.fall.userData.p[i*3+1]=rnd(i+400)*22-2;P.fall.userData.p[i*3+2]=8-rnd(i+800)*52;P.fall.userData.s[i]=.07+.09*rnd(i+99);P.fall.userData.o[i]=.75}world.add(P.fall);
 for(let i=0;i<40;i++){const p=mesh(new T.CylinderGeometry(.06,.06,1.3,6),mat.pole,(i%2?1:-1)*pw*X*1.03,.65,0);const fl=mesh(new T.BoxGeometry(.03,.5,.8),M(['#e8452c','#f7bd24','#1f8f8f','#2f7fc4'][i%4],{roughness:.7}),0,.95,0,false);fl.visible=false;p.add(fl);p.userData.flag=fl;world.add(p);poles.push(p)}
 {const g=new T.Group(),c=document.createElement('canvas');c.width=512;c.height=96;const x=c.getContext('2d');x.fillStyle='#12263a';x.fillRect(0,0,512,96);x.fillStyle='#f7bd24';x.font='700 70px system-ui,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('FUCHS PARK',256,52);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;
  g.add(mesh(new T.BoxGeometry(1,2,.12),new T.MeshStandardMaterial({map:t,roughness:.8}),0,6.6,0));for(const sd of [-1,1])g.add(mesh(new T.CylinderGeometry(.2,.2,7.6,10),M('#e8452c'),sd*.5,3.8,0));g.visible=false;world.add(g);P.gate=g}
 P.streaks=[];for(let i=0;i<14;i++){const l=mesh(new T.BoxGeometry(.03,.03,2.4),new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.5}),0,0,0,false);l.receiveShadow=false;l.visible=false;world.add(l);P.streaks.push(l)}
 for(let i=0;i<10;i++){const p=sph(.3,new T.MeshStandardMaterial({color:'#ffffff',transparent:true,opacity:.85,roughness:1}),0,0,0);p.castShadow=false;p.visible=false;world.add(p);puffs.push(p)}
 foxP=new T.Group();foxP.add(makeFox());world.add(foxP);
 {const n=44,geo=new T.BufferGeometry();P.trPos=new Float32Array(n*2*3);geo.setAttribute('position',new T.BufferAttribute(P.trPos,3));const ix=[];for(let i=0;i<n-1;i++){const a=i*2;ix.push(a,a+1,a+2,a+1,a+3,a+2)}geo.setIndex(ix);
  P.trail=new T.Mesh(geo,new T.MeshBasicMaterial({color:'#b9cdea',toneMapped:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1,transparent:true,opacity:.75,side:T.DoubleSide}));P.trail.frustumCulled=false;world.add(P.trail);P.tr=[]}
 cam=new T.PerspectiveCamera(52,2,.3,1200);world.add(cam);
 P.starGeo=star3();
 api.ok=true;
}
function resize(w,h,dpr){if(!rn)return;QL.w=w;QL.h=h;QL.dpr=dpr;rn.setPixelRatio(Math.min(dpr,2)*[1,.78,.6,.6,.6][QL.lv]);rn.setSize(w,h,false);cam.aspect=w/h;cam.fov=w>h?52:70;cam.updateProjectionMatrix();for(const o of [P.sprayP,P.fall])o.material.uniforms.px.value=h*Math.min(dpr,2)/(2*Math.tan(cam.fov*Math.PI/360))}
function clearObjs(){if(objs)for(const m of objs.values())world.remove(m);objs=new Map()}
// Munchies: Gummibärli oder Pizzastück statt Stern
function snackMesh(o){const g=new T.Group(),k=o.k==='pizza'?0:2;
 if(k===0){const sh=new T.Shape();sh.moveTo(0,-.42);sh.lineTo(.34,.26);sh.quadraticCurveTo(0,.4,-.34,.26);sh.closePath();const ex=(d,b)=>({depth:d,bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelSegments:2,curveSegments:8});
  const ch=new T.Mesh(new T.ExtrudeGeometry(sh,ex(.05,.02)),M('#f6c445',{roughness:.6}));ch.position.z=-.025;g.add(ch);const cr=new T.Mesh(new T.TorusGeometry(.62,.075,8,14,1.18),M('#c07f35'));cr.position.set(0,-.28,0);cr.rotation.z=Math.PI/2-.59;g.add(cr);
  for(const q of [[0,.14],[-.13,.06],[.1,-.04],[0,-.2]])for(const z of [-.04,.045]){const pp=new T.Mesh(new T.CylinderGeometry(.065,.065,.03,12),M('#d13c28'));pp.rotation.x=Math.PI/2;pp.position.set(q[0],q[1],z);g.add(pp)}}
 else{const c=['#e8452c','#3fae5a','#f7bd24','#f08a24'][Math.abs(Math.round(o.z*3+o.x*5))%4],m=M(c,{roughness:.25,transparent:true,opacity:.9});g.add(new T.Mesh(new T.SphereGeometry(.2,12,10),m));const h=new T.Mesh(new T.SphereGeometry(.15,12,10),m);h.position.y=.28;g.add(h);for(const sx of [-1,1]){const e=new T.Mesh(new T.SphereGeometry(.06,8,6),m);e.position.set(sx*.11,.42,0);g.add(e);const a=new T.Mesh(new T.SphereGeometry(.07,8,6),m);a.position.set(sx*.2,.08,0);g.add(a);const l=new T.Mesh(new T.SphereGeometry(.08,8,6),m);l.position.set(sx*.1,-.2,0);g.add(l)}}
 g.scale.setScalar(k===0?1.7:1.45);return g}
function meshFor(o,KD){if(o.t==='tree')return o.rock?rockMesh(Math.round(o.z),1.15*o.rock):treeMesh(Math.round(o.z*3));if(o.t==='deco'){const m=rockMesh(Math.round(o.z*5+o.x*7),1.5*o.s);m.rotation.y=o.x*3;return m}if(o.t==='log')return logMesh(o);if(o.t==='kick')return kickMesh(o,KD[o.kind]);if(o.t==='star'){const m=P.munch?snackMesh(o):mesh(P.starGeo,mat.gold);m.userData.star=1;return m}if(o.t==='rail')return railMesh(o);return finishMesh()}
// st: Zustand aus dem Spiel für dieses Bild
// Wird es auf dem Gerät zu langsam, stellt das Spiel die Bildqualität selbst in Stufen zurück
const QL={n:0,sum:0,last:0,lv:0,w:0,h:0,dpr:1};
function quality(){const n=performance.now(),d=n-QL.last;QL.last=n;if(d>200||d<4)return;QL.n++;QL.sum+=d;if(QL.n<110)return;const a=QL.sum/QL.n;QL.n=QL.sum=0;if(a<23||QL.lv>3)return;QL.lv++;
 if(QL.lv<=2){rn.setPixelRatio(Math.min(QL.dpr,2)*(QL.lv===1?.78:.6));rn.setSize(QL.w,QL.h,false)}
 else if(QL.lv===3){sun.shadow.mapSize.set(1024,1024);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}P.fall.visible=false}
 else sun.castShadow=false}
function render(S,st){
 quality();
 if(last.S!==S||last.gen!==S.gen){clearObjs();last.S=S;last.gen=S.gen;last.ly=0;last.gk=0;last.fl=0;seed=(S.L.seed||1)*.37;setMode(st.open,st.pw);setTheme(st.theme);P.natural=st.theme==='back';P.park=st.theme==='park';P.munch=!!st.munch;BM=st.bm||[];last.gb=undefined}
 {const zm=34-D0;P.gate.visible=!!P.park&&zm>-12;if(P.gate.visible){P.gate.position.set(offX(zm),offY(zm),-zm);P.gate.children[0].scale.x=P.hw*2.1;P.gate.children[1].position.x=-P.hw*1.05;P.gate.children[2].position.x=P.hw*1.05}}
 D0=S.dist*Z;cx0=cx(D0);cxd=dv(cx,D0);cy0=cy(D0);cyd=dv(cy,D0);by0=bumpY(D0);updRibbon();
 const seen=new Set();
 for(const o of S.obj){if(o.z>230||o.gone)continue;if(o.t==='rail'&&!objs.get(o)&&o.z<0)continue;let m=objs.get(o);if(!m){m=meshFor(o,st.KD);objs.set(o,m);world.add(m)}
  seen.add(o);const zm=o.z*Z,oy=offY(zm);m.position.set(o.x*X+offX(zm),oy,-zm);
  if(m.userData.star){m.position.y=oy+o.h*Y+1.0;m.rotation.y=S.t*2.2+o.z}else if(o.t==='rail'){for(const sg of m.userData.rail){const z2=zm+sg.userData.dz;sg.position.set(offX(z2)-offX(zm),offY(z2)-oy,-sg.userData.dz);sg.rotation.y=head(z2);sg.rotation.x=Math.atan((offY(z2+1)-offY(z2-1))/2)}}
  else if(o.t!=='tree'&&o.t!=='deco')m.rotation.y=head(zm)}
 for(const [o,m] of objs)if(!seen.has(o)){world.remove(m);objs.delete(o)}
 const dist=D0;
 {const d4=new T.Object3D(),RG=360;for(let i=0;i<NT;i++){const sd=i%2?1:-1,zz=((i*RG/NT-dist)%RG+RG)%RG,zm=zz-26,far=rnd(i*3+1),x=sd*(P.hw*(P.open?1.06:1.3)+(P.open?1.5:3)+far*far*82),d=D0+zm;
  d4.position.set(x+offX(zm),offY(zm)+hillAt(x,d)-.25,-zm);d4.rotation.y=i*2.4;d4.scale.setScalar(.95+.75*rnd(i*7+2));d4.updateMatrix();P['ti'+i%3].setMatrixAt(Math.floor(i/3),d4.matrix)}
  for(let k=0;k<3;k++)P['ti'+k].instanceMatrix.needsUpdate=true}
 poles.forEach((p,i)=>{p.visible=!P.open;p.userData.flag.visible=!!P.park;p.scale.y=P.park?1.9:1;const zz=((Math.floor(i/2)*9-dist)%180+180)%180,zm=zz-15;p.position.set((i%2?1:-1)*P.hw*1.03+offX(zm),offY(zm)+.65,-zm)});
 // Fuchs
 const fx=S.x*X,fy=S.h*Y,tk=S.tuck,f=S.fall;
 if(last.spS!==S){last.spS=S;last.sp={};last.t0=S.t;last.spA=0}
 const dtR=Math.min(.05,Math.max(.004,S.t-last.t0));last.t0=S.t;
 const spr=(key,tg,k,d)=>{const o=last.sp[key]||(last.sp[key]={x:tg,v:0});o.v+=((tg-o.x)*k-o.v*d)*dtR;o.x+=o.v*dtR;return o.x};
 const cl=(v,a,b)=>Math.max(a,Math.min(b,v)),vxn=cl((S.vx||0)*.22,-1,1),airK=S.air?Math.min(1,S.airT*5):0;
 const spinR=cl(((S.spinA||0)-last.spA)/dtR*.002,-.6,.6);last.spA=S.spinA||0;
 last.gr=(last.gr||0)+((S.grind?.1:0)-(last.gr||0))*.3;
 foxP.position.set(fx,0,0);foxG.position.set(0,fy+last.gr+(P.open?.1:.04),0); // leicht über dem Schnee, im Backcountry mehr, damit das Brett nicht versinkt
 P.board.scale.set(1.8,1,1.3); // Brett breiter und länger
 P.board.rotation.z=(!S.air&&!S.grind?-(st.edge||0)*.3:0); // das Brett stellt sich sichtbar auf die Kante
 const curv=(dv(cx,D0+6)-dv(cx,D0-6))/12;
 // Carven: das Brett zeigt in die Fahrtrichtung des Bogens
 const carve=(!S.air&&!S.grind)?Math.atan2((S.vx||0)*X,Math.max(4,S.v*S.brk)*Z)*.7:0;last.cv=(last.cv||0)+(carve-(last.cv||0))*.2;
 // das Brett folgt der Richtung des Hangs und des Rails, auch in der Kurve
 const hd=S.air?0:Math.atan(dv(cx,D0));last.hd=(last.hd||0)+(hd-(last.hd||0))*.2;
 let yaw=-st.th-last.cv-last.hd,pitch=0,drop=0;
 // Neigung: beim Lenken in die Kurve; steht das Brett quer, lehnt er sich bergwärts auf die Kante, wie ein Snowboarder beim Bremsen
 const cyw=Math.cos(yaw),syw=Math.sin(yaw),onSnow=!S.air&&!S.ramp&&!S.grind;
 let roll=(-(S.air?S.lean*.25:Math.max(-.4,Math.min(.4,(S.vx||0)*.15))+S.lean*.12)-(S.air?0:curv*(S.grind?30:9)))*cyw+(onSnow?syw*(.1*Math.abs(syw)+.24*(1-S.brk)):0)*st.foot;
 if(S.ramp){const K=st.KD[S.ramp.kind];pitch=Math.atan2(K.top*Y,K.dep*Z)}
 if(st.flip!==null)pitch+=st.flip*Math.PI*2;
 if(f){const t=f.t;if(f.kind==='splat'){pitch=-Math.min(1,t*4)*.5;roll=0;drop=0}else if(t<.6){pitch=-(t/.6)*Math.PI*2.5*f.dir;foxG.position.y=fy+Math.sin(t/.6*Math.PI)*1.6}else{roll=f.dir*Math.PI/2;drop=.25;foxG.position.y=.35}}
 if(!f){roll=spr('rl',roll+(S.grind?Math.sin(S.t*9)*.06:0),150,15);pitch+=spr('pt',S.air&&st.flip===null?cl(S.vh*.08,-.2,.2):0,90,13);if(onSnow)foxG.position.y+=Math.sin(S.t*13)*.012*Math.min(1,S.v/8)}
 // Nose oder Tail Press: das Brett hebt hinten oder vorn ab, der Fuchs verlagert sich über das belastete Ende
 const prs=f?0:(st.press||0);if(prs){pitch-=prs*.34;foxG.position.y+=Math.abs(prs)*.28}
 P.up.position.z=-prs*.24;
 // das Brett liegt auf dem Gelände: über Wellen und im Landehang neigt es sich mit
 const gsl=S.air?0:Math.atan((bumpY(D0+.8)-bumpY(D0-.8))/1.6),gp=f?0:spr('gp',gsl,120,14);foxP.rotation.x=gp;
 foxG.rotation.set(0,yaw,0);foxT.rotation.set(pitch,0,roll);
 foxG.visible=!(S.safe>0&&Math.floor(S.t*9)%2); // nach dem Aufstehen blinkt er kurz: in dieser Zeit kann nichts passieren
 // Kauern, Strecken, Federn: in die Knie auf dem Kicker, strecken beim Absprung, anhocken im Flug, abfedern bei der Landung
 let crT=Math.min(.2,.05+Math.min(1,tk)*.3+(1-S.brk)*.08+Math.abs(vxn)*.05)+(st.sq>0?.22*st.sq:0); // am Boden steht er aufrecht über dem Brett
 if(S.ramp){const K=st.KD[S.ramp.kind];crT+=.22*Math.min(1,S.ramp.d/K.dep)}
 if(S.grind)crT+=.16;
 if(S.air)crT=S.airT<.18?-.06:.14+(st.grab?.14:0)+Math.abs(spinR)*.25+Math.min(1,tk)*.2;
 const crouch=f?0:cl(spr('cr',crT,170,15),-.07,.42);P.up.position.y=-crouch;
 let sy=1;if(st.sq>0)sy=1-.16*st.sq;else if(S.air&&S.airT<.25)sy=1+.1*Math.sin(S.airT/.25*Math.PI);foxT.scale.set(st.foot/Math.sqrt(sy),sy,1/Math.sqrt(sy)); // goofy = gespiegelt
 // Oberkörper: dreht in den Bogen vor, legt sich bei Tempo nach vorn, führt die Drehung im Flug an
 // Fakie: fährt er rückwärts, schaut er über die andere Schulter in die Fahrtrichtung
 const fk=spr('fk',Math.cos(st.th)<-.2?-1:1,60,13);
 const uy=spr('uy',.45*fk-vxn*.15*st.foot+spinR*st.foot,110,14),ux=spr('ux',f?0:(-Math.max(0,st.spd-1)*.5-crouch*.1)*fk,100,14),uz=spr('uz',f?0:-crouch*.25,100,14);
 P.up.rotation.set(ux,uy,uz);
 // Schwanz: schwingt Glied für Glied nach, hebt sich im Flug, wedelt leicht
 {let px=0,py=0,pz=0;const base=[-.1,.25,.55,.85,1.05,1.2];
  P.tailS.forEach((m,i)=>{const lag=spr('tl'+i,-vxn*.7*st.foot-spinR*1.3,70-i*9,9-i),w=(i+1)/6,
    pit=base[i]+airK*.35*w-crouch*.8*w+Math.sin(S.t*5-i*.7)*.1*w,yw=lag*w*1.2+Math.sin(S.t*3.7-i*.8)*.22*w,ln=i?.15:0;
   px-=Math.cos(pit)*Math.cos(yw)*ln;py+=Math.sin(pit)*ln;pz+=Math.sin(yw)*ln;m.position.set(px,py,pz)})}
 P.flap.rotation.y=Math.sin(S.t*(8+S.v*.4))*.4-vxn*.4*st.foot;
 // Kopf: grösser und beweglich, schaut in den Bogen, neigt sich mit, nickt bei der Landung
 P.head.scale.setScalar(1.13);P.head.position.y=1.63;
 P.head.rotation.set(spr('hx',-vxn*.14*st.foot,90,13),1.0*fk-Math.max(-.5,Math.min(.5,(S.vx||0)*.2*st.foot))-uy+.45*fk,spr('hz',(st.sq>0?-.3*st.sq:0)+(S.air?.12:0)-crouch*.3,120,12));
 // Beine mit Knien: die Knie gehen über die Zehen nach vorn
 const hipY=.74-crouch;
 const kF=setLimb2(P.legF,P.legF2,[.0,hipY,-.16],[.02,.3,-.44],[1,.1,-.25],.64),kB=setLimb2(P.legB,P.legB2,[.0,hipY,.16],[.02,.3,.44],[1,.1,.25],.64);
 P.knF.position.set(kF[0],kF[1],kF[2]);P.knB.position.set(kB[0],kB[1],kB[2]);
 // Arme: frei oder am Brett (Griff). Zehenkante = +x, Fersenkante = -x; vordere Hand = -z
 last.gk=st.grab?Math.min(1,last.gk+.1):Math.max(0,last.gk-.12);if(st.grab)last.gl=st.grab;const G=last.gk>0?last.gl:null,k=last.gk;
 const shY=1.2-crouch,sw=Math.sin(S.t*5)*.04;
 // frei: locker und tief wie ein Rider, vordere Hand zeigt talwärts; im Bogen gegengleich, im Flug hoch, bei der Landung runter, auf dem Rail weit raus
 const bal=S.grind?Math.sin(S.t*8)*.16:S.air?Math.sin(S.t*11)*.07:0;
 const aUp=spr('au',(S.air?.34:0)-(st.sq>0?.2*st.sq:0)-(S.ramp?.1:0)+(S.grind?.22:0)+(1-S.brk)*.2,130,13);
 const aTl=spr('at',vxn*.26*st.foot+bal+spinR*.5,130,13),aOut=spr('ao',(S.grind?.2:0)+(1-S.brk)*.16+airK*.14+Math.abs(prs)*.2,110,14);
 let aF=[.2+aOut*.4,shY-.3+sw+aUp+aTl,-.5-aOut],aB=[.1+aOut*.3,shY-.34-sw+aUp-aTl,.48+aOut];
 const toe=[.32,.12,0],heel=[-.32,.12,0],mix=(a,b)=>[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k,a[2]+(b[2]-a[2])*k];
 if(G==='Indy')aB=mix(aB,[toe[0],toe[1],.06]);else if(G==='Stalefish')aB=mix(aB,[heel[0],heel[1],.1]);else if(G==='Mute')aF=mix(aF,[toe[0],toe[1],-.06]);else if(G==='Melon')aF=mix(aF,[heel[0],heel[1],-.1]);
 const eF=setLimb2(P.armF,P.armF2,[.02,shY,-.27],aF,[-.5,-.5,-.7],.66),eB=setLimb2(P.armB,P.armB2,[.02,shY,.27],aB,[-.5,-.5,.7],.66);
 P.elF.position.set(eF[0],eF[1],eF[2]);P.elB.position.set(eB[0],eB[1],eB[2]);P.pawF.position.set(aF[0],aF[1],aF[2]);P.pawB.position.set(aB[0],aB[1],aB[2]);
 if(P.sk)poseSkel({f,roll,prs,crouch,ux,uy,uz,vxn,spinR,aUp,aTl,aOut,sw,G,k,cl,spr,airK,S,st,wedel:S.t});
 // Spur: wo das Brett den Schnee berührt hat
 if(!last.trS||last.trS!==S){P.tr=[];last.trS=S}
 if(!P.tr.length||D0-P.tr[0].d>.7){P.tr.unshift({d:D0,x:fx,on:!S.air&&!S.grind&&!f,w:.16+Math.min(.5,Math.abs(S.vx||0)*.22+(1-S.brk)*.5)});if(P.tr.length>44)P.tr.pop()}
 for(let i=0;i<44;i++){const q=P.tr[Math.min(i,P.tr.length-1)]||{d:D0,x:fx,on:false,w:0},zm=q.d-D0,w=q.on?q.w:0,o=i*6,y=offY(zm)+.04;
  P.trPos[o]=q.x+offX(zm)-w;P.trPos[o+1]=y;P.trPos[o+2]=-zm;P.trPos[o+3]=q.x+offX(zm)+w;P.trPos[o+4]=y;P.trPos[o+5]=-zm}
 P.trail.geometry.attributes.position.needsUpdate=true;
 // Schneewolke beim Bremsen und in Kurven
 const gs=!!S.grind&&!P.natural; // Funken auf Metall; im Backcountry liegt Schnee auf dem Holz, dort stäubt es
 // Fontäne an der Kante: je mehr Kante, Tempo oder Bremsen, desto mehr Schnee; im Pulver deutlich mehr
 const pwd=P.natural?1.7:1,ed=Math.abs(st.edge||0),sp=f?(f.t<.7?1:0):S.grind?(P.natural?.35:0):S.air?0:Math.min(1,Math.max((1-S.brk)*1.2,ed*ed*.95,(st.spd-1)*.45,P.natural?.22:.04));
 last.em=(last.em||0)+(S.v*st.spd>1||f?sp*pwd*150*dtR:0);
 const dir=(1-S.brk)>.25?-Math.sign(syw)*.2:-Math.sign(st.edge||.01),sv=S.v*st.spd*Z;
 while(last.em>1){last.em--;const r=Math.random,q=.5+r()*.8;spray(fx-dir*.15+(r()-.5)*(.5+(1-S.brk)*1.6),D0-.3-r()*.9,fy+.06,dir*(1.2+r()*3.2)*sp*q+(r()-.5)*1.1,sv*(.25+.3*r()),(1+r()*3.1)*(.35+sp)*q,.3+.5*r(),.45+.55*r())}
 if(last.wasAir&&!S.air&&!f){const n=Math.min(46,10+30*(st.sq||0));for(let i=0;i<n;i++){const a=i/n*6.283,r=.6+Math.random();spray(fx+Math.cos(a)*.5,D0+Math.sin(a)*.8,.08,Math.cos(a)*3.4*r,sv*.45+Math.sin(a)*3*r,1.3+2.2*Math.random(),.3+.4*Math.random(),.5+.45*Math.random())}}last.wasAir=S.air;
 updSpray(dtR);P.sprayP.material.uniforms.c.value.set(st.theme==='dusk'?'#ffd9cf':'#ffffff');if(last.fl>.05)P.sprayP.material.uniforms.c.value.lerp(TC[Math.floor(S.t*3)%4],last.fl*.7);
 puffs.forEach((p,i)=>{p.visible=gs;if(gs){const q=(S.t*4+i*.37)%1;p.position.set(fx+Math.sin(i*5.1)*.12,fy+.12+Math.sin(i*3.3+S.t*20)*.06+q*.25,.3+q*1.6);p.scale.setScalar(.14*(1-q)+.03);p.material.color.set('#ffd24a');p.material.emissive.set('#ff9a1f');p.material.opacity=1-q}});
 // Flocken in der Luft ziehen vorbei
 {const a=P.fall.userData,g=P.fall.geometry.attributes.position,vz=S.v*st.spd*Z*dtR;for(let i=0;i<260;i++){a.p[i*3+2]+=vz*.9;a.p[i*3+1]-=(1.1+rnd(i))*dtR;a.p[i*3]+=Math.sin(S.t*.8+i)*.4*dtR;if(a.p[i*3+2]>9)a.p[i*3+2]-=52;if(a.p[i*3+1]<-1)a.p[i*3+1]+=22}g.needsUpdate=true;P.fall.position.set(fx,last.ly||0,0);P.fall.material.uniforms.c.value.set(st.theme==='dusk'?'#ffdccf':'#ffffff')}
 last.fl=(last.fl||0)+((st.flash?1:0)-(last.fl||0))*.05;trip(last.fl,S.t);
 // Kamera hinter dem Fuchs, geht bei Sprüngen mit
 const fast=Math.max(0,Math.min(1,(st.spd-1)/.35))+(S.air?.12:0);last.fov=(last.fov||0)+(fast-(last.fov||0))*.05;const bf=cam.aspect>1?52:70;if(Math.abs(cam.fov-(bf+last.fov*11+Math.sin(S.t*1.9)*2.5*last.fl))>.05){cam.fov=bf+last.fov*11+Math.sin(S.t*1.9)*2.5*last.fl;cam.updateProjectionMatrix()}
 P.streaks.forEach((l,i)=>{l.visible=last.fov>.25&&!f;if(l.visible){const ph=(S.t*(1.4+i*.07)+i*.37)%1,sd=i%2?1:-1;l.position.set(fx+sd*(3+((i*7)%5)*1.6),1+((i*5)%4)*.9+fy*.5,-26+ph*34);l.material.opacity=.45*last.fov*Math.sin(ph*Math.PI)}});
 last.cx=(last.cx||0)+(fx-(last.cx||0))*.12;
 // Der Fuchs bleibt in der Bildmitte. Beim Hochfliegen bleibt die Kamera kurz unten und schaut zu ihm hoch, der Horizont verschwindet für einen Moment
 const camx=last.cx*.15+fx*.85,clr=S.air?cl((S.airT*S.v*Z-8)/3,0,1):0,rise=S.vh>.7?cl((fy-3)/2.5,0,1)*clr:0; // clr: erst wenn die Kamera über den Kicker hinaus ist
 last.k=(last.k||0)+(rise-(last.k||0))*.12;
 last.ly+=(fy*.62*(1-last.k)-1.2*last.k-last.ly)*.15;
 if(last.gb===undefined)last.gb=by0;last.gb+=(by0-last.gb)*.07;const camZ=9.6+Math.min(3,fy*.35)*(1-last.k); // Boden geglättet: die Kamera macht Wellen und Wechten weicher mit
 const camY=Math.max(4.3+last.ly+cl(last.gb-by0,-1.6,3.2),offY(-camZ)+1.9),up=cl(fy/3,0,1);
 const pg=Math.atan((.5-camY)/(camZ+13)),pf=Math.atan((fy+1.5-camY)/camZ),pt=pg+(pf-pg)*up+last.k*.05;
 last.pt=last.pt===undefined?pt:last.pt+(pt-last.pt)*.2;
 cam.position.set(camx,camY,camZ);
 const tgt=new T.Vector3(fx,camY+Math.tan(last.pt)*20,camZ-20);world.updateMatrixWorld();cam.up.set(0,1,0);
 // Blickrichtung im Hang-Koordinatensystem
 const m=new T.Matrix4().lookAt(cam.position,tgt,cam.up);cam.quaternion.setFromRotationMatrix(m);
 // die Kamera legt sich leicht mit in den Bogen
 last.cr=(last.cr||0)+((S.air?0:-(S.vx||0)*.035)-(last.cr||0))*.1;cam.rotateZ(last.cr+Math.sin(S.t*1.3)*.022*last.fl);
 const sunP=P.sp||[22,38,8];sun.position.set(fx+sunP[0],sunP[1],sunP[2]);sun.target.position.set(fx,0,-10);
 rn.render(scene,cam);
}
const api={ok:false,info:()=>rn.info.render,ql:QL,init,resize,render};window.R3=api;
if(window.R3wait)window.R3wait();

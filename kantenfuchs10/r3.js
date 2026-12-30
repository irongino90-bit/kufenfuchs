// Kantenfuchs 9.1: 3D-Bild mit three.js. Das Gelände kommt aus berg.js, der Zustand aus spiel.js; hier wird nur gezeichnet. Alles in Metern: x quer, y hoch, z = -Strecke.
import * as T from './three.module.min.js';
import {GLTFLoader} from './jsm/loaders/GLTFLoader.js';
import {mergeGeometries} from './jsm/utils/BufferGeometryUtils.js';
import {menschBau,brettBau} from './mensch.js';
import {oberfl,BU,stadtMat,WU,wasserMat,Film,astTex,canv,zz,RAUSCH} from './optik.js';
import {stadtTeile} from './stadtbild.js';
import {schild,wort,HOCH,MINT,DUNKEL,PETROL} from './logo.js';
let rn,scene,cam,world,sun,foxP,foxG,foxT,P={},last={},G0={x:0,d:0,vy:0,v2:0};
const M=(c,o)=>new T.MeshStandardMaterial(Object.assign({color:c,roughness:.95,metalness:0},o||{}));
// Plüsch: samtiger Glanz an den Kanten
const FURM=(c)=>new T.MeshPhysicalMaterial({color:c,roughness:1,sheen:1,sheenRoughness:.45,sheenColor:new T.Color(c).lerp(new T.Color('#ffffff'),.55)});
const O_=(a,c,o)=>oberfl(M(c,o),a);
const mat={snow:M('#f4f8fd'),fur:FURM('#e8742c'),fur2:FURM('#d9661f'),cream:FURM('#fff3e6'),dark:FURM('#3a2418'),teal:FURM('#1f8f8f'),board:M('#1b2231',{roughness:.5}),red:M('#e8452c',{roughness:.6}),
 gog:M('#23344a',{roughness:.4}),lens:M('#2f7fc4',{roughness:.15,metalness:.3}),bind:M('#2a3142',{roughness:.7}),wood:O_('holz','#7a4a24'),leaf:M('#17493f'),leaf2:M('#1f6a58'),
 kick:M('#eef4fc',{roughness:.75}),gold:M('#f7bd24',{roughness:.35,metalness:.2,emissive:'#7a5200',emissiveIntensity:.5}),pole:M('#e8452c'),side:M('#dfeafa')};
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
 const {f,roll,prs,vxn,spinR,cl,spr,S,st,k,G}=o,foot=st.foot,toeG=G!=='Stalefish'&&G!=='Melon'&&G!=='Method',gk=G?k:0;
 const first=S.air&&S.airT<.4?1:0,cr=f?.12:cl(spr('c2',o.crouch*1.2+(gk?.2*gk:0)+Math.abs(vxn)*.07+(S.air&&!first?.05:0),190,16),-.05,.44);
 // Hüfte geht beim Kauern nach hinten, der Oberkörper beugt sich darüber und hält gegen die Schräglage des Bretts
 const lean=f?0:spr('l2',-cr*.95-roll*.38-(gk?(toeG?.5:-.12)*gk:0)-(S.grind?.1:0),120,14),tw=f?0:spr('t2',o.uy-vxn*.28*foot+spinR*1.3*foot+(gk?(G==='Stalefish'?-.7:G==='Indy'?-.35:.35)*gk:0),95,12),sd=f?0:spr('s2',o.ux*1.6+(S.grind?Math.sin(S.t*7)*.09:0)+(1-S.brk)*.05,100,12);
 const now=new T.Vector3(-cr*.32+(f?0:roll*.1),.78-cr,-prs*.26),R=new T.Quaternion().setFromEuler(new T.Euler(sd,tw,lean,'YXZ')),Rh=QI.clone().slerp(R,.38);
 P.up.quaternion.copy(R);P.up.position.copy(now).sub(v1.copy(PV).applyQuaternion(R));P.up.updateMatrix();
 const H=new T.Matrix4().makeTranslation(now.x,now.y,now.z).multiply(new T.Matrix4().makeRotationFromQuaternion(Rh)).multiply(new T.Matrix4().makeTranslation(-PV.x,-PV.y,-PV.z));
 P.sk.huefte.matrix.copy(H);P.sk.brust.matrix.copy(P.up.matrix);
 // Beine: die Füsse bleiben in der Bindung, die Knie nehmen alles auf
 for(const q of [['F',-1],['B',1]]){const z=q[1],n=q[0],a=V3(RB['bein'+n+'1'][0]).applyMatrix4(H),b=new T.Vector3(.02,.27+(st.hebe||0),(st.brett?.35:.44)*z),m=joint(a,b,[1,.15,.45*z],.65,.64);boneTo('bein'+n+'1',a,m);boneTo('bein'+n+'2',m,b)}
 // Arme: hängen am Oberkörper und schwingen mit; beim Griff geht die Hand ans Brett
 const u=S.t,fl=f&&f.kind!=='splat'?1:0,aU=o.aUp+(first?.2:0);
 const tF=new T.Vector3(.27+o.aOut*.25,.95+o.sw+aU+o.aTl,-.58-o.aOut*.7),tB=new T.Vector3(.06+o.aOut*.2,.92-o.sw+aU-o.aTl,.58+o.aOut*.7);
 if(fl){tF.set(.4*Math.sin(u*17),1.35+.3*Math.sin(u*13),-.6);tB.set(.4*Math.cos(u*15),1.3+.3*Math.cos(u*12),.6)}
 const amSeil=WA()&&!fl&&!S.aus&&S.d<BERG.len&&(WE!=='aare'||!!windeBei(S.d));if(amSeil){const zug=.04*Math.sin(u*2.3);tF.set(.42,1.02+zug,-.62);tB.set(.04,1.0+zug,-.57)}
 tF.applyMatrix4(P.up.matrix);tB.applyMatrix4(P.up.matrix);
 if(!P.foxGriff){P.foxGriff=new T.Mesh(new T.CylinderGeometry(.024,.024,.56,10),new T.MeshStandardMaterial({color:'#191d24',roughness:.7}));P.foxGriff.castShadow=true;foxT.add(P.foxGriff)}P.foxGriff.visible=amSeil;if(amSeil){P.foxGriff.position.copy(tF).add(tB).multiplyScalar(.5);P.foxGriff.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),tF.clone().sub(tB).normalize())}
 if(gk){const q={Indy:[tB,.3,.1],Stalefish:[tB,-.3,.1],Mute:[tF,.3,-.1],Melon:[tF,-.3,-.1],Method:[tF,-.32,.05],Nosegrab:[tF,.04,-.86],Tailgrab:[tB,.04,.86]}[G]||[tB,.3,.1],w=q[1];q[0].lerp(new T.Vector3(w,.16,q[2]),gk)}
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
function fill(m){const vor=m.onBeforeCompile,k0=Object.prototype.hasOwnProperty.call(m,'customProgramCacheKey')?m.customProgramCacheKey():'';m.customProgramCacheKey=()=>'fill'+k0;m.onBeforeCompile=(q,r)=>{if(vor)vor.call(m,q,r);q.fragmentShader=q.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*.09;')};m.needsUpdate=true}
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
  P.board.clear();P.board.add(B);{const c=document.createElement('canvas');c.width=512;c.height=96;wort(c.getContext('2d'),6,1,500,'#ffffff',MINT);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;const d=new T.Mesh(new T.PlaneGeometry(.36,.36*96/512*.72),new T.MeshStandardMaterial({map:t,transparent:true,roughness:.5,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));d.rotation.set(-Math.PI/2,0,Math.PI/2);d.position.set(0,.095,0);P.board.add(d)}for(const m of P.prim)P.up.remove(m);P.up.add(Tr);P.head.clear();P.head.add(H);for(const o of [B,H])o.traverse(c=>{if(c.isMesh)for(const m of [].concat(c.material))fill(m)});api.model=true;loadBody();
 }catch(e){console.log('Fuchs-Modell unvollständig',e)}},undefined,e=>console.log('Fuchs-Modell nicht geladen',e));
 return foxG;
}
function star3(){const s=new T.Shape();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?.2:.46;s[i?'lineTo':'moveTo'](Math.cos(a)*r,-Math.sin(a)*r)}s.closePath();
 return new T.ExtrudeGeometry(s,{depth:.12,bevelEnabled:true,bevelSize:.03,bevelThickness:.03,bevelSegments:2})}
// kleine feste Zufallsfolge, damit alles bei jedem Start gleich aussieht
const rnd=n=>{const v=Math.sin(n*127.1+311.7)*43758.5453;return v-Math.floor(v)};
// Tanne: gezackte Etagen, oben Schnee, unten Nadeln, alles in einer Geometrie (schnell zu zeichnen)
// Jede Etage besteht aus geknickten Astflächen; das Bild der Zweige wird beim Start gezeichnet
function treeGeo(sd){const p=[],n=[],uv=[],v=new T.Vector3(),ax=new T.Vector3(0,1,0),r=zz(sd*331+7);
 for(let k=0;k<15;k++){const h=k/14,y=.7+h*4.5,R=(1.72*Math.pow(1-h*.93,.85)+.2)*(.9+.2*r()),m=k>10?4:k>6?5:6,o=r()*6.3;for(let i=0;i<m;i++){const a=o+(i+.35*r())/m*6.2832,l=k>13?.42:R*(.82+.36*r())+.05,br=k>13?.09:l*.6+.17,hg=.2+.42*(1-h)+.12*r(),st=k>13?2.1:.3*h*h,q=(u,w)=>{v.set(u*l+.02,y+st*u*l-hg*u*u*l*.8-Math.abs(w)*br*.28*(.4+u),w*br).applyAxisAngle(ax,a);return[v.x,v.y,v.z]};
   for(let e=0;e<2;e++)for(const s of [-1,1]){const u0=e/2,u1=(e+1)/2,A=q(u0,0),B=q(u1,0),C=q(u1,s),D=q(u0,s),V=[[A,.5,u0],[B,.5,u1],[C,.5+s*.5,u1],[A,.5,u0],[C,.5+s*.5,u1],[D,.5+s*.5,u0]];for(const g of s<0?V:[V[0],V[2],V[1],V[3],V[5],V[4]]){p.push(...g[0]);uv.push(g[1],1-g[2]);v.set(g[0][0]*.55,.95,g[0][2]*.55).normalize();n.push(v.x,v.y,v.z)}}}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));return g}
const schatM=new T.MeshBasicMaterial({colorWrite:false,depthWrite:false});
const treeG=[],treeM=new T.MeshStandardMaterial({vertexColors:true,roughness:.92,side:T.DoubleSide}),astM=new T.MeshStandardMaterial({alphaTest:.3,alphaToCoverage:true,side:T.DoubleSide,roughness:.86}),stammM=O_('rinde','#5b4331'),felsM=O_('stein','#ffffff',{vertexColors:true,roughness:.9});let stammG=null;
astM.onBeforeCompile=q=>{q.fragmentShader=q.fragmentShader.replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\nnormal=normalize(vNormal+.35*(gl_FrontFacing?normal:-normal)*0.);')};
// Felsen mit Schneehaube
const rockG=[];
function rockMesh(k,sc){k=Math.abs(k)%3;if(!rockG[k]){let g=new T.IcosahedronGeometry(1,5);const p=g.attributes.position,c=[],R1=new T.Color('#6f7890'),R2=new T.Color('#4d566d'),W1=new T.Color('#f6faff');
  for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),f=1+.24*Math.sin(x*3.1+k*2)*Math.cos(z*2.7+k)+.14*Math.sin(y*5+x*4+k)+.13*(Math.abs(vnoise(x*2.6+k*3+z,y*2.6+9)*2-1)-.5)+.06*(vnoise(x*7+z*5,y*7+k)-.5);p.setXYZ(i,x*f*1.15,y*f*.85,z*f)}
  g.computeVertexNormals();const n=g.attributes.normal;for(let i=0;i<p.count;i+=3){const ny=(n.getY(i)+n.getY(i+1)+n.getY(i+2))/3,q=ny>.6?W1:R1.clone().lerp(R2,vnoise(p.getX(i)*3+k,p.getY(i)*5));for(let e=0;e<3;e++)c.push(q.r,q.g,q.b)}
  g.setAttribute('color',new T.Float32BufferAttribute(c,3));rockG[k]=g}
 const m=mesh(rockG[k],felsM,0,.35*sc,0);m.scale.setScalar(sc);const g=new T.Group();g.add(m);return g}
function chevTex(col,xl){const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.strokeStyle=col;g.lineWidth=24;g.lineCap='round';g.lineJoin='round';
 if(xl){g.fillStyle=col;g.font='900 104px system-ui,sans-serif';g.textAlign='center';g.fillText('XL',128,246)}
 for(const y of xl?[142,82]:[200,120]){g.beginPath();g.moveTo(70,y);g.lineTo(128,y-56);g.lineTo(186,y);g.stroke()}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t}
// Schnee: Rillen auf der Piste, weiche Wellen im Pulver, Glitzern in der Nähe. uv = Lage in Metern (quer, längs)
const snowGl=new T.Color('#ffffff'),SU={uGl:{value:snowGl},uN:{value:0},uS:{value:0}};
function snowMat(){const m=new T.MeshStandardMaterial({color:'#ffffff',roughness:.7,vertexColors:true,envMapIntensity:.55});
 m.onBeforeCompile=q=>{Object.assign(q.uniforms,SU);
  q.vertexShader=q.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 vSn;attribute float aG;varying float vG;varying float vSt;').replace('#include <begin_vertex>','#include <begin_vertex>\nvSn=uv;vG=aG;vSt=normal.y;');
  q.fragmentShader=q.fragmentShader.replace('#include <common>',`#include <common>
varying vec2 vSn;varying float vG,vSt;uniform vec3 uGl;uniform float uN;uniform float uS;
float h21(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float pw(vec2 p){return vn(p*vec2(.55,.32))*.62+vn(p*vec2(1.7,.9)+7.)*.26;}
// Runde 53. spur: zwei Skispuren je Bahn von w Metern, als Schlangenlinie. riff: vom Wind gefräste Rippen im Tiefschnee
float spur(vec2 p,float w,float s){float k=floor(p.x/w),r=h21(vec2(k,s)),a=(p.x/w-k-.5)*w-sin(p.y*(.16+.2*r)+r*40.)*w*.27;float an=smoothstep(.35,.6,vn(vec2(k*3.7+s,p.y*.013+r*9.)));float b=fwidth(p.x)+fwidth(p.y)*.3+.02;return an*(1.-smoothstep(.05,.05+b,abs(abs(a)-.16)));}
float riff(vec2 p){vec2 q=vec2(p.x*.42+p.y*.16,p.y*1.15-p.x*.3);q.y+=vn(q*vec2(.8,.35))*2.4;float a=abs(fract(q.y*.5+vn(q*.6)*.7)-.5)*2.;return a*a*vn(p*.21+5.);}`)
   .replace('#include <color_fragment>',`#include <color_fragment>
float sD=length(vViewPosition),sG=vG;
diffuseColor.rgb*=mix(vec3(1.),mix(vec3(.93,.955,.99),vec3(1.),smoothstep(-.12,.12,sin(vSn.y*.5236))),sG*.85);
diffuseColor.rgb*=mix(vec3(1.),vec3(.94,.962,1.)+.06*vn(vSn*.09),1.-sG);{float nk=1.-smoothstep(5.,30.,sD);diffuseColor.rgb*=1.-(.05*vn(vSn*60.)+.05*vn(vSn*23.))*nk;float ri=vn(vSn*vec2(.5,2.6)+vn(vSn*.7)*2.);diffuseColor.rgb*=mix(vec3(1.),vec3(.9,.935,.985),(1.-sG)*smoothstep(.45,.75,ri)*(1.-smoothstep(30.,120.,sD))*.8);}
if(uS>.5){float na=1.-smoothstep(25.,95.,sD),fe=1.-smoothstep(120.,420.,sD);vec3 c=diffuseColor.rgb;
 float gw=vn(vSn*.021)*.6+vn(vSn*.057+3.)*.4;c*=mix(vec3(.87,.915,.985),vec3(.985,.98,.965),smoothstep(.3,.7,gw));
 {float b=vSn.x/5.2,k=floor(b),f=fract(b);c*=1.-sG*fe*(.035*mod(k,2.)+.13*(1.-smoothstep(.01,.03+fwidth(vSn.x)*.3,min(f,1.-f)))*(1.-smoothstep(.2,.9,fwidth(vSn.x))));}
 if(na>.01)c*=1.-na*(.2*sG*max(spur(vSn,3.1,1.),spur(vSn.xy+vec2(1.3,0.),4.7,2.))+.24*(1.-sG)*spur(vSn,17.,3.));
 if(na>.01&&sG<.95)c*=mix(vec3(1.),vec3(.8,.87,.97),(1.-sG)*na*.55*smoothstep(.45,.9,riff(vSn)));diffuseColor.rgb=c;}
float sR=smoothstep(.74,.6,vSt+.1*(vn(vSn*vec2(.7,.25))-.5));vec3 rk=mix(vec3(.17,.19,.25),vec3(.34,.36,.43),vn(vSn*vec2(.9,.35))*.6+vn(vSn*vec2(3.1,1.3))*.4);diffuseColor.rgb=mix(diffuseColor.rgb,rk,sR);
if(uN>.01){float i0=floor((vSn.y-4950.)/84.+.5),li=0.;for(float j=-1.;j<=1.;j+=1.){float i=i0+j,sd=mod(i,2.)<.5?-1.:1.;if(i>=0.&&i<15.){vec2 q=(vSn-vec2(4.+sd*32.,4950.+i*84.+4.))/vec2(50.,48.);li+=exp(-dot(q,q)*1.5);}}diffuseColor.rgb*=mix(vec3(1.),vec3(.17,.23,.4)+vec3(1.25,1.1,.86)*min(li,1.1),uN);}`)
   .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
{vec3 ax=normalize((viewMatrix*vec4(1.,0.,0.,0.)).xyz),az=normalize((viewMatrix*vec4(0.,-.2,-1.,0.)).xyz);
float fa=1.-smoothstep(.6,2.2,fwidth(vSn.x)*15.);
float gx=cos(vSn.x*15.)*.2*fa*sG,gz=0.;
float fp=(1.-sG*.9)*(1.-smoothstep(16.,75.,sD)*.8)*.72;float e=.22,p0=pw(vSn);
gx-=(pw(vSn+vec2(e,0.))-p0)/e*.62*fp;gz-=(pw(vSn+vec2(0.,e))-p0)/e*.62*fp;
{float nk=1.-smoothstep(6.,26.,sD);if(nk>.02){float e2=.03,k0=vn(vSn*22.)+.5*vn(vSn*51.);gx-=(vn((vSn+vec2(e2,0.))*22.)+.5*vn((vSn+vec2(e2,0.))*51.)-k0)*.16*nk;gz-=(vn((vSn+vec2(0.,e2))*22.)+.5*vn((vSn+vec2(0.,e2))*51.)-k0)*.16*nk;}}
if(uS>.5){float nk=1.-smoothstep(18.,60.,sD);if(nk>.02){float e3=.05;
 if(sG<.95){float r0=riff(vSn);gx-=(riff(vSn+vec2(e3,0.))-r0)/e3*.17*nk*(1.-sG);gz-=(riff(vSn+vec2(0.,e3))-r0)/e3*.17*nk*(1.-sG);}
 float t0=max(spur(vSn,3.1,1.),spur(vSn+vec2(1.3,0.),4.7,2.))*sG+spur(vSn,17.,3.)*(1.-sG)*1.6,t1=max(spur(vSn+vec2(.04,0.),3.1,1.),spur(vSn+vec2(1.34,0.),4.7,2.))*sG+spur(vSn+vec2(.04,0.),17.,3.)*(1.-sG)*1.6;gx+=clamp((t1-t0)*.5,-.4,.4)*nk;gx+=cos(vSn.x*15.)*.16*fa*sG;}}
normal=normalize(normal+ax*gx+az*gz);}`)
   .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
{vec2 c=floor(vSn*17.);float h=h21(c),t=fract(h*61.+dot(normalize(vViewPosition),vec3(5.,9.,4.))*1.7);
totalEmissiveRadiance+=uGl*step(.962,h)*smoothstep(.9,1.,t)*(1.-smoothstep(9.,34.,sD))*.9*(1.-sR);}`)};
 return m}
// Bergketten am Horizont: gefaltete Grate mit Fels und Schnee, unten im Dunst
function kette(R,H,sd,fels,schnee,dunst){const nx=220,ny=26,pos=[],col=[],idx=[],cF=new T.Color(fels),cS=new T.Color(schnee),cD=new T.Color(dunst),c=new T.Color();
 const grat=(a,t)=>{let y=0,k=1,f=5.5,s=0;for(let o=0;o<5;o++){const n=1-Math.abs(vnoise(a*f+sd*(o+1)*3.1,t*f*.32+sd)*2-1);y+=k*n*n;s+=k;k*=.5;f*=2.05}return y/s},ht=[];
 for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const a=(i/nx-.5)*Math.PI*1.25,t=j/ny,b=1-Math.pow(Math.abs(t*2-1),1.5),gr=.38+.62*vnoise(a*3.3+sd*5,2),y=H*b*gr*(.28+.95*grat(a+9,t*1.6)),r=R*(1+t*.42);ht.push(y);pos.push(Math.sin(a)*r,y-60,-Math.cos(a)*r)}
 for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=j*(nx+1)+i,b=a+1,e=a+nx+1,f=e+1;idx.push(a,b,e,b,f,e)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();const n=g.attributes.normal;
 for(let i=0;i<ht.length;i++){const q=n.getY(i)*1.15+.35*ht[i]/H+.18*(vnoise(i*.31,sd)-.5);c.copy(cF).lerp(cS,glatt((q-.62)/.22)).lerp(cD,.18+.8*(1-glatt(ht[i]/(H*.42))));col.push(c.r,c.g,c.b,glatt(ht[i]/(H*.16)))}
 g.setAttribute('color',new T.Float32BufferAttribute(col,4));const m=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,transparent:true,roughness:1,fog:false}));oberfl(m.material,'berg');m.frustumCulled=false;m.renderOrder=-4;return m}
// Schneestaub und Flocken: weiche Punkte
function pts(n,wo){const g=new T.BufferGeometry(),a={p:new Float32Array(n*3),s:new Float32Array(n),o:new Float32Array(n)};
 g.setAttribute('position',new T.BufferAttribute(a.p,3));g.setAttribute('sz',new T.BufferAttribute(a.s,1));g.setAttribute('al',new T.BufferAttribute(a.o,1));
 const m=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{c:{value:new T.Color('#ffffff')},px:{value:600},wo:{value:wo||0}},vertexShader:'attribute float sz,al;varying float vA,vR;uniform float px;void main(){vA=al;vR=fract(float(gl_VertexID)*.6180);vec4 q=modelViewMatrix*vec4(position,1.);gl_PointSize=min(160.,sz*px/max(.5,-q.z));gl_Position=projectionMatrix*q;}',fragmentShader:'varying float vA,vR;uniform vec3 c;uniform float wo;float hh(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.y);}void main(){float r=length(gl_PointCoord-.5)*2.;vec2 q=gl_PointCoord*5.+vR*37.;vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);float n=mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);float a=vA*(1.-smoothstep(.2,1.,r+(n-.4)*wo));if(a<.01)discard;gl_FragColor=vec4(c*mix(1.,.86+.2*(1.-gl_PointCoord.y),wo),a);\n#include <colorspace_fragment>\n}'});
 const o=new T.Points(g,m);o.frustumCulled=false;o.userData=a;return o}
// Munchies: Gummibärli oder Pizzastück statt Stern
function snackMesh(o){const g=new T.Group(),k=o.k==='pizza'?0:2;
 if(k===0){const sh=new T.Shape();sh.moveTo(0,-.42);sh.lineTo(.34,.26);sh.quadraticCurveTo(0,.4,-.34,.26);sh.closePath();const ex=(d,b)=>({depth:d,bevelEnabled:true,bevelSize:b,bevelThickness:b,bevelSegments:2,curveSegments:8});
  const ch=new T.Mesh(new T.ExtrudeGeometry(sh,ex(.05,.02)),M('#f6c445',{roughness:.6}));ch.position.z=-.025;g.add(ch);const cr=new T.Mesh(new T.TorusGeometry(.62,.075,8,14,1.18),M('#c07f35'));cr.position.set(0,-.28,0);cr.rotation.z=Math.PI/2-.59;g.add(cr);
  for(const q of [[0,.14],[-.13,.06],[.1,-.04],[0,-.2]])for(const z of [-.04,.045]){const pp=new T.Mesh(new T.CylinderGeometry(.065,.065,.03,12),M('#d13c28'));pp.rotation.x=Math.PI/2;pp.position.set(q[0],q[1],z);g.add(pp)}}
 else{const c=['#e8452c','#3fae5a','#f7bd24','#f08a24'][Math.abs(Math.round(o.z*3+o.x*5))%4],m=M(c,{roughness:.25,transparent:true,opacity:.9});g.add(new T.Mesh(new T.SphereGeometry(.2,12,10),m));const h=new T.Mesh(new T.SphereGeometry(.15,12,10),m);h.position.y=.28;g.add(h);for(const sx of [-1,1]){const e=new T.Mesh(new T.SphereGeometry(.06,8,6),m);e.position.set(sx*.11,.42,0);g.add(e);const a=new T.Mesh(new T.SphereGeometry(.07,8,6),m);a.position.set(sx*.2,.08,0);g.add(a);const l=new T.Mesh(new T.SphereGeometry(.08,8,6),m);l.position.set(sx*.1,-.2,0);g.add(l)}}
 g.scale.setScalar(k===0?1.7:1.45);return g}

// ---- Bau: sammelt viele kleine Teile und fügt sie je Material zu einem Stück zusammen (wenige Zeichenaufrufe) ----
class Bau{constructor(){this.m=new Map()}
 add(geo,mt,x,y,z,rx,ry,rz){if(SK&&mt===mat.snow)return this;const g=geo.index?geo.toNonIndexed():geo.clone();for(const k in g.attributes)if(k!=='position'&&k!=='normal')g.deleteAttribute(k);g.applyMatrix4(new T.Matrix4().compose(new T.Vector3(x||0,y||0,z||0),new T.Quaternion().setFromEuler(new T.Euler(rx||0,ry||0,rz||0)),new T.Vector3(1,1,1)));if(!this.m.has(mt))this.m.set(mt,[]);this.m.get(mt).push(g);return this}
 fertig(){const o=new T.Group();for(const [mt,l] of this.m)o.add(mesh(mergeGeometries(l),mt,0,0,0));return o}}
const box=(a,b,c)=>new T.BoxGeometry(a,b,c),zyl=(a,b,h,n)=>new T.CylinderGeometry(a,b,h,n||10);
const MM={stahl:O_('stahl','#9aa4b4',{roughness:.32,metalness:.8}),warm:M('#ffd38a',{emissive:'#ff9a3c',emissiveIntensity:1.5}),dach:O_('holz','#4a362e'),balken:O_('holz','#925a32'),balken2:O_('rinde','#6e4527'),stein:O_('stein','#8d8f9b'),weiss:M('#f4f7ff'),belag:M('#3a4766',{roughness:.6}),blau:M('#2f7fc4',{roughness:.6}),
 farbe:['#f7bd24','#e8452c','#2f7fc4','#1f8f8f'].map(c=>O_('blech',c,{roughness:.42,metalness:.25})),putz:O_('beton','#d8a864'),nuss:M('#ffc93a',{roughness:.22,metalness:.65,emissive:'#a86400',emissiveIntensity:.55})};
// ---- Gelände: feste Stücke von 96 m Länge, dazu ein grobes Netz des ganzen Tals für die Fernsicht ----
const CL=96,CR=60;let COLX=[],KM=0;
function spalten(){const a=[],R=BERG.rand;if(SK){for(let x=0;x<=R+4;x+=x<30?1.7:3.4)a.push(x)}else{for(let x=0;x<=120;x+=2.6)a.push(x);for(let x=123;x<=R+1;x+=3.9)a.push(x)}for(const x of [8,17,29,44,64,89,124])a.push(R+x);COLX=a.slice(1).reverse().map(x=>-x).concat(a);KM=Math.floor((BERG.len+380)/CL)}
let ST=new Map(),snowM,stadtM,WK='',ST9=null;const teile=()=>ST9||(ST9=stadtTeile({M,MM,BET,BET2,CF,mat,box,zyl,LS,LK}));
function stueck(k){
 const nx=COLX.length,nr=CR+1,h=new Float32Array((nr+2)*nx),st=CL/CR,pos=new Float32Array(nr*nx*3),nor=new Float32Array(nr*nx*3),uv=new Float32Array(nr*nx*2),ag=new Float32Array(nr*nx),col=new Float32Array(nr*nx*3).fill(1),bo=SK?new Float32Array(nr*nx*4):null;
 const H=(x,d)=>{let y=bergY(x,d,1);for(const p of PIPES)if(Math.abs(x-p.x)<p.R+1.2&&d>p.a-1&&d<p.b+1)y-=9;return y};
 for(let r=-1;r<=nr;r++){const d=k*CL+r*st;for(let i=0;i<nx;i++)h[(r+1)*nx+i]=H(COLX[i],d)}
 for(let r=0;r<nr;r++){const d=k*CL+r*st;for(let i=0;i<nx;i++){const o=r*nx+i,x=COLX[i],y=h[(r+1)*nx+i],a=Math.max(0,i-1),b=Math.min(nx-1,i+1);
   const gx=(h[(r+1)*nx+b]-h[(r+1)*nx+a])/(COLX[b]-COLX[a]),gd=(h[(r+2)*nx+i]-h[r*nx+i])/(2*st),l=1/Math.hypot(gx,1,gd);
   pos.set([x,y,-d],o*3);nor.set([-gx*l,l,gd*l],o*3);uv.set([x,d],o*2);if(bo)bo.set(boden9(x,d),o*4);else if(WE==='grotte'){const v=vnoise(x/3,d/4),u=Math.min(1,Math.abs(x)/14);col.set([.42-.25*u+.1*v,.68-.2*u+.12*v,.95],o*3)}else{const e=spalteAn(x,d);if(e>.05)col.set([1-.92*e,1-.55*e,1-.1*e],o*3)}ag[o]=praep(x,d)*(1-Math.min(1,Math.abs(formY(x,d))*.05))}}
 const idx=[];for(let r=0;r<CR;r++)for(let i=0;i<nx-1;i++){const a=r*nx+i,b=a+1,c=a+nx,e=c+1;idx.push(a,b,c,b,e,c)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('normal',new T.BufferAttribute(nor,3));g.setAttribute('uv',new T.BufferAttribute(uv,2));g.setAttribute('aG',new T.BufferAttribute(ag,1));g.setAttribute('color',new T.BufferAttribute(col,3));if(bo)g.setAttribute('aB',new T.BufferAttribute(bo,4));g.setIndex(idx);
 const m=new T.Mesh(g,SK?stadtM:snowM);m.receiveShadow=true;const G=new T.Group();G.add(m);
 // Bäume dieses Stücks: nahe Fassung mit Schnee und Nadeln, ferne Fassung aus wenigen Flächen
 const L=[[],[],[]],d4=new T.Object3D();for(const o of OBJ)if(o.t==='baum'&&!o.leer&&o.d>=k*CL&&o.d<(k+1)*CL&&(TKX===null||o.x>=TKX*CL&&o.x<(TKX+1)*CL))L[o.k].push(o);
 const nah=new T.Group(),fern=new T.Group(),R=BERG.rand+4;
 L.forEach((l,q)=>{if(!l.length)return;const mk=(geo,mt,li,gr,sh)=>{if(!li.length)return;const im=new T.InstancedMesh(geo,mt,li.length);li.forEach((o,i)=>{d4.position.set(o.x,bergY(o.x,o.d)-.3,-o.d);d4.rotation.set(0,o.x*2.3+o.d,0);if(SK)d4.scale.setScalar(o.s*1.15);else d4.scale.set(o.s*.95,o.s*(1.1+.35*((o.i*37%10)/10)),o.s*.95);d4.updateMatrix();im.setMatrixAt(i,d4.matrix);const v=ih(o.i*3+7,5),w=ih(o.i*5+1,9);im.setColorAt(i,SK?TON.setRGB(.8+.5*v,.84+.3*w,.7+.35*v*w):TON.setRGB(.86+.2*v,.88+.18*w,.9+.16*v))});im.castShadow=sh;im.receiveShadow=sh;im.computeBoundingSphere();gr.add(im)};
  if(SK){const t=teile(),b=t.laub(),bei=o=>Math.abs(o.x)<(WE==='aare'?aareUfer(o.d,o.x)+13:R+22),nl=l.filter(bei);mk(b.g,b.lm,nl,nah,false);mk(b.s,b.sm,nl,nah,false);mk(t.laubFern(),schatM,nl,nah,true);mk(t.laubFern(),treeM,l.filter(o=>!bei(o)),nah,false);mk(t.laubFern(),treeM,l,fern,false);return}
  if(!astM.map)astM.map=astTex(1);if(!stammG)stammG=(()=>{const c=new T.CylinderGeometry(.012,.19,5.2,8).toNonIndexed();c.translate(0,2.4,0);c.deleteAttribute('uv');return c})();
  if(!treeG[q])treeG[q]=treeGeo(q+1);const nl=l.filter(o=>Math.abs(o.x)<R);mk(treeG[q],astM,nl,nah,true);mk(stammG,stammM,nl,nah,false);mk(fernG(),treeM,l.filter(o=>Math.abs(o.x)>=R),nah,false);mk(fernG(),treeM,l,fern,false)});
 if(SK&&(TKX===null||TKX===0)){const t=teile().stueckTeile(k*CL,(k+1)*CL);G.add(t)}
 G.add(nah,fern);G.userData={nah:nah,fern:fern};world.add(G);return G}
// Untergrund an einem Punkt; gebaute Rampen und Wellen sind aus Beton, im Hafen aus Asphalt
function boden9(x,d){const b=bodenAn(x,d),f=Math.min(1,Math.abs(formY(x,d))*2.2);return f>.02&&d<2250?b.map((v,i)=>v*(1-f)+(i===3?f:0)):b}
let fG=null;
function fernG(){if(fG)return fG;const pos=[],col=[],w=new T.Color('#b9c9d8'),g1=new T.Color('#3f5a4c'),g2=new T.Color('#26392f');for(const [R,y0,h] of [[1.55,.7,2.4],[1.15,2.2,2.1],[.7,3.6,1.9]])for(let i=0;i<6;i++){const a=i/6*6.283,b=(i+1)/6*6.283,A=[Math.cos(a)*R,y0,Math.sin(a)*R],B=[Math.cos(b)*R,y0,Math.sin(b)*R],t=[0,y0+h,0],m=q=>[q[0]*.5,y0+h*.5,q[2]*.5],mA=m(A),mB=m(B),f=(x,y,z,c)=>{pos.push(...x,...y,...z);for(let k=0;k<3;k++)col.push(c.r,c.g,c.b)};f(t,mB,mA,w);const c=i%2?g1:g2;f(mA,mB,B,c);f(mA,B,A,c)}
 fG=new T.BufferGeometry();fG.setAttribute('position',new T.Float32BufferAttribute(pos,3));fG.setAttribute('color',new T.Float32BufferAttribute(col,3));fG.computeVertexNormals();return fG}
function fernBau(){const xs=[],ds=[];if(OFFEN.an){const G=OFFEN.W.grenze,st=Math.max(30,(G[1]-G[0]+400)/64);for(let x=G[0]-200;x<=G[1]+200;x+=st)xs.push(x)}else for(let x=-960;x<=960;x+=30)xs.push(x);for(let d=-120;d<=9200;d+=24)ds.push(d);const pos=[],col=[],idx=[],w=new T.Color(SK?'#6f8050':'#eef4fd'),gr=new T.Color(SK?'#3d5230':'#566a70'),q=new T.Color();
 ds.forEach((d,r)=>xs.forEach((x,i)=>{const in_=Math.abs(x)<BERG.rand+126&&d>-96&&d<BERG.len+330;{let yf=bergY(x,d,1);if(OFFEN.an&&in_){const sx=xs[1]-xs[0];for(const u of [-1,-.5,0,.5,1])for(const v of [-24,-12,0,12,24])yf=Math.min(yf,bergY(x+u*sx,d+v,1));yf-=1.5}pos.push(x,yf-(in_?(OFFEN.an?1.6:14):.5),-d)}q.copy(w).lerp(gr,OFFEN.an&&OFFEN.W.fernWald?OFFEN.W.fernWald(x,d):SK?glatt((vnoise(x/70,d/90)-.35)*3):d>3300&&Math.abs(x)>BERG.rand+4?glatt((d-3300)/1300)*(.35+.4*vnoise(x/50,d/50)):0);col.push(q.r,q.g,q.b);if(r&&i){const o=r*xs.length+i;idx.push(o-xs.length-1,o-xs.length,o-1,o-xs.length,o,o-1)}}));
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.setIndex(idx);g.computeVertexNormals();const m=new T.Mesh(g,P.fernM=oberfl(new T.MeshStandardMaterial({vertexColors:true,roughness:1}),SK?'wald':'schneewald'));m.frustumCulled=false;return m}
// Halfpipe: eigenes, quer fein aufgelöstes Netz
function pipeBau(PIPE){const us=[-14,-10.9,-10,-9.6,-9,-8.2,-7.2,-6,-5,-4,-2,0,2,4,5,6,7.2,8.2,9,9.6,10,10.9,14].map(v=>Math.abs(v)===14?Math.sign(v)*(PIPE.R+4.6):v*PIPE.R/11),sc=PIPE.R/11,pos=[],uv=[],col=[],ag=[],ab=[],idx=[];let r=0;for(let d=PIPE.a-1;d<=PIPE.b+1;d+=3,r++)us.forEach((u,i)=>{const x=PIPE.x+u;pos.push(x,bergY(x,d)+(Math.abs(u)>PIPE.R+4?-.5:.06),-d);uv.push(SK?x+Math.sign(u)*Math.max(0,Math.abs(u)-5)*.6:x*2,d);if(SK)ab.push(0,0,0,1);const k=Math.abs(u)>10.5*sc?1:.86+.14*Math.min(1,Math.abs(u)/10/sc);col.push(k*.97,k*.99,1);ag.push(.6);if(r&&i){const n=us.length,o=r*n+i;idx.push(o-n-1,o-n,o-1,o-n,o,o-1)}});
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.setAttribute('aG',new T.Float32BufferAttribute(ag,1));g.setIndex(idx);if(SK)g.setAttribute('aB',new T.Float32BufferAttribute(ab,4));g.computeVertexNormals();const G=new T.Group(),m=new T.Mesh(g,SK?stadtM:snowM);m.receiveShadow=true;G.add(m);
 // blaue Farblinie an beiden Kanten
 for(const s of [-1,1]){const q=[],ix=[];let n=0;for(let d=PIPE.a+12;d<=PIPE.b-12;d+=3,n++){for(const u of [9.75*sc,10.25*sc])q.push(PIPE.x+s*u,bergY(PIPE.x+s*u,d)+.11,-d);if(n)ix.push(n*2-2,n*2-1,n*2,n*2-1,n*2+1,n*2)}const e=new T.BufferGeometry();e.setAttribute('position',new T.Float32BufferAttribute(q,3));e.setIndex(ix);e.computeVertexNormals();const l=new T.Mesh(e,SK?new T.MeshStandardMaterial({color:'#aeb8c4',metalness:.85,roughness:.25,side:T.DoubleSide}):new T.MeshStandardMaterial({color:'#2f7fc4',side:T.DoubleSide,roughness:.8}));G.add(l)}
 return G}
// ---- Einzelteile ----
const FK={s:'#2f9e58',m:'#2f7fc4',xl:'#d1343f',steil:'#f08a24',lang:'#7a3fd0',mega:'#e0247a',pop:'#ff6a2a',weit:'#18b6c8',seite:'#8ac926'},kM={};
function kickBau(o){const K=KICK[o.kind],g=new T.Group(),n=14,w=o.hw,fl=o.nat?3:1.6,L=K.dep,v=[],y0=bergY(o.x,o.d);
 const pt=(t,u,out)=>{const x=kickX(o,t)+u*(w+(out?fl*(.2+t):0)),d=o.d+L*t;return[x-o.x,(out?bergY(x,d)-.4:bergY(x,d)+K.top*KV(t)*(o.q?1-.16*Math.sign(o.q)*u*t:1))-y0,-(d-o.d)]},q=(a,b,c,d)=>v.push(...a,...b,...c,...a,...c,...d);
 for(let i=0;i<n;i++){const a=i/n,b=(i+1)/n;for(let j=0;j<4;j++){const u=-1+j/2,u2=u+.5;q(pt(a,u),pt(a,u2),pt(b,u2),pt(b,u))}q(pt(a,1),pt(a,1,1),pt(b,1,1),pt(b,1));q(pt(a,-1,1),pt(a,-1),pt(b,-1),pt(b,-1,1))}
 const bk=u=>{const x=kickX(o,1)+u*(w+fl*.6),d=o.d+L+2.2;return[x-o.x,bergY(x,d)-.4-y0,-(d-o.d)]};for(let j=0;j<4;j++){const u=-1+j/2;q(pt(1,u),pt(1,u+.5),bk(u+.5),bk(u))}v.push(...pt(1,1),...pt(1,1,1),...bk(1),...pt(1,-1,1),...pt(1,-1),...bk(-1));
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(v,3));geo.computeVertexNormals();g.add(mesh(geo,!SK?mat.kick:o.d<1400?KH:o.d<2250?KB:KS));
 const B=new Bau();
 if(o.nat){for(const s of [-1,1]){const p=pt(1,s);B.add(zyl(.04,.05,1.5,6),mat.wood,p[0],p[1]+.6,p[2],0,0,s*.18)}g.add(B.fertig());return g}
 // aufgesprühte Pfeile und Linien folgen der Fläche
 const c=FK[o.kind];if(!kM[o.kind])kM[o.kind]=[new T.MeshStandardMaterial({map:chevTex(c,o.kind==='xl'),roughness:.9,transparent:true,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),M(c,{roughness:.7,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2})];
 const band=(t0,t1,u0,u1,m,nn)=>{const p=[],uv=[],ix=[];for(let i=0;i<=nn;i++){const t=t0+(t1-t0)*i/nn;for(const [u,k] of [[u0,0],[u1,1]]){const a=pt(t,u);p.push(a[0],a[1]+.05,a[2]);uv.push(k,i/nn)}if(i)ix.push(i*2-2,i*2-1,i*2,i*2-1,i*2+1,i*2)}const e=new T.BufferGeometry();e.setAttribute('position',new T.Float32BufferAttribute(p,3));e.setAttribute('uv',new T.Float32BufferAttribute(uv,2));e.setIndex(ix);e.computeVertexNormals();const q=mesh(e,m);q.castShadow=false;g.add(q)};
 const cw=Math.min(.62,4.2/w);band(.18,.86,-cw,cw,kM[o.kind][0],8);band(.95,1,-1,1,kM[o.kind][1],2);for(const s of [-1,1])band(0,.95,s*.97,s*.93,kM[o.kind][1],10);
 for(const s of [-1,1]){const p=pt(1,s);B.add(zyl(.05,.05,3.4,6),mat.gog,p[0]+s*.4,p[1]+.6,p[2]);B.add(box(.05,1.5,.9),kM[o.kind][1],p[0]+s*.4,p[1]+1.5,p[2]+.5)}
 g.add(B.fertig());return g}
function railBau(o){if(o.planke)return plankeBau(o);const B=new Bau(),n=Math.max(4,Math.round(o.len/(o.kr?1.2:2.4))),sl=o.len/n,y0=bergY(o.x,o.d),m=o.holz?MM.balken2:MM.farbe[o.col||0],Y=d=>bergY(railX(o,d),d)+rhAt(o,d-o.d)-y0;
 const teil=(d1,d2,h1,h2)=>{const x1=railX(o,d1)-o.x,x2=railX(o,d2)-o.x,mx=(x1+x2)/2,gi=o.kr?-Math.atan2(x2-x1,d2-d1):0;const y1=h1+0,y2=h2+0,ln=Math.hypot(d2-d1,y2-y1)*1.03,a=Math.atan2(y2-y1,d2-d1),my=(y1+y2)/2,mz=-((d1+d2)/2-o.d);
  if(o.holz){B.add(zyl(.36,.36,ln,10),m,mx,my-.36,mz,Math.PI/2+a,0,-gi);B.add(box(.44,.09,ln),mat.snow,mx,my-.03,mz,a,gi)}
  else if(o.box){B.add(box(1.15,.14,ln*(o.kr?1.06:1)),MM.belag,mx,my-.07,mz,a,gi);{const H=rhAt(o,(d1+d2)/2-o.d);B.add(box(1.05,H*.8,ln*(o.kr?1.05:.99)),m,mx,my-.1-H*.4,mz,a,gi)}}
  else{B.add(zyl(.09,.09,ln,8),MM.stahl,mx-.13,my-.09,mz,Math.PI/2+a,0,-gi);B.add(zyl(.09,.09,ln,8),MM.stahl,mx+.13,my-.09,mz,Math.PI/2+a,0,-gi)}};
 teil(o.d-2.2,o.d,bergY(o.x,o.d-2.2)-y0,Y(o.d));
 for(let i=0;i<n;i++){const a=o.d+i*sl;teil(a,a+sl,Y(a),Y(a+sl));if(!o.box&&i%(o.kr?4:2)===0){const H=rhAt(o,a-o.d);B.add(o.holz?zyl(.2,.26,H,8):o.dorf?zyl(.05,.05,H,6):box(.34,H,.12),o.holz?MM.balken2:o.dorf?mat.gog:m,railX(o,a)-o.x,Y(a)-H/2-.1,-(a-o.d))}}
 return B.fertig()}
function plankeBau(o){const B=new Bau(),n=Math.max(4,Math.round(o.len/2)),sl=o.len/n,y0=bergY(o.x,o.d),Y=d=>bergY(o.x,d)+rhAt(o,d-o.d)-y0,c=Math.sign(o.x);for(let i=-1;i<n;i++){const a=o.d+i*sl,b=a+sl,y1=i<0?bergY(o.x,a)-y0:Y(a),y2=Y(b),an=Math.atan2(y2-y1,sl),l=Math.hypot(sl,y2-y1)*1.02,m=(y1+y2)/2,z=-((a+b)/2-o.d);for(const [h,w,q] of [[-.05,.2,.1],[-.2,.1,.24],[-.35,.2,.1]])B.add(box(w,q,l),MM.stahl,0,m+h,z,an);if(i>=0)B.add(box(.14,1.1,.16),MM.stahl,c*.16,Y(a)-.55,-(a-o.d));if(i%4===2)B.add(box(.05,.1,.12),LS,-c*.13,m-.2,z)}return B.fertig()}
function huetteBau(o){const B=new Bau(),t=o.turm;
 if(t){B.add(box(7,9,11),MM.weiss,0,3.5,0);for(const s of [-1,1])B.add(box(5.6,.7,12.4),mat.snow,s*2.1,9.4,0,0,0,-s*.75);B.add(box(4,17,4),MM.weiss,0,8,8);B.add(new T.ConeGeometry(3.2,8,4),MM.dach,0,20.4,8,0,Math.PI/4);for(const s of [-1,1])for(let i=0;i<3;i++)B.add(box(.12,2.4,.9),MM.warm,s*3.55,4.4,-3.4+i*3)}
 else{const w=6.4,l=7.4,h=3.4;B.add(box(w,1.6,l),MM.stein,0,-.2,0);B.add(box(w-.2,h,l-.2),MM.balken,0,h/2+.6,0);for(let i=0;i<5;i++)for(const s of [-1,1])B.add(box(.12,.1,l),MM.balken2,s*(w/2-.06),1+i*.68,0);
  const gb=new T.BufferGeometry();{const a=w/2-.1,y=h+.6,z=l/2-.12,p=[-a,y,z,a,y,z,0,y+2.5,z,a,y,-z,-a,y,-z,0,y+2.5,-z];gb.setAttribute('position',new T.Float32BufferAttribute(p,3));gb.computeVertexNormals()}B.add(gb,MM.balken2);
  for(const s of [-1,1]){B.add(box(4.9,.22,l+1.8),MM.dach,s*1.95,h+1.62,0,0,0,-s*.66);B.add(box(4.9,.55,l+1.9),mat.snow,s*2,h+1.98,0,0,0,-s*.66)}
  for(const s of [-1,1])for(let i=0;i<2;i++)B.add(box(.12,1.05,1.15),MM.warm,s*(w/2+.02),2.4,-1.8+i*3.4);for(const s of [-1,1]){B.add(box(1,1.05,.12),MM.warm,s*1.6,2.5,l/2);B.add(box(1,1.05,.12),MM.warm,s*1.6,2.5,-l/2)}B.add(box(1.1,2.1,.14),MM.balken2,0,1.7,l/2);B.add(box(w+.6,.14,1.6),MM.balken2,0,3.3,l/2+.7);
  B.add(box(.9,2.4,.9),MM.stein,1.5,h+3,-1.6);B.add(box(1.1,.3,1.1),mat.snow,1.5,h+4.3,-1.6)}
 const g=B.fertig();if(!t){const q=schild(o.k,4.2,.62);q.position.set(0,4.25,7.4/2+.95);g.add(q);const r=schild(o.k+2,4.2,.62);r.position.set(0,3.55,-7.4/2-.12);r.rotation.y=Math.PI;g.add(r)}g.scale.setScalar(o.s);g.rotation.y=o.w*.5+(o.k%3)*.3;return g}
function lampeBau(){const B=new Bau();B.add(zyl(.06,.08,4.4,6),mat.gog,0,2.2,0);B.add(box(.44,.55,.44),MM.warm,0,4.5,0);B.add(new T.ConeGeometry(.45,.35,4),mat.gog,0,4.95,0,0,Math.PI/4);return B.fertig()}
function bogenBau(text,w,col){const g=new T.Group(),B=new Bau();for(const s of [-1,1])B.add(zyl(.28,.34,9,10),M(col),s*w,4,0);g.add(B.fertig());const c=document.createElement('canvas');c.width=1024;c.height=128;const x=c.getContext('2d');x.fillStyle=col;x.fillRect(0,0,1024,128);x.fillStyle='#fff';x.font='800 92px system-ui,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(text,512,68);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;g.add(mesh(box(w*2,w*.25,.3),new T.MeshStandardMaterial({map:t,roughness:.8,emissive:'#ffffff',emissiveMap:t,emissiveIntensity:.35}),0,8.2,0));return g}
function torBau(q){const B=new Bau(),m=q.i%2?MM.blau:mat.red;for(const s of [-1,1]){const y=bergY(q.x+s*q.hw,q.d)-bergY(q.x,q.d);for(const e of [0,1.1])B.add(zyl(.05,.05,2.4,6),m,s*(q.hw+e),y+1.2,0);B.add(box(1.1,.95,.04),m,s*(q.hw+.55),y+1.75,0)}return B.fertig()}
const LK=new T.MeshBasicMaterial({color:'#fff6df',transparent:true,opacity:.075,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,fog:false}),LS=M('#fffbe8',{emissive:'#fff3cf',emissiveIntensity:3.4});
function mastBau(o){const B=new Bau();B.add(zyl(.16,.24,15,8),MM.stahl,0,7,0);B.add(box(3.4,.18,.18),MM.stahl,0,14.4,0);for(let i=0;i<4;i++)B.add(box(.62,.5,.26),LS,-1.2+i*.8,14.1,.1,0,-o.w*.6,0);const g=B.fertig(),k=new T.Mesh(new T.ConeGeometry(11,30,20,1,true),LK);k.position.set(-o.w*9,1.5,0);k.rotation.z=-o.w*.62;g.add(k);g.rotation.y=0;return g}
function busBau(){const B=new Bau(),R=M('#c4552d',{roughness:.45}),D=M('#20242c'),G=M('#2c3d4d',{roughness:.2,metalness:.3});B.add(box(5,1.15,2.1),R,0,1,0);B.add(box(4.7,.95,2),MM.weiss,-.1,2,0);B.add(box(4.75,.55,2.04),G,-.1,2.05,0);B.add(box(4.6,.16,1.9),mat.snow,-.1,2.55,0);for(const x of [-1.6,1.6])for(const z of [-.95,.95])B.add(zyl(.42,.42,.26,12),D,x,.45,z,Math.PI/2);for(const z of [-.7,.7])B.add(box(.08,.24,.34),LS,2.52,1.05,z);return B.fertig()}
function katzeBau(){const B=new Bau(),R=M('#b8332c',{roughness:.45}),D=M('#20242c'),G=M('#2c3d4d',{roughness:.2,metalness:.3});for(const s of [-1,1])B.add(box(1.1,.9,5.2),D,s*1.6,.5,0);B.add(box(2.6,1.1,4.6),R,0,1.4,.2);B.add(box(2.3,1.3,1.9),G,0,2.5,-.9);B.add(box(2.4,.18,2),R,0,3.2,-.9);B.add(box(4.6,1.1,.25),MM.stahl,0,.8,-3.3,-.25);B.add(box(1.8,.14,.3),LS,0,3.4,-1.6);const g=B.fertig();g.rotation.y=.5;return g}
function stapelBau(){const B=new Bau();for(let r=0;r<4;r++)for(let i=0;i<6-r;i++)B.add(zyl(.36,.36,6,9),r+i&1?MM.balken:MM.balken2,(i-(5-r)/2)*.74,.36+r*.64,0,Math.PI/2);B.add(box(2.4,.2,5.9),mat.snow,0,2.75,0);const g=B.fertig();g.rotation.y=1.1;return g}
// Container, Scheune und Mauer: tragen genau dort, wo das Spiel sie fahrbar macht
const CF=['#b5462c','#2d5f73','#c98a1e','#4d6b4a','#7a3f55'].map(c=>O_('blech',c,{roughness:.58,metalness:.25})),BET=O_('beton','#a7abb0',{roughness:.9}),BET2=O_('beton','#8a9098',{roughness:.9}),KH=O_('holz','#b98a56',{roughness:.7}),KB=O_('beton','#b4b7ba',{roughness:.75}),KS=O_('stahl','#8b97a2',{roughness:.42,metalness:.55});
function plattBau(o){const B=new Bau(),y0=bergY(o.x,o.d),a=Math.atan2(o.y1-o.y0,o.len),Yt=u=>o.y0+(o.y1-o.y0)*u/o.len-y0,ln=o.len/Math.cos(a);
 if(o.rampe){const L=rampeL(o),y=bergY(o.x,o.d-L)-y0,h=Yt(0),q=Math.hypot(L,h-y),w=o.hw*2;const p=[-o.hw,y,L,o.hw,y,L,o.hw,h,0,-o.hw,h,0,-o.hw,y-.6,L,o.hw,y-.6,L,o.hw,-.6,0,-o.hw,-.6,0],ix=[0,1,2,0,2,3,1,5,6,1,6,2,4,0,3,4,3,7],g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);const g2=g.toNonIndexed();g2.computeVertexNormals();B.add(g2,SK?(o.art==='mauer'?BET2:KS):mat.snow,0,0,0)}
 if(o.art==='container'){const n=o.n,L=(o.len-(n-1)*.35)/n;for(let i=0;i<n;i++){const u=i*(L+.35)+L/2,yt=Yt(u),c=CF[(Math.round(o.d)+i*2)%5],H=o.h+1.4;B.add(box(o.hw*2,H,L),c,0,yt-H/2,-u,a);for(let k=0;k<Math.floor(L/.9);k++)for(const s of [-1,1])B.add(box(.1,H*.86,.32),c,s*(o.hw+.04),yt-H/2-.04,-u-L/2+.5+k*.9,a);for(const e of [-1,1])for(const s of [-1,1])B.add(box(.16,H+.04,.16),MM.stahl,s*o.hw,yt-H/2,-u+e*(L/2-.08),a);B.add(box(o.hw*1.9,.08,L*.98),mat.snow,0,yt+.015,-u,a)}}
 else if(o.art==='mauer'){B.add(box(o.hw*2,2.4,ln),BET,0,Yt(o.len/2)-1.2,-o.len/2,a);for(const s of [-1,1])B.add(box(.12,.1,ln),MM.stahl,s*(o.hw-.04),Yt(o.len/2)+.01,-o.len/2,a);B.add(box(o.hw*1.5,.03,ln),mat.snow,0,Yt(o.len/2)+.005,-o.len/2,a)}
 else if(o.art==='dach'){const H=9;B.add(box(o.hw*2-.3,H,o.len-.4),MM.putz,0,Yt(o.len/2)-H/2-.35,-o.len/2,a);B.add(box(o.hw*2+.3,.34,ln+.3),BET,0,Yt(o.len/2)-.18,-o.len/2,a);for(let k=0;k<6;k++)for(const s of [-1,1])for(const e of [2.1,4.9]){B.add(box(.1,1.7,1.2),mat.gog,s*(o.hw-.12),Yt(o.len/2)-e,-2.6-k*(o.len-5)/5);B.add(box(.14,.14,1.5),MM.weiss,s*(o.hw-.1),Yt(o.len/2)-e-.95,-2.6-k*(o.len-5)/5)}for(const s of [-1,1])B.add(box(.1,.12,ln),MM.stahl,s*(o.hw+.1),Yt(o.len/2)+.02,-o.len/2,a)}
 else{const H=5;B.add(box(o.hw*2-.5,H,o.len-1),MM.balken,0,Yt(o.len/2)-H/2-.4,-o.len/2,a);for(let k=0;k<9;k++)for(const s of [-1,1])B.add(box(.08,H*.96,.12),MM.balken2,s*(o.hw-.22),Yt(o.len/2)-H/2-.4,-1.4-k*(o.len-2.4)/8,a);B.add(box(o.hw*2+.5,.3,ln+.8),MM.dach,0,Yt(o.len/2)-.22,-o.len/2,a);B.add(box(o.hw*2+.6,.14,ln+.9),mat.snow,0,Yt(o.len/2)-.03,-o.len/2,a);B.add(box(.1,1.2,1.6),MM.warm,-(o.hw-.2),Yt(o.len*.4)-2.6,-o.len*.4);B.add(box(.1,1.2,1.6),MM.warm,o.hw-.2,Yt(o.len*.7)-2.6,-o.len*.7)}
 const G=B.fertig();if(o.art==='scheune'||o.art==='dach'){const k=Math.round(o.d/10),m=o.len*.5,ob=Yt(m)-(o.art==='dach'?3.5:1.35),ho=o.art==='dach'?.55:.75;for(const e of [-1,1]){const q=schild(k*2+(e>0?1:0),ho*6,ho);q.position.set(e*(o.hw+.02),ob,-m);q.rotation.set(0,e*Math.PI/2,0);G.add(q)}const f=schild(k*2,Math.min(4.6,o.hw*1.7),.7);f.position.set(0,Yt(0)-1.5,o.art==='dach'?-.12:-.42);G.add(f)}
 return G}
function treppeBau(o){const B=new Bau(),y0=bergY(o.x,o.d),n=Math.round(o.len/.62),L=o.len/n;for(let i=0;i<n;i++){const y=bergY(o.x,o.d+(i+.12)*L)-y0;B.add(box(o.hw*2,1.2,L),i%2?BET:BET2,0,y-.55,-(i+.5)*L);B.add(box(o.hw*1.96,.05,L*.5),mat.snow,0,y+.06,-(i+.72)*L)}for(const s of [-1,1]){const y1=bergY(o.x,o.d-2)-y0,y2=bergY(o.x,o.d+o.len+2)-y0,l=Math.hypot(o.len+4,y2-y1);B.add(box(.6,2.4,l),BET,s*(o.hw+.35),(y1+y2)/2-.75,-o.len/2,Math.atan2(y2-y1,o.len+4))}return B.fertig()}
const GLAS=M('#27465a',{roughness:.12,metalness:.45,emissive:'#ffb866',emissiveIntensity:.25});
function stationBau(o){const B=new Bau(),w=o.w;B.add(box(24,5,17),BET,0,.5,0);B.add(box(23,6.2,15.5),MM.balken2,0,5.6,0);for(let i=0;i<24;i++)for(const z of [-7.85,7.85])B.add(box(.28,6.2,.22),MM.balken,-11.3+i*.98,5.6,z);
 for(const z of [-7.9,7.9])B.add(box(12,3.6,.2),GLAS,-1,5.8,z);B.add(box(.2,3.6,9),GLAS,w*11.6,5.8,0);for(let i=0;i<7;i++)for(const z of [-8.02,8.02])B.add(box(.14,3.6,.1),mat.gog,-7+i*2,5.8,z);
 B.add(box(29,.5,20),mat.gog,0,9.1,0);B.add(box(28.6,.6,19.6),mat.snow,0,9.5,0);B.add(box(9,3.4,8),BET2,-5,11.4,0);B.add(box(9.6,.5,8.6),mat.snow,-5,13.2,0);
 for(const z of [-3.3,3.3])B.add(new T.TorusGeometry(1.7,.16,8,24),MM.stahl,-w*13.4,9.9,z,Math.PI/2);B.add(box(5,.6,8),MM.stahl,-w*13,10.6,0);
 B.add(box(8,.3,17),MM.balken,w*16,2.9,0);for(let i=0;i<9;i++)B.add(box(.1,1.1,.1),MM.stahl,w*19.8,3.6,-8+i*2);B.add(box(.1,.1,16.5),MM.stahl,w*19.8,4.15,0);for(let i=0;i<3;i++){B.add(zyl(.06,.06,2.4,6),MM.stahl,w*16,4.2,-5+i*5);B.add(new T.ConeGeometry(1.5,.6,8),CF[(i+o.k)%5],w*16,5.5,-5+i*5)}
 B.add(box(.12,5,.12),MM.stahl,3,12,6);const g=B.fertig();const c=document.createElement('canvas');c.width=512;c.height=96;const x=c.getContext('2d');x.fillStyle='#e9dfca';x.fillRect(0,0,512,96);x.fillStyle='#1f3a3d';x.font='900 60px system-ui,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(['PIZ KANTE 3018','TERRASSE 2230','TAL 1100'][o.k],256,50);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;const sm=new T.MeshStandardMaterial({map:t,roughness:.8});for(const [z,r] of [[8.4,0],[-8.4,Math.PI]]){const q=mesh(new T.PlaneGeometry(10,1.9),sm,-1,8.4-.15,z);q.rotation.y=r;g.add(q)}for(const [z,r] of [[8.3,0],[-8.3,Math.PI]]){const q=schild(o.k*2,9,1.5);q.position.set(0,3.1,z*1.03);q.rotation.y=r;g.add(q)}return g}
function autoBau(o){const B=new Bau(),c=CF[(Math.round(o.d)*3)%5],D=M('#20242c'),G=M('#2c3d4d',{roughness:.2,metalness:.3});B.add(box(1.8,.75,4.2),c,0,.75,0);B.add(box(1.6,.65,2.2),G,0,1.42,.15);B.add(box(1.62,.12,2.1),c,0,1.78,.15);B.add(box(1.5,.2,2),mat.snow,0,1.92,.15);B.add(box(1.6,.1,1),mat.snow,0,1.17,-1.5);for(const x of [-.85,.85])for(const z of [-1.3,1.3])B.add(zyl(.36,.36,.24,12),D,x,.38,z,0,0,Math.PI/2);const g=B.fertig();g.rotation.y=(o.d%7-3)*.06;return g}
function kanoneBau(){const B=new Bau();B.add(zyl(.09,.14,3,6),MM.stahl,0,1.4,0);B.add(zyl(.55,.65,1.5,14),MM.farbe[0],0,3.1,0,1.1,0,0);B.add(zyl(.46,.46,.1,14),mat.gog,0,3.44,-.68,1.1,0,0);B.add(box(1.6,.2,1.6),MM.stahl,0,.1,0);return B.fertig()}
let fT=null;function fahneBau(o){const B=new Bau();B.add(zyl(.05,.07,6,6),MM.stahl,0,3,0);const g=B.fertig();const fi=o.k%2;fT=fT||[];if(!fT[fi]){const c=document.createElement('canvas');c.width=96;c.height=384;const x=c.getContext('2d');x.fillStyle='#1f3a3d';x.fillRect(0,0,96,384);x.fillStyle='#c98a1e';x.fillRect(0,300,96,14);x.fillRect(0,326,96,14);x.save();x.translate(52,150);x.rotate(-Math.PI/2);x.fillStyle='#e9dfca';x.font='900 74px system-ui,sans-serif';x.textAlign='center';x.textBaseline='middle';if(fi)x.fillText('NORD',0,0);else wort(x,-125,-23,250,'#ffffff',MINT);x.restore();const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;fT[fi]=new T.MeshStandardMaterial({map:t,side:T.DoubleSide,roughness:.8,emissive:'#ffffff',emissiveMap:t,emissiveIntensity:.18})}const f=mesh(new T.PlaneGeometry(1,4),fT[fi],.55,3.9,0);g.add(f);return g}
const EIS=M('#a9dcf2',{roughness:.18,metalness:.05,emissive:'#2f7ea6',emissiveIntensity:.18});
let stG=null;
const MZM=[M('#ffc62e',{roughness:.25,metalness:.75,emissive:'#b87400',emissiveIntensity:.6}),(()=>{const a=new T.CylinderGeometry(.36,.36,.08,20).toNonIndexed(),b=new T.TorusGeometry(.33,.055,6,20).rotateX(Math.PI/2).toNonIndexed();const m=mergeGeometries([a,b]);m.rotateX(Math.PI/2);return m})()];
function reifenBau(o){const g=new T.Group(),B=new Bau(),m=[MM.farbe[1],MM.weiss],n=20,y=o.h;for(let i=0;i<n;i++){const a=(i+.5)/n*6.2832,s=new T.TorusGeometry(o.r0+.2,.2,8,5,6.2832/n*1.02);s.rotateZ(a-3.1416/n);B.add(s,m[i%2],0,y,0)}for(const s of [-1,1])B.add(zyl(.09,.12,y+1,7),mat.gog,s*(o.r0+.45),y/2-.5,0);g.add(B.fertig());return g}
function bonkBau(o){const B=new Bau();const m=MM.farbe[o.k%4];B.add(zyl(.42,.42,1.5,18),m,0,.75,0);for(const y of [.25,.75,1.25])B.add(zyl(.45,.45,.07,18),MM.weiss,0,y,0);B.add(zyl(.36,.36,.05,18),mat.gog,0,1.52,0);return B.fertig()}
function trampBau(){const B=new Bau();const r=new T.TorusGeometry(2.3,.16,8,26);r.rotateX(Math.PI/2);B.add(r,MM.farbe[1],0,.42,0);B.add(zyl(2.2,2.2,.05,26),mat.gog,0,.4,0);const q=new T.TorusGeometry(1.1,.05,6,22);q.rotateX(Math.PI/2);B.add(q,MM.weiss,0,.44,0);for(let i=0;i<8;i++)B.add(zyl(.05,.05,.8,5),MM.stahl,2.3*Math.cos(i*.785),0,2.3*Math.sin(i*.785));return B.fertig()}
function dingBau(o){{const z=zusatzBau(o);if(z)return z}if(o.t==='ring'){const g=new T.Group(),m=new T.Mesh(new T.TorusGeometry(10.5,.45,8,32),M('#ffb020',{emissive:'#a85a00',roughness:.5}));m.position.y=o.hy-bergY(o.x,o.d);g.add(m);return g}if(o.t==='thermik'){const g=new T.Group(),w=M('#ffffff',{transparent:true,opacity:.8,roughness:1}),h=520;for(let i=0;i<7;i++){const q=new T.Mesh(new T.SphereGeometry(16+((i*37)%14),8,6),w);q.position.set(((i*53)%60)-30,h+((i*17)%14),((i*29)%50)-25);q.scale.y=.45;g.add(q)}for(let i=0;i<10;i++){const q=new T.Mesh(new T.SphereGeometry(1.1,6,5),w),a=i*1.3;q.position.set(Math.cos(a)*o.R*.35,40+i*45,Math.sin(a)*o.R*.35);g.add(q)}return g}if(o.t==='kabel'){const g=new T.Group(),m=new T.Mesh(new T.BoxGeometry(.07,.07,o.len),MM.stahl);m.position.set(0,o.h,-o.len/2);g.add(m);return g}if(o.t==='pfeiler')return new T.Group();if(o.t==='reifen')return reifenBau(o);if(o.t==='bonk')return bonkBau(o);if(o.t==='tramp')return trampBau();if(o.mz){const m=new T.Mesh(MZM[1],MZM[0]);m.userData.dreh=1;return m}if(o.t==='tunnel')return tunnelBild(o);if(o.kr){const m=new T.Mesh(KRG,KRM[0]);m.userData.dreh=1;m.scale.setScalar(.72);const g=new T.Group();g.add(m);g.userData.dreh=1;return g}if(o.t==='kick')return kickBau(o);if(o.t==='rail')return railBau(o);if(o.t==='huette')return huetteBau(o);if(o.t==='lampe')return lampeBau();if(o.t==='station')return stationBau(o);if(o.t==='mast')return mastBau(o);if(o.t==='platt')return plattBau(o);if(o.t==='treppe')return treppeBau(o);if(o.t==='auto')return autoBau(o);if(o.t==='kanone')return kanoneBau();if(o.t==='fahne')return fahneBau(o);if(o.t==='bus')return busBau();if(o.t==='katze')return katzeBau();if(o.t==='stapel')return stapelBau();
 if(o.t==='fels'){const g=rockMesh(o.i,1.25*o.s);if(o.eis)g.children[0].material=EIS;g.rotation.y=o.x*3;return g}
 if(o.t==='stamm'){const B=new Bau();B.add(zyl(.36,.42,o.hw*2,12),MM.balken2,0,.3,0,0,0,Math.PI/2);B.add(box(o.hw*1.9,.12,.5),mat.snow,0,.68,0);for(let i=0;i<3;i++)B.add(zyl(.05,.08,.8,5),MM.balken2,-o.hw*.6+i*o.hw*.6,.9,0,.4,0,.3);return B.fertig()}
 if(o.t==='nuss'){const B=new Bau(),s1=new T.SphereGeometry(.62,16,12);s1.scale(1,1.15,1);B.add(s1,MM.nuss,0,0,0);const s2=new T.SphereGeometry(.68,16,8,0,6.3,0,1.35);B.add(s2,MM.balken2,0,.24,0);B.add(zyl(.07,.1,.4,6),MM.balken2,0,1.1,0);const g=B.fertig();g.userData.dreh=1;return g}
 if(o.t==='snack'){const m=snackMesh({k:o.k,x:o.x,z:o.d});m.userData.dreh=1;return m}
 if(!stG)stG=star3(),mat.gold.emissive.set('#c88a10'),mat.gold.emissiveIntensity=.55;const m=mesh(stG,mat.gold);m.userData.dreh=1;m.scale.setScalar(1.15);return m}
// Gegner im Rennen: eigene kleine Figuren aus Grundformen
function gegnerBau(k){const g=new T.Group(),B=new Bau(),f={hase:['#f1f4fb','#d14b6a'],dachs:['#7d869b','#2f7fc4'],baer:['#8b5a34','#3a9a5a']}[k],F1=M(f[0]),J=M(f[1]),D=mat.gog;const S1=(r,m,x,y,z,sy)=>{const s=new T.SphereGeometry(r,14,10);s.scale(1,sy||1,1);B.add(s,m,x,y,z)};
 B.add(box(.62,.08,1.95),J,0,.08,0);for(const s of [-1,1]){B.add(new T.CapsuleGeometry(.13,.42,4,8),D,.08,.46,s*.36,s*.35,0,-.2);B.add(new T.CapsuleGeometry(.1,.46,4,8),J,.12,1.12,s*.58,s*1.05,0,-.3);S1(.12,F1,.2,.92,s*.86)}
 S1(k==='baer'?.44:.37,J,-.05,1.08,0,1.2);S1(k==='baer'?.36:.31,F1,.03,1.78,0,.95);S1(.15,k==='dachs'?MM.weiss:F1,.27,1.7,-.06);B.add(box(.1,.16,.44),D,.25,1.84,0);
 if(k==='hase')for(const s of [-1,1])B.add(new T.CapsuleGeometry(.075,.5,4,8),F1,-.08,2.28,s*.13,s*.16,0,.25);else for(const s of [-1,1])S1(k==='baer'?.13:.1,F1,-.05,2.08,s*.23);
 g.add(B.fertig());g.scale.setScalar(1.18);return g}
// ---- Himmel: Kuppel mit Verlauf, Sonne und ziehenden Wolken ----
const LICHTS=[
 {d:0,o:'#174a92',m:'#6fa3dd',h:'#ffd9ae',f:'#e6d9d0',hs:'#9fbcea',hg:'#f0e6e0',hi:.9,s:'#ffd2a0',si:5.4,p:[.7,.3,-.65],n:0},
 {d:1600,o:'#0f4696',m:'#5f9ce2',h:'#dcebf8',f:'#d2e2f1',hs:'#a2c6f6',hg:'#eaf0f8',hi:.95,s:'#fff0da',si:4.6,p:[.62,.46,-.62],n:0},
 {d:3400,o:'#1a52a2',m:'#6ea6e0',h:'#e4eef8',f:'#d6e3ef',hs:'#a6c6f2',hg:'#ecf0f6',hi:.95,s:'#fff0da',si:4.5,p:[.6,.5,-.62],n:0},
 {d:5000,o:'#2d5e9e',m:'#8ab0d6',h:'#f3e6d0',f:'#dcdcda',hs:'#a9c0e2',hg:'#ece7e3',hi:.95,s:'#ffdfb0',si:4.8,p:[.68,.34,-.64],n:0},
 {d:6050,o:'#3a4c8c',m:'#9a83b4',h:'#ffb184',f:'#dcb8ac',hs:'#9a98dc',hg:'#c4b2cc',hi:1.05,s:'#ffad68',si:4.8,p:[.73,.2,-.65],n:.05},
 {d:7180,o:'#171e4a',m:'#4c4a8e',h:'#e0906e',f:'#8f7f9e',hs:'#7f86d0',hg:'#938cba',hi:1.05,s:'#ff9a62',si:2.8,p:[.74,.15,-.65],n:.45}].map(q=>{for(const k of ['o','m','h','f','hs','hg','s'])q[k]=new T.Color(q[k]);q.p=new T.Vector3(...q.p).normalize();return q});
function himmelBau(){const m=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:{o:{value:new T.Color()},m:{value:new T.Color()},h:{value:new T.Color()},s:{value:new T.Color()},p:{value:new T.Vector3()},t:{value:0},n:{value:0},kl:{value:1},fg:{value:new T.Color()}},vertexShader:'varying vec3 v;void main(){v=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec3 v;uniform vec3 o,m,h,s,p;uniform float t,n,kl;uniform vec3 fg;
float h2(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453);}
float n2(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
void main(){vec3 d=normalize(v);float y=d.y;vec3 c=mix(h,m,smoothstep(-.02,.22,y));c=mix(c,o,smoothstep(.16,.75,y));
float a=max(0.,dot(d,p));c+=s*(pow(a,1800.)*26.*kl+pow(a,300.)*1.1*kl+pow(a,40.)*.3+pow(a,5.)*.17)*(1.-n*.75);
if(n>.01&&y>0.){vec2 g=vec2(atan(d.x,-d.z)*90.,y*150.);vec2 i=floor(g);float q=h2(i);vec2 f=fract(g)-.5-(vec2(h2(i+3.),h2(i+7.))-.5)*.6;c+=vec3(.9,.95,1.)*step(.955,q)*smoothstep(.16,.02,length(f))*(.5+.5*h2(i+1.))*n*smoothstep(0.,.12,y);}
if(y>.012){vec2 q=d.xz/(y+.14)*1.25+vec2(t*.005,0.);float w=n2(q*.7+3.)*1.4;vec2 q2=q+vec2(w,-w*.4);float k=n2(q2)*.5+n2(q2*2.1+4.)*.25+n2(q2*4.3)*.13+n2(q2*9.1)*.07+n2(q2*19.)*.05;float k2=n2(q2+p.xz*.16)*.5+n2((q2+p.xz*.16)*2.1+4.)*.25+n2((q2+p.xz*.16)*4.3)*.13;float al=smoothstep(.47,.74,k)*smoothstep(.012,.16,y);float li=clamp(.62+(k-k2)*2.6,0.,1.);vec3 wc=mix(mix(m,h,.35)*.78,mix(vec3(1.),s,.45)*1.12,li)+s*pow(a,7.)*.75*(1.-al*.6);wc*=1.-n*.72;float ci=n2(vec2(q.x*.8+q.y*.5,q.y*4.+q.x)*1.7)*n2(q*.9+8.);c=mix(c,mix(vec3(1.),s,.4)*(1.-n*.6),smoothstep(.3,.75,ci)*.35*smoothstep(.05,.3,y));c=mix(c,wc,al*.88);}
c=mix(c,fg,smoothstep(.03,-.05,y));gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});const g=new T.Mesh(new T.SphereGeometry(2300,32,20),m);g.frustumCulled=false;g.renderOrder=-5;return g}
const LICHT_ST=[
 {d:0,o:'#2a68b8',m:'#86b2e0',h:'#f6e3c4',f:'#d8d6cc',hs:'#a9c4ec',hg:'#b9a98c',hi:.75,s:'#ffe2b4',si:5,p:[.62,.5,-.6],n:0},
 {d:1000,o:'#2f68b0',m:'#93b6da',h:'#fbdcae',f:'#dccfb8',hs:'#a9bfe4',hg:'#b8a184',hi:.75,s:'#ffd59a',si:5,p:[.66,.4,-.62],n:.05},
 {d:2000,o:'#30508e',m:'#a093b8',h:'#ffbc84',f:'#d6b7a0',hs:'#a4a8d8',hg:'#a98f86',hi:.8,s:'#ffb872',si:4.8,p:[.7,.24,-.65],n:.2},
 {d:2420,o:'#1a2656',m:'#5a6ea2',h:'#f6a878',f:'#7d7f98',hs:'#8aa6dc',hg:'#6f7282',hi:1.15,s:'#ffb080',si:2.4,p:[.72,.17,-.66],n:.7},
 {d:2900,o:'#14305e',m:'#3f6a96',h:'#f2b08a',f:'#6c7f98',hs:'#86b4dc',hg:'#56707c',hi:1.15,s:'#ffb488',si:2.4,p:[.7,.17,-.68],n:.85},
 {d:3600,o:'#0e2850',m:'#2f6488',h:'#a9c0c8',f:'#547890',hs:'#7f98e0',hg:'#4c6484',hi:1,s:'#bcd0ff',si:1.7,p:[.5,.4,-.72],n:.9}].map(q=>{for(const k of ['o','m','h','f','hs','hg','s'])q[k]=new T.Color(q[k]);q.p=new T.Vector3(...q.p).normalize();return q});
const lichtListe=L=>L.map(q=>{for(const k of ['o','m','h','f','hs','hg','s'])q[k]=new T.Color(q[k]);q.p=new T.Vector3(...q.p).normalize();return q});
// Hinterland: kühler Morgen am Grat, Nebel im Dorf, Abend im Werk, Nacht im Park
const LICHT_WI=lichtListe([
 {d:0,o:'#1c3f78',m:'#7aa0cc',h:'#ffdcc0',f:'#dcdde4',hs:'#a8c0e6',hg:'#eceaf0',hi:.95,s:'#ffdcb8',si:4.8,p:[-.66,.34,-.66],n:0},
 {d:1000,o:'#3a5f90',m:'#94b0cc',h:'#e4e8ec',f:'#d6dee6',hs:'#b0c4de',hg:'#e8ecf0',hi:1.05,s:'#fff0dc',si:3.8,p:[-.6,.44,-.66],n:0},
 {d:2100,o:'#24549a',m:'#74a2d6',h:'#eaf0f4',f:'#d4e0ea',hs:'#a6c4ee',hg:'#ecf0f4',hi:.95,s:'#fff2de',si:4.6,p:[-.55,.52,-.65],n:0},
 {d:3100,o:'#34488a',m:'#9c8ab8',h:'#ffbe90',f:'#dcc0b4',hs:'#a0a0dc',hg:'#ccb8c8',hi:1,s:'#ffb070',si:4.8,p:[-.72,.22,-.65],n:.05},
 {d:4050,o:'#161e4c',m:'#4a4a90',h:'#e88f6c',f:'#80779c',hs:'#8088d4',hg:'#948ebc',hi:1.1,s:'#ff9c66',si:2.6,p:[-.72,.15,-.67],n:.55},
 {d:4450,o:'#0c1638',m:'#26386e',h:'#5f6ea0',f:'#46547e',hs:'#8296e0',hg:'#8a94c0',hi:1.35,s:'#c4d4ff',si:2.4,p:[.45,.55,-.7],n:.8},
 {d:5240,o:'#0c1638',m:'#26386e',h:'#5f6ea0',f:'#46547e',hs:'#8296e0',hg:'#8a94c0',hi:1.35,s:'#c4d4ff',si:2.4,p:[.45,.55,-.7],n:.8}]);
const LICHT_WA=lichtListe([
 {d:0,o:'#1f63b8',m:'#7fb4e6',h:'#e6f1f6',f:'#cfe0e6',hs:'#a9cdf2',hg:'#8fae8c',hi:.85,s:'#fff2d8',si:5,p:[.55,.6,-.58],n:0},
 {d:1400,o:'#2867b4',m:'#8bb6de',h:'#f6e8cc',f:'#d6dcd6',hs:'#a9c6ea',hg:'#9aa884',hi:.85,s:'#ffe6b8',si:5,p:[.62,.42,-.66],n:0},
 {d:2050,o:'#33508f',m:'#a893ba',h:'#ffb884',f:'#d6b6a4',hs:'#a6a8da',hg:'#98909a',hi:.95,s:'#ffb06a',si:4.6,p:[.6,.2,-.77],n:.2},
 {d:2640,o:'#1c2a5e',m:'#6a5f9c',h:'#ff9f74',f:'#957f98',hs:'#8f9adc',hg:'#7a7894',hi:1.05,s:'#ff9a5c',si:3,p:[.5,.13,-.85],n:.5}]);
const LICHT_AA=LICHT_WA.map((q,i)=>({...q,d:[0,800,1700,2340][i]}));
const LICHT_FO=lichtListe([
 {d:0,o:'#1650a4',m:'#66a2e4',h:'#e8f1f8',f:'#d6e4f0',hs:'#a4c6f4',hg:'#ecf0f6',hi:.95,s:'#fff0da',si:4.7,p:[.5,.55,-.67],n:0},
 {d:1400,o:'#2a5ca6',m:'#86b0de',h:'#f6e6cc',f:'#dedfe0',hs:'#aac2e8',hg:'#eee8e4',hi:.95,s:'#ffe2b4',si:4.8,p:[.6,.38,-.7],n:0},
 {d:2300,o:'#35408c',m:'#a07fc0',h:'#ffb07a',f:'#dcb6b0',hs:'#a496e0',hg:'#ccb0c8',hi:1.02,s:'#ffa860',si:4.8,p:[.66,.2,-.72],n:.06},
 {d:3000,o:'#1c1c56',m:'#6a3f98',h:'#ff7f6a',f:'#94709c',hs:'#9484dc',hg:'#a288bc',hi:1.1,s:'#ff8a5c',si:3,p:[.68,.14,-.72],n:.45},
 {d:3780,o:'#100e38',m:'#3c2a74',h:'#d0587c',f:'#5e4c80',hs:'#8c8ce4',hg:'#9088c0',hi:1.25,s:'#d8c0ff',si:2.4,p:[.5,.4,-.76],n:.7}]);
const GR0={o:'#061428',m:'#0a2038',h:'#123a5c',f:'#0d2c4a',hs:'#5fb4f0',hg:'#2f5fa8',hi:1.7,s:'#9fe0ff',si:1.6,p:[.15,.9,-.4],n:.35};const LICHT_GR=lichtListe([{d:0,...GR0},{d:760,...GR0},{d:940,...GR0,f:'#9fd4f0',hs:'#c8ecff',hi:2.4,n:.1}]);
const lf={};
function licht(d){rn.toneMappingExposure=SK?WA()?1:.9:.86;const LICHT=CFG.zeit&&WE!=='grotte'?(ZEITL[CFG.zeit]||(ZEITL[CFG.zeit]=lichtListe(ZEITLICHT[CFG.zeit]))):PARKS[WE]?(PARKS[WE].L||(PARKS[WE].L=lichtListe(PARKS[WE].licht))):WE==='aare'?LICHT_AA:WA()?LICHT_WA:SK?LICHT_ST:WE==='wild'?LICHT_WI:PARKS[WE]?(PARKS[WE].L||(PARKS[WE].L=lichtListe(PARKS[WE].licht))):WE==='form'?LICHT_FO:WE==='grotte'?LICHT_GR:LICHTS;let i=0;while(i<LICHT.length-2&&d>LICHT[i+1].d)i++;const A=LICHT[i],B=LICHT[i+1],t=klem((d-A.d)/(B.d-A.d),0,1),u=P.himmel.material.uniforms;for(const k of ['o','m','h','s'])u[k].value.lerpColors(A[k],B[k],t);u.p.value.lerpVectors(A.p,B.p,t).normalize();scene.fog.color.lerpColors(A.f,B.f,t);u.fg.value.copy(scene.fog.color);P.hemi.color.lerpColors(A.hs,B.hs,t);P.hemi.groundColor.lerpColors(A.hg,B.hg,t);P.hemi.intensity=(A.hi+(B.hi-A.hi)*t)*(P.env?.62:1);sun.color.copy(u.s.value);sun.intensity=A.si+(B.si-A.si)*t;if(!SK&&!WA()&&WE!=='grotte')schneeLicht(A.n+(B.n-A.n)*t);P.sp=u.p.value;const nt=A.n+(B.n-A.n)*t;u.n.value=nt;P.nacht=nt;SU.uN.value=0;BU.uE.value=OFFEN.an&&OFFEN.W.erde?1:0;BU.uN.value=WE==='stadt'&&d>1900?glatt((d-1950)/330)*(1-glatt((d-2880)/80)):0;if(ST9)ST9.nacht(SK?nt:0);P.rg.visible=!SK&&WE!=='grotte';P.himmel.visible=WE!=='grotte';P.rgS.visible=SK;P.fog=scene.fog;scene.fog.near=WE==='grotte'?25:90;scene.fog.far=WE==='grotte'?230:SK?2300:1500;LK.opacity=SK?.012+.02*nt:.05;snowGl.setScalar((1-.6*nt)*2.6);astM.color.setRGB(1-.6*nt,1-.52*nt,1-.36*nt);if(P.fernM)P.fernM.color.setRGB(1-.83*nt,1-.77*nt,1-.6*nt);treeM.color.setRGB(1-.62*nt,1-.55*nt,1-.38*nt);P.rgS.traverse(o=>{if(o.isMesh)o.material.color.setRGB(1-.7*nt,1-.66*nt,1-.45*nt)});P.rg.traverse(o=>{if(o.isMesh)o.material.color.setRGB(1-.86*nt,1-.82*nt,1-.7*nt)});MM.warm.emissiveIntensity=.5+2.2*(SK?nt*1.5:klem((d-5700)/500,0,1))+.35;LS.emissiveIntensity=SK?.6+9*nt:3.4+3*nt;umwelt(d)}
// Spiegelungen: der Himmel wird alle paar hundert Meter in eine kleine Umgebungskarte gerechnet
function umwelt(d){const k=WE+Math.round(d/600);if(P.envK===k||!P.pm)return;P.envK=k;try{const sc=P.envS||(P.envS=new T.Scene());sc.add(P.himmel);const px=P.himmel.position.clone();P.himmel.position.set(0,0,0);P.himmel.updateMatrixWorld();const u=P.himmel.material.uniforms;u.kl.value=0;const rt=P.pm.fromScene(sc,0,1,3000);u.kl.value=1;P.himmel.position.copy(px);scene.add(P.himmel);if(P.env)P.env.dispose();P.env=rt;scene.environment=rt.texture;scene.environmentIntensity=.55}catch(e){P.pm=null;console.log('Spiegelung aus',e)}}
// ---- Schneestaub in Welt-Lage ----
const NSP=620,SP=[];let spI=0;
function spray(x,y,d,vx,vy,vd,s,l,k){const q=SP[spI=(spI+1)%NSP];q.k=k||0;q.x=x;q.y=y;q.d=d;q.vx=vx;q.vy=vy;q.vd=vd;q.s=s;q.l=q.L=l}
function updSpray(dt){const a=P.sprayP.userData;for(let i=0;i<NSP;i++){const q=SP[i];if(q.l>0){q.l-=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.d+=q.vd*dt;q.vy-=(q.k?.9:6)*dt;q.vx*=1-(q.k?2.6:1.5)*dt;q.vd*=1-(q.k?2.4:1.2)*dt;if(q.k)q.vy*=1-1.4*dt;const t=1-q.l/q.L;a.p[i*3]=q.x;a.p[i*3+1]=q.y;a.p[i*3+2]=-q.d;a.s[i]=q.s*(q.k?.7+2.6*Math.sqrt(t):.6+2.1*t);a.o[i]=(q.k?.2:.6)*(1-t)*Math.min(1,t*9)}else a.o[i]=0}for(const k of ['position','sz','al'])P.sprayP.geometry.attributes[k].needsUpdate=true}
function init(root){
 const cv=document.createElement('canvas');cv.id='c3';cv.style.cssText='position:absolute;left:0;top:0;width:100%;height:100%';root.insertBefore(cv,root.firstChild);cv.addEventListener('webglcontextlost',e=>{e.preventDefault();try{localStorage.setItem('kf91_graf','2')}catch(q){}setTimeout(()=>location.reload(),400)});
 rn=new T.WebGLRenderer({canvas:cv,antialias:false,powerPreference:'high-performance'});rn.shadowMap.enabled=true;rn.shadowMap.type=T.PCFSoftShadowMap;rn.toneMapping=T.ACESFilmicToneMapping;rn.toneMappingExposure=1;rn.info.autoReset=true;try{P.pm=new T.PMREMGenerator(rn)}catch(e){}try{P.kino=new Film(rn);P.kino.groesse(64,64);rn.setRenderTarget(P.kino.A);rn.clear();const g=rn.getContext();if(g.checkFramebufferStatus(g.FRAMEBUFFER)!==g.FRAMEBUFFER_COMPLETE)P.kino=null;rn.setRenderTarget(null)}catch(e){P.kino=null;console.log('Nachbearbeitung aus',e)}
 scene=new T.Scene();scene.fog=new T.Fog('#d3e5f8',70,1000);P.hemi=new T.HemisphereLight('#fff','#fff',1.2);scene.add(P.hemi);
 sun=new T.DirectionalLight('#fff',3);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);const c=sun.shadow.camera;c.left=-34;c.right=34;c.top=44;c.bottom=-30;c.near=1;c.far=230;sun.shadow.bias=-.0008;sun.shadow.normalBias=.05;scene.add(sun);scene.add(sun.target);
 world=new T.Group();scene.add(world);snowM=snowMat();stadtM=stadtMat();P.wasM=wasserMat();P.himmel=himmelBau();scene.add(P.himmel);
 P.rg=new T.Group();P.rg.add(kette(2000,760,2.1,'#7489b4','#e6eefb','#cfe0f5'),kette(1500,470,5.3,'#50618a','#ffffff','#cfe0f5'));scene.add(P.rg);P.rgS=new T.Group();P.rgS.add(kette(2000,430,3.4,'#5f7a86','#90a8b0','#c9d2d4'),kette(1450,210,7.7,'#3f5a48','#5f7a52','#aeb9ae'));P.rgS.visible=false;scene.add(P.rgS);P.rgF=[P.rg,P.rgS].map(g=>{const h=new T.Group();for(const m of g.children){const c=m.clone();c.frustumCulled=false;h.add(c)}h.rotation.y=Math.PI;h.visible=false;g.add(h);return h});
 P.sprayP=pts(NSP,.9);for(let i=0;i<NSP;i++)SP.push({l:0,L:1});scene.add(P.sprayP);
 P.fall=pts(240);{const a=P.fall.userData;for(let i=0;i<240;i++){a.p[i*3]=(rnd(i)-.5)*60;a.p[i*3+1]=rnd(i+400)*22-6;a.p[i*3+2]=8-rnd(i+800)*52;a.s[i]=.06+.08*rnd(i+99);a.o[i]=.7}}scene.add(P.fall);
 P.law=pts(150,.7);P.law.material.uniforms.px.value=600;P.law.visible=false;scene.add(P.law);
 for(let i=0;i<1;i++){} // Schienenfunken
 P.funk=pts(16);P.funk.material.uniforms.c.value.setRGB(7,2.6,.5);scene.add(P.funk);
 foxP=new T.Group();foxP.add(makeFox());scene.add(foxP);
 {const n=NTR,geo=new T.BufferGeometry();P.trPos=new Float32Array(n*18);P.trCol=new Float32Array(n*24);P.trNor=new Float32Array(n*18);P.trQ=new Float32Array(n*24);P.trE=new Float32Array(n*24);geo.setAttribute('sq',new T.BufferAttribute(P.trQ,4));geo.setAttribute('se',new T.BufferAttribute(P.trE,4));geo.setAttribute('normal',new T.BufferAttribute(P.trNor,3));geo.setAttribute('position',new T.BufferAttribute(P.trPos,3));geo.setAttribute('color',new T.BufferAttribute(P.trCol,4));const ix=[];for(let i=0;i<n-1;i++)for(let k=0;k<5;k++){const a=i*6+k;ix.push(a,a+1,a+6,a+1,a+7,a+6)}geo.setIndex(ix);P.trS=new T.MeshStandardMaterial({vertexColors:true,roughness:.85,transparent:true,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});spurMat(P.trS);P.trail=new T.Mesh(geo,P.trB=new T.MeshBasicMaterial({vertexColors:true,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1,transparent:true,depthWrite:false,side:T.DoubleSide}));P.trB.onBeforeCompile=q=>{q.uniforms.t=WU.t;q.vertexShader=q.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>','#include <begin_vertex>\nvW=position;');q.fragmentShader=q.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vW;uniform float t;'+RAUSCH).replace('#include <color_fragment>','#include <color_fragment>\nif(vColor.b>.5){float n=o_f(vW.xz*vec2(2.6,1.7)+vec2(0.,t*.25));diffuseColor.a*=smoothstep(.62,.3,n+(1.-vColor.a)*.16)*(.75+.5*o_n(vW.xz*9.));}')};P.trail.frustumCulled=false;P.trail.renderOrder=1;P.trail.receiveShadow=true;scene.add(P.trail);P.tr=[]}
 // weicher Kontaktschatten unter dem Fahrer; er bleibt auch im Flug sichtbar und zeigt, wo du landest
 P.kon=new T.Mesh(new T.PlaneGeometry(1,1).rotateX(-Math.PI/2),new T.ShaderMaterial({transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3,uniforms:{a:{value:.5},c:{value:new T.Color('#0b1526')}},vertexShader:'varying vec2 v;void main(){v=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 v;uniform float a;uniform vec3 c;void main(){float r=length(v)*2.;gl_FragColor=vec4(c,a*pow(max(0.,1.-r),1.6));}'}));P.kon.renderOrder=2;scene.add(P.kon);
 cam=new T.PerspectiveCamera(56,2,.3,4200);scene.add(cam);P.dinge=new Map();P.opp=[];api.ok=true}
const TON=new T.Color();const NTR=260,QL={n:0,sum:0,last:0,lv:0,w:0,h:0,dpr:1};
// Bildschärfe: beginnt hoch und geht zurück, sobald das Bild nicht mehr flüssig läuft
function schaerfe(){const g=api.graf===2?1.25:api.graf===1?3:2,f=Math.min(window.devicePixelRatio||QL.dpr,g)*[1,.8,.64,.56,.5][QL.lv];QL.pr=f;if(api.graf===2&&sun.shadow.mapSize.x>1024){sun.shadow.mapSize.set(1024,1024);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}}rn.setPixelRatio(f);rn.setSize(QL.w,QL.h,false);if(P.kino)P.kino.groesse(QL.w*f,QL.h*f,QL.lv>1?0:QL.lv?2:4);for(const o of [P.sprayP,P.fall,P.law,P.funk])o.material.uniforms.px.value=QL.h*f/(2*Math.tan(28*Math.PI/180))}
function zeig(){if(P.warm&&P.warm.n--<=0){P.fest.remove(P.warm.G);P.warm=null}if(P.kino&&QL.lv<4&&api.graf!==2){P.kino.zeichne(scene,cam,P.sp,P.himmel.material.uniforms.s.value,last.u||0);api.zahl=P.kino.info}else{rn.setRenderTarget(null);rn.render(scene,cam);api.zahl={triangles:rn.info.render.triangles,calls:rn.info.render.calls}}}
function quality(){const n=performance.now(),d=n-QL.last;QL.last=n;if(d>200||d<4||ST.size<6)return;QL.n++;QL.sum+=d;if(QL.n<(QL.alt?100:45))return;QL.alt=1;const a=QL.sum/QL.n;QL.n=QL.sum=0;if(a<20.5||QL.lv>3)return;QL.lv++;
 if(QL.lv===3){sun.shadow.mapSize.set(1024,1024);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}P.fall.visible=false}else if(QL.lv===4)sun.castShadow=false;schaerfe()}
function resize(w,h,dpr){if(!rn)return;QL.w=w;QL.h=h;QL.dpr=dpr;cam.aspect=w/h;cam.updateProjectionMatrix();schaerfe()}
// Ganzer Berg neu, wenn sich Schwierigkeit oder Snacks ändern; Stücke entstehen nach und nach, die nahen sofort
// Alle Oberflächen einmal vorweg zeichnen, damit unterwegs nichts stockt
function aufwaermen(){const G=new T.Group(),geo=new T.PlaneGeometry(.01,.01).toNonIndexed(),fa=new Float32Array(18).fill(1);geo.setAttribute('color',new T.BufferAttribute(fa,3));const L=new Set();for(const o of [mat,MM])for(const k in o)for(const m of [].concat(o[k]))if(m&&m.isMaterial)L.add(m);for(const m of [...KRM,...CF,BET,BET2,KH,KB,KS,GLAS,EIS,LS,felsM,treeM])L.add(m);for(const m of L){const q=new T.Mesh(geo,m);q.frustumCulled=false;q.castShadow=m!==LK;q.receiveShadow=true;G.add(q)}
 for(const m of [treeM,stammM]){const q=new T.InstancedMesh(geo,m,1);q.frustumCulled=false;q.castShadow=q.receiveShadow=true;G.add(q)}G.position.y=-1e4;P.fest.add(G);P.warm={G,n:3}}
function weltNeu(){spalten();bergeNeu();P.envK='';for(const g of ST.values()){world.remove(g);g.traverse(o=>{if(o.isInstancedMesh)o.dispose();else if(o.isMesh)o.geometry.dispose()})}ST=new Map();for(const m of P.dinge.values())world.remove(m);P.dinge.clear();
 if(P.fest)world.remove(P.fest);P.fest=new T.Group();if(WE!=='grotte')P.fest.add(fernBau(),...PIPES.map(pipeBau));aufwaermen();P.lifte=[];if(WA()){wakeFest();world.add(P.fest);return}if(SK){stadtFest();world.add(P.fest);return}if(WE==='grotte'){grotteFest();world.add(P.fest);return}if(WE==='wild'||WE==='form'||PARKS[WE]){world.add(P.fest);return}
 {const p=[],ix=[],c=STRASSE.c,nx=90;for(let i=0;i<=nx;i++){const x=-BERG.rand+i*2*BERG.rand/nx;for(const [e,h] of [[-1,.1],[-.8,.12],[.8,.12],[1,.1]]){const d=c+e*STRASSE.hb;p.push(x,bergY(x,d)+h,-d)}if(i)for(let k=0;k<3;k++){const a=(i-1)*4+k;ix.push(a,a+4,a+1,a+1,a+4,a+5)}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();P.fest.add(mesh(g,new T.MeshStandardMaterial({color:'#6d747e',roughness:.75,side:T.DoubleSide}),0,0,0,false));
  const B=new Bau();for(let x=-174;x<=174;x+=12)for(const e of [-1,1])if(Math.abs(x-4)>16){const d=c+e*(STRASSE.hb+.6);B.add(zyl(.05,.05,1.7,5),mat.pole,x,bergY(x,d)+.7,-d)}for(let x=-174;x<174;x+=4)for(const e of [-1,1]){if(Math.abs(x-4)<17&&e<0)continue;const d=c+e*(STRASSE.hb+.9),s=new T.SphereGeometry(1.3,7,5);s.scale(1.9,.55,.7);B.add(s,mat.snow,x+e,bergY(x,d)+.05,-d)}P.fest.add(B.fertig())}
 {const B=new Bau();for(let d=5860;d<7160;d+=26)for(const s of [-1,1]){const x=s*40,y=bergY(x,d);B.add(zyl(.05,.05,1.8,5),s<0?mat.pole:MM.blau,x,y+.7,-d)}P.fest.add(B.fertig())}
 // Lifte: Gondelbahn in zwei Sektionen von der Talstation bis zum Firn, Sessellift über dem Park, Schlepplift auf dem Gletscher
 P.lifte=[];const lift=(X,A,E,art,abst,hoch)=>{const B=new Bau(),br=art==='gondel'?3.3:art==='sessel'?2.9:1.6,st=art==='schlepp'?90:150,Y=d=>bergY(X,d)+hoch,n=Math.floor((E-A)/st);E=A+n*st;for(let k=0;k<=n;k++){const d=A+k*st;B.add(zyl(art==='schlepp'?.12:.32,art==='schlepp'?.18:.5,hoch+2,8),MM.stahl,X,bergY(X,d)+hoch/2-1,-d);B.add(box(br*2+.8,.35,.45),MM.stahl,X,Y(d)+.35,-d);if(k<n){const e=d+st,l=Math.hypot(st,Y(e)-Y(d));for(const s of [-1,1])B.add(zyl(.045,.045,l,4),mat.gog,X+s*br,(Y(d)+Y(e))/2+.45,-(d+e)/2,Math.PI/2+Math.atan2(Y(e)-Y(d),e-d))}}P.fest.add(B.fertig());
  const T1=art==='gondel'?[[box(2.3,2.1,2.5),0,-3.3,0],[box(.08,2.2,.08),0,-1.1,0]]:art==='sessel'?[[box(2.4,.12,.6),0,-2.2,0],[box(2.4,.7,.1),0,-1.8,.3],[box(.07,2.2,.07),0,-1.1,0]]:[[box(.04,2.6,.04),0,-1.3,0],[box(1,.06,.06),0,-2.6,0]];
  const G=T1.map(q=>{const g=q[0].toNonIndexed();g.translate(q[1],q[2],q[3]);g.deleteAttribute('uv');return g}),N=Math.floor((E-A)*2/abst),im=new T.InstancedMesh(mergeGeometries(G),art==='gondel'?CF[2]:mat.gog,N);im.frustumCulled=false;P.fest.add(im);P.lifte.push({im,N,X,A,L:E-A,br,abst,v:art==='gondel'?6:3,Y:d=>{const q=Math.min(n-1,Math.floor((d-A)/st)),f=(d-A)/st-q;return Y(A+q*st)*(1-f)+Y(A+(q+1)*st)*f+.45}})};
 lift(-150,40,2920,'gondel',95,14);lift(150,2990,7110,'gondel',95,14);lift(128,2960,4090,'sessel',34,10);lift(-185,160,1400,'schlepp',26,6);
 world.add(P.fest)}
// Wakepark: Wasserfläche mit Wellen, Seilbahn mit Masten, See am Ende
function wakeFest(){const us=[];for(let x=-33;x<=33;x+=2.2)us.push(x);const n=us.length,p=[],uv=[],ix=[];let r=0;for(let d=-60;d<=BERG.len+(WE==='aare'?330:60);d+=(OFFEN.an&&OFFEN.W.wstep||2.6),r++)us.forEach((x,i)=>{const u=uferX(d,x),X=x/33*(u+1);p.push(X,OFFEN.an&&OFFEN.W.wasserM?OFFEN.W.wasserM(X,d):wakeY(Math.sign(x)*Math.min(u,Math.abs(X)),d)+.05,-d);uv.push(WE==='aare'?X:x*.82,WE==='aare'||OFFEN.an&&OFFEN.W.surf?-d:d);if(r&&i){const o=r*n+i;ix.push(o-n-1,o-n,o-1,o-n,o,o-1)}});
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();const w=new T.Mesh(g,P.wasM);w.receiveShadow=true;w.frustumCulled=false;P.fest.add(w);
 if(WE==='aare'){aareFest();}else if(!OFFEN.an){
 const B=new Bau();for(let d=20;d<BERG.len-20;d+=80)for(const s of [-1,1]){const u=uferX(d)+1.2,y=bergY(s*u,d);B.add(zyl(.16,.24,12,8),MM.stahl,s*u,y+5.5,-d);B.add(box(u,.22,.22),MM.stahl,s*u/2,grundY(d)+11.3,-d)}
 for(let d=20;d<BERG.len-100;d+=80)for(const x of [-2,2]){const y1=grundY(d)+11,y2=grundY(d+80)+11,l=Math.hypot(80,y2-y1);B.add(zyl(.04,.04,l,4),mat.gog,x,(y1+y2)/2,-(d+40),Math.PI/2+Math.atan2(y2-y1,80))}
 for(let d=30;d<BERG.len;d+=24)for(const s of [-1,1]){const b=new T.SphereGeometry(.34,10,8);B.add(b,s>0?MM.farbe[1]:MM.farbe[0],s*(uferX(d)-2.2),grundY(d)+.12,-d)}P.fest.add(B.fertig())}
 const y=grundY(BERG.len)+.02,e=new T.PlaneGeometry(3000,2600,1,1).rotateX(-Math.PI/2),see=new T.Mesh(e,M('#2f6072',{roughness:.1,metalness:.1,envMapIntensity:1.8}));see.position.set(0,y-.1,-BERG.len-55-1300);if(WE!=='aare')P.fest.add(see)}
// Aare: Kanalbrücke, Kraftwerk, Pont Neuf, Stadtkirche und Obertorturm, Vogelinseli, Schloss Biberstein, Seilwinden. Alles vereinfacht
// Pont Neuf Aarau: fugenloser Betonkörper aus einem Guss. Unterseite = drei grosse und zwei kleine Bögen, längs durchstossen von einer Ellipse; so entstehen die Ausschnitte in den Pfeilern und die Doppelbögen
function pontNeuf(AG,e,y0){const B=new Bau(),m=O_('holz','#cdb98f',{roughness:.92}),m2=O_('beton','#bba97f',{roughness:.95,side:T.DoubleSide}),asph=M('#4a4c50',{roughness:.95}),geh=M('#a99f8c',{roughness:.95});
 const L=59.5,PF=[-51,-22,22,51],BO=[[-59.5,-52.1,5.2],[-49.9,-23.4,7.2],[-20.6,20.6,8.5],[23.4,49.9,7.2],[52.1,59.5,5.2]],deck=x=>10+1.1*(1-(x/L)**2),breit=y=>7.5+1.3*Math.max(0,Math.min(1,y/11));
 const bogen=x=>{for(const [a,b,h] of BO)if(x>a&&x<b){const t=(x-a)/(b-a)*2-1;return .4+(h-.4)*Math.pow(1-Math.pow(Math.abs(t),2.5),.6)}return -3},ell=z=>Math.abs(z)<5?4.6+3.6*Math.sqrt(1-(z/5)**2):-9,unten=(x,z)=>Math.min(deck(x)-.9,Math.max(bogen(x),ell(z)));
 const xs=[];for(let x=-L;x<=L+.01;x+=.7)xs.push(x);for(const [a,b] of BO)for(const q of [a-.02,a+.02,a+.12,b-.12,b-.02,b+.02])if(q>-L&&q<L)xs.push(q);xs.sort((a,b)=>a-b);
 const zs=[-1,-.86,-.72,-.6,-.575,-.565,-.52,-.42,-.28,-.14,0,.14,.28,.42,.52,.565,.575,.6,.72,.86,1];
 const netz=(us,vs,f,dreh)=>{const p=[],ix=[],n=vs.length;us.forEach((u,r)=>vs.forEach((v,i)=>{p.push(...f(u,v));if(r&&i){const o=r*n+i;dreh?ix.push(o-n-1,o-1,o-n,o-n,o-1,o):ix.push(o-n-1,o-n,o-1,o-n,o,o-1)}}));const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);const h=g.toNonIndexed();h.computeVertexNormals();return h};
 B.add(netz(xs,zs,(x,v)=>{const y=unten(x,v*8.7);return[x,y,v*Math.min(8.75,breit(y))]}),m2,0,y0,-e);
 for(const s of [-1,1]){B.add(netz(xs,[0,.25,.5,.75,1],(x,v)=>{const u=unten(x,s*8.7),o=deck(x)+1.1,y=u+(o-u)*v;return[x,y,s*breit(y)]},s<0),m,0,y0,-e);
  B.add(netz(xs,[0,1],(x,v)=>{const o=deck(x)+1.1;return[x,o,s*(breit(o)-.42*(s>0?1-v:v))]}),m,0,y0,-e);B.add(netz(xs,[0,1],(x,v)=>[x,deck(x)+1.1*(s>0?v:1-v),s*(breit(11)-.42)]),m,0,y0,-e);
  B.add(netz(xs,[0,1],(x,v)=>[x,deck(x)+.12,s>0?8.3-3.8*v:-4.5-3.8*v]),geh,0,y0,-e)}
 B.add(netz(xs,[0,1],(x,v)=>[x,deck(x),4.5-9*v]),asph,0,y0,-e);
 // Fuss der Pfeiler unter der Ellipse und breite Sockel im Wasser
 for(const x of PF){B.add(box(2.4,4.2,16),m,x,y0-1.1,-e);if(Math.abs(x)<40){const g=new T.CylinderGeometry(1.9,2.3,3.4,20);g.scale(1,1,4.6);B.add(g,m2,x,y0-1.2,-e)}}
 for(let x=-50;x<=50;x+=20)for(const s of [-1,1]){B.add(zyl(.06,.09,6,7),mat.gog,x,y0+deck(x)+3,-e+s*4.7);B.add(box(.24,.12,.8),LS,x,y0+deck(x)+6,-e+s*4.3)}
 // Widerlager mit Böschungsmauer
 for(const s of [-1,1])B.add(box(9,11.4,17.6),m,s*(L+4.4),y0+5.4,-e);
 const g=B.fertig(),Pv=new T.Group();Pv.position.set(0,0,-e);g.position.z=e;Pv.rotation.y=Math.atan(PSCHIEF);Pv.add(g);AG.add(Pv)}
function aareFest(){const E=d=>AL-d,G=e=>grundY(AL-e),TY=e=>tiefY(AL-e),bY=(xe,e)=>bergY(-xe,AL-e),AG=new T.Group();AG.rotation.y=Math.PI;AG.position.z=-AL;P.fest.add(AG);const F=(c,o)=>M(c,Object.assign({roughness:.85},o||{})),stein=F('#c9bfa9'),putz=F('#efe8d8'),dach=F('#8a4a34'),beton=O_('beton','#cdbfa6',{roughness:.85}),fen=F('#2b3440',{roughness:.3}),gitter=F('#5d6b5a',{roughness:.6}),B=new Bau();
 const giebel=(w,h,l,m,x,y,z,ry)=>{const s=new T.Shape();s.moveTo(-w/2,0);s.lineTo(w/2,0);s.lineTo(0,h);s.closePath();const g=new T.ExtrudeGeometry(s,{depth:l,bevelEnabled:false});g.translate(0,0,-l/2);B.add(g,m,x,y,z,0,ry||0,0)};
 // Bogenbrücke: Seitenansicht als Fläche mit Bogenöffnungen, quer über den Fluss
 const bruecke=(d,breit,X0,X1,oben,dick,boegen,m)=>{const y=G(d),s=new T.Shape();s.moveTo(X0,-3);s.lineTo(X1,-3);s.lineTo(X1,oben);s.lineTo(X0,oben);s.closePath();for(const [a,b,h] of boegen){const p=new T.Path();p.moveTo(a,-3);p.lineTo(a,.6);const n=18;for(let i=1;i<n;i++){const t=i/n;p.lineTo(a+(b-a)*t,.6+(h-.6)*Math.pow(Math.sin(Math.PI*t),.62))}p.lineTo(b,.6);p.lineTo(b,-3);p.closePath();s.holes.push(p)}const g=new T.ExtrudeGeometry(s,{depth:breit,bevelEnabled:false,curveSegments:4});g.translate(0,0,-breit/2);B.add(g,m,0,y,-d);for(const q of [-1,1]){B.add(box(X1-X0,1,.35),m,(X0+X1)/2,y+oben+.5,-d+q*(breit/2-.2));for(let x=X0+8;x<X1;x+=16){B.add(zyl(.06,.08,5,6),mat.gog,x,y+oben+3,-d+q*(breit/2-.6));B.add(box(.7,.12,.24),LS,x,y+oben+5.4,-d+q*(breit/2-.9))}}};
 // Kanalsteg: hier steht die Winde des Homespots
 // Flache Fussgängerbrücke nach Neros Beschreibung (26.12.2026): Gehplatte auf zwei Längsträgern, Geländer mit Stäben, ein Mittelpfeiler im Kanal
 const steg=(e,x0,x1,st)=>{const y=G(e),H=STEGH,L=x1-x0,c=(x0+x1)/2,m=F('#7d858c',{roughness:.5,metalness:.35});B.add(box(L,.26,3.2),beton,c,y+H-.13,-e);for(const q of [-1,1])B.add(box(L,.8,.3),m,c,y+H-.66,-e+q*1.15);for(let x=x0+1;x<x1;x+=4)B.add(box(.2,.5,2.2),m,x,y+H-.6,-e);
  for(const q of [-1,1]){B.add(box(L,.08,.08),m,c,y+H+1.1,-e+q*1.5);B.add(box(L,.05,.05),m,c,y+H+.55,-e+q*1.5);for(let x=x0;x<=x1;x+=2)B.add(box(.06,1.1,.06),m,x,y+H+.55,-e+q*1.5)}
  B.add(box(1.1,H+2,3.6),beton,0,y+(H-4)/2,-e);for(const q of [-1,1])B.add(zyl(.55,.55,H+2,12),beton,0,y+(H-4)/2,-e+q*1.8);B.add(box(1.7,.4,4.6),beton,0,y+H-1.2,-e);
  B.add(box(.9,H+1.5,2.8),beton,st,y+H/2-1.2,-e);for(const x of [x0-1.5,x1+1.5])B.add(box(3.4,H+2.5,4.6),beton,x,y+H/2-1.3,-e)};
 steg(E(HSTEG),-24,54,23.5);steg(E(STEG),-29,45,25);
 // Brücke beim Kraftwerk
 {const e=E(KWBR);bruecke(e,6,-52,62,7.4,1.2,[[-42,-15,6.1],[-13,14,6.1],[16,46,6.1]],beton)}
 // Kraftwerk Aarau: Maschinenhaus quer über den Kanal. Davor steht das Oberwasser, dahinter liegt die Aare fast sechs Meter tiefer
 {const e=E(KW),o=G(e-9),u=TY(e+9);B.add(box(104,o+13-u+2,18),putz,4,(o+13+u-2)/2,-e);giebel(20,5.5,106,dach,4,o+13,-e,Math.PI/2);for(const q of [-1,1])for(let i=0;i<14;i++)B.add(box(3,6.5,.3),fen,-41.5+i*7,o+6.5,-e+q*9.05);
  for(let i=0;i<6;i++){const g=new T.CylinderGeometry(3.1,3.1,.4,14,1,false,0,Math.PI);g.rotateX(Math.PI/2);B.add(g,fen,-36+i*14.5,u+.2,-e-9.1);B.add(box(6.2,1.2,.4),fen,-36+i*14.5,u-.35,-e-9.1)}
  for(const q of [-1,1]){const w=schild(0,15,2.2);w.position.set(4,o+10.2,-e+q*9.25);if(q<0)w.rotation.y=Math.PI;AG.add(w)}B.add(zyl(.9,1.2,24,14),stein,-38,o+14,-e+3);
  // Wehr zur alten Aare: Pfeiler mit Steg
  for(let i=0;i<5;i++)B.add(box(2.2,9,10),beton,66+i*13,u+3.5,-e);B.add(box(60,1,4),beton,92,u+8.4,-e)}
 pontNeuf(AG,E(PONT),G(E(PONT)));
 // Zurlindensteg: schlanker Fussgängersteg auf zwei Stützen
 {const e=E(ZURL),y=G(e),m=F('#8b9298',{roughness:.5,metalness:.4});B.add(box(122,.5,3.4),m,2,y+6.4,-e);for(const q of [-1,1]){B.add(box(122,.08,.08),m,2,y+7.75,-e+q*1.6);for(let x=-58;x<=62;x+=3)B.add(box(.06,1.1,.06),m,x,y+7.2,-e+q*1.6)}for(const x of [-26,26]){B.add(zyl(.8,.9,8.6,14),beton,x,y+2,-e);B.add(box(3,.7,3.2),beton,x,y+5.9,-e)}for(const x of [-60,64])B.add(box(5,8,5),beton,x,y+2.6,-e)}
 // Inseli: Voliere, ein achteckiges Vogelhaus aus Gitter
 {const e=E(1152),x=80,y=bY(x,e);B.add(zyl(5.2,5.2,4.2,8),gitter,x,y+2.1,-e);B.add(new T.ConeGeometry(6.2,2.6,8),dach,x,y+5.5,-e);B.add(box(7,3.4,5),putz,x+8,y+1.7,-e+1);giebel(6,1.8,7.6,dach,x+8,y+3.4,-e+1,Math.PI/2)}
 // Stadtkirche: Schiff und hoher Turm mit spitzem Helm
 {const e=2177,x=299,y=bY(x,e);B.add(box(13,14,32),putz,x,y+5,-e);giebel(15,9,33,dach,x,y+12,-e);for(let i=0;i<5;i++)B.add(box(.3,6.5,1.5),fen,x-6.6,y+7,-e-12+i*6);B.add(box(8,30,8),putz,x-1,y+14,-e+20);for(const s of [-1,1])for(const q of [-1.6,1.6])B.add(box(.2,3.6,1.3),fen,x-1+s*4.02,y+24,-e+20+q);B.add(box(.2,2.6,2.6),MM.weiss,x-5.1,y+19.5,-e+20);giebel(8.6,5,8.4,dach,x-1,y+29,-e+20);B.add(new T.ConeGeometry(3.4,15,4),dach,x-1,y+38,-e+20,0,Math.PI/4);B.add(zyl(.07,.07,3,5),mat.gold,x-1,y+46.5,-e+20)}
 // Oberer Turm: schlanker Torturm mit steilem Dach
 {const e=2321,x=418,y=bY(x,e);B.add(box(9.5,44,9.5),stein,x,y+20,-e);for(let i=0;i<5;i++)B.add(box(.2,2,1),fen,x-4.8,y+10+i*7,-e);B.add(box(.2,4.6,4.6),MM.weiss,x-4.85,y+36,-e);B.add(new T.ConeGeometry(7.6,13,4),dach,x,y+48.5,-e,0,Math.PI/4);B.add(box(1.6,3.4,1.6),putz,x,y+55.5,-e);B.add(new T.ConeGeometry(1.4,3.6,4),dach,x,y+59,-e,0,Math.PI/4)}
 // Schlössli: gedrungener Wohnturm über dem Ufer
 {const e=2425,x=165,y=bY(x,e);B.add(box(12,17,15),stein,x,y+7.5,-e);for(let i=0;i<3;i++)for(const q of [-4,0,4])B.add(box(.2,1.6,1.1),fen,x-6.05,y+5+i*4,-e+q);B.add(new T.ConeGeometry(11,9,4),dach,x,y+20.5,-e,0,Math.PI/4);B.add(box(9,6,8),putz,x+9,y+2.5,-e+2);giebel(8.6,3.4,9.6,dach,x+9,y+5.5,-e+2,Math.PI/2)}
 AG.add(B.fertig());
 // Echte Häuser von Aarau (aarekarte.js): Grundriss hochgezogen, Schrägdach als Walm zur Mitte, Flachdach eben. In Stücken von 200 m, damit nur gezeichnet wird, was im Bild ist
 if(typeof AKH!=='undefined'){const ST={},WAND=['#efe8d8','#e6dcc6','#d9cdb4','#f3efe6','#cfc4ae','#e9d9c0','#d2d6d8','#c8b79c'].map(c=>new T.Color(c)),ZIEGEL=['#8a4a34','#7a4030','#96553a','#6e3a2c'].map(c=>new T.Color(c)),GRAU=['#8d9296','#7c8286','#9a9c98'].map(c=>new T.Color(c)),hm=new T.MeshStandardMaterial({vertexColors:true,roughness:.9,side:T.DoubleSide});
  AKH.forEach((h,n)=>{const P=[];for(let i=2;i<h.length;i+=2)P.push([h[i]/2,h[i+1]/2]);let cx=0,ce=0,lo=1e9,hi=-1e9;for(const p of P){cx+=p[0]/P.length;ce+=p[1]/P.length;const y=bY(p[0],p[1]);lo=Math.min(lo,y);hi=Math.max(hi,y)}
   const k=Math.floor(ce/200),S=ST[k]||(ST[k]={p:[],c:[]}),schraeg=h[1]&1,alt=h[1]&2,w=WAND[(n*7+(alt?3:0))%WAND.length],dc=schraeg?ZIEGEL[n%ZIEGEL.length]:GRAU[n%GRAU.length],y0=lo-.6,dh=schraeg?Math.min(3.2,h[0]*.3):0,y1=hi+h[0]-dh,sock=w.clone().multiplyScalar(.78);
   const V=(x,y,e,c)=>{S.p.push(x,y,-e);S.c.push(c.r,c.g,c.b)};
   P.forEach((a,i)=>{const b=P[(i+1)%P.length];V(a[0],y0,a[1],sock);V(b[0],y0,b[1],sock);V(b[0],y1,b[1],w);V(a[0],y0,a[1],sock);V(b[0],y1,b[1],w);V(a[0],y1,a[1],w);if(schraeg){V(a[0],y1,a[1],dc);V(b[0],y1,b[1],dc);V(cx,y1+dh,ce,dc)}});
   if(!schraeg){const tr=T.ShapeUtils.triangulateShape(P.map(p=>new T.Vector2(p[0],p[1])),[]);for(const t of tr)for(const i of t)V(P[i][0],y1,P[i][1],dc)}});
  for(const k in ST){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(ST[k].p,3));g.setAttribute('color',new T.Float32BufferAttribute(ST[k].c,3));g.computeVertexNormals();g.computeBoundingSphere();const m=new T.Mesh(g,hm);m.receiveShadow=true;AG.add(m)}}
 // Wasser hinter den Landstreifen: alte Aare rechts, Kanalarm hinter der Zurlindeninsel links
 for(const sd of [-1,1]){const p=[],uv=[],ix=[];let n=0,vor=false;for(let e=-330;e<=AL+62;e+=6){const b=bandE(e,sd),d=AL-e;if(!b){vor=false;continue}const y=(bandOben(e,sd)?grundY(d):tiefY(d))+.04;for(const a of [b[0]-1.5,(b[0]+b[1])/2,b[1]+1.5]){p.push(-sd*a,y,-d);uv.push(-sd*a,-d)}if(vor){const o=n*3;for(const k of [0,1]){const A=o-3+k,C=o+k;sd>0?ix.push(A,A+1,C,A+1,C+1,C):ix.push(A,C,A+1,A+1,C,C+1)}}n++;vor=true}
  if(n>1){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();const w=new T.Mesh(g,P.wasM);w.receiveShadow=true;w.frustumCulled=false;P.fest.add(w)}}
 // Seilwinden: Rahmen, Motor und Trommel
 for(const [x,d] of WINDEN){const W=new Bau(),y=x?bergY(x,d)+.05:grundY(d)+STEGH+.02;W.add(box(1.5,.12,2.2),mat.gog,0,.1,0);for(const s of [-.6,.6]){W.add(box(.1,1.5,.1),MM.farbe[1],s,.8,.7);W.add(box(.1,.1,1.7),MM.farbe[1],s,1.45,0)}W.add(zyl(.5,.5,.12,22),MM.stahl,-.42,1.25,.3,0,0,Math.PI/2);W.add(zyl(.5,.5,.12,22),MM.stahl,.42,1.25,.3,0,0,Math.PI/2);W.add(zyl(.36,.36,.8,18),MM.weiss,0,1.25,.3,0,0,Math.PI/2);W.add(box(.8,.7,.8),MM.farbe[0],0,.6,-.6);W.add(zyl(.09,.09,.6,8),MM.stahl,.5,1,-.8);const g=W.fertig();g.scale.setScalar(1.25);g.position.set(x,y,-d);P.fest.add(g)}}
// Das Zugseil: von den Händen schräg nach vorn hinauf zur Seilbahn
let seilM=null;function seilBild(R,f,mm){const an=WA()&&!f&&R.d<BERG.len;if(!seilM){if(!an)return;seilM=new T.Mesh(new T.CylinderGeometry(.022,.022,1,5).rotateX(Math.PI/2),M('#f4efe2',{roughness:.6}));seilM.frustumCulled=false;scene.add(seilM)}seilM.visible=an&&!(OFFEN.an&&OFFEN.W.ohneSeil);if(!seilM.visible)return;if(!an)return;const a=new T.Vector3(R.x+.15,R.y+1.15,-R.d-.45);if(mm){foxP.updateMatrixWorld(true);P.mensch.griff.getWorldPosition(a)}const w=WE==='aare'?windeBei(R.d):null;if(WE==='aare'&&!w){seilM.visible=false;return}if(!mm&&P.foxGriff&&P.foxGriff.visible){foxP.updateMatrixWorld(true);P.foxGriff.getWorldPosition(a)}else if(!mm&&P.pawF)P.pawF.getWorldPosition(a);const b=w?new T.Vector3(w[0],grundY(w[1])+(w[0]?2.4:STEGH+1.5),-w[1]):new T.Vector3(R.x*.25,grundY(R.d+17)+10.8,-R.d-17);seilM.position.lerpVectors(a,b,.5);seilM.scale.z=a.distanceTo(b);seilM.lookAt(b)}
// Kristallgrotte: Gewölbe, leuchtende Kristalle an den Wänden, Licht am Ende
const KRM=[['#59d8ff','#1fa8ff'],['#c08bff','#8a3cff'],['#7dffd8','#18c99a']].map(q=>M(q[0],{roughness:.15,metalness:.05,emissive:q[1],emissiveIntensity:1.9})),KRG=(()=>{const g=new T.CylinderGeometry(.0,.34,1.5,6,1);g.translate(0,1.05,0);const h=new T.CylinderGeometry(.34,.18,.35,6,1);h.translate(0,.13,0);const m=mergeGeometries([g.toNonIndexed(),h.toNonIndexed()]);m.computeVertexNormals();return m})();
function grotteFest(){const L=BERG.len+40,nx=22,p=[],c=[],ix=[];let r=0;for(let d=-40;d<=L;d+=6,r++)for(let i=0;i<=nx;i++){const a=Math.PI*i/nx,x=-19*Math.cos(a),n=vnoise(i*.9+3,d/7)-.5,y=grundY(d)+3.2+13.5*Math.sin(a)+n*3.4;p.push(x*(1+n*.12),y,-d);const v=.5+.6*vnoise(i*.7,d/11);c.push(.16*v,.34*v,.6*v);if(r&&i){const o=r*(nx+1)+i;ix.push(o-nx-2,o-1,o-nx-1,o-nx-1,o-1,o)}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.setIndex(ix);const q=g.toNonIndexed();q.computeVertexNormals();const m=new T.Mesh(q,new T.MeshStandardMaterial({vertexColors:true,roughness:.35,metalness:.1,side:T.DoubleSide,flatShading:true}));m.frustumCulled=false;P.fest.add(m);
 const o=new T.Object3D();KRM.forEach((mt,k)=>{const N=150,im=new T.InstancedMesh(KRG,mt,N);im.frustumCulled=false;for(let i=0;i<N;i++){const s=(i%2?1:-1),d=10+rnd(i*7+k*991)*(L-60),w=rnd(i*13+k*77),oben=w>.72;if(oben){const a=.5+rnd(i+k*31)*2.1;o.position.set(-17.6*Math.cos(a),grundY(d)+3+12.4*Math.sin(a),-d);o.rotation.set(0,0,Math.PI+(a-Math.PI/2)*-1)}else{const x=s*(12.6+w*5);o.position.set(x,bergY(Math.sign(x)*Math.min(Math.abs(x),15.5),d)-.2,-d);o.rotation.set((rnd(i+9)-.5)*.5,w*6,s*(.35+.4*w))}o.scale.setScalar(.7+rnd(i*3+k)*1.9);o.updateMatrix();im.setMatrixAt(i,o.matrix)}P.fest.add(im)});
 const e=new T.Mesh(new T.CircleGeometry(21,32),new T.MeshBasicMaterial({color:new T.Color(1.6,2.1,2.4),fog:false}));e.position.set(0,grundY(L-8)+4,-(L-8));P.fest.add(e)}
// Eingang zum Geheimgang: Felsbogen im Schnee, innen dunkel mit blauem Schimmer
const TUD=new T.MeshBasicMaterial({color:'#030a14'}),TUG=new T.MeshBasicMaterial({color:new T.Color(.25,.9,1.6),transparent:true,opacity:.85});
function tunnelBild(o){const g=new T.Group(),y0=bergY(o.x,o.d);for(let i=0;i<11;i++){const a=Math.PI*i/10,r=rockMesh(i*5+o.i0,1.5+.35*rnd(i+3));r.position.set(-4.3*Math.cos(a),-.3+4.3*Math.sin(a),-.6);r.rotation.y=i*1.3;g.add(r)}
 const d=new T.Mesh(new T.CircleGeometry(4,24,0,Math.PI),TUD);d.position.set(0,-.5,-.9);g.add(d);const e=new T.Mesh(new T.RingGeometry(3,3.35,28,1,0,Math.PI),TUG);e.position.set(0,-.4,-.8);g.add(e);const h=new T.Mesh(new T.SphereGeometry(6.4,16,8,0,6.3,0,1.5),SK?BET2:mat.snow);h.position.set(0,-1.6,-7.4);h.castShadow=true;g.add(h);
 for(const s of [-1,1]){const k=new T.Mesh(KRG,KRM[0]);k.position.set(s*5.4,-.1,1);k.rotation.z=-s*.3;k.scale.setScalar(1.1);g.add(k)}return g}
// Stadt: Wasser im Überlauf und der See am Ende
function stadtFest(){const us=[];for(let x=-27;x<=27;x+=3)us.push(x);const p=[],uv=[],ix=[];let r=0;for(let d=2949;d<=3564;d+=3,r++)us.forEach((x,i)=>{p.push(x,grundY(d)-1.55,-d);uv.push(x,d);if(r&&i){const n=us.length,o=r*n+i;ix.push(o-n-1,o-n,o-1,o-n,o,o-1)}});const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();const w=new T.Mesh(g,P.wasM);w.receiveShadow=true;P.fest.add(w);
 const y=grundY(3690),e=new T.PlaneGeometry(3000,2600,1,1).rotateX(-Math.PI/2);{const q=e.attributes.uv;for(let i=0;i<q.count;i++)q.setXY(i,40+i*0,0)}const see=new T.Mesh(e,M('#3f5f7c',{roughness:.12,metalness:.1,envMapIntensity:1.8}));see.position.set(0,y,-3690-1300);P.fest.add(see)}
// Variante 10: Gelände als Kacheln rund um den Fahrer (statt Streifen talwärts), die Welt liegt als Gruppe gedreht im Bild
let TKX=null;
function weltO(d,x,t){const W=OFFEN.W,N=Math.max(1,(W.kacheln||2)-(QL.lv>=3?1:0)),kd=Math.floor(d/CL),kx=Math.floor(x/CL),G=W.grenze,sm=W.saum||60,sv=COLX;let neu=0;const max=ST.size<4?99:2;
 for(let r=0;r<=N&&neu<max;r++)for(let a=-r;a<=r&&neu<max;a++)for(let b=-r;b<=r&&neu<max;b++){if(Math.max(Math.abs(a),Math.abs(b))!==r)continue;const i=kd+a,j=kx+b,key=i+','+j;if(ST.has(key))continue;
   if((i+1)*CL<G[2]-sm||i*CL>G[3]+sm||(j+1)*CL<G[0]-sm||j*CL>G[1]+sm)continue;
   COLX=[];for(let q=0;q<=CR;q++)COLX.push(j*CL+q*CL/CR);TKX=j;let g;OFFEN.grob=W.ramp?1:0;try{g=stueck(i)}finally{OFFEN.grob=0;TKX=null;COLX=sv}g.userData.ki=i;g.userData.kj=j;ST.set(key,g);neu++}
 for(const [k,g] of ST){const a=Math.abs(g.userData.ki-kd),b=Math.abs(g.userData.kj-kx);if(a>N||b>N){world.remove(g);g.traverse(o=>{if(o.isInstancedMesh)o.dispose();else if(o.isMesh)o.geometry.dispose()});ST.delete(k)}else{g.visible=true;const n=a<=1&&b<=1&&QL.lv<4;g.userData.nah.visible=n;g.userData.fern.visible=!n}}
 WU.t.value=t;P.himmel.position.set(x,cam.position.y,-d);P.himmel.material.uniforms.t.value=t;P.rg.position.set(x*.9,cam.position.y-150,-d);P.rgS.position.set(x*.9,cam.position.y-60,-d);licht(W.lichtD===undefined?d:W.lichtD)}
function weltLage(){if(OFFEN.an){world.rotation.y=OFFEN.th;world.position.set(-(OFFEN.ax*OFFEN.c-OFFEN.ad*OFFEN.s),0,OFFEN.ax*OFFEN.s+OFFEN.ad*OFFEN.c)}else if(world.rotation.y||world.position.x||world.position.z){world.rotation.y=0;world.position.set(0,0,0)}}
// Motocross: eine einfache Maschine statt des Bretts, der Fahrer schaut nach vorn
function motoBau(){const g=new T.Group(),sw=M('#16181c',{roughness:.9}),rt=M('#d8321e',{roughness:.45,metalness:.2}),st=MM.stahl,ad=(geo,m,x,y,z,rx)=>{const q=new T.Mesh(geo,m);q.position.set(x,y,z);if(rx)q.rotation.x=rx;q.castShadow=true;g.add(q);return q};
 for(const z of [-.72,.68]){ad(new T.TorusGeometry(.3,.085,8,18).rotateY(Math.PI/2),sw,0,.38,z);ad(new T.CylinderGeometry(.21,.21,.05,12).rotateZ(Math.PI/2),st,0,.38,z)}
 ad(new T.BoxGeometry(.2,.26,.62),rt,0,.74,-.08);ad(new T.BoxGeometry(.22,.1,.6),sw,0,.9,.22);ad(new T.BoxGeometry(.26,.3,.36),st,0,.5,-.02);
 ad(new T.CylinderGeometry(.035,.035,.74,6),st,0,.68,-.6,-.42);ad(new T.CylinderGeometry(.03,.03,.7,6).rotateZ(Math.PI/2),st,0,1.04,-.46);ad(new T.BoxGeometry(.3,.05,.34),rt,0,.74,-.74);
 ad(new T.BoxGeometry(.07,.07,.62),st,0,.45,.4,.12);ad(new T.BoxGeometry(.24,.05,.4),rt,0,.8,.62,-.25);ad(new T.BoxGeometry(.5,.04,.12),st,0,.36,.02);return g}
// Modelle aus Blender (28.12.2026, Detail-Durchgang): jedes Modell wird einmal geladen und dann geklont. Bis es da ist, steht die alte einfache Form
const MODELL={};function modell(name,alt){const g=new T.Group();if(alt)g.add(alt);const use=m=>{const c=m.clone(true);if(alt)alt.visible=false;g.add(c)},q=MODELL[name]||(MODELL[name]={m:null,w:[]});
 if(q.m)use(q.m);else{q.w.push(use);if(!q.l){q.l=1;new GLTFLoader().load(name+'.glb?v='+encodeURIComponent(window.STAND||''),r=>{q.m=r.scene;if(/^(csg|gondel|sessel)$/.test(name))stoffModell(r.scene,name!=='csg');r.scene.traverse(o=>{if(o.isMesh){o.castShadow=true;if(o.material&&o.material.transparent)o.material.depthWrite=false}});for(const f of q.w)f(q.m);q.w=[]})}}return g}
// ---- Stadt-Bausatz (Runde 49): jedes Modell wird zu höchstens zwei Netzen verschmolzen (matt mit Punktfarben, Glas) und als Serie gezeichnet ----
const SERIE={},SMAT={matt:new T.MeshStandardMaterial({vertexColors:true,roughness:.82}),glas:new T.MeshStandardMaterial({vertexColors:true,roughness:.08,metalness:.65})};
// Oberflächen der Bausatz-Modelle (Runde 51): gerechnet statt als Bilddatei. Jeder Punkt trägt seine Stoffart (aM): 1 Holz, 2 Backstein, 3 Putz und Beton, 4 Schnee, 5 Ziegeldach, 6 Naturstein. Gerechnet wird in Metern am Modell selbst
const STOFF=n=>/^Putz/.test(n)?3:/^Holz/.test(n)?1:/^Backstein/.test(n)?2:/^(Weiss|Beton|Grau)/.test(n)?3:/^Schnee/.test(n)?4:/^Ziegeldach/.test(n)?5:/^Stein/.test(n)?6:/^Warm/.test(n)?7:0,SNA={value:0};
SMAT.matt.onBeforeCompile=q=>{q.uniforms.sNa=SNA;q.vertexShader=q.vertexShader.replace('#include <common>','#include <common>\nattribute float aM;varying float vM;varying vec3 vL;varying vec3 vLn;').replace('#include <begin_vertex>','#include <begin_vertex>\nvM=aM;vL=position;vLn=normal;');
 q.fragmentShader=q.fragmentShader.replace('#include <common>','#include <common>\nvarying float vM;varying vec3 vL;varying vec3 vLn;float s_r=0.;'+RAUSCH).replace('#include <color_fragment>',`#include <color_fragment>
{vec3 a=abs(vLn);vec2 p=a.y>.6?vL.xz:a.x>a.z?vL.zy:vL.xy;float d=length(vViewPosition),na=1.-smoothstep(14.,70.,d),fl=o_f(p*.35+vL.y*.1);int m=int(vM+.5);vec3 c=diffuseColor.rgb;
 if(m==1){vec2 b=vec2(p.x*.5,p.y/.19);float r=o_h(vec2(floor(b.y),3.)),k=abs(fract(b.y)-.5);c*=.8+.34*r;c*=1.-.5*smoothstep(.42,.5,k)*na;c*=.86+.28*o_n(vec2(p.x*2.2+r*40.,p.y*38.))*na+.14*(1.-na);}
 else if(m==2){vec2 b=p/vec2(.26,.085);b.x+=step(1.,mod(b.y,2.))*.5;vec2 f=abs(fract(b)-.5);float w=smoothstep(.12,.5,fwidth(b.x)+fwidth(b.y)),fu=max(smoothstep(.45,.48,f.x),smoothstep(.38,.44,f.y))*(1.-w);c*=mix(.72+.5*o_h(floor(b)),.96,w);c=mix(c,vec3(.46,.42,.37),fu*.75);}
 else if(m==3){c*=.9+.2*fl;c*=.95+.1*o_n(p*21.)*na;c*=1.-.16*smoothstep(.55,.8,o_n(vec2(p.x*1.7,p.y*.16)))*step(a.y,.6);}
 else if(m==4){c*=.94+.1*fl;c=mix(c,c*vec3(.86,.92,1.03),smoothstep(.45,.7,o_n(p*1.3))*.5);s_r=.1;}
 else if(m==5){vec2 b=vec2(vL.x/.24,vL.y/.2);b.x+=step(1.,mod(b.y,2.))*.5;vec2 f=fract(b);float w=smoothstep(.2,.7,fwidth(b.x)+fwidth(b.y));c*=mix((.72+.42*o_h(floor(b)))*(.7+.4*smoothstep(0.,.45,f.y)),.95,w);}
 else if(m==6){vec2 b=p/vec2(.62,.34);b.x+=.5*step(1.,mod(b.y,2.))+.3*o_h(vec2(floor(b.y),1.));vec2 f=abs(fract(b)-.5);float w=smoothstep(.15,.5,fwidth(b.x)+fwidth(b.y));c*=mix(.66+.6*o_h(floor(b)),.96,w);c*=1.-.45*max(smoothstep(.44,.49,f.x),smoothstep(.4,.48,f.y))*(1.-w);}
 else if(m==8){c*=.93+.12*fl;c*=1.-.14*smoothstep(.55,.85,o_n(vec2(p.x*7.,p.y*.8)))*na;s_r=-.42+.25*smoothstep(.5,.8,fl);}
 else if(m==9){vec2 b=p*vec2(46.,46.);c*=1.+.5*sin(b.x)*sin(b.y)*(1.-smoothstep(.3,1.2,fwidth(b.x)+fwidth(b.y)));vec2 f=abs(fract(p/.16)-.5);c*=1.-.35*smoothstep(.44,.5,max(f.x,f.y))*na;}
 if(m!=4&&m!=0&&m<8)c*=.76+.24*smoothstep(-.2,2.2,vL.y);diffuseColor.rgb=c;}`).replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\nif(vM>6.5&&vM<7.5)totalEmissiveRadiance+=vec3(1.,.8,.5)*1.8*sNa;').replace('uniform vec3 emissive;','uniform vec3 emissive;uniform float sNa;').replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=clamp(roughnessFactor+s_r,.05,1.);')};
// Fenster leuchten am Abend und in der Nacht: jedes dritte bis zweite Zimmer, je Haus anders
SMAT.glas.onBeforeCompile=q=>{q.uniforms.sNa=SNA;q.vertexShader=q.vertexShader.replace('#include <common>','#include <common>\nattribute float aW;varying float vW;varying float vH;').replace('#include <begin_vertex>','#include <begin_vertex>\nvW=aW;\n#ifdef USE_INSTANCING\nvH=fract(instanceMatrix[3].x*.137+instanceMatrix[3].z*.071);\n#else\nvH=0.;\n#endif');
 q.fragmentShader=q.fragmentShader.replace('#include <common>','#include <common>\nvarying float vW;varying float vH;uniform float sNa;'+RAUSCH).replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
if(sNa>.01){float z=fract(floor(vW+.5)*.3819+vH*7.31);totalEmissiveRadiance+=vec3(1.,.58,.22)*step(.5,z)*(.7+1.1*fract(z*7.))*sNa;}`)};
function fensterNr(g){const N=g.attributes.position.count,w=new Float32Array(N);{// zusammenhängende Scheiben finden: Dreiecke, die Ecken teilen, gehören zum selben Fenster
   const po=g.attributes.position,E_=new Map(),el=[],wz=i=>{while(el[i]!==i)i=el[i]=el[el[i]];return i};for(let t=0;t<N;t+=3){el[t]=t;for(let v=t;v<t+3;v++){const k=po.getX(v).toFixed(2)+','+po.getY(v).toFixed(2)+','+po.getZ(v).toFixed(2),f=E_.get(k);if(f===undefined)E_.set(k,t);else el[wz(f)]=wz(t)}}const nr=new Map();for(let t=0;t<N;t+=3){const r=wz(t);if(!nr.has(r))nr.set(r,nr.size);w[t]=w[t+1]=w[t+2]=nr.get(r)}}return w}
// Runde 53: auch die älteren Modelle (Crap Sogn Gion, Gondel, Sessel) bekommen diese Stoffe. Lack und Stahl der Bahnen = 8, Polster = 9
function stoffModell(sz,bahn){sz.traverse(o=>{if(!o.isMesh||o.material.transparent)return;const n=o.material.name;let g=o.geometry;if(g.index)g=g.toNonIndexed();const N=g.attributes.position.count,c=o.material.color,a=new Float32Array(N*3);for(let i=0;i<N;i++){a[i*3]=c.r;a[i*3+1]=c.g;a[i*3+2]=c.b}g.setAttribute('color',new T.BufferAttribute(a,3));
 if(/^Glas/.test(n)){g.setAttribute('aW',new T.BufferAttribute(fensterNr(g),1));o.material=SMAT.glas}else{const m=/^Polster/.test(n)?9:/^Schnee/.test(n)?4:/^Stahl/.test(n)||bahn?8:STOFF(n);g.setAttribute('aM',new T.BufferAttribute(new Float32Array(N).fill(m),1));o.material=SMAT.matt;o.receiveShadow=true}o.geometry=g})}
function serie(key){if(SERIE[key])return SERIE[key];const [n,ak]=key.split('|'),q=SERIE[key]={g:null};if(EIGEN[n]){q.g={matt:eigenG(n,+ak||0)};return q}if(n==='strich'){const g=new T.BoxGeometry(.14,.03,3.2).toNonIndexed();g.translate(0,.03,0);g.deleteAttribute('uv');g.setAttribute('color',new T.Float32BufferAttribute(new Float32Array(g.attributes.position.count*3).fill(.75),3));g.setAttribute('aM',new T.BufferAttribute(new Float32Array(g.attributes.position.count),1));q.g={matt:g};return q}
 new GLTFLoader().load(n+'.glb?v='+encodeURIComponent(window.STAND||''),r=>{const L={matt:[],glas:[]};r.scene.updateMatrixWorld(true);r.scene.traverse(o=>{if(!o.isMesh)return;let g=o.geometry.clone();if(g.index)g=g.toNonIndexed();g.applyMatrix4(o.matrixWorld);for(const k of Object.keys(g.attributes))if(k!=='position'&&k!=='normal')g.deleteAttribute(k);const c=ak&&ak!=='schnee'&&/^Akzent/.test(o.material.name)?new T.Color(ak):o.material.color,N=g.attributes.position.count,a=new Float32Array(N*3);for(let i=0;i<N;i++){a[i*3]=c.r;a[i*3+1]=c.g;a[i*3+2]=c.b}g.setAttribute('color',new T.BufferAttribute(a,3));if(/^Glas/.test(o.material.name)){g.setAttribute('aW',new T.BufferAttribute(fensterNr(g),1))}else g.setAttribute('aM',new T.BufferAttribute(new Float32Array(N).fill(STOFF(o.material.name)),1));if(ak==='schnee'&&!/^Glas/.test(o.material.name)){const no=g.attributes.normal,q=g.attributes.aM,cl=g.attributes.color,po=g.attributes.position;for(let i=0;i<N;i++)if(no.getY(i)>.45&&po.getY(i)>1.2){cl.setXYZ(i,.93,.955,.99);q.setX(i,4)}}L[/^Glas/.test(o.material.name)?'glas':'matt'].push(g)});q.g={};for(const k of ['matt','glas'])if(L[k].length)q.g[k]=mergeGeometries(L[k])});return q}
const GROSS={wohnblock:1,ladenhaus:1,altbau:1,hochhaus:1,strich:1},AKZ={bergstation:1,liftstation:1,pistenfahrzeug:1},WEIT={wohnblock:900,ladenhaus:900,altbau:900,hochhaus:1500,bergstation:900,rundhaus:900,holzhaus:900,liftstation:420,liftmast:340,maiensaess:420,strich:200,netz:260,person:150,stadtbaum:260,saeule:220,boot:220,steg:240,schirm:200,brocken:260,schneekanone:260,pistenfahrzeug:320,holzstoss:200,auto:230,lieferwagen:230};
function stadtSerien(){const W_=OFFEN.an?OFFEN.W:{moebel:kulisse()},WX=OFFEN.an?OFFEN.px:S?S.x:0,WD=OFFEN.an?OFFEN.pd:S?S.d:0,L=W_&&W_.moebel,V=W_&&W_.verkehr;if(P.stW!==L){for(const m of P.stM||[]){world.remove(m);m.dispose()}P.stM=[];P.stF=[];P.stO=null;P.stW=L;if(L){P.stO={};for(const o of L){const k=o.m+(AKZ[o.m]?'|'+(o.f||'#d8321e'):o.schnee?'|schnee':o.v!==undefined?'|'+o.v:'');(P.stO[k]=P.stO[k]||[]).push(o)}P.stN=[];P.stX=null}}
 if(!L||!L.length)return;const q=new T.Quaternion(),Y=new T.Vector3(0,1,0),m4=new T.Matrix4(),p=new T.Vector3(),sk=new T.Vector3(),fc=new T.Color();
 const bau=(n,k,g,N)=>{const m=new T.InstancedMesh(g,SMAT[k],N);m.castShadow=k==='matt'&&!GROSS[n.split('|')[0]]&&n!=='netz';m.receiveShadow=k==='matt';world.add(m);P.stM.push(m);return m};
 for(const n in P.stO){const S_=serie(n);if(!S_.g)continue;const O_=P.stO[n],na=n.split('|')[0];delete P.stO[n];OFFEN.real(()=>{const M_=O_.map(o=>{const h=o.tief?Math.min(bergY(o.x-5,o.d+5),bergY(o.x+5,o.d+5),bergY(o.x,o.d+6))-.2:GROSS[na]&&na!=='strich'?Math.min(bergY(o.x-6,o.d),bergY(o.x+6,o.d)):bergY(o.x,o.d);return new T.Matrix4().compose(p.set(o.x,h,-o.d),q.setFromAxisAngle(Y,o.ro||0),sk.setScalar(o.s||1))}),F_=O_.map(o=>new T.Color(AKZ[na]?'#ffffff':o.f||'#ffffff')),ms=[];for(const k in S_.g){const m=bau(n,k,S_.g[k],O_.length);if(k==='matt')O_.forEach((o,i)=>m.setColorAt(i,F_[i]));ms.push([m,k])}P.stN.push({O_,M_,F_,ms,r:/schnee$/.test(n)?430:WEIT[na]||120});P.stX=null})}
 // Nur was in der Nähe steht, wird gezeichnet; neu gewählt, sobald der Fahrer 20 m weiter ist
 if(P.stN&&(!P.stX||Math.hypot(P.stX[0]-WX,P.stX[1]-WD)>20)){P.stX=[WX,WD];for(const e of P.stN){const w=[];e.O_.forEach((o,i)=>{if(Math.hypot(o.x-WX,o.d-WD)<e.r)w.push(i)});for(const [m,k] of e.ms){w.forEach((i,a)=>{m.setMatrixAt(a,e.M_[i]);if(k==='matt')m.setColorAt(a,e.F_[i])});m.count=w.length;m.visible=w.length>0;m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true;if(w.length)m.computeBoundingSphere()}}}
 // Verkehr: fährt auf der Strasse hin und her, an den Enden wird er klein und taucht am anderen Ende wieder auf
 if(V&&V.length){if(!P.stF.length&&serie('auto').g&&serie('lieferwagen').g){for(const n of ['auto','lieferwagen']){const l=V.filter(o=>o.m===n);if(!l.length)continue;for(const k in SERIE[n].g){const m=bau(n,k,SERIE[n].g[k],l.length);m.frustumCulled=false;if(k==='matt')l.forEach((o,i)=>m.setColorAt(i,fc.set(o.f)));P.stF.push([m,l])}}}
  const t=performance.now()/1000;OFFEN.real(()=>{for(const [m,l] of P.stF){l.forEach((o,i)=>{const len=o.b-o.a,u=(((o.ph+t*o.v)%len)+len)%len,d=o.a+u,e=Math.min(1,Math.min(u,len-u)/6);m4.compose(p.set(o.x,bergY(o.x,d),-d),q.setFromAxisAngle(Y,o.v>0?0:Math.PI),sk.setScalar(Math.max(.01,e)));m.setMatrixAt(i,m4)});m.instanceMatrix.needsUpdate=true}})}}
// Strassenlampen am Abend und in der Nacht (Runde 53, nur offene Welten): weicher Lichtkegel in der Luft und ein Lichtkreis, der den Belag darunter aufhellt (Belag mal Licht, darum bleibt das Muster sichtbar)
const LKM=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,uniforms:{n:SNA},vertexShader:'varying vec3 n_,v_;varying float h;void main(){h=uv.y;vec4 q=modelViewMatrix*vec4(position,1.);v_=-q.xyz;n_=normalMatrix*normal;gl_Position=projectionMatrix*q;}',fragmentShader:'varying vec3 n_,v_;varying float h;uniform float n;void main(){float k=pow(abs(dot(normalize(n_),normalize(v_))),1.6);gl_FragColor=vec4(vec3(1.,.74,.42)*k*h*h*.16*n,1.);}'});
const LPM=new T.ShaderMaterial({transparent:true,side:T.DoubleSide,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4,blending:T.CustomBlending,blendSrc:T.DstColorFactor,blendDst:T.OneFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor,uniforms:{n:SNA},vertexShader:'varying vec2 v;void main(){v=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 v;uniform float n;void main(){float r=length(v)*2.,k=1.-smoothstep(.05,1.,r);gl_FragColor=vec4(vec3(1.,.72,.4)*k*k*3.4*n,1.);}'});
// Alle Lampen der Welt in zwei Netzen: Kegel und Lichtkreise. Die Kreise sind Gitter, die dem Boden folgen (Lampen stehen oft an der Bank)
function lampenNacht(){const an=OFFEN.an&&SNA.value>.01;if(P.lnB!==(OFFEN.an?BAU:'')){P.lnB=OFFEN.an?BAU:'';for(const m of P.lnM||[]){world.remove(m);m.geometry.dispose()}P.lnM=null}
 if(P.lnM)for(const m of P.lnM)m.visible=an;if(!an||P.lnM)return;P.lnM=[];const L=OBJ.filter(o=>o.t==='lampe');if(!L.length)return;const K=[],pos=[],uv=[],idx=[],N=10,B=15;
 OFFEN.real(()=>{for(const o of L){const x=o.x+(SK?-Math.sign(o.x)*1.5:0),h=SK?6:4.4,y=bergY(o.x,o.d),g=new T.CylinderGeometry(.22,h*.62,h,20,1,true);g.translate(x,y+h/2,-o.d);K.push(g);const n0=pos.length/3;
  for(let a=0;a<=N;a++)for(let b=0;b<=N;b++){const u=x+(a/N-.5)*B,v=o.d+(b/N-.5)*B;pos.push(u,bergY(u,v)+.07,-v);uv.push(a/N,b/N);if(a<N&&b<N){const q=n0+a*(N+1)+b;idx.push(q,q+N+1,q+1,q+1,q+N+1,q+N+2)}}}});
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);
 for(const [a,b,r] of [[g,LPM,3],[mergeGeometries(K),LKM,4]]){const m=new T.Mesh(a,b);m.frustumCulled=false;m.renderOrder=r;world.add(m);P.lnM.push(m)}}
function sesselBau(){return modell('sessel',sesselAlt())}
function gondelBau(){return modell('gondel',gondelAlt())}
// Töff aus Blender (28.12.2026): zwei eigene Modelle, Benzin (toeff.glb) und Elektro (toeff-e.glb). Knoten: Rahmen, RadH, Gabel > RadV. Bis sie geladen sind, steht der alte Klötzchen-Töff da
function toeffLad(){const g=new T.Group();g.userData.v=[];const alt=motoBau();g.userData.alt=alt;g.add(alt);
 ['toeff.glb','toeff-e.glb'].forEach((f,i)=>new GLTFLoader().load(f+'?v='+encodeURIComponent(window.STAND||''),q=>{const m=q.scene;m.traverse(o=>{if(o.isMesh)o.castShadow=true});m.userData.radV=m.getObjectByName('RadV');m.userData.radH=m.getObjectByName('RadH');m.userData.gabel=m.getObjectByName('Gabel');m.visible=false;g.userData.v[i]=m;g.add(m)}));return g}
const TOEFF_AX=new T.Vector3(0,Math.cos(27*Math.PI/180),Math.sin(27*Math.PI/180));
// pro Bild: Antrieb wählen, Räder drehen, Lenker einschlagen, Whip; dann sitzt der Fahrer mit Händen am Lenker und Füssen auf den Rasten
function toeffBild(){const mx=OFFEN.an&&!!OFFEN.W.mx;
 if(mx&&!P.moto){P.moto=new T.Group();P.motoK=new T.Group();P.motoK.position.y=.7;P.motoK.rotation.order='YZX';P.motoG=toeffLad();P.motoG.position.y=-.7;P.motoK.add(P.motoG);P.moto.add(P.motoK);foxT.add(P.moto)}
 if(P.moto)P.moto.visible=mx;if(P.mensch&&P.mensch.stiefel)for(const b of P.mensch.stiefel){if(!BB.an){b.visible=mx&&P.mensch.g.visible;if(mx)b.children[0].material.color.set('#20242a')}}if(P.mensch&&P.mensch.helmAuf&&!!P.mxHelm!==mx){P.mensch.helmAuf(mx);P.mxHelm=mx}if(!mx||!S)return;
 const now=performance.now()/1000,dt=Math.min(.05,Math.max(0,now-(P.motoT||now)));P.motoT=now;
 const U=P.motoG.userData,e=CFG.mxan?1:0,M_=U.v[e]||U.v[1-e];for(let i=0;i<2;i++)if(U.v[i])U.v[i].visible=U.v[i]===M_;U.alt.visible=!M_;
 const m=S.mxT||{w:0,su:0,na:0},v=mode==='play'?(S.v2||0):0,st=klem((S.vx||0)/Math.max(v,5),-1,1)*.45*(S.air?0:1)+m.w*.75;P.motoSt=(P.motoSt||0)+(st-(P.motoSt||0))*Math.min(1,dt*10);
 if(M_){M_.userData.radV.rotation.x-=v*dt/.345;M_.userData.radH.rotation.x-=v*dt/.33;M_.userData.gabel.quaternion.setFromAxisAngle(TOEFF_AX,-P.motoSt)}
 P.motoK.rotation.set(-.35*m.su,m.w*1.2+m.na*.35,-m.w*1.25-m.na*.2);
 if(!P.mensch||!P.mensch.g.visible||!P.mensch.poseMoto)return;
 P.mensch.brett.visible=P.mensch.wake.visible=P.mensch.surf.visible=false;P.mensch.g.position.y=0;foxT.updateMatrixWorld(true);
 const G=M_?M_.userData.gabel:null,pt=(x,y,z)=>P.mensch.g.worldToLocal(P.motoG.localToWorld(new T.Vector3(x,y,z))),gp=sx=>G?P.mensch.g.worldToLocal(G.localToWorld(new T.Vector3(sx*.345,.32,.093))):pt(sx*.345,1.2,-.32);
 const a=gp(-1),b=gp(1),luft=S.air&&mode==='play',steh=(P.motoSh=(P.motoSh||0)+((luft||S.sq>.35||v>17?1:0)-(P.motoSh||0))*Math.min(1,dt*6));
 P.mensch.poseMoto({t:S.t,gL:a.z<b.z?a:b,gR:a.z<b.z?b:a,pL:pt(-.23,.4,.1),pR:pt(.23,.4,.1),sitz:pt(0,.955,.12),heck:pt(0,1.08,.75),steh:steh,sup:m.su,nac:m.na,whip:m.w,wind:Math.min(1,v/22)})}
// Gleitschirm: Kappe aus Zellen im Bogen, Leinen zum Fahrer
function schirmBau(){const g=new T.Group(),F=['#e8452c','#f2f2ee','#e8452c','#f2f2ee','#1d6fd6','#f2f2ee','#e8452c','#f2f2ee','#e8452c'],st=M('#3a3f48',{roughness:.6}),n=F.length;
 for(let i=0;i<n;i++){const a=(i-(n-1)/2)*.2,m=new T.Mesh(new T.BoxGeometry(1.12,.16,2.5),M(F[i],{roughness:.7,side:T.DoubleSide}));m.position.set(Math.sin(a)*5.4,5.9*Math.cos(a)+.6,.5);m.rotation.z=-a;m.castShadow=true;g.add(m);
  if(i%2===0)for(const z of [-.5,1.4]){const p0=new T.Vector3(Math.sign(a||0)*.35,.9,0),p1=new T.Vector3(Math.sin(a)*5.4,5.9*Math.cos(a)+.55,z),l=new T.Mesh(new T.CylinderGeometry(.012,.012,p0.distanceTo(p1),4),st);l.position.copy(p0).add(p1).multiplyScalar(.5);l.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),p1.clone().sub(p0).normalize());g.add(l)}}
 const sitz=new T.Mesh(new T.BoxGeometry(.5,.5,.6),M('#22262c',{roughness:.8}));sitz.position.set(0,.55,.12);g.add(sitz);return g}
// Sessel am Seil: Gehänge, Sitzbank, Bügel. Ursprung am Seil
function sesselAlt(){const g=new T.Group(),dk=M('#2b3036',{roughness:.6,metalness:.4}),rt=M('#d8321e',{roughness:.6}),ad=(geo,m,x,y,z)=>{const q=new T.Mesh(geo,m);q.position.set(x,y,z);g.add(q)};
 ad(new T.CylinderGeometry(.05,.05,2.2,5),dk,0,-1.1,0);ad(new T.BoxGeometry(2.2,.08,.5),rt,0,-2.3,0);ad(new T.BoxGeometry(2.2,.6,.08),rt,0,-2,.25);ad(new T.BoxGeometry(2.3,.05,.05),dk,0,-1.75,-.3);for(const sx of [-1.1,1.1])ad(new T.BoxGeometry(.05,1.2,.05),dk,sx,-1.75,.05);ad(new T.BoxGeometry(.5,.12,.3),dk,0,0,0);return g}
// Gondel: Kabine mit Glas rundum, Gehänge zum Seil. Ursprung am Seil
function gondelAlt(){const g=new T.Group(),dk=M('#2b3036',{roughness:.6,metalness:.4}),rt=M('#d8321e',{roughness:.5,metalness:.2}),gl=new T.MeshStandardMaterial({color:'#9fc4d8',transparent:true,opacity:.35,roughness:.1,metalness:.3}),ad=(geo,m,x,y,z)=>{const q=new T.Mesh(geo,m);q.position.set(x,y,z);g.add(q)};
 ad(new T.CylinderGeometry(.06,.06,1.5,5),dk,0,-.75,0);ad(new T.BoxGeometry(.6,.14,.4),dk,0,0,0);ad(new T.BoxGeometry(2.1,.12,2.4),rt,0,-1.5,0);ad(new T.BoxGeometry(2.1,.5,2.4),rt,0,-3.45,0);ad(new T.BoxGeometry(2.05,1.5,2.35),gl,0,-2.45,0);for(const sx of [-1,1])for(const sz of [-1,1])ad(new T.BoxGeometry(.08,1.6,.08),dk,sx*1.02,-2.45,sz*1.17);return g}
// ===== Bewegungen beim Pushen, Ab- und Aufsteigen, Gehen und Rennen (Runde 55, Auftrag Nero 29.12.) =====
// Gerechnet wird im Rahmen der Fahrtrichtung (foxP): x rechts, y hoch, z nach hinten. Ein Bild der Bewegung B: L, R = Füsse, h = Hüfte, a, b = linke und rechte Hand, phi = Blick des Körpers in Grad (0 = nach vorn, 90 = quer zur Zehenseite wie beim Fahren), n = Vorneigung, fL, fR = Richtung der Füsse, br = Lage des Bretts [x,y,z,Kopfneigung,Drehung,Rolle] oder null = am Boden
// Vorbilder: Skate-Push (Fuss setzt vorn an, stösst durch, endet gestreckt hinten), Snowboard-Skating (kurze Stösse, nie hinter die hintere Bindung), Anlauf mit dem Brett in der vorderen Hand
const BB={an:0,z:null,t:0};
const bm=(a,b,k)=>a+(b-a)*k,bs=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t)},b3=(p,q,k)=>[bm(p[0],q[0],k),bm(p[1],q[1],k),bm(p[2],q[2],k)];
// Weg durch Stützpunkte [zeit,x,y,z]
const weg3=(P,u)=>{for(let i=1;i<P.length;i++)if(u<=P[i][0]){const A=P[i-1],B=P[i],k=bs(0,1,(u-A[0])/Math.max(1e-5,B[0]-A[0]));return[bm(A[1],B[1],k),bm(A[2],B[2],k),bm(A[3],B[3],k)]}const E=P[P.length-1];return[E[1],E[2],E[3]]};
function beinStell(S,sk){const s0=1,D=sk?.148:.115,F=sk?-.27:-.34,H=sk?.31:.34; // s0: Seite des hinteren Fusses und der Zehenkante, gerechnet wird regular, goofy spiegelt die Grafik als Ganzes; D Höhe des Decks; F, H Stand vorn und hinten
 const fahr={v:[0,D,F],m:[0,D,H],h:[-.1*s0,.86,0],hv:[.2*s0,.98,-.52],hh:[.16*s0,.94,.5],phi:80,n:.28,fv:62,fm:95,br:null};
 const be=S.be;let o;
 // Gehen und Rennen: Standphase am Boden, Schwungphase in der Luft; beim Rennen kürzerer Bodenkontakt, höheres Knie, mehr Vorneigung
 const lauf=()=>{const v=S.v||0,k=bs(2.5,4.2,v),A=.1+.24*Math.min(1,v/2)+.1*k,st=bm(.56,.36,k),fu=o=>{let u=(((S.gehPh||0)/6.2832+o)%1+1)%1;if(v<.12)return[0,0];if(u<st)return[-A+2*A*u/st,.07*bs(.72,1,u/st)];const w=(u-st)/(1-st);return[A-2*A*bs(0,1,w),Math.sin(w*Math.PI)*(.09+.24*k)+.07*(1-w)]},a=fu(0),b=fu(.5),hu=Math.abs(Math.sin(S.gehPh||0))*(.03+.05*k)*Math.min(1,v),sw=v<.12?0:a[0]/A;
  const q={v:[-.11*s0,a[1],a[0]-.03],m:[.11*s0,b[1],b[0]+.03],h:[0,1.0-.05*k+hu,.02-.03*k],phi:0,n:.05+.3*k,fv:0,fm:0};
  if(sk){ // Skateboard in der vorderen Hand: beim Gehen seitlich am Körper, beim Rennen flach nach vorn gestreckt, bereit zum Hinlegen
   const g=[-.36*s0,.79,.0],r=[-.2*s0,.98+hu,-.47];const p=b3(g,r,k);q.br=[p[0],p[1]-.02*sw,p[2],bm(.05*sw,.2,k),bm(0,.1*s0,k),bm(-1.5*s0,-.42*s0,k)];q.hv=b3([-.33*s0,.84,.03],[-.31*s0,1.03+hu,-.33],k);q.hh=[bm(.33,.3,k)*s0,bm(.87,1.08,k)+.1*k*Math.max(0,sw),bm(-.24,-.36,k)*sw*(v<.12?0:1)]}
  else{q.br=[.34*s0,.93+hu*.5,.04,.05*sw,0,1.45*s0];q.hh=[.45*s0,.8+hu*.5,-.02];q.hv=[-.34*s0,bm(.87,1.05,k),.26*sw]}
  return q};
 const hock=(z,k,phi)=>{const q=JSON.parse(JSON.stringify(fahr));q.phi=phi||88;q.h=[-.2*s0,bm(.86,.66,k),z*.35];q.n=bm(.28,.95,k);q.hv=b3(fahr.hv,[.1*s0,.3,z-.07],k);q.hh=b3(fahr.hh,[.08*s0,.3,z+.08],k);return q};
 const misch=(a,b,k)=>{const q={};for(const n of ['v','m','h','hv','hh'])q[n]=b3(a[n],b[n],k);for(const n of ['phi','n','fv','fm'])q[n]=bm(a[n],b[n],k);const g=sk?[0,0,0,0,0,0]:[0,0,0,0,0,0],A=a.br||g,B=b.br||g;q.br=a.br||b.br?A.map((x,i)=>bm(x,B[i],k)):null;return q};
 if(be&&be.n==='loesen'){const u=be.t/be.D;return hock(.34,bs(0,.3,u)*(1-bs(.65,1,u)))}
 if(be&&be.n==='zu'){const u=be.t/be.D;return hock(.34,bs(0,.3,u)*(1-bs(.72,1,u)))}
 if(be&&(be.n==='anschn'||be.n==='abschn')){const u=be.n==='anschn'?be.t/be.D:1-be.t/be.D; // 0 = steht neben dem Brett, 1 = angeschnallt
  if(u<.2)return misch(lauf(),fahr,bs(0,.2,u));const v=bs(.2,.32,u)*(1-bs(.88,1,u)),z=bm(-.34,.34,bs(.55,.63,u)),zi=.03*Math.sin(u*70)*v;const q=hock(z,v);q.hv[1]+=zi;q.hh[1]-=zi;return q}
 if(be&&be.n==='absprung'){const u=be.t/be.D,q=misch(fahr,lauf(),bs(.1,1,u));q.h[1]+=.08*Math.sin(u*Math.PI);return q}
 if(be&&be.n==='auf'){const u=be.t/be.D,a=lauf(),q=misch(a,fahr,bs(.25,.85,u)); // Brett fällt flach vor die Füsse, er springt mit beiden Füssen darauf
  const k=bs(0,.45,u),A=a.br;q.br=[bm(A[0],0,k),bm(A[1],0,k*k),bm(A[2],-.16*(1-bs(.5,1,u)),k),bm(A[3],0,k),bm(A[4],0,k),bm(A[5],0,k)];const j=Math.sin(Math.min(1,Math.max(0,(u-.15)/.7))*Math.PI);q.h[1]+=.2*j-.12*bs(.85,1,u);q.v[1]+=.26*j;q.m[1]+=.3*j;q.hv[1]+=.15*j;q.hh[1]+=.2*j;return q}
 if(S.zuFuss)return lauf();
 // Am Bügel (DSLV-Lehrplan): Brett längs, hinterer Fuss frei auf dem Pad vor der Bindung, Bügel hinter dem vorderen Oberschenkel, vordere Hand an der Stange, hinterer Arm locker, Blick nach vorn
 if(S.lift){const l=klem(S.lean||0,-1,1)*.1,w=Math.sin((S.t||0)*2.3)*.012;return{v:[0,D,F],m:[0,D,.17],h:[l*.5,.97+w,.03],hv:[.03,1.36+w,-.2],hh:[.44+l,1.0+w*2,.2],phi:46,n:-.02,fv:58,fm:76,br:null}}
 // Stoss
 const p=S.puP,sd=(S.puSd||1)*s0,zehe=(S.puSd||1)>0,o2=JSON.parse(JSON.stringify(fahr));
 o2.fv=sk?22:60;o2.phi=sk?(zehe?18:58):(zehe?42:66);o2.n=.2;o2.h=[.03*sd,sk?1.08:1.04,-.12];o2.hv=[-.38*s0,1.08,-.16];o2.hh=[.38*s0,1.06,.12];o2.m=sk?[0,D,.26]:[0,D,.2];o2.fm=sk?70:80;
 if(p===undefined)return o2;
 const x=sk?.27:.33,vorn=[x*sd,.03,sk?-.4:-.16],mitte=[x*sd*.8,sk?.24:.13,sk?.12:.04],erst=!(S.puI>0),letzt=!(S.puN>1||S.puH);
 const A=erst?[0,D,sk?.26:.2]:mitte,Z=letzt?[0,D+.02,sk?.26:.2]:mitte,e1=sk?.52:.32;
 o2.m=weg3([[0,...A],[.17,...vorn],[.2,x*sd,0,vorn[2]+.02],[.56,x*sd,sk?.07:.04,e1],[.72,x*sd*.9,sk?.24:.12,e1+(sk?.18:.06)],[1,...Z]],p);
 if(p>.2&&p<.56)o2.m[2]=bm(vorn[2]+.02,e1,(p-.2)/.36); // am Boden läuft der Fuss gleichmässig nach hinten
 const c=bs(.05,.2,p)*(1-bs(.6,.92,p)),t=bs(.17,.56,p)-bs(.62,1,p);
 o2.h=[(.03+.05*c)*sd,o2.h[1]-(sk?.15:.12)*c,-.14+.1*t];o2.n=.2+(sk?.24:.16)*c;o2.fm=bm(o2.fm,zehe?0:30,bs(0,.14,p)*(1-bs(.85,1,p)));
 o2.hv=[-.38*s0,1.04+.06*t,.1-.42*t];o2.hh=[.4*s0,1.04+.08*(1-t),-.22+.42*t];
 return o2}
function beinBild(li){const S_=S,M_=P.mensch,sport=S_&&FUSS.sport(),an=!li&&sport&&M_&&M_.g.visible&&M_.poseMoto&&(mode==='play'||mode==='pause')&&(S_.zuFuss||S_.be||S_.fuss||S_.puP!==undefined)&&(!S_.air||S_.zuFuss)&&!S_.grind;
 const now=performance.now()/1000,dt=Math.min(.06,Math.max(.001,now-(BB.t||now)));BB.t=now;if(an)BB.nach=.2;else BB.nach=(BB.nach||0)-dt;
 const geht=an||(BB.an&&BB.nach>0&&sport&&!li&&!S_.air&&!S_.grind&&mode==='play');
 // alter Push der alten Welten: nur dort
 if(!geht){if(BB.an){BB.an=0;BB.z=null;M_.g.quaternion.copy(BB.q0);M_.g.position.copy(BB.p0);if(BB.b){BB.b.position.copy(BB.bp);BB.b.quaternion.copy(BB.bq)}for(const l of M_.brett.userData.sh||[])for(const m of l)m.visible=true;for(const b of M_.stiefel)b.visible=false}return}
 const sk=SK,br=sk?P.rollen&&P.rollen.g:M_.brett;if(!br)return;
 if(!BB.an){BB.an=1;BB.q0=M_.g.quaternion.clone();BB.p0=M_.g.position.clone();BB.b=br;BB.bp=br.position.clone();BB.bq=br.quaternion.clone();BB.z=null}
 let z=an?beinStell(S_,sk):beinStell({v:S_.v,puSd:1},sk);if(!an){const s0=1;z.phi=86;z.fm=95;z.fv=62;z.m=[0,sk?.148:.115,sk?.31:.34];z.h=[-.1*s0,.86,0]}
 // Weich: Hüfte, Hände und Blick ziehen nach, die Füsse fast sofort
 if(BB.z){const w=1-Math.exp(-dt*13),wf=1-Math.exp(-dt*32),Z=BB.z;for(const n of ['h','hv','hh'])z[n]=b3(Z[n],z[n],w);for(const n of ['v','m'])z[n]=b3(Z[n],z[n],wf);for(const n of ['phi','n','fv','fm'])z[n]=bm(Z[n],z[n],w);if(z.br||Z.br){const g=[0,0,0,0,0,0],a=Z.br||g,b=z.br||g,m=a.map((x,i)=>bm(x,b[i],wf));z.br=!z.br&&m.every(x=>Math.abs(x)<.02)?null:m}}BB.z=z;
 // Rechenrahmen: Fahrtrichtung, aber gross und gespiegelt wie die Figur (foxG ist 1,25-fach, goofy spiegelt foxT)
 const Y=new T.Vector3(0,1,0),E1=new T.Vector3(1,1,1),dreh=g=>new T.Quaternion().setFromAxisAngle(Y,Math.PI/2-g*Math.PI/180);
 foxP.updateMatrixWorld(true);const gr=foxG.scale.x,W=foxP.matrixWorld.clone().multiply(new T.Matrix4().compose(foxG.position,new T.Quaternion(),new T.Vector3(CFG.foot===1?gr:-gr,gr,gr))),wl=p=>new T.Vector3(...p).applyMatrix4(W),
  lage=(o,pos,q)=>{const m=o.parent.matrixWorld.clone().invert().multiply(W).multiply(new T.Matrix4().compose(new T.Vector3(...pos),q,E1)),sc=new T.Vector3();m.decompose(o.position,o.quaternion,sc);o.updateMatrixWorld(true)};
 lage(M_.g,[0,0,0],dreh(z.phi));
 const li_=true,pt=p=>M_.g.worldToLocal(wl(p)),L=z.v,R=z.m,hL=z.hv,hR=z.hh,sz=pt(z.h).sub(new T.Vector3(.09,.3,0));
 M_.poseMoto({t:S_.t,gL:pt(hL),gR:pt(hR),pL:pt(L),pR:pt(R),sitz:sz,heck:pt([0,1,.7]),steh:1,sup:0,nac:0,whip:0,wind:Math.min(1,(S_.v||0)/14),lz:z.n});
 const br6=z.br||[0,0,0,0,0,0];lage(br,[br6[0],br6[1]+(z.br?0:0),br6[2]],new T.Quaternion().setFromEuler(new T.Euler(br6[3],br6[4],br6[5],'YXZ')));
 // Füsse: Turnschuhe beim Skaten, Boots beim Snowboard. Der angeschnallte Boot bleibt in der Bindung
 const f=[[L,li_?z.fv:z.fm],[R,li_?z.fm:z.fv]];
 if(sk){for(const b of M_.stiefel)b.visible=false;const sh=P.rollen.schuhe;if(sh)f.forEach(([p,g],i)=>lage(sh[i],[p[0],p[1],p[2]],dreh(g)))}
 else{const zf=!!S_.zuFuss,be=S_.be,u=be&&(be.n==='anschn'||be.n==='abschn')?(be.n==='anschn'?be.t/be.D:1-be.t/be.D):0,fest=!zf||u>.2,hint=an&&(S_.fuss||S_.puP!==undefined)&&!(be&&(be.n==='loesen'&&be.t<be.D*.5||be.n==='zu'&&be.t>be.D*.15)),vI=li_?0:1;
  M_.stiefel.forEach((b,i)=>{const vorn=i===vI;b.visible=vorn?!fest:!fest||hint;const c=b.children[0].material;c.color.set('#8a5f38');if(b.visible)lage(b,[f[i][0][0],f[i][0][1]+.15,f[i][0][2]],dreh(f[i][1]))});
  (M_.brett.userData.sh||[]).forEach((l,i)=>{for(const m of l)m.visible=i===0?fest:fest&&!hint})}}
function motoBild(){BU.uP.value=OFFEN.an&&OFFEN.W.oase?2:OFFEN.an||SK?1:0;SNA.value=P.nacht>.02?.4+.6*P.nacht:0;SU.uS.value=(OFFEN.an||WE!=='grotte')&&QL.lv<2&&!window.OHNES?1:0;BU.uK.value=SK&&!WA()&&!/^(obeton|laax|osurf\d|gracht)$/.test(WE)?1:0;if(S)streuBild();if(P.mensch&&typeof RIDER!=="undefined"&&P.riV!==RIDER.v){P.riV=RIDER.v;riderAn(P.mensch)}for(const h of P.rgF||[])h.visible=!!window.FOTOK;lampenNacht();window.QBL=(window.QBL||0)+((S&&S.qb>.25&&!S.air?1:0)-(window.QBL||0))*.12;stadtSerien();bahnBild(OFFEN.px,OFFEN.pd,S&&S.lift);{const li=!!(S&&S.lift),art=li?S.lift.L.art||'sechser':'',go=art==='gondel'||art==='bahn',zi=art==='schlepp';P.kabE=P.kabE||{};if(li&&!P.kabE[art]){const g=P.kabE[art]=kabineEinzeln(art);g.position.set(0,zi?0:BAHNART[art].hg,0);foxT.add(g)}for(const k in P.kabE)P.kabE[k].visible=k===art
 // Liftfahrt: Kamera seitlich hinter dem Fahrer, damit das Seil nicht durchs Bild läuft
 if(li){const f=foxP.position,w=art==='bahn'?1.75:zi?.8:1;cam.position.set(f.x+6*w,f.y+2.6*w,f.z+9.5*w);cam.lookAt(f.x-.5,f.y+1.6*w,f.z-14)}
 // Foto-Modus: Kamera frei um den Fahrer
 // Runde 74: auf der Flusswelle schaut die Kamera von oben über den Kamm, damit man die Flanke mit dem Brett sieht
 if(!li&&!window.FOTOK&&S&&S.sf&&OFFEN.an&&OFFEN.W.surf&&!(typeof FOTO!=='undefined'&&FOTO.an)){const f=foxP.position,Q=OFFEN.W.surf,cx=P.scx=(P.scx===undefined||Math.abs(P.scx-f.x)>9?f.x:P.scx+(f.x*.72-P.scx)*.07);cam.position.set(cx,Math.max(OFFEN.W.grund(Q.DC)+3.3,f.y+3.1),-Q.DC+3.4);cam.lookAt(cx*.4+f.x*.6,f.y+.35,f.z-1.2)}
 if((!li||zi)&&window.FOTOK){const F=window.FOTOK,f=foxP.position,ce=Math.cos(F.e);cam.position.set(f.x+F.r*Math.sin(F.a)*ce,f.y+1+F.r*Math.sin(F.e),f.z+F.r*Math.cos(F.a)*ce);if(OFFEN.an)cam.position.y=Math.max(cam.position.y,bergY(cam.position.x,-cam.position.z)+.5);cam.lookAt(f.x,f.y+1,f.z)}
 // Im Lift (Nero 28.12., 13:08): er sitzt auf dem Sessel oder steht in der Gondel und dreht sich nicht mehr mit dem Brett. Kippen lässt Sessel oder Gondel schaukeln
 if(zi){const Z=P.kabE[art],L=S.lift.L,q=S.lift.bg||{x:0};if(Z.userData.H)Z.userData.H((L.seil(S.lift.u*L.len)-S.y)/1.25,-q.x/1.25)} // am Bügel steht er wie beim Fahren: das Brett längs, Kanten und Drehen wirken
 if(li&&!zi&&P.mensch&&P.mensch.g.visible&&P.mensch.poseMoto){const sw=klem(tiltSm*(CFG.hand?1:CFG.inv)+keyTilt,-1,1)*.42+.06*Math.sin(S.t*1.3)+.03*Math.sin(S.t*2.17+1),sv=klem(pressDeg()/14,-1,1)*.3+.045*Math.sin(S.t*.9+.6),Z=P.kabE[art],HG=zi?0:BAHNART[art].hg;P.liftSw=(P.liftSw||0)+(sw*(art==='bahn'?.4:zi?0:1)-(P.liftSw||0))*.07;P.liftSv=(P.liftSv||0)+(sv*(art==='bahn'?.4:zi?0:1)-(P.liftSv||0))*.06;Z.rotation.z=P.liftSw;Z.rotation.x=P.liftSv;
  if(P.mgr0===undefined)P.mgr0=P.mensch.g.rotation.y;P.mensch.g.rotation.y=P.mgr0+Math.PI/2;const hh=zi?0:HG-.6,ox=Math.sin(P.liftSw)*hh,oz=-Math.sin(P.liftSv)*hh,oy=(go?.55:0)+(2-Math.cos(P.liftSw)-Math.cos(P.liftSv))*hh;P.mensch.g.position.set(ox,oy,oz);foxT.updateMatrixWorld(true);
  const pt=(x,y,z)=>P.mensch.g.worldToLocal(foxT.localToWorld(new T.Vector3(x+ox,y+oy,z+oz)));
  P.mensch.poseMoto(go?{t:S.t,gL:pt(-.3,1.2,-.42),gR:pt(.3,1.2,-.42),pL:pt(-.16,-.02,0),pR:pt(.16,-.02,0),sitz:pt(0,.72,.06),heck:pt(0,1,.7),steh:1,sup:0,nac:0,whip:0,wind:.2,lz:.12}:{t:S.t,gL:pt(-.3,1.38,-.16),gR:pt(.3,1.38,-.16),pL:pt(-.16,0,-.28),pR:pt(.16,0,-.28),sitz:pt(0,.86,.2),heck:pt(0,1,.7),steh:0,sup:0,nac:0,whip:0,wind:.3,lz:.1})}
 else if((!li||zi)&&P.liftSw!==undefined&&P.mensch){P.liftSw=undefined;P.liftSv=undefined;P.mensch.g.position.set(0,0,0)}
 beinBild(li&&!(zi&&!SK));
 // Pushen (Nero 28.12.): Snowboard mit gelöstem hinterem Fuss oder Skateboard beim Anschieben. Er schaut nach vorn, ein Fuss bleibt auf dem Brett, der andere stösst am Boden nach hinten ab
 {const pu=!li&&S&&!FUSS.sport()&&!S.zuFuss&&!S.air&&!S.grind&&(S.fuss||S.puT>0)&&P.mensch&&P.mensch.g.visible&&P.mensch.poseMoto&&!(OFFEN.an&&(OFFEN.W.mx||OFFEN.W.flieg||OFFEN.W.surf));
  if(pu){if(P.mgr0===undefined)P.mgr0=P.mensch.g.rotation.y;P.mensch.g.rotation.y=P.mgr0;P.pushAn=1;foxT.updateMatrixWorld(true);
   const pt=(x,y,z)=>P.mensch.g.worldToLocal(foxT.localToWorld(new T.Vector3(x,y,z))),ph=S.fuss?(S.fuP||0)/.8:1-Math.max(0,S.puT||0)/.5,k=Math.sin(Math.min(1,Math.max(0,ph))*Math.PI),z=-.32+.75*Math.min(1,Math.max(0,ph)),h=.02+.16*(1-k)*(ph>.75?1:0),sd=(S.fuss?-1:1)*(CFG.foot===1?1:-1); // Seite des Abstoss-Fusses: Snowboard hinter der Fersenkante, Skateboard vor der Zehenkante (Nero 28.12., 19:22)
   P.mensch.poseMoto({t:S.t,gL:pt(-.34,1.02,-.12-.1*k),gR:pt(.36,1.0,.1+.12*k),pL:pt(-.05*sd,.04,-.18),pR:pt(.32*sd,h-.06,z),sitz:pt(.04,.8-.06*k,.02),heck:pt(0,1,.7),steh:1,sup:0,nac:0,whip:0,wind:.15,lz:.1})}
  else if(P.pushAn){P.pushAn=0;if(P.mgr0!==undefined)P.mensch.g.rotation.y=P.mgr0}}
 // Sessel und Gondeln am Seil fahren mit 5 m/s bergwärts
 if(OFFEN.an&&OFFEN.W.lifte&&P.dinge){const t=performance.now()/1000;for(const m of P.dinge.values()){const q=m.userData.fahr;if(!q)continue;const u=((t*5+q.ph*11)%q.len)/q.len;q.z.position.set(0,9+q.dy*u,-q.len*u)}}}if(OFFEN.an&&OFFEN.W.thSt&&P.dinge){const t=S?S.t:0;for(const m of P.dinge.values()){const q=m.userData.th;if(!q)continue;const o=q.o,st=OFFEN.W.thSt(o.k||0,t),B=q.B,lee=o.lee||0;q.wo.scale.setScalar(.5+.65*st);if(q.sm)q.sm.material.opacity=.45+.55*st;q.fm.opacity=.07+.12*st;q.fl.forEach((f,i)=>{const h=(t*3.2*(.4+st)+i*B/16)%B,a=t*.22+i*2.1+h*.012,r=o.R*(.16+.26*h/B);f.position.set(lee*h+Math.cos(a)*r,h,Math.sin(a)*r);f.scale.setScalar(1+h/B*2)});q.vg.forEach((v,i)=>{const h=B*(.35+.25*i),a=t*.3*(i?1:-1)+i*2,r=o.R*.32;v.position.set(lee*h+Math.cos(a)*r,h,Math.sin(a)*r);v.rotation.set(0,-a+(i?0:Math.PI),(i?-1:1)*.35)})}}{const fl=OFFEN.an&&OFFEN.W.flieg;if(fl&&!P.schirm){P.schirm=schirmBau();foxT.add(P.schirm)}if(P.schirm)P.schirm.visible=!!fl;if(fl){const f=foxP.position;cam.position.set(f.x,f.y+5.5,f.z+15);cam.lookAt(f.x,f.y+2.6,f.z-14);const v=S&&S.fl&&S.fl.akV;if(v){foxT.rotation.order='YXZ';foxT.rotation.x+=v[0];foxT.rotation.y=v[1];foxT.rotation.z+=v[2]}}}{const fo=OFFEN.an&&OFFEN.W.foil;if(fo&&!P.foil){const g=new T.Group(),m=M('#20242a',{roughness:.5,metalness:.4}),ad=(geo,x,y,z)=>{const q=new T.Mesh(geo,m);q.position.set(x,y,z);g.add(q)};ad(new T.BoxGeometry(.03,.78,.13),0,.4,.1);ad(new T.BoxGeometry(.78,.025,.2),0,.03,-.12);ad(new T.BoxGeometry(.34,.02,.1),0,.03,.52);ad(new T.BoxGeometry(.04,.04,.74),0,.03,.2);P.foil=g;foxT.add(g)}if(P.foil)P.foil.visible=!!fo;if(P.mensch&&(fo||P.fo0)){P.mensch.g.position.y=fo?.78:0;P.fo0=fo}if(fo)return}const lf=!!(S&&S.lift&&S.lift.L.art!=='schlepp'),an=OFFEN.an&&(OFFEN.W.mx||OFFEN.W.flieg||lf);if(P.mensch){if(an){if(P.mgr0===undefined)P.mgr0=P.mensch.g.rotation.y;P.mensch.g.rotation.y=P.mgr0+Math.PI/2*(OFFEN.W.mxR||1);if(!lf)P.mensch.g.position.y=0}else if(P.mgr0!==undefined){P.mensch.g.rotation.y=P.mgr0;P.mensch.g.position.y=0;P.mgr0=undefined}}toeffBild();return;const an_=0;if(an&&!P.moto){P.moto=motoBau();foxT.add(P.moto)}if(P.moto)P.moto.visible=!!an;if(P.mensch){if(an){if(P.mgr0===undefined)P.mgr0=P.mensch.g.rotation.y;P.mensch.g.rotation.y=P.mgr0+Math.PI/2*(OFFEN.W.mxR||1);P.mensch.g.position.y=.36}else if(P.mgr0!==undefined){P.mensch.g.rotation.y=P.mgr0;P.mensch.g.position.y=0;P.mgr0=undefined}}}
// Flusswellen nach Karte (28.12.): gedrehte Häuser nach echtem Grundriss, Brücke über den Kanal, Zuschauer
let _fenT=null;function fensterTex(){if(_fenT)return _fenT;const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');g.fillStyle='#ffffff';g.fillRect(0,0,64,64);g.fillStyle='#39485a';g.fillRect(18,14,28,34);g.fillStyle='#c9d3da';g.fillRect(18,30,28,2);g.fillRect(31,14,2,34);_fenT=new T.CanvasTexture(c);_fenT.wrapS=_fenT.wrapT=T.RepeatWrapping;_fenT.colorSpace=T.SRGBColorSpace;return _fenT}
// ===== Betonoase, Netze (Runde 73) =====
const OTX={};
function oaseTex(n){if(OTX[n])return OTX[n];const c=document.createElement('canvas'),W=c.width=n==='wal'?1024:512,H=c.height=512,g=c.getContext('2d');let sd=n.length*7+3;const r=()=>(sd=(sd*16807)%2147483647)/2147483647;
 const fl=(z,a,f)=>{for(let i=0;i<z;i++){const x=r()*W,y=r()*H,R=6+r()*70;const q=g.createRadialGradient(x,y,0,x,y,R);q.addColorStop(0,f(r()));q.addColorStop(1,'rgba(0,0,0,0)');g.globalAlpha=a;g.fillStyle=q;g.fillRect(x-R,y-R,2*R,2*R)}g.globalAlpha=1};
 const korn=(z,a)=>{for(let i=0;i<z;i++){g.fillStyle=r()<.5?'rgba(255,255,255,'+a+')':'rgba(0,0,0,'+a+')';g.fillRect(r()*W,r()*H,1.6,1.6)}};
 if(n==='beton'||n==='wal'){g.fillStyle='#a9a69e';g.fillRect(0,0,W,H);fl(60,.35,v=>v<.5?'#8b8880':'#c4c1b8');korn(9000,.09);
  if(n==='wal'){// eigenes Bild: ein violetter Wal mit heller Bauchseite
   g.fillStyle='#7d3fa8';g.beginPath();g.moveTo(90,330);g.bezierCurveTo(130,130,480,90,700,250);g.bezierCurveTo(780,300,850,300,900,230);g.bezierCurveTo(880,180,890,130,930,110);g.bezierCurveTo(950,160,960,190,955,215);g.bezierCurveTo(985,205,1005,215,1015,240);g.bezierCurveTo(980,270,950,275,925,270);g.bezierCurveTo(870,400,700,430,520,430);g.bezierCurveTo(330,440,120,440,90,330);g.fill();
   g.fillStyle='#cdbfe2';g.beginPath();g.moveTo(100,350);g.bezierCurveTo(250,390,420,385,560,428);g.bezierCurveTo(330,440,130,440,100,350);g.fill();g.strokeStyle='#8f74b8';g.lineWidth=5;for(let i=0;i<6;i++){g.beginPath();g.moveTo(150+i*24,372+i*3);g.lineTo(250+i*42,425);g.stroke()}
   g.fillStyle='#fff';g.beginPath();g.arc(215,300,17,0,7);g.fill();g.fillStyle='#15171a';g.beginPath();g.arc(211,302,9,0,7);g.fill();g.fillStyle='#50307e';g.beginPath();g.moveTo(400,380);g.bezierCurveTo(430,450,490,480,540,480);g.bezierCurveTo(530,430,500,390,470,370);g.fill();korn(6000,.1);fl(14,.3,()=>'#a9a69e')}
  g.strokeStyle='rgba(40,38,36,.45)';g.lineWidth=1.3;for(let i=0;i<4;i++){let x=r()*W,y=r()*H;g.beginPath();g.moveTo(x,y);for(let k=0;k<9;k++){x+=(r()-.5)*60;y+=r()*34;g.lineTo(x,y)}g.stroke()}}
 else if(n==='sicht'){g.fillStyle='#b9b6ae';g.fillRect(0,0,W,H);fl(26,.13,v=>v<.5?'#9f9c94':'#cfccc4');korn(12000,.05);g.strokeStyle='rgba(60,58,54,.38)';g.lineWidth=2;g.beginPath();g.moveTo(1,0);g.lineTo(1,H);g.stroke();for(let i=0;i<9;i++){const x=r()*W,y=r()*H;g.strokeStyle='rgba(45,48,54,.10)';g.lineWidth=2+r()*5;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+40*(r()-.5),y+90,x+90*(r()-.5),y+190);g.stroke()}}
 else if(n==='holzplatte'){g.fillStyle='#8f7a5e';g.fillRect(0,0,W,H);fl(30,.16,v=>v<.5?'#7b674d':'#a48f72');korn(7000,.05);g.strokeStyle='rgba(40,30,20,.5)';g.lineWidth=2;for(let i=0;i<=2;i++){g.beginPath();g.moveTo(i*256,0);g.lineTo(i*256,H);g.moveTo(0,i*256);g.lineTo(W,i*256);g.stroke()}g.fillStyle='rgba(60,55,50,.6)';for(let x=8;x<W;x+=62)for(let y=8;y<H;y+=124){g.beginPath();g.arc(x,y,2,0,7);g.fill()}g.strokeStyle='rgba(30,30,34,.12)';for(let i=0;i<34;i++){const x=r()*W,y=r()*H;g.lineWidth=2+r()*4;g.beginPath();g.moveTo(x,y);g.lineTo(x+(r()-.5)*26,y+150);g.stroke()}}
 else if(n==='schwarz'){g.fillStyle='#26282b';g.fillRect(0,0,W,H);fl(30,.25,v=>v<.5?'#1a1b1d':'#3a3d41');korn(3000,.05);g.strokeStyle='rgba(0,0,0,.6)';g.lineWidth=2;for(let i=0;i<=2;i++){g.beginPath();g.moveTo(i*256,0);g.lineTo(i*256,H);g.stroke();g.beginPath();g.moveTo(0,i*256);g.lineTo(W,i*256);g.stroke()}g.fillStyle='rgba(170,176,184,.75)';for(let x=8;x<W;x+=62)for(let y=8;y<H;y+=124){g.beginPath();g.arc(x,y,2.1,0,7);g.fill()}g.strokeStyle='rgba(150,155,160,.10)';for(let i=0;i<40;i++){const x=r()*W,y=r()*H;g.lineWidth=1+r()*3;g.beginPath();g.moveTo(x,y);g.lineTo(x+(r()-.5)*30,y+120);g.stroke()}}
 else if(n==='platten'){g.fillStyle='#b4b3ad';g.fillRect(0,0,W,H);fl(50,.35,v=>v<.5?'#96958f':'#d2d1cb');korn(6000,.07);for(let i=0;i<3;i++){g.globalAlpha=.5;g.strokeStyle=['#d8472f','#2f7fc0','#e6b526'][i];g.lineWidth=13;g.lineCap='round';g.beginPath();let x=60+i*150,y=90+r()*300;g.moveTo(x,y);for(let k=0;k<4;k++){g.quadraticCurveTo(x+r()*70,y-90+r()*180,x+=26+r()*22,y+=(r()-.5)*90)}g.stroke()}g.globalAlpha=1;g.strokeStyle='rgba(50,48,45,.55)';g.lineWidth=2;for(let i=0;i<=2;i++){g.beginPath();g.moveTo(i*256,0);g.lineTo(i*256,H);g.stroke();g.beginPath();g.moveTo(0,i*256);g.lineTo(W,i*256);g.stroke()}g.fillStyle='rgba(60,60,62,.7)';for(let x=8;x<W;x+=62)for(let y=8;y<H;y+=124){g.beginPath();g.arc(x,y,2,0,7);g.fill()}}
 else if(n==='poolblau'){g.fillStyle='#8fc6d6';g.fillRect(0,0,W,H);fl(46,.4,v=>v<.4?'#6fb0c4':v<.8?'#aed9e3':'#b9b3a2');korn(7000,.06);g.strokeStyle='rgba(60,80,88,.4)';g.lineWidth=1.4;for(let i=0;i<5;i++){let x=r()*W,y=r()*H;g.beginPath();g.moveTo(x,y);for(let k=0;k<8;k++){x+=(r()-.5)*70;y+=r()*36;g.lineTo(x,y)}g.stroke()}g.strokeStyle='rgba(35,40,44,.16)';for(let i=0;i<26;i++){const x=r()*W,y=r()*H,a=r()*6;g.lineWidth=2+r()*4;g.beginPath();g.arc(x,y,40+r()*80,a,a+.7);g.stroke()}}
 else if(n==='fliesen'){const F=['#2f7f9c','#3b93b0','#286f8a','#4ea6bf','#e9f1f2'];g.fillStyle='#dfe5e4';g.fillRect(0,0,W,H);for(let y=0;y<4;y++)for(let x=0;x<16;x++){g.fillStyle=(x+y*4)%8===0?F[4]:F[Math.floor(r()*4)];if(r()<.03)g.fillStyle='#9b968a';g.fillRect(x*32+2,y*128+5,28,118)}}
 else if(n==='terrasse'){g.fillStyle='#c9bda6';g.fillRect(0,0,W,H);for(let y=0;y<4;y++)for(let x=0;x<4;x++){g.globalAlpha=.5;g.fillStyle=['#d6ccb8','#bdb09a','#cfc3ac','#c2b7a4'][Math.floor(r()*4)];g.fillRect(x*128+2,y*128+2,124,124)}g.globalAlpha=1;fl(26,.22,v=>v<.5?'#9c917d':'#ded5c3');korn(8000,.08);g.strokeStyle='rgba(92,88,74,.7)';g.lineWidth=3;for(let i=0;i<=4;i++){g.beginPath();g.moveTo(i*128,0);g.lineTo(i*128,H);g.moveTo(0,i*128);g.lineTo(W,i*128);g.stroke()}}
 else if(n==='blech'){g.fillStyle='#6d7f90';g.fillRect(0,0,W,H);fl(40,.4,v=>v<.4?'#4f5f6e':v<.8?'#8496a5':'#8a5a3c');korn(4000,.07);g.strokeStyle='rgba(30,36,42,.5)';g.lineWidth=3;g.strokeRect(2,2,W-4,H-4)}
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;t.wrapS=t.wrapT=T.RepeatWrapping;return OTX[n]=t}
const OMT={};const oaseMat=(n,ro)=>OMT[n]||(OMT[n]=new T.MeshStandardMaterial({map:oaseTex(n),roughness:ro,metalness:n==='blech'?.35:0,side:T.DoubleSide}));
// ein Streifen mit genauem Kreisbogen: längs a, quer q. Dazu Seitenwände und Rückwand bis zum Boden
function lipNetz(L,ox,oy,od,y0,gy,mat,wmat,uvS){const g=new T.Group(),as=[],qs=[];const n0=L.e0?8:0,n1=L.e1?8:0,nm=L.dkz?1:Math.max(2,Math.ceil(L.l/(L.l>12?4:.8))),dk=L.dkz||L.dk;for(let i=0;i<n0;i++)as.push(-L.e0*(1-i/n0));for(let i=0;i<=nm;i++)as.push(L.l*i/nm);for(let i=1;i<=n1;i++)as.push(L.l+L.e1*i/n1);
 if(dk)qs.push(-dk+.001,-.001);for(let i=0;i<=16;i++)qs.push(L.t*i/16);
 const P=(a,q)=>{const x=L.ax+L.ux*a+L.nx*q,d=L.ad+L.ud*a+L.nd*q;return[x-ox,gy(x,d)+y0+Math.max(0,lipAQ(L,a,q))-oy,-(d-od)]},pos=[],uv=[],ix=[],nq=qs.length;let bog=0;
 as.forEach((a,i)=>{qs.forEach((q,j)=>{pos.push(...P(a,q));const w=q<0?q:L.t?q*L.phi*L.R/L.t:q;if(uvS==='bild')uv.push((a+L.e0)/(L.l+L.e0+L.e1),1-(q+dk)/(L.t+dk));else if(uvS==='gross')uv.push((Math.abs(L.ux)>Math.abs(L.ud)?L.ax:L.ad)/5+a*Math.sign(Math.abs(L.ux)>Math.abs(L.ud)?L.ux:L.ud)/5,w/5+.3);else uv.push(a/2.4,w/2.4);if(i&&j){const o=i*nq+j;ix.push(o-nq-1,o-nq,o-1,o-nq,o,o-1)}})});
 const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(pos,3));G.setAttribute('uv',new T.Float32BufferAttribute(uv,2));G.setIndex(ix);G.computeVertexNormals();{const N=G.attributes.normal;let s=0;for(let i=0;i<N.count;i++)s+=N.getY(i);if(s<0){ix.reverse();G.setIndex(ix);G.computeVertexNormals()}}
 const m=new T.Mesh(G,mat);m.castShadow=m.receiveShadow=true;g.add(m);
 const wp=[],wu=[],wi=[],wand=l=>{l.forEach((p,i)=>{const o=wp.length/3;wp.push(p[0],p[1],p[2],p[0],-oy+gy(p[0]+ox,od-p[2])-.12,p[2]);wu.push(i*.12,p[1]/2.4,i*.12,0);if(i)wi.push(o-2,o-1,o,o,o-1,o+1)})};
 if(!L.e0)wand(qs.map(q=>P(as[0],q)));if(!L.e1)wand(qs.map(q=>P(as[as.length-1],q)));if(L.dk&&!L.dkz)wand(as.map(a=>P(a,qs[0])));
 if(wp.length){const W=new T.BufferGeometry();W.setAttribute('position',new T.Float32BufferAttribute(wp,3));W.setAttribute('uv',new T.Float32BufferAttribute(wu,2));W.setIndex(wi);W.computeVertexNormals();const q=new T.Mesh(W,wmat);q.castShadow=q.receiveShadow=true;g.add(q)}
 return{g,P}}
// Fichte ohne Schnee: hängende Zweige in Kränzen, unten kahl
function fichteBau(t,x,y,z,h){t.add(new T.CylinderGeometry(.05,h*.024,h,8),'#5a4433',x,y+h/2,z);const F=['#2f4a2c','#38562f','#27402a','#436335'],N=Math.round(h*1.5);let k=0;for(let i=0;i<N;i++){const u=i/N,Y=h*(.16+.8*u),R=(1-u)*h*.2+.22,n=Math.max(5,Math.round(11-u*5));for(let j=0;j<n;j++,k++){const a=j/n*6.283+i*1.9,l=R*(.8+.35*ih(k,3)),G=new T.ConeGeometry(.17+l*.17,l,4,1);G.scale(1,1,.34);G.translate(0,-l*.5,0);G.rotateX(-1.08-.35*u);G.rotateY(a);t.add(G,F[Math.floor(ih(k,7)*4)],x,y+Y,z)}}t.add(new T.ConeGeometry(.2,1,5),F[1],x,y+h*.98,z)}
// Runde 80: eine Lippe (Quarter, Grat, Kanalwand) mit Coping, auf dem Boden darunter
function lippeBau(o){const L=o.L,h0=OFFEN.grob,oy=bergY(o.x,o.d);OFFEN.grob=1;const gy=(x,d)=>o.basis(x,d)+formY(x,d),m=oaseMat(o.mat||'sicht',.85),N=lipNetz(L,o.x,oy,o.d,0,gy,m,m,'gross'),t=new Teile();
 {const p=N.P(0,0),q=N.P(L.l,0);p[1]+=.012;q[1]+=.012;t.stab(p,q,.04,'#c3cad1',9)}const k=new T.Mesh(t.fertig(),BKUN);k.castShadow=true;N.g.add(k);OFFEN.grob=h0;return N.g}
function oaseBau(o){const g=new T.Group(),oy=bergY(o.x,o.d),t=new Teile(),st='#aab2ba',hoch0=OFFEN.grob;OFFEN.grob=1;const gy=(x,d)=>{return formY(x,d)};
 if(o.t==='oase'){for(const L of OASE.L){const m=L.blech?oaseMat('blech',.5):L.bild===1?oaseMat('wal',.8):oaseMat('beton',.85),N=lipNetz(L,o.x,oy,o.d,0,gy,m,L.blech?oaseMat('blech',.5):oaseMat('beton',.85),L.bild===1?'bild':0);g.add(N.g);
   const n=Math.max(1,Math.round(L.l/1.2)),r=L.rohr?.05:.03;let v=null;const a0=L.rohr?-L.e0*.85:0,a1=L.rohr?L.l+L.e1*.85:L.l;for(let i=0;i<=n*2;i++){const p=N.P(a0+(a1-a0)*i/n/2,.0);p[1]+=L.rohr?.015:0;if(v)t.stab(v,p,r,L.blech?'#2e3338':st,8);v=p}
   if(L.blech){for(const a of [.05,L.l-.05]){const p=N.P(a,-L.dk+.05);t.stab([p[0],p[1],p[2]],[p[0],-oy-.1+gy(p[0]+o.x,o.d-p[2]),p[2]],.035,'#3a4148',6)}}}
  for(const f of OASE.fichten)fichteBau(t,f[0]-o.x,gy(f[0],f[1])-oy,-(f[1]-o.d),f[2]);
  // Betonkanten mit Stahlwinkel, Container mit Sicken
  for(const c of OASE.curbs){const ro=c[3]*Math.PI/180,x=c[0]+Math.sin(ro)*c[2]/2,d=c[1]+Math.cos(ro)*c[2]/2,y=gy(x,d)-oy,m=new T.Mesh(new T.BoxGeometry(.55,c[4],c[2]),oaseMat('beton',.85));m.position.set(x-o.x,y+c[4]/2,-(d-o.d));m.rotation.y=-ro;m.castShadow=m.receiveShadow=true;g.add(m);for(const s of [-1,1]){const p=(k)=>[x-o.x+Math.cos(ro)*s*.27+Math.sin(ro)*k,y+c[4]+.004,-(d-o.d-Math.sin(ro)*s*.27+Math.cos(ro)*k)];t.stab(p(-c[2]/2),p(c[2]/2),.022,'#8d959d',6)}}
  for(const c of OASE.container){const ro=c[2]*Math.PI/180,C=Math.cos(ro),Q=Math.sin(ro),y=gy(c[0],c[1])-oy,b=(sx,sy,sz,f,lx,ly,lz)=>t.add(new T.BoxGeometry(sx,sy,sz),f,c[0]-o.x+lx*C+lz*Q,y+ly,-(c[1]-o.d)-lx*Q+lz*C,0,ro,0);b(2.3,2.45,5.95,c[3],0,1.32,0);for(const s of [-1,1]){for(let i=0;i<20;i++)b(.05,2.2,.15,c[3],s*1.165,1.32,-2.8+i*.295);for(const q of [-1,1]){b(.13,2.6,.13,c[3],s*1.15,1.3,q*2.97);b(.05,2.3,.05,'#c9ced3',s*.35,1.3,q*3.01)}for(const h of [.08,2.55])b(.1,.14,6.06,c[3],s*1.17,h,0)}}
  // türkise Platte, neue Betonflecken, Stahlkeil
  const fl=(x,d,b,l,ro,f,h)=>t.add(new T.BoxGeometry(b,h||.03,l),f,x-o.x,gy(x,d)+(h||.03)/2+.004-oy,-(d-o.d),0,ro,0);fl(-3.2,91.6,1.7,3,-.7,'#3aa79c');fl(-6.1,90.2,1.2,1.5,.4,'#c9c6bd');fl(4.6,72.6,1.4,2.2,-.4,'#c3c0b7');fl(.8,76.4,1.9,1.2,.2,'#bcb9b0');fl(8.4,80.2,1.1,2.3,.5,'#c6c3ba');
  for(let i=0;i<9;i++){const x=20.5,d=68+i*3.2;t.add(new T.BoxGeometry(.1,1.05,.1),'#d8d8d4',x-o.x,gy(x,d)+.5-oy,-(d-o.d));}
  t.add(new T.BoxGeometry(.06,.34,27),'#f0efe9',20.5-o.x,gy(20.5,81)+.86-oy,-(81-o.d));for(let i=0;i<7;i++)t.add(new T.BoxGeometry(.07,.34,1.4),'#c8372c',20.5-o.x,gy(20.5,81)+.861-oy,-(70+i*3.7-o.d))}
 else{const B=o.B,mini=!B.sp,ob=oaseMat(B.mat||(mini?'schwarz':'platten'),mini?.42:.6),V=(a,u,y)=>{const p=B.W(a,u);return[p[0]-o.x,y+gyB-oy,-(p[1]-o.d)]};const gyB=gy(B.x,B.d);
  const platt=(x,d)=>gyB;for(const L of B.L)g.add(lipNetz(L,o.x,oy,o.d,B.y0,platt,ob,ob).g);
  // ebene Flächen zwischen den Rundungen
  const tr=B.L[0].t,e=B.len/2-B.dk-tr,fla=(u0,u1)=>{const G=new T.PlaneGeometry(B.b,u1-u0,1,1),uv=G.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*B.b/2.4,uv.getY(i)*(u1-u0)/2.4);G.rotateX(-Math.PI/2);const m=new T.Mesh(G,ob),c=B.W(0,(u0+u1)/2);m.position.set(c[0]-o.x,gyB+B.y0-oy+.001,-(c[1]-o.d));m.rotation.y=-B.ro;m.receiveShadow=true;g.add(m)};if(B.sp){fla(-e,-tr);fla(tr,e)}else fla(-e,e);
  // Coping
  for(const L of B.L){if(L.spine&&L!==B.L[2])continue;const p=q=>[q[0]-o.x,gyB+B.y0+L.h+.012-oy,-(q[1]-o.d)];t.stab(p([L.ax,L.ad]),p([L.bx,L.bd]),L.spine?.05:.035,'#c3cad1',10)}
  for(const s of [-1,1]){const u0=B.sp?B.len/2:e+.02,w=new T.Mesh(new T.PlaneGeometry(2*u0-(B.sp?.6:0),B.y0+.02),ob),p=V(s*(B.b/2+.004),0,B.y0/2);w.position.set(...p);w.rotation.y=-B.ro+s*Math.PI/2;g.add(w)}
  if(mini){for(const s of [-1,1])for(let u=-2.2;u<=2.2;u+=1.1){const a=V(s*(B.b/2+.01),u,-.02),b=V(s*(B.b/2+.01),u,.14);t.stab(a,b,.03,'#17181a',5)}}
  else{// Gerüst aus verzinkten Rohren, Diagonalen orange, Geländer auf beiden Decks
   const H=(u)=>{let z=0;const p=B.W(0,u);for(const L of B.L)z=Math.max(z,lipY(L,p[0],p[1]));return B.y0+z},A=B.b/2+.09;for(const s of [-1,1]){let k=0;for(let u=-8.9;u<=8.95;u+=1.78,k++){const h=H(Math.max(-8.95,Math.min(8.95,u)));t.stab(V(s*A,u,-.05),V(s*A,u,h+.05),.03,'#b8c0c7',7);if(h>.7){t.stab(V(s*A,u,.12),V(s*A,u+(u<0?1.5:-1.5)*(Math.abs(u)<2?-1:1),Math.max(.1,H(u+(u<0?1.5:-1.5)*(Math.abs(u)<2?-1:1))*.9)),.022,'#d9702a',6)}}
     t.stab(V(s*A,-8.95,.16),V(s*A,8.95,.16),.025,'#b8c0c7',6)}
   for(const s of [-1,1]){const h=B.y0+B.h;for(const a of [-3,-1,1,3])t.stab(V(a,s*8.96,-.05),V(a,s*8.96,h+1.05),.028,'#b8c0c7',7);for(const y of [.5,1.02])t.stab(V(-3,s*8.96,h+y),V(3,s*8.96,h+y),.026,'#b8c0c7',7);for(const q of [-1,1]){t.stab(V(q*3,s*8.96,h+1.02),V(q*3,s*7.95,h+1.02),.026,'#b8c0c7',7);t.stab(V(q*3,s*7.95,h),V(q*3,s*7.95,h+1.02),.026,'#b8c0c7',7)}for(let i=1;i<5;i++)t.stab(V(-3+i*1.2,s*8.99,.3),V(-3+i*1.2+.5,s*8.99,h-.1),.02,'#d9702a',5)}
   // Leiter
   for(const q of [-.25,.25])t.stab(V(q,9.35,-.05),V(q,9,B.y0+B.h+.1),.022,'#b8c0c7',6);for(let i=1;i<6;i++)t.stab(V(-.25,9.35-i*.06,i*.3),V(.25,9.35-i*.06,i*.3),.018,'#b8c0c7',5)}}
 const m=new T.Mesh(t.fertig(),BKUN);m.castShadow=m.receiveShadow=true;g.add(m);OFFEN.grob=hoch0;return g}
// ===== Hotelbad, Netze (Runde 77) =====
function badBau(o){const g=new T.Group(),oy=bergY(o.x,o.d),t=new Teile(),h0=OFFEN.grob,V=(x,d,y)=>[x-o.x,y-oy,-(d-o.d)];
 const flae=(P,nu,nv,U,mat)=>{const pos=[],uv=[],ix=[];for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++){pos.push(...P(i,j));uv.push(...U(i,j));if(i&&j){const k=i*(nv+1)+j;ix.push(k-nv-2,k-nv-1,k-1,k-nv-1,k,k-1)}}const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(pos,3));G.setAttribute('uv',new T.Float32BufferAttribute(uv,2));G.setIndex(ix);G.computeVertexNormals();let s=0;const N=G.attributes.normal;for(let i=0;i<N.count;i++)s+=N.getY(i);if(s<0){ix.reverse();G.setIndex(ix);G.computeVertexNormals()}
  // Naht schliessen: erste und letzte Reihe haben dieselbe Normale
  for(let j=0;j<=nv;j++){const a=j,b=nu*(nv+1)+j,x=N.getX(a)+N.getX(b),y=N.getY(a)+N.getY(b),z=N.getZ(a)+N.getZ(b),l=Math.hypot(x,y,z)||1;N.setXYZ(a,x/l,y/l,z/l);N.setXYZ(b,x/l,y/l,z/l)}const m=new T.Mesh(G,mat);m.castShadow=true;m.receiveShadow=true;g.add(m)};
 for(const p of o.P||BAD.P){const N=p.N,R=p.rand,no=R.map((q,i)=>{const a=R[(i+N-1)%N],b=R[(i+1)%N],l=Math.hypot(b[0]-a[0],b[1]-a[1]);let nx=(b[1]-a[1])/l,nd=-(b[0]-a[0])/l;if(nx*(p.m[0]-q[0])+nd*(p.m[1]-q[1])<0){nx=-nx;nd=-nd}return[nx,nd]});const lae=[0];for(let i=1;i<=N;i++)lae.push(lae[i-1]+Math.hypot(R[i%N][0]-R[i-1][0],R[i%N][1]-R[i-1][1]));
  const Dt=R.map(q=>p.tiefe(q[0],q[1])),MW=22,MB=8; // Winkel im Bogen, dann der Boden bis zur Mitte
  const wand=(i,f)=>{i%=N;const D=Dt[i],r=D*1.15,w=Math.acos((r-D)/r)*(1-f),a=r*Math.sin(w),tt=Math.sqrt(2*r*D-D*D),q=tt-a,x=R[i][0]+no[i][0]*q,d=R[i][1]+no[i][1]*q;return{x,d,y:p.form(p.tiefe(x,d),q),b:r*(Math.acos((r-D)/r)-w)}},fl=.09;
  flae((i,j)=>{const w=wand(i,j/2*fl);return V(w.x,w.d,w.y)},N,2,(i,j)=>[Math.round(lae[N]/.9)*i/N,j/2],oaseMat('fliesen',.25));
  flae((i,j)=>{if(j<=MW){const w=wand(i,fl+(1-fl)*j/MW);return V(w.x,w.d,w.y)}const w=wand(i,1),k=(j-MW)/MB,x=w.x+(p.m[0]-w.x)*k,d=w.d+(p.m[1]-w.d)*k;return V(x,d,-p.tiefe(x,d))},N,MW+MB,(i,j)=>{if(j<=MW){const w=wand(i,1);return[w.x/3.4+no[i%N][0]*(j-MW)*.045,w.d/3.4+no[i%N][1]*(j-MW)*.045]}const w=wand(i,1),k=(j-MW)/MB;return[(w.x+(p.m[0]-w.x)*k)/3.4,(w.d+(p.m[1]-w.d)*k)/3.4]},oaseMat(p.id==='schale'||p.id==='bohne'?'sicht':'poolblau',.6));
  // Umgang aus Platten: deckt die Lücke im Gelände
  flae((i,j)=>{const k=i%N,q=-3.6*j/6,x=R[k][0]+no[k][0]*q,d=R[k][1]+no[k][1]*q;return V(x,d,.012+formY(x,d))},N,6,(i,j)=>{const k=i%N,q=-3.6*j/6;const M=o.P?5:2.4;return[(R[k][0]+no[k][0]*q)/M,(R[k][1]+no[k][1]*q)/M]},oaseMat(o.P?'sicht':'terrasse',.85));
  // Randsteine: rund, in Stücken mit Fuge
  const kn=Math.round(lae[N]/.62);for(let i=0;i<kn;i++){const a=i/kn*N,z=u=>{const k=Math.floor(u)%N,f=u-Math.floor(u),A=R[k],B=R[(k+1)%N];return V(A[0]+(B[0]-A[0])*f-no[k][0]*.03,A[1]+(B[1]-A[1])*f-no[k][1]*.03,.012)};t.stab(z(a+.04),z(a+N/kn-.04),.075,i%7===3?'#c9c0ad':i%5===1?'#ddd5c4':'#d5ccb9',9)}
  // Abfluss am tiefsten Punkt
  {const q=p.id==='niere'?[-1.8,24.6]:p.m,a=V(q[0],q[1],-p.tiefe(q[0],q[1])+.006);t.add(new T.CylinderGeometry(.2,.2,.012,18),'#5d666c',a[0],a[1],a[2]);t.add(new T.CylinderGeometry(.13,.13,.016,14),'#23282c',a[0],a[1],a[2])}
  // Einstiegsleiter
  {const i=p.id==='niere'?16:60,q=R[i],n=no[i],tx=-n[1]*.24,td=n[0]*.24;for(const s of [-1,1]){const b=[q[0]+tx*s,q[1]+td*s];let v=V(b[0]-n[0]*.55,b[1]-n[1]*.55,0);for(const [e,y] of [[-.55,.7],[-.4,.86],[-.15,.86],[.08,.7],[.12,-.9]]){const w=V(b[0]+n[0]*e,b[1]+n[1]*e,y);t.stab(v,w,.022,'#c3cbd2',7);v=w}}for(const y of [-.2,-.5,-.8])t.stab(V(q[0]+tx+n[0]*.11,q[1]+td+n[1]*.11,y),V(q[0]-tx+n[0]*.11,q[1]-td+n[1]*.11,y),.02,'#c3cbd2',6)}}
 // Liegen und Schirme, eine umgekippt
 if(!o.P)[[-9.6,17,.3,0],[-9.8,20,.1,0],[-10,38,-.4,1],[7.6,15,2.8,0],[20.5,42,2.6,0],[20.8,45,2.9,0]].forEach(([x,d,ro,um],k)=>{const c=Math.cos(ro),s=Math.sin(ro),b=(a,q,y)=>V(x+a*c+q*s,d-a*s+q*c,y+(um&&0)),f=k%2?'#e9e4d8':'#d8e6ea';for(const a of [-.3,.3]){t.stab(b(a,-.95,.32),b(a,.45,.32),.022,'#f2f2ee',6);t.stab(b(a,.45,.32),b(a,1,um?.32:.78),.022,'#f2f2ee',6);for(const q of [-.8,.35])t.stab(b(a,q,0),b(a,q,.32),.02,'#f2f2ee',6)}for(let i=0;i<9;i++)t.stab(b(-.29,-.9+i*.16,.34),b(.29,-.9+i*.16,.34),.035,f,5);for(let i=0;i<4;i++){const u=i/4;t.stab(b(-.29,.5+u*.5,(um?.34:.4+u*.36)),b(.29,.5+u*.5,(um?.34:.4+u*.36)),.035,f,5)}});
 if(!o.P)for(const [x,d,f] of [[-10.9,18.6,'#d86a4a'],[21.6,43.6,'#3f8f96']]){const a=V(x,d,0);t.stab(a,[a[0],a[1]+2.4,a[2]],.03,'#e8e4da',7);t.add(new T.ConeGeometry(1.5,.5,8,1,true),f,a[0],a[1]+2.35,a[2]);t.add(new T.ConeGeometry(1.49,.49,8,1),'#f1ead9',a[0],a[1]+2.33,a[2])}
 const m=new T.Mesh(t.fertig(),BKUN);m.castShadow=m.receiveShadow=true;g.add(m);return g}
function zusatzBau(o){if(o.leer)return new T.Group();
 // Runde 73: Betonteile der Betonoase und die zwei Holzrampen als eigene glatte Netze. Das Gelände bleibt darunter flach (OFFEN.grob)
 if(o.t==='oase'||o.t==='holzrampe')return oaseBau(o);if(o.t==='bad')return badBau(o);if(o.t==='lippe')return lippeBau(o);
 // Runde 62: Fahne neben dem Tisch, Torbogen mit Namen, Gipfelkreuz, Lawinenverbauung, Laterne im Schnee
 if(o.t==='fahne'){const g=new T.Group(),h=o.h||4.5,f=['#d8321e','#1d6fd6','#f2b21a','#2f8f5b'][(o.k||0)%4],t=new Teile();t.add(new T.CylinderGeometry(.045,.06,h+1,7),'#d8dde2',0,h/2-.5,0);const s=new T.Shape();s.moveTo(0,0);s.lineTo(0,h*.72);s.quadraticCurveTo(.95,h*.74,1.05,h*.6);s.lineTo(.75,0);t.add(new T.ExtrudeGeometry(s,{depth:.02,bevelEnabled:false}),f,.05,h*.26,0);t.add(new T.BoxGeometry(.62,.22,.03),'#ffffff',.42,h*.52,.01);const m=new T.Mesh(t.fertig(),BKUN);m.castShadow=true;g.add(m);return g}
 if(o.t==='tor'){const g=new T.Group(),b=o.b||16,h=5.6,t=new Teile(),y=s=>bergY(o.x+s*b/2*Math.cos(o.ro||0),o.d)-bergY(o.x,o.d);for(const s of [-1,1]){const y0=y(s)-.6;t.add(new T.BoxGeometry(1.1,h-y0+1.2,1.1),o.f,s*b/2,(h+1.2+y0)/2,0);t.add(new T.BoxGeometry(1.6,.6,1.6),'#2a2f36',s*b/2,y0+.6,0)}t.add(new T.BoxGeometry(b+1.1,1.7,.9),o.f,0,h+.4,0);const m=new T.Mesh(t.fertig(),BKUN);m.castShadow=true;g.add(m);
  const c=document.createElement('canvas');c.width=1024;c.height=128;const q=c.getContext('2d');q.fillStyle=o.f;q.fillRect(0,0,1024,128);q.fillStyle=o.f==='#f4c414'?'#15171a':'#ffffff';q.font='900 92px system-ui,sans-serif';q.textAlign='center';q.textBaseline='middle';q.fillText(o.s,512,68,980);const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=4;const w=Math.min(b-1,10.4),mt=new T.MeshStandardMaterial({map:tx,roughness:.7});for(const s of [1,-1]){const e=new T.Mesh(new T.PlaneGeometry(w,1.3),mt);e.position.set(0,h+.4,s*.46);if(s<0)e.rotation.y=Math.PI;g.add(e)}return g}
 if(o.t==='lifttor'){const g=new T.Group(),t=new Teile(),y0=bergY(o.x,o.d),cR=Math.cos(o.ro),sR=Math.sin(o.ro),Y=(x,z)=>bergY(o.x+x*cR-z*sR,o.d-x*sR-z*cR)-y0,B=TOR.b+.35,bl='#1767c8'; // Eingang: Zaun auf beiden Seiten, Matte, Tor mit Schild
  for(const s of [-1,1]){let v=null;for(let i=0;i<=5;i++){const z=-1+i*2.7,x=s*(B+(i>3?(i-3)*.7:0)),y=Y(x,z);t.add(new T.CylinderGeometry(.06,.06,1.6,7),'#e8edf2',x,y+.5,z);if(v)for(const h of [.55,1.1])t.stab([v[0],v[1]+h,v[2]],[x,y+h,z],.05,h>1?bl:'#e8edf2',5);v=[x,y,z]}
   const y=Y(s*B,0);t.add(new T.BoxGeometry(.34,4.4,.34),bl,s*B,y+1.6,0)}
  const h=Math.max(Y(-B,0),Y(B,0))+3.5;t.add(new T.BoxGeometry(2*B+.9,1.3,.36),bl,0,h,0);for(let i=0;i<5;i++)t.add(new T.BoxGeometry(2*TOR.b,.06,.9),i%2?'#3d4650':'#59646f',0,Y(0,i*1)+.04,i*1);
  t.add(new T.BoxGeometry(1,1.1,1.3),'#f4c414',(o.sd||1)*(B+1.1),Y((o.sd||1)*(B+1.1),0)+.4,0);const m=new T.Mesh(t.fertig(),BKUN);m.castShadow=true;g.add(m);
  const c=document.createElement('canvas');c.width=1024;c.height=224;const q=c.getContext('2d');q.fillStyle=bl;q.fillRect(0,0,1024,224);q.fillStyle='#fff';q.textAlign='center';q.textBaseline='middle';q.font='900 104px system-ui,sans-serif';q.fillText('LIFT  EINGANG',512,72,980);q.font='700 72px system-ui,sans-serif';q.fillText(o.s,512,170,980);const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=4;const mt=new T.MeshStandardMaterial({map:tx,roughness:.7});for(const s of [1,-1]){const e=new T.Mesh(new T.PlaneGeometry(2*B+.8,1.24),mt);e.position.set(0,h,s*.19);if(s<0)e.rotation.y=Math.PI;g.add(e)}return g}
 if(o.t==='kreuz'){const g=new T.Group(),t=new Teile();t.add(new T.BoxGeometry(.26,5.6,.26),'#6b4a32',0,2.3,0).add(new T.BoxGeometry(2.5,.26,.26),'#6b4a32',0,3.9,0);for(let i=0;i<7;i++)t.add(new T.DodecahedronGeometry(.5,0),'#767c86',Math.cos(i*.9)*.75,-.05,Math.sin(i*.9)*.75,i,i,0);for(const s of [-1,1])t.stab([0,3.2,0],[s*2.4,-.3,1.2],.02,'#9aa3ad');const m=new T.Mesh(t.fertig(),BKUN);m.castShadow=true;g.add(m);return g}
 if(o.t==='verbau'){const g=new T.Group(),t=new Teile(),y0=bergY(o.x,o.d);for(let i=0;i<=o.n;i++){const x=(i-o.n/2)*3.6,y=bergY(o.x+x,o.d)-y0;t.stab([x,y-.6,0],[x,y+3,1.1],.09,'#7c858e',6).stab([x,y+2.4,.9],[x,y-.4,-2.2],.07,'#7c858e',6);if(i<o.n){const y1=bergY(o.x+x+3.6,o.d)-y0;for(let k=0;k<6;k++)t.stab([x,y+.3+k*.5,.33+k*.18],[x+3.6,y1+.3+k*.5,.33+k*.18],.05,'#8b949d',5)}}const m=new T.Mesh(t.fertig(),BMAT);m.castShadow=true;g.add(m);return g}
 if(o.t==='lampe'&&!SK){const g=new T.Group(),t=new Teile(),s=-Math.sign(o.x+105)*(Math.abs(o.x+105)<67?-1:1);t.add(new T.CylinderGeometry(.06,.09,5,8),'#2a2f36',0,2,0).stab([0,4.4,0],[0,4.4,0.01],.02,'#2a2f36');t.add(new T.CylinderGeometry(.34,.12,.3,8),'#2a2f36',0,4.62,0).add(new T.CylinderGeometry(.2,.26,.34,8),'#ffe2ac',0,4.32,0).add(new T.SphereGeometry(.36,8,5,0,6.3,0,1.5),'#f6f9fc',0,4.7,0);const m=new T.Mesh(t.fertig(),BKUN);m.castShadow=true;g.add(m);return g}
 if(o.t==='bergst'&&(o.art==='csg'||o.art==='nagens'))return o.art==='csg'?csgHaus():nagensHaus();
 // Thermik (28.12.2026): fast unsichtbar. Man erkennt sie an der Quellwolke darüber; im Schlauch schrauben sich wenige blasse Flocken hoch, zwei Vögel kreisen
 if(o.t==='thermik'){const g=new T.Group(),w=new T.MeshStandardMaterial({color:'#ffffff',transparent:true,opacity:.93,roughness:1}),gr=new T.MeshStandardMaterial({color:'#b9c2ce',transparent:true,opacity:.9,roughness:1}),wo=new T.Group(),B=o.B||540;
  for(let i=0;i<12;i++){const a=i*2.4,r=i?24+((i*37)%34):0,q=new T.Mesh(new T.SphereGeometry(19+((i*53)%17),10,8),w);q.position.set(Math.cos(a)*r,12+((i*17)%24),Math.sin(a)*r);q.scale.y=.72;wo.add(q)}
  const u=new T.Mesh(new T.CylinderGeometry(60,66,7,18),gr);u.position.y=0;wo.add(u);wo.position.set((o.lee||0)*B,B+22,0);g.add(wo);
  const fl=[],fm=new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.16,depthWrite:false});for(let i=0;i<16;i++){const q=new T.Mesh(new T.SphereGeometry(.55,5,4),fm);g.add(q);fl.push(q)}
  const vg=[],vm=new T.MeshBasicMaterial({color:'#2b2b2e'});for(let i=0;i<2;i++){const v=new T.Group();for(const sx of [-1,1]){const f=new T.Mesh(new T.BoxGeometry(1.7,.06,.5),vm);f.position.set(sx*.8,.1,0);f.rotation.z=sx*.28;v.add(f)}g.add(v);vg.push(v)}
  // Wolkenschatten am Boden: daran sieht man die Thermik auch, wenn die Wolke über dem Bildrand steht
  {const n=12,rs=85,cx=(o.lee||0)*B*.5,y0=bergY(o.x,o.d),p=[],c=[],ix=[];for(let i=0;i<=n;i++)for(let k=0;k<=n;k++){const dx=cx+(k/n*2-1)*rs,dd=(i/n*2-1)*rs,q=Math.hypot(dx-cx,dd)/rs;p.push(dx,bergY(o.x+dx,o.d+dd)-y0+.7,-dd);c.push(0,0,0,.42*Math.max(0,1-q*q));if(i<n&&k<n){const a=i*(n+1)+k,b=a+n+1;ix.push(a,a+1,b,a+1,b+1,b)}}
   const e=new T.BufferGeometry();e.setAttribute('position',new T.Float32BufferAttribute(p,3));e.setAttribute('color',new T.Float32BufferAttribute(c,4));e.setIndex(ix);const sm=new T.Mesh(e,new T.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));g.add(sm);g.userData.sch=sm}
  g.userData.th={wo:wo,fl:fl,fm:fm,vg:vg,o:o,B:B,sm:g.userData.sch};return g}
 // Wendepunkt beim Streckenflug: hoher blasser Zylinder mit Ring
 if(o.t==='wende'){const g=new T.Group(),z=new T.Mesh(new T.CylinderGeometry(45,45,900,28,1,true),new T.MeshBasicMaterial({color:'#ffb020',transparent:true,opacity:.1,side:T.DoubleSide,depthWrite:false}));z.position.y=380;g.add(z);for(const h of [120,320,520]){const r=new T.Mesh(new T.TorusGeometry(45,.7,6,36),new T.MeshBasicMaterial({color:'#ffb020'}));r.rotation.x=Math.PI/2;r.position.y=h;g.add(r)}return g}
 if(o.t==='bau'&&o.hohl){const g=new T.Group(),h=o.h,ws=new T.MeshBasicMaterial({color:o.f,side:T.DoubleSide}),hz=new T.MeshBasicMaterial({color:'#b98d5a',side:T.DoubleSide}),dk=new T.MeshBasicMaterial({color:o.decke||'#f3f1ec',side:T.DoubleSide}),tr=new T.MeshBasicMaterial({color:'#8a9299'}),li=new T.MeshBasicMaterial({color:'#fffbe8'}),wand=(b,x,z,ry)=>{for(const [m,y0,y1] of [[hz,-1.5,3.2],[ws,3.2,h]]){const q=new T.Mesh(new T.PlaneGeometry(b,y1-y0),m);q.position.set(x,(y0+y1)/2,z);q.rotation.y=ry;g.add(q)}};
  // Halle von innen: helle Wände mit Holzband, Decke mit Trägern und Lichtbändern (selbstleuchtend, drinnen gibt es keine Sonne)
  wand(o.b,o.tf/2,0,Math.PI/2);wand(o.b,-o.tf/2,0,Math.PI/2);wand(o.tf,0,o.b/2,0);wand(o.tf,0,-o.b/2,0);const d=new T.Mesh(new T.PlaneGeometry(o.tf,o.b),dk);d.rotation.x=Math.PI/2;d.position.y=h;g.add(d);
  for(let z=-o.b/2+6;z<o.b/2;z+=9){const q=new T.Mesh(new T.BoxGeometry(o.tf,.7,.5),tr);q.position.set(0,h-.5,z);g.add(q);const l=new T.Mesh(new T.BoxGeometry(o.tf*.7,.12,.9),li);l.position.set(0,h-1,z+4.5);g.add(l)}return g}
 if(o.t==='bau'){const g=new T.Group(),F=['#e6d9bf','#d9b98f','#cfd4c6','#e2c9b4','#c9b8a0','#d8d2c4','#b9bdbf'],fc=o.f||F[o.k%F.length],h=o.h,u=1.5,wand=(b,x,z,ry)=>{const t=fensterTex().clone();t.needsUpdate=true;t.repeat.set(Math.max(1,Math.round(b/3.4)),Math.max(1,Math.round(h/3.2)));const m=new T.Mesh(new T.PlaneGeometry(b,h+u),new T.MeshStandardMaterial({color:fc,map:o.blind?null:t,roughness:.9}));m.position.set(x,(h-u)/2,z);m.rotation.y=ry;g.add(m)};
  wand(o.b,o.tf/2,0,Math.PI/2);wand(o.b,-o.tf/2,0,-Math.PI/2);wand(o.tf,0,o.b/2,0);wand(o.tf,0,-o.b/2,Math.PI);
  const d=new T.Mesh(new T.BoxGeometry(o.tf+.6,.5,o.b+.6),M(o.dach||'#5b5148',{roughness:.9}));d.position.y=h+.25;g.add(d);
  if(o.giebel){const s=new T.Shape();s.moveTo(-o.tf/2-.4,0);s.lineTo(o.tf/2+.4,0);s.lineTo(0,o.tf*.32);const q=new T.Mesh(new T.ExtrudeGeometry(s,{depth:o.b+.8,bevelEnabled:false}),M('#8a4a34',{roughness:.85}));q.position.set(0,h+.4,-o.b/2-.4);g.add(q)}
  return g}
 if(o.t==='bogen'){const g=new T.Group(),st=M('#b9b2a4',{roughness:.95}),y0=bergY(o.x,o.d),hy=o.hy-y0,ad=(bx,by,bz,x,y,z,m)=>{const q=new T.Mesh(new T.BoxGeometry(bx,by,bz),m||st);q.position.set(x,y,z);g.add(q)};
  ad(o.b+16,1.1,o.tf,0,hy+.55,0);ad(o.b+16,1,.5,0,hy+1.6,-o.tf/2+.25);ad(o.b+16,1,.5,0,hy+1.6,o.tf/2-.25);for(const s of [-1,1])ad(8,hy+3,o.tf,s*(o.b/2+4),hy/2-1.5,0);ad(o.b,.12,o.tf-1,0,hy+1.12,0,M('#3c3f44',{roughness:.9}));
  // dunkle Öffnung: der Bach kommt unter der Brücke hervor
  // Stirnseite nach Fotos der Eisbachbrücke: Steinwand mit drei flachen Bögen, Pfeiler dazwischen, Brüstung mit Pfosten
  ad(o.b,hy+1,.3,0,hy/2-.5,o.tf/2-.3,st);{const dkl=new T.MeshBasicMaterial({color:'#0b1014'}),r=o.b/6*.92,yw=-y0+.05;for(let i=-1;i<=1;i++){const c=new T.Mesh(new T.CircleGeometry(r,20,0,Math.PI),dkl);c.scale.y=Math.min(1,(hy-.5-yw)/r);c.position.set(i*o.b/3,yw,o.tf/2-.13);g.add(c)}for(const i of [-.5,.5])ad(.7,hy+1.2,.5,i*o.b/3,hy/2-.4,o.tf/2-.05)}
  for(let x=-o.b/2-7;x<=o.b/2+7;x+=1.1)ad(.22,.95,.22,x,hy+1.62,o.tf/2-.25,M('#a59e90',{roughness:.95}));ad(o.b+16,.2,.6,0,hy+2.15,o.tf/2-.25);return g}
 if(o.t==='leute')return gruppe(o); // Runde 65: richtige Figuren, ein Netz je Gruppe
 // Liftseil: ein Stück Seil von hier bis zum nächsten Punkt (Länge len, Höhenunterschied dy), 9 m über Grund; jedes dritte Stück trägt einen Sessel
 if(o.t==='seil'){const g=new T.Group(),dk=M('#2b3036',{roughness:.6,metalness:.4}),L=Math.hypot(o.len,o.dy),c=new T.Mesh(new T.CylinderGeometry(.045,.045,L,5),dk);c.rotation.x=-(Math.PI/2-Math.atan2(o.dy,o.len));c.position.set(0,9+o.dy/2,-o.len/2);g.add(c);
  {const z=o.gondel?gondelBau():sesselBau();z.position.set(0,9,0);g.add(z);g.userData.fahr={z:z,len:o.len,dy:o.dy,ph:(o.k||0)}}return g}
 // Terrain Sud (Nero 28.12.): weisses Zelt im Zirkus-Stil, Holzbühne wie ein Tipi (vorn offen), Sandkasten, Bude
 if(o.t==='zelt'){const g=new T.Group(),ws=M('#f4f2ec',{roughness:.85,side:T.DoubleSide}),hz=M('#6b4a32',{roughness:.9}),R=o.r||5,n=10;const k=new T.Mesh(new T.ConeGeometry(R,R*.55,n,1,true),ws);k.position.y=2.3+R*.275;g.add(k);const w=new T.Mesh(new T.CylinderGeometry(R,R,.5,n,1,true),ws);w.position.y=2.05;g.add(w);
  for(let i=0;i<n;i++){const a=i/n*6.2832,p=new T.Mesh(new T.CylinderGeometry(.05,.05,2.3,5),hz);p.position.set(R*Math.cos(a),1.15,R*Math.sin(a));g.add(p)}const m=new T.Mesh(new T.CylinderGeometry(.08,.08,2.3+R*.6,6),hz);m.position.y=(2.3+R*.6)/2;g.add(m);
  for(let i=0;i<n;i++){const a=(i+.5)/n*6.2832,f=new T.Mesh(new T.ConeGeometry(.16,.3,3),M(['#d8321e','#f2c230','#1d6fd6'][i%3],{roughness:.8}));f.position.set(R*Math.cos(a),1.85,R*Math.sin(a));f.rotation.x=Math.PI;g.add(f)}return g}
 if(o.t==='tipi'){const g=new T.Group(),hz=M('#9a7248',{roughness:.9,side:T.DoubleSide}),dk=M('#5b4630',{roughness:.9}),R=o.r||3.2,H=5.2;const k=new T.Mesh(new T.ConeGeometry(R,H,7,1,true,Math.PI*.3,Math.PI*1.4),hz);k.position.y=H/2+.4;g.add(k);const b=new T.Mesh(new T.CylinderGeometry(R*1.05,R*1.05,.4,12),dk);b.position.y=.2;g.add(b);
  for(let i=0;i<7;i++){const a=Math.PI*.3+i/6*Math.PI*1.4,p=new T.Mesh(new T.CylinderGeometry(.06,.07,H+1.2,5),dk);p.position.set(R*.5*Math.sin(a),H/2+.5,R*.5*Math.cos(a));p.rotation.set(Math.cos(a)*.52,0,-Math.sin(a)*.52);g.add(p)}return g}
 if(o.t==='sandk'){const g=new T.Group(),hz=M('#8a6a4a',{roughness:.9}),sd=M('#e2cf9a',{roughness:1}),b=o.b||3;for(const [x,z,bx,bz] of [[0,b/2,b,.15],[0,-b/2,b,.15],[b/2,0,.15,b],[-b/2,0,.15,b]]){const q=new T.Mesh(new T.BoxGeometry(bx,.35,bz),hz);q.position.set(x,.17,z);g.add(q)}const q=new T.Mesh(new T.BoxGeometry(b-.1,.2,b-.1),sd);q.position.y=.1;g.add(q);return g}
 // Lift-Station (Nero 28.12.): g 2 = grosse Bergstation mit Halle, Restaurant und Terrasse, g 1 = Station eines Sessellifts. Eigene Form, kein Nachbau
 // Vorab Gletscher nach Fotos: flacher dunkler Rundbau mit umlaufendem Glasband und weit auskragendem Dach. Crap Masegn: braunroter Holzbau mit Satteldach, daneben die helle Bahnhalle
 if(o.t==='bergst'&&o.art==='vorab'){const g=new T.Group(),dk=M('#2f2a26',{roughness:.8}),gl=M('#3d5566',{roughness:.12,metalness:.5}),sn=M('#f6f9fc',{roughness:.95}),ad=(geo,m,x,y,z)=>{const q=new T.Mesh(geo,m);q.position.set(x,y,z);g.add(q)};
  ad(new T.CylinderGeometry(12.5,12.5,5,36),dk,0,.5,0);ad(new T.CylinderGeometry(12.58,12.58,1.7,36),gl,0,1.6,0);ad(new T.CylinderGeometry(15.5,15.2,.55,36),dk,0,3.3,0);ad(new T.CylinderGeometry(15.3,15.5,.35,36),sn,0,3.75,0);ad(new T.BoxGeometry(10,4.5,9),dk,-17,1,3);ad(new T.BoxGeometry(10.6,.4,9.6),sn,-17,3.4,3);return g}
 if(o.t==='bergst'&&o.art==='masegn'){const g=new T.Group(),hz=M('#7a4634',{roughness:.85}),dk=M('#3a2f2a',{roughness:.8}),ws=M('#eeeeea',{roughness:.8}),gl=M('#27404f',{roughness:.1,metalness:.5}),sn=M('#f6f9fc',{roughness:.95}),ad=(geo,m,x,y,z)=>{const q=new T.Mesh(geo,m);q.position.set(x,y,z);g.add(q);return q};
  ad(new T.BoxGeometry(16,8,24),hz,-4,2,0);for(const sx of [-1,1])ad(new T.BoxGeometry(.25,1.3,20),gl,-4+sx*8.05,3,0);{const sh=new T.Shape();sh.moveTo(-8.8,0);sh.lineTo(8.8,0);sh.lineTo(0,5);const q=new T.Mesh(new T.ExtrudeGeometry(sh,{depth:25,bevelEnabled:false}),dk);q.position.set(-4,6,-12.5);g.add(q)}
  ad(new T.BoxGeometry(12,11,16),ws,11,3.5,4);ad(new T.BoxGeometry(12.5,.5,16.5),dk,11,9.2,4);ad(new T.BoxGeometry(12.8,.35,16.8),sn,11,9.6,4);ad(new T.BoxGeometry(8.5,6,.4),dk,11,3.2,-4.1);return g}
 if(o.t==='bergst'){const g=new T.Group(),bt=M('#8f9499',{roughness:.9}),hz=M('#6b4a32',{roughness:.85}),gl=M('#27404f',{roughness:.1,metalness:.5}),rt=M(o.f||'#d8321e',{roughness:.5,metalness:.2}),dk=M('#2b3036',{roughness:.7}),sn=M('#f4f7fa',{roughness:.95}),ad=(bx,by,bz,x,y,z,m)=>{const q=new T.Mesh(new T.BoxGeometry(bx,by,bz),m);q.position.set(x,y,z);g.add(q);return q};
  if(o.g>=2){ad(26,7,34,0,1.5,0,bt);ad(26.6,.6,34.6,0,5.3,0,dk);ad(27,.5,35,0,5.8,0,sn);ad(.3,3.2,30,13.1,2.6,0,gl);ad(.3,3.2,30,-13.1,2.6,0,gl);
   // Halle der Bahn: offen zur Seilachse (−z = bergab in Richtung o.ro)
   ad(16,8,18,0,9,6,rt);ad(16.6,.5,18.6,0,13.2,6,dk);ad(17,.4,19,0,13.6,6,sn);ad(12,5.5,.4,0,8.2,-3.1,dk);
   // Restaurant mit Holz und Terrasse
   ad(22,4.5,12,0,8,-10,hz);ad(22.4,.3,12.4,0,10.4,-10,dk);ad(22.8,.4,12.8,0,10.7,-10,sn);ad(20,2.6,.3,0,8.2,-16.1,gl);ad(30,.4,8,0,5.9,-21,hz);for(let i=-3;i<=3;i++)ad(.15,1.1,.15,i*4.6,6.6,-24.9,dk);ad(30,.12,.12,0,7.1,-24.9,dk);
   for(let i=0;i<4;i++){const q=new T.Mesh(new T.ConeGeometry(1.3,.9,8),M(['#d8321e','#f2c230'][i%2],{roughness:.8}));q.position.set(-9+i*6,8.2,-21);g.add(q);ad(.1,2,.1,-9+i*6,7,-21,dk)}
   const ms=new T.Mesh(new T.CylinderGeometry(.12,.12,9,6),dk);ms.position.set(11,18,10);g.add(ms)}
  else{ad(9,4.2,12,0,1.2,0,bt);ad(9.6,.4,12.6,0,3.5,0,dk);ad(10,.4,13,0,3.9,0,sn);ad(7,3.4,.3,0,1.9,-6.1,dk);ad(3.2,2.6,3.6,6.2,.8,2,hz);ad(3.6,.3,4,6.2,2.3,2,sn);
   const rd=new T.Mesh(new T.CylinderGeometry(2.6,2.6,.3,16),rt);rd.position.set(0,4.6,-7.5);g.add(rd);ad(.5,5,.5,0,2.2,-7.5,dk)}
  return g}
 return null}

// ===== Runde 70: Spur im Schnee. Querschnitt je Bildpunkt gerechnet: Rinne, steile Kante, körniger Wall aussen am Bogen, Schatten der sonnenseitigen Kante. So wirkt sie eingedrückt, ohne das Gelände zu verformen =====
const SPU={so:{value:new T.Vector3(0,1,0)}};
function spurMat(m){m.onBeforeCompile=q=>{Object.assign(q.uniforms,SPU);
 q.vertexShader=q.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 sq,se;varying vec4 vS,vE;').replace('#include <begin_vertex>','#include <begin_vertex>\nvS=sq;vE=se;');
 q.fragmentShader=q.fragmentShader.replace('#include <common>','#include <common>\nvarying vec4 vS,vE;uniform vec3 so;vec3 sp_g=vec3(0.);'+RAUSCH+`
float sp_h(vec2 p,float w,float h,float e,float oo){float a=abs(p.x),k=w+.05*(o_n(p*vec2(5.,3.1))-.5)+.03*(o_n(p*11.)-.5);
 float r=-h*(1.-smoothstep(k-.05,k+.035,a))*(1.-.35*e*clamp(p.x/w,-1.,1.));
 float s=step(0.,-p.x*e)*abs(e),b=h*(.34+.75*s)*(.35+1.1*o_n(p*vec2(4.3,3.7)+7.)*o_n(p*vec2(12.,9.)));
 return r+b*smoothstep(k-.01,k+.06,a)*(1.-smoothstep(k+.07,oo,a))+.012*(o_n(p*vec2(2.,31.)*.6)-.5)*(1.-smoothstep(k-.06,k,a));}`)
 .replace('#include <color_fragment>',`#include <color_fragment>
{vec2 p=vec2(vS.x,vS.w);float w=vS.y,h=vS.z,e=vE.z,oo=vE.w,E=.018+fwidth(p.x)*.6,H0=sp_h(p,w,h,e,oo),hx=(sp_h(p+vec2(E,0.),w,h,e,oo)-H0)/E,hy=(sp_h(p+vec2(0.,E*1.6),w,h,e,oo)-H0)/(E*1.6);
 vec2 cr=normalize(vE.xy+vec2(1e-5,0.)),al=vec2(cr.y,-cr.x);float fn=1.-smoothstep(.05,.3,fwidth(p.x));hx=clamp(hx,-1.6,1.6)*fn;hy=clamp(hy,-.9,.9)*fn*.7;
 vec2 gw=cr*hx+al*hy;sp_g=(viewMatrix*vec4(gw.x,0.,gw.y,0.)).xyz;
 float lx=dot(normalize(so.xz+vec2(1e-5)),cr)/max(.18,so.y/length(so.xz+vec2(1e-5))),sh=0.;for(int i=1;i<=4;i++){float d=float(i)*.05;sh=max(sh,smoothstep(0.,.03,sp_h(p+vec2(sign(lx)*d,0.),w,h,e,oo)-H0-d/max(.25,abs(lx))));}
 float tief=clamp(-H0/max(.02,h),0.,1.);diffuseColor.rgb*=mix(vec3(1.07,1.08,1.1),vec3(.8,.88,1.),tief*.75);diffuseColor.rgb*=mix(vec3(1.),vec3(.5,.62,.84),sh*.8*step(.02,so.y));
 float a=abs(p.x),rn=o_n(p*vec2(6.,5.))*.6+o_n(p*17.)*.4;diffuseColor.a*=1.-smoothstep(w+.03+(oo-w)*.25*rn,w+.06+(oo-w)*(.35+.6*rn),a);}`)
 .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\nnormal=normalize(normal-sp_g);')}}

// ===== Runde 72: Licht im Schnee für alle Schneewelten. Die Sonne steht tiefer und ist stärker, der Himmel hellt die Schatten weniger auf: Spuren, Wellen und der Fahrer werfen lange, klare Schatten =====
function schneeLicht(n){const k=1-Math.min(1,n*3),p=P.himmel.material.uniforms.p.value;p.y*=1-.36*k*Math.min(1,Math.max(0,(p.y-.18)/.3));p.normalize();P.hemi.intensity*=1-.2*k;sun.intensity*=1+.14*k}
// Schneestaub leuchtet gegen die Sonne, dadurch strahlt er in der Nachbearbeitung
const GL_=new T.Vector3();function gegenLicht(){if(!P.sp)return 1;cam.getWorldDirection(GL_);const s=SPU.so.value,a=Math.max(0,GL_.x*s.x+GL_.y*s.y+GL_.z*s.z);return 1+.55*a*a*(1-P.nacht)}

// ===== Runde 62: Bahnen, Pistenstangen, Wegweiser =====
// Geometrie sammeln: Teile mit eigener Farbe zu einem Netz
class Teile{constructor(){this.L=[];this.c=new T.Color()}
 add(g,f,x=0,y=0,z=0,rx=0,ry=0,rz=0){if(g.index)g=g.toNonIndexed();for(const k of Object.keys(g.attributes))if(k!=='position'&&k!=='normal')g.deleteAttribute(k);if(rx||ry||rz)g.applyMatrix4(new T.Matrix4().makeRotationFromEuler(new T.Euler(rx,ry,rz)));g.translate(x,y,z);this.c.set(f);const n=g.attributes.position.count,a=new Float32Array(n*3);for(let i=0;i<n;i++){a[i*3]=this.c.r;a[i*3+1]=this.c.g;a[i*3+2]=this.c.b}g.setAttribute('color',new T.BufferAttribute(a,3));this.L.push(g);return this}
 // Rohr durch Punkte
 rohr(P,r,f,n=6){const k=new T.CatmullRomCurve3(P.map(p=>new T.Vector3(...p)),false,'catmullrom',.2);return this.add(new T.TubeGeometry(k,Math.max(4,P.length*4),r,n,false),f)}
 stab(p,q,r,f,n=5){const a=new T.Vector3(...p),b=new T.Vector3(...q),g=new T.CylinderGeometry(r,r,a.distanceTo(b),n,1);g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),b.clone().sub(a).normalize()));return this.add(g,f,(p[0]+q[0])/2,(p[1]+q[1])/2,(p[2]+q[2])/2)}
 fertig(){const g=mergeGeometries(this.L);this.L=[];return g}}
const BMAT=new T.MeshStandardMaterial({vertexColors:true,roughness:.5,metalness:.25}),BSEIL=new T.MeshStandardMaterial({color:'#24282e',roughness:.6,metalness:.4}),BGLAS=new T.MeshPhysicalMaterial({color:'#8fb6cc',transparent:true,opacity:.34,roughness:.04,metalness:.4,side:T.DoubleSide,depthWrite:false}),BKUN=new T.MeshStandardMaterial({vertexColors:true,roughness:.8});
const SDK='#2a2f36',SST='#9aa3ad',SGU='#17191c';
// Rumpf einer Kabine: abgerundetes Rechteck, über die Höhe geformt. st = [[y,Mass]], von y bis y Fensterband
function rumpf(t,gl,br,la,st,fen,farb,dach,pf){const N=36,ec=a=>{const c=Math.cos(a),s=Math.sin(a),e=.42;return[Math.sign(c)*Math.pow(Math.abs(c),e)*br/2,Math.sign(s)*Math.pow(Math.abs(s),e)*la/2]},pos={},P=(k,i)=>{const [x,z]=ec((i%N)/N*6.28319+.0001);return[x*st[k][1],st[k][0],z*st[k][1]]};
 const quad=(L,a,b,c,d)=>L.push(...a,...b,...c,...a,...c,...d),B={k:[],d:[],p:[],g:[]};
 for(let k=0;k<st.length-1;k++){const f=st[k][0]>=fen[0]-.001&&st[k+1][0]<=fen[1]+.001;for(let i=0;i<N;i++){const a=P(k,i),b=P(k+1,i),c=P(k+1,i+1),d=P(k,i+1),L=f?(pf(i)?B.p:B.g):st[k][0]>=fen[1]-.001?B.d:B.k;quad(L,a,b,c,d)}}
 {const k=st.length-1;for(let i=0;i<N;i++)B.d.push(...P(k,i),0,st[k][0],0,...P(k,i+1));for(let i=0;i<N;i++)B.k.push(...P(0,i+1),0,st[0][0],0,...P(0,i))}
 const G=l=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(l,3));g.computeVertexNormals();return g};t.add(G(B.k),farb).add(G(B.d),dach).add(G(B.p),SDK);gl.push(G(B.g))}
const KAB={};
// Kabinen: Ursprung = Seil, −z = Fahrtrichtung. Zwei Netze: fest und Glas
function kabine(art){if(KAB[art])return KAB[art];const t=new Teile(),gl=[];
 if(art==='gondel'){ // Zehnerkabine: Klemme, gebogener Gehängearm, Federung, Kabine mit Fensterband, Türen, Skiköcher, Gummiring
  t.add(new T.BoxGeometry(.2,.26,.62),SDK,0,.02,0).add(new T.CylinderGeometry(.09,.09,.16,10).rotateZ(Math.PI/2),SST,.16,-.02,-.2).add(new T.CylinderGeometry(.09,.09,.16,10).rotateZ(Math.PI/2),SST,.16,-.02,.2);
  t.rohr([[.1,-.05,0],[.34,-.3,0],[.36,-.75,0],[.2,-1.12,0],[0,-1.3,0]],.07,SST,8).add(new T.CylinderGeometry(.12,.12,.5,10).rotateX(Math.PI/2),SDK,0,-1.34,0);
  for(const s of [-1,1])t.stab([0,-1.38,s*.2],[0,-1.74,s*.62],.045,SST).stab([-.55,-1.72,s*.62],[.55,-1.72,s*.62],.04,SDK);
  rumpf(t,gl,2.15,2.35,[[-4.2,.74],[-4.14,.9],[-3.95,.985],[-3.55,1],[-3.2,1],[-2.05,.965],[-1.92,.94],[-1.78,.84],[-1.72,.6]],[-3.2,-2.05],'#d8dde2',SDK,i=>i%9===4||i%18===0||i===17||i===35);
  t.add(new T.BoxGeometry(2.17,.24,2.2),'#d8321e',0,-3.38,0);
  t.add(new T.TorusGeometry(1.12,.05,6,28).rotateX(Math.PI/2).scale(.98,1,1.07),SGU,0,-3.98,0);t.add(new T.BoxGeometry(1.7,.05,1.9),'#4a5058',0,-4.02,0);
  for(const s of [-1,1]){t.add(new T.BoxGeometry(1.6,.42,.38),'#7a2a20',0,-3.62,s*.78).add(new T.BoxGeometry(1.6,.5,.09),'#7a2a20',0,-3.18,s*.95);t.add(new T.BoxGeometry(.03,1.95,.03),SGU,1.075,-2.95,s*.42).add(new T.BoxGeometry(.03,1.95,.03),SGU,1.075,-2.95,0);
   t.add(new T.BoxGeometry(.13,.5,.62),SDK,1.15,-3.55,s*.78);for(let i=0;i<3;i++)t.add(new T.BoxGeometry(.05,1.5,.05),['#f2b21a','#1d6fd6','#e8e8e4'][i],1.16,-2.95,s*(.58+i*.18))}
  KAB[art]={kl:0}}
 else if(art==='bahn'){ // Grosskabine: Laufwerk mit acht Rollen auf zwei Tragseilen, langes Gehänge, Kabine mit Fenstern rundum
  t.add(new T.BoxGeometry(.5,.34,4.4),SST,0,.38,0);for(let i=0;i<8;i++)for(const s of [-1,1])t.add(new T.CylinderGeometry(.2,.2,.1,12).rotateZ(Math.PI/2),SDK,s*.3,.2,-1.9+i*.543);
  t.add(new T.CylinderGeometry(.18,.18,.9,10).rotateZ(Math.PI/2),SDK,0,.2,0);for(const s of [-1,1]){t.stab([s*.32,.1,0],[s*.42,-4.6,s*.1],.1,SST,8).stab([s*.42,-4.6,-1.4],[s*.42,-4.6,1.4],.09,SDK,6);t.stab([s*.36,-2.6,0],[s*.42,-4.6,1.4],.055,SST).stab([s*.36,-2.6,0],[s*.42,-4.6,-1.4],.055,SST)}for(let i=0;i<5;i++)t.stab([-.36,-.6-i*.8,0],[.38,-.6-i*.8,0],.04,SST);
  rumpf(t,gl,3.5,7.4,[[-8.05,.86],[-7.95,.95],[-7.6,1],[-6.85,1],[-5.35,.975],[-5.1,.95],[-4.8,.86],[-4.72,.6]],[-6.85,-5.35],'#e9ebec',SST,i=>i%4===0);
  t.add(new T.BoxGeometry(3.53,.3,6.9),'#d8321e',0,-7.1,0).add(new T.BoxGeometry(3,.06,6.6),'#4a5058',0,-7.63,0);for(const s of [-1,1])t.add(new T.BoxGeometry(.04,2.3,.04),SGU,1.76,-6.4,s*.9).add(new T.BoxGeometry(.04,2.3,.04),SGU,1.76,-6.4,0);for(const s of [-1,1])t.stab([s*.9,-5.6,-3],[s*.9,-5.6,3],.03,SST);
  KAB[art]={}}
 else if(art==='schlepp'){t.add(new T.BoxGeometry(.16,.2,.4),SDK,0,.02,0).stab([.05,-.05,0],[.3,-.5,0],.035,SST).add(new T.CylinderGeometry(.24,.24,.2,14).rotateX(Math.PI/2),'#d8a02a',.32,-.72,0).stab([.32,-.9,0],[.32,-1.9,0],.018,SGU).stab([.32,-1.9,0],[.32,-2.75,0],.03,SST).stab([-.28,-2.75,0],[.92,-2.75,0],.045,'#8a5a30',7);KAB[art]={}}
 else{const pl=BAHNART[art].pl,b=pl*.5+.16,so=-3.14; // Sessel: Klemme, Bügelarm zur Mitte, Rahmen, Polster je Platz, Schliessbügel mit Fussrasten
  t.add(new T.BoxGeometry(.18,.24,.6),SDK,0,.02,0).add(new T.CylinderGeometry(.08,.08,.14,10).rotateZ(Math.PI/2),SST,.14,-.02,-.18).add(new T.CylinderGeometry(.08,.08,.14,10).rotateZ(Math.PI/2),SST,.14,-.02,.18);
  t.rohr([[.08,-.05,0],[.26,-.3,.06],[.24,-.9,.34],[0,-1.35,.42]],.06,SST,8).stab([0,-1.3,.42],[0,-1.75,.42],.07,SST,8);
  t.rohr([[-b/2,-1.95,.4],[-b/2+.25,-1.75,.42],[0,-1.72,.42],[b/2-.25,-1.75,.42],[b/2,-1.95,.4]],.05,SDK,7);for(const s of [-1,1])t.rohr([[s*b/2,-1.95,.4],[s*b/2,-2.7,.36],[s*b/2,so-.06,.22],[s*b/2,so-.1,-.3]],.045,SDK,7);
  t.stab([-b/2,so-.1,.2],[b/2,so-.1,.2],.04,SDK).stab([-b/2,so-.1,-.24],[b/2,so-.1,-.24],.04,SDK);
  for(let i=0;i<pl;i++){const x=(i-(pl-1)/2)*.5;t.add(new T.BoxGeometry(.46,.1,.5),'#2b3a4a',x,so-.02,-.03,.06).add(new T.BoxGeometry(.46,.64,.09),'#2b3a4a',x,so+.36,.3,.16).add(new T.BoxGeometry(.46,.1,.095),'#d8321e',x,so+.72,.36,.16)}
  t.rohr([[-b/2+.02,-2.35,.36],[-b/2+.04,so+.42,-.3],[-b/2+.3,so+.36,-.42],[b/2-.3,so+.36,-.42],[b/2-.04,so+.42,-.3],[b/2-.02,-2.35,.36]],.032,'#f2b21a',6);for(let i=0;i<pl;i+=2){const x=(i-(pl-1)/2)*.5+.25;t.stab([x,so+.36,-.42],[x,so-.62,-.6],.022,SST).stab([x-.24,so-.62,-.6],[x+.24,so-.62,-.6],.024,SST)}
  KAB[art]={}}
 const K=KAB[art];K.fest=t.fertig();if(gl.length){K.glas=gl[0]}return K}
// Kabine für die eigene Fahrt
function kabineEinzeln(art){if(art==='schlepp'){const g=new T.Group(),o=new Teile(),u=new Teile();o.add(new T.BoxGeometry(.16,.2,.4),SDK,0,.02,0).stab([.05,-.05,0],[.3,-.5,.1],.035,SST).add(new T.CylinderGeometry(.24,.24,.2,14).rotateX(Math.PI/2),'#d8a02a',.32,-.72,.1);
  // Der Bügel sitzt von vorn zwischen den Beinen hinter dem vorderen Oberschenkel, die Stange geht vor ihm hoch, die vordere Hand hält sie
  u.stab([0,1.85,-.34],[0,.72,-.05],.03,SST,8).stab([-.46,.72,-.05],[.46,.72,-.05],.045,'#8a5a30',8);for(const s of [-1,1])u.add(new T.SphereGeometry(.05,8,6),'#8a5a30',s*.46,.72,-.05);
  const a=new T.Mesh(o.fertig(),BMAT),b=new T.Mesh(u.fertig(),BMAT),c=new T.Mesh(new T.CylinderGeometry(.014,.014,1,5),BSEIL);g.add(a,b,c);b.castShadow=true;const y=new T.Vector3(0,1,0);g.userData.H=(H,q=0)=>{a.position.set(q,H,-2.6);const p=new T.Vector3(q+.32,H-.9,-2.5),e=new T.Vector3(0,1.85,-.34);c.position.copy(p).add(e).multiplyScalar(.5);c.scale.y=p.distanceTo(e);c.quaternion.setFromUnitVectors(y,e.sub(p).normalize())};g.userData.H(5);return g}
 const K=kabine(art),g=new T.Group(),m=new T.Mesh(K.fest,BMAT);m.castShadow=true;g.add(m);if(K.glas){const q=new T.Mesh(K.glas,BGLAS);q.renderOrder=3;g.add(q)}return g}
// Masten, Seile und Umlenkscheiben einer Bahn als ein Netz
function bahnNetz(L,i){const A=L.A,t=new Teile(),seil=[],ro=-L.ro,R=(x,z)=>[x*Math.cos(ro)+z*Math.sin(ro),-x*Math.sin(ro)+z*Math.cos(ro)],an=(g,f,m,x,y,z,rx,ry,rz)=>{if(rx||rz)g.applyMatrix4(new T.Matrix4().makeRotationFromEuler(new T.Euler(rx||0,0,rz||0)));const q=R(x,z);g.rotateY(ro);t.add(g,f,m.x+q[0],y,-m.d+q[1])};
 const gross=L.art==='bahn',zart=L.art==='schlepp',fb=['#7f8a94','#8b929a','#6f7f8c'][i%3];
 for(const m of L.masten){const H=m.y-m.b,Y=m.y,sp=A.sp,ar=2*sp+1;
  if(gross){ // Gitterstütze
   for(const sx of [-1,1])for(const sz of [-1,1]){const p=R(sx*2.6,sz*2.6),q=R(sx*.9,sz*.9);t.stab([m.x+p[0],m.b-1.5,-m.d+p[1]],[m.x+q[0],Y-1,-m.d+q[1]],.2,fb,6)}
   const n=Math.max(4,Math.round(H/4.5));for(let k=0;k<n;k++){const u=k/n,v=(k+1)/n,a=2.6-1.7*u,b=2.6-1.7*v,y0=m.b+(H-1)*u,y1=m.b+(H-1)*v;for(const [p,q] of [[[-a,-a],[b,-b]],[[a,-a],[b,b]],[[a,a],[-b,b]],[[-a,a],[-b,-b]]]){const c=R(...p),e=R(...q);t.stab([m.x+c[0],y0,-m.d+c[1]],[m.x+e[0],y1,-m.d+e[1]],.07,fb,4)}}
   an(new T.BoxGeometry(ar,.6,1.6),fb,m,0,Y-.9,0);for(const s of [-1,1]){an(new T.BoxGeometry(.9,.35,4.6),SDK,m,s*sp,Y-.35,0);an(new T.BoxGeometry(1.4,.06,3.4),SST,m,s*(sp-1.4),Y-.6,0)}continue}
  an(new T.CylinderGeometry(zart?.13:.27,zart?.2:.42,H+1.2,10),fb,m,0,m.b-1.5+(H+1.2)/2,0);
  an(new T.CylinderGeometry(zart?.4:.8,zart?.45:.9,.7,10),'#8f9296',m,0,m.b-.1,0);
  an(new T.BoxGeometry(ar,zart?.16:.34,zart?.16:.38),fb,m,0,Y-.62,0);if(!zart)an(new T.BoxGeometry(ar*.55,.2,.24),fb,m,0,Y-.92,0);
  // Rollenbatterie: Träger mit Rollen, das Seil liegt oben auf
  const nr=zart?2:6,lz=zart?.5:2.4;for(const s of [-1,1]){const u=m.u,e=(L.seil(Math.min(L.len,u+2))-L.seil(Math.max(0,u-2)))/4;an(new T.BoxGeometry(.1,.16,lz+.3),SDK,m,s*sp+.12,Y-.36,0,Math.atan(e));for(let k=0;k<nr;k++){const z=(k/(nr-1)-.5)*lz;an(new T.CylinderGeometry(zart?.13:.2,zart?.13:.2,.09,12).rotateZ(Math.PI/2),SGU,m,s*sp,Y-(zart?.16:.24)-e*z,z);if(!zart)an(new T.CylinderGeometry(.09,.09,.1,8).rotateZ(Math.PI/2),'#c9a23a',m,s*sp+.01,Y-.24-e*z,z)}
   if(!zart){an(new T.BoxGeometry(.7,.05,3),SST,m,s*(sp-.6),Y-.66,0);an(new T.BoxGeometry(.04,.04,3),'#e0b020',m,s*(sp-.95),Y+.35,0);for(const z of [-1.4,0,1.4])an(new T.BoxGeometry(.04,1,.04),'#e0b020',m,s*(sp-.95),Y-.15,z)}}
  if(!zart){for(const s of [-1,1])an(new T.BoxGeometry(.04,H-1.4,.04),SST,m,s*.17,m.b+1+(H-1.4)/2,.5);for(let y=1.4;y<H-.8;y+=.55)an(new T.BoxGeometry(.36,.035,.035),SST,m,0,m.b+y,.5);an(new T.BoxGeometry(.5,.34,.04),'#f4f4f0',m,0,m.b+3,-.42)}}
 // Umlenkscheiben an beiden Enden, waagrecht, und das Seil in einer Schlaufe darum
 if(!gross)for(const [u,s] of [[0,-1],[L.len,1]]){const y=L.seil(u),x=L.a[0]+Math.sin(L.ro)*u,d=L.a[1]+Math.cos(L.ro)*u,m={x,d};an(new T.TorusGeometry(A.sp,.13,6,30).rotateX(Math.PI/2),'#d8a02a',m,0,y,0);for(let k=0;k<4;k++)an(new T.BoxGeometry(A.sp*2,.08,.14).rotateY(k*Math.PI/4),fb,m,0,y,0);an(new T.CylinderGeometry(.3,.4,zart?A.st:1.4,10),fb,m,0,zart?y-A.st/2:y+.7,0)}
 // Seile
 const seile=gross?[-.3,.3]:[0];for(const s of [-1,1])for(const o of seile){const r=gross?.055:.036,st=[];for(let i=1;i<L.U.length;i++){const p=L.U[i-1],q=L.U[i],n=Math.max(2,Math.ceil((q.u-p.u)/9));for(let k=i>1?1:0;k<=n;k++)st.push(p.u+(q.u-p.u)*k/n)}
  const pos=[],nor=[],ix=[],K=5;st.forEach((u,j)=>{const y=L.seil(u),q=L.ort(u,s*(1+o/A.sp)),rx=Math.cos(L.ro),rz=Math.sin(L.ro);for(let k=0;k<K;k++){const a=k/K*6.2832,c=Math.cos(a),e=Math.sin(a);pos.push(q[0]+rx*c*r,y+e*r,-q[1]+rz*c*r);nor.push(rx*c,e,rz*c);if(j){const n0=(j-1)*K+k,n1=(j-1)*K+(k+1)%K;ix.push(n0,n0+K,n1,n1,n0+K,n1+K)}}});
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));g.setIndex(ix);seil.push(g)}
 const G=new T.Group(),S_=new T.Mesh(mergeGeometries(seil),BSEIL);S_.material.side=T.DoubleSide;G.add(S_);if(t.L.length){const m=new T.Mesh(t.fertig(),BMAT);m.castShadow=true;G.add(m)}G.userData.L=L;return G}
const BP={W:null,G:[],K:{},stX:null};
function bahnWeg(){for(const g of BP.G){world.remove(g);g.traverse(o=>{if(o.isMesh)o.geometry.dispose()})}BP.G=[];for(const k in BP.K)for(const m of BP.K[k].ms){world.remove(m);m.dispose()}BP.K={};for(const m of BP.st||[]){world.remove(m);m.dispose()}BP.st=null;for(const m of BP.tf||[]){world.remove(m);m.geometry.dispose();if(m.material.map){m.material.map.dispose();m.material.dispose()}}BP.tf=[];BP.stX=null}
const bM=new T.Matrix4(),bP=new T.Vector3(),bQ=new T.Quaternion(),bE=new T.Euler(0,0,0,'YXZ'),bS=new T.Vector3(1,1,1);
function bahnBild(px,pd,ich){const W=OFFEN.an?OFFEN.W:null,LI=W&&W.lifte&&W.lifte[0]&&W.lifte[0].seil?W.lifte:null,key=W?(LI||W.stangen||null):null;if(BP.W!==key){bahnWeg();BP.W=key;BP.i=0}if(!W)return;
 if(LI){while(BP.i<LI.length&&(BP.i<1||performance.now()%3<9)){const L=LI[BP.i],g=bahnNetz(L,BP.i);g.traverse(o=>{if(o.isMesh)o.geometry.computeBoundingSphere()});world.add(g);BP.G.push(g);BP.i++;if(BP.i%4===0)break}
  const nahL=[];for(const g of BP.G){const L=g.userData.L,u=klem((px-L.a[0])*Math.sin(L.ro)+(pd-L.a[1])*Math.cos(L.ro),0,L.len),q=Math.hypot(L.a[0]+Math.sin(L.ro)*u-px,L.a[1]+Math.cos(L.ro)*u-pd);g.visible=q<560;if(q<430)nahL.push([L,u,q])}
  const n={},t=performance.now()/1000,dt=Math.min(.1,t-(BP.t||t)),setz=(art,x,y,d,ro,nk,sw)=>{let k=BP.K[art];if(!k){const G=kabine(art);k=BP.K[art]={ms:[]};const MX=art==='bahn'?4:64;for(const [g,m] of [[G.fest,BMAT],[G.glas,BGLAS]])if(g){const q=new T.InstancedMesh(g,m,MX);q.frustumCulled=false;q.castShadow=m===BMAT;if(m===BGLAS)q.renderOrder=3;world.add(q);k.ms.push(q)}k.max=MX}const i=n[art]||0;if(i>=k.max)return;n[art]=i+1;bE.set(nk,-ro,sw);bM.compose(bP.set(x,y,-d),bQ.setFromEuler(bE),bS);for(const m of k.ms)m.setMatrixAt(i,bM)};
  BP.t=t;for(const [L,u0] of nahL){const A=L.A,ganz=2*L.len,mit=ich&&ich.L===L,iu=mit?ich.u*L.len:0;L.ph=(L.ph||0)+dt*(mit?ich.v:A.v);if(L.art==='bahn'){const T_=L.len/A.v+14,f=(t/T_)%2,e=x=>x*x*(3-2*x),h=Math.min(1,(f%1)*T_/(L.len/A.v)),g=f<1?e(h):1-e(h);for(const s of [1,-1]){const gg=mit?iu/L.len:g,u=6+(L.len-12)*(s>0?gg:1-gg),q=L.ort(u,s);if(Math.hypot(q[0]-px,q[1]-pd)<700&&!(mit&&s>0))setz('bahn',q[0],L.seil(u),q[1],L.ro+(s>0?0:Math.PI),0,.012*Math.sin(t*.7+s))}continue}
   const nk=Math.max(4,Math.round(ganz/A.kab)),ab=ganz/nk;for(let i=0;i<nk;i++){const p=(i*ab+L.ph)%ganz,auf=p<L.len,u=auf?p:ganz-p;if(Math.abs(u-u0)>330||u<3||u>L.len-3)continue;const s=auf?1:-1,q=L.ort(u,s);if(mit&&auf&&Math.abs(iu-u)<(L.art==='schlepp'?5:16))continue;if(Math.hypot(q[0]-px,q[1]-pd)>340)continue;setz(L.art,q[0],L.seil(u),q[1],L.ro+(auf?0:Math.PI),.045*Math.sin(t*.8+i*2.3),.06*Math.sin(t*1.1+i*1.7))}}
  for(const k in BP.K)for(const m of BP.K[k].ms){m.count=n[k]||0;m.visible=m.count>0;m.instanceMatrix.needsUpdate=true}}
 // Pistenstangen: nur die in der Nähe
 if(W.stangen){if(!BP.st){const N=420,mk=(g,f)=>{const m=new T.InstancedMesh(g,new T.MeshStandardMaterial({color:'#ffffff',roughness:.6}),N);if(f)m.material.color.set(f);m.frustumCulled=false;world.add(m);return m};BP.st=[mk(new T.CylinderGeometry(.055,.055,2.3,6).translate(0,.85,0)),mk(new T.CylinderGeometry(.062,.062,.12,6).translate(0,1.42,0),'#f6f6f2'),mk(new T.CylinderGeometry(.066,.066,.42,6).translate(0,1.8,0),'#ff6a13')];BP.st[0].castShadow=true}
  if(!BP.stX||Math.hypot(BP.stX[0]-px,BP.stX[1]-pd)>18){BP.stX=[px,pd];const c=new T.Color(),w=[];for(const s of W.stangen){if(Math.abs(s[0]-px)>250||Math.abs(s[1]-pd)>250)continue;const q=Math.hypot(s[0]-px,s[1]-pd);if(q<250)w.push([q,s])}w.sort((a,b)=>a[0]-b[0]);w.length=Math.min(w.length,420);let r=0;OFFEN.real(()=>{w.forEach(([q,s],i)=>{const g=1+Math.max(0,q-60)/260;bM.compose(bP.set(s[0],bergY(s[0],s[1]),-s[1]),bQ.identity(),bS.set(g*1.15,1,g*1.15));BP.st[0].setMatrixAt(i,bM);BP.st[0].setColorAt(i,c.set(PISTF[s[2]]));BP.st[1].setMatrixAt(i,bM);if(s[3])BP.st[2].setMatrixAt(r++,bM)})});bS.set(1,1,1);BP.st[0].count=BP.st[1].count=w.length;BP.st[2].count=r;for(const m of BP.st){m.instanceMatrix.needsUpdate=true;m.visible=m.count>0}if(BP.st[0].instanceColor)BP.st[0].instanceColor.needsUpdate=true;
   // Wegweiser
   for(const o of W.tafeln||[]){const q=Math.hypot(o.x-px,o.d-pd);if(q<170&&!o.m3){const cv=document.createElement('canvas');cv.width=512;cv.height=128;const g=cv.getContext('2d'),f=PISTF[o.st];g.fillStyle='#f7f7f3';g.fillRect(0,0,512,128);g.fillStyle=f;g.fillRect(0,0,512,128);g.fillStyle='#fff';g.fillRect(10,10,492,108);g.fillStyle=f;g.beginPath();g.arc(66,64,40,0,6.3);g.fill();g.fillStyle='#fff';g.beginPath();g.moveTo(66,92);g.lineTo(42,58);g.lineTo(58,58);g.lineTo(58,36);g.lineTo(74,36);g.lineTo(74,58);g.lineTo(90,58);g.fill();g.fillStyle='#14181e';let z=54;do{g.font='800 '+z+'px system-ui,sans-serif';z-=3}while(g.measureText(o.t).width>370&&z>20);g.textBaseline='middle';g.fillText(o.t,122,67);const tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=4;
     const G=new T.Mesh(new T.BoxGeometry(2.9,.725,.06),new T.MeshStandardMaterial({map:tx,roughness:.6}));{const uv=G.geometry.attributes.uv,no=G.geometry.attributes.normal;for(let i=0;i<uv.count;i++)if(Math.abs(no.getZ(i))<.5)uv.setXY(i,.002,.002)}const pf=new T.Mesh(new T.CylinderGeometry(.05,.05,2.8,6),BSEIL),p2=pf.clone();pf.position.set(-1.15,-1,-.06);p2.position.set(1.15,-1,-.06);G.add(pf,p2);OFFEN.real(()=>G.position.set(o.x,bergY(o.x,o.d)+2.15,-o.d));G.rotation.y=-o.ro;world.add(G);o.m3=G;BP.tf.push(G);G.userData.o=o}}
   BP.tf=(BP.tf||[]).filter(m=>{const o=m.userData.o;if(Math.hypot(o.x-px,o.d-pd)<230)return true;world.remove(m);m.geometry.dispose();m.material.map.dispose();m.material.dispose();o.m3=null;return false})}}}

// ===== Runde 65 (Nero 29.12., 12:55 «alle Welten auf High-End»): was in jeder Welt nah am Fahrer liegt, steht und wächst =====
// Eigene Bausteine für die Stadt- und Bergserien: aus einfachen Körpern gerechnet, je Baustein ein Netz mit Punktfarben. Stoffart siehe STOFF
const stoffG=(t,m=0)=>{const g=t.fertig(),n=g.attributes.position.count;g.setAttribute('aM',new T.BufferAttribute(new Float32Array(n).fill(m),1));return g};
const JACKE=['#c8452c','#2563a8','#d9a62a','#2f7f59','#e4e2da','#30353e','#8f4a78','#3d8f96','#6d7a3c','#b9622e'],HOSE=['#2a3140','#4a4f57','#5b4a38','#1f2329','#6a7482'],HAUT=['#e2bd9b','#c69270','#8a5d3e','#f0cdb0'],HAAR=['#2a1f18','#6b4a2c','#b98d4c','#1b1b1e','#8c8780'];
const EIGEN={
 // Mensch, 1,72 m: Schuhe, Beine, Becken, Jacke, Arme, Kopf, Haar oder Mütze. Sechzehn Fassungen: Haltung (hängend, jubelnd, filmend, verschränkt), Kleider, Winter ab 8
 person:v=>{const t=new Teile(),w=v>7,h=v%4,j=JACKE[(v*3+1)%10],ho=HOSE[v%5],ha=HAUT[(v*5+1)%4],hr=HAAR[(v*2+1)%5],r=w?1.14:1,sp=.1+.03*(v%3);
  for(const s of [-1,1]){t.add(new T.BoxGeometry(.1,.08,.26),w?'#23262b':'#e8e6df',s*sp,.04,-.04).add(new T.CylinderGeometry(.085*r,.06*r,.44,7),ho,s*sp,.28,0).add(new T.CylinderGeometry(.1*r,.085*r,.42,7),ho,s*(sp-.01),.68,0)}
  t.add(new T.CylinderGeometry(.165*r,.17*r,.2,9).scale(1,1,.72),ho,0,.92,0).add(new T.CylinderGeometry(.21*r,.165*r,.48,10).scale(1,1,.66),j,0,1.22,0).add(new T.SphereGeometry(.205*r,10,6,0,6.3,0,1.57).scale(1,.5,.68),j,0,1.45,0).add(new T.CylinderGeometry(.055,.06,.1,7),w?j:ha,0,1.54,0);
  const arm=(s,a,b,c)=>{t.stab(a,b,.056*r,j,6).stab(b,c,.045*r,w?j:h===1?ha:j,6).add(new T.SphereGeometry(.048,6,5),w?'#20242a':ha,...c)};
  for(const s of [-1,1]){const S=[s*.225*r,1.42,0];if(h===1)arm(s,S,[s*.36,1.62,-.06],[s*.3,1.9,-.08]);else if(h===2&&s>0)arm(s,S,[.27,1.2,-.16],[.07,1.5,-.34]);else if(h===3)arm(s,S,[s*.28,1.15,-.05],[-s*.06,1.2,-.24]);else arm(s,S,[s*.29,1.14,.02],[s*.26,.88,-.07])}
  if(h===2)t.add(new T.BoxGeometry(.15,.075,.012),'#15171a',.05,1.53,-.38);
  t.add(new T.SphereGeometry(.108,10,8).scale(.92,1.14,1),ha,0,1.68,-.005);if(w)t.add(new T.SphereGeometry(.119,10,6,0,6.3,0,1.65).scale(1,1.12,1.06),JACKE[(v*7+4)%10],0,1.7,.005).add(new T.SphereGeometry(.035,6,5),'#eeeeee',0,1.86,.01);else t.add(new T.SphereGeometry(.117,10,6,0,6.3,0,v%3?1.5:1.9).scale(1,1.1,1.06),v%5===0?j:hr,0,1.7,.014);if(!w&&v%5===0)t.add(new T.BoxGeometry(.15,.015,.12),j,0,1.71,-.14);return stoffG(t)},
 // Fangnetz am Pistenrand: Stangen, zwei Gurte, Maschen aus schmalen Bändern
 netz:()=>{const t=new Teile();for(const x of [-3,0,3])t.stab([x,-.4,0],[x,1.75,0],.035,'#e8e4da',6);for(const y of [.18,1.62])t.add(new T.BoxGeometry(6,.05,.02),'#c23a18',0,y,0);for(let i=0;i<24;i++){const x=-3+i*.25;t.add(new T.BoxGeometry(.018,1.46,.008),'#e2571e',x+.12,.9,0,0,0,.1*(i%2?1:-1))}for(let i=1;i<7;i++)t.add(new T.BoxGeometry(6,.016,.008),'#e2571e',0,.18+i*.205,0);return stoffG(t)},
 // Absperrgitter, Leitkegel, Abfalleimer, Holzstapel, Palette mit Kisten
 gitter:()=>{const t=new Teile(),f='#a9b1ba';t.rohr([[-1.1,.05,0],[-1.1,1.05,0],[1.1,1.05,0],[1.1,.05,0]],.022,f,6);t.add(new T.BoxGeometry(2.2,.03,.03),f,0,.2,0);for(let i=1;i<14;i++)t.stab([-1.1+i*.157,.2,0],[-1.1+i*.157,1.05,0],.008,f,4);for(const s of [-1,1])t.add(new T.BoxGeometry(.05,.03,.6),f,s*.9,.02,0);return stoffG(t)},
 kegel:()=>{const t=new Teile();t.add(new T.BoxGeometry(.38,.04,.38),'#22252a',0,.02,0).add(new T.CylinderGeometry(.035,.15,.62,12),'#e4581c',0,.35,0).add(new T.CylinderGeometry(.082,.112,.15,12),'#f3f1ea',0,.38,0);return stoffG(t)},
 eimer:()=>{const t=new Teile();t.add(new T.CylinderGeometry(.24,.21,.78,12),'#3b444c',0,.45,0).add(new T.CylinderGeometry(.27,.27,.07,12),'#23282d',0,.87,0).add(new T.CylinderGeometry(.215,.215,.09,12),'#3cb9a0',0,.62,0).add(new T.CylinderGeometry(.05,.05,.2,6),'#23282d',0,.05,0);return stoffG(t)},
 holzstoss:()=>{const t=new Teile();for(let r=0;r<4;r++)for(let i=0;i<8-r%2;i++){const x=-1.05+i*.29+(r%2)*.145;t.add(new T.CylinderGeometry(.14,.14,1.1,8),['#6b4c32','#7a593b','#5c422c'][(i+r)%3],x,.15+r*.25,0,Math.PI/2).add(new T.CylinderGeometry(.115,.115,1.12,8),'#c9a473',x,.15+r*.25,0,Math.PI/2)}return stoffG(t)},
 // Steg aus Brettern auf Pfählen, Ruderboot, Sonnenschirm mit Liege
 steg:()=>{const t=new Teile();for(let i=0;i<24;i++)t.add(new T.BoxGeometry(1.7,.05,.27),['#8b6f50','#7d6347','#977a59'][i%3],0,.5,-3.3+i*.29);for(const s of [-1,1]){t.add(new T.BoxGeometry(.09,.14,7),'#5d4934',s*.72,.41,0);for(const z of [-3.2,0,3.2])t.add(new T.CylinderGeometry(.085,.085,2.6,8),'#5d4934',s*.86,-.2,z)}return stoffG(t,1)},
 boot:()=>{const t=new Teile(),N=9,L=[],P=(u,s,y)=>{const b=Math.sqrt(Math.max(0,1-Math.pow(Math.abs(u*1.02-.08),2.6)))*.72;return[s*b*(y?1:.62),y?.56+.16*u*u:.08,-u*1.9]};for(let i=0;i<N;i++){const a=-1+2*i/N,b=-1+2*(i+1)/N;for(const s of [-1,1]){const p=P(a,s,0),q=P(b,s,0),r=P(b,s,1),o=P(a,s,1);L.push(...(s>0?[...p,...r,...q,...p,...o,...r]:[...p,...q,...r,...p,...r,...o]));L.push(...(s<0?[...p,...r,...q,...p,...o,...r]:[...p,...q,...r,...p,...r,...o]))}const p=P(a,-1,0),q=P(a,1,0),r=P(b,1,0),o=P(b,-1,0);L.push(...p,...q,...r,...p,...r,...o)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(L,3));g.computeVertexNormals();t.add(g,'#f0ede4');for(const z of [-.7,.35])t.add(new T.BoxGeometry(1.15,.05,.26),'#9a7550',0,.42,z);for(const s of [-1,1])t.stab([s*.3,.5,.9],[s*.95,.62,-.9],.022,'#b58a5c',5);return stoffG(t)},
 schirm:()=>{const t=new Teile();t.stab([0,0,0],[.12,2.2,0],.025,'#dcd8cd',6);const K=8;for(let i=0;i<K;i++){const a=i/K*6.283,b=(i+1)/K*6.283,g=new T.BufferGeometry(),A=[Math.cos(a)*1.25,1.86,Math.sin(a)*1.25],B=[Math.cos(b)*1.25,1.86,Math.sin(b)*1.25],C=[0,2.32,0];g.setAttribute('position',new T.Float32BufferAttribute([...C,...B,...A,...C,...A,...B],3));g.computeVertexNormals();t.add(g,'#ffffff'.replace('ffffff',i%2?'f2efe6':'e0663a'),.12,0,0)}t.add(new T.BoxGeometry(.6,.06,1.3),'#e9e4d6',1,.3,.1).add(new T.BoxGeometry(.6,.06,.6),'#e9e4d6',1,.5,.92,-.75);for(const x of [.75,1.25])for(const z of [-.45,.6])t.stab([x,0,z],[x,.3,z],.02,'#9a7550',5);return stoffG(t)},
 // Stadtbaum im Betonkübel: Stamm mit Ästen, Krone aus vielen kleinen Laubballen in drei Grüntönen
 stadtbaum:v=>{const t=new Teile(),r=zz(300+v*17);t.add(new T.CylinderGeometry(.82,.7,.55,8,1).rotateY(.39),'#9b9a94',0,.27,0).add(new T.CylinderGeometry(.7,.7,.06,8).rotateY(.39),'#3a2c20',0,.55,0).stab([0,.5,0],[.04,2.4,.02],.085,'#6a5440',7);const C=[['#47602a','#5c7834','#6f8a3e'],['#54682c','#6d7f34','#8a9440'],['#3f5a30','#4f6e3a','#638048']][v%3];
  for(let i=0;i<30;i++){const a=i*2.4,h=(i+.5)/30,R=(.45+1.05*Math.sin(Math.PI*(.12+.76*h)))*(.72+.36*r()),x=Math.cos(a)*R,y=2.3+h*2.3,z=Math.sin(a)*R,g=new T.IcosahedronGeometry(.42+.24*r(),1),p=g.attributes.position;for(let k=0;k<p.count;k++){const q=.72+.55*vnoise(p.getX(k)*5+i*3+40,p.getZ(k)*5+p.getY(k)*4+40);p.setXYZ(k,p.getX(k)*q*1.15,p.getY(k)*q*.8,p.getZ(k)*q*1.15)}g.computeVertexNormals();t.add(g,C[Math.min(2,Math.floor(h*2.2+r()*.9))],x,y,z);if(i%5===0)t.stab([.03,2.2,.02],[x*.7,y-.2,z*.7],.03,'#6a5440',4)}return stoffG(t)},
 // Fels mit Schneehaube (Winter) oder Moos (Sommer)
 brocken:v=>{const g=new T.IcosahedronGeometry(1,3),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=.62+.5*vnoise(x*1.5+v*7+20,z*1.5+y*1.9+20)+.16*vnoise(x*4+30,z*4+y*4+v*3+30);p.setXYZ(i,x*k*1.25,Math.max(-.3,y*k*.85),z*k)}g.computeVertexNormals();const n=g.attributes.normal,N=p.count,c=new Float32Array(N*3),m=new Float32Array(N),A=new T.Color('#6d7078'),B=new T.Color('#4c5058'),S=new T.Color(v>1?'#55692f':'#eef3fb'),q=new T.Color();for(let i=0;i<N;i++){const o=glatt((n.getY(i)-.45+.4*(vnoise(p.getX(i)*3+9,p.getZ(i)*3+9)-.5))/.2)*(v>1?.7:1);q.copy(A).lerp(B,vnoise(p.getX(i)*2+5,p.getY(i)*5+5)).lerp(S,o);c.set([q.r,q.g,q.b],i*3);m[i]=o>.6?4:0}g.deleteAttribute('uv');g.setAttribute('color',new T.BufferAttribute(c,3));g.setAttribute('aM',new T.BufferAttribute(m,1));return g}};
// Zuschauergruppe als ein einziges Netz
function gruppe(o){const g=new T.Group(),L=[],w=!SK;for(let i=0;i<o.n;i++){const k=(o.k||0)*3+i*5,q=eigenG('person',(k%8)+(w?8:0)).clone(),z=-(i-(o.n-1)/2)*(o.ab||.75);q.rotateY((((k*37)%11)/11-.5)*.9+(o.dreh===undefined?-Math.PI/2:o.dreh));const s=.93+((k*13)%7)*.022;q.scale(s,s,s);q.translate(((k*13)%7-3)*.07,o.hy||0,z);L.push(q)}const m=new T.Mesh(mergeGeometries(L),SMAT.matt);m.castShadow=m.receiveShadow=true;g.add(m);return g}
const EG={};function eigenG(n,v){const k=n+v;return EG[k]||(EG[k]=EIGEN[n](v))}
// ---- Streu: Gras, Schilf, Steine, Laub, Zweige und Schneebrocken rund um den Fahrer. Ein festes Gitter wandert mit: nur neue Zellen werden gerechnet ----
const STU={t:WU.t,uV:{value:new T.Vector2()}},streuM=(R,wind)=>{const m=new T.MeshStandardMaterial({vertexColors:true,roughness:.9,side:T.DoubleSide});m.onBeforeCompile=q=>{Object.assign(q.uniforms,STU);q.vertexShader=q.vertexShader.replace('#include <common>','#include <common>\nuniform float t;uniform vec2 uV;').replace('#include <begin_vertex>',`#include <begin_vertex>
{vec2 o=instanceMatrix[3].xz;float d=distance(o,uV);transformed*=1.-smoothstep(${(R*.72).toFixed(1)},${R.toFixed(1)},d);transformed*=smoothstep(1.6,3.4,distance(o,(inverse(modelMatrix)*vec4(cameraPosition,1.)).xz));${wind?'float b=position.y*position.y;transformed.x+=b*('+wind+'*(sin(t*1.7+o.x*.35+o.y*.21)+.5*sin(t*3.9+o.x*1.3)));transformed.z+=b*'+wind+'*.6*cos(t*1.3+o.y*.4);':''}}`)};m.customProgramCacheKey=()=>'streu'+R+wind;return m};
const halme=(n,h,br,A,B,sp,sd)=>{const p=[],c=[],no=[],r=zz(sd),a=new T.Color(A),b=new T.Color(B),q=new T.Color();for(let i=0;i<n;i++){const w=r()*6.283,x=Math.cos(w)*sp*Math.sqrt(r()),z=Math.sin(w)*sp*Math.sqrt(r()),v=r()*6.283,l=h*(.55+.45*r()),dx=Math.cos(v)*br,dz=Math.sin(v)*br,lx=Math.cos(v+1.4)*l*.34*r(),lz=Math.sin(v+1.4)*l*.34*r(),M1=[x+lx*.35,l*.55,z+lz*.35];const T1=[x-dx,-.05,z-dz,x+dx,-.05,z+dz,M1[0]+dx*.8,M1[1],M1[2]+dz*.8,x-dx,-.05,z-dz,M1[0]+dx*.8,M1[1],M1[2]+dz*.8,M1[0]-dx*.8,M1[1],M1[2]-dz*.8,M1[0]-dx*.8,M1[1],M1[2]-dz*.8,M1[0]+dx*.8,M1[1],M1[2]+dz*.8,x+lx,l,z+lz];p.push(...T1);for(let k=0;k<9;k++){q.copy(a).lerp(b,klem(T1[k*3+1]/h,0,1));c.push(q.r,q.g,q.b);no.push(0,1,0)}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(no,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));return g};
// Runde 72: Steine mit gebrochener Form, weichen Kanten, Flecken und im Winter Schnee obenauf
const stein72=(winter,s)=>{const g=new T.IcosahedronGeometry(1,2),p=g.attributes.position,N=p.count,c=new Float32Array(N*3),A=new T.Color('#83817d'),B=new T.Color('#4f4e50'),M=new T.Color('#6c705a'),W=new T.Color(1.32,1.36,1.44),q=new T.Color(),nn=new T.Vector3();
 for(let i=0;i<N;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=.66+.46*vnoise(x*1.35+21,z*1.35+y*1.6+24)+.16*vnoise(x*3.6+31,z*3.6+y*3.6+37),fl=Math.max(0,x*.75+y*.5+z*.42-.62)*.75;p.setXYZ(i,(x-fl*.75)*k*1.15,Math.max(-.32,(y-fl*.5)*k*.78),(z-fl*.42)*k*.95)}
 g.computeVertexNormals();const n=g.attributes.normal;for(let i=0;i<N;i++){const X=p.getX(i),Y=p.getY(i),Z=p.getZ(i);nn.set(X/1.3,Y*1.5+.12,Z).normalize();nn.set(n.getX(i)*.6+nn.x*.4,n.getY(i)*.6+nn.y*.4,n.getZ(i)*.6+nn.z*.4).normalize();n.setXYZ(i,nn.x,nn.y,nn.z);q.copy(B).lerp(A,.25+.75*vnoise(X*4+11,Z*4+Y*5+13));if(!winter)q.lerp(M,.5*glatt((nn.y-.35)/.4)*vnoise(X*3+5,Z*3+9));else q.lerp(W,glatt((nn.y-.5+.5*(vnoise(X*3.4+7,Z*3.4+3)-.5))/.18));c[i*3]=q.r;c[i*3+1]=q.g;c[i*3+2]=q.b}
 g.deleteAttribute('uv');g.setAttribute('color',new T.BufferAttribute(c,3));g.scale(s,s,s);return g};
const kiesel=(f,s)=>{const t=new Teile();t.add(new T.IcosahedronGeometry(1,0).scale(1,.62,.85),f).add(new T.OctahedronGeometry(.6,0).scale(1,.6,1),f,1.25,-.1,.4);const g=t.fertig();g.scale(s,s,s);return g};
const zweige=()=>{const t=new Teile(),r=zz(41);for(let i=0;i<9;i++){const a=r()*6.283,h=.3+.45*r(),x=Math.cos(a)*.28*h,z=Math.sin(a)*.28*h;t.stab([0,-.1,0],[x,h*.6,z],.008,'#4a3626',4).stab([x,h*.6,z],[x*1.9,h,z*1.7],.005,'#5b4430',3).stab([x,h*.6,z],[x*1.1-z*.5,h*.92,z*1.1+x*.5],.0045,'#5b4430',3).add(new T.OctahedronGeometry(.026,0).scale(1.3,.6,1),'#eef3fb',x*1.9,h,z*1.7)}return t.fertig()};
const blatt=()=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([-.09,.02,0,0,.035,.05,.1,.02,0,-.09,.02,0,.1,.02,0,0,.045,-.05],3));g.setAttribute('normal',new T.Float32BufferAttribute([0,1,0,0,1,0,0,1,0,0,1,0,0,1,0,0,1,0],3));g.setAttribute('color',new T.Float32BufferAttribute(new Array(18).fill(1),3));return g};
const HERBST=['#a8612a','#8c4a22','#b98a34','#6f6a2c','#7a3a20'].map(c=>new T.Color(c)),HELL=new T.Color('#ffffff');
let STREU=null;function streuArten(){if(STREU)return STREU;const sk=(x,d)=>bodenAn(x,d),nass=(x,d)=>wasserY(x,d)>bergY(x,d)-.02,frei=(x,d)=>Math.abs(formY(x,d))<.12;
 const winter=()=>!SK&&WE!=='grotte',W=()=>OFFEN.an?OFFEN.W:{};
 return STREU=[
 {n:'gras',c:.95,M:48,geo:()=>halme(8,.42,.017,'#2c4416','#8a9a48',.42,7),wind:.12,an:()=>SK,s:(x,d,r)=>{const b=sk(x,d);return b[0]>.7&&vnoise(x*.16+3,d*.16)>.3&&!nass(x,d)&&frei(x,d)?.55+.75*r:0},f:(r,x,d)=>[.8+.45*r,.85+.3*r,.75+.3*vnoise(x*.07,d*.07)]},
 {n:'schilf',c:1.05,M:40,geo:()=>halme(9,1.7,.02,'#4a5a22','#b6a862',.4,19),wind:.035,an:()=>SK&&(WA()||OFFEN.an)&&!/^(gracht|becken|brand|osurf\d)$/.test(WE),s:(x,d,r)=>{const w=wasserY(x,d),h=bergY(x,d);if(w<-1e8){const u=WA()&&!OFFEN.an?Math.abs(x)-uferX(d,x):9;return u>-.2&&u<1.4&&vnoise(x*.1+9,d*.045+4)>.56?.7+.5*r:0}return w-h>-.1&&w-h<.5&&vnoise(x*.05+9,d*.05+4)>.55&&[[2,0],[-2,0],[0,2],[0,-2]].some(q=>!nass(x+q[0],d+q[1]))?.7+.5*r:0},f:r=>[.85+.3*r,.85+.25*r,.8]},
 {n:'stein',c:2.3,M:30,geo:()=>stein72(!SK,.14),an:()=>WE!=='grotte',s:(x,d,r)=>{if(SK){const b=sk(x,d);return b[0]>.55&&r>.8&&!nass(x,d)?.5+2*(r-.8)*5*.6:0}return praep(x,d)<.3&&r>.86&&vnoise(x*.05,d*.05+7)>.45?1+(r-.86)*18:0},f:r=>[.75+.4*r,.75+.4*r,.78+.4*r]},
 {n:'laub',c:1.5,M:34,geo:blatt,an:()=>SK&&!WA()&&!(OFFEN.an&&W().halle)&&WE!=='ohalle',s:(x,d,r)=>{const b=sk(x,d);return b[1]+b[2]+b[3]>.6&&r>.55&&vnoise(x*.12+31,d*.12)>.5&&frei(x,d)?.4+.45*r:0},herbst:1},
 {n:'zweige',c:3.4,M:30,geo:zweige,an:winter,s:(x,d,r)=>praep(x,d)<.3&&r>.72&&vnoise(x*.03+5,d*.03)>.42?.6+(r-.72)*3:0,f:r=>[1,1,1]},
 {n:'brocken',c:1.25,M:40,geo:()=>kiesel('#e9eff9',.075),an:winter,s:(x,d,r)=>{const p=praep(x,d);return r>(p>.5?.88:.62)?p>.5?.35+.5*r*r:.6+1.5*Math.pow((r-.62)/.38,3):0},f:()=>[1,1,1]}]}
const stM4=new T.Matrix4(),stQ=new T.Quaternion(),stE=new T.Euler(),stV=new T.Vector3(),stS=new T.Vector3(),stC=new T.Color();
function streuBild(){const L=streuArten(),px=OFFEN.an?OFFEN.px:S.x,pd=OFFEN.an?OFFEN.pd:S.d;STU.uV.value.set(px,-pd);
 for(const a of L){const an=a.an()&&QL.lv<3&&!window.OHNES;if(!an){if(a.m)a.m.visible=false;continue}const M=a.M,n=M*M;
  if(!a.m){a.m=new T.InstancedMesh(a.geo(),streuM(M*a.c*.5,a.wind||0),n);a.m.frustumCulled=false;a.m.receiveShadow=true;a.id=new Array(n).fill('');a.pm=new Float32Array(n*16);a.pc=new Float32Array(n*3);a.da=new Uint8Array(n);a.m.instanceMatrix.setUsage(T.DynamicDrawUsage);a.m.instanceColor=new T.InstancedBufferAttribute(new Float32Array(n*3),3);world.add(a.m)}
  if(a.w!==BAU){a.w=BAU;a.id.fill('');a.da.fill(0)}if(a.m.parent!==world)world.add(a.m);a.m.visible=a.m.count>0;
  const ci=Math.floor(px/a.c),cj=Math.floor(pd/a.c);if(a.ci===ci&&a.cj===cj&&a.voll&&a.w2===BAU){continue}a.ci=ci;a.cj=cj;a.w2=BAU;let rest=a.neu?260:900;a.neu=1;a.voll=1;const H=M>>1;
  OFFEN.real(()=>{for(let j=-H;j<M-H&&rest>0;j++)for(let i=-H;i<M-H;i++){const I=ci+i,J=cj+j,k=((I%M)+M)%M+(((J%M)+M)%M)*M,id=I*65536+J;if(a.id[k]===id)continue;if(rest--<=0){a.voll=0;break}a.id[k]=id;
   const r=ih(I*7+a.M,J*13+3),r2=ih(I*5+11,J*3+a.M),x=(I+.1+.8*r2)*a.c,d=(J+.1+.8*ih(I+77,J*9))*a.c,s=a.s(x,d,r);if(s>0){stE.set(0,r2*6.283,0);stM4.compose(stV.set(x,bergY(x,d),-d),stQ.setFromEuler(stE),stS.setScalar(s));if(a.herbst)stC.copy(HERBST[Math.floor(r2*4.99)]);else{const f=a.f(r2,x,d);stC.setRGB(f[0],f[1],f[2])}stC.toArray(a.pc,k*3);stM4.toArray(a.pm,k*16);a.da[k]=1}else a.da[k]=0}});
  let q=0;const A=a.m.instanceMatrix.array,B=a.m.instanceColor.array;for(let k=0;k<n;k++)if(a.da[k]){for(let e=0;e<16;e++)A[q*16+e]=a.pm[k*16+e];B[q*3]=a.pc[k*3];B[q*3+1]=a.pc[k*3+1];B[q*3+2]=a.pc[k*3+2];q++}a.m.count=q;a.m.visible=q>0;
  a.m.instanceMatrix.needsUpdate=true;a.m.instanceColor.needsUpdate=true}}
// ---- Berge am Horizont: jede Welt hat ihre eigene Kette statt überall dieselbe ----
const BERGFIX={laax:1,schnee:1,aare:1};
function bergeNeu(){const h=(a,b)=>ih(a*31+[...WE].reduce((q,c)=>q*7+c.charCodeAt(0)|0,3),b),g=SK?P.rgS:P.rg,fix=BERGFIX[WE],k=fix?'':WE;if(P.rgK===undefined)P.rgK={};const n=SK?'s':'w';if((P.rgK[n]||'')===k)return;P.rgK[n]=k;const F=P.rgF[SK?1:0];for(const m of g.children.slice()){if(m===F)continue;g.remove(m);m.geometry.dispose()}for(const m of F.children.slice())F.remove(m);
 const a=fix?.5:h(1,1),b=fix?.5:h(2,1),c=fix?0:h(3,1)*40,L=SK?[kette(2000,fix?430:300+330*a,3.4+c,'#5f7a86','#90a8b0','#c9d2d4'),kette(1450,fix?210:130+190*b,7.7+c,'#3f5a48','#5f7a52','#aeb9ae')]:[kette(2000,fix?760:560+470*a,2.1+c,'#7489b4','#e6eefb','#cfe0f5'),kette(1500,fix?470:300+380*b,5.3+c,'#50618a','#ffffff','#cfe0f5')];
 for(const m of L){g.add(m);const q=m.clone();q.frustumCulled=false;F.add(q)}}
// ===== Runde 66: eigener Rider auf der Figur. RIDER (rider10.js) hält die Daten, hier werden Gesicht, Farben und Brett gebaut =====
const brettBild=(art,unten)=>{const c=document.createElement('canvas');c.width=1024;c.height=256;const x=c.getContext('2d'),r=zz(art.length*97+(unten?5:1)),H={esche:['#d9bd8c','#b08a55'],nuss:['#7a5236','#4a2f1e'],zeder:['#b8693f','#7e3f24'],birke:['#e8d9b8','#c2a878']}[art]||['#d9bd8c','#b08a55'];
 x.fillStyle=H[0];x.fillRect(0,0,1024,256); // Furnier: Fasern und Flammen, selbst gezeichnet
 for(let i=0;i<150;i++){const y=r()*256,a=6+r()*22,f=.4+r();x.strokeStyle=H[1];x.globalAlpha=.08+.2*r();x.lineWidth=.6+2.2*r();x.beginPath();for(let q=0;q<=1024;q+=16)x.lineTo(q,y+Math.sin(q*.004*f+i)*a+Math.sin(q*.013+i*2)*3);x.stroke()}x.globalAlpha=1;
 const F={esche:['#1f3a3d','#e0663a'],nuss:['#efe3cc','#3cb9a0'],zeder:['#16323a','#f0e6cf'],birke:['#b5462c','#28362a']}[art]||['#1f3a3d','#e0663a'];
 if(art==='esche'){for(let i=0;i<7;i++){x.fillStyle=F[i%2];x.globalAlpha=.9;x.beginPath();x.moveTo(110+i*22,256);x.lineTo(190+i*22,0);x.lineTo(200+i*22,0);x.lineTo(120+i*22,256);x.fill()}x.beginPath();x.arc(790,128,74,0,7);x.lineWidth=16;x.strokeStyle=F[0];x.stroke()}
 else if(art==='nuss'){x.strokeStyle=F[0];x.lineWidth=3;for(let i=0;i<13;i++){x.beginPath();for(let q=0;q<=1024;q+=8)x.lineTo(q,250-i*13-70*Math.exp(-Math.pow((q-330)/90,2))*(1-i/15)-105*Math.exp(-Math.pow((q-700)/130,2))*(1-i/15));x.stroke()}}
 else if(art==='zeder'){x.fillStyle=F[0];x.beginPath();x.moveTo(0,190);for(let q=0;q<=1024;q+=8)x.lineTo(q,165+32*Math.sin(q*.011)+12*Math.sin(q*.031));x.lineTo(1024,256);x.lineTo(0,256);x.fill();x.strokeStyle=F[1];x.lineWidth=5;x.beginPath();for(let q=0;q<=1024;q+=8)x.lineTo(q,146+32*Math.sin(q*.011)+12*Math.sin(q*.031));x.stroke()}
 else{for(let i=0;i<34;i++){x.fillStyle=F[i%2];const X=60+r()*900,Y=r()*256;x.save();x.translate(X,Y);x.rotate(r()*3);x.beginPath();x.moveTo(-15,0);x.quadraticCurveTo(0,-9,15,0);x.quadraticCurveTo(0,9,-15,0);x.fill();x.restore()}}
 x.globalAlpha=1;const B=unten?620:300;wort(x,512-B/2,128-B*HOCH/2,B,unten?'#14202e':'#ffffff',unten?PETROL:MINT);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t};
function brettNeu(M_,q){const g=M_.brett;if(!g.userData.alt)g.userData.alt=g.children.slice(0,3);for(const m of g.userData.neu||[]){g.remove(m);m.geometry.dispose()}g.userData.neu=[];const std=!q||q.bild==='labor';for(const m of g.userData.alt)m.visible=std;if(std)return;
 // −z = Nose. Masse des Bretts auf die Grösse der Figur: 158 cm lang entspricht halber Länge 1.0, 258 mm Taille .223
 const LZ=q.l/158,W=v=>v/258*.223,no=W(q.no),ta=W(q.t),wa=W(q.w),E1=.74*LZ,hw=z=>{const n=z<0,a=Math.abs(z),en=n?no:ta,sp=n?1+q.x[0]:1;if(a<E1)return wa+(en-wa)*Math.pow(a/E1,2);const u=(a-E1)/(LZ*sp-E1);return en*Math.sqrt(Math.max(0,1-Math.pow(Math.min(1,u),n?2.1:2.5)))},z0=-LZ*(1+q.x[0]),z1=LZ,hy=z=>{const a=Math.max(0,Math.abs(z)-.71*LZ);return .045+a*a*(z<0?2.3:1.9)};
 const NZ=64,NX=8,zv=(i,u)=>{let z=z0+(z1-z0)*i/NZ;if(q.x[1]&&z>LZ*.66)z-=(z-LZ*.66)*.62*Math.pow(1-Math.abs(u),1.3);return z};
 for(const oben of [1,0]){const p=[],uv=[],ix=[];for(let i=0;i<=NZ;i++){const zz0=z0+(z1-z0)*i/NZ,w=hw(zz0);for(let k=0;k<=NX;k++){const u=-1+2*k/NX,z=zv(i,u);p.push(u*w,hy(z)+(oben?.03:0),z);uv.push(i/NZ,.5+.5*u*w/.29);if(i<NZ&&k<NX){const a=i*(NX+1)+k,b=a+NX+1;oben?ix.push(a,b,a+1,a+1,b,b+1):ix.push(a,a+1,b,a+1,b+1,b)}}}const e=new T.BufferGeometry();e.setAttribute('position',new T.Float32BufferAttribute(p,3));e.setAttribute('uv',new T.Float32BufferAttribute(uv,2));e.setIndex(ix);e.computeVertexNormals();const m=new T.Mesh(e,new T.MeshStandardMaterial({map:brettBild(q.bild,!oben),roughness:.35}));m.castShadow=m.receiveShadow=true;g.add(m);g.userData.neu.push(m)}
 {const p=[],ix=[];for(const s of [-1,1])for(let i=0;i<=NZ;i++){const zz0=z0+(z1-z0)*i/NZ,w=hw(zz0)*s,z=zv(i,1),b=p.length/3;p.push(w,hy(z),z,w,hy(z)+.03,z);if(i<NZ)ix.push(b,b+1,b+2,b+1,b+3,b+2)}const e=new T.BufferGeometry();e.setAttribute('position',new T.Float32BufferAttribute(p,3));e.setIndex(ix);e.computeVertexNormals();const m=new T.Mesh(e,new T.MeshStandardMaterial({color:'#aab4c0',metalness:.6,roughness:.35,side:T.DoubleSide}));g.add(m);g.userData.neu.push(m)}}
const OVAL=[10,338,297,332,284,251,389,356,454,323,361,288,397,365,379,378,400,377,152,148,176,149,150,136,172,58,132,93,234,127,162,21,54,103,67,109];
// Augen und Mund sind im Netz offen: mit dem Foto füllen
const LOCH=[[33,7,163,144,145,153,154,155,133,173,157,158,159,160,161,246],[263,249,390,373,374,380,381,382,362,398,384,385,386,387,388,466],[78,95,88,178,87,14,317,402,318,324,308,415,310,311,312,13,82,81,80,191]].flatMap(r=>{const t=[],n=r.length;let a=0,b=n-1;while(b-a>1){t.push(r[a],r[a+1],r[b]);a++;if(b-a>1){t.push(r[a],r[b-1],r[b]);b--}}return t});
function gesichtBau(f,img,haut,haar){const G=new T.Group(),p=[];for(let i=0;i<468;i++)p.push(f.p[i*3]+.012,f.p[i*3+1]-.024,f.p[i*3+2]);const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(f.u,2));g.setIndex(f.t.concat(LOCH));g.computeVertexNormals();
 const t=new T.Texture(img);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;t.needsUpdate=true;const m=new T.Mesh(g,new T.MeshStandardMaterial({map:t,roughness:.62,side:T.DoubleSide}));m.castShadow=true;G.add(m);
 // Rand: vom Gesicht nach hinten bis unter Mütze und Haare
 const q=[],ix=[];for(const [a,s] of [[0,1],[.05,.99],[.12,.9]])for(const i of OVAL)q.push(p[i*3]-a,p[i*3+1]*s,p[i*3+2]*s);for(let r=0;r<2;r++)for(let i=0;i<36;i++){const a=r*36+i,b=r*36+(i+1)%36;ix.push(a,b,a+36,b,b+36,a+36)}const h=new T.BufferGeometry();h.setAttribute('position',new T.Float32BufferAttribute(q,3));h.setIndex(ix);h.computeVertexNormals();const k=haut.clone();k.side=T.DoubleSide;k.onBeforeCompile=haut.onBeforeCompile;k.customProgramCacheKey=haut.customProgramCacheKey;G.add(new T.Mesh(h,k));{const h2=new T.Mesh(new T.SphereGeometry(.139,26,16,-1.72,3.44,.7,1.62),haar);h2.scale.set(1.02,1.12,.99);h2.position.set(-.02,.004,0);h2.castShadow=true;G.add(h2)}return G}
function riderAn(M_){const D=RIDER.d,s=M_.stil,o=M_.g.userData.ko,f=RIDER.farben(),F=s.f;if(!s.alt){s.alt={};for(const k in F)s.alt[k]=F[k].clone();s.alt.haut=s.haut.color.clone();s.alt.haar=s.haar.color.clone();s.alt.glas=s.glas.color.clone();s.alt.sch=o.sch.scale.clone();s.alt.y=[o.bd,o.gl,o.ra].map(m=>[m.position.clone(),m.rotation.clone()])}
 const A=s.alt,z=(k,c,h)=>{if(c)F[k].set(c).multiplyScalar(h||1);else F[k].copy(A[k])};
 z('JA',f&&f.a);z('JB',f&&f.b);z('JC',f&&f.c);z('NA',f&&f.a,.72);z('HO',f&&f.h);z('HO2',f&&f.h,.8);z('PA',f&&f.a);z('PB',f&&f.c);z('PC',f&&f.b);z('HJ',f&&f.h);z('HJ2',f&&f.h,.85);z('WV',f&&f.a);z('WV2',f&&f.c);z('WS',f&&f.h);
 s.haut.color.copy(A.haut);if(D.haut)s.haut.color.set(D.haut);F.HA.copy(s.haut.color);s.haar.color.copy(A.haar);if(D.haar)s.haar.color.set(D.haar);s.glas.color.copy(A.glas);if(f)s.glas.color.set(f.g);for(const q of s.stilF)q();
 if(o.gesicht){o.kopf.remove(o.gesicht);o.gesicht.traverse(m=>{if(m.isMesh){m.geometry.dispose();if(m.material.map)m.material.map.dispose()}});o.gesicht=null}
 const da=!!(D.f&&RIDER.img);if(da){o.gesicht=gesichtBau(D.f,RIDER.img,s.haut,s.haar);o.kopf.add(o.gesicht);o.sch.scale.set(.82,1.05,.9);o.sch.position.x=-.028}else{o.sch.scale.copy(A.sch);o.sch.position.x=0}
 if(!A.mz)A.mz=o.kopf.children.filter(m=>m.isMesh&&(m===o.mz||m===o.um||m===o.lb||m.material.map&&m.geometry.type==='PlaneGeometry')).map(m=>[m,m.position.y,m.position.x,m.geometry.type==='PlaneGeometry']);for(const [m,y,x,e] of A.mz){m.position.y=y+(da?e?.044:.03:0);m.position.x=x+(da&&e?.012:0)}o.nk.visible=!da;
 const nach=k=>{if(f){s.muetze.color.set(f.m);s.beckM.color.set(f.h)}if(f&&k<2&&s.hood())s.hood().material.color.set(k?f.a:f.c);
  const wahl=da?D.br:1,br=!k&&wahl>0;[o.bd,o.gl,o.ra].forEach((m,i)=>{m.visible=br;m.position.copy(A.y[i][0]);m.rotation.copy(A.y[i][1]);if(da&&wahl===1&&i){m.position.y+=.104;m.position.x+=.004}else if(da&&wahl===1)m.position.y+=.1});
  o.tuch.visible=!k&&(da?!!D.tu:true);o.kr.visible=!k;if(da){for(const m of o.strasse)m.visible=o.ohr.includes(m);o.nase.visible=false}else o.nase.visible=true};
 M_.g.userData.nachKleid=nach;{const k=s.kleid();s.muetze.color.set(k?'#c98a1e':'#a33a2a');s.beckM.color.set(k===2?'#e2572b':k?'#8a7a5e':'#2c2f36');for(const m of o.strasse)m.visible=!!k;if(!f&&k<2&&s.hood())s.hood().material.color.set(k?'#5f6c4d':'#e9dfca');nach(k)}
 brettNeu(M_,RIDER.BRETTER[D.b])}
// Vorschau im Menü: eigene kleine Bühne, nur solange die Seite offen ist
function riderVorschau(cv){const r=new T.WebGLRenderer({canvas:cv,alpha:true,antialias:true}),sc=new T.Scene(),c=new T.PerspectiveCamera(28,1,.1,30);r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.05;const a=new T.HemisphereLight('#dfeaff','#6a5a48',2.1),b=new T.DirectionalLight('#fff1dc',2.6),d=new T.DirectionalLight('#9fc4ff',1.1);b.position.set(3,4,-2);d.position.set(-2,2,4);sc.add(a,b,d);
 const M_=menschBau(T,q=>q);sc.add(M_.g);let v=-1,an=1,w=0,nah=0,kl=-1;const V=(x,y,z)=>new T.Vector3(x,y,z);
 const bild=t=>{if(!an)return;requestAnimationFrame(bild);const W=cv.clientWidth,H=cv.clientHeight;if(!W||!H)return;const px=Math.min(2,window.devicePixelRatio||1);if(cv.width!==Math.round(W*px)||cv.height!==Math.round(H*px)){r.setPixelRatio(px);r.setSize(W,H,false)}
  const k=api2.kleid;if(k!==kl){kl=k;M_.kleid(k);M_.brett.visible=k===0;M_.wake.visible=k===2;v=-1}if(v!==RIDER.v){v=RIDER.v;riderAn(M_)}
  const s=t/1000,h=Math.sin(s*1.6)*.012;M_.poseMoto({t:s,gL:V(.2,.86+h,-.42),gR:V(.16,.84+h,.42),pL:V(0,.1,-.34),pR:V(0,.1,.34),sitz:V(-.12,.56+h,0),heck:V(0,1,.7),steh:1,sup:0,nac:0,whip:0,wind:0,lz:.13});for(const q of M_.stiefel)q.visible=false;
  nah+=((api2.nah?1:0)-nah)*.12;const y=.82+(1.5-.82)*nah,R=(5.4-3.9*nah)*(W<H?1.15:1),e=api2.dreh+.18*Math.sin(s*.5)*(1-nah);c.aspect=W/H;c.position.set(Math.cos(e)*R,y+.25*(1-nah)+.02,Math.sin(e)*R);c.lookAt(.05*nah,y,0);c.updateProjectionMatrix();r.render(sc,c)};
 const api2={kleid:0,nah:0,dreh:-.35,zu(){an=0;M_.g.traverse(m=>{if(m.isMesh)m.geometry.dispose()});r.dispose();if(r.forceContextLoss)r.forceContextLoss()},M_};requestAnimationFrame(bild);return api2}
window.riderVorschau=riderVorschau;
// ===== Laax: Crap Sogn Gion und Nagens (Runde 78) =====
// Grundrisse aus dem Luftbild (© swisstopo), Ansichten nach Fotos, Massstab 0,85. Höhen geschätzt. Ohne Schriftzüge und Logos, das Pixelmuster ist eigen (Zufall)
// Achsen: a = quer, c = talwärts (wird -z), y = oben
class Haus{constructor(s){this.p=[];this.f=[];this.m=[];this.g=[];this.r=nr2(s);this.t=new T.Color()}
 tri(a,b,c,o,f,m){const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[c[0]-a[0],c[1]-a[1],c[2]-a[2]],n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];if(n[0]*o[0]+n[1]*o[1]+n[2]*o[2]<0){const h=b;b=c;c=h}if(m==='g'){this.g.push(...a,...b,...c);return}this.p.push(...a,...b,...c);this.t.set(f);for(let i=0;i<3;i++){this.f.push(this.t.r,this.t.g,this.t.b);this.m.push(m||0)}}
 quad(a,b,c,d,o,f,m){this.tri(a,b,c,o,f,m);this.tri(a,c,d,o,f,m)}
 // Kiste um (a,y,c) mit Breite, Höhe, Tiefe, gedreht um w
 kiste(a,y,c,b,h,t,f,m,w){const C=Math.cos(w||0),S=Math.sin(w||0),P=(i,j,k)=>{const u=i*b/2,v=k*t/2;return[a+u*C+v*S,y+j*h/2,-(c-u*S+v*C)]},N=(x,z)=>[x*C+z*S,0,x*S-z*C];
  this.quad(P(-1,1,-1),P(1,1,-1),P(1,1,1),P(-1,1,1),[0,1,0],f,m);this.quad(P(-1,-1,-1),P(1,-1,-1),P(1,-1,1),P(-1,-1,1),[0,-1,0],f,m);for(const s of [-1,1]){this.quad(P(s,-1,-1),P(s,1,-1),P(s,1,1),P(s,-1,1),N(s,0),f,m);this.quad(P(-1,-1,s),P(1,-1,s),P(1,1,s),P(-1,1,s),N(0,s),f,m)}}
 // Balken von Punkt zu Punkt [a,y,c]
 stab(p,q,d,f,m){const l=Math.hypot(q[0]-p[0],q[1]-p[1],q[2]-p[2]),u=[(q[0]-p[0])/l,(q[1]-p[1])/l,(q[2]-p[2])/l],s=Math.abs(u[1])>.9?[1,0,0]:[0,1,0],x=[u[1]*s[2]-u[2]*s[1],u[2]*s[0]-u[0]*s[2],u[0]*s[1]-u[1]*s[0]],xl=Math.hypot(...x),X=x.map(v=>v/xl*d/2),Y=[(u[1]*X[2]-u[2]*X[1]),(u[2]*X[0]-u[0]*X[2]),(u[0]*X[1]-u[1]*X[0])],e=[[1,1],[1,-1],[-1,-1],[-1,1]].map(([i,j])=>[X[0]*i+Y[0]*j,X[1]*i+Y[1]*j,X[2]*i+Y[2]*j]),W=(b,o)=>[b[0]+o[0],b[1]+o[1],-(b[2]+o[2])];for(let i=0;i<4;i++){const A=e[i],B=e[(i+1)%4];this.quad(W(p,A),W(q,A),W(q,B),W(p,B),[A[0]+B[0],A[1]+B[1],-(A[2]+B[2])],f,m)}}
 // Säule mit n Ecken, unten r1, oben r2
 rund(a,c,r1,r2,y0,y1,n,f,m,deckel){const P=(r,i,y)=>{const w=(i+.5)/n*2*Math.PI;return[a+Math.sin(w)*r,y,-(c+Math.cos(w)*r)]};for(let i=0;i<n;i++){const w=(i+1)/n*2*Math.PI;this.quad(P(r1,i,y0),P(r1,i+1,y0),P(r2,i+1,y1),P(r2,i,y1),[Math.sin(w),0,-Math.cos(w)],f,m);if(deckel)this.tri([a,y1,-c],P(r2,i,y1),P(r2,i+1,y1),[0,1,0],deckel,4)}}
 // Körper über einem Grundriss: Wände und Dach
 koerper(G,y0,y1,f,m,df,dm){const n=G.length,z=[G.reduce((s,p)=>s+p[0],0)/n,G.reduce((s,p)=>s+p[1],0)/n];for(let i=0;i<n;i++){const p=G[i],q=G[(i+1)%n],o=this.aus(G,i);this.quad([p[0],y0,-p[1]],[q[0],y0,-q[1]],[q[0],y1,-q[1]],[p[0],y1,-p[1]],[o[0],0,-o[1]],f,m);this.tri([z[0],y1,-z[1]],[p[0],y1,-p[1]],[q[0],y1,-q[1]],[0,1,0],df||f,dm===undefined?m:dm)}
  // Dachrand
  for(let i=0;i<n;i++){const p=G[i],q=G[(i+1)%n];this.stab([p[0],y1+.18,p[1]],[q[0],y1+.18,q[1]],.42,f,m)}}
 aus(G,i){const n=G.length,p=G[i],q=G[(i+1)%n];let A=0;for(let k=0;k<n;k++){const u=G[k],v=G[(k+1)%n];A+=u[0]*v[1]-v[0]*u[1]}const l=Math.hypot(q[0]-p[0],q[1]-p[1]),s=A>0?1:-1;return[(q[1]-p[1])/l*s,-(q[0]-p[0])/l*s]}
 // Fläche auf der Wand G[i]: von s0 bis s1 (Meter ab G[i]), y0 bis y1, vor der Wand um v
 wand(G,i,s0,s1,y0,y1,v,f,m){const p=G[i],q=G[(i+1)%G.length],l=Math.hypot(q[0]-p[0],q[1]-p[1]),u=[(q[0]-p[0])/l,(q[1]-p[1])/l],o=this.aus(G,i),P=(s,y)=>[p[0]+u[0]*s+o[0]*v,y,-(p[1]+u[1]*s+o[1]*v)];this.quad(P(s0,y0),P(s1,y0),P(s1,y1),P(s0,y1),[o[0],0,-o[1]],f,m)}
 lang(G,i){const p=G[i],q=G[(i+1)%G.length];return Math.hypot(q[0]-p[0],q[1]-p[1])}
 // Fensterband: n Fenster der Breite b, mit hellem Rahmen
 band(G,i,y0,y1,n,b,rf,rand){const l=this.lang(G,i),r=rand===undefined?1.2:rand,w=(l-2*r)/n;for(let k=0;k<n;k++){const m=r+w*(k+.5);this.wand(G,i,m-b/2-.13,m+b/2+.13,y0-.13,y1+.13,.05,rf,0);const h=b>1.7?2:1;for(let j=0;j<h;j++)this.wand(G,i,m-b/2+j*b/h+.05,m-b/2+(j+1)*b/h-.05,y0,y1,.09,0,'g')}}
 // Pixelmuster: graue Platten in Gruppen, Dichte d
 pixel(G,i,y0,y1,d,s){const l=this.lang(G,i),e=s||.8,nx=Math.floor(l/e),ny=Math.floor((y1-y0)/e*1.6),x0=(l-nx*e)/2,h=(y1-y0)/ny,F=['#23272b','#4b5157','#7d848a','#a9afb4','#c9cdd0'],B=new Map();let n=Math.round(nx*ny*d/3);while(n-->0){let x=Math.floor(this.r()*nx),y=Math.floor(this.r()*ny);const f=F[Math.floor(this.r()*5)];for(let k=0;k<2+this.r()*4;k++){if(x>=0&&x<nx&&y>=0&&y<ny)B.set(x+','+y,f);this.r()<.62?x+=this.r()<.5?1:-1:y+=this.r()<.5?1:-1}}for(const [k,f] of B){const [x,y]=k.split(',').map(Number);this.wand(G,i,x0+x*e,x0+(x+1)*e,y0+y*h,y0+(y+1)*h,.025,f,0)}}
 gelaender(L,y,f){for(let i=0;i<L.length-1;i++){const p=L[i],q=L[i+1],l=Math.hypot(q[0]-p[0],q[1]-p[1]),n=Math.max(1,Math.round(l/2));for(const h of [.55,1.05])this.stab([p[0],y+h,p[1]],[q[0],y+h,q[1]],.05,f,8);for(let k=0;k<=n;k++){const a=p[0]+(q[0]-p[0])*k/n,c=p[1]+(q[1]-p[1])*k/n;this.stab([a,y,c],[a,y+1.05,c],.06,f,8)}}}
 // Tisch mit zwei Bänken, Holz
 tisch(a,y,c,w){const C=Math.cos(w),S=Math.sin(w),K=(u,v,h,b,hh,t,f,m)=>this.kiste(a+u*C+v*S,y+h,c-u*S+v*C,b,hh,t,f,m,w);K(0,0,.74,2,.07,.8,'#8a6646',1);K(0,.62,.44,2,.06,.3,'#8a6646',1);K(0,-.62,.44,2,.06,.3,'#8a6646',1);for(const u of [-.75,.75])K(u,0,.36,.08,.72,1.4,'#4a4f55',8)}
 fertig(){const g=new T.Group(),G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(this.p,3));G.setAttribute('color',new T.Float32BufferAttribute(this.f,3));G.setAttribute('aM',new T.BufferAttribute(new Float32Array(this.m),1));G.computeVertexNormals();const a=new T.Mesh(G,SMAT.matt);a.castShadow=a.receiveShadow=true;g.add(a);const Q=new T.BufferGeometry(),n=this.g.length/3;Q.setAttribute('position',new T.Float32BufferAttribute(this.g,3));Q.setAttribute('color',new T.Float32BufferAttribute(new Float32Array(n*3).map((_,i)=>[.035,.06,.085][i%3]),3));Q.setAttribute('aW',new T.BufferAttribute(fensterNr(Q),1));Q.computeVertexNormals();g.add(new T.Mesh(Q,SMAT.glas));return g}}
const nr2=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const LX_WS='#eceef0',LX_BT='#a5a9ab',LX_SN='#f3f7fb',LX_ST='#8d969e',LX_HO='#8f6b49';
// Crap Sogn Gion: Rundbau auf Stiel mit zwei Fensterringen und Rippen, geknickter Trakt, Blechdach-Halle, Bahnhalle oben, Terrassen
function csgHaus(){const h=new Haus(78),V=P=>P.map(p=>[p[0]-9,p[1]+22]),X=-9,Z=22,N=16;
 // Stiel und schräge Unterseite
 h.rund(X,Z,5.6,5.6,-13,5,20,LX_WS,3);h.rund(X,Z,5.6,11.7,4.9,7.6,N,'#c3c7ca',3);
 const R=y=>11.8-(y-7.6)*.07,ring=(y0,y1,f)=>h.rund(X,Z,R(y0),R(y1),y0,y1,N,f,3),pk=(i,r,y)=>{const w=(i+.5)/N*2*Math.PI;return[X+Math.sin(w)*r,y,Z+Math.cos(w)*r]};
 ring(7.6,8.7,LX_WS);ring(10.6,12.4,LX_WS);ring(14.2,16,LX_WS);
 const F=['#2a2e32','#585e64','#8b9197','#b4b9bd'];
 for(let i=0;i<N;i++){const w=(i+1)/N*2*Math.PI,o=[Math.sin(w),0,-Math.cos(w)],q=(t,y,v)=>{const a=pk(i,R(y)+v,y),b=pk(i+1,R(y)+v,y);return[a[0]+(b[0]-a[0])*t,y,-(a[2]+(b[2]-a[2])*t)]};
  for(const [y0,y1] of [[8.7,10.6],[12.4,14.2]]){h.quad(q(.04,y0,-.25),q(.96,y0,-.25),q(.96,y1,-.25),q(.04,y1,-.25),o,0,'g');h.stab([q(.5,y0,-.2)[0],y0,-q(.5,y0,-.2)[2]],[q(.5,y1,-.2)[0],y1,-q(.5,y1,-.2)[2]],.1,'#50575d',8);for(const y of [y0,y1])h.stab([q(0,y,-.1)[0],y,-q(0,y,-.1)[2]],[q(1,y,-.1)[0],y,-q(1,y,-.1)[2]],.16,'#d4d8da',3)}
  // Rippe an jeder Ecke, etwas über den Dachrand hinaus
  h.stab(pk(i,R(7.4)+.12,7.4),pk(i,R(16.3)+.12,16.3),.36,LX_WS,3);
  for(const [y0,y1,n] of [[7.7,8.6,2],[10.7,12.3,3],[14.3,15.9,3]])for(let k=0;k<n;k++)if(h.r()<.62){const t=.06+h.r()*.6,b=.12+h.r()*.2,y=y0+Math.floor(h.r()*2)*(y1-y0)/2,f=F[Math.floor(h.r()*4)];h.quad(q(t,y,.03),q(t+b,y,.03),q(t+b,y+(y1-y0)/2,.03),q(t,y+(y1-y0)/2,.03),o,f,0)}
  // Platten auf der Unterseite
  if(h.r()<.8){const f=F[Math.floor(h.r()*4)],u=.2+h.r()*.4,U=(t,s)=>{const r=5.6+(11.7-5.6)*s,y=4.9+2.7*s,a=pk(i,r,y),b=pk(i+1,r,y);return[a[0]+(b[0]-a[0])*t,y-.05,-(a[2]+(b[2]-a[2])*t)]},s=.45+h.r()*.35;h.quad(U(u,s),U(u+.3,s),U(u+.3,s+.16),U(u,s+.16),[0,-1,0],f,0)}
  // Dachring mit Schnee, Innenhof tiefer
  const a=pk(i,R(16)-.2,16),b=pk(i+1,R(16)-.2,16),c=pk(i+1,5.6,16.15),d=pk(i,5.6,16.15);h.quad([a[0],15.7,-a[2]],[b[0],15.7,-b[2]],[c[0],16,-c[2]],[d[0],16,-d[2]],[0,1,0],LX_SN,4);h.quad([d[0],16,-d[2]],[c[0],16,-c[2]],[c[0],14.6,-c[2]],[d[0],14.6,-d[2]],[-o[0],0,-o[2]],LX_BT,3);h.tri([X,14.7,-Z],[d[0],14.6,-d[2]],[c[0],14.6,-c[2]],[0,1,0],LX_SN,4)}
 h.gelaender(Array.from({length:N+1},(_,i)=>{const p=pk(i,R(16)-.1,16);return[p[0],p[2]]}),16.1,LX_ST);h.stab([X,14.6,Z],[X,19.5,Z],.14,LX_ST,8);h.kiste(X,18.8,Z,.8,.5,.8,LX_WS,0);
 // Anbau am Rundbau und geknickter Trakt
 const AN=V([[8.4,-18.8],[-2.1,-20.9],[-4.4,-7],[6.1,-5.5]]),FL=V([[9.7,-32.1],[-1.1,-33.2],[-3.6,-19.6],[8,-18.5]]),KN=V([[10.2,-53.3],[.3,-45.3],[-1.1,-33.2],[9.7,-32.1],[17.9,-37.9]]),BL=V([[28.2,-60],[11.1,-49.4],[18.1,-38],[34.8,-49.5]]),B1=V([[3.6,-65.9],[-8.6,-54.3],[-.1,-45.2],[10.6,-54.2]]),B2=V([[15.3,-70.6],[3.6,-65.9],[10.6,-54.2],[22.1,-61.9]]);
 h.koerper(AN,-12,8.6,LX_WS,3,LX_SN,4);for(const [i,n] of [[1,3],[3,4]]){h.pixel(AN,i,-1,8.4,.3);h.band(AN,i,5.4,7,n,1.7,'#dfe3e5');h.band(AN,i,2,3.5,n,1.5,'#dfe3e5')}
 h.koerper(FL,-9,11,LX_WS,3,LX_SN,4);h.koerper(KN,-6,11.6,LX_WS,3,LX_SN,4);
 for(const [G,i,n] of [[FL,1,5],[FL,3,5],[KN,0,4],[KN,1,4],[KN,3,3]]){h.pixel(G,i,-2,10.8,.42);h.band(G,i,8.1,9.7,n,1.75,'#dfe3e5');h.band(G,i,4.9,6.4,n,1.6,'#dfe3e5')}
 h.kiste(-2,12.4,-22,3.2,1.5,2.4,LX_ST,8,.3);h.kiste(-5,12.1,-7,1.2,.8,1.2,LX_WS,0);h.kiste(-1,12.1,-14,1.2,.8,1.2,LX_WS,0);
 // Halle mit hellem Blechdach (leicht geneigt), Glasfront zur Terrasse
 h.koerper(BL,-3,9.4,LX_WS,3,'#dbe4ec',8);{const l=h.lang(BL,2);for(let k=0;k<Math.floor(l/2.6);k++)h.wand(BL,2,1+k*2.6,1+k*2.6+2.35,3.6,7.6,.08,0,'g');for(let k=0;k<=8;k++){const p=BL[0],q=BL[1],r=BL[3],s=BL[2],t=k/8;h.stab([p[0]+(r[0]-p[0])*t,9.5,p[1]+(r[1]-p[1])*t],[q[0]+(s[0]-q[0])*t,9.5,q[1]+(s[1]-q[1])*t],.1,'#c4d0da',8)}}h.pixel(BL,3,1,9,.36);h.pixel(BL,2,7.9,9.2,.4,.7);
 // Bahnhalle: zwei hohe Körper, offene Einfahrten für die Kabinen
 h.koerper(B2,-2,13.2,LX_WS,3,LX_SN,4);h.koerper(B1,-6,14.8,LX_WS,3,LX_SN,4);h.pixel(B1,1,0,14.4,.34,.95);h.pixel(B1,0,4,14.4,.3,.95);h.pixel(B2,0,4,13,.3,.95);h.pixel(B2,3,3,13,.34,.95);
 {const l=h.lang(B1,1);h.wand(B1,1,1.4,l-1.4,5.2,11.8,.07,'#15191d',0);h.wand(B1,1,l/2-.2,l/2+.2,5.2,11.8,.12,LX_BT,3);for(const y of [5,11.9])h.wand(B1,1,1.1,l-1.1,y-.2,y+.2,.14,'#e2b13a',0)}{const l=h.lang(B2,3);h.wand(B2,3,1.5,l-1.5,5.5,11.3,.07,'#15191d',0)}
 // Terrassen aus Holz mit Tischen, Treppe hinunter auf den Platz
 const D1=V([[14.9,-37],[8.2,-31.4],[6.6,-18.8],[4.6,-9],[10.2,-5],[15.6,-23.3],[22,-34.8]]),yD=3.6;h.koerper(D1,-6,yD,LX_BT,3,LX_HO,1);h.gelaender([D1[3],D1[4],D1[5],D1[6]],yD,LX_ST);h.pixel(D1,4,-2,3.2,.22,.95);h.pixel(D1,3,-4,3.2,.25,.95);h.pixel(D1,5,0,3.2,.2,.95);for(const [a,c,w] of [[2.6,3.8,.2],[3.6,-.2,.24],[4.4,-4.4,.28],[2,-7.5,.24],[7.2,-9.2,.7],[3.6,-11,.5]])h.tisch(a,yD,c,w);
 for(let k=0;k<9;k++)h.kiste(8.4+k*.42,yD-.2-k*.38,-2.6+k*.12,.46,.16,3,LX_ST,8,.29);
 // Masten und Antennen
 for(const [a,c,y,H] of [[-16,-26,14.8,13],[-7,-34,14.8,8],[4,-40,13.2,6]]){h.stab([a,y,c],[a,y+H,c],.2,'#c9ced2',8);for(let k=1;k<4;k++)h.stab([a-.7,y+H*k/4,c],[a+.7,y+H*k/4,c],.07,'#c9ced2',8);h.kiste(a+.3,y+H*.7,c,.35,1.2,.25,LX_WS,0)}
 return h.fertig()}
// Berghaus Nagens: braunes Holzhaus mit Satteldach, zwei achteckige Glaspavillons, grosse Terrasse auf Stützen, weisse Stationshalle
function nagensHaus(){const h=new Haus(79),BR='#5a4536',HB='#7a4f34',DA='#4a4641',yT=2.4;
 const HA=[[13.2,-13.4],[-9.2,-13.4],[-9.2,1],[13.2,1]],TE=[[33.9,-6.2],[26.5,-3.7],[13.2,1],[-9.2,1],[-28.9,-1.2],[-31.7,3],[-28.3,9.5],[20.9,20],[30.2,12.5]],NO=[[29,-17.5],[13,-17.5],[13,-22],[-22.2,-24.6],[-22.8,-12],[-9.2,-12],[13.2,-12],[29,-5]];
 // Nordteil mit flachem Dach
 h.koerper(NO,-3,5.6,LX_WS,3,LX_SN,4);for(const i of [0,2,3])h.band(NO,i,2.9,4.6,Math.max(3,Math.round(h.lang(NO,i)/4)),1.7,'#8a8f93');
 // Erdgeschoss weiss, darüber Holz, Satteldach mit First quer zum Hang
 h.koerper(HA,-4,5.6,LX_WS,3);h.band(HA,2,2.9,5,6,2.5,'#4d4a46');const O=[[12.8,-13],[-8.8,-13],[-8.8,.4],[12.8,.4]];h.koerper(O,5.6,11,BR,1);
 for(const [i,n] of [[1,4],[3,4],[0,5],[2,6]])h.band(O,i,7.1,8.6,n,1.25,'#eceae4');
 {const f=-6.3,yf=14.6,yt=10.7,a0=-10.6,a1=14.6,c0=-14.9,c1=2.3;for(const [c,s] of [[c0,-1],[c1,1]]){h.quad([a0,yt,-c],[a1,yt,-c],[a1,yf,-f],[a0,yf,-f],[0,1,-s*.4],DA,0);h.quad([a0,yt-.3,-c],[a1,yt-.3,-c],[a1,yf-.3,-f],[a0,yf-.3,-f],[0,-1,0],HB,1);h.quad([a0+.5,yt+.32,-(c-s*.5)],[a1-.5,yt+.32,-(c-s*.5)],[a1-.5,yf+.24,-f],[a0+.5,yf+.24,-f],[0,1,-s*.4],LX_SN,4);h.stab([a0,yt-.1,c],[a1,yt-.1,c],.34,HB,1)}
  for(const a of [-8.8,12.8]){const s=a>0?1:-1;h.tri([a,11,13],[a,11,-.4],[a,14.35,-f],[s,0,0],BR,1);for(const c of [c0,c1])h.stab([s>0?a1:a0,yt-.1,c],[s>0?a1:a0,yf-.1,f],.36,HB,1);h.quad([a+s*.06,11.4,7.6],[a+s*.06,11.4,5],[a+s*.06,12.7,5],[a+s*.06,12.7,7.6],[s,0,0],0,'g')}
  // Balkone an beiden Giebeln und zur Terrasse
  h.kiste(2,6.4,1.1,21,.16,1.5,HB,1);for(let k=0;k<40;k++)h.kiste(-8.3+k*.53,7,1.8,.36,.95,.05,HB,1);h.kiste(2,7.55,1.8,21.2,.1,.12,HB,1);
  h.kiste(5,15.2,-8.6,1.3,2.4,1.3,LX_BT,3);h.kiste(5,16.5,-8.6,1.6,.14,1.6,DA,0);h.kiste(-2,14.6,-7.6,.8,1.4,.8,LX_BT,3)}
 // Terrasse auf Stützen
 h.koerper(TE,yT-.7,yT,LX_BT,3,LX_HO,1);h.quad([33.9,yT-.72,6.2],[-31.7,yT-.72,-3],[-28.3,yT-.72,-9.5],[20.9,yT-.72,-20],[0,-1,0],'#6f7376',3);
 for(let k=0;k<=9;k++){const t=k/9,a=-27.6+t*48,c=9+t*10.4;h.kiste(a,yT-6,c-.6,.75,10.6,.75,LX_BT,3,.2);if(k%2===0)h.kiste(a*.9,yT-6,c-8,.75,10.6,.75,LX_BT,3,.2)}h.kiste(27,yT-6,13.4,.75,10.6,.75,LX_BT,3);
 // Untergeschoss hinter den Stützen
 {const U=[[19,1],[-24,1],[-24,4],[17,11.5]];h.koerper(U,-10,yT-.75,LX_WS,3);h.band(U,2,-1.2,.9,9,2,'#4d4a46')}
 h.gelaender([TE[4],TE[5],TE[6],TE[7],TE[8],TE[0]],yT,LX_ST);
 // Pavillons: Holzpfosten, hohe Glasfelder, flaches Zeltdach mit Schnee
 for(const [a,c] of [[19.5,5.8],[-19.2,-1.6]]){const n=8,rr=10.2,E=(r,i)=>{const w=(i+.5)/n*2*Math.PI;return[a+Math.sin(w)*r,c+Math.cos(w)*r]},G=Array.from({length:n},(_,i)=>E(rr,i));
  h.koerper(G,yT-.2,yT+.9,LX_BT,3);for(let i=0;i<n;i++){const l=h.lang(G,i),m=6;for(let k=0;k<m;k++)h.wand(G,i,l*k/m+.1,l*(k+1)/m-.1,yT+1.1,yT+3.9,-.05,0,'g');for(let k=0;k<=m;k++){const p=G[i],q=G[(i+1)%n],t=k/m;h.stab([p[0]+(q[0]-p[0])*t,yT+.9,p[1]+(q[1]-p[1])*t],[p[0]+(q[0]-p[0])*t,yT+4.3,p[1]+(q[1]-p[1])*t],k%m?.16:.4,HB,1)}for(const y of [1,2.9,4.1])h.stab([G[i][0],yT+y,G[i][1]],[G[(i+1)%n][0],yT+y,G[(i+1)%n][1]],y>4?.4:.14,HB,1);
   const p=E(11.4,i),q=E(11.4,i+1),p2=E(10.9,i),q2=E(10.9,i+1),v=(i+1)/n*2*Math.PI,o=[Math.sin(v)*.3,1,-Math.cos(v)*.3];h.tri([a,yT+7.2,-c],[p[0],yT+4.4,-p[1]],[q[0],yT+4.4,-q[1]],o,DA,0);h.tri([a,yT+7,-c],[p[0],yT+4.25,-p[1]],[q[0],yT+4.25,-q[1]],[-o[0],-1,-o[2]],HB,1);h.tri([a,yT+7.5,-c],[p2[0],yT+4.78,-p2[1]],[q2[0],yT+4.78,-q2[1]],o,LX_SN,4);h.stab([p[0],yT+4.35,p[1]],[q[0],yT+4.35,q[1]],.3,HB,1)}h.kiste(a,yT+7.7,c,.7,.9,.7,LX_BT,3)}
 // Tische auf der Terrasse
 for(let i=0;i<13;i++){const a=-7+i%7*2.9,c=5+Math.floor(i/7)*4.2+(i%7)*.35;h.tisch(a,yT,c,-.2)}
 // Stationshalle: lang, weiss, flaches Satteldach, vorn und hinten offen
 {const cx=47.6,c0=-8,c1=27,b=6;for(const s of [-1,1]){const G=[[cx+s*b,c0],[cx+s*(b-.5),c0],[cx+s*(b-.5),c1],[cx+s*b,c1]];h.koerper(G,-9,7.4,LX_WS,3);for(let k=0;k<7;k++)h.wand(G,s>0?3:3,2+k*4.8,2+k*4.8+3.4,3.6,5.8,.06,0,'g')}
  for(const s of [-1,1]){h.quad([cx+s*6.6,7.5,-c0+.6],[cx+s*6.6,7.5,-c1-.6],[cx,9,-c1-.6],[cx,9,-c0+.6],[s*.2,1,0],LX_SN,4);h.quad([cx+s*6.6,7.3,-c0+.6],[cx+s*6.6,7.3,-c1-.6],[cx,8.8,-c1-.6],[cx,8.8,-c0+.6],[0,-1,0],LX_ST,8)}
  for(const c of [c0-.5,c1+.5]){h.tri([cx-6.5,7.4,-c],[cx+6.5,7.4,-c],[cx,8.9,-c],[0,0,c<0?1:-1],LX_WS,0);h.stab([cx-6.6,7.4,c],[cx,8.9,c],.3,LX_ST,8);h.stab([cx+6.6,7.4,c],[cx,8.9,c],.3,LX_ST,8)}
  h.kiste(cx,-3.8,9.5,11,11,34.6,LX_BT,3);for(let k=0;k<3;k++)h.kiste(cx,6.6,c1-3-k*12,10.8,.5,.5,LX_ST,8);
  // Steg zur Terrasse
  h.kiste(37.6,yT-.15,1.5,9,.3,3.4,LX_HO,1);h.gelaender([[41.5,3.2],[33.5,3.2]],yT,LX_ST)}
 return h.fertig()}

function welt(d,x,t){if(WK!==BAU){WK=BAU;weltNeu()}if(OFFEN.an)return weltO(d,x,t);
 const k0=Math.floor((d-30)/CL),k1=Math.floor((d+300)/CL);let neu=0;for(let k=k0;k<=Math.min(KM,k1);k++)if(k>=-1&&!ST.has(k)){ST.set(k,stueck(k));neu++}
 if(!neu)for(let k=Math.max(-1,k0);k<=Math.min(KM,k0+8);k++)if(!ST.has(k)){ST.set(k,stueck(k));break}
 for(const [k,g] of ST)if(k<k0-3||k>k0+11){world.remove(g);g.traverse(o=>{if(o.isInstancedMesh)o.dispose();else if(o.isMesh)o.geometry.dispose()});ST.delete(k)}
 WU.t.value=t;for(const [k,g] of ST){const a=k*CL-d;g.visible=a>-CL-40&&a<800;const n=a<62&&QL.lv<4;g.userData.nah.visible=n;g.userData.fern.visible=!n}
 for(const l of P.lifte||[]){for(let i=0;i<l.N;i++){const s=i%2?1:-1,q=((i*l.abst/2+s*t*l.v)%l.L+l.L)%l.L+l.A,w=q-d;if(w<-80||w>700)gm.makeScale(0,0,0);else gm.makeTranslation(l.X+s*l.br,l.Y(q),-q);l.im.setMatrixAt(i,gm)}l.im.instanceMatrix.needsUpdate=true}
 P.himmel.position.set(x,cam.position.y,-d);P.himmel.material.uniforms.t.value=t;P.rg.position.set(x*.9,cam.position.y-150-240*klem(1-d/4200,0,1),-d);P.rgS.position.set(x*.9,cam.position.y-60-90*klem(1-d/3000,0,1),-d);licht(d)}
const gm=new T.Matrix4();
function dinge(d,weg,t,x0d){const seen=new Set();const stat=SK?teile().STATIK:null;const f=o=>{if(o.t==='baum'||(stat&&stat.has(o.t))||(weg&&weg.has(o.i)))return;const a=OFFEN.an?0:o.d-d;if(a<-22-(o.len||0)-(o.t==='huette'?10:0)||a>(o.mz?95:o.t==='taler'||o.t==='snack'?130:330))return;let m=P.dinge.get(o);if(!m){m=o.ro?OFFEN.lokal(o,()=>dingBau(o)):dingBau(o);if(o.ro)m.rotation.y=-o.ro;const y=bergY(o.x,o.d);m.userData.y=y+(m.userData.dreh?o.h+(o.t==='nuss'?1.1:1):0)-(o.t==='huette'?.6:0);m.position.set(o.x,m.userData.y,-o.d);P.dinge.set(o,m);world.add(m)}seen.add(o);if(m.userData.dreh){m.rotation.y=t*2.2+o.d;m.position.y=m.userData.y+Math.sin(t*3+o.d)*.1}};
 if(OFFEN.an)OFFEN.sichtBau(x0d===undefined?0:x0d,d).forEach(f);else for(let k=Math.max(0,Math.floor((d-60)/FZ)+2);k<=Math.floor((d+330)/FZ)+2;k++)if(OB[k])OB[k].forEach(f);
 for(const [o,m] of P.dinge)if(!seen.has(o)&&!o.tor){world.remove(m);if(!m.userData.dreh&&o.t!=='fels')m.traverse(q=>{if(q.isMesh)q.geometry.dispose()});P.dinge.delete(o)}}
function sonne(x,y,d){const p=OFFEN.an&&OFFEN.th?{x:P.sp.x*OFFEN.c+P.sp.z*OFFEN.s,y:P.sp.y,z:-P.sp.x*OFFEN.s+P.sp.z*OFFEN.c}:P.sp;sun.target.position.set(x,y,-d-12);sun.position.set(x+p.x*95,y+Math.max(.3,p.y)*95,-d-12+p.z*95)}
// Menü: langsamer Flug über den Berg
function menu(t){if(!BAU)return;const MF=OFFEN.an&&OFFEN.W.flug?OFFEN.W.flug(t):null,d=MF?MF[1]:120+(t*15)%(BERG.len-560),x=MF?MF[0]:8*Math.sin(t*.13);P.kon.visible=foxP.visible=P.trail.visible=P.law.visible=P.funk.visible=false;P.sprayP.visible=false;for(const o of P.opp)o.visible=false;
 const y=Math.max(bergY(x,d)+9,(P.my||0));P.my=(P.my===undefined||Math.abs(P.my-bergY(x,d)-9)>40)?bergY(x,d)+9:P.my+(bergY(x,d)+9-P.my)*.03;cam.fov=60;cam.updateProjectionMatrix();cam.position.set(x,P.my,-d+0);cam.up.set(0,1,0);cam.lookAt(x+9*Math.sin(t*.11),P.my-20,-d-70);
 if(OFFEN.an){if(OFFEN.th||OFFEN.ax||OFFEN.ad)OFFEN.ident();P.himmel.rotation.y=P.rg.rotation.y=P.rgS.rotation.y=0}welt(d,x,t);dinge(d,null,t,x);weltLage();P.fall.visible=!SK&&QL.lv<3;P.fall.position.set(x,P.my-6,-d);sonne(x,bergY(x,d+20),d+20);last.u=t;last.gen=-1;zeig()}
const Hr=(q,e)=>{const o=q.grind.o,u=q.d+e;return bergY(railX(o,u),u)+rhAt(o,u-o.d)*klem((u-o.d+2.2)/2.2,0,1)};
function render(R,st,film){
 quality();
 if(last.gen!==R.gen){last={gen:R.gen,sp:{},gk:0,t0:R.t,spA:0,cam:null};P.tr=[];P.my=undefined;for(const o of P.opp)world.remove(o);P.opp=R.opp.map(o=>{const m=gegnerBau(o.k);if(o.geist)m.traverse(c=>{if(c.material&&!Array.isArray(c.material)){c.material=c.material.clone();c.material.transparent=true;c.material.opacity=.4;c.material.depthWrite=false;c.castShadow=false}});world.add(m);return m});for(const m of P.tore||[])world.remove(m);P.tore=R.gates.map(q=>{const m=torBau(q);m.position.set(q.x,bergY(q.x,q.d),-q.d);world.add(m);return m});for(const q of SP)q.l=0}
 const uhr=R.t+(R.t2||0),dtR=Math.min(.05,Math.max(film?.002:.004,uhr-(last.u||0)));last.u=uhr;
 G0=R;const g=R.air||R.fall?bergY(R.x,R.d):R.y;
 const S={air:R.air,airT:R.airT,grind:R.grind,ramp:R.ramp?{kind:R.ramp.kind,d:R.d-R.ramp.d}:null,t:uhr,vx:R.vx/6,v:Math.max(R.count>0?0:3,R.v2||0)/1.5,spd:R.spd,brk:R.brk,lean:R.lean,vh:R.air?(R.vy+.28*R.v2)/2.7:0,tuck:R.tuck||.15,fall:R.fall,safe:R.count>0?0:R.safe,spinA:R.spinA,sq:R.sq,imPipe:R.pipe?R.pipe.s:0,L:R.L};st.KD=KICK;
 foxP.visible=P.trail.visible=P.sprayP.visible=P.funk.visible=P.kon.visible=true;
 const bt=!SK||WA()?0:R.hover?2:1,hv=bt===2?.34+.05*Math.sin(uhr*3.1):0;st.brett=bt;
 const fx=R.x,fy=0,tk=S.tuck,f=S.fall;
 const spr=(key,tg,k,d)=>{const o=last.sp[key]||(last.sp[key]={x:tg,v:0});o.v+=((tg-o.x)*k-o.v*d)*dtR;o.x+=o.v*dtR;return o.x};
 const cl=klem,vxn=cl((S.vx||0)*.22,-1,1),airK=S.air?Math.min(1,S.airT*5):0;
 const spinR=cl(((S.spinA||0)-last.spA)/dtR*.002,-.6,.6);last.spA=S.spinA||0;
 {const q=Math.abs(Math.sin(st.th)),z=!S.grind?0:SB()?-.105-.1*q:SK?-.035+.03*q:-.015+.03*q;last.gr=(last.gr||0)+(z-(last.gr||0))*Math.min(1,dtR*16)}
 foxP.position.set(R.x,R.y,-R.d);foxG.position.set(0,last.gr+hv+(SK?.05:S.grind||S.ramp?.03:0),0);
 // Im Schnee liegt das Brett im Schnee: auf der Piste ganz wenig, im Pulver tief, je nach Druck auf der Kante, Landung und Tempo
 {const pu=1-praep(R.x,R.d),dr=Math.abs(st.edge||0),ti=SK||S.air||S.grind||S.ramp?0:.03+.03*dr+pu*(.035+.03*dr+.04*(st.sq||0)+.02*Math.abs(st.press||0)+.025*(1-klem((R.v2||0)/20,0,1)));last.tief=(last.tief||0)+(ti-(last.tief||0))*Math.min(1,dtR*(ti>(last.tief||0)?14:8));foxG.position.y-=last.tief;P.tief=last.tief}
 P.board.scale.set(1.8,1,1.3);P.board.rotation.z=(!S.air&&!S.grind?-(st.edge||0)*.34*Math.cos(st.th):0);{const sk=S.air||S.grind?0:Math.abs(st.edge||0);last.sk=(last.sk||0)+(sk-(last.sk||0))*.2;foxG.position.y+=last.sk*(SK?.05:.055+.05*klem(((R.v2||0)-5)/9,0,1))}
 const carve=(!S.air&&!S.grind)?Math.atan2(R.vx,Math.max(6,R.v2||0))*.85:0;last.cv=(last.cv||0)+(carve-(last.cv||0))*(1-Math.exp(-dtR*9));
 // In der Luft zieht er die Knie an und streckt sie vor der Landung
 {const h=S.air&&!f&&st.flip===null?Math.max(0,1-Math.abs(R.vy)/3.6)*Math.min(1,S.airT*3):0;last.hang=(last.hang||0)+(h-(last.hang||0))*(1-Math.exp(-dtR*7));last.kan=(last.kan||0)+((S.air||S.grind?0:klem((S.vx||0)*.3,-1,1))-(last.kan||0))*(1-Math.exp(-dtR*6))}
 let yaw=-st.th-last.cv-(S.air||S.grind?0:(S.dw||0)*.01745),pitch=0,drop=0;
 // Neigung: beim Lenken in die Kurve; steht das Brett quer, lehnt er sich bergwärts auf die Kante, wie ein Snowboarder beim Bremsen
 const cyw=Math.cos(yaw),syw=Math.sin(yaw),onSnow=!S.air&&!S.ramp&&!S.grind;
 let roll=(-(S.air?S.lean*.25:(S.gq!==undefined&&BRETT()&&!S.ramp&&!S.ra?Math.atan(S.gq*1.02)*(SK?.8:1)+S.lean*.1:Math.max(-.62,Math.min(.62,(S.vx||0)*.2))*(SK||WA()||S.ramp?1:1+.42*klem(((R.v2||0)-5)/9,0,1))+S.lean*.14))-(S.air?0:0))*cyw+(onSnow?syw*(.1*Math.abs(syw)+.24*(1-S.brk)+.2*(window.QBL||0)):0)*st.foot;
 if(st.flip!==null)pitch+=st.flip*Math.PI*2;
 if(f&&f.lieg!==undefined){yaw+=f.ry;roll=f.roll;pitch=0;foxG.position.y+=.2*f.lieg+Math.max(0,-Math.cos(f.roll))*1.35}else if(f){const t=f.t;if(f.kind==='splat'){pitch=-Math.min(1,t*4)*.5;roll=0;drop=0}else if(t<.6){pitch=-(t/.6)*Math.PI*2.5*f.dir;foxG.position.y=fy+Math.sin(t/.6*Math.PI)*1.6}else{roll=f.dir*Math.PI/2;drop=.25;foxG.position.y=.35}}
 if(!f){roll=spr('rl',roll+(S.grind?Math.sin(S.t*9)*.06:0),88,16.5);pitch+=spr('pt',S.air&&st.flip===null?cl(S.vh*.08,-.2,.2):0,90,13);if(onSnow)foxG.position.y+=Math.sin(S.t*13)*.012*Math.min(1,S.v/8)}
 // Nose oder Tail Press: das Brett hebt hinten oder vorn ab, der Fuchs verlagert sich über das belastete Ende
 const prs=f?0:(st.press||0);if(prs){pitch-=prs*(S.grind?.26:.3);foxG.position.y+=Math.abs(prs)*(S.grind?.16:.25)}
 P.up.position.z=-prs*.24;
 // das Brett liegt auf dem Gelände: über Wellen und im Landehang neigt es sich mit
 const gy=S.air?S.imPipe?-1.1:cl(Math.atan2(G0.vy,Math.max(6,G0.v2))*.6,-.55,.5):S.grind?Math.atan((Hr(G0,.7)-Hr(G0,-.7))/1.4):Math.atan((surf(G0.x,G0.d+.9)-surf(G0.x,G0.d-.9))/1.8),qx=S.air?(S.imPipe?S.imPipe*1.0*Math.min(1,S.airT*2):0):Math.atan((surf(G0.x+.6,G0.d)-surf(G0.x-.6,G0.d))/1.2);
 const gp=f?0:spr('gp',S.imPipe?.12:gy,130,16);foxP.rotation.set(gp,0,f?0:spr('gq',cl(qx,-1.2,1.2),110,15));
 if(S.grindDreh)yaw+=0;
 if(st.grab==='Method'){roll-=.55*st.foot*Math.min(1,S.airT*2);pitch+=.25}else if(st.grab==='Nosegrab')pitch-=.32;else if(st.grab==='Tailgrab')pitch+=.32;else if(st.grab)roll+=(st.grab==='Indy'||st.grab==='Mute'?.18:-.18)*st.foot;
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
 if(!P.mensch){P.mensch=menschBau(T,fill);foxT.add(P.mensch.g)}
 const gr=WE==='grotte'&&typeof RUECK!=='undefined'&&RUECK?RUECK:null,gSB=gr?!!gr.sb:SB(),gWA=gr?!!gr.wa:WA(),gSK=gr?!!gr.sk:SK,gAa=gr?gr.w==='aare':WE==='aare';const mm=!st.fig;P.mensch.g.visible=mm;P.up.visible=!mm;P.board.visible=!mm&&!gSB;{const wk=gWA;P.mensch.brett.visible=mm&&!gSK;P.mensch.wake.visible=mm&&wk&&!gAa&&!(OFFEN.an&&OFFEN.W.surf);P.mensch.surf.visible=mm&&(gAa||OFFEN.an&&!!OFFEN.W.surf);P.mensch.surf.rotation.z=P.board.rotation.z;P.mensch.brett.rotation.z=P.mensch.wake.rotation.z=P.board.rotation.z;if(wk&&!mm&&!P.wakeF){P.wakeF=P.mensch.wake.clone();P.wakeF.scale.set(.95,1,.95);foxT.add(P.wakeF)}if(P.wakeF){P.wakeF.visible=wk&&!mm;P.wakeF.rotation.z=P.board.rotation.z}if(wk)P.board.visible=false}if(!P.rollen){P.rollen=brettBau(T,fill);foxT.add(P.rollen.g)}P.rollen.g.visible=gSB;if(gSB)P.rollen.setz({st,S,R,uhr,edge:S.air||S.grind?0:(st.edge||0),mm});P.mensch.kleid(OFFEN.an&&OFFEN.W.mx?0:gWA?2:gSK?1:0);if(P.body)P.body.visible=!mm;
 {const vy=dtR>0?(R.y-(last.fy===undefined?R.y:last.fy))/Math.max(dtR,.004):0;last.fy=R.y;const an=!S.air&&!S.grind&&Math.abs(vy)<14;last.fv=(last.fv===undefined?vy:last.fv)+(vy-(last.fv===undefined?vy:last.fv))*Math.min(1,dtR*4);last.fh=klem(((last.fh||0)+(an?(vy-last.fv)*dtR*1.15:0))*Math.max(0,1-dtR*4.5),-.1,.26)}if(mm)P.mensch.pose({fed:last.fh||0,seil:WA()&&!f&&(WE!=='aare'||!!windeBei(R.d)),hang:last.hang||0,kante:last.kan||0,jubel:!S.air&&!S.grind&&!f&&R.trickS>=84&&R.trickT>.9,edge:st.edge||0,yaw,f,roll,prs,vxn,spinR,crouch,aUp,aTl,aOut,S,st,k,G,cl,spr,wind:Math.min(1,(R.v2||0)/22)});else if(P.sk)poseSkel({f,roll,prs,crouch,ux,uy,uz,vxn,spinR,aUp,aTl,aOut,sw,G,k,cl,spr,airK,S,st,wedel:S.t});
 seilBild(R,f,mm);

 // Spur im Schnee
 const nassJ=SK&&wasserY(R.x,R.d)>bergY(R.x,R.d),driftJ=(1-S.brk)+(R.slash>0?.6:0);
 if(!film&&(!P.tr.length||Math.hypot(R.d-P.tr[0].d,R.x-P.tr[0].x)>.55)){const zu=S.air||S.grind||f,w=SK?(nassJ?(WA()?.42:.5):.16):.17+.12*(1-praep(R.x,R.d))+Math.min(.55,Math.abs(R.vx)*.03+(1-S.brk)*.55);const al=zu?0:SK?(nassJ?(WA()?.38:R.hover?.1:.4):R.hover?0:Math.min(.55,driftJ*.8)+.35*bodenAn(R.x,R.d)[0]):1,pu=SK?0:1-praep(R.x,R.d),h=SK?0:.012+.22*(P.tief||0)+.015*pu;let o=w*1.7,oo=o;const q=(x,z)=>surf(x,R.d)+z;const kE=SK?0:klem((st.edge||0)*(S.halt?0:1),-1,1);if(!SK){const g=.13+.05*Math.abs(kE);o=w+g;oo=w+g*2.6+.1*pu}P.tr.unshift({e:kE,he:.055+.075*Math.abs(kE)+(P.tief||0)*1.3+.12*pu+(1-S.brk)*.05,a:((P.tr[0]&&P.tr[0].a)||0)+(P.tr[0]?Math.min(3,Math.hypot(R.d-P.tr[0].d,R.x-P.tr[0].x)):0),d:R.d,x:R.x,w,o,oo,al,c:nassJ?1:0,h,y:[q(R.x-oo,SK?.045:.012),q(R.x-o,.045+h),q(R.x-w,.03),q(R.x+w,.03),q(R.x+o,.045+h),q(R.x+oo,SK?.045:.012)]});if(P.tr.length>NTR)P.tr.pop()}
 P.trail.material=SK?P.trB:P.trS;
 for(let i=0;i<NTR;i++){const q=P.tr[Math.min(i,P.tr.length-1)],k=i*18,al=i<P.tr.length?q.al*Math.min(1,(NTR-i)/40)*(SK?1:klem((i-.4)/1.6,0,1)):0,z=-q.d,A=P.trPos,C=P.trCol,N=P.trNor,X=[-q.oo,-q.o,-q.w,q.w,q.o,q.oo];if(SK&&q.c&&WA()){const e=.55+Math.min(2.9,i*.034);X[0]=-q.w*2.6*e;X[5]=-X[0];X[1]=-q.w*1.7*e;X[4]=-X[1];X[2]=-q.w*1.05*e;X[3]=-X[2]}for(let j=0;j<6;j++){const e=k+j*3,c=i*24+j*4;A[e]=q.x+X[j]*(q.cs===undefined?1:q.cs);{const m=P.trQ,E=P.trE;m[c]=X[j];m[c+1]=q.w;m[c+2]=q.he||0;m[c+3]=q.a||0;E[c]=q.cs===undefined?1:q.cs;E[c+1]=q.sn||0;E[c+2]=q.e||0;E[c+3]=q.oo}A[e+1]=q.y[j];A[e+2]=z+X[j]*(q.sn||0);
   if(SK){const w=q.c;C[c]=w?.85:.03;C[c+1]=w?.95:.03;C[c+2]=w?1:.035;C[c+3]=w&&WA()?(j===0||j===5?0:j===1||j===4?Math.min(1,al*2.6):al*.75):j<2||j>3?0:al;N[e]=0;N[e+1]=1}
   else{const f=j===2||j===3;C[c]=C[c+1]=C[c+2]=1;C[c+3]=al;const st=q.h/Math.max(.05,q.o-q.w)*.9,nx=j===0?-st*.7:j===2?st:j===3?-st:j===5?st*.7:0,l=1/Math.hypot(nx,1);N[e]=0;N[e+1]=1;N[e+2]=0}}}SPU.so.value.copy(sun.position).sub(sun.target.position).normalize();P.trail.geometry.attributes.sq.needsUpdate=P.trail.geometry.attributes.se.needsUpdate=true;
 P.trail.geometry.attributes.normal.needsUpdate=true;
 P.trail.geometry.attributes.position.needsUpdate=P.trail.geometry.attributes.color.needsUpdate=true;
 {const u=R.y-surf(R.x,R.d),k=klem(1-u/14,.25,1);P.kon.position.set(R.x,surf(R.x,R.d)+.07,-R.d);P.kon.rotation.set(Math.atan((surf(R.x,R.d+.9)-surf(R.x,R.d-.9))/1.8),0,Math.atan((surf(R.x+.6,R.d)-surf(R.x-.6,R.d))/1.2));P.kon.scale.set(2+u*.18,1,2.9+u*.12);P.kon.material.uniforms.a.value=.5*k;P.kon.visible=!film&&!R.grind}
 // Schneefontäne: Kante, Bremsen, Pulver, Slash
 const cS=P.sprayP.material.uniforms.c.value;if(!SK)cS.setScalar(1).lerp(P.himmel.material.uniforms.s.value,.5).multiplyScalar((1-.5*P.nacht)*gegenLicht());else if(nassJ)cS.setRGB(.8,.92,.97);else cS.setRGB(.5,.45,.38).multiplyScalar(1-.5*P.nacht);
 const pw=SK?(nassJ?(WA()?.3:.12):0):1-praep(R.x,R.d),ed=Math.abs(st.edge||0),sl=R.slash>0?1.6:0,sp=f?(f.sp!==undefined?f.sp*1.3:f.t<.7?1:0):S.grind||S.air?0:Math.min(2.2,Math.max((1-S.brk)*1.2,ed*ed*1.35,(st.spd-1)*.45,.05+.42*pw)+sl+(SK?.5:1.5)*(S.df||0)+(SK?0:.5*(S.kl||0)))*(SK&&!nassJ?(R.hover?0:.35*Math.min(1,driftJ*1.6+bodenAn(R.x,R.d)[0])):1);
 last.em=(last.em||0)+((R.v2||0)>2||f?sp*(R.hover?.3:1)*(1+1.5*pw)*150*dtR:0);const dir=(1-S.brk)>.25?-Math.sign(syw)*.2:-Math.sign(st.edge||.01),v2=R.v2||0,sv=v2,vy0=(R.gv||0)*.8;
 while(last.em>1){last.em--;const r=Math.random,q=.5+r()*.8;spray(fx-dir*.15+(r()-.5)*(.6+(1-S.brk)*1.8),R.y+.08,R.d-.3-r(),dir*(1.4+r()*3.6)*sp*q+(r()-.5)*1.3+R.vx*.2,vy0+(1.2+r()*3.3)*(.4+sp)*q*(SK?1:.72+.55*pw),sv*(.3+.35*r()),SK?.32+.5*r():.16+.26*r()+pw*(.35+.5*r()),SK?.5+.55*r():.34+.35*r()+pw*(.4+.5*r()))}
 if(!SK&&!S.air&&!S.grind&&!f&&QL.lv<3){const wa=Math.max(S.df||0,(1-S.brk)*1.1,(S.kl||0)*.55)*Math.min(1,(R.v2||0)/11)*(1+.5*pw);last.wa=(last.wa||0)+(wa>.18?wa*95*dtR:0);const so=Math.abs(S.dw||0)>4?-Math.sign(S.dw):dir;while(last.wa>1){last.wa--;const r=Math.random,l=(r()-.5)*1.5,c=Math.cos(yaw),q=Math.sin(yaw);if(r()<.86-.5*pw)spray(fx-q*l+so*.2,R.y+.05,R.d+c*l-.2,so*(2.2+r()*3.4)*wa+R.vx*.35,vy0+(2.4+r()*4.2)*Math.sqrt(wa),sv*(.45+.3*r()),.26+.4*r(),.45+.5*r());else spray(fx+so*(.3+r()*.6),R.y+.3+r()*.5,R.d+c*l-.5,so*(1+r()*1.6)*wa+R.vx*.2,.5+r()*1.4*wa,sv*(.22+.25*r()),.7+.7*r(),1.1+.9*r(),1)}}
 if(OFFEN.an&&OFFEN.W.surf&&S.sf&&S.sf.sp>.12&&!S.air&&!f&&QL.lv<4){const F=S.sf,w=Math.min(1.4,F.sp),r=Math.random,h=F.th*.01745;last.gi=(last.gi||0)+w*w*190*dtR;while(last.gi>1){last.gi--;const a=(r()-.5)*.7,v=(2.2+3.4*r())*w,sd=-(F.spR||1);spray(fx-Math.sin(h)*.7+(r()-.5)*.3,R.y+.06,R.d-Math.cos(h)*.7,sd*Math.cos(h+a)*v*.75-Math.sin(h)*v*.5,(1.3+2.6*r())*w,-1.2-v*.55,.2+.34*r(),.4+.5*r())}} if(last.wasAir&&!S.air&&!f){const n=SK&&!nassJ?8:Math.min(70,16+42*(st.sq||0));for(let i=0;i<n;i++){const a=i/n*6.283,r=.6+Math.random();spray(fx+Math.cos(a)*.5,R.y+.1,R.d+Math.sin(a)*.8,Math.cos(a)*3.8*r,vy0+1.6+2.6*Math.random(),sv*.5+Math.sin(a)*3*r,.35+.5*Math.random(),.5+.5*Math.random())}}last.wasAir=S.air;
 // Gegner
 R.opp.forEach((o,i)=>{const m=P.opp[i],y=surf(o.x,o.d);m.visible=true;last['o'+i]=Math.max(y,(last['o'+i]===undefined?y:last['o'+i]-Math.max(.05,(o.v||0)*dtR*.62)));m.position.set(o.x,last['o'+i],-o.d);m.rotation.set(Math.atan((surf(o.x,o.d+1)-surf(o.x,o.d-1))/2),-Math.atan2(o.vx,Math.max(5,o.v))*.6,-o.vx*.028,'YXZ');if(Math.abs(o.vx)>3&&Math.random()<.4&&Math.abs(o.d-R.d)<60)spray(o.x,y+.1,o.d-.6,-o.vx*.2,-3,o.v*.4,.5,.6)});
 updSpray(dtR);
 {const a=P.funk.userData;for(let i=0;i<16;i++){const q=(uhr*4+i*.37)%1,on=S.grind&&!S.grind.o.holz;a.p[i*3]=R.x+Math.sin(i*5.1)*(.1+q*.5);a.p[i*3+1]=R.y+.05+q*(1-q)*1.4;a.p[i*3+2]=-R.d+.4+q*2.2;a.s[i]=.09;a.o[i]=on?1-q:0}for(const k of ['position','sz','al'])P.funk.geometry.attributes[k].needsUpdate=true}
 // Lawine: Wolkenwand hinter dem Fuchs
 P.law.visible=R.law!==undefined;if(P.law.visible){const a=P.law.userData;for(let i=0;i<150;i++){const r=rnd(i),q=(uhr*(.5+r*.5)+rnd(i+300))%1,xo=(rnd(i+900)-.5)*110,dd=R.law-26+q*30*(.6+.4*rnd(i+60))+(Math.abs(xo)>9?22*q:0),x=R.x+xo;a.p[i*3]=x;a.p[i*3+1]=bergY(x,dd)+1+Math.sin(q*3.1)*(5+9*r);a.p[i*3+2]=-dd;a.s[i]=9+9*r;a.o[i]=.7*Math.sin(q*3.14)}for(const k of ['position','sz','al'])P.law.geometry.attributes[k].needsUpdate=true}
 {const a=P.fall.userData,q=P.fall.geometry.attributes.position,vz=v2*dtR;for(let i=0;i<240;i++){a.p[i*3+2]+=vz*.9;a.p[i*3+1]+=(-(1.1+rnd(i))+.28*v2*.9)*dtR;a.p[i*3]+=Math.sin(uhr*.8+i)*.4*dtR;if(a.p[i*3+2]>9)a.p[i*3+2]-=52;if(a.p[i*3+1]<-7)a.p[i*3+1]+=22;else if(a.p[i*3+1]>15)a.p[i*3+1]-=22}q.needsUpdate=true;P.fall.visible=!SK&&QL.lv<3;P.fall.position.set(R.x,R.y,-R.d)}
 // ---- Kamera: hinter dem Fuchs, dreht leicht in die Fahrtrichtung, geht bei hohen Sprüngen zurück ----
 const C=last.cam||(last.cam={h:0,g:g,x:R.x,k:0,f:0,r:0}),kd=1-Math.exp(-dtR*3.2),hoch=Math.max(0,R.y-g);
 C.h+=(klem(Math.atan2(R.vx,Math.max(9,v2)),-.8,.8)*.5-C.h)*kd*.8;C.g=C.g+(g-C.g)*(1-Math.exp(-dtR*9));C.k+=((S.air?Math.min(9,hoch):0)-C.k)*(1-Math.exp(-dtR*3));C.f+=((klem(v2/(V0*1.2)-1,0,.7)*10+(S.air?1.5:0))-C.f)*kd;{let j=0;if(!S.air&&!S.grind)for(const o of KICKS)if(o.d+14>R.d&&o.d-R.d<34&&Math.abs(o.x-R.x)<o.hw+3)j=1;if(S.air&&R.from!=='pipe'&&R.from!=='rail')j=Math.max(j,.8);C.j=(C.j||0)+(j-(C.j||0))*(1-Math.exp(-dtR*2.4))}C.r+=((S.air?0:-R.vx*.0066)-C.r)*kd*2;
 let w=C.h,di=6.9+C.k*.72,ho=2.35+C.k*.3+C.j*1.5;di+=C.j*.9;
 if(R.count>0&&R.law===undefined){const q=glatt(R.count/1.6);w+=q*1.9;di-=q*2.2;ho-=q*.9}else if(R.count>1.1&&R.law!==undefined){w=0;di=-9;ho=3.4} // Startfahrt um den Fuchs; bei der Lawine erst ein Blick den Hang hinauf
 {let e=0;inDerNaehe(R.d-6,o=>{if(o.t==='baum'&&o.d<R.d-1.5&&o.d>R.d-di-2.5&&Math.abs(o.x-(R.x-Math.sin(w)*(R.d-o.d)))<2.2)e=1});C.b=(C.b||0)+(e-(C.b||0))*kd*2.5;di-=C.b*(di-3.8);ho-=C.b*.35}
 const cx=R.x-Math.sin(w)*di,cd=R.d-Math.cos(w)*di,yb=C.g+(R.y-C.g)*.62,cy=Math.max(yb+ho,surf(OFFEN.an?cx:klem(cx,-BERG.rand,BERG.rand),cd)+1.25);
 const zd=di<0?-14:9,tx=R.x+Math.sin(w)*zd*.8,td=R.d+(di<0?-26:Math.cos(w)*zd),ty=di<0?R.y+7:-C.b*.5+R.y*.75+(C.g-(S.air?0:.0))*.25+1.1-zd*.13*klem(1-hoch/7,.1,1)*(R.count>1?.1:1);
 const beb=R.lawD<40?(1-R.lawD/40)*.12:0;C.py=C.py===undefined||di<0?cy:C.py+(cy-C.py)*(1-Math.exp(-dtR*14));C.ty=C.ty===undefined||di<0?ty:C.ty+(ty-C.ty)*(1-Math.exp(-dtR*13));
 cam.position.set(cx+(Math.random()-.5)*beb,C.py+(Math.random()-.5)*beb,-cd);cam.up.set(0,1,0);cam.lookAt(tx,C.ty,-td);cam.rotateZ(C.r);cam.fov=(cam.aspect>1?60:76)+C.f;cam.updateProjectionMatrix();
 if(film&&!api.test){ // Filmer am Pistenrand: steht bei der Landung, zoomt mit
  if(last.film!==film){last.film=film;const a=film[Math.floor(film.length*.6)].s,sd=a.x>8?-1:1,x=a.x+sd*15,d=a.d+3;C.fp=[x,surf(x,d)+3,d]}
  const q=C.fp;cam.position.set(q[0],q[1],-q[2]);cam.up.set(0,1,0);cam.lookAt(R.x,R.y+.25,-R.d);const ab=Math.hypot(q[0]-R.x,q[1]-R.y,q[2]-R.d);cam.fov=klem(2*Math.atan(3/ab)*57.3,14,62);cam.updateProjectionMatrix()}
 if(api.test){const q=api.test;cam.position.set(R.x+q[0],R.y+q[1],-R.d+q[2]);cam.lookAt(R.x,R.y+(q[4]||1),-R.d);cam.fov=q[3];cam.updateProjectionMatrix()}
 if(OFFEN.an){OFFEN.real(()=>{welt(OFFEN.pd,OFFEN.px,uhr);dinge(OFFEN.pd,R.weg,uhr,OFFEN.px)});P.himmel.position.set(R.x,cam.position.y,-R.d);P.rg.position.set(R.x,cam.position.y-150,-R.d);P.rgS.position.set(R.x,cam.position.y-60,-R.d);P.himmel.rotation.y=P.rg.rotation.y=P.rgS.rotation.y=OFFEN.th}else{welt(R.d,R.x,uhr);dinge(R.d,R.weg,uhr)}weltLage();motoBild();sonne(R.x,g,R.d);
 if(st.flash){P.hemi.color.setHSL((uhr*.11)%1,.8,.7);P.hemi.groundColor.setHSL((uhr*.11+.4)%1,.8,.7);scene.fog.color.setHSL((uhr*.11+.2)%1,.6,.8)}
 if(!api.leer)zeig()}
const api={ok:false,figur:()=>P.mensch&&P.mensch.g,dbg:()=>({f:foxP.position.toArray(),c:cam.position.toArray(),v:foxG.visible,r:foxT.rotation.toArray(),gr:foxP.rotation.toArray(),h:P.sk&&P.sk.armF2.matrix.elements[12],b:P.sk&&P.sk.huefte.matrix.elements.slice(12)}),info:()=>api.zahl||rn.info.render,schaerfe,graf:0,ql:QL,ST:()=>ST.size,init,resize,render,menu,spur:()=>P.tr};window.R3=api;
if(window.R3wait)window.R3wait();

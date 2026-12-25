// Kantenfuchs 4: echte 3D-Darstellung mit three.js. Die Spiel-Logik bleibt in index.html, hier wird nur gezeichnet.
import * as T from './three.module.min.js';
import {GLTFLoader} from './jsm/loaders/GLTFLoader.js';
const X=6,Y=2.7,Z=1.5; // Umrechnung Spiel-Einheiten -> Meter: quer, hoch, in Fahrtrichtung
const SLOPE=.2;        // Gefälle des Hangs im Bild (Bogenmass)
let rn,scene,cam,world,sun,foxG,foxT,P={},objs=null,gtex,sideTrees=[],poles=[],puffs=[],last={};
const M=(c,o)=>new T.MeshStandardMaterial(Object.assign({color:c,roughness:.95,metalness:0},o||{}));
// Plüsch: samtiger Glanz an den Kanten
const FURM=(c)=>new T.MeshPhysicalMaterial({color:c,roughness:1,sheen:1,sheenRoughness:.45,sheenColor:new T.Color(c).lerp(new T.Color('#ffffff'),.55)});
const mat={snow:M('#f4f8fd'),fur:FURM('#e8742c'),fur2:FURM('#d9661f'),cream:FURM('#fff3e6'),dark:FURM('#3a2418'),teal:FURM('#1f8f8f'),board:M('#1b2231',{roughness:.5}),red:M('#e8452c',{roughness:.6}),
 gog:M('#23344a',{roughness:.4}),lens:M('#2f7fc4',{roughness:.15,metalness:.3}),bind:M('#2a3142',{roughness:.7}),wood:M('#6b3f1c'),leaf:M('#17493f'),leaf2:M('#1f6a58'),
 gold:M('#f7bd24',{roughness:.35,metalness:.2,emissive:'#7a5200',emissiveIntensity:.5}),pole:M('#e8452c'),side:M('#dfeafa')};
function mesh(geo,m,x,y,z,sh){const o=new T.Mesh(geo,m);o.position.set(x||0,y||0,z||0);o.castShadow=sh!==false;o.receiveShadow=true;return o}
function sph(r,m,x,y,z,sx,sy,sz){const o=mesh(new T.SphereGeometry(r,20,14),m,x,y,z);o.scale.set(sx||1,sy||1,sz||1);return o}
function limb(m,r){const g=new T.Group(),c=mesh(new T.CapsuleGeometry(r,1,6,10),m,0,-.5,0);g.add(c);g.userData.c=c;return g} // Drehpunkt oben, zeigt nach unten, Länge über scale.y
function setLimb(l,ax,ay,az,bx,by,bz){const d=new T.Vector3(bx-ax,by-ay,bz-az),len=d.length();l.position.set(ax,ay,az);l.scale.set(1,len,1);l.quaternion.setFromUnitVectors(new T.Vector3(0,-1,0),d.normalize())}

// Arm oder Bein mit Gelenk: von a nach b, das Gelenk knickt in Richtung bend aus, wenn die Strecke kürzer ist als das Glied lang
function setLimb2(u,l,a,b,bend,len){const dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],d=Math.min(len*.999,Math.hypot(dx,dy,dz)),k=Math.sqrt(Math.max(0,len*len/4-d*d/4)),bl=Math.hypot(bend[0],bend[1],bend[2])||1;
 const m=[a[0]+dx/2+bend[0]/bl*k,a[1]+dy/2+bend[1]/bl*k,a[2]+dz/2+bend[2]/bl*k];setLimb(u,a[0],a[1],a[2],m[0],m[1],m[2]);setLimb(l,m[0],m[1],m[2],b[0],b[1],b[2]);return m}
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
  P.board.clear();P.board.add(B);for(const m of P.prim)P.up.remove(m);P.up.add(Tr);P.head.clear();P.head.add(H);api.model=true;
 }catch(e){console.log('Fuchs-Modell unvollständig',e)}},undefined,e=>console.log('Fuchs-Modell nicht geladen',e));
 return foxG;
}
function star3(){const s=new T.Shape();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?.2:.46;s[i?'lineTo':'moveTo'](Math.cos(a)*r,-Math.sin(a)*r)}s.closePath();
 return new T.ExtrudeGeometry(s,{depth:.12,bevelEnabled:true,bevelSize:.03,bevelThickness:.03,bevelSegments:2})}
function treeMesh(sc){const g=new T.Group();g.add(mesh(new T.CylinderGeometry(.16,.2,.8,8),mat.wood,0,.4,0));
 const L=[[1.5,2.2,1.5,mat.leaf],[1.2,1.9,2.6,mat.leaf2],[.9,1.6,3.6,mat.leaf],[.55,1.2,4.5,mat.leaf2]];
 for(const l of L){g.add(mesh(new T.ConeGeometry(l[0],l[1],9),l[3],0,l[2],0));const cap=mesh(new T.ConeGeometry(l[0]*.62,l[1]*.5,9),mat.snow,0,l[2]+l[1]*.27,0);g.add(cap)}
 g.scale.setScalar(sc||1);return g}
function chevTex(col){const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.fillStyle='#ffffff';g.fillRect(0,0,256,256);g.strokeStyle=col;g.lineWidth=22;g.lineCap='round';g.lineJoin='round';
 for(const y of [200,120]){g.beginPath();g.moveTo(70,y);g.lineTo(128,y-56);g.lineTo(186,y);g.stroke()}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t}
const kickMats={};
function kickMesh(o,K){
 const col=o.kind==='speed'?'#2f7fc4':o.kind==='boost'?'#2f9e58':'#e8642c',w=o.hw*X,w2=w*.9,L=K.dep*Z,h=K.top*Y;
 if(P.natural){const key='nat';if(!kickMats[key])kickMats[key]=[M('#ffffff'),M('#dfe9f8'),M('#cfdcf0')]}
 if(!kickMats[o.kind])kickMats[o.kind]=[new T.MeshStandardMaterial({map:chevTex(col),roughness:.9}),M('#bcd3ee'),M(col,{roughness:.6})];
 const v=[],uv=[],grp=[];const q=(a,b,c,d,ua)=>{v.push(...a,...b,...c,...a,...c,...d);uv.push(...(ua||[0,0,1,0,1,1,0,0,1,1,0,1]))};
 const A=[-w,0,0],B=[w,0,0],C=[-w2,h,-L],D=[w2,h,-L],E=[-w2,0,-L],F=[w2,0,-L];
 q(A,B,D,C);const n0=6;q(A,C,E,E);q(B,F,D,D);q(D,F,E,C);
 const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(v,3));geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
 geo.addGroup(0,n0,0);geo.addGroup(n0,v.length/3-n0,1);geo.computeVertexNormals();
 const km=kickMats[P.natural?'nat':o.kind],g=new T.Group();g.add(mesh(geo,[km[0],km[1]]));
 if(P.natural){const cap=mesh(new T.SphereGeometry(1,16,10),km[0],0,h*.55,-L*.92);cap.scale.set(w2*1.05,h*.5,L*.16);g.add(cap);for(const sgn of [-1,1]){const tw=mesh(new T.CylinderGeometry(.03,.04,1.1,6),mat.wood,sgn*w2*.98,h+.45,-L);tw.rotation.z=sgn*.2;g.add(tw);g.add(mesh(new T.BoxGeometry(.34,.2,.03),kickMats[o.kind][2],sgn*w2*.98+sgn*.12,h+.85,-L))}}
 else{const lip=mesh(new T.CylinderGeometry(.11,.11,w2*2,10),km[2],0,h,-L);lip.rotation.z=Math.PI/2;g.add(lip)}return g}
function logMesh(o){const g=new T.Group(),r=o.high?.42:.3,len=o.hw*2*X;
 for(let i=0;i<(o.high?2:1);i++){const c=mesh(new T.CylinderGeometry(r,r,len,14),mat.wood,0,r+i*r*1.8,0);c.rotation.z=Math.PI/2;g.add(c)}
 const s=mesh(new T.CylinderGeometry(r*.9,r*.9,len*.98,14,1,false,-.9,1.8),mat.snow,0,r+(o.high?r*1.8:0)+.06,0,false);s.rotation.z=Math.PI/2;s.rotation.x=Math.PI/2;g.add(s);return g}
// Rail aus kurzen Stücken, damit es den Kuppen und Kurven des Hangs folgt und nie im Schnee steckt
function railMesh(o){const nat=P.natural,g=new T.Group(),L=o.len*Z,h=o.rh*Y,pk=P.park,box=pk&&Math.round(o.len*10)%2===0,pc=['#f7bd24','#e8452c','#2f7fc4','#1f8f8f'][Math.round(o.len*10)%4],m=nat?mat.wood:pk?M(pc,{roughness:.4,metalness:.3}):M('#8794ab',{roughness:.3,metalness:.7}),n=Math.max(3,Math.round(L/2.2)),sl=L/n,rad=nat?.26:.19;g.userData.rail=[];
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
const cy=d=>7*Math.sin(d/68+seed*1.7)+3.2*Math.sin(d/29+seed)+1.2*Math.sin(d/13);
const dv=(f,d)=>(f(d+.5)-f(d-.5));
let D0=0,cx0=0,cxd=0,cy0=0,cyd=0;
// Lage eines Punktes zm Meter vor dem Fuchs, gemessen vom Fuchs aus (direkt vor ihm ist die Piste gerade)
const offX=zm=>cx(D0+zm)-cx0-zm*cxd,offY=zm=>cy(D0+zm)-cy0-zm*cyd,head=zm=>-Math.atan(dv(cx,D0+zm)-cxd);
const NS=110,SEG=3.2,ACR=[-170,-60,-1.25,-1,-.5,0,.5,1,1.25,60,170],BANK=[52,20,2.2,.5,0,0,0,.5,2.2,20,52];
// Höhe des Geländes neben der Fahrfläche, ax = Abstand von der Mitte in Metern
const bankAt=ax=>{const h=P.hw;if(ax<=h)return .5*Math.max(0,(ax-h*.5)/(h*.5));if(ax<=h*1.25)return .5+(ax-h)/(h*.25)*1.7;const d=ax-h*1.25;return d<60?2.2+d/60*17.8:20+(d-60)/110*32}; // Querschnitt: Piste in der Mitte, daneben Hänge
let rib,ribPos,ribUv;
function makeRibbon(pw){
 const nx=ACR.length,geo=new T.BufferGeometry();ribPos=new Float32Array((NS+1)*nx*3);ribUv=new Float32Array((NS+1)*nx*2);const idx=[];
 for(let k=0;k<NS;k++)for(let i=0;i<nx-1;i++){const a=k*nx+i,b=a+1,c=a+nx,d=c+1;idx.push(a,b,c,b,d,c)}
 geo.setAttribute('position',new T.BufferAttribute(ribPos,3));geo.setAttribute('uv',new T.BufferAttribute(ribUv,2));geo.setIndex(idx);
 // Farbe: Piste hell mit Streifen, Hänge leicht bläulich
 P.col=new Float32Array((NS+1)*nx*3);geo.setAttribute('color',new T.BufferAttribute(P.col,3));
 rib=new T.Mesh(geo,new T.MeshStandardMaterial({map:gtex,roughness:.95,vertexColors:true}));rib.receiveShadow=true;rib.frustumCulled=false;P.hw=pw*X;setMode(false,pw);return rib}
// Stimmung: Himmel, Licht und Dunst je Level
const THEME={
 day:{sky:['#1d3d78','#5d8fd0','#ffd8b5','#ffe9d2'],fog:'#dfe9f7',hs:'#e6f0ff',hg:'#c9dcf5',hi:1.5,sun:'#fff3e0',si:1.9,sp:[22,38,8]},
 park:{sky:['#0e4fb0','#4aa0ea','#bfe3ff','#e8f5ff'],fog:'#e6f2ff',hs:'#eef6ff',hg:'#cfe2fb',hi:1.6,sun:'#ffffff',si:2.1,sp:[-18,44,6]},
 dusk:{sky:['#151a45','#5a3a80','#ff8a55','#ffc08a'],fog:'#e9b7a6',hs:'#b8a6e6',hg:'#7f8fc8',hi:1.0,sun:'#ffa060',si:2.5,sp:[30,13,-14]},
 back:{sky:['#0b2f7a','#3f7fd6','#d6e8ff','#f2f8ff'],fog:'#eaf2fd',hs:'#f0f6ff',hg:'#c3d6f2',hi:1.55,sun:'#fff6e6',si:2.0,sp:[26,30,14]}};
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
function setMode(open,pw){P.open=open;P.hw=pw*X;const nx=ACR.length;
 for(let k=0;k<=NS;k++)for(let i=0;i<nx;i++){const o=(k*nx+i)*3,on=Math.abs(ACR[i])<=1;let c=open?[.94+.06*Math.sin(i*2.1+k*.9)]:[on?1:.86,on?1:.91,on?1:.98];if(open)c=[c[0],c[0],Math.min(1,c[0]+.04)];P.col[o]=c[0];P.col[o+1]=c[1];P.col[o+2]=c[2]}
 rib.geometry.attributes.color.needsUpdate=true;rib.material.map=open?null:gtex;rib.material.needsUpdate=true}
function updRibbon(){
 const nx=ACR.length;
 for(let k=0;k<=NS;k++){const zm=-22+k*SEG,ox=offX(zm),oy=offY(zm);
  for(let i=0;i<nx;i++){const a=Math.abs(ACR[i]),x=a<=1.25?ACR[i]*P.hw:Math.sign(ACR[i])*(P.hw*1.25+a),o=(k*nx+i)*3;
   ribPos[o]=ox+x;ribPos[o+1]=oy+BANK[i]*(1+.35*Math.sin((D0+zm)/37+i));ribPos[o+2]=-zm;
   const u=(k*nx+i)*2;ribUv[u]=a<=1?(ACR[i]+1)/2:(ACR[i]<0?-.02:1.02);ribUv[u+1]=(D0+zm)/(8*Z)}}
 rib.geometry.attributes.position.needsUpdate=true;rib.geometry.attributes.uv.needsUpdate=true;rib.geometry.computeVertexNormals();
}
function init(root,pw){
 const cv=document.createElement('canvas');cv.id='c3';cv.style.cssText='position:absolute;left:0;top:0;width:100%;height:100%';root.insertBefore(cv,root.firstChild);
 rn=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});rn.shadowMap.enabled=true;rn.shadowMap.type=T.PCFSoftShadowMap;rn.toneMapping=T.NoToneMapping;
 scene=new T.Scene();
 // Himmel als Verlauf
 const sc=document.createElement('canvas');sc.width=8;sc.height=256;const sg=sc.getContext('2d'),gr=sg.createLinearGradient(0,0,0,256);gr.addColorStop(0,'#1d3d78');gr.addColorStop(.45,'#5d8fd0');gr.addColorStop(.62,'#ffd8b5');gr.addColorStop(1,'#ffe9d2');sg.fillStyle=gr;sg.fillRect(0,0,8,256);
 const st=new T.CanvasTexture(sc);st.colorSpace=T.SRGBColorSpace;scene.background=st;P.sky=[sg,st];
 scene.fog=new T.Fog('#dfe9f7',90,330);
 P.hemi=new T.HemisphereLight('#e6f0ff','#c9dcf5',1.5);scene.add(P.hemi);
 sun=new T.DirectionalLight('#fff3e0',1.9);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);const sc2=sun.shadow.camera;sc2.left=-28;sc2.right=28;sc2.top=45;sc2.bottom=-25;sc2.near=1;sc2.far=160;sun.shadow.bias=-.0008;sun.shadow.normalBias=.04;
 world=new T.Group();world.rotation.x=-SLOPE;scene.add(world);world.add(sun);world.add(sun.target);
 // Berge gegenüber im Tal (stehen ausserhalb des Hangs)
 const mm=M('#5a74a6',{flatShading:true,fog:false}),ms=M('#f6ddd2',{flatShading:true,fog:false});
 const MT=[[-330,150,95],[-190,115,70],[-60,170,105],[90,125,80],[220,185,110],[360,140,90],[-460,120,80],[480,110,75]];
 for(const m of MT){const c=new T.Mesh(new T.ConeGeometry(m[2]*1.5,m[1],7),mm);c.position.set(m[0],m[1]/2-150,-620);scene.add(c);const k=new T.Mesh(new T.ConeGeometry(m[2]*1.5*.36,m[1]*.36,7),ms);k.position.set(m[0],m[1]-m[1]*.18-150+.5,-620);scene.add(k)}
 // Piste
 const gc=document.createElement('canvas');gc.width=64;gc.height=256;const g2=gc.getContext('2d');g2.fillStyle='#ffffff';g2.fillRect(0,0,64,256);g2.fillStyle='#eaf2fc';g2.fillRect(0,0,64,128);
 g2.strokeStyle='rgba(170,195,228,.55)';g2.lineWidth=1;for(let i=0;i<5;i++){g2.beginPath();g2.moveTo(8+i*12,0);g2.lineTo(8+i*12,256);g2.stroke()}
 gtex=new T.CanvasTexture(gc);gtex.wrapS=gtex.wrapT=T.RepeatWrapping;gtex.colorSpace=T.SRGBColorSpace;gtex.anisotropy=8;
 world.add(makeRibbon(pw));
 for(let i=0;i<76;i++){const t=treeMesh(.9+((i*7)%5)*.22),sd=i%2?1:-1;t.userData={sd:sd,o:((i*13)%17),k:i};world.add(t);sideTrees.push(t)}
 for(let i=0;i<40;i++){const p=mesh(new T.CylinderGeometry(.06,.06,1.3,6),mat.pole,(i%2?1:-1)*pw*X*1.03,.65,0);const fl=mesh(new T.BoxGeometry(.03,.5,.8),M(['#e8452c','#f7bd24','#1f8f8f','#2f7fc4'][i%4],{roughness:.7}),0,.95,0,false);fl.visible=false;p.add(fl);p.userData.flag=fl;world.add(p);poles.push(p)}
 {const g=new T.Group(),c=document.createElement('canvas');c.width=512;c.height=96;const x=c.getContext('2d');x.fillStyle='#12263a';x.fillRect(0,0,512,96);x.fillStyle='#f7bd24';x.font='700 70px system-ui,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('FUCHS PARK',256,52);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;
  g.add(mesh(new T.BoxGeometry(1,2,.12),new T.MeshStandardMaterial({map:t,roughness:.8}),0,6.6,0));for(const sd of [-1,1])g.add(mesh(new T.CylinderGeometry(.2,.2,7.6,10),M('#e8452c'),sd*.5,3.8,0));g.visible=false;world.add(g);P.gate=g}
 P.streaks=[];for(let i=0;i<14;i++){const l=mesh(new T.BoxGeometry(.03,.03,2.4),new T.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.5}),0,0,0,false);l.receiveShadow=false;l.visible=false;world.add(l);P.streaks.push(l)}
 for(let i=0;i<10;i++){const p=sph(.3,new T.MeshStandardMaterial({color:'#ffffff',transparent:true,opacity:.85,roughness:1}),0,0,0);p.castShadow=false;p.visible=false;world.add(p);puffs.push(p)}
 world.add(makeFox());
 {const n=44,geo=new T.BufferGeometry();P.trPos=new Float32Array(n*2*3);geo.setAttribute('position',new T.BufferAttribute(P.trPos,3));const ix=[];for(let i=0;i<n-1;i++){const a=i*2;ix.push(a,a+1,a+2,a+1,a+3,a+2)}geo.setIndex(ix);
  P.trail=new T.Mesh(geo,new T.MeshBasicMaterial({color:'#b9cdea',transparent:true,opacity:.75,side:T.DoubleSide}));P.trail.frustumCulled=false;world.add(P.trail);P.tr=[]}
 cam=new T.PerspectiveCamera(52,2,.3,1200);world.add(cam);
 P.starGeo=star3();
 api.ok=true;
}
function resize(w,h,dpr){if(!rn)return;rn.setPixelRatio(Math.min(dpr,2));rn.setSize(w,h,false);cam.aspect=w/h;cam.fov=w>h?52:70;cam.updateProjectionMatrix()}
function clearObjs(){if(objs)for(const m of objs.values())world.remove(m);objs=new Map()}
// Munchies: Pizzastück, Chips-Tüte oder Gummibärli statt Stern
function snackMesh(o){const g=new T.Group(),k=Math.abs(Math.round(o.z*7+o.x*13))%3;
 if(k===0){const sl=new T.Mesh(new T.CylinderGeometry(.42,.42,.07,3,1),M('#f2c14e',{roughness:.7}));sl.rotation.x=Math.PI/2;g.add(sl);const cr=new T.Mesh(new T.BoxGeometry(.74,.1,.1),M('#c98a3a'));cr.position.set(0,-.2,0);g.add(cr);for(const q of [[0,.12],[-.12,-.08],[.13,-.06]]){const pp=new T.Mesh(new T.CylinderGeometry(.07,.07,.09,10),M('#d6402b'));pp.rotation.x=Math.PI/2;pp.position.set(q[0],q[1],0);g.add(pp)}}
 else if(k===1){const bag=new T.Mesh(new T.BoxGeometry(.46,.6,.16),M('#e8452c',{roughness:.5}));g.add(bag);const st=new T.Mesh(new T.BoxGeometry(.47,.16,.17),M('#f7bd24'));g.add(st);const top=new T.Mesh(new T.BoxGeometry(.5,.06,.05),M('#b8321f'));top.position.y=.32;g.add(top)}
 else{const c=['#e8452c','#3fae5a','#f7bd24','#f08a24'][Math.abs(Math.round(o.z*3))%4],m=M(c,{roughness:.25,transparent:true,opacity:.9});g.add(new T.Mesh(new T.SphereGeometry(.2,12,10),m));const h=new T.Mesh(new T.SphereGeometry(.15,12,10),m);h.position.y=.28;g.add(h);for(const sx of [-1,1]){const e=new T.Mesh(new T.SphereGeometry(.06,8,6),m);e.position.set(sx*.11,.42,0);g.add(e);const a=new T.Mesh(new T.SphereGeometry(.07,8,6),m);a.position.set(sx*.2,.08,0);g.add(a);const l=new T.Mesh(new T.SphereGeometry(.08,8,6),m);l.position.set(sx*.1,-.2,0);g.add(l)}}
 g.scale.setScalar(1.25);return g}
function meshFor(o,KD){if(o.t==='tree')return treeMesh(1);if(o.t==='log')return logMesh(o);if(o.t==='kick')return kickMesh(o,KD[o.kind]);if(o.t==='star'){const m=P.munch?snackMesh(o):mesh(P.starGeo,mat.gold);m.userData.star=1;return m}if(o.t==='rail')return railMesh(o);return finishMesh()}
// st: Zustand aus dem Spiel für dieses Bild
function render(S,st){
 if(last.S!==S||last.gen!==S.gen){clearObjs();last.S=S;last.gen=S.gen;last.ly=0;last.gk=0;last.fl=0;seed=(S.L.seed||1)*.37;setMode(st.open,st.pw);setTheme(st.theme);P.natural=st.theme==='back';P.park=st.theme==='park';P.munch=!!st.munch}
 {const zm=34-D0;P.gate.visible=!!P.park&&zm>-12;if(P.gate.visible){P.gate.position.set(offX(zm),offY(zm),-zm);P.gate.children[0].scale.x=P.hw*2.1;P.gate.children[1].position.x=-P.hw*1.05;P.gate.children[2].position.x=P.hw*1.05}}
 D0=S.dist*Z;cx0=cx(D0);cxd=dv(cx,D0);cy0=cy(D0);cyd=dv(cy,D0);updRibbon();
 const seen=new Set();
 for(const o of S.obj){if(o.z>230||o.gone)continue;if(o.t==='rail'&&!objs.get(o)&&o.z<0)continue;let m=objs.get(o);if(!m){m=meshFor(o,st.KD);objs.set(o,m);world.add(m)}
  seen.add(o);const zm=o.z*Z,oy=offY(zm);m.position.set(o.x*X+offX(zm),oy,-zm);
  if(m.userData.star){m.position.y=oy+o.h*Y+1.0;m.rotation.y=S.t*2.2+o.z}else if(o.t==='rail'){for(const sg of m.userData.rail){const z2=zm+sg.userData.dz;sg.position.set(offX(z2)-offX(zm),offY(z2)-oy,-sg.userData.dz);sg.rotation.y=head(z2);sg.rotation.x=Math.atan((offY(z2+1)-offY(z2-1))/2)}}
  else if(o.t!=='tree')m.rotation.y=head(zm)}
 for(const [o,m] of objs)if(!seen.has(o)){world.remove(m);objs.delete(o)}
 const dist=D0;
 for(const t of sideTrees){const u=t.userData,zz=((u.k*6.1-dist)%330+330)%330,zm=zz-25,x=u.sd*(P.open?P.hw*1.02+u.o*3.4:P.hw*1.25+3+u.o*4.2);
  t.position.set(x+offX(zm),offY(zm)+bankAt(Math.abs(x))*(1+.35*Math.sin((D0+zm)/37+(u.sd>0?6:1)))-.3,-zm)}
 poles.forEach((p,i)=>{p.visible=!P.open;p.userData.flag.visible=!!P.park;p.scale.y=P.park?1.9:1;const zz=((Math.floor(i/2)*9-dist)%180+180)%180,zm=zz-15;p.position.set((i%2?1:-1)*P.hw*1.03+offX(zm),offY(zm)+.65,-zm)});
 // Fuchs
 const fx=S.x*X,fy=S.h*Y,tk=S.tuck,f=S.fall;
 if(last.spS!==S){last.spS=S;last.sp={};last.t0=S.t;last.spA=0}
 const dtR=Math.min(.05,Math.max(.004,S.t-last.t0));last.t0=S.t;
 const spr=(key,tg,k,d)=>{const o=last.sp[key]||(last.sp[key]={x:tg,v:0});o.v+=((tg-o.x)*k-o.v*d)*dtR;o.x+=o.v*dtR;return o.x};
 const cl=(v,a,b)=>Math.max(a,Math.min(b,v)),vxn=cl((S.vx||0)*.22,-1,1),airK=S.air?Math.min(1,S.airT*5):0;
 const spinR=cl(((S.spinA||0)-last.spA)/dtR*.002,-.6,.6);last.spA=S.spinA||0;
 last.gr=(last.gr||0)+((S.grind?.1:0)-(last.gr||0))*.3;
 foxG.position.set(fx,fy+last.gr+(P.open?.13:.04),0); // leicht über dem Schnee, im Backcountry mehr, damit das Brett nicht versinkt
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
 // Spur: wo das Brett den Schnee berührt hat
 if(!last.trS||last.trS!==S){P.tr=[];last.trS=S}
 if(!P.tr.length||D0-P.tr[0].d>.7){P.tr.unshift({d:D0,x:fx,on:!S.air&&!S.grind&&!f,w:.16+Math.min(.5,Math.abs(S.vx||0)*.22+(1-S.brk)*.5)});if(P.tr.length>44)P.tr.pop()}
 for(let i=0;i<44;i++){const q=P.tr[Math.min(i,P.tr.length-1)]||{d:D0,x:fx,on:false,w:0},zm=q.d-D0,w=q.on?q.w:0,o=i*6,y=offY(zm)+.04;
  P.trPos[o]=q.x+offX(zm)-w;P.trPos[o+1]=y;P.trPos[o+2]=-zm;P.trPos[o+3]=q.x+offX(zm)+w;P.trPos[o+4]=y;P.trPos[o+5]=-zm}
 P.trail.geometry.attributes.position.needsUpdate=true;
 // Schneewolke beim Bremsen und in Kurven
const gs=!!S.grind&&!P.natural; // Funken auf Metall; im Backcountry liegt Schnee auf dem Holz, dort stäubt es
 const sp=S.grind?(gs?1:.55):(!S.air&&!f)?Math.min(.7,1)*Math.min(.7,Math.max(1-S.brk,Math.abs(S.vx||0)*.55,(st.spd-1)*.9)):0;
 puffs.forEach((p,i)=>{const ph=(S.t*1.6+i/puffs.length)%1;p.visible=sp>.08;if(p.visible){const a=yaw+Math.PI/2*(S.lean<0?-1:1);p.position.set(fx+Math.sin(i*2.4)*.5-Math.sin(yaw)*.2,.15+ph*.9*sp,1.0+ph*2.6+Math.cos(i*1.7)*.4);p.scale.setScalar((.5+ph*1.4)*(.4+sp));p.material.opacity=.8*(1-ph);p.material.color.set('#ffffff');if(last.fl>.05)p.material.color.lerp(TC[i%4],last.fl*.7);p.material.emissive.set('#000000');if(gs){const q=(S.t*4+i*.37)%1;p.position.set(fx+Math.sin(i*5.1)*.12,fy+.12+Math.sin(i*3.3+S.t*20)*.06+q*.25,.3+q*1.6);p.scale.setScalar(.14*(1-q)+.03);p.material.color.set('#ffd24a');p.material.emissive.set('#ff9a1f');p.material.opacity=1-q}}});
 last.fl=(last.fl||0)+((st.flash?1:0)-(last.fl||0))*.05;trip(last.fl,S.t);
 // Kamera hinter dem Fuchs, geht bei Sprüngen mit
 const fast=Math.max(0,Math.min(1,(st.spd-1)/.35))+(S.air?.12:0);last.fov=(last.fov||0)+(fast-(last.fov||0))*.05;const bf=cam.aspect>1?52:70;if(Math.abs(cam.fov-(bf+last.fov*11+Math.sin(S.t*1.9)*2.5*last.fl))>.05){cam.fov=bf+last.fov*11+Math.sin(S.t*1.9)*2.5*last.fl;cam.updateProjectionMatrix()}
 P.streaks.forEach((l,i)=>{l.visible=last.fov>.25&&!f;if(l.visible){const ph=(S.t*(1.4+i*.07)+i*.37)%1,sd=i%2?1:-1;l.position.set(fx+sd*(3+((i*7)%5)*1.6),1+((i*5)%4)*.9+fy*.5,-26+ph*34);l.material.opacity=.45*last.fov*Math.sin(ph*Math.PI)}});
 last.cx=(last.cx||0)+(fx-(last.cx||0))*.12;
 // Der Fuchs bleibt in der Bildmitte. Beim Hochfliegen bleibt die Kamera kurz unten und schaut zu ihm hoch, der Horizont verschwindet für einen Moment
 const camx=last.cx*.15+fx*.85,clr=S.air?cl((S.airT*S.v*Z-8)/3,0,1):0,rise=S.vh>.7?cl((fy-3)/2.5,0,1)*clr:0; // clr: erst wenn die Kamera über den Kicker hinaus ist
 last.k=(last.k||0)+(rise-(last.k||0))*.12;
 last.ly+=(fy*.62*(1-last.k)-1.2*last.k-last.ly)*.15;
 const camY=4.3+last.ly,camZ=9.6+Math.min(3,fy*.35)*(1-last.k),up=cl(fy/3,0,1);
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
const api={ok:false,init,resize,render};window.R3=api;
if(window.R3wait)window.R3wait();

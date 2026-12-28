// Variante 10: Gelände als Kacheln rund um den Fahrer (statt Streifen talwärts), die Welt liegt als Gruppe gedreht im Bild
let TKX=null;
function weltO(d,x,t){const W=OFFEN.W,N=Math.max(1,(W.kacheln||2)-(QL.lv>=3?1:0)),kd=Math.floor(d/CL),kx=Math.floor(x/CL),G=W.grenze,sm=W.saum||60,sv=COLX;let neu=0;const max=ST.size<4?99:2;
 for(let r=0;r<=N&&neu<max;r++)for(let a=-r;a<=r&&neu<max;a++)for(let b=-r;b<=r&&neu<max;b++){if(Math.max(Math.abs(a),Math.abs(b))!==r)continue;const i=kd+a,j=kx+b,key=i+','+j;if(ST.has(key))continue;
   if((i+1)*CL<G[2]-sm||i*CL>G[3]+sm||(j+1)*CL<G[0]-sm||j*CL>G[1]+sm)continue;
   COLX=[];for(let q=0;q<=CR;q++)COLX.push(j*CL+q*CL/CR);TKX=j;let g;try{g=stueck(i)}finally{TKX=null;COLX=sv}g.userData.ki=i;g.userData.kj=j;ST.set(key,g);neu++}
 for(const [k,g] of ST){const a=Math.abs(g.userData.ki-kd),b=Math.abs(g.userData.kj-kx);if(a>N||b>N){world.remove(g);g.traverse(o=>{if(o.isInstancedMesh)o.dispose();else if(o.isMesh)o.geometry.dispose()});ST.delete(k)}else{g.visible=true;const n=a<=1&&b<=1&&QL.lv<4;g.userData.nah.visible=n;g.userData.fern.visible=!n}}
 WU.t.value=t;P.himmel.position.set(x,cam.position.y,-d);P.himmel.material.uniforms.t.value=t;P.rg.position.set(x*.9,cam.position.y-150,-d);P.rgS.position.set(x*.9,cam.position.y-60,-d);licht(W.lichtD===undefined?d:W.lichtD)}
function weltLage(){if(OFFEN.an){world.rotation.y=OFFEN.th;world.position.set(-(OFFEN.ax*OFFEN.c-OFFEN.ad*OFFEN.s),0,OFFEN.ax*OFFEN.s+OFFEN.ad*OFFEN.c)}else if(world.rotation.y||world.position.x||world.position.z){world.rotation.y=0;world.position.set(0,0,0)}}
// Motocross: eine einfache Maschine statt des Bretts, der Fahrer schaut nach vorn
function motoBau(){const g=new T.Group(),sw=M('#16181c',{roughness:.9}),rt=M('#d8321e',{roughness:.45,metalness:.2}),st=MM.stahl,ad=(geo,m,x,y,z,rx)=>{const q=new T.Mesh(geo,m);q.position.set(x,y,z);if(rx)q.rotation.x=rx;q.castShadow=true;g.add(q);return q};
 for(const z of [-.72,.68]){ad(new T.TorusGeometry(.3,.085,8,18).rotateY(Math.PI/2),sw,0,.38,z);ad(new T.CylinderGeometry(.21,.21,.05,12).rotateZ(Math.PI/2),st,0,.38,z)}
 ad(new T.BoxGeometry(.2,.26,.62),rt,0,.74,-.08);ad(new T.BoxGeometry(.22,.1,.6),sw,0,.9,.22);ad(new T.BoxGeometry(.26,.3,.36),st,0,.5,-.02);
 ad(new T.CylinderGeometry(.035,.035,.74,6),st,0,.68,-.6,-.42);ad(new T.CylinderGeometry(.03,.03,.7,6).rotateZ(Math.PI/2),st,0,1.04,-.46);ad(new T.BoxGeometry(.3,.05,.34),rt,0,.74,-.74);
 ad(new T.BoxGeometry(.07,.07,.62),st,0,.45,.4,.12);ad(new T.BoxGeometry(.24,.05,.4),rt,0,.8,.62,-.25);ad(new T.BoxGeometry(.5,.04,.12),st,0,.36,.02);return g}
// Töff aus Blender (28.12.2026): zwei eigene Modelle, Benzin (toeff.glb) und Elektro (toeff-e.glb). Knoten: Rahmen, RadH, Gabel > RadV. Bis sie geladen sind, steht der alte Klötzchen-Töff da
function toeffLad(){const g=new T.Group();g.userData.v=[];const alt=motoBau();g.userData.alt=alt;g.add(alt);
 ['toeff.glb','toeff-e.glb'].forEach((f,i)=>new GLTFLoader().load(f+'?v='+encodeURIComponent(window.STAND||''),q=>{const m=q.scene;m.traverse(o=>{if(o.isMesh)o.castShadow=true});m.userData.radV=m.getObjectByName('RadV');m.userData.radH=m.getObjectByName('RadH');m.userData.gabel=m.getObjectByName('Gabel');m.visible=false;g.userData.v[i]=m;g.add(m)}));return g}
const TOEFF_AX=new T.Vector3(0,Math.cos(27*Math.PI/180),Math.sin(27*Math.PI/180));
// pro Bild: Antrieb wählen, Räder drehen, Lenker einschlagen, Whip; dann sitzt der Fahrer mit Händen am Lenker und Füssen auf den Rasten
function toeffBild(){const mx=OFFEN.an&&!!OFFEN.W.mx;
 if(mx&&!P.moto){P.moto=new T.Group();P.motoK=new T.Group();P.motoK.position.y=.7;P.motoK.rotation.order='YZX';P.motoG=toeffLad();P.motoG.position.y=-.7;P.motoK.add(P.motoG);P.moto.add(P.motoK);foxT.add(P.moto)}
 if(P.moto)P.moto.visible=mx;if(P.mensch&&P.mensch.stiefel)for(const b of P.mensch.stiefel)b.visible=mx&&P.mensch.g.visible;if(P.mensch&&P.mensch.helmAuf&&!!P.mxHelm!==mx){P.mensch.helmAuf(mx);P.mxHelm=mx}if(!mx||!S)return;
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
function sesselBau(){const g=new T.Group(),dk=M('#2b3036',{roughness:.6,metalness:.4}),rt=M('#d8321e',{roughness:.6}),ad=(geo,m,x,y,z)=>{const q=new T.Mesh(geo,m);q.position.set(x,y,z);g.add(q)};
 ad(new T.CylinderGeometry(.05,.05,2.2,5),dk,0,-1.1,0);ad(new T.BoxGeometry(2.2,.08,.5),rt,0,-2.3,0);ad(new T.BoxGeometry(2.2,.6,.08),rt,0,-2,.25);ad(new T.BoxGeometry(2.3,.05,.05),dk,0,-1.75,-.3);for(const sx of [-1.1,1.1])ad(new T.BoxGeometry(.05,1.2,.05),dk,sx,-1.75,.05);ad(new T.BoxGeometry(.5,.12,.3),dk,0,0,0);return g}
// Gondel: Kabine mit Glas rundum, Gehänge zum Seil. Ursprung am Seil
function gondelBau(){const g=new T.Group(),dk=M('#2b3036',{roughness:.6,metalness:.4}),rt=M('#d8321e',{roughness:.5,metalness:.2}),gl=new T.MeshStandardMaterial({color:'#9fc4d8',transparent:true,opacity:.35,roughness:.1,metalness:.3}),ad=(geo,m,x,y,z)=>{const q=new T.Mesh(geo,m);q.position.set(x,y,z);g.add(q)};
 ad(new T.CylinderGeometry(.06,.06,1.5,5),dk,0,-.75,0);ad(new T.BoxGeometry(.6,.14,.4),dk,0,0,0);ad(new T.BoxGeometry(2.1,.12,2.4),rt,0,-1.5,0);ad(new T.BoxGeometry(2.1,.5,2.4),rt,0,-3.45,0);ad(new T.BoxGeometry(2.05,1.5,2.35),gl,0,-2.45,0);for(const sx of [-1,1])for(const sz of [-1,1])ad(new T.BoxGeometry(.08,1.6,.08),dk,sx*1.02,-2.45,sz*1.17);return g}
function motoBild(){{const li=!!(S&&S.lift),go=li&&S.lift.L.len>700;if(li&&!P.sessel){P.sessel=sesselBau();P.sessel.position.set(0,3.15,.15);foxT.add(P.sessel);P.gondel=gondelBau();P.gondel.position.set(0,3.75,0);foxT.add(P.gondel)}if(P.sessel){P.sessel.visible=li&&!go;P.gondel.visible=go}
 // Liftfahrt: Kamera seitlich hinter dem Fahrer, damit das Seil nicht durchs Bild läuft
 if(li){const f=foxP.position;cam.position.set(f.x+5.5,f.y+2.4,f.z+9.5);cam.lookAt(f.x-.5,f.y+1.2,f.z-14)}
 // Sessel und Gondeln am Seil fahren mit 5 m/s bergwärts
 if(OFFEN.an&&OFFEN.W.lifte&&P.dinge){const t=performance.now()/1000;for(const m of P.dinge.values()){const q=m.userData.fahr;if(!q)continue;const u=((t*5+q.ph*11)%q.len)/q.len;q.z.position.set(0,9+q.dy*u,-q.len*u)}}}{const fl=OFFEN.an&&OFFEN.W.flieg;if(fl&&!P.schirm){P.schirm=schirmBau();foxT.add(P.schirm)}if(P.schirm)P.schirm.visible=!!fl;if(fl){const f=foxP.position;cam.position.set(f.x,f.y+5.5,f.z+15);cam.lookAt(f.x,f.y+2.6,f.z-14)}}{const fo=OFFEN.an&&OFFEN.W.foil;if(fo&&!P.foil){const g=new T.Group(),m=M('#20242a',{roughness:.5,metalness:.4}),ad=(geo,x,y,z)=>{const q=new T.Mesh(geo,m);q.position.set(x,y,z);g.add(q)};ad(new T.BoxGeometry(.03,.78,.13),0,.4,.1);ad(new T.BoxGeometry(.78,.025,.2),0,.03,-.12);ad(new T.BoxGeometry(.34,.02,.1),0,.03,.52);ad(new T.BoxGeometry(.04,.04,.74),0,.03,.2);P.foil=g;foxT.add(g)}if(P.foil)P.foil.visible=!!fo;if(P.mensch&&(fo||P.fo0)){P.mensch.g.position.y=fo?.78:0;P.fo0=fo}if(fo)return}const an=OFFEN.an&&(OFFEN.W.mx||OFFEN.W.flieg);if(P.mensch){if(an){if(P.mgr0===undefined)P.mgr0=P.mensch.g.rotation.y;P.mensch.g.rotation.y=P.mgr0+Math.PI/2*(OFFEN.W.mxR||1);P.mensch.g.position.y=0}else if(P.mgr0!==undefined){P.mensch.g.rotation.y=P.mgr0;P.mensch.g.position.y=0;P.mgr0=undefined}}toeffBild();return;const an_=0;if(an&&!P.moto){P.moto=motoBau();foxT.add(P.moto)}if(P.moto)P.moto.visible=!!an;if(P.mensch){if(an){if(P.mgr0===undefined)P.mgr0=P.mensch.g.rotation.y;P.mensch.g.rotation.y=P.mgr0+Math.PI/2*(OFFEN.W.mxR||1);P.mensch.g.position.y=.36}else if(P.mgr0!==undefined){P.mensch.g.rotation.y=P.mgr0;P.mensch.g.position.y=0;P.mgr0=undefined}}}
// Flusswellen nach Karte (28.12.): gedrehte Häuser nach echtem Grundriss, Brücke über den Kanal, Zuschauer
let _fenT=null;function fensterTex(){if(_fenT)return _fenT;const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');g.fillStyle='#ffffff';g.fillRect(0,0,64,64);g.fillStyle='#39485a';g.fillRect(18,14,28,34);g.fillStyle='#c9d3da';g.fillRect(18,30,28,2);g.fillRect(31,14,2,34);_fenT=new T.CanvasTexture(c);_fenT.wrapS=_fenT.wrapT=T.RepeatWrapping;_fenT.colorSpace=T.SRGBColorSpace;return _fenT}
function zusatzBau(o){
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
 if(o.t==='leute'){const g=new T.Group(),C=['#d8321e','#1d6fd6','#f2c230','#2f8f5b','#f2f2ee','#3a3f48','#c05a9a'];for(let i=0;i<o.n;i++){const k=(o.k||0)+i*7,c=M(C[k%7],{roughness:.9}),b=new T.Mesh(new T.CylinderGeometry(.2,.17,.95,6),c),kf=new T.Mesh(new T.SphereGeometry(.14,6,5),M(['#e8c8a8','#c99672','#8b5e3c'][k%3],{roughness:.9})),z=-(i-(o.n-1)/2)*(o.ab||.75),x=((k*13)%7-3)*.06;b.position.set(x,(o.hy||0)+.55+.5,z);kf.position.set(x,(o.hy||0)+1.2+.5,z);g.add(b,kf);const be=new T.Mesh(new T.CylinderGeometry(.15,.13,.6,5),M('#2a2f38',{roughness:.9}));be.position.set(x,(o.hy||0)+.3,z);g.add(be)}return g}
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
 // Bergstation Crap Sogn Gion nach Fotos (28.12.2026): weisse runde Trommel auf schmalerem Sockel mit dunklen Fensterbändern, daran der lange weisse Trakt mit Bandfenstern, Bahnhalle seitlich, Terrasse, Antennenmast. Ohne Schriftzüge
 if(o.t==='bergst'&&o.art==='csg'){const g=new T.Group(),ws=M('#f1f1ee',{roughness:.8}),gl=M('#1f2c36',{roughness:.15,metalness:.5}),bt=M('#9a9ea2',{roughness:.9}),dk=M('#2b3036',{roughness:.7}),hz=M('#6b4a32',{roughness:.85}),sn=M('#f6f9fc',{roughness:.95}),ad=(geo,m,x,y,z)=>{const q=new T.Mesh(geo,m);q.position.set(x,y,z);g.add(q);return q},bx=(a,b,c)=>new T.BoxGeometry(a,b,c),zy=(r1,r2,h,n)=>new T.CylinderGeometry(r1,r2,h,n||32);
  // Trommel talseitig (−z): Sockel, auskragende Trommel mit vier Geschossen, Dach
  ad(zy(8,8.6,7),bt,0,2.5,-18);ad(zy(14,13.2,12),ws,0,12,-18);for(let i=0;i<4;i++)ad(zy(14.08,14.08,1.25),gl,0,7.6+i*2.9,-18);ad(zy(14.3,14.3,.5),dk,0,18.2,-18);ad(zy(14.5,14.5,.35),sn,0,18.6,-18);ad(zy(4,4,2.2,16),ws,0,19.8,-18);
  // langer Trakt bergseits, abgestuft, mit Bandfenstern
  ad(bx(17,13,44),ws,0,5,16);for(let i=0;i<4;i++)for(const sx of [-1,1])ad(bx(.25,1.2,40),gl,sx*8.55,1.6+i*2.9,16);ad(bx(17.6,.5,44.6),sn,0,11.7,16);ad(bx(12,4,20),ws,0,13.6,10);ad(bx(12.5,.4,20.5),sn,0,15.8,10);
  // Bahnhalle seitlich mit offener Einfahrt talwärts, Terrasse davor
  ad(bx(14,9,20),bt,15,3,8);ad(bx(14.6,.5,20.6),dk,15,7.7,8);ad(bx(15,.4,21),sn,15,8.1,8);ad(bx(10,5.5,.4),dk,15,2.6,-2.1);
  ad(bx(22,.5,10),hz,-17,1.2,-6);for(let i=0;i<5;i++)ad(bx(.15,1.1,.15),dk,-27.5,2,-10.5+i*2.2);ad(bx(.12,.12,9.2),dk,-27.5,2.5,-6);
  // Antennenmast
  ad(zy(.25,.35,16,8),dk,5,27,-14);for(let i=0;i<3;i++)ad(zy(1.1,1.1,.3,10),ws,5,24+i*3.4,-14);return g}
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

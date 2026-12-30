// ===== Variante 11, Runde 2: Winden, Bediener, Leute am Ufer, Stirnlampe und Scheinwerfer an der Aare =====
const HOM={w:[],p:[],s:[]};
// Scheinwerfer am Ufer vom Homespot: vereinzelt, abwechselnd links und rechts
const HOMLI=[[2872,-1],[2790,1],[2640,-1],[2470,1],[2300,-1],[2120,1],[1940,-1]];
function homUfer(d,sd,a){return sd*(aareUfer(d,sd)+(a||2.4))}
function homeBau(){HOM.w=[];HOM.p=[];HOM.s=[];const rohr=(B,a,b,r,m)=>{const A=new T.Vector3(...a),C=new T.Vector3(...b),l=A.distanceTo(C),g=new T.CylinderGeometry(r,r,l,8);g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),C.clone().sub(A).normalize()));B.add(g,m,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2)};
 const rot=M('#b3261e',{roughness:.45,metalness:.2}),sw=M('#1d2126',{roughness:.6}),alu=M('#aeb6bd',{roughness:.35,metalness:.75}),seil=M('#f4efe2',{roughness:.8}),gelb=M('#e6b422',{roughness:.5}),blau=M('#2b5f8f',{roughness:.5});
 for(const [x,d] of WINDEN){const y=x?bergY(x,d)+.05:grundY(d)+STEGH+.02,G=new T.Group();G.position.set(x,y,-d);
  const trommel=(B,z,h,m)=>{for(const s of [-1,1])B.add(zyl(.34,.34,.035,28),m,s*.2,h,z,0,0,Math.PI/2);B.add(zyl(.25,.25,.38,24),seil,0,h,z,0,0,Math.PI/2);B.add(zyl(.045,.045,.72,10),alu,0,h,z,0,0,Math.PI/2)};
  // Benzin: Rohrrahmen, Motorblock mit Kühlrippen, Tank, Auspuff, Kette, Rollen vorn. Vorn ist flussabwärts, zum Fahrer
  {const B=new Bau();for(const s of [-1,1]){rohr(B,[s*.38,.06,-.75],[s*.38,.06,.8],.028,sw);rohr(B,[s*.38,.06,.8],[s*.3,.95,.55],.026,sw);rohr(B,[s*.3,.95,.55],[s*.38,.95,-.72],.026,sw);rohr(B,[s*.38,.95,-.72],[s*.38,.06,-.75],.026,sw)}for(const z of [-.75,.8])rohr(B,[-.38,.06,z],[.38,.06,z],.026,sw);rohr(B,[-.38,.95,-.72],[.38,.95,-.72],.03,sw);trommel(B,.32,.5,alu);
   B.add(box(.42,.3,.4),alu,0,.3,-.38);for(let i=0;i<7;i++)B.add(box(.3,.018,.34),alu,.02,.48+i*.032,-.36);B.add(box(.44,.16,.34),rot,0,.79,-.38);B.add(zyl(.05,.05,.04,12),sw,.1,.89,-.38);B.add(zyl(.075,.075,.3,14),sw,.33,.62,-.4,Math.PI/2);B.add(zyl(.15,.15,.1,18),sw,-.3,.42,-.38,0,0,Math.PI/2);B.add(box(.04,.34,.62),sw,.29,.42,-.02);
   for(const s of [-1,1])B.add(zyl(.03,.03,.3,10),alu,s*.09,.62,.72);B.add(zyl(.03,.03,.24,10),alu,0,.5,.74,0,0,Math.PI/2);B.add(box(.36,.42,.2),rot,.85,.21,-.5);const g=B.fertig();g.userData.w=0;G.add(g);HOM.w.push(g)}
  // Elektro: geschlossener Kasten, Akkukoffer, Antenne für die Fernbedienung, kleine Leuchte
  {const B=new Bau();B.add(box(.72,.05,1.15),sw,0,.05,0);trommel(B,.28,.42,alu);for(const s of [-1,1])B.add(box(.05,.6,.72),blau,s*.31,.36,.22);B.add(box(.62,.36,.42),blau,0,.26,-.34);B.add(box(.5,.05,.3),sw,0,.46,-.34);B.add(zyl(.008,.008,.55,6),sw,.24,.72,-.45);B.add(zyl(.028,.028,.02,10),LS,-.18,.49,-.3);for(const s of [-1,1])B.add(zyl(.026,.026,.3,10),alu,s*.08,.5,.62);
   B.add(box(.5,.26,.34),gelb,.85,.13,-.1);B.add(box(.2,.05,.06),sw,.85,.29,-.1);rohr(B,[.6,.1,-.1],[.3,.2,-.3],.014,sw);const g=B.fertig();g.userData.w=1;G.add(g);HOM.w.push(g)}
  // Bediener: steht hinter der Benzinwinde und schaut dem Fahrer nach
  homMann(x+.12,y,-d-1.25,3,0,d);P.fest.add(G)}
 // vereinzelt jemand am Ufer
 for(const [d,sd,v] of [[HSTEG-46,1,5],[HSTEG-150,-1,1],[2392,1,6],[1905,-1,2]]){const x=homUfer(d,sd,3.4);homMann(x,Math.max(bergY(x,d),wasserY(0,d))+.02,-d,v,1,d)}
 const L=[],B=new Bau();for(const [d,sd] of HOMLI){const x=homUfer(d,sd,2.2),y=Math.max(bergY(x,d),wasserY(0,d)),k=[x,y+2.75,-d];for(let i=0;i<3;i++){const a=i*2.094+.4;rohr(B,[x+Math.cos(a)*.62,y,-d+Math.sin(a)*.62],[x,y+1.5,-d],.02,sw)}rohr(B,[x,y+1.4,-d],[x,y+2.7,-d],.024,alu);B.add(box(.16,.34,.46),gelb,x+sd*.05,y+2.75,-d);B.add(box(.03,.27,.38),LS,x-sd*.045,y+2.75,-d);L.push(k);HOM.s.push({d,x,y:y+2.75,sd})}
 P.fest.add(B.fertig());const pg=new T.BufferGeometry();pg.setAttribute('position',new T.Float32BufferAttribute(L.map((k,i)=>[k[0]-HOMLI[i][1]*.12,k[1],k[2]]).flat(),3));const p=HOM.gl=new T.Points(pg,homGlanz(3.2));p.visible=false;P.fest.add(p)}
function homGlanz(gr){const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),r=x.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba(255,255,250,1)');r.addColorStop(.1,'rgba(235,240,255,.8)');r.addColorStop(.35,'rgba(200,215,255,.16)');r.addColorStop(1,'rgba(180,200,255,0)');x.fillStyle=r;x.fillRect(0,0,64,64);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return new T.PointsMaterial({map:t,size:gr,transparent:true,depthWrite:false,blending:T.AdditiveBlending,color:new T.Color(2.6,2.7,3),fog:false})}
function homMann(x,y,z,v,ufer,d){const m=new T.Mesh(eigenG('person',v),SMAT.matt);m.castShadow=m.receiveShadow=true;m.position.set(x,y,z);m.scale.setScalar(.98);P.fest.add(m);HOM.p.push({m,ufer,d,a:0,y})}
// Lichter: eine Stirnlampe und zwei Scheinwerfer, die immer an den nächsten Standorten leuchten. Sie kommen erst in die Szene, wenn es dort dunkel ist
let HOL=null;function homeBild(R,dt){const da=WE==='aare';if(!da){if(HOL&&HOL.an){HOL.an=0;scene.remove(HOL.g)}return}
 for(const g of HOM.w)g.visible=g.userData.w===(CFG.wart||0);const t=S.t||0;for(const q of HOM.p){q.m.visible=(q.ufer||!CFG.wart)&&Math.abs(q.d-R.d)<900;if(!q.m.visible)continue;const zi=Math.atan2(R.x-q.m.position.x,-R.d-q.m.position.z);let e=zi-q.a;e=Math.atan2(Math.sin(e),Math.cos(e));q.a+=e*Math.min(1,dt*2.5);q.m.rotation.set(.018*Math.sin(t*1.3+q.d),q.a,.02*Math.sin(t*.9+q.d));q.m.position.y=q.y+(q.ufer?.01:.006*Math.sin(t*(20+20*WG.z))*WG.z)}
 const nt=P.nacht||0,an=nt>.35&&CFG.nlicht!==1;if(HOM.gl)HOM.gl.visible=an&&R.d>1700;
 if(!an){if(HOL&&HOL.an){HOL.an=0;scene.remove(HOL.g)}return}
 if(!HOL){const g=new T.Group(),k=new T.SpotLight('#f3f6ff',0,60,.42,.75,1.35),u=[0,1].map(()=>new T.SpotLight('#fff2d8',0,75,.72,.85,1.3));g.add(k,k.target);for(const l of u)g.add(l,l.target);const p=new T.BufferGeometry();p.setAttribute('position',new T.Float32BufferAttribute([0,0,0],3));const s=new T.Points(p,homGlanz(.55));g.add(s);HOL={g,k,u,s,an:0}}
 if(!HOL.an){HOL.an=1;scene.add(HOL.g)}
 const h=1.62*(foxG.scale.y||1);HOL.k.intensity=150*nt;HOL.k.position.set(R.x,R.y+h,-R.d-.12);HOL.k.target.position.set(R.x+klem((R.vx||0)*.9,-7,7),R.y-.6,-R.d-15);HOL.s.position.set(R.x,R.y+h,-R.d-.1);HOL.s.visible=foxG.visible;
 const N=HOM.s.slice().sort((a,b)=>Math.abs(a.d-R.d-14)-Math.abs(b.d-R.d-14)).slice(0,2);HOL.u.forEach((l,i)=>{const q=N[i];if(!q||Math.abs(q.d-R.d)>260){l.intensity=0;return}l.intensity=330*nt;l.position.set(q.x-q.sd*.2,q.y,-q.d);l.target.position.set(q.sd*2,wasserY(0,q.d),-q.d+10)})}

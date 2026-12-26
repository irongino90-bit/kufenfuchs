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
function motoBild(){const an=OFFEN.an&&OFFEN.W.mx;if(an&&!P.moto){P.moto=motoBau();foxT.add(P.moto)}if(P.moto)P.moto.visible=!!an;if(P.mensch){if(an){if(P.mgr0===undefined)P.mgr0=P.mensch.g.rotation.y;P.mensch.g.rotation.y=P.mgr0+Math.PI/2*(OFFEN.W.mxR||1);P.mensch.g.position.y=.36}else if(P.mgr0!==undefined){P.mensch.g.rotation.y=P.mgr0;P.mensch.g.position.y=0;P.mgr0=undefined}}}

// Variante 10: Gelände als Kacheln rund um den Fahrer (statt Streifen talwärts), die Welt liegt als Gruppe gedreht im Bild
let TKX=null;
function weltO(d,x,t){const W=OFFEN.W,N=Math.max(1,(W.kacheln||2)-(QL.lv>=3?1:0)),kd=Math.floor(d/CL),kx=Math.floor(x/CL),G=W.grenze,sm=W.saum||60,sv=COLX;let neu=0;const max=ST.size<4?99:2;
 for(let r=0;r<=N&&neu<max;r++)for(let a=-r;a<=r&&neu<max;a++)for(let b=-r;b<=r&&neu<max;b++){if(Math.max(Math.abs(a),Math.abs(b))!==r)continue;const i=kd+a,j=kx+b,key=i+','+j;if(ST.has(key))continue;
   if((i+1)*CL<G[2]-sm||i*CL>G[3]+sm||(j+1)*CL<G[0]-sm||j*CL>G[1]+sm)continue;
   COLX=[];for(let q=0;q<=CR;q++)COLX.push(j*CL+q*CL/CR);TKX=j;let g;try{g=stueck(i)}finally{TKX=null;COLX=sv}g.userData.ki=i;g.userData.kj=j;ST.set(key,g);neu++}
 for(const [k,g] of ST){const a=Math.abs(g.userData.ki-kd),b=Math.abs(g.userData.kj-kx);if(a>N||b>N){world.remove(g);g.traverse(o=>{if(o.isInstancedMesh)o.dispose();else if(o.isMesh)o.geometry.dispose()});ST.delete(k)}else{g.visible=true;const n=a<=1&&b<=1&&QL.lv<4;g.userData.nah.visible=n;g.userData.fern.visible=!n}}
 WU.t.value=t;P.himmel.position.set(x,cam.position.y,-d);P.himmel.material.uniforms.t.value=t;P.rg.position.set(x*.9,cam.position.y-150,-d);P.rgS.position.set(x*.9,cam.position.y-60,-d);licht(W.lichtD===undefined?d:W.lichtD)}
function weltLage(){if(OFFEN.an){world.rotation.y=OFFEN.th;world.position.set(-(OFFEN.ax*OFFEN.c-OFFEN.ad*OFFEN.s),0,OFFEN.ax*OFFEN.s+OFFEN.ad*OFFEN.c)}else if(world.rotation.y||world.position.x||world.position.z){world.rotation.y=0;world.position.set(0,0,0)}}

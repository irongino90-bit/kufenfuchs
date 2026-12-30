// ===== Variante 11, Runde 16: «flüssig geht vor schön». Ein Haus bestand aus 12 bis 18 Netzen, jedes ein eigener Zeichenaufruf. Einfarbige Teile kommen in ein Netz mit Farbe am Punkt, Wände mit gleichem Material in je eines. Das Bild bleibt gleich =====
const BUND=new Map(),_bf=new T.Color();
const BUNDT=new Set(['kick','lippe','rail','bergst','holzrampe']);// feste Dinge, die sich nie bewegen
function bundMat(r,me){const k=r+'|'+me;if(!BUND.has(k))BUND.set(k,new T.MeshStandardMaterial({vertexColors:true,roughness:r,metalness:me}));return BUND.get(k)}
function buendeln(g){if(g.userData&&Object.keys(g.userData).length)return g;const E=new Map(),W=new Map(),weg=[];
 for(const m of g.children){if(!m.isMesh||m.isInstancedMesh||m.children.length||Array.isArray(m.material))continue;const a=m.material;m.updateMatrix();
  if(a.type==='MeshStandardMaterial'&&!a.map&&!a.transparent&&!a.vertexColors&&!a.emissiveMap&&!a.normalMap&&a.side===T.FrontSide&&a.emissive.getHex()===0&&!m.geometry.attributes.aT&&a.onBeforeCompile===T.Material.prototype.onBeforeCompile){const k=(m.castShadow?1:0)+'';if(!E.has(k))E.set(k,[]);E.get(k).push(m)}
  else{const k=a.uuid+(m.castShadow?1:0);if(!W.has(k))W.set(k,[]);W.get(k).push(m)}}
 const zu=(L,G,mat)=>{const q=mergeGeometries(G);if(!q)return;const n=new T.Mesh(q,mat);n.castShadow=L[0].castShadow;n.receiveShadow=true;g.add(n);weg.push(...L)};
 for(const L of E.values()){if(L.length<2)continue;zu(L,L.map(m=>{let q=m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone();for(const k of Object.keys(q.attributes))if(k!=='position'&&k!=='normal')q.deleteAttribute(k);q.applyMatrix4(m.matrix);_bf.copy(m.material.color);const n=q.attributes.position.count,c=new Float32Array(n*3);for(let i=0;i<n;i++){c[i*3]=_bf.r;c[i*3+1]=_bf.g;c[i*3+2]=_bf.b}q.setAttribute('color',new T.BufferAttribute(c,3));return q}),bundMat(.88,0))}
 for(const L of W.values()){if(L.length<2)continue;const A=Object.keys(L[0].geometry.attributes).sort().join();if(L.some(m=>Object.keys(m.geometry.attributes).sort().join()!==A||!m.geometry.index!==!L[0].geometry.index))continue;zu(L,L.map(m=>{const q=m.geometry.clone();q.applyMatrix4(m.matrix);const t=q.attributes.aT;if(t){const v=new T.Vector3();for(let i=0;i<t.count;i++){v.fromBufferAttribute(t,i).transformDirection(m.matrix);t.setXYZ(i,v.x,v.y,v.z)}}return q}),L[0].material)}
 for(const m of weg){g.remove(m);m.geometry.dispose()}return g}
// Alle Münzen in einem Aufruf: die einzelnen Netze bleiben als Halter da, gezeichnet wird eine Serie
const MZS={m:null,o:new T.Object3D()};function muenzSerie(){let L=0,s=MZS.m;for(const m of P.dinge.values())if(m.geometry===MZM[1]){m.visible=false;L++}
 if(!s||s.instanceMatrix.count<L){if(s){world.remove(s);s.dispose()}s=MZS.m=new T.InstancedMesh(MZM[1],MZM[0],Math.max(64,L+40));s.frustumCulled=false}if(s.parent!==world)world.add(s);
 let i=0;for(const m of P.dinge.values())if(m.geometry===MZM[1]&&m.parent){m.updateMatrix();s.setMatrixAt(i++,m.matrix)}s.count=i;s.visible=i>0;s.instanceMatrix.needsUpdate=true}

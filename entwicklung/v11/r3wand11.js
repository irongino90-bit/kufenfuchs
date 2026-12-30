// ===== Variante 11, Runde 15: eigene Bilder auf den Wänden. Jede Wandfläche aus Runde 94 hat einen festen Schlüssel aus Welt und Ort =====
const WAND={L:[],M:new Map()};
function wandNeu(){WAND.L=[];for(const m of WAND.M.values()){m.material.map.dispose();m.material.dispose();m.geometry.dispose()}WAND.M.clear()}
function wandMerk(x,d,y,w,h,nx,nd){WAND.L.push({k:WE+'|'+Math.round(x*2)+'|'+Math.round(d*2)+'|'+Math.round(nx*9)+'|'+Math.round(nd*9),x,d,y,w,h,nx,nd})}
// nächste Fläche, deren Vorderseite man sieht
function wandNah(x,d,r){let b=null,m=r;for(const q of WAND.L){const a=x-q.x,c=d-q.d,v=a*q.nx+c*q.nd;if(v<.1)continue;const l=Math.max(0,Math.abs(a*-q.nd+c*q.nx)-q.w/2),e=Math.hypot(l,v);if(e<m){m=e;b=q}}return b}
function wandBild(k,c){const q=WAND.L.find(q=>q.k===k),a=WAND.M.get(k);if(a){a.parent&&a.parent.remove(a);a.material.map.dispose();a.material.dispose();a.geometry.dispose();WAND.M.delete(k)}if(!q||!c||!P.spG)return;const e=document.createElement('canvas');e.width=c.width;e.height=c.height;e.getContext('2d').drawImage(c,0,0);const t=new T.CanvasTexture(e);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;
 const m=new T.Mesh(new T.PlaneGeometry(q.w,q.h),new T.MeshStandardMaterial({map:t,roughness:.85,polygonOffset:true,polygonOffsetFactor:-5,polygonOffsetUnits:-5}));m.position.set(q.x+q.nx*.05,q.y+q.h/2,-(q.d+q.nd*.05));m.rotation.y=Math.atan2(q.nx,-q.nd);m.receiveShadow=true;P.spG.add(m);WAND.M.set(k,m)}

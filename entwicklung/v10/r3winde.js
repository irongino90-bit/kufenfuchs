// ===== Runde 93: Figur an der Winde. Gleiche Knochenrechnung wie beim Gehen (beinBild), eigene Haltungen =====
function swStell(S,lauf){const q=S.sw,ph=S.gehPh||0,p=q.p;
 if(p==='lauf'||p==='bereit'||p==='anlauf'){const o=lauf();o.br=[.4,.98,.02,.05,0,1.45];o.hh=[.44,.82,-.02];const z=p==='anlauf'?Math.min(1,q.t/.35):p==='bereit'?.55:0;o.hv=b3(p==='lauf'?[-.3,.95,.34]:o.hv,[-.12,1.12,-.55],z||(p==='lauf'?0:.3));o.n+=.12*z;return o}
 if(p==='wasser'){const u=q.zieh?Math.min(1,(q.z||0)/1.25):0,k=u*u*(3-2*u),w=Math.sin((S.t||0)*2.1)*.02*(1-u);
  return{v:[bm(-.32,-.05,k),bm(.02,.12,k)+w,bm(-.52,-.34,k)],m:[bm(.32,.05,k),bm(.02,.12,k)+w,bm(-.52,.34,k)],h:[0,bm(-.12,.72,k)+w,bm(.1,.02,k)],hv:[-.09,bm(.36,1.05,k),bm(-.62,-.55,k)],hh:[.09,bm(.36,1.05,k),bm(-.62,-.55,k)],phi:bm(0,70,k),n:bm(-.12,.12,k),fv:bm(10,80,k),fm:bm(-10,95,k),br:[0,bm(-.06,0,k)+w,bm(-.58,0,k),bm(.9,0,k),bm(Math.PI/2,0,k),0]}}
 // Paddeln: flach auf dem Brett, die Arme ziehen abwechselnd
 const a=ph,b=ph+Math.PI,h=x=>[0,.16+.2*Math.max(0,Math.sin(x)),-.42-.46*Math.cos(x)],A=h(a),B=h(b),w=Math.sin((S.t||0)*2.4)*.02;
 return{v:[-.1,.2+w,1.02],m:[.1,.2+w,1.02],h:[0,.24+w,.3],hv:[-.36,A[1]+w,A[2]],hh:[.36,B[1]+w,B[2]],phi:0,n:1.32,fv:0,fm:0,br:[0,.06+w,.1,0,0,0]}}
// Handle und Schwimmer auf dem Wasser
const HGR={};function handleBild(an){const q=S&&S.sw,z=!!(an&&q&&(q.p==='paddel'||q.p==='schwimm'));if(!HGR.g){if(!z)return;const g=new T.Group(),m=(c,o)=>new T.MeshStandardMaterial(Object.assign({color:c,roughness:.6},o||{})),a=new T.Mesh(new T.CylinderGeometry(.022,.022,.36,10).rotateZ(Math.PI/2),m('#1c1f24')),r=new T.CylinderGeometry(.007,.007,.42,5);for(const s of [-1,1]){const l=new T.Mesh(r,m('#f4efe2'));l.position.set(s*.085,.01,-.19);l.rotation.set(Math.PI/2,0,s*.42);g.add(l)}const f=new T.Mesh(new T.SphereGeometry(.085,14,10),m('#ff6a1f',{roughness:.45}));f.position.z=-.4;f.castShadow=true;g.add(a,f);HGR.g=g;scene.add(g)}
 HGR.g.visible=z;if(z){const t=S.t;HGR.g.position.set(q.hx,wasserY(q.hx,q.hd)+.05+.03*Math.sin(t*2.7),-q.hd);HGR.g.rotation.set(.05*Math.sin(t*2.1),.2*Math.sin(t*.7),.07*Math.sin(t*1.7))}}
// Wo das Seil beginnt: am Handle im Wasser oder in seinen Händen
function swHand(R,a){const q=R.sw;if(!q)return;if(q.p==='paddel'||q.p==='schwimm'){a.set(q.hx,wasserY(q.hx,q.hd)+.06,-q.hd-.45);return}if(BB.z&&P.mensch&&P.mensch.g.visible){const h=BB.z.hv,g=foxG.scale.x;a.set(h[0]*(CFG.foot===1?g:-g),h[1]*g,h[2]*g).applyAxisAngle(new T.Vector3(0,1,0),foxP.rotation.y).add(foxP.position)}}

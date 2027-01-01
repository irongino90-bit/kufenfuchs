 // Runde 76: Laubbäume mit Ästen, einzelnen Laubballen und Blattwerk, das gegen die Sonne leuchtet. Drei Formen: breit, eiförmig, schlank
 const BF=[{n:11,y0:2.5,h:3.5,b:1.95,k:1.05,st:[.24,.15]},{n:10,y0:2.2,h:4.3,b:1.45,k:.98,st:[.21,.13]},{n:10,y0:1.7,h:5.3,b:.78,k:.82,st:[.17,.11]}],BL=[];let BLM=null;
 const ballen=q=>{const F=BF[q],r=zz(313+q*97),L=[];for(let i=0;i<F.n;i++){const h=(i+.35+.3*r())/F.n,a=i*2.4+r()*.7,R=F.b*Math.pow(Math.sin(Math.PI*Math.min(.97,.16+.8*h)),.8)*(.72+.42*r());L.push([Math.cos(a)*R,F.y0+.55+h*(F.h-.6),Math.sin(a)*R,F.k*(.78+.42*r())*(1.08-.3*h)])}L.push([.1,F.y0+F.h*.5,0,F.k*1.15]);return L};
 const lichtKr=(q,x,y,z)=>{const F=BF[q],h=Math.max(0,Math.min(1,(y-F.y0+.5)/(F.h+1)));return h*.45+.55*Math.min(1,Math.hypot(x,z)/(F.b+.8))};
 function laubMat(){if(BLM)return BLM;const m=BLM=new T.MeshStandardMaterial({map:zweigTex(),alphaTest:.4,alphaToCoverage:true,side:T.DoubleSide,roughness:.78,vertexColors:true});m.userData.bK={value:0};m.onBeforeCompile=q=>{q.uniforms.bT=WU.t;q.uniforms.bK=m.userData.bK;
  q.vertexShader=q.vertexShader.replace('#include <common>','#include <common>\nuniform float bT,bK;').replace('#include <begin_vertex>',`#include <begin_vertex>
if(bK>.5&&(gl_VertexID/6)%5>1)transformed=vec3(0.,2.,0.);
#ifdef USE_INSTANCING
{vec2 o=instanceMatrix[3].xz;float h=max(0.,position.y-2.),w=sin(bT*.9+o.x*.11+o.y*.07)*.6+sin(bT*2.1+o.x*.4+position.x)*.3;transformed.x+=h*h*.0035*w+.02*sin(bT*3.7+position.x*5.+position.z*7.+o.x);transformed.z+=h*h*.0025*w+.015*cos(bT*4.3+position.y*6.+o.y);}
#endif`);
  q.fragmentShader=q.fragmentShader.replace('#include <normal_fragment_begin>','#include <normal_fragment_begin>\nnormal=normalize(vNormal);')
   .replace('#include <alphatest_fragment>','{vec2 u=vMapUv*512.;float l=.5*log2(max(max(dot(dFdx(u),dFdx(u)),dot(dFdy(u),dFdy(u))),1.));diffuseColor.a*=1.+l*.3;}\n#include <alphatest_fragment>')
   .replace('#include <lights_fragment_end>',`#include <lights_fragment_end>
#if NUM_DIR_LIGHTS>0
{float k=max(0.,dot(normalize(vViewPosition),-directionalLights[0].direction));reflectedLight.directDiffuse+=directionalLights[0].color*diffuseColor.rgb*vec3(1.15,1.3,.45)*(.035+.2*k*k*k)*smoothstep(.3,1.,vColor.g);}
#endif`)};m.customProgramCacheKey=()=>'baum76';return m}
 function laub(q=0){q%=3;if(BL[q])return BL[q];const F=BF[q],p=[],n=[],uv=[],c=[],r=zz(77+q*13),v=new T.Vector3(),m=new T.Matrix4(),e=new T.Quaternion(),e2=new T.Quaternion(),o=new T.Vector3(),Z=new T.Vector3(0,0,1),L=ballen(q);
  for(const k of L){const N=Math.round(13+k[3]*9);for(let j=0;j<N;j++){const y=1-2*(j+.5)/N,a=j*2.39996+k[0]*5,w=Math.sqrt(1-y*y);o.set(Math.cos(a)*w,y*.82+.06,Math.sin(a)*w).normalize();
    // Blattflächen liegen schräg zur Hülle, damit der Rand ausfranst statt rund zu sein
    v.set(o.x+(r()-.5)*1.5,o.y+(r()-.5)*1.3+.25,o.z+(r()-.5)*1.5).normalize();e.setFromUnitVectors(Z,v);e2.setFromAxisAngle(Z,r()*6.283);e.multiply(e2);const s=k[3]*(.6+.28*r()),d=k[3]*(.62+.28*r());m.compose(new T.Vector3(k[0]+o.x*d,k[1]+o.y*d*.85,k[2]+o.z*d),e,new T.Vector3(1,1,1));
    for(const g of [[-s,-s,0,0],[s,-s,1,0],[s,s,1,1],[-s,-s,0,0],[s,s,1,1],[-s,s,0,1]]){v.set(g[0],g[1],0).applyMatrix4(m);p.push(v.x,v.y,v.z);const nx=(v.x-k[0])/k[3]*.7+v.x/(F.b+1)*.5,ny=(v.y-k[1])/k[3]*.75+(v.y-F.y0-F.h*.45)/F.h*.5+.12,nz=(v.z-k[2])/k[3]*.7+v.z/(F.b+1)*.5,l=Math.hypot(nx,ny,nz)||1;n.push(nx/l,ny/l,nz/l);uv.push(g[2],g[3]);
     const ao=(.52+.48*lichtKr(q,v.x,v.y,v.z))*(.74+.26*Math.max(0,Math.min(1,(v.y-k[1])/k[3]*.6+.5)));c.push(ao*.98,ao,ao*.94)}}}
  const g=new T.BufferGeometry();for(const [a,b,i] of [['position',p,3],['normal',n,3],['uv',uv,2],['color',c,3]])g.setAttribute(a,new T.Float32BufferAttribute(b,i));
  const S=[],add=(A,B,a,b)=>{const x=new T.Vector3(...A),y=new T.Vector3(...B),d=y.clone().sub(x),l=d.length(),z=new T.CylinderGeometry(b,a,l,a>.12?9:5,1,true).toNonIndexed();z.deleteAttribute('uv');z.applyMatrix4(m.compose(x.add(y).multiplyScalar(.5),e.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize()),new T.Vector3(1,1,1)));S.push(z)};
  const t=F.st,M1=[.04,.45,.02],M2=[.07,F.y0*.75,-.03],M3=[.02,F.y0+F.h*.42,.04];add([0,-.35,0],M1,t[0]*1.55,t[0]);add(M1,M2,t[0],t[1]);add(M2,M3,t[1],t[1]*.45);
  L.slice(0,-1).forEach((k,i)=>{const h=.1+.8*Math.max(0,Math.min(1,(k[1]-F.y0)/F.h-.15)),a=[M2[0]+(M3[0]-M2[0])*h,M2[1]+(M3[1]-M2[1])*h,M2[2]+(M3[2]-M2[2])*h],mi=[(a[0]+k[0])*.5,(a[1]+k[1])*.5-.12,(a[2]+k[2])*.5];add(a,mi,t[1]*.5,t[1]*.33);add(mi,[k[0],k[1],k[2]],t[1]*.33,t[1]*.12)});
  LG=BL[q]={g,s:mergeGeometries(S),lm:laubMat(),sm:BL.sm||(BL.sm=oberfl(M('#6a5440'),'rinde'))};return LG}
 const FGA=[];function laubFern(q=0,w=0){q=q%3+(w?3:0);if(FGA[q])return FGA[q];const Q=q;q%=3;const G=[],F=BF[q],n0=[];ballen(q).sort((a,b)=>b[3]-a[3]).slice(0,8).forEach((k,ki)=>{const s=new T.IcosahedronGeometry(k[3]*(ki<3?w?1.17:1.05:1.2),ki<3&&!w?1:0),po=s.attributes.position;for(let i=0;i<po.count;i++){const a=po.getX(i),b=po.getY(i),c=po.getZ(i),f=1+.3*Math.sin(a*7.3+k[0]*9)*Math.cos(b*6.1+k[2]*5)*Math.sin(c*8.7+k[1]);po.setXYZ(i,a*f*1.06,b*f*.9,c*f*1.06)}
   const N=new Float32Array(po.count*3);for(let i=0;i<po.count;i++){const a=po.getX(i),b=po.getY(i),c=po.getZ(i),l=Math.hypot(a,b,c)||1;N.set([a/l,b/l,c/l],i*3)}s.setAttribute('normal',new T.BufferAttribute(N,3));s.translate(k[0],k[1],k[2]);s.deleteAttribute('uv');G.push(s)});
  const nL=G.reduce((a,g)=>a+g.attributes.position.count,0),z=new T.CylinderGeometry(F.st[1],F.st[0],F.y0+1,5).toNonIndexed();z.translate(0,(F.y0+1)/2-.3,0);z.deleteAttribute('uv');G.push(z);const g=FGA[Q]=mergeGeometries(G),P=g.attributes.position,N=g.attributes.normal,a=new Float32Array(P.count*3),f=new T.Color();
  for(let i=0;i<P.count;i++){f.set(i<nL?'#617a35':'#5a4632').multiplyScalar(i<nL?(.5+.5*lichtKr(q,P.getX(i),P.getY(i),P.getZ(i)))*(.6+.4*Math.max(0,N.getY(i)*.5+.5)):1);a.set([f.r,f.g,f.b],i*3)}g.setAttribute('color',new T.BufferAttribute(a,3));return g}

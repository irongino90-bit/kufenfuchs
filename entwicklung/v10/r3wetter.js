// ===== Runde 90: Wetter und laufender Tag (Nero 30.12.) =====
// Was gerade ist, rechnet WETTER in offen.js. Hier steht nur das Bild: Himmel, Dunst, Flocken, Regen, nasser Boden
const TAGL=(()=>{const N=ZEITLICHT[3][0],T1=ZEITLICHT[1][0],A=ZEITLICHT[2][0],q=(z,L,a)=>Object.assign({},L,a||{},{z:z});return lichtListe([
 q(0,N),q(6.6,N,{p:[-.3,.3,-.9],si:2.2}),
 q(7.5,A,{o:'#26356f',m:'#6f6fae',h:'#f0a08c',f:'#a99bb6',hs:'#a4aede',hg:'#bcc0d4',hi:1.05,s:'#ff9c78',si:1.5,p:[-.66,.05,-.75],n:.4}),
 q(8.5,A,{o:'#3a5fae',m:'#a3b0d8',h:'#ffd0a4',f:'#dccac6',s:'#ffc48e',si:3.9,p:[-.62,.2,-.76],n:.04}),
 q(10.5,T1,{p:[-.5,.46,-.73],si:4.7}),q(13,T1,{p:[.08,.68,-.73]}),q(15,T1,{p:[.5,.5,-.71],s:'#ffecd0'}),
 q(16.6,A,{o:'#3c66b4',m:'#a9b6da',h:'#ffdcae',f:'#e2d2c6',s:'#ffcf94',si:4.6,p:[.6,.26,-.76],n:.02}),
 q(17.6,A,{p:[.62,.11,-.78],si:3.6}),q(18.5,A,{o:'#1a2560',m:'#5a5a9c',h:'#e08a7c',f:'#8a86ac',hs:'#8c96d2',hg:'#a4a8c6',hi:1.1,s:'#ff8c6c',si:.9,p:[.6,.03,-.8],n:.5}),
 q(19.4,N,{p:[.4,.24,-.88],si:2}),q(24,N)])})();
const TAGX={};for(const k of ['o','m','h','f','hs','hg','s'])TAGX[k]=new T.Color();TAGX.p=new T.Vector3();
const TAGP=[TAGX,Object.assign({},TAGX)];TAGP[0].d=0;TAGP[1].d=9500;
function tagLicht(){const u=WETTER.uhr();let i=0;while(i<TAGL.length-2&&u>TAGL[i+1].z)i++;const A=TAGL[i],B=TAGL[i+1],t=klem((u-A.z)/(B.z-A.z),0,1);for(const k of ['o','m','h','f','hs','hg','s'])TAGX[k].lerpColors(A[k],B[k],t);TAGX.p.lerpVectors(A.p,B.p,t).normalize();for(const L of TAGP)for(const k of ['hi','si','n'])L[k]=A[k]+(B[k]-A[k])*t;return TAGP}
const WTG=new T.Color(),WTH=new T.Color(),WTT=new T.Color();
function wetterBild(nt){sprayZeig();const q=WETTER.w,g=Math.max(q.f*.95,q.n*.8,q.w*.6),u=P.himmel.material.uniforms,ho=P.rg.children;
 BU.uW.value=WETTER.nass||0;for(const G of [P.rg,P.rgS])for(const m of G.children)if(m.material&&m.material.transparent)m.material.opacity=klem(1-g*1.7,0,1);
 if(g<.01)return;WTG.setRGB(.68,.735,.8).multiplyScalar((1-.86*nt)*(1-.36*Math.max(q.n,q.w)));WTH.setRGB(.5,.55,.63).multiplyScalar(1-.86*nt);
 WTT.copy(u.s.value).lerp(WTG,.72).multiplyScalar(1-.5*nt);WTG.lerp(WTT,.16); // der Rest Sonnenfarbe bleibt im Dunst
 u.fg.value.lerp(WTG,g);scene.fog.color.copy(u.fg.value);u.h.value.lerp(WTG,g);u.m.value.lerp(WTG,g*.93);u.o.value.lerp(WTH,g*.85);u.s.value.multiplyScalar(1-g*.94);
 sun.intensity*=1-.8*g;sun.color.lerp(WTG,g*.4);P.hemi.intensity*=1+.5*g*(1-nt);P.hemi.color.lerp(WTG,g*.7);
 const w=(a,b)=>a+(b-a)*g,far=Math.min(q.n>.01?w(1500,380):1500,q.f>.01?1500*Math.pow(78/1500,q.f):1500,q.w>.01&&q.n>.01?1500*Math.pow(150/1500,q.w*q.n):1500);scene.fog.far=far;scene.fog.near=Math.min(scene.fog.near,far*.05)}
// Flocken und Tropfen: ein Kasten rund um die Kamera, gerechnet auf der Grafikkarte. Am Computer im Spiel ändert sich je Bild nur ein Versatz
const FLO={g:null};
function flockenBau(){const B=[20,12,20],mk=(N,li)=>{const p=new Float32Array(N*(li?6:3)),e=new Float32Array(N*(li?2:1)*2);for(let i=0;i<N;i++){const a=[ih(i,1),ih(i,2),ih(i,3)];for(let k=0;k<(li?2:1);k++){const j=i*(li?2:1)+k;p.set(a,j*3);e[j*2]=k;e[j*2+1]=ih(i,4)}}const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('e',new T.BufferAttribute(e,2));return g},
 u={uO:{value:new T.Vector3()},uB:{value:new T.Vector3(...B)},uL:{value:new T.Vector3()},uF:{value:new T.Color()},uA:{value:1},uZ:{value:0},uS:{value:1},uR:{value:0}};
 const vs=`attribute vec2 e;uniform vec3 uO,uB,uL;uniform float uZ,uS,uR;varying float vA;void main(){vec3 q=mod(position*uB+uO,uB)-uB*.5;q.x+=sin(uZ*(1.1+e.y)+e.y*40.)*.22*(1.-uR);q.z+=cos(uZ*(.9+e.y)+e.y*70.)*.22*(1.-uR);
vec3 w=cameraPosition+q+uL*e.x*(.7+.6*e.y);vec4 m=viewMatrix*vec4(w,1.);gl_Position=projectionMatrix*m;float z=-m.z;vec3 k=abs(q)/(uB*.5);vA=smoothstep(.3,1.,z)*(1.-smoothstep(.72,1.,max(k.x,max(k.y,k.z))));gl_PointSize=clamp(uS*(.034+.062*e.y*e.y*e.y)/max(z,.4),1.6,uS*.034);}`;
 const mat=(li)=>new T.ShaderMaterial({uniforms:u,vertexShader:vs,transparent:true,depthWrite:false,fragmentShader:`uniform vec3 uF;uniform float uA;varying float vA;void main(){float a=1.;${li?'':'a=smoothstep(.5,.12,length(gl_PointCoord-.5));'}gl_FragColor=vec4(uF,a*vA*uA);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});
 FLO.u=u;FLO.p=new T.Points(mk(4200,0),mat(0));FLO.l=new T.LineSegments(mk(1100,1),mat(1));FLO.l.material.uniforms=Object.assign({},u,{uA:{value:1},uR:{value:1}});for(const m of [FLO.p,FLO.l]){m.frustumCulled=false;m.renderOrder=8;m.visible=false;scene.add(m)}FLO.g=1}
function flocken(dt){const q=WETTER.w,n=WETTER.hier()?q.n:0;if(n<.02&&q.w<.02||!WETTER.hier()){if(FLO.g)FLO.p.visible=FLO.l.visible=false;return}if(!FLO.g)flockenBau();
 const re=WETTER.regen(),L=OFFEN.an?OFFEN:{c:1,s:0},W=WETTER.wind,wx=W.x*L.c-W.d*L.s,wd=W.x*L.s+W.d*L.c,fall=re?-13:-1.25-.8*q.w,u=FLO.u,v=FLO.v||(FLO.v=new T.Vector3()),ca=FLO.c||(FLO.c=cam.position.clone());
 v.set(wx,fall,-wd);const o=u.uO.value;o.addScaledVector(v,dt).sub(cam.position).add(ca);ca.copy(cam.position);for(const [k,b] of [['x',20],['y',12],['z',20]])o[k]=((o[k]%b)+b)%b;u.uZ.value+=dt;
 // Streifen: so lang wie der Weg in einer kurzen Belichtung, gegen die Fahrt gerechnet
 const s=S,lv=QL.lv>=3?.45:QL.lv===2?.7:1;u.uL.value.copy(v);if(s&&mode==='play'){u.uL.value.z+=(s.v2||0)*.8}u.uL.value.multiplyScalar(re?.035:.028);
 const nt=P.nacht||0;u.uF.value.copy(re?WTT.setRGB(.62,.7,.8):WTT.setRGB(1,1,1)).multiplyScalar(1-.62*nt);u.uS.value=rn.domElement.height;u.uA.value=re?.0:.9;FLO.l.material.uniforms.uA.value=re?.42*n:.34*klem(q.w+(s?(s.v2||0)/40:0)-.15,0,1);
 FLO.p.visible=!re;FLO.p.geometry.setDrawRange(0,Math.round(4200*lv*klem(n*(1+.6*q.w),0,1)));FLO.l.visible=re||q.w>.1||s&&s.v2>10;FLO.l.geometry.setDrawRange(0,2*Math.round(1100*lv*n))}
// Lawine im offenen Gelände: Staubwolke, die aus der Falllinie hinter ihm kommt
let LAWK=null;function lawBloecke(R){const L=R&&R.lw,N=70;if(!L){if(LAWK)LAWK.visible=false;return}if(!LAWK){LAWK=new T.InstancedMesh((()=>{const g=new T.IcosahedronGeometry(1,1),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),q=.72+.42*Math.abs(Math.sin(x*3.1+y*5.3)*Math.cos(z*4.7-y*2.1));p.setXYZ(i,x*q*1.15,y*q*.8,z*q)}g.computeVertexNormals();return g})(),new T.MeshStandardMaterial({color:'#e9eff8',roughness:.95,flatShading:true}),N);LAWK.castShadow=true;LAWK.frustumCulled=false;scene.add(LAWK)}LAWK.visible=true;
 const O=OFFEN,d4=LAWK.userData.d||(LAWK.userData.d=new T.Object3D()),br=28*Math.min(1,.35+L.t*.35),t=S.t;for(let i=0;i<N;i++){const r=rnd(i+20),q=(t*(.22+.3*r)*Math.max(.3,L.v/14)+rnd(i+310))%1,xo=(rnd(i+910)-.5)*2*br,hi=L.dist+1+22*(1-q)*(.4+.6*rnd(i+61))+.012*xo*xo,wx=O.px-L.x*hi+L.d*xo,wd=O.pd-L.d*hi-L.x*xo,v=O.r2v(wx,wd),g=(.14+.6*r*r)*Math.min(1,.3+L.t*.5)*Math.min(1,q*6);d4.position.set(v[0],bergY(v[0],v[1])+g*.6+Math.abs(Math.sin(t*(5+4*r)+i))*.7*Math.min(1,L.v/9),-v[1]);d4.rotation.set(t*(4+3*r)+i,i*1.7,t*2.2);d4.scale.setScalar(Math.max(.001,g));d4.updateMatrix();LAWK.setMatrixAt(i,d4.matrix)}LAWK.instanceMatrix.needsUpdate=true}
function lawBild(R){const L=R.lw,U=P.law.material.uniforms;P.law.material.vertexShader=P.law.material.vertexShader.replace('min(160.','min(520.');if(!U.neu){U.neu={value:1};P.law.material.needsUpdate=true}U.px.value=rn.domElement.height*1.1;U.wo.value=1;U.c.value.setRGB(.66,.73,.84).multiplyScalar(1-.6*(P.nacht||0));const a=P.law.userData,O=OFFEN,br=30*Math.min(1,.35+L.t*.35),u0=S.t;const c=Math.cos(O.th),s=Math.sin(O.th);for(let i=0;i<150;i++){const r=rnd(i),q=(u0*(.45+r*.5)+rnd(i+300))%1,xo=(rnd(i+900)-.5)*2*br,hi=L.dist+4-q*13*(.6+.4*rnd(i+60))+.012*xo*xo+rnd(i+77)*16,wx=O.px-L.x*hi+L.d*xo,wd=O.pd-L.d*hi-L.x*xo,v=O.r2v(wx,wd),h=(3+8*r)*Math.min(1,L.t*.6);a.p[i*3]=v[0];a.p[i*3+1]=bergY(v[0],v[1])+.8+Math.sin(q*3.1)*h;a.p[i*3+2]=-v[1];a.s[i]=(4.5+7*r)*Math.min(1,.4+L.t*.4);a.o[i]=1.1*Math.sin(q*3.14)*klem((Math.hypot(a.p[i*3]-cam.position.x,a.p[i*3+1]-cam.position.y,a.p[i*3+2]-cam.position.z)-2.5)/7,.06,1)}for(const k of ['position','sz','al'])P.law.geometry.attributes[k].needsUpdate=true}

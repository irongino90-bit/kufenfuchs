// ===== Variante 11, Runde 82: Tannen neu. Zweig mit Seitentrieben und Schneepolstern, dichte Krone mit dunklem Kern, ferne Bäume drehen sich zur Kamera =====
function tannenTex(sommer){return canv(512,512,(x,w,h)=>{const r=zz(8231);x.clearRect(0,0,w,h);x.lineCap='round';x.lineJoin='round';
 const nad=(ax,ay,bx,by,l,dk)=>{const L=Math.hypot(bx-ax,by-ay),a=Math.atan2(by-ay,bx-ax),n=Math.ceil(L/1.5);for(let i=0;i<n;i++){const t=i/n,px=ax+(bx-ax)*t,py=ay+(by-ay)*t;for(const s of [-1,1]){const b=a+s*(.5+.55*r()),q=l*(.7+.55*r()),g=(sommer?50+r()*r()*92:26+r()*r()*74)*dk;x.strokeStyle=sommer?`rgb(${g*.6|0},${g|0},${g*.4|0})`:`rgb(${g*.52|0},${g|0},${g*.55|0})`;x.lineWidth=1.3+r()*1.2;x.beginPath();x.moveTo(px,py);x.lineTo(px+Math.cos(b)*q,py+Math.sin(b)*q);x.stroke()}}};
 // Schneepolster: viele weiche Ballen, unten blau im Schatten, oben hell
 const pol=(ax,ay,bx,by,d,lo)=>{if(sommer)return;const L=Math.hypot(bx-ax,by-ay),n=Math.ceil(L/5),P=[];for(let i=0;i<=n;i++){if(r()<lo)continue;const t=i/n;P.push([ax+(bx-ax)*t+(r()-.5)*d*.7,ay+(by-ay)*t+(r()-.5)*d*.7,d*(1-t*.45)*(.55+.75*r())])}
  for(const [dx,dy,k,f] of [[1.5,5,1.05,'rgba(112,134,172,.8)'],[.5,2,.98,'rgba(186,203,228,.95)'],[-.5,-1,.8,'rgba(226,235,248,.95)'],[-1.5,-3,.45,'rgba(252,253,255,.95)']])for(const p of P){x.fillStyle=f;x.beginPath();x.ellipse(p[0]+dx,p[1]+dy,p[2]*.5*k,p[2]*.42*k,r()*3,0,6.3);x.fill()}};
 // Seitentriebe von der Spitze zum Stamm, damit die inneren oben liegen; jeder mit eigenen kleinen Trieben
 x.strokeStyle='#3b2c20';x.lineWidth=7;x.beginPath();x.moveTo(256,506);x.lineTo(256,60);x.stroke();nad(256,506,256,8,24,1);
 for(let i=0;i<15;i++){const y=26+i*31,t=i/14,l=Math.max(40,(1-Math.pow(Math.abs(t-.5)*1.5,2.2))*246);for(const s of [-1,1]){const a=(s>0?.34:Math.PI-.34)+s*(-.18+.34*r())+s*.35*(1-t),q=l*(.78+.3*r()),y0=y+(r()-.5)*16,ex=256+Math.cos(a)*q,ey=Math.min(506,y0+Math.sin(a)*q),mx=(256+ex)/2,my=(y0+ey)/2-9;
   nad(256,y0,mx,my,21,.9);nad(mx,my,ex,ey,18,1.1);for(let k=1;k<5;k++){const u=k/5,px=256+(ex-256)*u,py=y0+(ey-y0)*u-8*Math.sin(u*3.1);for(const v of [-1,1]){const b=a+v*(.6+.3*r()),z=(1-u*.6)*(30+22*r());nad(px,py,px+Math.cos(b)*z,py+Math.sin(b)*z,12,1.15);if(r()<.55)pol(px,py,px+Math.cos(b)*z*.75,py+Math.sin(b)*z*.75,15,.2)}}
   pol(256,y0,mx,my,31,.08);pol(mx,my,256+(ex-256)*.86,y0+(ey-y0)*.86,24,.14)}}
 pol(256,490,256,40,34,.06)})}
// Tanne: Äste in Kränzen, breiter und dichter als vorher, hängen unter der Last; Normalen rund um den Baum, innen dunkel
function tanneGeo(sd){const p=[],n=[],uv=[],co=[],v=new T.Vector3(),ax=new T.Vector3(0,1,0),r=zz(sd*331+19),K=22;
 for(let k=0;k<K;k++){const h=k/(K-1),y=.5+h*4.85,R=(1.5*Math.pow(1-h,.82)+.13)*(.84+.3*r()),m=k>18?3:k>12?4:k>5?5:6,o=k*2.4+r()*1.4;for(let i=0;i<m;i++){const a=o+(i+.45*r())/m*6.2832,l=R*(.76+.42*r()),br=l*.54+.17,hg=(.7-.52*h)*(.7+.55*r()),yo=(r()-.5)*.16,ro=(r()-.5)*.5,ne=k>5?1:2,hell=.9+.16*r();
   const q=(u,w)=>{w*=.34+.66*Math.min(1,u*2);const s=Math.abs(w);v.set(u*l,y+yo+.3*u*l*h-hg*l*(u-.55*u*u*u)-(s*(.27+.34*u)+w*ro)*br,w*br).applyAxisAngle(ax,a);return[v.x,v.y,v.z]};
   for(let e=0;e<ne;e++)for(const s of [-1,1]){const u0=e/ne,u1=(e+1)/ne,A=q(u0,0),B=q(u1,0),C=q(u1,s),D=q(u0,s),V=[[A,.5,u0],[B,.5,u1],[C,.5+s*.5,u1],[A,.5,u0],[C,.5+s*.5,u1],[D,.5+s*.5,u0]];
    for(const g of s<0?V:[V[0],V[2],V[1],V[3],V[5],V[4]]){p.push(...g[0]);uv.push(g[1],1-g[2]);const f=hell*(.2+.8*Math.min(1,g[2]*1.3+h*.3))*(g[1]===.5?1:.86);co.push(f*.985,f,f*1.05);v.set(g[0][0],0,g[0][2]);const q=v.length()||1;v.multiplyScalar(.72*Math.min(1,q*2)/q);v.y=.66;v.normalize();n.push(v.x,v.y,v.z)}}}}
 // dunkler Kern: nimmt den Blick durch den Baum und auf den nackten Stamm
 const ke=[[.7,.3],[1.5,.5],[3.2,.27],[4.7,.03]];for(let j=0;j<3;j++)for(let i=0;i<6;i++){const a=i*1.0472,b=a+1.0472,P=(q,w)=>[Math.cos(w)*q[1],q[0],Math.sin(w)*q[1]],A=P(ke[j],a),B=P(ke[j],b),C=P(ke[j+1],b),D=P(ke[j+1],a);const U=[.2+.3*(i%3)*.5,.2+.3*(i%3)*.5+.3],Vv=[.25+j*.1,.55+j*.1],M=new Map([[A,[U[0],Vv[0]]],[B,[U[1],Vv[0]]],[C,[U[1],Vv[1]]],[D,[U[0],Vv[1]]]]);for(const g of [A,C,B,A,D,C]){p.push(...g);uv.push(...M.get(g));co.push(.2,.24,.25);const l=Math.hypot(g[0],g[2])||1;n.push(g[0]/l,.2,g[2]/l)}}
 for(const a of [0,1.571]){const c=Math.cos(a)*.11,s=Math.sin(a)*.11,Q=[[-c,5.1,-s,.3,.05],[c,5.1,s,.7,.05],[0,5.85,0,.5,.6]];for(const g of Q){p.push(g[0],g[1],g[2]);uv.push(g[3],g[4]);co.push(.9,.95,1);n.push(0,1,0)}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setAttribute('color',new T.Float32BufferAttribute(co,3));return g}
// Ferne Tannen: ein Blatt statt zwei gekreuzte, es dreht sich zur Kamera und wird rund beleuchtet. Zwei verschiedene Bäume im Bild, dazu gespiegelt
{const v=fernM.onBeforeCompile;fernM.onBeforeCompile=q=>{v(q);q.vertexShader=q.vertexShader.replace('#include <project_vertex>',`vec4 mvPosition=vec4(transformed,1.);
#ifdef USE_INSTANCING
{vec3 c=instanceMatrix[3].xyz;float w=length(instanceMatrix[0].xyz),hh=length(instanceMatrix[1].xyz),z=fract(c.x*.731+c.z*.417);vec3 m=(modelViewMatrix*vec4(c,1.)).xyz,U=normalize((modelViewMatrix*vec4(0.,1.,0.,0.)).xyz),Z=normalize(-m);float st=abs(dot(U,Z));vec3 R=normalize(cross(U,Z)),O=normalize(mix(U,cross(Z,R),smoothstep(.25,.95,st)*.75));
mvPosition=vec4(m+R*transformed.x*w+O*transformed.y*hh,1.);if(transformed.y<-8.)mvPosition=vec4(0.,0.,9.,1.);
vNormal=normalize(Z*.34+U*.62+R*transformed.x*.42);
#ifdef USE_MAP
{float u=vMapUv.x;if(fract(z*7.)>.5)u=1.-u;vMapUv.x=(u+step(.5,z))*.5;}
#endif
}
#else
mvPosition=modelViewMatrix*mvPosition;
#endif
gl_Position=projectionMatrix*mvPosition;`)}}
function fernBild(){if(FERNB)return FERNB;const W=6.6,B=3.9,g=new T.PlaneGeometry(B,W).translate(0,W/2-.15,0);
 const sc=new T.Scene(),bm=new T.MeshBasicMaterial({map:astM.map,vertexColors:true,alphaTest:.3,side:T.DoubleSide}),sm=new T.MeshBasicMaterial({color:'#3a2c22'});for(const i of [0,1]){const t=new T.Mesh(treeG[i]||(treeG[i]=tanneGeo(i+1)),bm),st=new T.Mesh(new T.CylinderGeometry(.012,.17,5.2,8).translate(0,2.4,0),sm);t.position.x=st.position.x=(i-.5)*B;sc.add(t,st)}
 const cam2=new T.OrthographicCamera(-B,B,W-.15,-.15,.1,20);cam2.position.set(0,0,8);const rt=new T.WebGLRenderTarget(512,512,{type:T.HalfFloatType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter,anisotropy:4}),a0=rn.getRenderTarget(),c0=rn.getClearColor(new T.Color()),al=rn.getClearAlpha(),tm=rn.toneMapping;
 rn.toneMapping=T.NoToneMapping;rn.setRenderTarget(rt);rn.setClearColor('#3c4a4c',0);rn.clear();rn.render(sc,cam2);rn.setRenderTarget(a0);rn.setClearColor(c0,al);rn.toneMapping=tm;fernM.map=rt.texture;fernM.needsUpdate=true;return FERNB=g}
// Blätter, auf deren Kante man schaut, verschwinden: sonst stehen sie als lange Streifen im Baum
const tanneKante=q=>{q.fragmentShader=q.fragmentShader.replace('#include <alphatest_fragment>','{vec3 gn=normalize(cross(dFdx(vViewPosition),dFdy(vViewPosition)));diffuseColor.a*=smoothstep(.1,.36,abs(dot(gn,normalize(vViewPosition))));}\n#include <alphatest_fragment>')};
astM.onBeforeCompile=tanneKante;astM.customProgramCacheKey=()=>'tanne82';
// Schatten: einfacher gezackter Baum statt aller Äste
let TSG=null;function tanneSchatten(){if(TSG)return TSG;const p=[];for(const [R,a,b] of [[1.5,.35,2.3],[1.2,1.5,3.5],[.8,2.9,4.7],[.42,4.1,5.7]])for(let i=0;i<7;i++){const w=i/7*6.2832+a,d=.62,f=(u,r)=>[Math.cos(u)*r,a+(R-r)*.25,Math.sin(u)*r];p.push(...f(w-d,R*.45),...f(w,R),0,b,0,...f(w,R),...f(w+d,R*.45),0,b,0)}TSG=new T.BufferGeometry();TSG.setAttribute('position',new T.Float32BufferAttribute(p,3));TSG.computeVertexNormals();return TSG}

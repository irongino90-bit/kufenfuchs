// ===== Runde 84 (Nero 30.12., 00:41: «einen rechten Sprung von der Grafik», Laax zuerst): Berge am Horizont, Tannen, Rillen in Pistenrichtung =====
// Gratrauschen: jede Oktave sitzt auf den Graten der vorigen, dadurch entstehen Rippen und Rinnen statt Buckel
function gratR(x,y,n){let s=0,k=.5,g=1,X=x,Y=y;for(let o=0;o<n;o++){let v=1-Math.abs(vnoise(X,Y)*2-1);v*=v;v*=g;g=Math.min(1,v*1.9);s+=v*k;k*=.52;const a=X*1.62+Y*1.22+3.7,b=-X*1.22+Y*1.62+9.1;X=a;Y=b}return s}
// Fels und Schnee je Bildpunkt: Bänder im Gestein, Schnee auf allem, was flach genug ist, Rinnen als feine Beule
function bergMat(m,H,fern,schnee,dunst){m.onBeforeCompile=q=>{Object.assign(q.uniforms,{bH:{value:H},bF:{value:fern},bS:{value:schnee},bD:{value:dunst}});
 q.vertexShader=q.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 bP,bN;').replace('#include <begin_vertex>','#include <begin_vertex>\nbP=position;bN=normal;');
 q.fragmentShader=q.fragmentShader.replace('#include <common>',`#include <common>
varying vec3 bP,bN;uniform float bH,bF;uniform vec3 bS,bD;float bSn;
float bh(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.y);}
float bn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(bh(i),bh(i+vec2(1,0)),f.x),mix(bh(i+vec2(0,1)),bh(i+vec2(1,1)),f.x),f.y);}
float br(vec2 p){float s=0.,k=.5,g=1.;for(int i=0;i<4;i++){float v=1.-abs(bn(p)*2.-1.);v*=v*g;g=min(1.,v*1.8);s+=v*k;k*=.55;p=mat2(1.62,1.22,-1.22,1.62)*p+3.7;}return s;}
vec2 bq(){float a=atan(bP.x,-bP.z)*1500.;return vec2(a,bP.y*1.15+length(bP.xz)*.55);}`)
 .replace('#include <color_fragment>',`#include <color_fragment>
{vec2 q=bq();float n1=br(q*vec2(.021,.012)),n2=bn(q*.11),st=bP.y+bn(q*.012)*46.+q.x*.05,ba=bn(vec2(st*.085,q.x*.003))*.65+bn(vec2(st*.31,q.x*.01))*.35;
vec3 fe=mix(vec3(.2,.2,.225),vec3(.46,.42,.385),ba)*(.62+.5*n1+.25*n2);
float ny=normalize(bN).y+(n1-.42)*.42+(n2-.5)*.16+(bP.y/bH-.35)*.12;bSn=smoothstep(.56,.68,ny);
vec3 c=mix(fe,bS*(.93+.1*n1),bSn);float du=bF+(1.-bF)*.85*(1.-smoothstep(.02,.34,(bP.y+60.)/bH));diffuseColor.rgb=mix(c,bD,du);bSn=1.-du;}`)
 .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
{vec2 q=bq()*vec2(.021,.012);float h0=br(q)*30.,hx=dFdx(h0),hy=dFdy(h0);vec3 sX=dFdx(-vViewPosition),sY=dFdy(-vViewPosition),R1=cross(sY,normal),R2=cross(normal,sX);float d=dot(sX,R1);vec3 g=(R1*hx+R2*hy)*sign(d)/(abs(d)+1e-4);float l=length(g);g*=min(1.,1.1/(l+1e-4));normal=normalize(normal-g*.75*bSn);}`)};m.customProgramCacheKey=()=>'berg84'}
function kette(R,H,sd,fels,schnee,dunst){const nx=560,ny=46,pos=new Float32Array((nx+1)*(ny+1)*3),col=new Float32Array((nx+1)*(ny+1)*4),idx=[],ht=new Float32Array((nx+1)*(ny+1)),cS=new T.Color(schnee),cD=new T.Color(dunst),c=new T.Color(),F1=new T.Color('#5d5b60'),F2=new T.Color('#8a8074'),cF=new T.Color(fels),f=new T.Color();
 const gruen=!/^#(e|f)/.test(schnee);
 for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const o=j*(nx+1)+i,a=(i/nx-.5)*Math.PI*1.25,t=j/ny,b=Math.max(0,1-Math.pow(Math.abs(t*2-1),1.35)),r=R*(1+t*.42),X=a*R/330+sd*7.3,Y=t*R*.42/330+sd*3.1,wx=(vnoise(X*1.3+5,Y*1.3)-.5)*.8,wy=(vnoise(X*1.3,Y*1.3+8)-.5)*.8;
  const hu=gruen&&R<1800;const pk=vnoise(a*2.6+sd*5,2.5)*.62+vnoise(a*6.3+sd*2,8.5)*.38,gr=.3+.86*glatt((pk-.2)/.6),g=gratR(X*1.25+wx,Y*1.25+wy,7),bu=vnoise(X*2.2,Y*2.2+4);const y=hu?H*b*(.3+.75*vnoise(a*4.2+sd,t*2.2+sd)+.22*vnoise(a*11+sd,t*5)+.05*vnoise(a*60,t*24)):H*b*gr*(.34+.86*g+.1*bu)*(gruen?.5:1);ht[o]=y;pos[o*3]=Math.sin(a)*r;pos[o*3+1]=y-60;pos[o*3+2]=-Math.cos(a)*r;if(j&&i)idx.push(o-nx-2,o-nx-1,o-1,o-nx-1,o,o-1)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();const n=g.attributes.normal;
 for(let i=0;i<ht.length;i++){const x=pos[i*3],z=pos[i*3+2],q=n.getY(i)+.16*(vnoise(x/37,z/37+ht[i]/21)-.5)+.12*(vnoise(x/11,ht[i]/9)-.5)+(gruen?0:.1*(ht[i]/H-.3));
  if(gruen&&R<1800){const w=vnoise(x/70+sd,z/70)*.6+vnoise(x/26,z/26+sd)*.4;f.set(w>.47?'#33492f':'#6f8a4c');c.copy(f).multiplyScalar(.75+.5*vnoise(x/9,z/9))}else c.setRGB(1,1,1);
  if(gruen&&R<1800)c.lerp(cD,.3+.55*(1-glatt(ht[i]/(H*.5))));col[i*4]=c.r;col[i*4+1]=c.g;col[i*4+2]=c.b;col[i*4+3]=glatt(ht[i]/(H*.14))}
 g.setAttribute('color',new T.BufferAttribute(col,4));const m=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,transparent:true,roughness:1,fog:false}));if(!gruen)bergMat(m.material,H,R>1800?.34:.12,cS,cD);else if(R>1800)bergMat(m.material,H*.72,.62,new T.Color('#f3f6fb'),cD);m.frustumCulled=false;m.renderOrder=-4;return m}
// Tannenast: Mittelrippe, Seitenzweige mit dichten Nadeln, der Schnee liegt den Zweigen entlang, an den Spitzen schauen die Nadeln heraus
function tannenTex(sommer){return canv(512,512,(x,w,h)=>{const r=zz(4711);x.clearRect(0,0,w,h);x.lineCap='round';const Z=[];
 for(let i=0;i<17;i++){const y=14+i*28.5,t=i/16,l=Math.max(34,(1-Math.pow(Math.abs(t-.42)*1.35,2.1))*236);for(const s of [-1,1]){const a=s>0?.62+.16*r():Math.PI-.62-.16*r();Z.push([256,y+r()*9,a,l*(.86+.22*r())])}}Z.push([256,2,Math.PI/2,500]);
 for(const [x0,y0,a,l] of Z){const n=Math.floor(l/2.1);for(let i=0;i<n;i++){const t=i/n,px=x0+Math.cos(a)*l*t,py=y0+Math.sin(a)*l*t+t*t*8;for(const s of [-1,1]){const b=a+s*(.55+.5*r()),q=(1-t*.45)*(17+11*r()),g=sommer?62+r()*78:30+r()*r()*62;x.strokeStyle=sommer?`rgb(${g*.62|0},${g|0},${g*.42|0})`:`rgb(${g*.55|0},${g|0},${g*.58|0})`;x.lineWidth=1.7+r();x.beginPath();x.moveTo(px,py);x.lineTo(px+Math.cos(b)*q,py+Math.sin(b)*q);x.stroke()}}}
 if(!sommer)for(const [x0,y0,a,l] of Z){if(r()<.13)continue;const st=a===Math.PI/2,L=st?l*.9:l*(.62+.26*r()),P=[];for(let i=0;i<=14;i++){const t=i/14;P.push([x0+Math.cos(a)*L*t+(r()-.5)*5,y0+Math.sin(a)*L*t+t*t*8+(r()-.5)*4,(st?25:21)*(1-t*.62)*(.72+.5*r())])}
  for(const [dx,dy,k,f] of [[2,5,1.12,'rgba(128,150,186,.75)'],[0,0,1,'rgba(214,226,243,.95)'],[-1,-3,.62,'rgba(250,252,255,.96)']])for(let i=0;i<14;i++){const A=P[i],B=P[i+1];x.strokeStyle=f;x.lineWidth=Math.max(1.5,A[2]*k);x.beginPath();x.moveTo(A[0]+dx,A[1]+dy);x.lineTo(B[0]+dx,B[1]+dy);x.stroke()}}
 })}
// Tanne: schlank, 17 Etagen, Äste hängen unter der Last, die Spitzen heben sich. ao = dunkel am Stamm
function tanneGeo(sd){const p=[],n=[],uv=[],co=[],v=new T.Vector3(),ax=new T.Vector3(0,1,0),r=zz(sd*331+19),K=23;
 for(let k=0;k<K;k++){const h=k/(K-1),y=.55+h*4.75,R=(1.46*Math.pow(1-h,.88)+.15)*(.88+.22*r()),m=k>18?3:k>13?4:k>6?5:6,o=k*2.4+r()*1.2;for(let i=0;i<m;i++){const a=o+(i+.4*r())/m*6.2832,l=R*(.8+.34*r()),br=l*.62+.13,hg=(.62-.5*h)*(.8+.4*r()),st=.5*h*h,ne=k>9?1:2;
   const q=(u,w)=>{v.set(u*l,y+st*u*l-hg*l*(u-.62*u*u*u)-Math.abs(w)*br*.34*(.35+u),w*br).applyAxisAngle(ax,a);return[v.x,v.y,v.z]};
   for(let e=0;e<ne;e++)for(const s of [-1,1]){const u0=e/ne,u1=(e+1)/ne,A=q(u0,0),B=q(u1,0),C=q(u1,s),D=q(u0,s),V=[[A,.5,u0],[B,.5,u1],[C,.5+s*.5,u1],[A,.5,u0],[C,.5+s*.5,u1],[D,.5+s*.5,u0]];for(const g of s<0?V:[V[0],V[2],V[1],V[3],V[5],V[4]]){p.push(...g[0]);uv.push(g[1],1-g[2]);const f=.34+.66*Math.min(1,g[2]*1.35+h*.35);co.push(f,f*(1.01),f*1.05);v.set(g[0][0]*.75,.72,g[0][2]*.75).normalize();n.push(v.x,v.y,v.z)}}}}
 // Wipfel: zwei gekreuzte schmale Blätter
 for(const a of [0,1.571]){const c=Math.cos(a)*.13,s=Math.sin(a)*.13,Q=[[-c,5.05,-s,0,.05],[c,5.05,s,1,.05],[0,5.95,0,.5,.6]];for(const g of Q){p.push(g[0],g[1],g[2]);uv.push(g[3],g[4]);co.push(1,1,1);n.push(0,1,0)}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setAttribute('color',new T.Float32BufferAttribute(co,3));return g}
// Ferne Tannen: die nahe Tanne wird einmal fotografiert und steht dann als zwei gekreuzte Bilder in der Landschaft
let FERNB=null;const fernM=new T.MeshStandardMaterial({alphaTest:.42,alphaToCoverage:true,side:T.DoubleSide,roughness:.95});
fernM.onBeforeCompile=q=>{q.fragmentShader=q.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\ndiffuseColor.a=min(1.,diffuseColor.a*(1.+min(1.6,length(fwidth(vMapUv*vec2(256.,512.)))*.35)));')};
function fernBild(){if(FERNB)return FERNB;const W=6.6,B=3.9,g=new T.BufferGeometry(),p=[],n=[],uv=[],ix=[];for(let i=0;i<2;i++){const a=i*1.5708,c=Math.cos(a)*B/2,s=Math.sin(a)*B/2,o=i*4;for(const [u,v] of [[0,0],[1,0],[1,1],[0,1]]){const k=u*2-1;p.push(c*k,v*W-.15,s*k);const nx=c*k*.45,nz=s*k*.45,l=Math.hypot(nx,.75,nz);n.push(nx/l,.75/l,nz/l);uv.push(u,v)}ix.push(o,o+1,o+2,o,o+2,o+3)}
 g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);
 const sc=new T.Scene(),bm=new T.MeshBasicMaterial({map:astM.map,vertexColors:true,alphaTest:.3,side:T.DoubleSide}),t=new T.Mesh(treeG[0]||(treeG[0]=tanneGeo(1)),bm),st=new T.Mesh(new T.CylinderGeometry(.012,.17,5.2,8).translate(0,2.4,0),new T.MeshBasicMaterial({color:'#3a2c22'}));sc.add(t,st);
 // Licht von oben: unten etwas dunkler, oben hell
 const cam2=new T.OrthographicCamera(-B/2,B/2,W-.15,-.15,.1,20);cam2.position.set(0,0,8);const rt=new T.WebGLRenderTarget(256,512,{type:T.HalfFloatType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter,anisotropy:4}),a0=rn.getRenderTarget(),c0=rn.getClearColor(new T.Color()),al=rn.getClearAlpha(),tm=rn.toneMapping,sh=rn.shadowMap.autoUpdate;
 rn.toneMapping=T.NoToneMapping;rn.setRenderTarget(rt);rn.setClearColor('#6f7d80',0);rn.clear();rn.render(sc,cam2);rn.setRenderTarget(a0);rn.setClearColor(c0,al);rn.toneMapping=tm;fernM.map=rt.texture;fernM.needsUpdate=true;return FERNB=g}
// Der ganze Wald in die Ferne: alle Tannen der Welt als Bilder in einem Stück. Wo Kacheln stehen, bleiben sie unsichtbar. Aufgebaut wird nach und nach
const WAF={k:'',im:null,L:null,i:0,u:{wA:{value:new T.Vector4(1e9,1e9,1e9,1e9)}}};let fernW=null;
function fernWald84(d,x,N){const W=OFFEN.W;if(SK||!W.fernWald){if(WAF.im){world.remove(WAF.im);WAF.im.dispose();WAF.im=null;WAF.k=''}return}
 if(WAF.k!==BAU){if(WAF.im){world.remove(WAF.im);WAF.im.dispose();WAF.im=null}WAF.k=BAU;WAF.i=0;WAF.L=OBJ.filter(o=>o.t==='baum'&&!o.leer);if(!astM.map||!WAF.L.length){WAF.k=astM.map?BAU:'';return}
  if(!fernW){fernW=fernM.clone();fernW.map=fernM.map;fernW.onBeforeCompile=q=>{fernM.onBeforeCompile(q);Object.assign(q.uniforms,WAF.u);q.vertexShader=q.vertexShader.replace('#include <common>','#include <common>\nuniform vec4 wA;').replace('#include <begin_vertex>','#include <begin_vertex>\n{vec3 o=instanceMatrix[3].xyz;if(o.x>wA.x&&o.x<wA.y&&-o.z>wA.z&&-o.z<wA.w)transformed=vec3(0.,-9.,0.);}')};fernW.customProgramCacheKey=()=>'wald84'}
  const im=WAF.im=new T.InstancedMesh(fernBild(),fernW,WAF.L.length);im.count=0;im.frustumCulled=false;im.castShadow=im.receiveShadow=false;im.setColorAt(0,TON.setRGB(1,1,1));world.add(im)}
 const im=WAF.im;if(!im)return;if(!im.parent)world.add(im);const L=WAF.L;if(WAF.i<L.length){const q=WAF.d4||(WAF.d4=new T.Object3D()),bis=Math.min(L.length,WAF.i+700),a=WAF.i;const re=OFFEN.re;OFFEN.re=true;try{for(;WAF.i<bis;WAF.i++){const o=L[WAF.i];q.position.set(o.x,bergY(o.x,o.d)-.3,-o.d);q.rotation.set(0,o.x*2.3+o.d,0);q.scale.set(o.s*.95,o.s*(1.1+.35*((o.i*37%10)/10)),o.s*.95);q.updateMatrix();im.setMatrixAt(WAF.i,q.matrix);const v=ih(o.i*3+7,5),w=ih(o.i*5+1,9);im.setColorAt(WAF.i,TON.setRGB(.86+.2*v,.88+.18*w,.9+.16*v))}}finally{OFFEN.re=re}im.count=WAF.i;im.instanceMatrix.needsUpdate=true;im.instanceColor.needsUpdate=true}
 const kd=Math.floor(d/CL),kx=Math.floor(x/CL);WAF.u.wA.value.set((kx-N)*CL,(kx+N+1)*CL,(kd-N)*CL,(kd+N+1)*CL)}

// ===== Runde 24: echtes Tal rund um Laax (laaxum11.py). Wald, Strassen und Wasser im Fernland nach OpenStreetMap, dazu 6000 Häuser von Flims bis Ilanz mit Schnee auf dem Dach =====
const ULX={lauf:0,d:null,g:null,fuer:'',m:null,u:{uLa:{value:0}}};
function ulHol(){if(!ULX.lauf){ULX.lauf=1;umTex('laax-karte','laax',0,t=>{FERN.u.fW2.value=t;FERN.u.fWa.value=1})}umBin(ULX,'laax')}
// geräumte Strassen auch auf den nahen Kacheln
function ulNah(m){const v=m.onBeforeCompile,k=m.customProgramCacheKey();m.onBeforeCompile=q=>{v.call(m,q);q.uniforms.uKl=FERN.u.fW2;q.uniforms.uLa=ULX.u.uLa;
  q.vertexShader=q.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 vUl;').replace('#include <begin_vertex>','#include <begin_vertex>\nvUl=vec2((5500.-2.*position.x)/12000.,(13100.+2.*position.z)/13600.);');
  q.fragmentShader=q.fragmentShader.replace('#include <common>','#include <common>\nvarying vec2 vUl;uniform sampler2D uKl;uniform float uLa;').replace('#include <roughnessmap_fragment>','if(uLa>.5){vec3 t=texture2D(uKl,vUl).rgb;diffuseColor.rgb=mix(diffuseColor.rgb*(1.-.1*t.r),vec3(.36,.37,.4),smoothstep(.3,.62,t.g)*.8);}\n#include <roughnessmap_fragment>')};
 m.customProgramCacheKey=()=>'ulx'+k;return m}
// Höhe des echten Geländes: fein im Skigebiet, sonst Raster 150 m
let ulH=null;function ulHoehe(x,d){const e=2736000-2*x,n=1195000-2*d,D=LAAXDEM;let g=D,h=D.h,k=.1;if(e<D.e0||n<D.n0||e>D.e0+(D.nx-1)*D.de||n>D.n0+(D.ny-1)*D.dn){if(!ulH){const b=atob(FERND[0].s);ulH=new Uint16Array(b.length/2);for(let i=0;i<ulH.length;i++)ulH[i]=b.charCodeAt(2*i)|b.charCodeAt(2*i+1)<<8}g=FERND[0];h=ulH;k=g.k}
 const u=(e-g.e0)/g.de,v=(n-g.n0)/g.dn,i=klem(Math.floor(u),0,g.nx-2),j=klem(Math.floor(v),0,g.ny-2),f=u-i,q=v-j,o=j*g.nx+i;return(((h[o]*(1-f)+h[o+1]*f)*(1-q)+(h[o+g.nx]*(1-f)+h[o+g.nx+1]*f)*q)*k-995)/2}
function ulStoff(){const m=new T.MeshStandardMaterial({vertexColors:true,roughness:.9});m.onBeforeCompile=q=>{Object.assign(q.uniforms,{fO:FERN.u.fO,fL:FERN.u.fL});
  q.vertexShader=q.vertexShader.replace('#include <common>','#include <common>\nattribute vec3 aW;varying vec3 vW;').replace('#include <begin_vertex>','#include <begin_vertex>\nvW=aW;').replace('#include <fog_vertex>','#include <fog_vertex>\n{float w=gl_Position.w;if(w>0.)gl_Position.z=w*(w<2000.?1.00014-.6/w:1.-.32/w);}');
  q.fragmentShader=q.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vW;uniform float fO,fL;float uE=0.;float uh(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.y);}')
   .replace('#include <color_fragment>',`#include <color_fragment>
if(vW.y>-.5){vec2 p=vW.xy/vec2(3.2,2.9),f=fract(p),a=fwidth(p);float k=1.-smoothstep(.22,.6,max(a.x,a.y)),z=uh(vec2(vW.z,3.)),ho=step(3.1,vW.y)*step(.3,z);
 vec3 h=mix(vec3(.2,.105,.05),vec3(.36,.22,.12),uh(vec2(vW.z,7.)))*(1.-.22*step(.86,fract(vW.y*4.))*(1.-smoothstep(.2,.7,a.y*12.)));diffuseColor.rgb=mix(diffuseColor.rgb,h,ho);
 vec2 q=abs(f-vec2(.5,.55));float n=step(q.x,.17)*step(q.y,.24),r=step(q.x,.21)*step(q.y,.29)-n,la=step(q.x,.34)*step(.21,q.x)*step(q.y,.27);float o=mix(.14,n,k);
 diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.75),vec3(.3,.1,.07),1.-ho),la*k*step(.45,z)*.8);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.8),r*k*.8);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.06,.08,.1),o*.9);uE=mix(.07,n*step(.5,uh(floor(p)+vW.z)),k);}`)
   .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=vec3(1.,.7,.36)*fL*uE*1.7;')
   .replace('#include <fog_fragment>','{float D=vFogDepth,h=max(0.,D-250.),t=1.-exp(-h/8200.);gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,max(clamp(t*.84+.06*smoothstep(100.,900.,D),0.,1.),1.-fO));}')};
 m.customProgramCacheKey=()=>'ulhaus';return m}
function*ulBau(){const G=new T.Group(),ST={},Z=.62,C=l=>l.map(c=>{const q=new T.Color(c);return[q.r,q.g,q.b].map(v=>Math.round(v*255))}),WD=C(['#efe9dc','#e6dcc8','#f4f1ea','#d9cdb8','#e9dfd0','#cfc8bc']),SN=C(['#eef3fa','#e6edf6'])[0];if(!ULX.m)ULX.m=ulStoff();
 const haus=(x,d,ro,A,B,h,n,drin)=>{const c=Math.cos(ro),s=Math.sin(ro),a=A*Z/2,b=B*Z/2,ax=-c,ad=-s,bx=s,bd=-c,W=WD[n%6],P=(u,v)=>[x+ax*u+bx*v,d+ad*u+bd*v],E=[P(-a,-b),P(a,-b),P(a,b),P(-a,b)];let lo=1e9,hi=-1e9;for(const p of E){const y=drin?OW.laax.Y(p[0],p[1],1):ulHoehe(p[0],p[1]);lo=Math.min(lo,y);hi=Math.max(hi,y)}
  const y1=(lo+hi)/2+h*Z*.74,yf=y1+Math.min(b*.62,h*Z*.5),T0=lo-.8,K=(drin?'i':'a')+Math.floor(x/640)+'_'+Math.floor(d/640),S=ST[K]||(ST[K]={p:[],n:[],c:[],w:[],x:[]});
  const V=(p,y,N,q,u,v)=>{S.p.push(p[0],y,-p[1]);S.n.push(N[0]*127,N[1]*127,-N[2]*127,0);S.c.push(q[0],q[1],q[2],255);S.w.push(u,v,n%997);return S.p.length/3-1},Q=(i,j,k)=>S.x.push(i,j,k);
  const N=[[-bx,0,-bd],[ax,0,ad],[bx,0,bd],[-ax,0,-ad]];for(let k=0;k<4;k++){const p=E[k],q=E[(k+1)%4],l=(k%2?B:A),u=(3.2-l%3.2)/2,H=(y1-T0)/Z,o=V(p,T0,N[k],W,u,0);V(q,T0,N[k],W,u+l,0);V(q,y1,N[k],W,u+l,H);V(p,y1,N[k],W,u,H);Q(o,o+1,o+2);Q(o,o+2,o+3);
   if(k%2){const m=P(k===1?a:-a,0),t=V(p,y1,N[k],W,u,H);V(q,y1,N[k],W,u+l,H);V(m,yf,N[k],W,u+l/2,H+(yf-y1)/Z);Q(t,t+1,t+2)}}
  const ue=.55,L=Math.hypot(b,yf-y1);for(const g of [-1,1]){const f=[bx*g*(yf-y1)/L,b/L,bd*g*(yf-y1)/L],u=yf-(yf-y1)*(b+ue)/b,o=V(P(-a-ue,g*(b+ue)),u+.12,f,SN,0,-1);V(P(a+ue,g*(b+ue)),u+.12,f,SN,0,-1);V(P(a+ue,0),yf+.12,f,SN,0,-1);V(P(-a-ue,0),yf+.12,f,SN,0,-1);if(g<0){Q(o,o+1,o+2);Q(o,o+2,o+3)}else{Q(o,o+2,o+1);Q(o,o+3,o+2)}}};
 let n=0;for(const q of OW.laax.umHaus()){haus(...q,n++,1);if(n%50===0)yield}const D=ULX.d;for(let i=0;i+5<D.length;i+=6){if(i%600===594)yield;haus(D[i]/2,D[i+1]/2,D[i+2]/100,D[i+3]/10,D[i+4]/10,D[i+5]/10,n++,0)}
 for(const k in ST){yield;const s=ST[k],g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(s.p,3));g.setAttribute('normal',new T.BufferAttribute(new Int8Array(s.n),4,true));g.setAttribute('color',new T.BufferAttribute(new Uint8Array(s.c),4,true));g.setAttribute('aW',new T.Float32BufferAttribute(s.w,3));g.setIndex(s.x);g.computeBoundingSphere();const m=new T.Mesh(g,ULX.m);m.renderOrder=-3;if(k[0]==='i')m.castShadow=m.receiveShadow=true;G.add(m)}return G}
function umlandLaax(){ulHol();ULX.u.uLa.value=FERN.u.fWa.value;if(!ULX.d)return;bauTakt(ULX,FERN.m.uuid,ulBau,g=>{ULX.g=g;FERN.m.add(g)})}

// ===== Variante 11, Runde 17: das echte Panorama von Laax. Statt einer erfundenen Bergkette steht das wirkliche Gelände bis 28 km rundherum am richtigen Platz im Spiel (Höhen © swisstopo). Vier Netze, ein Material =====
const FERN={m:null,ort:'',u:{fA:{value:new T.Vector4(1,0,0,0)},fR:{value:new T.Vector4()},fM:{value:0},fO:{value:1},fL:{value:0},fV:{value:[]}}};
// Sommer im Jura und im Aaretal: Wald an den Hängen, Wiesen und Felder unten, Kalkfelsen, Dächer in den Dörfern
const FERNS=`{float w=smoothstep(.47,.55,fn(fP.xz*.0033+5.)*.6+fn(fP.xz*.013)*.22+(1.-ny)*2.1+smoothstep(470.,640.,mu)*.16-.02),n4=fn(fP.xz*.14)*(1.-smoothstep(1500.,6000.,D));
vec2 fe2=mat2(.86,.5,-.5,.86)*fP.xz*vec2(.0062,.0105);float fq=fh(floor(fe2)+7.);vec3 wi=mix(vec3(.17,.27,.075),fq<.45?vec3(.23,.33,.1):fq<.75?vec3(.36,.36,.16):vec3(.29,.24,.15),1.-smoothstep(470.,560.,mu))*(.66+.24*n2);
c=mix(wi,mix(vec3(.022,.05,.016),vec3(.06,.1,.03),n2)*(.6+.35*n1+.6*n4),w);
float vi=0.;for(int i=0;i<12;i++)vi=max(vi,1.-length(fP.xz-fV[i].xy)/fV[i].z);vec2 hq=fP.xz/24.,hc=floor(hq),hf=abs(fract(hq)-.5);float hh=fh(hc+3.);
c=mix(c,hh<.35?vec3(.38,.17,.11):hh<.6?vec3(.42,.4,.37):hh<.72?vec3(.62,.6,.55):vec3(.12,.19,.07),smoothstep(0.,.3,vi)*(1.-w)*step(max(hf.x,hf.y),.36)*.9);
c=mix(vec3(.47,.44,.38)*(.7+.5*n1),c,smoothstep(.5,.62,ny+(n1-.5)*.2));fS=mix(1.06,.45,w)*smoothstep(.45,.62,ny+(n1-.5)*.2);}`;
// Gegenden: E0/N0 Nullpunkt in LV95, MS Massstab, H0 Meereshöhe bei y = 0. Dörfer (Lage auf einige hundert Meter genau): nachts Lichter, in Aarau auch Dächer
const FERNO={laax:{E0:2736000,N0:1195000,MS:2,H0:995,V:()=>[new T.Vector3(589,-6585,420),new T.Vector3(-2382,-3013,420),new T.Vector3(-2432,-3513,380),new T.Vector3(-1431,-4759,420),new T.Vector3(-408,-5116,240),new T.Vector3(-991,-5548,260),new T.Vector3(147,-5852,260),new T.Vector3(1707,-6109,200),new T.Vector3(-5366,-3331,260),new T.Vector3(-2408,-5737,200),new T.Vector3(-4498,-5298,180),new T.Vector3(1436,-9717,240)]},
 aarau:{E0:2645500,N0:1249500,MS:1,H0:0,so:1,V:()=>[[2645700,1249150,900],[2648300,1248800,900],[2648700,1247000,800],[2648700,1250700,700],[2645700,1251800,700],[2642500,1250700,700],[2650300,1252000,500],[2645300,1250500,600],[2642600,1246900,800],[2646300,1245300,900],[2650100,1245700,700],[2640900,1248300,600]].map(v=>new T.Vector3(v[0]-2645500,1249500-v[1],v[2]))}};
function fernNetz(ort){const O=FERNO[ort],vz=ort==='laax'?-1:1;const D=LAAXDEM,pos=[],nor=[],IX=[[],[],[],[]];const R=ort==='laax'?[{e0:D.e0,n0:D.n0,de:D.de,dn:D.dn,nx:D.nx,ny:D.ny,h:D.h,k:.1,ab:3}]:[];
 for(const g of ort==='laax'?FERND:FERNA){const b=atob(g.s),h=new Uint16Array(b.length/2);for(let i=0;i<h.length;i++)h[i]=b.charCodeAt(2*i)|b.charCodeAt(2*i+1)<<8;R.push(Object.assign({},g,{h,ab:R.length<2?14:40}))}
 R.forEach((g,q)=>{const v=R[q-1],b=pos.length/3,H=(i,j)=>g.h[Math.max(0,Math.min(g.ny-1,j))*g.nx+Math.max(0,Math.min(g.nx-1,i))]*g.k;
  // Loch für das feinere Raster, eine Zelle Überlappung
  const drin=(i,j)=>{if(!v)return false;const e=g.e0+i*g.de,n=g.n0+j*g.dn;return e>=v.e0+g.de*.2&&e+g.de<=v.e0+(v.nx-1)*v.de-g.de*.2&&n>=v.n0+g.dn*.2&&n+g.dn<=v.n0+(v.ny-1)*v.dn-g.dn*.2};
  for(let j=0;j<g.ny;j++)for(let i=0;i<g.nx;i++){const e=g.e0+i*g.de,n=g.n0+j*g.dn,x=(H(i-1,j)-H(i+1,j))/(2*g.de),z=(H(i,j+1)-H(i,j-1))/(2*g.dn),l=Math.hypot(x,1,z);
   const nah=v&&e>v.e0&&e<v.e0+(v.nx-1)*v.de&&n>v.n0&&n<v.n0+(v.ny-1)*v.dn;
   pos.push(vz*(e-O.E0)/O.MS,(H(i,j)-O.H0-(nah?g.ab:q||vz>0?0:3))/O.MS,vz*(O.N0-n)/O.MS);nor.push(vz*x/l,1/l,-vz*z/l)}
  for(let j=0;j<g.ny-1;j++)for(let i=0;i<g.nx-1;i++){if(drin(i,j))continue;const a=b+j*g.nx+i,c=a+1,d=a+g.nx,f=d+1,ix=IX[(g.e0+(i+.5)*g.de>(vz<0?2736000:2645500)?1:0)+(g.n0+(j+.5)*g.dn>(vz<0?1190750:1249300)?2:0)];// Spiel-x zeigt nach Westen
   if(Math.abs(H(i,j)-H(i+1,j+1))<Math.abs(H(i+1,j)-H(i,j+1)))ix.push(a,c,f,a,f,d);else ix.push(a,c,d,c,f,d)}});
 const aP=new T.Float32BufferAttribute(pos,3),aN=new T.Float32BufferAttribute(nor,3);
 const m=new T.MeshStandardMaterial({color:'#ffffff',roughness:1,transparent:true,side:T.DoubleSide});m.onBeforeCompile=q=>{Object.assign(q.uniforms,FERN.u);
  q.vertexShader=q.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 fP,fN,fX,fZ;uniform vec4 fR,fA;uniform float fM;').replace('#include <begin_vertex>','#include <begin_vertex>\n{vec2 q=vec2(position.x*fA.x+position.z*fA.y+fA.z,-position.x*fA.y+position.z*fA.x+fA.w);float t=min(min(q.x-fR.x,fR.y-q.x),min(-q.y-fR.z,fR.w+q.y))+fM;if(fM>0.)transformed.y-=16.*smoothstep(0.,80.,t);}fP=position;fN=normal;fX=normalMatrix*vec3(1.,0.,0.);fZ=normalMatrix*vec3(0.,0.,1.);')
   // Tiefe ohne hintere Grenze: bis 2 km wie die Kamera des Spiels, dahinter gestaucht
   .replace('#include <fog_vertex>','#include <fog_vertex>\n{float w=gl_Position.w;if(w>0.)gl_Position.z=w*(w<2000.?1.00014-.6/w:1.-.32/w);}');
  q.fragmentShader=q.fragmentShader.replace('#include <common>',`#include <common>
varying vec3 fP,fN,fX,fZ;uniform vec4 fR,fA;uniform float fO,fL;uniform vec3 fV[12];float fS;
float fh(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.y);}
float fn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(fh(i),fh(i+vec2(1,0)),f.x),mix(fh(i+vec2(0,1)),fh(i+vec2(1,1)),f.x),f.y);}
float fr(vec2 p){float s=0.,k=.55;for(int i=0;i<4;i++){float v=1.-abs(fn(p)*2.-1.);s+=v*v*k;k*=.5;p=mat2(1.62,1.22,-1.22,1.62)*p+3.7;}return s;}`)
  .replace('#include <color_fragment>',`#include <color_fragment>
{vec2 fQ=vec2(fP.x*fA.x+fP.z*fA.y+fA.z,-fP.x*fA.y+fP.z*fA.x+fA.w);if(fQ.x>fR.x&&fQ.x<fR.y&&-fQ.y>fR.z&&-fQ.y<fR.w)discard;
float D=length(vViewPosition),mu=${O.H0.toFixed(1)}+${O.MS.toFixed(1)}*fP.y,ny=normalize(fN).y,n1=fr(fP.xz*.011),n2=fn(fP.xz*.045+7.),n3=fn(fP.xz*.0042+3.);
float st=fP.y+fn(fP.xz*.02)*22.,ba=fn(vec2(st*.07,2.))*.6+fn(vec2(st*.23,9.))*.4;
vec3 fe=mix(vec3(.17,.17,.19),vec3(.4,.375,.35),ba)*(.6+.55*n1);
fS=smoothstep(.56,.72,ny+(n1-.45)*.34+(n2-.5)*.14);
vec3 c=mix(fe,vec3(.93,.95,.99)*(.95+.06*n1),fS);
// Wald bis rund 1950 m, mit Lichtungen, an sehr steilen Wänden keiner
float wg=1950.+(n3-.5)*320.+(n2-.5)*120.,wa=(1.-smoothstep(wg-110.,wg+40.,mu))*smoothstep(.44,.56,fn(fP.xz*.009+11.)*.55+n2*.2+(1.-ny)*.85+.14)*smoothstep(.45,.6,ny)*smoothstep(.0,.35,(1.-ny)*6.+smoothstep(590.,760.,mu)+(n2-.62)*2.);
float n4=fn(fP.xz*.16)*(1.-smoothstep(1500.,6000.,D));c=mix(c,vec3(.045,.07,.055)*(.55+.7*n2+.9*n4),wa*(.95-.18*n4));
// Felder und Hecken im Talboden, dazwischen der Rhein
float tb=(1.-smoothstep(760.,900.,mu))*(1.-wa);c*=1.-tb*(.1+.22*step(.55,fn(floor(fP.xz*.018)+.5))*fn(fP.xz*.05)+.3*smoothstep(.62,.7,fn(fP.xz*.05+31.)));fS*=1.-wa;${O.so?FERNS:''}diffuseColor.rgb=c;diffuseColor.a=mix(1.,fO,smoothstep(-10.,90.,fP.y-cameraPosition.y));}`)
  .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
{float D=length(vViewPosition),e=clamp(D*.004,2.,30.),k=24.*(1.-.86*fS)*(1.-smoothstep(3000.,14000.,D)*.6);vec2 q=fP.xz*.011;float h0=fr(q);normal=normalize(normal*sign(dot(normal,fX)+2.)-((fr(q+vec2(e*.011,0.))-h0)*normalize(fX)+(fr(q+vec2(0.,e*.011))-h0)*normalize(fZ))*k/e);}`)
  .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
if(fL>.01){float v=0.;for(int i=0;i<12;i++){float d=length(fP.xz-fV[i].xy)/fV[i].z;v=max(v,1.-d);}if(v>0.){vec2 q=fP.xz/18.,c=floor(q),f=fract(q)-.5;float l=step(1.-v*.55,fh(c+3.))*smoothstep(.34,.08,length(f));totalEmissiveRadiance+=vec3(1.,.72,.36)*fL*(l*4.5+v*v*.5);}}`)
  // Dunst: wie der Nebel des Spiels in der Nähe, danach nur langsam dichter, unten im Tal mehr als oben
  .replace('#include <fog_fragment>',`{float D=vFogDepth,h=max(0.,D-250.),t=1.-exp(-h/(${O.so?'14000.':'8200.'}+max(0.,fP.y-300.)*14.));gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,max(clamp(t*.84+.06*smoothstep(100.,900.,D),0.,1.),1.-fO));}`)};
 m.customProgramCacheKey=()=>'fern11'+ort;
 // vier Viertel, damit wegfällt, was hinter der Kamera liegt
 const Gr=new T.Group();for(const ix of IX){const G=new T.BufferGeometry();G.setAttribute('position',aP);G.setAttribute('normal',aN);G.setIndex(ix);let a=[1e9,1e9,1e9],b=[-1e9,-1e9,-1e9];for(const i of ix)for(let k=0;k<3;k++){const v=pos[i*3+k];if(v<a[k])a[k]=v;if(v>b[k])b[k]=v}G.boundingBox=new T.Box3(new T.Vector3(...a),new T.Vector3(...b));G.boundingSphere=G.boundingBox.getBoundingSphere(new T.Sphere());const n=new T.Mesh(G,m);n.renderOrder=-4;Gr.add(n)}return Gr}
function fernLaax(){const ort=OFFEN.an?(WE==='laax'||WE==='olaaxf'?'laax':WE==='obeton'?'aarau':''):WE==='aare'?'aarau':'';FERN.an=!!ort;if(!ort){if(FERN.m)FERN.m.visible=false;return}
 if(FERN.ort!==ort){if(FERN.m){world.remove(FERN.m);for(const m of FERN.m.children)m.geometry.dispose();FERN.m.children[0].material.dispose()}FERN.u.fV.value=FERNO[ort].V();FERN.m=fernNetz(ort);FERN.ort=ort}
 if(FERN.m.parent!==world)world.add(FERN.m);P.rg.visible=false;const U=FERN.u,M=FERN.m;
 const q=WETTER.w,g=Math.max(q.f*.95,q.n*.8,q.w*.6);U.fO.value=klem(1-g*1.7,0,1);M.visible=true;U.fL.value=P.nacht>.02?P.nacht:0;
 const lage=(w,x,y,z)=>{M.rotation.y=w;M.position.set(x,y,z);U.fA.value.set(Math.cos(w),Math.sin(w),x,z)};
 if(ort==='laax'){lage(0,0,0,0);U.fM.value=0;const W=OFFEN.W,N=Math.max(1,(W.kacheln||2)-(QL.lv>=3?1:0)),kd=Math.floor(OFFEN.pd/CL),kx=Math.floor(OFFEN.px/CL);U.fR.value.set((kx-N)*CL+5,(kx+N+1)*CL-5,(kd-N)*CL+5,(kd+N+1)*CL-5);return}
 const O=FERNO.aarau;
 // Betonoase: x nach Westen, d nach Süden, Mitte (0, 82) = 2647064 / 1249264, Boden rund 382 m
 if(OFFEN.an){lage(Math.PI,2647064-O.E0,-382.6,-82-(1249264-O.N0));U.fM.value=130;U.fR.value.set(-125,87,18,192);return}
 // Aare: die Welt ist entlang des Flusses gestreckt. Das Umland dreht mit, damit es an jeder Stelle in der richtigen Richtung steht
 const dk=klem(-cam.position.z,-150,3050),u=klem((AL-dk+150)/50,0,ACHSE.length-1.001),i=Math.floor(u),f=u-i,a=ACHSE[i],b=ACHSE[i+1],m=k=>a[k]+(b[k]-a[k])*f,h=m(2),tx=Math.sin(h),ty=Math.cos(h),w=Math.atan2(-tx,-ty),X=m(0)-O.E0,Z=O.N0-m(1),c=Math.cos(w),n=Math.sin(w),H=370.5-5.9*glatt((KW+30-dk)/60);
 lage(w,-(X*c+Z*n),grundY(dk)-H,-dk-(-X*n+Z*c));U.fM.value=170;U.fR.value.set(170-FERNX,FERNX-170,55,AL+FERNZ-170)}
const FERNX=345,FERNZ=600,FERNR=()=>!OFFEN.an&&WE==='aare'||OFFEN.an&&WE==='obeton'; // hier endet das gebaute Land: der Rand fällt ab, das echte Umland schliesst an

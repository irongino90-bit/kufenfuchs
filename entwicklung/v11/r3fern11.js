// ===== Variante 11, Runde 17: das echte Panorama von Laax. Statt einer erfundenen Bergkette steht das wirkliche Gelände bis 28 km rundherum am richtigen Platz im Spiel (Höhen © swisstopo). Vier Netze, ein Material =====
const FERN={m:null,ort:'',u:{fA:{value:new T.Vector4(1,0,0,0)},fR:{value:new T.Vector4()},fM:{value:0},fK:{value:new T.Vector4()},fY:{value:0},fO:{value:1},fB:{value:null},fBa:{value:0},fW2:{value:null},fWa:{value:0},fL:{value:0},fV:{value:[]}}};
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
// Weitere Orte (Runde 21): Höhen liegen in fern/<ort>.bin. E1/N1 = Punkt in LV95 am Weltpunkt x1/d1, ux = Richtung der x-Achse (Ost, Nord), see = Wasserspiegel
for(const [ort,o] of Object.entries({
 bremgarten:{E0:2668144,N0:1245403,MS:1,H0:364.2,E1:2668144.5,N1:1245403,x1:0,d1:38,ux:[.6,.8],g:[80,250],V:[[2668100,1244800,600],[2669300,1244300,500],[2663500,1245200,1000],[2671500,1244800,700],[2671200,1246300,600],[2666300,1247100,500],[2663000,1252300,700],[2672800,1251000,1200],[2667800,1242600,400],[2670700,1242000,500],[2661300,1244300,800],[2672700,1246800,600]]},
 zuerich:{E0:2681640,N0:1248800,MS:1,H0:404.6,E1:2681637.2,N1:1248787.4,x1:0,d1:30.3,ux:[.94277,-.33344],g:[80,250],see:405.9,seeN:1246900,V:[[2683200,1247800,2500],[2683600,1251900,1500],[2678600,1249000,1500],[2681000,1246800,1400],[2680000,1250700,1000],[2675500,1250100,1100],[2685800,1244400,900],[2682400,1244000,1000],[2686300,1251000,1100],[2680300,1253000,1100],[2677300,1254200,1100],[2683300,1241900,800]]},
 estavayer:{E0:2554860,N0:1189900,MS:1,H0:429.75,E1:2554860,N1:1189597,x1:0,d1:0,ux:[1,0],g:[100,275],see:429.2,V:[[2555300,1188900,700],[2553000,1187700,300],[2550900,1185600,400],[2546800,1183300,600],[2539600,1184700,600],[2545700,1189200,400],[2549700,1193900,500],[2553000,1197900,500],[2555400,1200300,700],[2561300,1204700,1600],[2562000,1185600,1000],[2539000,1181000,1500]]},
 niederbipp:{E0:2620890,N0:1235800,MS:1/1.4,H0:456,E1:2620890,N1:1235680,x1:0,d1:40,ux:[1,0],g:[80,250],V:[[2619800,1235300,800],[2621500,1238000,900],[2616500,1231800,700],[2617500,1234600,500],[2623900,1236700,600],[2627400,1234500,600],[2619500,1240900,800],[2626500,1229300,1200],[2624700,1232500,700],[2622000,1231600,400],[2615300,1233800,600],[2626700,1241100,700]]}})){const l=o.V;FERNO[ort]=Object.assign(o,{so:1,bin:1,V:()=>l.map(v=>new T.Vector3((v[0]-o.E0)/o.MS,(o.N0-v[1])/o.MS,v[2]/o.MS))})}
const FERNW={laax:'laax',olaaxf:'laax',obeton:'aarau',osurf1:'bremgarten',osurf3:'zuerich',oesta:'estavayer',obipp:'niederbipp'},fernOrt=()=>OFFEN.an?FERNW[WE]||'':WE==='aare'?'aarau':'';
// Holt die Höhen eines Orts. Klappt es nicht, kommt das alte Umland zurück
function fernHol(ort){const O=FERNO[ort];if(!O||!O.bin||O.d||O.lauf)return;O.lauf=1;fetch('fern/'+ort+'.bin?v='+encodeURIComponent(window.STAND||'')).then(r=>{if(!r.ok)throw r.status;return r.arrayBuffer()}).then(b=>{const h=new Uint16Array(b),n=161;O.d=O.g.map((d,i)=>({e0:Math.round(O.E0-80*d),n0:Math.round(O.N0-80*d),de:d,dn:d,nx:n,ny:n,k:.1,h:h.subarray(i*n*n,(i+1)*n*n)}))}).catch(e=>{O.lauf=0;O.weg=1;if(fernOrt()===ort&&P.fest)P.fest.add(fernBau())})}
const fernLeer=()=>{const o=fernOrt();if(!o||WE==='aare')return false;fernHol(o);return !FERNO[o].weg};
function fernNetz(ort,grob){const O=FERNO[ort],vz=ort==='laax'?-1:1;const D=LAAXDEM,pos=[],nor=[],IX=[[],[],[],[]];const R=ort==='laax'&&!grob?[{e0:D.e0,n0:D.n0,de:D.de,dn:D.dn,nx:D.nx,ny:D.ny,h:D.h,k:.1,ab:3}]:[];
 if(O.bin)for(const g of O.d)R.push(Object.assign({},g,{ab:R.length?40:14}));else for(const g of ort==='laax'?FERND:FERNA){const b=atob(g.s),h=new Uint16Array(b.length/2);for(let i=0;i<h.length;i++)h[i]=b.charCodeAt(2*i)|b.charCodeAt(2*i+1)<<8;R.push(Object.assign({},g,{h,ab:R.length<2&&!grob?14:40}))}
 R.forEach((g,q)=>{const v=R[q-1],b=pos.length/3,H=(i,j)=>g.h[Math.max(0,Math.min(g.ny-1,j))*g.nx+Math.max(0,Math.min(g.nx-1,i))]*g.k;
  // Loch für das feinere Raster, eine Zelle Überlappung
  const drin=(i,j)=>{if(!v)return false;const e=g.e0+i*g.de,n=g.n0+j*g.dn;return e>=v.e0+g.de*.2&&e+g.de<=v.e0+(v.nx-1)*v.de-g.de*.2&&n>=v.n0+g.dn*.2&&n+g.dn<=v.n0+(v.ny-1)*v.dn-g.dn*.2};
  for(let j=0;j<g.ny;j++)for(let i=0;i<g.nx;i++){const e=g.e0+i*g.de,n=g.n0+j*g.dn,x=(H(i-1,j)-H(i+1,j))/(2*g.de),z=(H(i,j+1)-H(i,j-1))/(2*g.dn),l=Math.hypot(x,1,z);
   const nah=v&&e>v.e0&&e<v.e0+(v.nx-1)*v.de&&n>v.n0&&n<v.n0+(v.ny-1)*v.dn;
   pos.push(vz*(e-O.E0)/O.MS,(H(i,j)-O.H0-(nah?g.ab:q||vz>0?0:3))/O.MS,vz*(O.N0-n)/O.MS);nor.push(vz*x/l,1/l,-vz*z/l)}
  for(let j=0;j<g.ny-1;j++)for(let i=0;i<g.nx-1;i++){if(drin(i,j))continue;const a=b+j*g.nx+i,c=a+1,d=a+g.nx,f=d+1,ix=IX[(g.e0+(i+.5)*g.de>(vz<0?2736000:O.E0)?1:0)+(g.n0+(j+.5)*g.dn>(vz<0?1190750:O.N0)?2:0)];// Spiel-x zeigt nach Westen
   if(Math.abs(H(i,j)-H(i+1,j+1))<Math.abs(H(i+1,j)-H(i,j+1)))ix.push(a,c,f,a,f,d);else ix.push(a,c,d,c,f,d)}});
 const aP=new T.Float32BufferAttribute(pos,3),aN=new T.Float32BufferAttribute(nor,3);
 const m=new T.MeshStandardMaterial({color:'#ffffff',roughness:1,transparent:true,side:T.DoubleSide});m.onBeforeCompile=q=>{Object.assign(q.uniforms,FERN.u);
  q.vertexShader=q.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 fP,fN,fX,fZ;uniform vec4 fR,fA,fK;uniform float fM,fY;').replace('#include <begin_vertex>','#include <begin_vertex>\n{vec2 q=vec2(position.x*fA.x+position.z*fA.y+fA.z,-position.x*fA.y+position.z*fA.x+fA.w);float t=min(min(q.x-fR.x,fR.y-q.x),min(-q.y-fR.z,fR.w+q.y))+fM;if(fM>0.)transformed.y-=16.*smoothstep(0.,80.,t);if(fK.w>0.){float l=length(position.xz-fK.xy),t=smoothstep(fK.z,fK.w,l);transformed.y=mix(min(transformed.y,fY-l*.55),transformed.y,t);}}fP=position;fN=normal;fX=normalMatrix*vec3(1.,0.,0.);fZ=normalMatrix*vec3(0.,0.,1.);')
   // Tiefe ohne hintere Grenze: bis 2 km wie die Kamera des Spiels, dahinter gestaucht
   .replace('#include <fog_vertex>','#include <fog_vertex>\n{float w=gl_Position.w;if(w>0.)gl_Position.z=w*(w<2000.?1.00014-.6/w:1.-.32/w);}');
  q.fragmentShader=q.fragmentShader.replace('#include <common>',`#include <common>
varying vec3 fP,fN,fX,fZ;uniform vec4 fR,fA;uniform float fO,fL,fBa,fWa;uniform sampler2D fW2;uniform sampler2D fB;uniform vec3 fV[12];float fS;float fW=0.,fE=1.;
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
${ort==='laax'&&!grob?`vec3 um=vec3(0.);float ua=0.;if(fWa>.5){vec2 bu=vec2((5500.-2.*fP.x)/12000.,(13100.+2.*fP.z)/13600.);vec2 bi=min(bu,1.-bu);ua=smoothstep(0.,.012,min(bi.x,bi.y));if(ua>0.){um=texture2D(fW2,bu).rgb;wa=mix(wa,smoothstep(.3,.6,um.r+(n2-.5)*.3)*(.88+.12*n3),ua);um*=ua;fE=1.-ua;}}`:''}float n4=fn(fP.xz*.16)*(1.-smoothstep(1500.,6000.,D));c=mix(c,vec3(.045,.07,.055)*(.55+.7*n2+.9*n4),wa*(.95-.18*n4));
// Felder und Hecken im Talboden, dazwischen der Rhein
float tb=(1.-smoothstep(760.,900.,mu))*(1.-wa);c*=1.-tb*(.1+.22*step(.55,fn(floor(fP.xz*.018)+.5))*fn(fP.xz*.05)+.3*smoothstep(.62,.7,fn(fP.xz*.05+31.)));fS*=1.-wa;${ort==='laax'&&!grob?`c=mix(c,vec3(.27,.275,.29),smoothstep(.22,.6,um.g)*.85);{float wz=smoothstep(.45,.75,um.b);c=mix(c,vec3(.07,.14,.16),wz);fW=wz;}`:''}${O.so?FERNS:''}${O.see?`if(mu<${(O.see+.35).toFixed(2)}&&mu>${(O.see-.5).toFixed(2)}&&fP.y+${((O.H0-O.see)/O.MS).toFixed(2)}<.5&&ny>.9995${O.seeN?`&&fP.z>${((O.N0-O.seeN)/O.MS).toFixed(1)}`:''}){c=vec3(.045,.115,.155)*(.9+.2*n3);fS=1.1;fW=1.;}`:''}${BILDK[ort]?`if(fBa>.5){vec2 bu=vec2((fP.x*${O.MS.toFixed(5)}+${(O.E0-BILDK[ort][0]).toFixed(1)})/${BILDK[ort][2]}.,(${(O.N0-BILDK[ort][1]).toFixed(1)}-fP.z*${O.MS.toFixed(5)})/${BILDK[ort][3]}.);if(bu.x>0.&&bu.x<1.&&bu.y>0.&&bu.y<1.){vec4 b=texture2D(fB,bu);b.a*=1.-fW;float wd=1.-smoothstep(.035,.075,b.g),wb=smoothstep(.02,.08,b.b-b.g*.9)*step(b.r,b.g*.5);c=mix(c,b.rgb*mix(.86+.2*n2,.55+.5*n1+.5*n4,wd),b.a);fS=mix(fS,mix(1.06,.45,wd),b.a);fW=max(fW,wb*b.a);fE=1.-b.a;}}`:''}diffuseColor.rgb=c;diffuseColor.a=mix(1.,fO,smoothstep(-10.,90.,fP.y-cameraPosition.y));}`)
  .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
{float D=length(vViewPosition),e=clamp(D*.004,2.,30.),k=24.*(1.-.86*fS)*(1.-smoothstep(3000.,14000.,D)*.6);vec2 q=fP.xz*.011;float h0=fr(q);normal=normalize(normal*sign(dot(normal,fX)+2.)-((fr(q+vec2(e*.011,0.))-h0)*normalize(fX)+(fr(q+vec2(0.,e*.011))-h0)*normalize(fZ))*k/e);}`)
  .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.16,fW);')
  .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
if(fL>.01){float v=0.;for(int i=0;i<12;i++){float d=length(fP.xz-fV[i].xy)/fV[i].z;v=max(v,1.-d);}if(v>0.){vec2 q=fP.xz/18.,c=floor(q),f=fract(q)-.5;float l=step(1.-v*.55,fh(c+3.))*smoothstep(.34,.08,length(f));totalEmissiveRadiance+=vec3(1.,.72,.36)*fL*(l*4.5*fE+v*v*mix(.12,.5,fE));}}`)
  // Dunst: wie der Nebel des Spiels in der Nähe, danach nur langsam dichter, unten im Tal mehr als oben
  .replace('#include <fog_fragment>',`{float D=vFogDepth,h=max(0.,D-250.),t=1.-exp(-h/(${O.so?'14000.':'8200.'}+max(0.,fP.y-300.)*14.));gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,max(clamp(t*.84+.06*smoothstep(100.,900.,D),0.,1.),1.-fO));}`)};
 m.customProgramCacheKey=()=>'fern11'+ort+(grob?'g':'');
 // vier Viertel, damit wegfällt, was hinter der Kamera liegt
 const Gr=new T.Group();for(const ix of IX){const G=new T.BufferGeometry();G.setAttribute('position',aP);G.setAttribute('normal',aN);G.setIndex(ix);let a=[1e9,1e9,1e9],b=[-1e9,-1e9,-1e9];for(const i of ix)for(let k=0;k<3;k++){const v=pos[i*3+k];if(v<a[k])a[k]=v;if(v>b[k])b[k]=v}G.boundingBox=new T.Box3(new T.Vector3(...a),new T.Vector3(...b));G.boundingSphere=G.boundingBox.getBoundingSphere(new T.Sphere());const n=new T.Mesh(G,m);n.renderOrder=-4;Gr.add(n)}return Gr}
// Runde 22: Horizont der erfundenen Schneewelten. Statt gezackter Ketten stehen dort echte Bündner und Glarner Alpen (dasselbe Netz wie in Laax, 28 km), je Welt von einem anderen Punkt aus und gedreht, 1,25-mal überhöht. Punkt in LV95, Meereshöhe des Betrachters, Drehung in Grad
const ALPEN={schnee:[2734800,1196900,2550,200],oshred:[2727500,1191500,2600,75],okar:[2739900,1196200,2500,310],spitz:[2729200,1195800,2650,150],horn:[2742800,1194800,2500,255],linie:[2726500,1196800,2500,20],kar:[2737300,1199600,2450,115],form:[2731600,1200300,2350,345],arena:[2744500,1191400,2300,60],mond:[2733600,1193900,2750,285],welle:[2736500,1174500,2350,0],kurve:[2728500,1176000,2300,335],zwerg:[2743900,1177200,2300,30],wild:[2724800,1190200,2550,235]},ALR=1050,alpen=()=>!SK&&!WA()?ALPEN[WE]:null;
function alpenBild(a){if(FERN.ort!=='alpen'){if(FERN.m){world.remove(FERN.m);for(const m of FERN.m.children)if(m.geometry)m.geometry.dispose();FERN.m.children[0].material.dispose()}FERN.u.fV.value=FERNO.laax.V();FERN.m=fernNetz('laax',1);FERN.ort='alpen'}
 const M=FERN.m,U=FERN.u,sy=1.4;if(M.parent!==world)world.add(M);P.rg.visible=false;M.visible=true;const q=WETTER.w,g=Math.max(q.f*.95,q.n*.8,q.w*.6);U.fO.value=klem(1-g*1.7,0,1);U.fL.value=P.nacht>.02?P.nacht:0;
 const [x,d]=OFFEN.an?OFFEN.v2r(cam.position.x,-cam.position.z):[cam.position.x,-cam.position.z],w=a[3]*Math.PI/180,c=Math.cos(w),n=Math.sin(w),X=(2736000-a[0])/2,Z=-(1195000-a[1])/2,h=a[2]+420*klem(1-d/4200,0,1);
 M.scale.y=sy;M.rotation.y=w;M.position.set(x-(X*c+Z*n),cam.position.y-(h-995)/2*sy,-d-(-X*n+Z*c));U.fA.value.set(c,n,M.position.x,M.position.z);U.fM.value=0;U.fR.value.set(x-ALR,x+ALR,d-ALR,d+ALR);U.fK.value.set(X,Z,ALR*1.1,ALR*2.6);U.fY.value=(h-995)/2}
function fernLaax(){umFrei(fernOrt());{const b=UML.bild[fernOrt()];FERN.u.fB.value=b||null;FERN.u.fBa.value=b?1:0}UML.u.uOa.value=0;ULX.u.uLa.value=0;UML.u.uNa.value=0;if(UML.gn)UML.gn.visible=false;{const a=alpen();if(a){FERN.an=true;alpenBild(a);return}FERN.u.fK.value.w=0;if(FERN.m)FERN.m.scale.y=1}let ort=fernOrt();if(ort&&FERNO[ort].bin&&!FERNO[ort].d){fernHol(ort);ort=''}FERN.an=!!ort;if(!ort){if(FERN.m)FERN.m.visible=false;return}
 if(FERN.ort!==ort){if(FERN.m){world.remove(FERN.m);for(const m of FERN.m.children)if(m.geometry)m.geometry.dispose();FERN.m.children[0].material.dispose()}FERN.u.fV.value=FERNO[ort].V();FERN.m=fernNetz(ort);FERN.ort=ort}
 if(FERN.m.parent!==world)world.add(FERN.m);P.rg.visible=false;const U=FERN.u,M=FERN.m;
 const q=WETTER.w,g=Math.max(q.f*.95,q.n*.8,q.w*.6);U.fO.value=klem(1-g*1.7,0,1);M.visible=true;U.fL.value=P.nacht>.02?P.nacht:0;
 const lage=(w,x,y,z)=>{M.rotation.y=w;M.position.set(x,y,z);U.fA.value.set(Math.cos(w),Math.sin(w),x,z)};
 if(ort==='laax'){lage(0,0,0,0);U.fM.value=0;const W=OFFEN.W,N=Math.max(1,(W.kacheln||2)-(QL.lv>=3?1:0)),kd=Math.floor(OFFEN.pd/CL),kx=Math.floor(OFFEN.px/CL);U.fR.value.set((kx-N)*CL+5,(kx+N+1)*CL-5,(kd-N)*CL+5,(kd+N+1)*CL-5);umlandLaax();return}
 const O=FERNO.aarau;
 if(ort!=='laax'&&FERNO[ort].bin){const o=FERNO[ort],[c,q]=o.ux,s=-q,w=Math.atan2(s,c),X=(o.E1-o.E0)/o.MS,Z=(o.N0-o.N1)/o.MS;lage(w,o.x1-(X*c+Z*s),0,-o.d1-(-X*s+Z*c));
  // Loch: wo Kacheln liegen (nur innerhalb von Grenze und Saum gibt es welche)
  const W=OFFEN.W,N=Math.max(1,(W.kacheln||2)-(QL.lv>=3?1:0)),kd=Math.floor(OFFEN.pd/CL),kx=Math.floor(OFFEN.px/CL),G=W.grenze,sm=W.saum||60,f=v=>Math.floor(v/CL),m=70;U.fM.value=m-6;
  ortUmland(ort,o);if(WE==='osurf3')U.fR.value.set(-230,230,-190,270);else U.fR.value.set(Math.max(kx-N,f(G[0]-sm))*CL+m,(Math.min(kx+N,f(G[1]+sm))+1)*CL-m,Math.max(kd-N,f(G[2]-sm))*CL+m,(Math.min(kd+N,f(G[3]+sm))+1)*CL-m);return}
 // Betonoase: x nach Westen, d nach Süden, Mitte (0, 82) = 2647064 / 1249264, Boden rund 382 m
 if(OFFEN.an){lage(Math.PI,2647064-O.E0,-382.6,-82-(1249264-O.N0));U.fM.value=130;U.fR.value.set(-370,370,-250,410);umland(0);return}
 // Aare: die Welt ist entlang des Flusses gestreckt. Das Umland dreht mit, damit es an jeder Stelle in der richtigen Richtung steht
 const dk=klem(-cam.position.z,-150,3050),u=klem((AL-dk+150)/50,0,ACHSE.length-1.001),i=Math.floor(u),f=u-i,a=ACHSE[i],b=ACHSE[i+1],m=k=>a[k]+(b[k]-a[k])*f,h=m(2),tx=Math.sin(h),ty=Math.cos(h),w=Math.atan2(-tx,-ty),X=m(0)-O.E0,Z=O.N0-m(1),c=Math.cos(w),n=Math.sin(w),H=370.5-5.9*glatt((KW+30-dk)/60);
 lage(w,-(X*c+Z*n),grundY(dk)-H,-dk-(-X*n+Z*c));U.fM.value=170;U.fR.value.set(170-FERNX,FERNX-170,55,AL+FERNZ-170);umland(1)}
// Ausschnitt der Bodenbilder in LV95: Westrand, Südrand, Breite, Höhe
const BILDK={aarau:[2643340,1247810,4220,2870],bremgarten:[2666394,1243653,3500,3500],zuerich:[2679637,1246787,4000,4000],estavayer:[2552960,1187697,3800,3800],niederbipp:[2618990,1233780,3800,3800]};
const FERNX=345,FERNZ=600,FERNR=()=>!OFFEN.an&&WE==='aare'; // hier endet das gebaute Land: der Rand fällt ab, das echte Umland schliesst an

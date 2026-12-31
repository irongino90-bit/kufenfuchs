// ===== Variante 11, Runde 41: Bild der Jahreszeiten (Logik jahr11.js). Im Sommer bleibt jeder Stoff unberührt. Sonst bekommen die Stoffe mit userData.jahr einen Zusatz, der Farbe und Schnee je Bildpunkt rechnet =====
const JU={uJ:{value:0}},JZ={t:0,b:'',j:0,m:new Set(),kahl:null,blatt:null};
const JGL=`varying vec3 vJW;varying float vJO;uniform float uJ;float jh(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.y);}
float jn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(jh(i),jh(i+vec2(1,0)),f.x),mix(jh(i+vec2(0,1)),jh(i+vec2(1,1)),f.x),f.y);}
`;
function jahrStoff(m,art){if(JZ.m.has(m))return;JZ.m.add(m);const v=m.onBeforeCompile,k=m.customProgramCacheKey();
 const laub=art==='laub'||art==='kugel'||art==='fernbaum',fern=art==='fern',C={
 // Wiese und Belag am Boden
 boden:`float wi=smoothstep(.02,.12,(c.g-max(c.r,c.b))/(c.g+.01));vec2 p=vJW.xz;float n=jn(p*.23)*.6+jn(p*1.1)*.4,jd=length(vViewPosition);
 if(uJ<1.5){c=mix(c,c*vec3(.92,1.2,.72),wi);vec2 z=p/.42,zi=floor(z);float h=jh(zi+3.);if(h>.8&&jn(p*.09+7.)>.45){vec2 q=fract(z)-.5-.3*(vec2(jh(zi+1.),jh(zi+2.))-.5);float b=(1.-smoothstep(.07,.11,length(q)))*(1.-smoothstep(16.,34.,jd))*wi;c=mix(c,h>.93?vec3(.78,.74,.7):vec3(.8,.58,.06),b);}}
 else if(uJ<2.5){c=mix(c,c*vec3(1.42,.98,.66),wi*(.55+.45*n));}
 else{float s=wi*smoothstep(.1,.32,n+.12)+(1.-wi)*(.5*smoothstep(.63,.76,n)+.1*smoothstep(.3,.6,n));c=mix(c*(1.-.16*(1.-wi)),vec3(.8,.84,.92)*(.88+.14*jn(p*2.7)),s);js=s;}`,
 dach:`if(uJ>2.5&&hB>1.5){float n=jn(vJW.xz*.9)*.5+jn(vJW.xz*.21+4.)*.5;float s=smoothstep(.2,.42,n+.1)*(hB<2.5?.93:.97);c=mix(c,vec3(.8,.84,.92)*(.9+.12*jn(vJW.xz*3.)),s);js=s;}`,
 laub:`float l=dot(c,vec3(.35,.5,.15))/.09;if(uJ<1.5){c=mix(c*vec3(1.18,1.38,.8),vec3(.72,.5,.56)*(.55+.45*l),step(.72,vJO)*.8);}
 else if(uJ<2.5){vec3 f=vJO<.3?vec3(.42,.1,.025):vJO<.62?vec3(.5,.24,.03):vJO<.85?vec3(.52,.36,.05):vec3(.2,.19,.05);c=f*(.4+.62*l);}
 else{c=vec3(.13,.105,.085);}`,
 fern:`float wi=smoothstep(.02,.12,(c.g-max(c.r,c.b))/(c.g+.01)),hl=dot(c,vec3(.33)),up=smoothstep(.45,.7,inverseTransformDirection(normal,viewMatrix).y);float wd=wi*(1.-smoothstep(.05,.1,hl));
 if(uJ<1.5)c=mix(c,c*vec3(.98,1.16,.78),wi);else if(uJ<2.5)c=mix(c,c*mix(vec3(1.4,.98,.68),mix(vec3(3.4,1.3,.5),vec3(2.6,1.6,.5),jn(vJW.xz*.05)),wd*.8),wi);
 else{float n=jn(vJW.xz*.05)*.5+jn(vJW.xz*.33)*.5,di=step(c.b,c.r*.75)*step(c.g,c.r*.75);float s=up*max(wi*(1.-.5*wd),max(di*.9,.45*smoothstep(.4,.7,n)));s*=1.-step(c.r*1.28,c.b);c=mix(c,vec3(.78,.83,.92)*(.9+.12*n),s);js=s;}`,
 nadel:`if(uJ>2.5){float s=.72*smoothstep(.42,.62,jn(vJW.xz*1.7+vJW.y)*.6+jn(vJW.xy*2.3)*.4);c=mix(c,vec3(.78,.83,.9),s);js=s;}`,
 halm:`if(uJ<1.5)c*=vec3(.92,1.22,.75);else if(uJ<2.5)c*=vec3(1.5,1.02,.62);`,
 ding:`if(uJ>2.5){float up=smoothstep(.72,.9,inverseTransformDirection(normal,viewMatrix).y);float s=up*.9;c=mix(c,vec3(.8,.84,.92),s);js=s;}`};
 const tx=C[laub?'laub':art];m.onBeforeCompile=(q,rn)=>{v.call(m,q,rn);q.uniforms.uJ=JU.uJ;
  q.vertexShader=q.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vJW;varying float vJO;').replace('#include <project_vertex>','#include <project_vertex>\n{vec4 a=vec4(transformed,1.);vJO=0.;\n#ifdef USE_INSTANCING\na=instanceMatrix*a;vec2 o=floor((modelMatrix*instanceMatrix[3]).xz*4.);o=fract(o*vec2(.1031,.1030));o+=dot(o,o.yx+33.33);vJO=fract((o.x+o.y)*o.y);\n#endif\nvJW=(modelMatrix*a).xyz;}');
  q.fragmentShader=q.fragmentShader.replace('#include <common>','#include <common>\n'+JGL).replace('#include <lights_physical_fragment>',`{float js=0.;if(uJ>.5){vec3 c=diffuseColor.rgb;${tx}
 diffuseColor.rgb=c;roughnessFactor=mix(roughnessFactor,.82,js);}}\n#include <lights_physical_fragment>`);
  // Winter: ferne Kronen werden licht, statt als braune Kugel zu stehen
  if(art==='kugel'||art==='fernbaum')q.fragmentShader=q.fragmentShader.replace('#include <alphatest_fragment>','#include <alphatest_fragment>\nif(uJ>2.5&&jn(vJW.xy*4.5+vJW.z*3.1)>.42)discard;')};
 m.customProgramCacheKey=()=>'jahr'+art+k;m.needsUpdate=true}
// Kahle Zweige statt Blätter, gleiche Flächen
function kahlTex(){if(JZ.kahl)return JZ.kahl;const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d'),r=zz(1212);x.strokeStyle='#6b5a4c';x.lineCap='round';const ast=(a,b,w,l,d)=>{const X=a+Math.cos(w)*l,Y=b+Math.sin(w)*l;x.lineWidth=Math.max(2.6,d*2.1);x.beginPath();x.moveTo(a,b);x.lineTo(X,Y);x.stroke();if(d<1)return;const n=2+(r()<.45?1:0);for(let i=0;i<n;i++)ast(a+(X-a)*(.55+.45*r()),b+(Y-b)*(.55+.45*r()),w+(r()-.5)*1.7,l*(.62+.2*r()),d-1)};for(let i=0;i<7;i++)ast(256+(r()-.5)*150,300+(r()-.5)*150,i*.9+r()*.5,95,4);const B=JZ.blatt,t=new T.CanvasTexture(c);// kein clone: der teilt sich das Bild mit dem Original, dann blieben die Bäume auch im Sommer kahl
 for(const k of ['colorSpace','wrapS','wrapT','anisotropy','flipY','minFilter','magFilter','generateMipmaps','premultiplyAlpha'])t[k]=B[k];return JZ.kahl=t}
// Blumen am Wegrand gibt es nur im Frühling, Grashalme nicht im Winter
function jahrBild(){const j=JAHR.j();if(j!==JZ.j){JZ.j=JU.uJ.value=j;JZ.t=0;if(STREU)for(const a of STREU){a.w='';a.w2=''}}
 const lm=j||JZ.blatt?teile().laub().lm:null;if(lm){if(!JZ.blatt)JZ.blatt=lm.map;const t=j===3?kahlTex():JZ.blatt;if(lm.map!==t)lm.map=t}
 if(!j){if(JZ.s){JZ.s=0;world.traverse(o=>{if(o.isInstancedMesh&&o.material===schatM)o.castShadow=true})}return}
 const n=performance.now();if(JZ.b===BAU&&n-JZ.t<400)return;JZ.b=BAU;JZ.t=n;JZ.s=1;stadtM.userData.jahr='boden';lm.userData.jahr='laub';treeM.userData.jahr='kugel';if(HVM)HVM.userData.jahr='dach';if(SFM)SFM.userData.jahr='nadel';if(typeof fernS!=='undefined'&&fernS)fernS.userData.jahr='nadel';SMAT.matt.userData.jahr='ding';
 scene.traverse(o=>{if(!o.isMesh)return;const m=o.material;if(m===schatM)o.castShadow=j!==3;else if(m&&m.userData&&m.userData.jahr)jahrStoff(m,m.userData.jahr)})}
const jahrT=()=>({n:JZ.m.size,j:JU.uJ.value,kahl:!!JZ.kahl&&teile().laub().lm.map===JZ.kahl,eigen:!JZ.kahl||JZ.kahl.source!==JZ.blatt.source&&JZ.kahl.image!==JZ.blatt.image});
const jt=(m,a)=>{m.userData.jahr=a;return m};

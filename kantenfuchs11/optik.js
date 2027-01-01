// Kantenfuchs 9: Oberflächen und Bildnachbearbeitung. Alles wird im Browser gerechnet, es gibt keine Bilddateien.
import * as T from './three.module.min.js';
const RAUSCH=`
float o_h(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.y);}
float o_n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(o_h(i),o_h(i+vec2(1,0)),f.x),mix(o_h(i+vec2(0,1)),o_h(i+vec2(1,1)),f.x),f.y);}
float o_f(vec2 p){return o_n(p)*.55+o_n(p*2.3+7.)*.28+o_n(p*5.1+3.)*.17;}`;
// Höhe (für das Relief) und Farbfaktor je Material; p = Lage auf der Fläche in Metern, a = Achse der Fläche
const ART={
 beton:`h=o_f(p*9.)*.5+step(.93,o_n(p*31.))*-.6;f=vec3(.8+.34*o_f(p*.9)+.12*o_n(p*14.));f*=1.-.16*smoothstep(.55,.8,o_n(vec2(p.x*2.6,p.y*.35)));r=.06;st=.012;`,
 holz:`float b=floor(p.y*5.4),w=o_n(vec2(p.x*1.3+b*7.,p.y*44.));h=w*.8-smoothstep(.44,.5,abs(fract(p.y*5.4)-.5))*3.;f=vec3(.72+.4*w)*(.86+.28*o_h(vec2(b,3.)));f*=1.-.45*smoothstep(.45,.5,abs(fract(p.y*5.4)-.5))*(1.-smoothstep(.1,.5,fwidth(p.y*5.4)));st=.004;`,
 rinde:`float w=o_n(vec2(p.x*9.,p.y*1.6));h=w*2.;f=vec3(.62+.6*w)*(.85+.3*o_n(p*4.));st=.03;`,
 stein:`h=o_f(p*1.7)*3.+o_f(p*6.)*.9;f=vec3(.66+.55*o_f(p*2.6))*(.9+.2*o_n(p*17.));st=.09;`,
 stahl:`float w=o_n(vec2(p.x*3.,p.y*90.));h=w*.3;f=vec3(.86+.2*w);r=(w-.5)*.2;st=.0004;`,
 blech:`float w=o_f(p*vec2(1.6,.8));float ro=smoothstep(.6,.74,o_f(p*vec2(.9,2.2)+3.))*.75;h=ro*o_n(p*40.);f=mix(vec3(.84+.26*w),vec3(.55,.36,.25)*(.7+.6*o_n(p*22.)),ro);r=ro*.4;st=.006;`,
 wald:`float w=o_n(p*.11)*.5+o_n(p*.031+4.)*.8;float b=smoothstep(.5,.72,w)*(.6+.4*o_n(p*.45));h=0.;f=mix(vec3(1.05)*(.8+.4*o_f(p*.05)),vec3(.3,.42,.27)*(.6+.8*o_n(p*.32)),b);st=0.;`,
 schneewald:`float w=o_n(p*.10)*.5+o_n(p*.027+4.)*.8;float b=smoothstep(.62,.8,w)*step(.35,o_n(p*.3));h=0.;f=mix(vec3(.93+.12*o_f(p*.03)),vec3(.42,.5,.55)*(.6+.7*o_n(p*.32)),b*.7);st=0.;`,
 berg:`vec2 q=o_P.xy+o_P.z*vec2(.7,.25);float ny=normalize(o_N).y+(o_f(q*.011)-.5)*.75+(o_f(q*vec2(.05,.03))-.5)*.55;float fe=(1.-smoothstep(.5,.6,ny))*smoothstep(10.,190.,o_P.y);h=0.;f=mix(vec3(.97+.1*o_f(q*.02)),vec3(.36,.38,.47)*(.62+.75*o_f(q*vec2(.07,.16))),fe);st=0.;`,
 welle:`float w=sin(p.x*21.);h=w*.9;f=vec3(.9+.1*w)*(.82+.3*o_f(p*vec2(.5,.16)));r=.05;st=.03;`,
 ziegel:`vec2 q=vec2(p.x*3.4,p.y*2.6);q.x+=step(1.,mod(q.y,2.))*.5;vec2 c=fract(q);h=(1.-c.y)*1.4+sin(c.x*3.1416)*.9;f=vec3(.72+.5*o_h(floor(q)))*(1.-.45*smoothstep(.86,1.,c.y));st=.03;`,
 lack:`float w=o_n(p*3.);h=0.;f=vec3(.95+.08*w);r=smoothstep(.6,.8,o_f(p*1.4))*.25;st=.001;`,
 strick:`vec2 q=vec2(atan(p.x,.12+p.y*0.)*30.,p.y*70.);h=abs(sin(p.x*110.+p.y*0.))*1.2+.4*sin(p.y*260.);f=vec3(.8+.25*abs(sin(p.x*110.)));st=.004;`,
 fell:`h=o_n(p*60.)*.5+o_n(p*23.);f=vec3(.88+.22*o_n(p*34.));st=.006;`};
const zusatz=(m,art,uv)=>{const vor=m.onBeforeCompile;m.onBeforeCompile=(q,rn)=>{if(vor)vor.call(m,q,rn);
  q.vertexShader=q.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 o_P,o_N;'+(uv?'varying vec2 o_U;':'')).replace('#include <begin_vertex>','#include <begin_vertex>\no_P=position;o_N=normal;'+(uv?'o_U=uv;':''));
  q.fragmentShader=q.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 o_P,o_N;'+(uv?'varying vec2 o_U;':'')+'float o_r=0.;vec3 o_g=vec3(0.);'+RAUSCH+`
void o_art(vec2 p,out float h,out vec3 f,out float r,out float st){h=0.;f=vec3(1.);r=0.;st=.01;${uv?`vec2 w=p*vec2(1.,1.);float af=1.-smoothstep(.25,.9,(fwidth(w.x)+fwidth(w.y))*380.);float k=sin((w.x+w.y)*380.)*af;h=k*.12+o_n(p*21.)*1.1+o_n(p*vec2(8.,14.))*2.;f=vec3(.9+.07*k+.16*o_n(p*vec2(7.,13.)));st=.0042;`:ART[art]}}`)
   .replace('#include <color_fragment>',`#include <color_fragment>
{vec3 n=abs(normalize(o_N));vec2 p=${uv?'o_U':'n.y>.7?o_P.xz:(n.x>n.z?o_P.zy:o_P.xy)'};float d=length(vViewPosition),na=1.-smoothstep(${uv?'9.,22.':'18.,60.'},d);float h,r,s,h2,h3,r2,s2;vec3 f,f2;o_art(p,h,f,r,s);diffuseColor.rgb*=${art==='wald'||art==='schneewald'||art==='berg'?'f':'mix(vec3(dot(f,vec3(.333))*.5+.5),f,.35+.65*na)'};o_r=r*na;
if(na>.02){vec2 e=vec2(${uv?'.006':'.02'},0.);o_art(p+e.xy,h2,f2,r2,s2);o_art(p+e.yx,h3,f2,r2,s2);vec3 X=normalize(dFdx(-vViewPosition)),Y=normalize(dFdy(-vViewPosition));vec2 px=dFdx(p),py=dFdy(p);vec2 gr=vec2(h2-h,h3-h)/e.x*s;o_g=(X*dot(gr,normalize(px+1e-6))+Y*dot(gr,normalize(py+1e-6)))*na;}}`)
   .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=clamp(roughnessFactor+o_r,.04,1.);')
   .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\nnormal=normalize(normal-o_g);')};
 m.customProgramCacheKey=()=>'o'+art+(uv?'u':'')+(m.userData.k||'');return m};
export const oberfl=zusatz;
// ---- Boden der Stadt: Gras, Asphalt, Pflaster, Beton ----
export const BU={uN:{value:0},uW:{value:0},uE:{value:0},uP:{value:0},uK:{value:0}};
export function stadtMat(){const m=new T.MeshStandardMaterial({color:'#ffffff',roughness:.92});
 m.onBeforeCompile=q=>{Object.assign(q.uniforms,BU);
  q.vertexShader=q.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 aB;varying vec4 vB;varying vec2 vQ;varying float vSt;').replace('#include <begin_vertex>','#include <begin_vertex>\nvB=aB;vQ=uv;vSt=normal.y;');
  q.fragmentShader=q.fragmentShader.replace('#include <common>','#include <common>\nvarying vec4 vB;varying vec2 vQ;varying float vSt;uniform float uN;uniform float uW;uniform float uE;uniform float uP;uniform float uK;float o_r=0.;vec3 o_g=vec3(0.);'+RAUSCH+`
// Runde 83: Risse aus gebrochenen Platten statt Kringeln. riss = Abstand zur nächsten Bruchkante in Metern
float riss(vec2 p,float g,float s){vec2 w=p+(vec2(o_n(p*1.7/g+s),o_n(p*1.7/g+s+9.))-.5)*g*.42+(vec2(o_n(p*11.+s),o_n(p*11.+s+5.))-.5)*.07;vec2 q=w/g,i=floor(q),f=fract(q);float a=9.,b=9.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 o=vec2(float(x),float(y)),c=i+o+s;vec2 e=o+.1+.8*vec2(o_h(c),o_h(c+17.3))-f;float l=dot(e,e);if(l<a){b=a;a=l;}else if(l<b)b=l;}return (sqrt(b)-sqrt(a))*g*.55;}
float hoch(vec2 p,vec4 b,float na){float h=0.,fw=fwidth(vQ.x)+fwidth(vQ.y),fs=uP>.5?1.-smoothstep(.02,.07,fw):1.,fg=uP>.5?1.-smoothstep(.02,.09,fw):1.;
 h+=b.y*(o_n(p*24.)*.0035+o_n(p*57.)*.0016);
 {vec2 c=p/(uP>.5?vec2(.24,.15):vec2(.42,.26));c.x+=step(1.,mod(c.y,2.))*.5;vec2 f=abs(fract(c)-.5);h+=b.z*fs*(uP>.5?.33:1.)*(.028*(1.-smoothstep(.36,.5,max(f.x,f.y)))+.01*o_h(floor(c)));}
 {vec2 f=abs(fract(p/3.6)-.5);h+=b.w*(-.005*step(uE,.5)*smoothstep(.492,.498,max(f.x,f.y))+o_n(p*17.)*.0016);}
 h+=b.x*fg*(o_n(p*7.)*.035+o_n(p*21.)*.04);return h;}`)
   .replace('#include <color_fragment>',`#include <color_fragment>
{vec2 p=vQ;float d=length(vViewPosition),na=1.-smoothstep(9.,42.,d),mi=1.-smoothstep(90.,260.,d);vec4 b=vB/max(.001,vB.x+vB.y+vB.z+vB.w);float gr=o_f(p*.33);b=mix(b,vec4(b.x>.5+.5*(gr-.5)?1.:0.,b.y,b.z,b.w),.6);b/=max(.001,b.x+b.y+b.z+b.w);
 float steil=1.-smoothstep(.72,.86,vSt);b=mix(b,vec4(0.,0.,0.,1.),steil*step(b.x,.5));
 vec3 as=vec3(.118,.122,.132)*(.78+.5*o_f(p*.21))+.05*(o_n(p*46.)-.5)*na;as=mix(as,vec3(.075,.077,.085),smoothstep(.66,.7,o_n(p*vec2(.16,.07)+9.))*.75);
 float fp=(fwidth(p.x)+fwidth(p.y))*.5,nr=1.-smoothstep(.012,.05,fp),fleck=0.;
 if(b.y>.02){as*=mix(vec3(1.5,1.46,1.4),vec3(.92,.95,1.),smoothstep(.3,.68,o_f(p*.047+61.)));
  // Splitt: helle und dunkle Körner, nur ganz nah
  float ko=1.-smoothstep(.003,.012,fp);if(ko>0.){float z=o_h(floor(p*92.)),z2=o_h(floor(p*41.)+3.);as*=1.+ko*(.5*step(.9,z)-.28*step(z,.2)+.3*step(.93,z2));}
  // Risse: grosse mit Teer vergossen, kleine offen und nur an müden Stellen
  float tg=smoothstep(.5,.56,o_n(p*.05+31.))*(1.-smoothstep(.06,.2,fp)),te=0.;if(tg>0.)te=(1.-smoothstep(.022,.03+fp,riss(p,5.2,3.)+.018*o_n(p*3.)))*tg;as=mix(as,vec3(.028,.029,.033),te*.85);fleck+=te*.9;
  float mu=smoothstep(.6,.72,o_n(p*.085+77.))*nr;if(mu>0.){float r2=riss(p,.62,11.);as*=1.-mu*.62*(1.-smoothstep(.003,.006+fp,r2));}
  // Ölflecken
  {vec2 zc=floor(p/5.5),zf=(fract(p/5.5)-.3-.4*vec2(o_h(zc+2.),o_h(zc+8.)))*5.5;float oe=step(.72,o_h(zc+19.))*(1.-smoothstep(.1,.42+.25*o_h(zc),length(zf)+.35*(o_n(p*4.)-.5)));as*=1.-.5*oe;fleck+=oe*.7;}
  // Belag geflickt: Rechteck mit Teernaht
  {vec2 q=p/vec2(11.3,7.9),zc=floor(q),f=abs(fract(q)-.5)*vec2(11.3,7.9),H=vec2(1.4+2.6*o_h(zc+4.),.7+1.6*o_h(zc+6.));float an=step(.8,o_h(zc+33.)),k=max(f.x-H.x,f.y-H.y);as=mix(as,as*vec3(.66,.68,.72),an*smoothstep(fp+.01,-fp,k)*mi);as*=1.-.55*an*(1.-smoothstep(.02,.035+fp,abs(k)))*mi;}}
 {float ax=abs(p.x),w=p.y<690.?17.+3.*sin(p.y/90.):15.;float ab=.6+.4*smoothstep(.25,.5,o_f(p*3.));float l=(1.-smoothstep(.07,.1,ax))*step(fract(p.y/9.),.42)+(1.-smoothstep(.06,.09,abs(ax-w+.55)));if(p.y>2260.)l=(1.-smoothstep(.09,.12,abs(ax-15.)))+(1.-smoothstep(.09,.12,abs(ax-34.)));as=mix(as,p.y>2260.?vec3(.62,.43,.08):vec3(.62,.62,.6),l*ab*step(uP,1.5)*mi*step(.5,b.y));}
 vec2 pz=uP>.5?vec2(.24,.15):vec2(.42,.26);vec2 c=p/pz;c.x+=step(1.,mod(c.y,2.))*.5;vec2 cf=abs(fract(c)-.5);float fu=smoothstep(.4,.49,max(cf.x,cf.y))*(1.-smoothstep(uP>.5?.08:.15,uP>.5?.36:.55,fwidth(c.x)+fwidth(p.y/pz.y)));vec3 pf=mix(vec3(.33,.29,.25),vec3(.44,.39,.33),mix(.5,o_h(floor(c)),na))*(.8+.4*o_f(p*.4));pf*=1.-(uP>.5?.34:.55)*fu*na;if(uP>.5){pf=mix(pf,pf*vec3(.82,.84,.9),smoothstep(.52,.66,o_f(p*.09+3.))*.7);vec2 pl=abs(fract(p/6.)-.5);float ba=smoothstep(.462,.47,max(pl.x,pl.y));pf=mix(pf,vec3(.47,.46,.44)*(.85+.25*o_n(p*3.)),ba*.8*mi);}
 vec3 be=vec3(.45,.455,.46)*(.76+.42*o_f(p*.17))*(.94+.1*o_n(p*9.));{vec2 f=abs(fract(p/3.6)-.5);float fb=1.-smoothstep(.004,.03,fwidth(p.x/3.6)+fwidth(p.y/3.6));be*=1.-.3*smoothstep(.4925,.4965,max(f.x,f.y))*fb;be*=1.-.22*smoothstep(.6,.75,o_n(vec2(p.x*1.4,p.y*.12)));}if(uE>.5){be=vec3(.36,.255,.165)*(.7+.55*o_f(p*.23))*(.9+.2*o_n(p*11.));be*=1.-.28*smoothstep(.5,.7,o_n(vec2(p.x*.8,p.y*2.6)));}
 if(uE<.5){be*=mix(.72,1.02,smoothstep(.3,.72,o_f(p*.055+21.)))*mix(vec3(1.),vec3(1.03,.985,.93),smoothstep(.4,.7,o_n(p*.05)));be*=1.-.2*smoothstep(.56,.74,o_f(p*.4+40.));float rs=abs(fract(p.x/2.9+.35*o_n(vec2(p.x*.2,p.y*.02)))-.5);be*=1.-.1*(1.-smoothstep(.03,.12,rs))*smoothstep(.35,.6,o_n(vec2(floor(p.x/2.9),p.y*.03)));}
 {if(b.w>.02&&uE<.5){float g=smoothstep(.58,.66,o_n(p*.06+2.))*(1.-smoothstep(.02,.09,fp));if(g>0.)be*=1.-.6*g*(1.-smoothstep(.0025,.005+fp,riss(p,4.3,23.)));
  // Schmutz an den Fugen, Poren, schwarze Rollenspuren, Rostfahnen
  vec2 f=abs(fract(p/3.6)-.5);be*=1.-.16*smoothstep(.44,.5,max(f.x,f.y))*smoothstep(.3,.6,o_n(p*1.3+5.))*mi;
  float ko=1.-smoothstep(.003,.011,fp);if(ko>0.)be*=1.-ko*(.3*step(.965,o_h(floor(p*46.)))-.1*step(.9,o_h(floor(p*83.))));
  float s1=o_n(vec2(dot(p,vec2(.94,.34))*7.,dot(p,vec2(-.34,.94))*.22)+3.),s2=o_n(vec2(dot(p,vec2(.5,-.866))*8.,dot(p,vec2(.866,.5))*.26)+41.),sm=max(smoothstep(.8,.87,s1),smoothstep(.82,.89,s2))*smoothstep(.42,.62,o_n(p*.14+15.))*(1.-smoothstep(.04,.16,fp));be*=1.-.34*sm;
  be=mix(be,be*vec3(1.14,.9,.7),.5*smoothstep(.72,.84,o_n(vec2(p.x*.9,p.y*.16)+71.)));}vec2 fl=floor(p/vec2(7.2,10.8)),ff=abs(fract(p/vec2(7.2,10.8))-.5);float h=o_h(fl+5.);be*=1.+(h-.5)*.16*mi*step(uE,.5);as*=1.-.3*step(.9,h)*step(max(ff.x,ff.y),.36)*mi;}
 if(uK>.5){vec2 zg=vec2(44.,62.),zi=floor(p/zg+.5),zf=p-zi*zg;float r=o_h(zi+3.7),r2=o_h(zi+9.1),aa=.02+(fwidth(p.x)+fwidth(p.y))*.7,m=0.,m2=0.;
  if(r>.42){if(r>.8){float l=length(zf);m=smoothstep(aa,-aa,abs(l-9.)-1.1);m2=smoothstep(aa,-aa,l-4.2);}
   else if(r>.61){float q=abs(fract((zf.x+zf.y)/5.)-.5)*5.;float bx=smoothstep(aa,-aa,max(abs(zf.x)-10.,abs(zf.y)-13.));m=smoothstep(aa,-aa,1.25-q)*bx;m2=smoothstep(aa,-aa,abs(max(abs(zf.x)-10.,abs(zf.y)-13.)+.5)-.22);}
   else{float a1=length(zf-vec2(-4.,5.))-7.,a2=length(zf-vec2(5.,-4.))-7.;m=smoothstep(aa,-aa,max(a1,-zf.x-zf.y*.4));m2=smoothstep(aa,-aa,max(a2,zf.x-5.));}
   vec3 k1=r2<.34?vec3(.045,.42,.31):r2<.67?vec3(.72,.2,.045):vec3(.62,.42,.07),k2=r2<.5?vec3(.6,.58,.5):vec3(.03,.075,.15);
   float ab=(.5+.42*smoothstep(.3,.62,o_f(p*.7+4.)))*(.8+.2*o_n(p*19.))*(1.-smoothstep(120.,330.,d));as=mix(mix(as,k1,m*ab),k2,m2*ab);be=mix(mix(be,k1*(.8+.3*o_f(p*.17)),m*ab),k2,m2*ab);}}
 vec3 g1=mix(vec3(.055,.12,.028),vec3(.16,.22,.06),o_f(p*.24));g1*=.7+.6*mix(.5,o_n(p*13.)*.6+o_n(p*31.)*.4,na);g1*=mix(vec3(1.),vec3(1.22,1.2,1.12),smoothstep(.35,.7,o_f(p*.045+17.)))*(1.+.16*(1.-na)+.22*na*(o_n(vec2(p.x*5.,p.y*9.))-.35));g1=mix(g1,g1*vec3(1.35,1.12,.7),smoothstep(.5,.75,o_n(p*.37+8.))*.6);g1=mix(g1,vec3(.24,.2,.11),smoothstep(.68,.8,o_f(p*.11+5.))*.5);
 diffuseColor.rgb=g1*b.x+as*b.y+pf*b.z+be*b.w;o_r=-.12*b.w-b.y*(.1*smoothstep(.55,.75,o_f(p*.15))+.19*min(1.,fleck));
 if(uW>.01){float pfu=smoothstep(.5,.62,o_f(p*.16+31.))*(1.-steil)*(1.-b.x);diffuseColor.rgb*=1.-uW*(.34+.2*pfu)*(1.-.5*b.x);o_r-=uW*(.32+.52*pfu)*(1.-.7*b.x);}
 if(uN>.01){float li=0.;float i0=floor((p.y-2270.)/24.+.5);for(float j=-2.;j<=2.;j+=1.){float i=i0+j,sd=mod(i,2.)<.5?-1.:1.;if(i>=0.&&i<26.){vec2 q=(p-vec2(sd*27.,2270.+i*24.))/vec2(30.,17.);li+=exp(-dot(q,q)*1.4);}}diffuseColor.rgb*=mix(vec3(1.),vec3(.4,.46,.66)+vec3(1.9,1.55,1.05)*min(li,1.1),uN);}
 if(na>.02){float e=.012,h0=hoch(p,b,na),hx=hoch(p+vec2(e,0.),b,na),hy=hoch(p+vec2(0.,e),b,na);o_g=((viewMatrix*vec4(1.,0.,0.,0.)).xyz*(hx-h0)+(viewMatrix*vec4(0.,0.,-1.,0.)).xyz*(hy-h0))/e*na*1.1;}}`)
   .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=clamp(roughnessFactor+o_r,.05,1.);')
   .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\nnormal=normalize(normal-o_g);')};return m}
// ---- Wasser: läuft talwärts, spiegelt den Himmel, schäumt am Rand und an den Rampen ----
export const WU={t:{value:0}};
// Runde 84: Wellenbild aus vielen laufenden Wellen mit spitzen Kämmen statt weicher Flecken; Schaummuster als Netz aus Blasen. 512 Punkte, kachelbar
let WT=null;function wellTex(){if(WT)return WT;const N=512,H=new Float32Array(N*N),A=new Float32Array(N*N),D=new Uint8Array(N*N*4);let z=4711;const r=()=>{z=z*16807%2147483647;return z/2147483647};
 const SI=new Float32Array(4096);for(let i=0;i<4096;i++){const s=Math.sin(i/4096*6.283185);SI[i]=1-2*Math.pow(Math.abs(s),.75)}
 for(let i=0;i<46;i++){const k=5+Math.floor(27*Math.pow(r(),1.5)),w=(r()+r()+r()-1.5)*1.7,kx=Math.round(k*Math.sin(w)),ky=Math.round(k*Math.cos(w)),ph=r()*4096|0,am=Math.pow(Math.hypot(kx,ky)||1,-.95);for(let y=0;y<N;y++)for(let x=0,o=y*N;x<N;x++)H[o+x]+=am*SI[((kx*x+ky*y)*4+ph)&4095]}
 // leicht verzogen, damit keine geraden Linien bleiben
 const B=new Float32Array(N*N),W1=(x,y)=>6*Math.sin(x/N*12.566+1)+4*Math.sin((x+2*y)/N*18.85),W2=(x,y)=>6*Math.sin(y/N*12.566+2)+4*Math.sin((y-x)/N*25.13);for(let y=0;y<N;y++)for(let x=0;x<N;x++){const u=x+W1(x,y)+N*4,v=y+W2(x,y)+N*4,i=u|0,j=v|0,a=u-i,b=v-j,k=(p,q)=>H[q%N*N+p%N];B[y*N+x]=(k(i,j)*(1-a)+k(i+1,j)*a)*(1-b)+(k(i,j+1)*(1-a)+k(i+1,j+1)*a)*b}
 let m=0,s=0;for(const v of B)m+=v;m/=N*N;for(const v of B)s+=(v-m)*(v-m);s=Math.sqrt(s/N/N);for(let i=0;i<N*N;i++)H[i]=.5+(B[i]-m)/s*.125;
 // Schaum: grosse Flecken, darin ein Netz (Abstand zur Zellgrenze)
 const fl=(f,sd)=>{const w=new Float32Array(f*f);z=sd;for(let i=0;i<f*f;i++)w[i]=r();return(x,y)=>{const u=x/N*f,v=y/N*f,i=Math.floor(u),j=Math.floor(v);let a=u-i,b=v-j;a=a*a*(3-2*a);b=b*b*(3-2*b);const k=(p,q)=>w[(q%f)*f+p%f];return(k(i,j)*(1-a)+k(i+1,j)*a)*(1-b)+(k(i,j+1)*(1-a)+k(i+1,j+1)*a)*b}},f1=fl(9,91),f2=fl(23,37);
 const G=30,px=[],py=[];z=777;for(let i=0;i<G*G;i++){px.push(r());py.push(r())}
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const u=x/N*G+1.1*f2(y,x),v=y/N*G+1.1*f2(x,y),i=Math.floor(u),j=Math.floor(v);let a=9,b=9;for(let q=-1;q<2;q++)for(let p=-1;p<2;p++){const k=((j+q+G)%G)*G+(i+p+G)%G,dx=i+p+px[k]-u,dy=j+q+py[k]-v,l=dx*dx+dy*dy;if(l<a){b=a;a=l}else if(l<b)b=l}const e=Math.sqrt(b)-Math.sqrt(a);A[y*N+x]=.52*f1(x,y)+.24*f2(x,y)+.3*Math.exp(-e*e*26)-.0}
 const c=v=>Math.max(0,Math.min(255,Math.round(v*255)));
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const k=y*N+x,dx=H[y*N+(x+1)%N]-H[y*N+(x+N-1)%N],dy=H[((y+1)%N)*N+x]-H[((y+N-1)%N)*N+x];D[k*4]=c(.5+dx*2.6);D[k*4+1]=c(.5+dy*2.6);D[k*4+2]=c(H[k]);D[k*4+3]=c(A[k])}
 WT=new T.DataTexture(D,N,N,T.RGBAFormat);WT.wrapS=WT.wrapT=T.RepeatWrapping;WT.minFilter=T.LinearMipmapLinearFilter;WT.magFilter=T.LinearFilter;WT.generateMipmaps=true;WT.anisotropy=4;WT.needsUpdate=true;return WT}
export function wasserMat(){const m=new T.MeshStandardMaterial({color:'#16505a',roughness:.09,metalness:.05,envMapIntensity:1.9});m.onBeforeCompile=q=>{q.uniforms.t=WU.t;q.uniforms.wt={value:wellTex()};
 q.vertexShader=q.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 vQ;').replace('#include <begin_vertex>','#include <begin_vertex>\nvQ=uv;');
 q.fragmentShader=q.fragmentShader.replace('#include <common>','#include <common>\nvarying vec2 vQ;uniform float t;uniform sampler2D wt;vec3 o_g=vec3(0.);float o_s=0.;')
  .replace('#include <color_fragment>',`#include <color_fragment>
{vec2 p=vQ;vec4 A=texture2D(wt,p*vec2(.071,.046)-vec2(0.,fract(t*.27))),C=texture2D(wt,mat2(.96,.28,-.28,.96)*p*vec2(.19,.15)+vec2(.37-fract(t*.03),-fract(t*.61))),S=texture2D(wt,p*vec2(.12,.018)-vec2(0.,fract(t*.16)));
float a=A.b*.6+C.b*.4,na=1.-smoothstep(40.,160.,length(vViewPosition))*.75;float wd=length(vViewPosition),wn=1.-smoothstep(7.,30.,wd);vec2 gr=((A.rg-.5)*.78+(C.rg-.5)*.6)*vec2(.9,.72)*na;if(wn>0.)gr+=(texture2D(wt,mat2(.8,-.6,.6,.8)*p*.62+vec2(fract(t*.21),-fract(t*.83))).rg-.5)*.34*wn;o_g=(viewMatrix*vec4(gr.x,0.,-gr.y,0.)).xyz;
o_s=clamp(smoothstep(.6,.76,S.a)*smoothstep(.42,.66,C.a)*.6,0.,1.);diffuseColor.rgb=mix(diffuseColor.rgb*(.7+.6*a),vec3(.8,.88,.9),o_s);}`)
  .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor+.16*smoothstep(25.,220.,length(vViewPosition)),.8,o_s);').replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\nnormal=normalize(normal-o_g);')};return m}
// ---- Nachbearbeitung: Szene in hoher Farbtiefe, Leuchten heller Stellen, Schärfe, Farbstimmung ----
const VS='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
export class Film{
 constructor(rn){this.rn=rn;this.c=new T.OrthographicCamera(-1,1,1,-1,0,1);this.q=new T.Mesh(new T.PlaneGeometry(2,2));this.q.frustumCulled=false;this.s=new T.Scene();this.s.add(this.q);
  const mk=(fs,u)=>new T.ShaderMaterial({vertexShader:VS,fragmentShader:fs,uniforms:u,depthTest:false,depthWrite:false});
  this.hell=mk(`varying vec2 v;uniform sampler2D a;uniform vec2 px;void main(){vec3 c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i<2?-1.:1.,(i==0||i==2)?-1.:1.)*px;vec3 k=texture2D(a,v+o).rgb;k=vec3(k.r>0.?min(k.r,14.):0.,k.g>0.?min(k.g,14.):0.,k.b>0.?min(k.b,14.):0.);float l=max(k.r,max(k.g,k.b));c+=k*smoothstep(1.15,2.6,l);}gl_FragColor=vec4(c*.25,1.);}`,{a:{value:null},px:{value:new T.Vector2()}});
  this.blur=mk(`varying vec2 v;uniform sampler2D a;uniform vec2 d;void main(){vec3 c=texture2D(a,v).rgb*.227;c+=(texture2D(a,v+d*1.385).rgb+texture2D(a,v-d*1.385).rgb)*.316;c+=(texture2D(a,v+d*3.231).rgb+texture2D(a,v-d*3.231).rgb)*.0703;gl_FragColor=vec4(c,1.);}`,{a:{value:null},d:{value:new T.Vector2()}});
  this.aus=mk(`varying vec2 v;uniform sampler2D a,b,ao;uniform float aa;uniform vec2 px;uniform vec3 so,sf;uniform float sr,te;
vec3 ok(vec3 k){return vec3(k.r>0.?min(k.r,90.):0.,k.g>0.?min(k.g,90.):0.,k.b>0.?min(k.b,90.):0.);}
void main(){vec3 c=ok(texture2D(a,v).rgb);vec3 n=(ok(texture2D(a,v+vec2(px.x,0.)).rgb)+ok(texture2D(a,v-vec2(px.x,0.)).rgb)+ok(texture2D(a,v+vec2(0.,px.y)).rgb)+ok(texture2D(a,v-vec2(0.,px.y)).rgb))*.25;c=max(c+max(c-n,-.22*c)*.32*(1.-smoothstep(1.2,3.,max(c.r,c.g))),0.);
if(aa>.5){float k=texture2D(ao,v).r;c*=mix(vec3(1.),vec3(k*.94,k*.96,k),1.-.45*smoothstep(.5,1.6,dot(c,vec3(.33))));}c+=texture2D(b,v).rgb*.62;vec2 q=(v-so.xy)*vec2(sr,1.);c+=sf*so.z*(.1*exp(-dot(q,q)*3.2)+.07*exp(-dot(q,q)*22.));
vec2 w=v-.5;c*=1.-dot(w,w)*.42;float l=dot(c,vec3(.21,.72,.07));c=mix(vec3(l),c,1.09);c*=mix(vec3(.965,.99,1.05),vec3(1.035,1.,.955),smoothstep(.04,.9,l));
gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
gl_FragColor.rgb+=(fract(sin(dot(gl_FragCoord.xy+te,vec2(12.9898,78.233)))*43758.5453)-.5)*.014;}`,{a:{value:null},b:{value:null},ao:{value:null},aa:{value:0},px:{value:new T.Vector2()},so:{value:new T.Vector3()},sf:{value:new T.Color()},sr:{value:1},te:{value:0}})}
 groesse(w,h,sm=4){w=Math.max(8,Math.round(w));h=Math.max(8,Math.round(h));if(this.w===w&&this.h===h&&this.sm===sm)return;this.sm=sm;this.w=w;this.h=h;for(const k of ['A','B','C'])if(this[k])this[k].dispose();const o={type:T.HalfFloatType,generateMipmaps:false};
  this.A=new T.WebGLRenderTarget(w,h,Object.assign({samples:sm},o));if(this.ao){this.A.depthTexture=new T.DepthTexture(w,h,T.UnsignedIntType);for(const k of ['D','E']){if(this[k])this[k].dispose();this[k]=new T.WebGLRenderTarget(w>>1||1,h>>1||1,Object.assign({depthBuffer:false},o))}}this.B=new T.WebGLRenderTarget(w>>2||1,h>>2||1,Object.assign({depthBuffer:false},o));this.C=this.B.clone()}
 // Runde 76: weicher Schatten in Ecken und unter Dingen, aus der Tiefe des Bildes gerechnet (halbe Auflösung)
 aoAn(an){if(this.aoK)an=false;if(!!this.ao===an)return;this.ao=an;const w=this.w,h=this.h,s=this.sm;for(const k of ['D','E'])if(this[k]){this[k].dispose();this[k]=null}this.w=0;if(w)this.groesse(w,h,s)}
 aoBau(){const mk=(fs,u)=>new T.ShaderMaterial({vertexShader:VS,fragmentShader:fs,uniforms:u,depthTest:false,depthWrite:false});
  this.aoM=mk(`varying vec2 v;uniform sampler2D z;uniform vec4 pr;uniform vec2 px;
float li(vec2 u){float d=texture2D(z,u).r;return pr.x*pr.y/(pr.y-d*(pr.y-pr.x));}
vec3 po(vec2 u){float d=li(u);return vec3((u*2.-1.)*pr.zw*d,-d);}
void main(){vec3 P=po(v);if(-P.z>90.){gl_FragColor=vec4(1.,-P.z,0.,1.);return;}
vec3 a=po(v+vec2(px.x,0.))-P,b=P-po(v-vec2(px.x,0.)),c=po(v+vec2(0.,px.y))-P,d=P-po(v-vec2(0.,px.y));vec3 X=abs(a.z)<abs(b.z)?a:b,Y=abs(c.z)<abs(d.z)?c:d,N=normalize(cross(X,Y));
float R=min(.55,.14*-P.z)+.012*-P.z,w=fract(52.9829189*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))))*6.2832,s=0.;vec2 q=min(vec2(R/(-P.z))/pr.zw*.5,vec2(.07,.11));
for(int i=0;i<9;i++){float f=(float(i)+.5)/9.,g=w+float(i)*2.4;vec3 D=po(v+vec2(cos(g),sin(g))*q*sqrt(f))-P;float l=dot(D,D);s+=max(0.,dot(D,N)-.012*-P.z-.02)/(l+.03)*(1.-smoothstep(R*R*.6,R*R*2.,l));}
float o=clamp(1.-s*.3*mix(.3,1.,smoothstep(1.2,5.,-P.z)),0.,1.);gl_FragColor=vec4(mix(o,1.,smoothstep(45.,90.,-P.z)),-P.z,0.,1.);}`,{z:{value:null},pr:{value:new T.Vector4()},px:{value:new T.Vector2()}});
  this.aoB=mk(`varying vec2 v;uniform sampler2D a;uniform vec2 d;void main(){vec2 c=texture2D(a,v).rg;float s=c.r*.3,w=.3;for(int i=0;i<4;i++){float k=i<2?float(i)-2.:float(i)-1.;vec2 t=texture2D(a,v+d*k*1.3).rg;float g=(abs(k)<1.5?.2:.12)*max(0.,1.-abs(t.g-c.g)/(.06*c.g+.08));s+=t.r*g;w+=g;}gl_FragColor=vec4(s/w,c.g,0.,1.);}`,{a:{value:null},d:{value:new T.Vector2()}})}
 aoBild(cam){if(!this.aoM)this.aoBau();const g=this.rn.getContext(),e=!this.aoP;if(e)for(let i=0;i<9&&g.getError();i++);
  const u=this.aoM.uniforms,t=Math.tan(cam.fov*Math.PI/360)/(cam.zoom||1);u.z.value=this.A.depthTexture;u.pr.value.set(cam.near,cam.far,t*cam.aspect,t);u.px.value.set(1/this.D.width,1/this.D.height);this.gang(this.aoM,this.D);
  const b=this.aoB.uniforms;b.a.value=this.D.texture;b.d.value.set(1/this.D.width,0);this.gang(this.aoB,this.E);b.a.value=this.E.texture;b.d.value.set(0,1/this.D.height);this.gang(this.aoB,this.D)}
 gang(m,z){this.q.material=m;this.rn.setRenderTarget(z);this.rn.render(this.s,this.c)}
 zeichne(sc,cam,sonne,farbe,t){const r=this.rn;let g0=null;if(this.ao&&!this.aoP){g0=r.getContext();for(let i=0;i<9&&g0.getError();i++);}r.setRenderTarget(this.A);r.render(sc,cam);this.info={triangles:r.info.render.triangles,calls:r.info.render.calls};const sh=r.shadowMap.autoUpdate;r.shadowMap.autoUpdate=false;if(this.ao){this.aoBild(cam);if(g0){this.aoP=1;const f=g0.getError();if(f){console.warn('Eckenschatten aus',f);this.aoK=f;this.aoAn(false);r.setRenderTarget(this.A);r.render(sc,cam)}}}this.aus.uniforms.ao.value=this.ao?this.D.texture:null;this.aus.uniforms.aa.value=this.ao?1:0;
  this.hell.uniforms.a.value=this.A.texture;this.hell.uniforms.px.value.set(1/this.w,1/this.h);this.gang(this.hell,this.B);const w=1/this.B.width,h=1/this.B.height,b=this.blur.uniforms;
  for(const k of [1,2.2,4.2]){b.a.value=this.B.texture;b.d.value.set(w*k,0);this.gang(this.blur,this.C);b.a.value=this.C.texture;b.d.value.set(0,h*k);this.gang(this.blur,this.B)}
  const u=this.aus.uniforms;u.a.value=this.A.texture;u.b.value=this.B.texture;u.px.value.set(1/this.w,1/this.h);u.sr.value=this.w/this.h;u.te.value=(t*60%61);
  const p=this._p||(this._p=new T.Vector3());p.copy(sonne).multiplyScalar(500).add(cam.position).project(cam);const vis=p.z<1?Math.max(0,1-Math.max(Math.abs(p.x),Math.abs(p.y))*.45):0;u.so.value.set(p.x*.5+.5,p.y*.5+.5,vis);u.sf.value.copy(farbe);this.gang(this.aus,null);r.shadowMap.autoUpdate=sh}}
// ---- Gezeichnete Texturen ----
const canv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;t.wrapS=t.wrapT=T.RepeatWrapping;return t};
const zz=s=>{let a=s;return()=>{a=(a*16807)%2147483647;return a/2147483647}};
// Tannenast von oben gesehen: Zweige mit Nadeln, darauf Schnee
export const astTex=schnee=>canv(512,512,(x,w,h)=>{const r=zz(schnee?77:31);x.clearRect(0,0,w,h);x.lineCap='round';
 const zweig=(x0,y0,a,l,br)=>{const n=Math.floor(l/3.2);for(let i=0;i<n;i++){const t=i/n,px=x0+Math.cos(a)*l*t,py=y0+Math.sin(a)*l*t;for(const s of [-1,1]){const b=a+s*(.75+.35*r()),q=(1-t*.72)*br*(.7+.5*r());const g=26+r()*42;x.strokeStyle=`rgb(${g*.52|0},${g|0},${g*.62|0})`;x.lineWidth=2.1;x.beginPath();x.moveTo(px,py);x.lineTo(px+Math.cos(b)*q,py+Math.sin(b)*q);x.stroke()}}x.strokeStyle='#3a2a1c';x.lineWidth=2.6;x.beginPath();x.moveTo(x0,y0);x.lineTo(x0+Math.cos(a)*l*.95,y0+Math.sin(a)*l*.95);x.stroke()};
 for(let i=0;i<13;i++){const y=26+i*34,l=(1-Math.pow(Math.abs(i/12-.62)*1.25,2))*215;for(const s of [-1,1])zweig(256,y,s>0?.5+.2*r():Math.PI-.5-.2*r(),Math.max(40,l),24)}zweig(256,4,Math.PI/2,490,26);
 if(schnee){for(let i=0;i<430;i++){const y=r()*470+12,k=1-Math.pow(Math.abs(y/512-.55)*1.7,2),q=(r()-.5)*2,px=256+q*Math.max(20,k*190),d=x.getImageData(px|0,Math.min(511,y|0),1,1).data[3];if(d<90)continue;const g=x.createRadialGradient(px,y,0,px,y,7+r()*13);const v=232+r()*23|0;g.addColorStop(0,`rgba(${v-6},${v-1},255,.97)`);g.addColorStop(.65,`rgba(${v-14},${v-6},252,.85)`);g.addColorStop(1,'rgba(214,228,248,0)');x.fillStyle=g;x.beginPath();x.arc(px,y,20,0,7);x.fill()}}});
// Runde 76: Zweig mit Blättern statt runder Blattscheibe; die Ränder bleiben licht
export const zweigTex=()=>canv(512,512,(x,w,h)=>{const r=zz(4711);x.clearRect(0,0,w,h);x.lineCap='round';const B=[];
 const ast=(a,b,c,l,d)=>{const X=a+Math.cos(c)*l,Y=b+Math.sin(c)*l;if(X<14||X>498||Y<14||Y>498)return;x.strokeStyle='#4b3c28';x.lineWidth=1.5+d*1.3;x.beginPath();x.moveTo(a,b);x.lineTo(X,Y);x.stroke();const n=Math.ceil(l/10);for(let i=1;i<=n;i++)for(const s of [-1,1])if(r()<.93)B.push([a+(X-a)*i/n,b+(Y-b)*i/n,c+s*(.6+.6*r()),17+12*r()]);B.push([X,Y,c,26]);if(d<1)return;for(const s of [-1,0,1])ast(X,Y,c+s*(.55+.35*r())+(r()-.5)*.3,l*(.66+.2*r()),d-1)};
 for(let i=0;i<7;i++)ast(256+(r()-.5)*50,256+(r()-.5)*50,i*.9+r()*.4,62+20*r(),2);
 for(let i=B.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[B[i],B[j]]=[B[j],B[i]]}
 B.forEach((q,i)=>{const l=(i/B.length)*.6+.4*r(),s=q[3];x.save();x.translate(q[0],q[1]);x.rotate(q[2]);x.fillStyle=`rgb(${62+l*74|0},${88+l*74|0},${30+l*26|0})`;x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(s*.45,-s*.52,s,0);x.quadraticCurveTo(s*.45,s*.52,0,0);x.fill();x.strokeStyle='rgba(170,190,110,.28)';x.lineWidth=1.3;x.beginPath();x.moveTo(1,0);x.lineTo(s*.9,0);x.stroke();x.restore()});
 // Farbe unter die durchsichtigen Stellen ziehen, sonst entstehen helle oder dunkle Säume
 const d=x.getImageData(0,0,w,h),p=d.data;for(let i=0;i<p.length;i+=4)if(p[i+3]<8){p[i]=72;p[i+1]=94;p[i+2]=36;p[i+3]=1}x.putImageData(d,0,0)});
export const laubTex=()=>canv(512,512,(x,w,h)=>{const r=zz(911);x.clearRect(0,0,w,h);for(let i=0;i<1500;i++){const a=r()*6.283,q=Math.sqrt(r())*236*(.86+.14*Math.sin(a*5)),px=256+Math.cos(a)*q,py=256+Math.sin(a)*q,s=9+r()*12,l=(i/1500)*.7+.3*r(),b=r()*6.28;x.save();x.translate(px,py);x.rotate(b);x.fillStyle=`rgb(${44+l*62|0},${60+l*62|0},${26+l*30|0})`;x.beginPath();x.moveTo(-s,0);x.quadraticCurveTo(0,-s*.72,s,0);x.quadraticCurveTo(0,s*.72,-s,0);x.fill();x.strokeStyle='rgba(20,40,8,.25)';x.lineWidth=1;x.beginPath();x.moveTo(-s,0);x.lineTo(s,0);x.stroke();x.restore()}});
// Fassade: vier mal vier Fenster, jedes ein wenig anders; zweite Fassung nur mit dem Licht der erleuchteten Fenster
export const fassadeTex=(art,licht)=>canv(1024,1024,(x,w,h)=>{const r=zz(100+art*37);x.fillStyle=licht?'#000':'#fff';x.fillRect(0,0,w,h);const Z=256;
 if(!licht){const id=x.getImageData(0,0,w,h);for(let i=0;i<id.data.length;i+=4){const v=232+r()*20;id.data[i]=id.data[i+1]=id.data[i+2]=v}x.putImageData(id,0,0);for(let i=0;i<60;i++){x.fillStyle=`rgba(90,80,70,${.02+.05*r()})`;const px=r()*w;x.fillRect(px,r()*h,6+r()*40,60+r()*260)}}
 for(let i=0;i<4;i++)for(let j=0;j<4;j++){const X=i*Z,Y=j*Z,an=r()<.36,fw=art===2?200:art===1?128:112,fh=art===2?128:art===1?170:150,fx=X+(Z-fw)/2,fy=Y+(Z-fh)/2,ro=r();
  if(licht){if(an){const g=x.createLinearGradient(0,fy,0,fy+fh);g.addColorStop(0,'#ffcf8a');g.addColorStop(1,'#d98a3c');x.fillStyle=g;x.fillRect(fx+6,fy+6,fw-12,fh-12);x.fillStyle='rgba(0,0,0,.6)';x.fillRect(fx+fw/2-4,fy,8,fh);if(ro<.5){x.fillStyle='rgba(120,60,20,.55)';x.fillRect(fx+6,fy+6,fw*.24,fh-12);x.fillRect(fx+fw*.74,fy+6,fw*.24,fh-12)}}continue}
  x.fillStyle='rgba(70,64,58,.5)';x.fillRect(fx-10,fy-10,fw+20,fh+24);x.fillStyle='#e9e4da';x.fillRect(fx-8,fy-8,fw+16,fh+16);const g=x.createLinearGradient(fx,fy,fx+fw,fy+fh);g.addColorStop(0,'#40586c');g.addColorStop(.45,'#1d2a37');g.addColorStop(1,'#304658');x.fillStyle=g;x.fillRect(fx,fy,fw,fh);x.fillStyle='rgba(190,215,235,.17)';x.beginPath();x.moveTo(fx+fw*.1,fy+fh);x.lineTo(fx+fw*.5,fy);x.lineTo(fx+fw*.75,fy);x.lineTo(fx+fw*.35,fy+fh);x.fill();
  x.fillStyle='#ded8cc';x.fillRect(fx+fw/2-4,fy,8,fh);x.fillRect(fx,fy+fh*.36,fw,6);x.fillStyle='#b9b2a6';x.fillRect(fx-16,fy+fh+8,fw+32,10);x.fillStyle='rgba(30,26,22,.35)';x.fillRect(fx-14,fy+fh+18,fw+28,7);
  if(art===0){const c=['#5f7d6a','#7a5a48','#4e6880'][Math.floor(r()*3)];for(const s of [-1,1]){const lx=s<0?fx-10-44:fx+fw+10;x.fillStyle=c;x.fillRect(lx,fy-6,44,fh+12);x.fillStyle='rgba(0,0,0,.25)';for(let k=0;k<14;k++)x.fillRect(lx+4,fy+2+k*fh/14,36,3)}}
  if(art===1&&ro<.55){x.strokeStyle='#2b2e33';x.lineWidth=5;x.strokeRect(fx-14,fy+fh*.62,fw+28,fh*.46);for(let k=0;k<=9;k++){x.beginPath();x.moveTo(fx-14+k*(fw+28)/9,fy+fh*.62);x.lineTo(fx-14+k*(fw+28)/9,fy+fh*1.08);x.stroke()}}}});
export {canv,zz,RAUSCH};

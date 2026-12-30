// ===== Runde 85 (Nero 30.12.: Betonoase und Aarau «viel besser»): Fassaden, Sommerfichten, Hügel =====
// Fassade je Bildpunkt gerechnet: Fenster mit Laibung, Rahmen, Sims, Glas mit Raum dahinter und Himmel im Glas, dazu Putz, Holz, Backstein oder Beton. uv = Meter an der Wand
const HSM={},HWN={value:0};
const hausArt=(f,k,h)=>{const c=new T.Color(f),q={};c.getHSL(q);return q.h>.02&&q.h<.09&&q.s>.18&&q.l<.42?1:q.s<.13&&q.l>.4&&h>9?3:0}; // Holz, Beton, sonst Putz
function hausMat(f,art,blind,hoehe){const key=[f,art,blind?1:0,Math.round(hoehe)].join();if(HSM[key])return HSM[key];
 const m=new T.MeshStandardMaterial({color:f,roughness:.9}),U={hA:{value:art},hB:{value:blind?1:0},hH:{value:hoehe},hN:HWN};
 m.onBeforeCompile=q=>{Object.assign(q.uniforms,U);
  q.vertexShader=q.vertexShader.replace('#include <common>','#include <common>\nattribute vec3 aT;varying vec2 hU;varying vec3 hT;varying vec3 hW;').replace('#include <begin_vertex>','#include <begin_vertex>\nhU=uv;hT=aT;hW=normalize(normalMatrix*aT);');
  q.fragmentShader=q.fragmentShader.replace('#include <common>',`#include <common>
varying vec2 hU;varying vec3 hT,hW;uniform float hA,hB,hH,hN;float hGl=0.,hRo=.9;vec3 hEm=vec3(0.);vec2 hNo=vec2(0.);
float hh(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.y);}
float hn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}
float hr(vec2 p,vec2 a,vec2 b,vec2 w){vec2 s=smoothstep(a-w,a+w,p)*(1.-smoothstep(b-w,b+w,p));return s.x*s.y;}`)
  .replace('#include <color_fragment>',`#include <color_fragment>
{vec2 p=hU,w=max(fwidth(hU)*.7,vec2(.004));float nah=1.-smoothstep(.02,.09,w.x),mi=1.-smoothstep(.1,.5,w.x);vec3 c=diffuseColor.rgb;float gr=hn(p*.35)*.6+hn(p*1.7)*.4;
 // Wand
 if(hA<.5){c*=.93+.12*gr;c*=1.+(hn(p*41.)-.5)*.13*nah;hNo+=(vec2(hn(p*41.+vec2(.3,0.)),hn(p*41.+vec2(0.,.3)))-hn(p*41.))*.9*nah;}
 else if(hA<1.5){float b=p.x/.14,k=floor(b),r=fract(b),fu=smoothstep(.0,.1,r)*(1.-smoothstep(.9,1.,r));c*=(.78+.42*hh(vec2(k,floor((p.y+hh(vec2(k,3.))*4.)/4.))))*mix(1.,.42+.58*fu,mi)*(.86+.28*hn(vec2(p.x*46.,p.y*1.4))*nah+.0);c*=.9+.2*gr;hNo.x+=(1.-fu)*sign(r-.5)*.5*nah;}
 else if(hA<2.5){vec2 z=p/vec2(.26,.075);z.x+=step(1.,mod(floor(z.y),2.))*.5;vec2 r=fract(z);float fu=smoothstep(.0,.06,r.x)*smoothstep(1.,.94,r.x)*smoothstep(0.,.16,r.y)*smoothstep(1.,.84,r.y);c*=mix(1.,.74+.5*hh(floor(z)),mi);c=mix(vec3(.62,.6,.56),c,mix(.86,fu,nah));c*=.88+.2*gr;}
 else if(hA>3.5){// grob gespaltener Quarzit in Lagen: Höhe je Lage und Länge je Stein verschieden, jede Bruchfläche kippt anders
  float y=p.y/.115,k=floor(y),y2=y+(hh(vec2(k,2.))-.5)*.34;k=floor(y2);float fy=fract(y2),l=.28+.62*hh(vec2(k,5.)),x=p.x/l+hh(vec2(k,9.))*7.,i=floor(x),fx=fract(x);float h1=hh(vec2(i,k)),h2=hh(vec2(i+31.,k*3.));
  float fu=smoothstep(0.,.07,fy)*smoothstep(1.,.9,fy)*smoothstep(0.,.03,fx)*smoothstep(1.,.97,fx);c*=mix(1.,.78+.4*h1,mi);c=mix(c,c*vec3(.92,1.,.93)+vec3(.0,.012,.004),h2);c*=mix(1.,.45+.55*fu,nah);c*=.84+.3*hn(p*vec2(2.1,5.));c+=.05*step(.86,hn(p*31.))*nah;hNo+=(vec2(h1,h2)-.5)*1.15*mi+(vec2(hn(p*17.),hn(p*17.+9.))-.5)*.9*nah;}
 else{vec2 z=p/vec2(3.4,1.5),r=fract(z);vec2 g=smoothstep(vec2(0.),vec2(.006,.014)+w/vec2(3.4,1.5),r);c*=(.88+.16*hh(floor(z)+7.))*(.9+.18*gr)*mix(.6,1.,g.x*g.y);c*=1.-.1*smoothstep(.55,.9,hn(vec2(p.x*3.,p.y*.25)));}
 float so=1.-smoothstep(.55-w.y,.55+w.y,p.y);c=mix(c,c*vec3(.55,.55,.56),so*(1.-hB)); // Sockel
 c*=.72+.28*smoothstep(-.1,1.3,p.y);c*=mix(.8,1.,smoothstep(0.,.8,hH-p.y)); // Schmutz unten, Schatten unter dem Dach
 if(hB<.5){vec2 Z=vec2(hA>3.5?4.2:hA>2.5?3.4:3.,3.);vec2 q=vec2(p.x,p.y-.05),i=floor(q/Z),r=q-i*Z;float z0=hh(i+vec2(hH,3.)),dach=step(hH-.35,(i.y+1.)*Z.y+.05-.4);
  vec2 a=hA>2.5?vec2(.35,.95):vec2(.85,.95),b=hA>2.5?vec2(3.05,2.5):vec2(2.15,2.45);if(hA<2.5&&z0>.72){a.x=.55;b.x=2.45;}if(i.y<.5&&hA<2.5&&z0>.5)a.y=.12;if(hA>3.5){float br=z0<.2?.75:z0<.62?1.25:2.6,ve=(hh(i+vec2(3.,hH))-.5)*(3.9-br);a=vec2(2.1+ve-br*.5,z0>.8?.12:.72);b=vec2(2.1+ve+br*.5,2.5);if(hh(i+vec2(41.,hH))<.17)dach=1.;}
  if(dach<.5){float lb=hr(r,a-.0,b+.0,w);
   float si=hr(r,vec2(a.x-.1,a.y-.09),vec2(b.x+.1,a.y),w);if(hA<3.5)c=mix(c,vec3(.74,.73,.7),si);c*=1.-.24*hr(r,vec2(a.x-.06,a.y-.75),vec2(b.x+.06,a.y-.09),w+vec2(.02,.12))*(.4+.6*hn(vec2(p.x*9.,p.y*.7)))*(1.-.0);
   if(hA<1.5&&hh(i+9.)>.45&&z0<.72&&hA<.5){float la=max(hr(r,vec2(a.x-.55,a.y),vec2(a.x-.03,b.y),w),hr(r,vec2(b.x+.03,a.y),vec2(b.x+.55,b.y),w));vec3 lf=hh(vec2(hH,1.))>.5?vec3(.2,.3,.24):vec3(.33,.2,.15);c=mix(c,lf*(.75+.35*mix(1.,smoothstep(.1,.5,abs(fract(r.y/.07)-.5)*2.),nah)),la);}
   // Laibung: die Scheibe sitzt 14 cm tief, Blick schiebt sie
   vec3 V=normalize(vViewPosition),Bt=normalize(hW),Nn=normalize(vNormal),Up=normalize(cross(Nn,Bt));float vn_=max(.15,dot(V,Nn));vec2 sch=vec2(dot(V,Bt),dot(V,Up))/vn_;vec2 g=r-sch*-.0+sch*(-.14);
   float in_=hr(g,a,b,w);vec3 re=c*.62;float gl=hr(g,a+.07,b-.07,w);float mx=(a.x+b.x)*.5;float sp=max(1.-smoothstep(.035-w.x,.035+w.x,abs(g.x-mx)),hA>2.5?1.-smoothstep(.03-w.x,.03+w.x,abs(abs(g.x-mx)-.68)):0.);gl*=1.-sp;
   // Raum: Rückwand 2.2 m tief, Vorhang, Licht
   vec2 t=g-sch*1.1;float d1=hh(i+vec2(17.,hH));vec3 ra=mix(vec3(.1,.105,.12),vec3(.26,.23,.2),hn(t*1.3+i*7.))*(.55+.6*smoothstep(a.y,b.y,t.y));
   if(hA>3.5)d1=d1<.25?d1:.61+d1*.39;float vo=d1<.42?max(1.-smoothstep(a.x+.42,a.x+.46,g.x),smoothstep(b.x-.46,b.x-.42,g.x)):d1<.6?smoothstep(a.y+.9,a.y+.93,g.y):0.;vec3 vf=mix(vec3(.72,.7,.65),vec3(.5,.42,.36),hh(i+3.))*(.62+.3*sin(g.x*52.));
   ra=mix(ra,d1<.6&&d1>=.42?vec3(.66,.65,.62)*(.8+.2*step(.5,fract(g.y/.05))):vf,vo);
   float an=step(.62,hh(i+vec2(5.,hH*3.)));hEm=mix(vec3(1.,.72,.4),vec3(1.,.85,.62),hh(i+1.))*(.35+.65*smoothstep(a.y,b.y,g.y))*mix(1.,.55,vo)*an*gl*in_*lb*hN;
   vec3 fr=hA>3.5?vec3(.085,.075,.065):hA>.5&&hA<1.5?vec3(.13,.13,.14):hA>2.5?vec3(.2,.22,.24):vec3(.8,.79,.75);vec3 fe=mix(fr,ra,gl);c=mix(c,mix(re,fe,in_),lb);hGl=gl*in_*lb;hRo=mix(.9,.05,hGl);}}
 diffuseColor.rgb=c;}`)
  .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=hRo;')
  .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n{vec3 b=normalize(hW),u=normalize(cross(normal,b));normal=normalize(normal-(b*hNo.x+u*hNo.y)*(1.-hGl));}')
  .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
{vec3 V=normalize(vViewPosition),R=inverseTransformDirection(reflect(-V,normal),viewMatrix);float F=.05+.95*pow(1.-max(0.,dot(V,normal)),4.);vec3 hi=mix(vec3(.55,.62,.7),vec3(.26,.45,.78),smoothstep(0.,.6,R.y));hi=mix(vec3(.2,.21,.2),hi,smoothstep(-.03,.05,R.y+.05*hn(R.xz*9.)));hi+=.35*smoothstep(.45,.75,hn(R.xz/max(.15,R.y+.2)*2.2))*step(0.,R.y);totalEmissiveRadiance+=hi*F*hGl*(1.-hN*.85)*1.05+hEm*1.5;}`)};
 m.customProgramCacheKey=()=>'haus85';return HSM[key]=m}
function hausWand(b,h,u,f,art,blind,hoehe){const g=new T.PlaneGeometry(b,h+u),uv=g.attributes.uv,t=new Float32Array(uv.count*3);for(let i=0;i<uv.count;i++){uv.setXY(i,uv.getX(i)*b+(b/2)%3*.0,uv.getY(i)*(h+u)-u);t[i*3]=1}
 // Fensterachsen mitten auf die Wand setzen
 const Z=art>3.5?4.2:art>2.5?3.4:3,n=Math.max(1,Math.floor(b/Z)),v=(b-n*Z)/2;for(let i=0;i<uv.count;i++)uv.setX(i,uv.getX(i)-v);g.setAttribute('aT',new T.BufferAttribute(t,3));const m=new T.Mesh(g,hausMat(f,art,blind,hoehe));return m}
// Haus aus einer Schachtel: Wände, Dachrand, Aufbauten
function hausBau(o){const g=new T.Group(),F=['#e6d9bf','#d9b98f','#cfd4c6','#e2c9b4','#c9b8a0','#d8d2c4','#b9bdbf'],f=o.f||F[o.k%F.length],h=o.h,u=o.u||1.5,art=o.wand===undefined?hausArt(f,o.k,h):o.wand,W=(b,x,z,ry)=>{const m=hausWand(b,h,u,f,art,o.blind,h);m.position.set(x,(h-u)/2,z);m.rotation.y=ry;m.receiveShadow=true;m.castShadow=true;g.add(m)};
 W(o.b,o.tf/2,0,Math.PI/2);W(o.b,-o.tf/2,0,-Math.PI/2);W(o.tf,0,o.b/2,0);W(o.tf,0,-o.b/2,Math.PI);
 const D=M(o.dach||'#5b5148',{roughness:.9});if(h>5&&o.tf>5){const ra=.28,k=(a,b2,x,z)=>{const m=new T.Mesh(new T.BoxGeometry(a,.62,b2),D);m.position.set(x,h+.2,z);m.castShadow=true;g.add(m)};k(ra,o.b+.5,o.tf/2+.12,0);k(ra,o.b+.5,-o.tf/2-.12,0);k(o.tf+.5,ra,0,o.b/2+.12);k(o.tf+.5,ra,0,-o.b/2-.12);
   const d=new T.Mesh(new T.PlaneGeometry(o.tf,o.b),M(SK?'#77736a':'#f1f5fb',{roughness:1}));d.rotation.x=-Math.PI/2;d.position.y=h+(SK?.08:.44);d.receiveShadow=true;g.add(d);
   for(let i=0;i<Math.min(5,1+o.b/16);i++){const a=1.2+2.2*ih(i*7+Math.round(o.b),3),q=new T.Mesh(new T.BoxGeometry(a,1+1.4*ih(i,5),a*1.3),M(i%2?'#9aa0a2':'#8b877d',{roughness:.7}));q.position.set((ih(i,9)-.5)*(o.tf-6),h+.7,(ih(i,11)-.5)*(o.b-6));q.castShadow=true;g.add(q)}if(!SK)for(const [a,b2,x,z] of [[ra+.05,o.b+.5,o.tf/2+.12,0],[ra+.05,o.b+.5,-o.tf/2-.12,0],[o.tf+.5,ra+.05,0,o.b/2+.12],[o.tf+.5,ra+.05,0,-o.b/2-.12]]){const s=new T.Mesh(new T.BoxGeometry(a,.13,b2),M('#f6f9fe',{roughness:1}));s.position.set(x,h+.57,z);g.add(s)}if(o.shop)shopBau(g,o);
   if(art!==4)// Fallrohre
   for(const s of [-1,1])for(const e of [-1,1]){const r=new T.Mesh(new T.CylinderGeometry(.055,.055,h,7),M('#6d7276',{roughness:.5,metalness:.5}));r.position.set(s*(o.tf/2+.08),h/2,e*(o.b/2-.35));g.add(r)}}
 else{const d=new T.Mesh(new T.BoxGeometry(o.tf+(o.blind?.1:.6),o.blind?.09:.32,o.b+(o.blind?.1:.6)),D);d.position.y=h+(o.blind?.045:.16);d.castShadow=true;g.add(d)}return g}
// Sommerfichte: gleiche Form wie die Tanne in Laax, Äste ohne Schnee
let SFM=null,SFG=null;function fichte85(x,y,z,h){if(!SFM)SFM=new T.MeshStandardMaterial({map:tannenTex(1),vertexColors:true,alphaTest:.3,alphaToCoverage:true,side:T.DoubleSide,roughness:.9});if(!SFG)SFG=tanneGeo(5);const g=new T.Group(),m=new T.Mesh(SFG,SFM),s=new T.Mesh(new T.CylinderGeometry(.012,.12,5.2,9).translate(0,2.4,0),stammM);m.castShadow=m.receiveShadow=s.castShadow=true;g.add(m,s);const k=h/5.95;g.scale.set(k*.92,k,k*.92);g.position.set(x,y-.2*k,z);g.rotation.y=x*2.1;return g}
// Viele Häuser in einem Netz: Farbe, Art und Höhe stehen am Punkt. aX = Art, 0 Wand mit Fenstern / 1 blind / 2 Ziegeldach / 3 Flachdach, Wandhöhe
let HVM=null;function hausViele(){if(HVM)return HVM;const m=hausMat('#fefefe',0,0,1),c=m.onBeforeCompile;HVM=new T.MeshStandardMaterial({vertexColors:true,roughness:.9,side:T.DoubleSide});HVM.onBeforeCompile=q=>{c(q);
 q.vertexShader=q.vertexShader.replace('attribute vec3 aT;','attribute vec3 aT;attribute vec3 aX;varying float hA,hB,hH;').replace('hU=uv;','hU=uv;hA=aX.x;hB=aX.y;hH=aX.z;');
 q.fragmentShader=q.fragmentShader.replace('uniform float hA,hB,hH,hN;','varying float hA,hB,hH;uniform float hN;').replace('float so=1.-smoothstep(.55-w.y',`if(hB>1.5){c=diffuseColor.rgb;if(hB<2.5){vec2 z=p/vec2(.3,.34);z.x+=step(1.,mod(floor(z.y),2.))*.5;vec2 r=fract(z);c*=mix(1.,.7+.55*hh(floor(z)),mi)*(.72+.45*hn(p*.5))*mix(1.,.66+.34*smoothstep(.0,.3,r.y),nah);c=mix(c,vec3(.3,.31,.22),.35*smoothstep(.62,.85,hn(p*.8+9.)));hNo+=vec2((r.x-.5)*1.1,(.5-r.y)*.5)*nah;}else{c*=.85+.25*gr;}diffuseColor.rgb=c;}
 else{float so=1.-smoothstep(.55-w.y`).replace('hRo=mix(.9,.05,hGl);}}\n diffuseColor.rgb=c;}','hRo=mix(.9,.05,hGl);}}\n diffuseColor.rgb=c;}}')};HVM.customProgramCacheKey=()=>'haus85v';return HVM}
function aarauHaeuser(AG,bY){const ST={},C=l=>l.map(c=>new T.Color(c)),WAND=C(['#efe8d8','#e3d3b4','#d9c3a0','#f1ede2','#cdbfa4','#e8cfae','#cfd3d2','#c9ae88','#dcc0a6','#d5d9c8']),ALT=C(['#ead9b6','#e2c08e','#d9b7a0','#efe6cf','#c9cdb8','#e6cfa0','#d6a98a','#dcd6c6']),ZI=C(['#8a4a34','#7a4030','#96553a','#6e3a2c','#83503c']),GR=C(['#8d9296','#7c8286','#9a9c98']),BT=C(['#b7b4aa','#a9a9a4','#c2bdb0']),BK=C(['#9a5238','#8a4530']);
 AKH.forEach((h,n)=>{let P=[];for(let i=2;i<h.length;i+=2)P.push([h[i]/2,h[i+1]/2]);let cx=0,ce=0,lo=1e9,hi=-1e9;for(const p of P){cx+=p[0]/P.length;ce+=p[1]/P.length;const y=bY(p[0],p[1]);lo=Math.min(lo,y);hi=Math.max(hi,y)}
  let A=0;P.forEach((a,i)=>{const b=P[(i+1)%P.length];A+=(b[1]-a[1])*((a[0]+b[0])/2-cx)-(b[0]-a[0])*((a[1]+b[1])/2-ce)});if(A<0)P.reverse();const fl=Math.abs(A)/2;
  const k=Math.floor(ce/200),S=ST[k]||(ST[k]={p:[],c:[],u:[],t:[],x:[]}),sch=h[1]&1,alt=h[1]&2,z=(n*7919)%97/97,art=alt?0:!sch&&(fl>260||z<.35)?3:!sch&&z>.8?2:0,w=art===3?BT[n%3]:art===2?BK[n%2]:alt?ALT[(n*5)%8]:WAND[(n*7)%10],dc=sch?ZI[n%5]:GR[n%3],y0=lo-.6,dh=sch?Math.min(alt?5:3.6,h[0]*.36):0,y1=hi+h[0]-dh,H=y1-hi;
  const V=(x,y,e,c,u,v,t,X)=>{S.p.push(x,y,-e);S.c.push(c.r,c.g,c.b);S.u.push(u,v);S.t.push(t[0],0,-t[1]);S.x.push(...X)};
  P.forEach((a,i)=>{const b=P[(i+1)%P.length],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1e-3,t=[(b[0]-a[0])/l,(b[1]-a[1])/l],Z=art===3?3.4:3,N=Math.floor(l/Z),of=N?-(l-N*Z)/2:0,X=[art,N?0:1,H],q=[[a,0,y0],[b,l,y0],[b,l,y1],[a,0,y0],[b,l,y1],[a,0,y1]];
   for(const [p,u,y] of q)V(p[0],y,p[1],w,N?u+of:u,y-hi,t,X);
   if(sch){const aus=p=>{const x=p[0]-cx,e=p[1]-ce,m=Math.hypot(x,e)||1;return[p[0]+x/m*.55,p[1]+e/m*.55]},A2=aus(a),B2=aus(b),yT=y1-.18,sl=Math.hypot((a[0]+b[0])/2-cx,(a[1]+b[1])/2-ce,dh),D=[0,2,1];V(A2[0],yT,A2[1],dc,0,0,t,D);V(B2[0],yT,B2[1],dc,l,0,t,D);V(cx,y1+dh,ce,dc,l/2,sl,t,D)}
   else{const D=[0,3,1];for(const [p,u,y] of [[a,0,y1],[b,l,y1],[b,l,y1+.5],[a,0,y1],[b,l,y1+.5],[a,0,y1+.5]])V(p[0],y,p[1],w,u,y-hi,t,D)}});
  if(!sch){const tr=T.ShapeUtils.triangulateShape(P.map(p=>new T.Vector2(p[0],p[1])),[]);for(const t of tr)for(const i of t)V(P[i][0],y1,P[i][1],dc,P[i][0],P[i][1],[1,0],[0,3,1])}
  else if(fl>50){// Kamin
   const kx=cx+1.2,ke=ce+.8,ky=y1+dh*.55,c=BK[0],s=.45;for(const [dx,de] of [[1,0],[0,1],[-1,0],[0,-1]]){const t=[-de,dx],q=[[kx+dx*s-t[0]*s,ke+de*s-t[1]*s],[kx+dx*s+t[0]*s,ke+de*s+t[1]*s]];for(const [i,y] of [[0,ky],[1,ky],[1,ky+2.4],[0,ky],[1,ky+2.4],[0,ky+2.4]])V(q[i][0],y,q[i][1],c,i,y-ky,t,[2,1,9])}}});
 for(const k in ST){const g=new T.BufferGeometry(),s=ST[k],a=(n,l,z)=>g.setAttribute(n,new T.Float32BufferAttribute(l,z));a('position',s.p,3);a('color',s.c,3);a('uv',s.u,2);a('aT',s.t,3);a('aX',s.x,3);g.computeVertexNormals();g.computeBoundingSphere();const m=new T.Mesh(g,hausViele());m.receiveShadow=true;m.castShadow=true;AG.add(m)}}
// LABOR9-Shop im Erdgeschoss (Nero 30.12.): Glasfront zum Platz, warmes Licht, an der Wand die Bretter, die man auch wählen kann
function shopBau(g,o){const X=o.tf/2,B=11,H=3.3,T0=2.6,ra=M('#1d2124',{roughness:.45,metalness:.5}),add=(geo,m,x,y,z,ry)=>{const q=new T.Mesh(geo,m);q.position.set(x,y,z);if(ry)q.rotation.y=ry;q.castShadow=true;q.receiveShadow=true;g.add(q);return q},tex=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t};
 // Boden, Decke, Pfosten
 add(new T.BoxGeometry(T0+.3,.5,B+.3),M('#6b6a64',{roughness:.9}),X+T0/2,-.2,0);add(new T.BoxGeometry(T0+.5,.34,B+.5),ra,X+T0/2+.1,H+.15,0);if(!SK)add(new T.BoxGeometry(T0+.45,.2,B+.45),M('#f6f9fe',{roughness:1}),X+T0/2+.1,H+.42,0);
 for(let i=0;i<=5;i++)add(new T.BoxGeometry(.09,H,.09),ra,X+T0,H/2,-B/2+i*B/5);for(const s of [-1,1])add(new T.BoxGeometry(.09,H,.09),ra,X+.06,H/2,s*B/2);
 // Rückwand mit Regalen, leuchtet von selbst
 const w=tex(1408,422,(x,W,h)=>{x.fillStyle='#d9cbb0';x.fillRect(0,0,W,h);const r=zz(77);for(let i=0;i<W;i+=22){x.fillStyle='rgba(90,64,36,'+(.05+.12*r())+')';x.fillRect(i,0,20,h)}const l=x.createLinearGradient(0,0,0,h);l.addColorStop(0,'rgba(255,240,205,.75)');l.addColorStop(.5,'rgba(255,230,190,.1)');l.addColorStop(1,'rgba(40,26,12,.5)');x.fillStyle=l;x.fillRect(0,0,W,h);
  const F=['#c98a1e','#1f3a3d','#b5462c','#e9dfca','#23272f','#3cb9a0','#6a4a8c','#7fb4d0'];for(let i=0;i<9;i++){const X0=940+i*48;x.fillStyle=F[i%8];x.beginPath();x.moveTo(X0+10,120);x.lineTo(X0+34,120);x.lineTo(X0+46,150);x.lineTo(X0+38,250);x.lineTo(X0+6,250);x.lineTo(X0-2,150);x.fill();x.fillStyle='rgba(255,255,255,.75)';x.fillRect(X0+15,170,14,4)}x.fillStyle='#2a2e31';x.fillRect(930,112,450,7);for(const y of [300,360]){x.fillStyle='#5a4632';x.fillRect(930,y+34,450,8);for(let i=0;i<12;i++){x.fillStyle=F[(i*3+y)%8];x.fillRect(940+i*36,y+8,28,26)}}wort(x,60,24,250,'#14202e',PETROL)});
 const wm=new T.MeshStandardMaterial({map:w,emissive:'#ffffff',emissiveMap:w,emissiveIntensity:.62,roughness:.9});add(new T.PlaneGeometry(B-.1,H-.1),wm,X+.06,H/2,0,Math.PI/2);
 const bo=(art,q,z,l,y)=>{const c=brettKachel(art,q),t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.center.set(.5,.5);const m=new T.Mesh(new T.PlaneGeometry(l,l*150/520),new T.MeshStandardMaterial({map:t,transparent:true,alphaTest:.4,roughness:.4,emissive:'#fff',emissiveMap:t,emissiveIntensity:.35,side:T.DoubleSide}));m.rotation.order='YXZ';m.rotation.y=Math.PI/2;m.rotation.z=Math.PI/2;m.position.set(X+.3,y,z);g.add(m)};
 RIDER.BRETTER.forEach((q,i)=>bo('snow',q,B/2-1-i*.72,2.35,1.62));RIDER.SKATES.slice(0,4).forEach((q,i)=>bo('skate',q,.75-(i%2)*.55,1.25,2.35-Math.floor(i/2)*1.35));
 // Tisch, Glas, Schriftzug
 add(new T.BoxGeometry(1,.85,2.4),M('#7a5a3a',{roughness:.7}),X+1.4,.45,-3);add(new T.BoxGeometry(.9,.95,1.6),ra,X+1.3,.5,2.9);
 const gl=new T.MeshPhysicalMaterial({color:'#cfe0e6',transparent:true,opacity:.16,roughness:.04,metalness:0,envMapIntensity:1.8,depthWrite:false});add(new T.PlaneGeometry(B,H),gl,X+T0,H/2,0,Math.PI/2).castShadow=false;for(const s of [-1,1])add(new T.PlaneGeometry(T0,H),gl,X+T0/2,H/2,s*B/2,s>0?0:Math.PI).castShadow=false;
 const s=tex(1024,190,(x,W,h)=>{x.clearRect(0,0,W,h);wort(x,512-300,10,600,'#ffffff',MINT)}),sm=new T.Mesh(new T.PlaneGeometry(5.4,1),new T.MeshStandardMaterial({map:s,transparent:true,emissive:'#fff',emissiveMap:s,emissiveIntensity:1.1,depthWrite:false}));sm.position.set(X+T0+.37,H+.95,0);sm.rotation.y=Math.PI/2;add(new T.BoxGeometry(.12,1.05,5.8),ra,X+T0+.28,H+.92,0);g.add(sm)}

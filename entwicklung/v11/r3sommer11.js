// ===== Runde 96: Fernland von Laax im Sommer (gleiches Netz, gleiche Karte wie im Winter) und die Kühe =====
FERNO.laaxs={...FERNO.laax,so:1};
const FERNSL=`{float hm=mu+(n1-.5)*260.+(n2-.5)*90.;vec3 wi=mix(vec3(.16,.26,.07),vec3(.25,.29,.115),smoothstep(1350.,2150.,hm))*(.68+.34*n2+.12*n4);
wi=mix(wi,vec3(.33,.31,.25)*(.66+.5*n1),smoothstep(2300.,2680.,hm));c=mix(wi,mix(vec3(.022,.05,.018),vec3(.06,.1,.032),n2)*(.6+.35*n1+.6*n4),wa);
float fl=smoothstep(.52,.68,ny+(n1-.5)*.24);c=mix(mix(vec3(.2,.195,.19),vec3(.43,.41,.38),ba)*(.62+.5*n1),c,fl);float sn=smoothstep(2780.,2960.,hm)*smoothstep(.66,.8,ny);c=mix(c,vec3(.9,.92,.95),sn);
c=mix(c,vec3(.34,.335,.32),smoothstep(.3,.65,um.g)*.8);float wz=smoothstep(.45,.75,um.b);c=mix(c,vec3(.06,.13,.14),wz);fW=wz;fS=mix(1.06,.45,wa)*fl;}`;
// Kuh: Rumpf, Hals, Kopf, Beine, Glocke. Drei gemeinsame Netze je Farbe, steht still und frisst
const KUHF=[['#7a5a42','#cdbba6'],['#8d8076','#e3dccf'],['#4a352a','#8d7460'],['#a89784','#efe8dc']],KUHM={};
INNEN11.kuh11=o=>{const g=new T.Group(),k=o.f+(o.f%2?'f':'s');if(!KUHM[k]){const t=new Teile(),[a,b]=KUHF[o.f],fr=o.f%2,B=(x,y,z,f,px,py,pz,rx=0)=>t.add(new T.BoxGeometry(x,y,z),f,px,py,pz,rx,0,0);
  t.add(new T.SphereGeometry(.5,12,9).scale(.78,.84,1.5),a,0,1.0,0.02);t.add(new T.SphereGeometry(.42,12,9).scale(.8,.86,.95),a,0,1.1,-0.42);t.add(new T.SphereGeometry(.42,12,9).scale(.84,.88,.95),a,0,1.12,0.48);t.add(new T.SphereGeometry(.2,8,6).scale(1.1,.7,1.2),b,0,.66,.5);
  if(fr){t.stab([0,1.08,-.62],[0,.6,-1.1],.2,a,8);t.add(new T.SphereGeometry(.2,10,8).scale(.72,.78,1.45),a,0,.42,-1.24,.85);t.add(new T.SphereGeometry(.125,9,7).scale(.9,.85,1.25),b,0,.27,-1.38);for(const s of [-1,1]){B(.2,.09,.05,a,s*.2,.6,-1.12);t.stab([s*.09,.64,-1.14],[s*.2,.8,-1.22],.022,'#e9e0cc',5)}t.add(new T.CylinderGeometry(.05,.09,.13,8),'#c69a3c',0,.62,-.86)}
  else{t.stab([0,1.06,-.6],[0,1.4,-1.08],.22,a,8);t.add(new T.SphereGeometry(.2,10,8).scale(.78,.84,1.5),a,0,1.4,-1.26,.35);t.add(new T.SphereGeometry(.125,9,7).scale(.92,.88,1.25),b,0,1.32,-1.46);for(const s of [-1,1]){B(.2,.09,.05,a,s*.21,1.5,-1.12);t.stab([s*.09,1.53,-1.12],[s*.2,1.66,-1.16],.022,'#e9e0cc',5)}t.add(new T.CylinderGeometry(.05,.09,.13,8),'#c69a3c',0,.98,-.96)}
  for(const s of [-1,1])for(const z of [-.58,.6])t.stab([s*.24,.9,z],[s*.24,-.25,z],.075,a,6);t.stab([0,1.25,.82],[0,.5,.95],.025,a,5);B(.07,.18,.06,b,0,.45,.95);KUHM[k]=new T.Mesh(t.fertig(),BKUN)}
 const m=KUHM[k].clone();m.castShadow=true;g.add(m);g.scale.setScalar(.92);g.rotation.y=o.ro;return g};

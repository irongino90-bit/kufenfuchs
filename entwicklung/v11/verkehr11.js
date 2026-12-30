
// ===== Variante 11, Runde 38: Verkehr in Aarau. Autos fahren auf den echten Strassen rechts, bremsen vor Kurven, vor einander und vor dem Fahrer. Strassennetz © OpenStreetMap-Mitwirkende (ODbL), die Fahrten sind erfunden =====
const AVK=(()=>{const K=AARI.vk.map(e=>{const p=[];for(let i=1;i<e.length;i+=2)p.push([e[i]/10,e[i+1]/10]);const L=[0];for(let i=1;i<p.length;i++)L.push(L[i-1]+Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]));return{b:e[0]/10,p,L,l:L[L.length-1]}}),N=new Map(),k=p=>Math.round(p[0]*10)+','+Math.round(p[1]*10);K.forEach((e,i)=>{for(const [p,z] of [[e.p[0],0],[e.p[e.p.length-1],1]]){const q=k(p);if(!N.has(q))N.set(q,[]);N.get(q).push([i,z])}});
 // Ort auf Strasse e bei Weg u, Richtung z (1 vorwärts, -1 rückwärts): [x, d, ux, ud] in Fahrtrichtung
 const bei=(e,u,z)=>{const w=z>0?u:e.l-u;let i=1;while(i<e.L.length-1&&e.L[i]<w)i++;const a=e.p[i-1],b=e.p[i],l=e.L[i]-e.L[i-1]||1e-3,f=klem((w-e.L[i-1])/l,0,1),ux=(b[0]-a[0])/l*z,ud=(b[1]-a[1])/l*z;return[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,ux,ud]};
 // Nächste Strasse am Ende: lieber geradeaus und lieber die grosse, nie zurück, ausser es ist eine Sackgasse
 const naechst=(i,z,r)=>{const e=K[i],n=N.get(k(z>0?e.p[e.p.length-1]:e.p[0]))||[],v=bei(e,e.l,z);let m=null,g=0;for(const [j,s] of n){if(j===i&&n.length>1)continue;const zz_=s?-1:1,w=bei(K[j],0,zz_),c=v[2]*w[2]+v[3]*w[3];if(c<-.8&&n.length>1)continue;const G=(.25+Math.max(0,c+.3))*K[j].b*(.4+r());if(G>g){g=G;m=[j,zz_]}}return m};
 return{K,N,bei,naechst}})();
const VERK={L:[],n:22,w:'',R:Math.random,
 an(){return OFFEN.an&&WE==='oaarau'&&CFG.bleute!==2},
 // Neu einsetzen: ausser Sicht, 70 bis 230 m weg
 setz(c){const O=OFFEN,G=AARI.G;for(let t=0;t<40;t++){const i=Math.floor(this.R()*AVK.K.length),e=AVK.K[i];if(e.l<12)continue;const z=this.R()<.5?1:-1,u=this.R()*e.l,p=AVK.bei(e,u,z),r=Math.hypot(p[0]-O.px,p[1]-O.pd);if(r<70||r>230||p[0]<G[0]+5||p[0]>G[1]-5||p[1]<G[2]+5||p[1]>G[3]-5)continue;if(this.L.some(o=>o!==c&&o.i!==undefined&&Math.hypot(o.x-p[0],o.d-p[1])<14))continue;Object.assign(c,{i,z,u,v:6,a:0,x:p[0],d:p[1],h:Math.atan2(p[2],p[3]),n:null,wt:0});this.ort(c,1);return true}return false},
 ort(c,dt){const e=AVK.K[c.i],p=AVK.bei(e,c.u,c.z),s=e.b/4,x=p[0]+p[3]*s,d=p[1]-p[2]*s,zi=Math.atan2(p[2],p[3]);let w=zi-c.h;w-=Math.round(w/6.283185)*6.283185;const k=dt>=1?1:1-Math.exp(-dt*Math.max(2.5,c.v*.9));c.h+=w*k;c.x+=(x-c.x)*k;c.d+=(d-c.d)*k;c.wi=Math.abs(w)},
 tick(dt){if(!this.an()){this.L.length=0;return}const s=S,O=OFFEN;if(!s||dt<=0)return;if(this.w!==BAU){this.w=BAU;this.L.length=0}const n=CFG.bleute===1?32:this.n;while(this.L.length<n){const k=this.L.length,F=['#f2f2f0','#2b2f36','#9aa3ab','#7f1d1d','#1f3a5f','#c9b48a','#3f5a4a'];this.L.push({m:k%7===3?'lieferwagen':'auto',f:k%7===3?'#f2f2f0':F[k%7]})}while(this.L.length>n)this.L.pop();
  const fx=O.px,fd=O.pd,fv=s.v2||0;
  for(const c of this.L){if(c.i===undefined||Math.hypot(c.x-fx,c.d-fd)>280){if(!this.setz(c)){c.i=undefined;c.x=1e5;c.d=1e5}continue}
   const e=AVK.K[c.i],hx=Math.sin(c.h),hd=Math.cos(c.h);let soll=e.b>=6.6?11.5:8;
   // Kurve oder Kreuzung voraus
   const rest=e.l-c.u;if(rest<26){if(!c.n)c.n=AVK.naechst(c.i,c.z,this.R);if(c.n){const a=AVK.bei(e,e.l,c.z),b=AVK.bei(AVK.K[c.n[0]],1,c.n[1]),q=a[2]*b[2]+a[3]*b[3];if(q<.9)soll=Math.min(soll,Math.sqrt((q<.4?14:36)+2*2.6*Math.max(0,rest)))}else soll=Math.min(soll,Math.max(1,rest*.6))}{const a=AVK.bei(e,Math.min(e.l,c.u+9),c.z),q=a[2]*hx+a[3]*hd;if(q<.93)soll=Math.min(soll,3+7*Math.max(0,q))}
   // Fahrer auf der Spur: rechtzeitig bremsen und warten. In der Luft zählt er auch, er kommt wieder herunter
   {const X=fx-c.x,D=fd-c.d,v=X*hx+D*hd,q=Math.abs(X*hd-D*hx);if(v>0&&v<32&&q<2.3+(v<8?.5:0))soll=Math.min(soll,Math.sqrt(2*5*Math.max(0,v-5.4)));let vo=v>0&&v<12&&q<2.4;if(X*X+D*D<1000)for(let w=3;w<30;w+=3){const e2=c.u+w<=e.l?null:c.n&&AVK.K[c.n[0]],b=e2?AVK.bei(e2,Math.min(e2.l,c.u+w-e.l),c.n[1]):AVK.bei(e,Math.min(e.l,c.u+w),c.z),sb=(e2||e).b/4;if(Math.hypot(b[0]+b[3]*sb-fx,b[1]-b[2]*sb-fd)<2.3){soll=Math.min(soll,Math.sqrt(2*5*Math.max(0,w-5.4)));if(w<14)vo=true;break}}c.vorn=vo}
   for(const o of this.L){if(o===c||o.i===undefined)continue;const X=o.x-c.x,D=o.d-c.d,v=X*hx+D*hd,q=Math.abs(X*hd-D*hx);if(v>0&&v<20&&q<1.7&&Math.sin(o.h)*hx+Math.cos(o.h)*hd>-.3)soll=Math.min(soll,Math.sqrt(2*4*Math.max(0,v-6.5)))}
   c.v+=klem(soll-c.v,-8*dt,2.6*dt);if(c.v<.05&&soll<.1)c.v=0;c.wt=c.v<.3&&!c.vorn?c.wt+dt:0;if(c.wt>14&&Math.hypot(c.x-fx,c.d-fd)>45){this.setz(c);continue}
   c.u+=c.v*dt;if(c.u>=e.l){const m=c.n||AVK.naechst(c.i,c.z,this.R);if(!m){if(!this.setz(c))c.i=undefined;continue}const r=c.u-e.l;c.i=m[0];c.z=m[1];c.u=Math.min(r,AVK.K[c.i].l);c.n=null}
   this.ort(c,dt);const G=AARI.G;if(c.x<G[0]-20||c.x>G[1]+20||c.d<G[2]-20||c.d>G[3]+20){this.setz(c);continue}
   // Berührung: wer in ein Auto fährt, stürzt. Ein stehendes Auto lässt einen langsamen Fahrer nur abprallen
   if(mode==='play'&&!s.fall&&!(s.safe>0)&&!s.grind&&!(s.count>0)){const X=fx-c.x,D=fd-c.d,v=X*Math.sin(c.h)+D*Math.cos(c.h),q=X*Math.cos(c.h)-D*Math.sin(c.h),la=c.m==='auto'?2.2:2.7,ho=c.m==='auto'?1.4:2.2;if(Math.abs(v)<la&&Math.abs(q)<1.05&&s.y<bergY(s.x,s.d)+ho){if(fv>3||c.v>2)crash(c.m==='auto'?'Auto erwischt':'In den Lieferwagen gefahren');else s.v=0}}}}};
window.VERK=VERK;
{const u0=upd;upd=function(dt){u0(dt);if(mode==='play'||VERK.L.length&&!VERK.an())VERK.tick(Math.min(.05,dt))}}

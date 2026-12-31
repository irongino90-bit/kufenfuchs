
// ===== Variante 11, Runde 49 (Nachtliste: «Pont Neuf: von der Brücke zuschauen»): oben am Geländer stehen und zusehen, wie unten einer durchfährt. Drei aufgenommene Fahrten (fern/zuschau.json, gefahren vom Autopiloten im echten Spiel), abgespielt mit der Wiederholung. Dieselbe Sicht gibt es für den eigenen Lauf =====
const ZUS={an:0,br:0,n:0,D:null,W:.1742,y0(){return grundY(PONT)},
 // Stelle auf der Brücke (l der Fahrbahn entlang, q quer) in der Welt
 ort(l,q){const c=Math.cos(this.W),n=Math.sin(this.W);return[-(l*c+q*n),PONT-l*n+q*c]},hoch(l){return this.y0()+11.12-1.1*(l/59.5)**2},
 roll(q,n){if(q.l)return q.l;const o=[],r=q.r;for(let i=0;i<r.length;i+=2)for(let k=0;k<r[i+1];k++)o.push(r[i]);return o},
 // Datei zu Zuständen, wie sie die Wiederholung aufnimmt
 zustand(L,s0,dt){const e=o=>{const r={};for(const k in o)r[k]=this.roll(o[k]);return r},s=e(L.s),f=e(L.f),t=this.roll(L.t),k=this.roll(L.k),R=[];for(let i=0;i<L.z;i++){const a=Object.assign({},s0),b={};for(const q in s){const v=s[q][i];a[q]=v===null&&!(q in s0)?undefined:v}for(const q in f)b[q]=f[q][i];a.gen=s0.gen+1;a.opp=[];a.film=a.log=null;R.push({T:i*dt,s:a,f:b,X:[a.x,a.d],h:0,t:t[i]||0,k:k[i]||0,d:0,m:0,K:null,P:null})}return R},
 async lad(){if(!this.D){const r=await fetch('fern/zuschau.json?v='+encodeURIComponent(window.STAND||''));if(!r.ok)throw r.status;this.D=await r.json()}return this.D},
 los(){const s=S;s.sw=null;s.count=0;mode='pause';show('');const g=s.gen;this.lad().then(()=>{if(S!==s||s.gen!==g||mode!=='pause')return;this.fahrt(this.n)}).catch(()=>{if(S!==s)return;menu();const u=document.getElementById('unter');if(u)u.textContent='Die Fahrten zum Zuschauen lassen sich gerade nicht laden.'})},
 fahrt(n){const D=this.D;this.n=n%D.L.length;WIED.haken();WIED.R=this.zustand(D.L[this.n],WIED.kopie(S),D.dt);WIED.S=WE;this.warte=0;if(!WIED.an){mode='pause';this.an=1;if(!WIED.auf()){this.an=0;menu();return}}else{WIED.M=WIED.momente();FOTO.d.querySelectorAll('[id^=wm]').forEach(e=>e.remove())}
  WIED.p=0;WIED.pa=undefined;WIED.v=1;WIED.lauf=1;WIED.u=0;WIED.text();this.sicht(1);const t=document.getElementById('zusn');if(t)t.textContent=D.L[this.n].n},
 sicht(an){this.br=an?1:0;if(an){if(DRO.an)DRO.aus();FOTO.steh=null;this.sa=[FOTO.a,FOTO.e];this.K=null;this.kam(1)}else if(!DRO.an)FOTO.dr=null;if(R3.zus)R3.zus(this.br);this.ruhig(this.an&&an);const b=document.getElementById('wbru');if(b)b.setAttribute('aria-pressed',String(!!an));if(b)b.textContent=an?'Kamera lösen':'Von der Brücke'},
 // Blick vom Geländer; ist er unten durch, geht man auf die andere Seite
 kam(neu){const t=performance.now()/1000,dt=Math.min(.1,Math.max(0,t-(this.kt||t)));this.kt=t;const q=WIED.ton&&!neu?WIED.ton.s:WIED.R[WIED.bei(WIED.p)].s,K=this.K||(this.K={q:q.d>PONT-16?8.75:WIED.p<.5?-3.2:-8.75,l:klem(-q.x*.45,-16,16)}),zq=q.d>PONT-16?8.75:-8.75,e=1-Math.exp(-dt*3.2);
  {const v=K.q>-8.7&&K.q<0&&zq<0?1.9:13;K.q+=klem(zq-K.q,-v*dt,v*dt)} // am Anfang gemütlich ans Geländer
  K.l+=(klem(-q.x*.45,-16,16)-K.l)*e*.5;const P=this.ort(K.l,K.q),y=this.hoch(K.l)+1.72,dx=q.x-P[0],dd=q.d-P[1],w=Math.hypot(dx,dd),r=Math.hypot(w,y-q.y-1),innen=Math.abs(K.q)<7.6;let pi=Math.atan2(q.y+1-y,w);if(innen)pi=Math.max(pi,-.42);const a=Math.atan2(dx,dd),fov=innen&&zq<0?56:klem(2*Math.atan(6.5/Math.max(1,r))*57.3,17,54);
  if(K.a===undefined||neu){K.a=a;K.pi=pi;K.f=fov}else{let g=a-K.a;g-=Math.round(g/6.283185)*6.283185;const s=1-Math.exp(-dt*(innen?6:11));K.a+=g*s;K.pi+=(pi-K.pi)*s;K.f+=(fov-K.f)*Math.min(1,dt*(fov<K.f?1.6:3))}
  FOTO.dr={x:P[0],d:P[1],y:y,a:K.a,pi:K.pi,ro:0,fov:K.f}},
 // Beim Zuschauen von der Brücke stehen nur die wichtigsten Knöpfe da, mit gelöster Kamera alle
 ruhig(an){for(const e of [document.getElementById('wleiste'),document.getElementById('fotos'),...(FOTO.d?[...FOTO.d.children].filter(e=>e.style.flexDirection==='column'):[])])if(e){if(an){if(e.zv===undefined)e.zv=e.style.display;e.style.display='none'}else if(e.zv!==undefined){e.style.display=e.zv;e.zv=undefined}}const t=document.getElementById('zusn');if(t)t.style.display=an?'':'none'},
 // Eigener Lauf: lohnt sich die Sicht?
 nah(){return WE==='aare'&&WIED.R.some(q=>q.X[1]>PONT-150&&q.X[1]<PONT+150)},
 takt(){if(this.br&&!DRO.an){if(Math.abs(FOTO.a-this.sa[0])+Math.abs(FOTO.e-this.sa[1])>.05||FOTO.steh)this.sicht(0);else this.kam()}
  if(this.an&&!WIED.lauf&&!WIED.zieht&&!CLIP.an&&!WIED.rec&&WIED.p>=WIED.R[WIED.R.length-1].T-.01){const t=performance.now();if(!this.warte)this.warte=t;else if(t-this.warte>1400)this.fahrt(this.n+1)}else this.warte=0},
 knopf(id,t,f){const b=document.createElement('button');b.className='sec';b.id=id;b.textContent=t;b.style.pointerEvents='auto';b.onclick=f;return b},
 bau(){const R=FOTO.d&&FOTO.d.firstElementChild,w=document.getElementById('wsteh');if(!R||!w||!(this.an||this.nah()))return;R.insertBefore(this.knopf('wbru','Von der Brücke',()=>this.sicht(!this.br)),w);
  if(this.an){R.insertBefore(this.knopf('wnae','Nächste Fahrt',()=>this.fahrt(this.n+1)),w);const t=document.createElement('div');t.id='zusn';t.style.cssText='position:absolute;left:max(12px,var(--sl,env(safe-area-inset-left)));top:12px;font:700 17px system-ui,sans-serif;color:#fff;text-shadow:0 1px 5px rgba(0,0,0,.75);pointer-events:none';FOTO.d.append(t);w.style.display='none'}},
 zu(){if(this.br)this.sicht(0);FOTO.dr=null;if(this.an){this.an=0;WIED.R=[];menu()}}};
window.ZUS=ZUS;
EV_AARE.push({id:'bzusch',name:'Vom Pont Neuf zuschauen',sub:'Du stehst oben auf der Brücke, unten zieht die Winde einen Surfer durch. Drei Fahrten.',a:520,b:1018,x:0,zusch:1});
{const s0=start;start=function(){const r=s0.apply(this,arguments);if(S&&S.E&&S.E.zusch)ZUS.los();return r}}
{const b0=WIED.bau;WIED.bau=function(){const r=b0.apply(this,arguments);ZUS.br=0;ZUS.bau();return r};const l0=WIED.leiste;WIED.leiste=function(){l0.apply(this,arguments);ZUS.takt()}}
{const z0=FOTO.zu;FOTO.zu=function(){const w=WIED.an;const r=z0.apply(this,arguments);if(w)ZUS.zu();return r}}

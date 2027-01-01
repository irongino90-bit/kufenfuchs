
// ===== Variante 11, Runde 78 (Nero 31.12.: der echte Laden in Erlinsbach, derselbe an der Talstation in Laax, hineingehen, Kasse, Umkleide) =====
// Der Laden hat eigene Masse: u = Meter vor der Front (innen negativ), v = Meter entlang der Front. Hinein kommt man nur zu Fuss.
const LADN={Y:{},Q:null,k:'',alt:null,
 // Möbel, durch die man nicht gehen kann: [u von, bis, v von, bis], Platz für die Schultern eingerechnet
 BLK:[[-4.4,-.3,-2.3,-.42],[-3.05,-.3,.66,2.3],[-7.4,-5,-2.3,-.72],[-7,-3.8,1.3,2.3],[-9.5,-7.6,1.25,2.3]],
 // Plätze, an denen etwas geht: [u, v, Umkreis, Name, Knopf]
 ORT:[[-6.2,-.45,1.35,'kasse','Zur Kasse'],[-8.5,.9,1.3,'umkleide','In die Umkleide'],[-2.3,.35,1.5,'brett','Brett aussuchen']],
 lage(){if(!OFFEN.an||WE!=='oerli'&&WE!=='laax')return null;const W=OFFEN.W,R=W.resort&&W.resort.haus,k=WE+(WE==='laax'?R&&R.join():'');if(k===this.k)return this.Q;this.k=k;let q=null;
  if(WE==='oerli'){const f=ERL.f,tx=(f.b[0]-f.a[0])/f.l,td=(f.b[1]-f.a[1])/f.l;q={x:f.a[0]+tx*4.72,d:f.a[1]+td*4.72,nx:f.nx,nd:f.nd}}else if(R)q={x:R[0]+Math.cos(R[2])*R[3],d:R[1]-Math.sin(R[2])*R[3],nx:Math.cos(R[2]),nd:-Math.sin(R[2]),haus:1};
  if(q){q.tx=-q.nd;q.td=q.nx;q.y=this.Y[WE](q.x+q.nx,q.d+q.nd,1)+.2}return this.Q=q},
 lok(x,d){const q=this.lage();if(!q)return null;const a=x-q.x,b=d-q.d;if(a*a+b*b>900)return null;return[a*q.nx+b*q.nd,a*q.tx+b*q.td]},
 welt(u,v){const q=this.Q;return[q.x+q.nx*u+q.tx*v,q.d+q.nd*u+q.td*v]},
 frei(u,v){if(u>=.35)return true;if(u>-.6&&Math.abs(v)<.42)return true;return u<=-.45&&u>=-11.5&&Math.abs(v)<1.95&&!this.BLK.some(b=>u>b[0]&&u<b[1]&&v>b[2]&&v<b[3])},
 zu(x,d){const q=this.lok(x,d);return!!q&&q[0]<.25&&q[0]>-12.6&&Math.abs(q[1])<2.6},
 raum(u,v){return u<-.2&&u>-12&&Math.abs(v)<2.25},
 drin(){const s=S;if(!s||!s.zuFuss||!OFFEN.an)return false;const q=this.lok(OFFEN.px,OFFEN.pd);return!!q&&this.raum(q[0],q[1])},
 stell(s,u,v,th){const O=OFFEN,P=this.welt(u,v),t=th===undefined?O.th:th,c=Math.cos(t),n=Math.sin(t);O.setz(t,P[0]-(s.x*c+s.d*n),P[1]-(-s.x*n+s.d*c));O.px=P[0];O.pd=P[1];O.lp=P;O.ly=undefined;O.fP=null;s.y=surf(s.x,s.d)},
 fuss(s){s.zuFuss=1;s.be=null;s.gb=undefined;s.fuss=0;s.fussKam=0;s.puN=0;s.puP=undefined;s.gehPh=0;s.gehT=s.abT=s.t;s.absT=0;s.kp=null;s.combo=null;s.bt=null;s.v=s.wv=s.vx=0;OFFEN.wend=0},
 rein(){const s=S,q=this.lage();if(!q||!s||mode!=='play'||s.air||s.lift||s.grind||s.count>0||!FUSS.sport())return false;this.fuss(s);this.stell(s,-2.8,.12,Math.atan2(-q.nx,-q.nd));this.alt=[-2.8,.12];toast('Im Laden. Zu Fuss herumgehen',1);return true},
 raus(){const s=S,q=this.lage();if(!q||!s)return;this.fuss(s);this.stell(s,1.5,0,Math.atan2(q.nx,q.nd));this.alt=null},
 platz(){if(!this.drin())return null;const q=this.lok(OFFEN.px,OFFEN.pd);if(q[0]>-1.15)return['raus','Hinaus'];let b=null,m=9;for(const o of this.ORT){const w=Math.hypot(q[0]-o[0],q[1]-o[1]);if(w<o[2]&&w<m){m=w;b=[o[3],o[4]]}}return b},
 tun(n){if(n==='raus')return this.raus();pause();if(n==='kasse')return this.kasse&&this.kasse();window.RIDERVON='pausem';document.getElementById('riderb').click();const t=[...document.querySelectorAll('#riderm .reit button')],k=n==='brett'?t[2]:t.find(b=>/Kleider/.test(b.textContent))||t[1];if(k)k.click()},
 // Kamera im Raum: hinter ihm, aber nie durch eine Wand
 kam(R){const O=OFFEN,P=O.v2r(R.x,R.d-2.9),q=this.lok(P[0],P[1]);if(!q)return null;const u=klem(q[0],-11.2,-.5),v=klem(q[1],-1.75,1.75),z=this.welt(u,v),p=O.r2v(z[0],z[1]);return[p.x!==undefined?p.x:p[0],p.d!==undefined?p.d:p[1]]}};
{for(const w of ['oerli','laax']){const W=OW[w],y0=W.Y,m0=W.mauer;LADN.Y[w]=y0;
  // o = 1 fragt nach dem gezeichneten Gelände: im Laden liegt es tiefer als der Boden
  W.Y=(x,d,o)=>{if(WE!==w||!OFFEN.an)return y0(x,d,o);const q=LADN.lok(x,d);if(!q||q[0]>.3||q[0]<-13||Math.abs(q[1])>2.7)return y0(x,d,o);if(o)return q[0]<-.9?Math.min(y0(x,d,o),LADN.Q.y-.7):y0(x,d,o);return Math.abs(q[1])<2.3&&q[0]>-12.1?LADN.Q.y:y0(x,d,o)};
  W.mauer=(x,d)=>{if(WE!==w||!OFFEN.an)return m0?m0(x,d):0;const q=LADN.lok(x,d);if(q){if(S&&S.zuFuss&&q[0]<.7&&q[0]>-12&&Math.abs(q[1])<2.3&&LADN.frei(q[0],q[1]))return 0;if(LADN.Q.haus&&q[0]<.3&&q[0]>-15.3&&Math.abs(q[1])<8.8)return LADN.Q.y+17}return m0?m0(x,d):0}}
 // An Wänden und Möbeln entlanggleiten statt zurückprallen
 const n0=offenNach;offenNach=function(s,dt){if(s&&s.zuFuss&&!s.air&&mode==='play'&&OFFEN.an){const P=OFFEN.v2r(s.x,s.d),q=LADN.lok(P[0],P[1]);if(q&&q[0]<1&&q[0]>-12.6&&Math.abs(q[1])<2.7){const a=LADN.alt;if(LADN.frei(q[0],q[1]))LADN.alt=q;else if(a){const z=LADN.frei(q[0],a[1])?[q[0],a[1]]:LADN.frei(a[0],q[1])?[a[0],q[1]]:a;LADN.stell(s,z[0],z[1]);LADN.alt=z}}else LADN.alt=null}return n0(s,dt)}}
if(typeof document!=='undefined'&&typeof addEventListener==='function')addEventListener('load',()=>{const E=(n,t,c)=>{const e=document.createElement(n);if(t)e.textContent=t;if(c)e.className=c;return e},W=document.getElementById('root')||document.body,st=E('style','');
 st.textContent='#ladb{position:fixed;z-index:6;left:50%;bottom:calc(112px + env(safe-area-inset-bottom));transform:translateX(-50%);display:none;border:0;border-radius:99px;background:#ffd23e;color:#14202e;font:800 17px system-ui,sans-serif;padding:13px 24px;touch-action:none}#root[data-hoch] #ladb{bottom:300px}#kassm .bon{display:grid;gap:10px;padding:14px 18px 26px;max-width:620px;margin:0 auto;width:100%;box-sizing:border-box;text-align:left}#kassm .po{display:grid;grid-template-columns:minmax(90px,170px) 1fr;gap:14px;align-items:center;background:rgba(255,255,255,.07);border-radius:12px;padding:10px 14px}#kassm .po canvas{width:100%;height:auto;display:block}#kassm .po b{display:block;font-size:17px;color:#fff}#kassm .po span,#kassm p{font-size:15px;color:#d5dde5;margin:0}#kassm a{display:block;text-align:center;background:#ffd23e;color:#14202e;font:800 17px system-ui,sans-serif;border-radius:12px;padding:14px;text-decoration:none}';document.head.append(st);
 const b=E('button','');b.id='ladb';W.append(b);b.addEventListener('touchstart',e=>e.stopPropagation(),{passive:true});b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();const p=LADN.platz();if(mode==='play'&&p)LADN.tun(p[0])});
 setInterval(()=>{const p=mode==='play'?LADN.platz():null;b.style.display=p?'block':'none';if(p&&b.textContent!==p[1])b.textContent=p[1]},150);
 const ov=E('div','','ov mb');ov.id='kassm';document.getElementById('pausem').after(ov);{const s0=show;show=function(id){s0(id);ov.classList.toggle('on',id==='kassm')}}
 const k=E('div','','kopf'),z=E('button','‹ Zurück','zur'),l=E('div','','bon');z.onclick=()=>show('pausem');k.append(z,E('b','Kasse'),E('span',''));ov.append(k,l);
 LADN.kasse=()=>{const D=RIDER.d||{},eig=(a,L)=>typeof EIG!=='undefined'?EIG.q(a,L[D[a]||0]||L[0]):L[D[a]||0]||L[0],P=[['snow',eig('b',RIDER.BRETTER),'Snowboard'],['skate',eig('bs',RIDER.SKATES),'Skateboard']],o=OBER.an(),po=(c,n,t)=>{const e=E('div','','po'),d=E('div','');d.append(E('b',n),E('span',t));e.append(c,d);return e};
  l.replaceChildren(E('p','Das nimmst du mit:'),...P.map(([a,q,t])=>po(brettKachel(a,q),q.n||'Dein Brett',t)));if(o)l.append(po(OBER.kachel(o[0],0),'Dein Oberteil','Pulli oder T-Shirt mit Motiv'));
  l.append(E('p','Im Spiel kostet nichts etwas. Es gehört dir schon alles.'));const a=E('a','Zum echten Laden im Netz');a.href='https://www.labor9.ch';a.target='_blank';a.rel='noopener';l.append(a);show('kassm');ov.scrollTop=0}});

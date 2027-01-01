
// ===== Variante 11, Runde 86 (Nero 31.12.: Home und Shop als eigene Orte am Anfang der Karte, Home selber einrichten mit allen Sportgeräten) =====
// Die Wohnung ist frei erfunden. u = -d, v = x (gleiche Masse wie im Laden): vorn das Garagentor, hinten das Fenster
const HEIM={X:5.8,D:13,g:null,da:0,Q:{x:0,d:0,nx:0,nd:-1,tx:1,td:0,y:0,heim:1},
 // id: [Name, Breite, Tiefe, x, d, Vierteldrehung, begehbar]
 DING:{sofa:['Sofa',2.3,.95,1.7,9.1,1],tv:['Fernseher',1.9,.42,5.45,9.1,3],tisch:['Couchtisch',1.1,.6,3.3,9.1,1],teppich:['Teppich',3.2,2.3,3.2,9.1,1,1],bett:['Bett',1.6,2.1,-4.8,11.8,0],essen:['Esstisch',1.5,.85,-1.1,11.3,0],pflanze:['Pflanze',.6,.6,5.3,11.3,0],lampe:['Stehlampe',.45,.45,1.6,7.4,0],vitrine:['Vitrine',1.3,.42,5.45,6.5,3],kleider:['Kleiderständer',1.5,.55,5.35,4.3,3],werk:['Werkbank',1.9,.7,-5.3,6.3,1],bmx:['BMX',.55,1.6,4.9,2.6,1],mtb:['Bike',.6,1.9,4.8,1.5,1],toeff:['Töff',.8,2.15,2.6,2.9,0],schirm:['Gleitschirm',.8,.6,-3.9,8.3,0],winde:['Winde',.9,.7,-3,5.3,0],balance:['Balanceboard',.9,.45,3.3,7.3,0,1]},
 FARBE:{wand:['Wand',['#efe9dc','#d7dfd6','#c9d6de','#e3c7ab','#39424e','#1f3a3d']],boden:['Boden',['#b98d5c','#8a5f3c','#d8c3a0','#5a5f66']],sofa:['Sofa',['#2f5d62','#b5462c','#c98a1e','#5b6472','#7a3f55']]},
 an(){return OFFEN.an&&WE==='oheim'},
 lade(){const M={};for(const k in this.DING){const q=this.DING[k];M[k]=[q[3],q[4],q[5]]}this.M=M;this.F={wand:0,boden:0,sofa:0};try{const q=JSON.parse(localStorage.getItem('kf11_heim')||'null');if(q){for(const k in M)if(Array.isArray(q.m&&q.m[k])&&q.m[k].length===3&&q.m[k].every(Number.isFinite))M[k]=q.m[k];for(const k in this.F)if(this.FARBE[k][1][q.f&&q.f[k]])this.F[k]=q.f[k]}}catch(e){}this.n=(this.n||0)+1},
 merk(){this.n++;try{localStorage.setItem('kf11_heim',JSON.stringify({m:this.M,f:this.F}))}catch(e){}},
 halb(k,r){const q=this.DING[k];return(r===undefined?this.M[k][2]:r)%2?[q[2]/2,q[1]/2]:[q[1]/2,q[2]/2]},
 // Feste Teile: Küche hinten rechts, Bretterwand links
 FEST:[[2.5,5.8,12.3,13],[-5.8,-5.35,.8,4.7]],
 stoss(x,d,r,ohne){for(const f of this.FEST)if(x>f[0]-r&&x<f[1]+r&&d>f[2]-r&&d<f[3]+r)return'fest';for(const k in this.M){if(k===ohne||this.DING[k][6])continue;const m=this.M[k],h=this.halb(k);if(Math.abs(x-m[0])<h[0]+r&&Math.abs(d-m[1])<h[1]+r)return k}return null},
 frei(u,v){const d=-u;return d>.35&&d<this.D-.3&&Math.abs(v)<this.X-.3&&!this.stoss(v,d,.24,this.g)},
 // Was steht in Reichweite? Abstand zum Rand des Möbels
 nah(){const x=OFFEN.px,d=OFFEN.pd;let b=null,m=1;for(const k in this.M){const q=this.M[k],h=this.halb(k),a=Math.hypot(Math.max(0,Math.abs(x-q[0])-h[0]),Math.max(0,Math.abs(d-q[1])-h[1]))+(this.DING[k][6]?.45:0);if(a<m){m=a;b=k}}return b},
 TUN:{vitrine:['titel','Vitrine ansehen'],kleider:['umkleide','Umziehen'],werk:['farbe','Farben wählen'],bmx:['brett','Brett oder BMX wählen'],sofa:['tage','Tagebuch ansehen']},
 platz(){if(!LADN.drin())return null;if(this.g)return['ab','Hier abstellen'];const x=OFFEN.px,d=OFFEN.pd;if(d<1.5&&Math.abs(x)<2.2)return['fort','Losfahren'];if(x<-4.1&&d<4.9)return['brett','Brett aussuchen'];const k=this.nah();return k&&this.TUN[k]||null},
 tun(n){if(n==='ab')return this.ab();if(n==='fort')return this.fort();if(n==='farbe'||n==='titel'||n==='tage'){const id={farbe:'heimm',titel:'titelm',tage:'tagem'}[n],e=document.getElementById(id);if(!e)return;pause();this.zur=1;if(n==='farbe')this.zeig();else{const b=document.getElementById({titel:'totitel',tage:'totage'}[n]);if(b)b.click()}show(id);return}return 0},
 nimm(){const k=this.nah();if(!k||this.g)return;this.g=k;this.alt=this.M[k].slice();this.trag();toast(this.DING[k][0]+': geh herum und stell es ab')},
 trag(){const k=this.g;if(!k)return;const O=OFFEN,h=this.halb(k),w=Math.hypot(h[0],h[1])*.8+.55,x=O.px+Math.sin(O.th)*w,d=O.pd+Math.cos(O.th)*w;this.M[k][0]=klem(x,-this.X+h[0]+.05,this.X-h[0]-.05);this.M[k][1]=klem(d,h[1]+.05,this.D-h[1]-.05)},
 geht(k){const m=this.M[k],h=this.halb(k);if(m[1]-h[1]<1.5&&Math.abs(m[0])<1.3+h[0])return'das Tor braucht Platz';for(const f of this.FEST)if(m[0]+h[0]>f[0]&&m[0]-h[0]<f[1]&&m[1]+h[1]>f[2]&&m[1]-h[1]<f[3])return'da ist schon etwas';
  if(!this.DING[k][6]){if(Math.abs(OFFEN.px-m[0])<h[0]+.25&&Math.abs(OFFEN.pd-m[1])<h[1]+.25)return'du stehst im Weg';for(const o in this.M){if(o===k||this.DING[o][6])continue;const q=this.M[o],g=this.halb(o);if(Math.abs(q[0]-m[0])<h[0]+g[0]-.02&&Math.abs(q[1]-m[1])<h[1]+g[1]-.02)return'da steht '+this.DING[o][0]}}return''},
 ab(){const k=this.g;if(!k)return;const f=this.geht(k);if(f){toast('Geht hier nicht, '+f);return false}this.g=null;this.merk();sfx('land');return true},
 dreh(){if(this.g){this.M[this.g][2]=(this.M[this.g][2]+1)%4;this.trag()}},
 lassen(){if(this.g){this.M[this.g]=this.alt;this.g=null;this.n++}},
 fort(){const b=document.getElementById('spotb');if(!b||!S)return;FAHR.fern={steh:1};S.v=S.v2=0;mode='pause';b.click()},
 stand(){const s=S;if(!s)return;s.count=0;s.safe=0;LADN.lage();LADN.fuss(s);LADN.stell(s,-5.2,-.4,0);this.pos=[-5.2,-.4]}};
if(typeof localStorage==='undefined'||!localStorage)HEIM.lade=function(){const M={};for(const k in this.DING){const q=this.DING[k];M[k]=[q[3],q[4],q[5]]}this.M=M;this.F={wand:0,boden:0,sofa:0};this.n=1};
HEIM.lade();
SKW.oheim=()=>[0,0,0,1];TUNNEL.oheim=[];
WELTEN.oheim={len:13,rand:8,oben:430,zonen:[{id:'ohe',name:'Daheim',a:0,b:1e9,sub:'Deine Wohnung'}],gef:[[-80,0],[9300,0]],pipes:[{x:0,a:-900,b:-880,R:1,flach:.5,tief:1}]};
PARKS.oheim={name:'Daheim',sport:'Skateboard',unter:'Daheim. Deine Wohnung mit allen Brettern und Bikes, frei erfunden. Zu Fuss herumgehen, Möbel verschieben, vorn beim Tor losfahren.',licht:SOMMER.map(o=>Object.assign({},o,{si:1.5,hi:1.35,s:'#fff0d6',hs:'#fff3e2',hg:'#c9ab86',p:[.25,.9,.35]})),ev:[{id:'hefrei',name:'Daheim',sub:'Zu Fuss in deiner Wohnung.',a:5,x:0,th:0}],sp:[]};
OW.oheim={Y:()=>0,grenze:[-6.2,6.2,-.4,13.4],saum:30,kacheln:1,vmin:0,schub:3,dreh:1.9,radar:14,sicht:60,mitte:[0,6.5],halle:1,innen:(x,d)=>d>.3&&d<12.7&&Math.abs(x)<5.5,flug:t=>[2*Math.sin(t*.2),6+2*Math.sin(t*.13)],bau(H){H.O({t:'heim11',x:0,d:6.5,b:13,tf:11.6,h:3.5})}};
if(typeof SPORTVON!=='undefined')SPORTVON.oheim='Skateboard';if(typeof WELTNACH!=='undefined')WELTNACH.oheim='ostadt';
// Der Laden und die Wohnung teilen sich Knopf, Kamera und Gehen
{const L=LADN,w=(n,f)=>{const a=L[n];L[n]=function(...q){return HEIM.an()?f.apply(HEIM,q):a.apply(this,q)}};
 w('lage',()=>{L.k='';return L.Q=HEIM.Q});w('frei',(u,v)=>HEIM.frei(u,v));w('zu',()=>false);w('raum',(u,v)=>u<.2&&u>-13.4&&Math.abs(v)<6.2);w('platz',()=>HEIM.platz());w('rein',()=>false);w('raus',()=>HEIM.fort());
 const t0=L.tun;L.tun=function(n){if(HEIM.an()&&HEIM.tun(n)!==0)return;return t0.call(this,n)};
 w('kam',R=>{const O=OFFEN,P=O.v2r(R.x,R.d-3.1),z=O.r2v(klem(P[0],-HEIM.X+.35,HEIM.X-.35),klem(P[1],.35,HEIM.D-.4));return[z.x!==undefined?z.x:z[0],z.d!==undefined?z.d:z[1]]});
 // drinnen immer zu Fuss
 const a0=FUSS.auf,g0=FUSS.knopfGeh;FUSS.auf=function(){if(HEIM.an())return false;return a0.apply(this,arguments)};FUSS.knopfGeh=function(){if(HEIM.an()){toast('Daheim bleibst du zu Fuss. Vorn beim Tor geht es los');return}return g0.apply(this,arguments)};
 const n0=offenNach;offenNach=function(s,dt){if(HEIM.an()&&s&&mode==='play'){const P=OFFEN.v2r(s.x,s.d),q=[-P[1],P[0]],a=HEIM.pos;if(HEIM.frei(q[0],q[1]))HEIM.pos=q;else if(a){const z=HEIM.frei(q[0],a[1])?[q[0],a[1]]:HEIM.frei(a[0],q[1])?[a[0],q[1]]:a;L.stell(s,z[0],z[1]);HEIM.pos=z}if(HEIM.g)HEIM.trag()}return n0(s,dt)};
 const s0=start;start=function(){const r=s0.apply(this,arguments);if(HEIM.an())HEIM.stand();else HEIM.g=null;return r}}
if(typeof REISE!=='undefined'){const o0=REISE.ort;REISE.ort=function(w){return w==='oheim'?'erli':o0.call(this,w)}}
if(typeof document!=='undefined'&&typeof addEventListener==='function')addEventListener('load',()=>{const E=(n,t,c)=>{const e=document.createElement(n);if(t)e.textContent=t;if(c)e.className=c;return e},W=document.getElementById('root')||document.body,st=E('style','');
 st.textContent='#heimv{position:fixed;z-index:6;left:50%;bottom:calc(170px + env(safe-area-inset-bottom));transform:translateX(-50%);display:none;border:0;border-radius:99px;background:rgba(20,32,46,.86);color:#fff;font:750 16px system-ui,sans-serif;min-height:44px;padding:11px 20px;touch-action:none}#root[data-hoch] #heimv{bottom:358px}#heimm .fa{display:grid;gap:14px;padding:14px 18px 26px;max-width:620px;margin:0 auto;width:100%;box-sizing:border-box;text-align:left}#heimm .fa b{font-size:17px;color:#fff}#heimm .fa .re{display:flex;flex-wrap:wrap;gap:10px}#heimm .fa .re button{width:52px;height:52px;border-radius:12px;border:3px solid transparent;margin:0;padding:0}#heimm .fa .re button[aria-pressed=true]{border-color:#ffd23e}#heimm .fa .we{justify-self:start;min-height:46px;background:rgba(255,255,255,.14);color:#fff;border:0;border-radius:10px;font:700 15px system-ui,sans-serif;padding:8px 16px;margin:0}#spotm .heime{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:0 0 12px}#spotm .heime button{background:#1f8f8a;color:#fff;font-size:17px;font-weight:750;min-height:52px;border-radius:11px;padding:8px 12px;margin:0}';document.head.append(st);
 const v=E('button','');v.id='heimv';W.append(v);v.addEventListener('touchstart',e=>e.stopPropagation(),{passive:true});v.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();if(mode!=='play')return;if(HEIM.g)HEIM.dreh();else HEIM.nimm()});
 setInterval(()=>{let t='';if(mode==='play'&&HEIM.an()&&S){if(HEIM.g)t='Drehen';else{const k=HEIM.nah();if(k)t=HEIM.DING[k][0]+' verschieben'}}v.style.display=t?'block':'none';if(t&&v.textContent!==t)v.textContent=t},150);
 const ov=E('div','','ov mb');ov.id='heimm';document.getElementById('pausem').after(ov);{const s0=show;show=function(id){
  // Aus der Vitrine und dem Tagebuch geht es zurück in die Wohnung, nicht ins Hauptmenü
  if(HEIM.zur&&id==='menu'&&HEIM.an()&&S){HEIM.zur=0;s0('');ov.classList.remove('on');mode='play';return}if(id===''||id==='pausem')HEIM.zur=0;s0(id);ov.classList.toggle('on',id==='heimm')}}
 const k=E('div','','kopf'),z=E('button','‹ Zurück','zur'),l=E('div','','fa');z.onclick=()=>show('menu');k.append(z,E('b','Farben'),E('span',''));ov.append(k,l);
 HEIM.zeig=()=>{l.replaceChildren();for(const f in HEIM.FARBE){const[n,L]=HEIM.FARBE[f],r=E('div','','re');L.forEach((c,i)=>{const b=E('button','');b.style.background=c;b.setAttribute('aria-label',n+', Farbe '+(i+1));b.setAttribute('aria-pressed',String(HEIM.F[f]===i));b.onclick=()=>{HEIM.F[f]=i;HEIM.merk();HEIM.zeig()};r.append(b)});l.append(E('b',n),r)}
  const b=E('button','Alle Möbel an den Anfangsplatz','we');b.onclick=()=>{for(const k in HEIM.DING){const q=HEIM.DING[k];HEIM.M[k]=[q[3],q[4],q[5]]}HEIM.merk();show('menu');HEIM.stand();toast('Alles wieder am Platz')};l.append(b)};
 // Am Anfang der Karte: Daheim und der Shop
 const sb=document.getElementById('spotm');if(sb){const L=sb.querySelector('.liste'),los=(w,nach)=>{const g=()=>{if(WELT!==w){S=null;weltStart(w)}FAHR.fern=0;const b=document.getElementById('levels').children[0];show('menu');if(b)b.click();if(nach)nach()};if(!REISE.vor(w,g))g()},H=E('div','','heime'),a=E('button','Daheim'),b=E('button','Shop');a.id='heimb';b.id='shopk';
  a.onclick=()=>los('oheim');b.onclick=()=>los('oerli',()=>{let n=0;const t=setInterval(()=>{if(++n>80||WE!=='oerli')return clearInterval(t);if(S&&mode==='play'){S.count=0;if(LADN.rein())clearInterval(t)}},150)});H.append(a,b);
  const setz=()=>{const t=L.firstElementChild;if(t&&t.tagName==='H3'&&!L.contains(H))L.prepend(H)};new MutationObserver(setz).observe(L,{childList:true});setz()}});


// ===== Variante 11, Runde 64 (Nero 30.12.: «flüssig geht vor schön, die Grafikstufe passt sich an»): das Spiel misst selber, wie flüssig es läuft, je Welt und nur auf diesem Gerät =====
// Gezählt wird nur beim Fahren. Die Stufe (0 volle Qualität bis 4 einfachste) merkt sich jede Welt; war sie zuletzt sauber, versucht das Spiel beim nächsten Start eine Stufe besser, ausser diese Stufe hat hier schon geruckelt
const FLU={K:'kf11_fluss',d:{},w:null,t:0,g:0,h:[],drossel:0,
 lade(){try{const q=JSON.parse(localStorage.getItem(this.K)||'{}');this.d=q&&typeof q==='object'&&!Array.isArray(q)?q:{}}catch(e){this.d={}}for(const w in this.d){const e=this.d[w];if(!e||!(e.n>0)||!isFinite(e.s))delete this.d[w]}},
 merk(){try{localStorage.setItem(this.K,JSON.stringify(this.d))}catch(e){}},
 e(w){return this.d[w]||(this.d[w]={n:0,s:0,r:0,lv:0,f:-1})},
 // Ein Bild: d = Millisekunden seit dem letzten. Ruckler = länger als 50 ms
 bild(d,w){if(!(d>3)||d>1000)return;const e=this.e(w);e.n++;e.s+=d;if(d>50)e.r++;if(e.n>18000){e.n/=2;e.s/=2;e.r/=2}this.h.push(d);if(this.h.length>240)this.h.shift();
  // Fest auf 30: fast alle Bilder dauern gleich lang um 33 ms. Das macht der Stromsparmodus, da hilft tiefere Grafik nichts
  if(this.h.length>=120&&e.n%30<1){const z=this.h.filter(q=>q>30.5&&q<36.5).length/this.h.length,k=this.h.filter(q=>q<24).length/this.h.length;this.drossel=z>.88&&k<.05?1:0}},
 // Fragt die Bildqualität vor dem Zurückschalten (quality in r3.js)
 darf(){return CFG.graf!==1&&!this.drossel},
 runter(lv){const e=this.e(WE);e.f=Math.max(e.f,lv-1);e.lv=lv;this.sag=lv;this.merk()},
 // Start in einer Welt: die gemerkte Stufe, wenn es sauber lief eine besser
 start(){const q=window.R3&&R3.ql;if(!q||!R3.stufe)return;if(this.w!==WE){this.w=WE;this.h=[];this.drossel=0;const e=this.d[WE];let lv=q.lv;if(CFG.graf===1)lv=0;else if(e&&e.n>600){lv=e.lv;const a=e.s/e.n;if(lv>0&&a<17.6&&e.r/e.n<.004&&e.f<lv-1)lv--}else if(e)lv=e.lv;if(lv!==q.lv)R3.stufe(lv);this.e(WE).lv=q.lv}},
 takt(t){const an=mode==='play'&&S&&!(S.count>0)&&!document.hidden&&!(typeof window.TEST!=='undefined'&&window.TEST);if(an&&this.g)this.bild(t-this.g,WE);this.g=an?t:0;if(an&&t-this.t>8000){this.t=t;this.merk()}if(!an&&this.sag&&mode!=='play')this.sag=0},
 name(w){const N={schnee:'Piz Kante',stadt:'Hangstadt',wild:'Hinterland',form:'Schräglage',wake:'Wakepark',aare:'Aare und Homespot',grotte:'Grotte'};return PARKS[w]&&PARKS[w].name||N[w]||OW[w]&&OW[w].name||w},
 STUFE:['volle Qualität','etwas weniger scharf','weniger scharf','einfach','am einfachsten'],
 werte(w){const e=this.d[w];if(!e||e.n<120)return null;return{b:Math.round(1000*e.n/e.s),r:Math.round(e.r/(e.s/6e4)*10)/10,lv:e.lv}},
 urteil(v){return v.b>=54&&v.r<=6?'flüssig':v.b>=40&&v.r<=20?'geht':'ruckelt'},
 zeile(w){const v=this.werte(w);if(!v)return'Bild: noch zu kurz gefahren zum Messen';return'Bild: '+v.b+' pro Sekunde, '+String(v.r).replace('.',',')+' Ruckler pro Minute, '+(CFG.graf===2?'sparsam':this.STUFE[v.lv])+(this.drossel?'. Dein Handy bremst auf 30, vermutlich Stromsparmodus':'')},
 text(){const L=Object.keys(this.d).map(w=>[w,this.werte(w)]).filter(q=>q[1]);return L.map(([w,v])=>this.name(w)+': '+v.b+'/s, '+v.r+' Ruckler/min, Stufe '+v.lv).join('\n')},
 zu(){if(this.ov)this.ov.remove();this.ov=null},
 zeig(){this.zu();const E=RANG.E,o=this.ov=E('div','ov mb on');o.id='flum';const k=E('div','kopf'),B=E('div','seite');k.append(E('button','zur','‹ Zurück',()=>this.zu()),E('b','','So flüssig läuft es hier'));o.append(k,B);const L=Object.keys(this.d).map(w=>[w,this.werte(w)]).filter(q=>q[1]).sort((a,b)=>a[1].b-b[1].b||b[1].r-a[1].r);
  B.append(E('p','',L.length?'Das Langsamste steht oben. 60 Bilder pro Sekunde sind sauber, unter 40 merkt man es. Mach ein Foto davon oder lies es vor.':'Noch nichts gemessen. Fahr ein paar Sekunden, dann steht es hier.'));
  if(this.drossel)B.append(E('p','fwarn','Dein Handy zeigt gerade höchstens 30 Bilder pro Sekunde. Meist ist das der Stromsparmodus: in den Einstellungen des Handys unter Batterie.'));
  if(L.length){const t=E('table'),h=E('tr');for(const x of ['Ort','Bilder pro Sek.','Ruckler pro Min.','Bildqualität',''])h.append(E('th','',x));t.append(h);for(const [w,v] of L){const u=this.urteil(v),z=E('tr',u);z.append(E('td','',this.name(w)),E('td','',String(v.b)),E('td','',String(v.r).replace('.',',')),E('td','',this.STUFE[v.lv]),E('td','',u));t.append(z)}B.append(t)}
  const px=window.R3&&R3.ql?R3.ql.pr:0;B.append(E('p','fk','Schirm '+innerWidth+' × '+innerHeight+', Schärfe '+(px?px.toFixed(2):'?')+' von '+(window.devicePixelRatio||1)+'. Stand '+STAND+'. Bildqualität: '+OPT.graf.v[IDX.graf||0][0]+'. Gemessen wird nur auf diesem Gerät, nichts wird verschickt.'));
  if(L.length)B.append(E('button','sec','Neu messen',()=>{this.d={};this.w=null;this.h=[];this.merk();this.zeig();this.schreib()}));(document.getElementById('root')||document.body).append(o);k.firstChild.focus({preventScroll:true})},
 schreib(){const p=document.getElementById('flup');if(p){const v=this.werte(WE);p.textContent=v?v.b+' Bilder pro Sekunde, '+this.urteil(v)+' ›':'Bild: noch nicht gemessen ›';p.setAttribute('aria-label',this.zeile(WE))};const m=document.getElementById('flus');if(m){let b=null;for(const w in this.d){const v=this.werte(w);if(v&&(!b||v.b<b[1].b))b=[w,v]}m.textContent=b?'Läuft mit '+Math.max(...Object.keys(this.d).map(w=>(this.werte(w)||{b:0}).b))+' Bildern pro Sekunde, am langsamsten '+this.name(b[0])+' mit '+b[1].b+' ›':'Flüssigkeit: noch nicht gemessen ›'}}};
window.FLU=FLU;FLU.lade();
if(typeof document!=='undefined'&&typeof addEventListener==='function'&&document.getElementById&&document.getElementById('menu')){
 {const s0=start;start=function(){const r=s0.apply(this,arguments);try{FLU.start()}catch(e){console.warn('Flüssigkeit',e)}return r}}
 {const s0=MELDE.stand;MELDE.stand=function(){const t=FLU.text();return s0.apply(this,arguments).replace('\nSchirm: ','\nJe Ort:\n'+(t||'noch nichts')+'\nSchirm: ')}}
 const st=document.createElement('style');st.textContent='#flum{z-index:9;background:rgba(10,20,34,.98)}#flum .kopf{display:flex;align-items:center;gap:12px}#flum .seite{overflow-y:auto;touch-action:pan-y;overscroll-behavior:contain;text-align:left;gap:10px;align-items:flex-start}#flum p{margin:0;text-align:left;font-size:15.5px;line-height:1.45;max-width:64ch}#flum .fk{font-size:13.5px;color:#cfe0ee}#flum .fwarn{color:#ffd58a;font-weight:650}#flum table{border-collapse:collapse;width:100%;font-size:15px;font-variant-numeric:tabular-nums}#flum th{font-size:13px;text-align:left;color:#cfe0ee;font-weight:600;padding:4px 10px 4px 0}#flum td{padding:7px 10px 7px 0;border-top:1px solid rgba(255,255,255,.14)}#flum td:first-child{font-weight:700}#flum tr.flüssig td:last-child{color:#7fe3b8}#flum tr.geht td:last-child{color:#ffd58a}#flum tr.ruckelt td:last-child{color:#ff9d86;font-weight:750}#flup,#flus{background:none;border:0;margin:0;font:600 14px/1.35 system-ui,sans-serif;color:#cfe0ee;min-height:44px;padding:6px 10px;text-align:center;max-width:92vw;width:auto}#pausem #flup{position:absolute;right:max(14px,env(safe-area-inset-right));top:8px;max-width:38%;text-align:right;text-shadow:0 1px 4px rgba(0,0,0,.8)}';document.head.append(st);
 addEventListener('load',()=>{const b=(id,vor)=>{const e=RANG.E('button','','',()=>FLU.zeig());e.id=id;vor(e)},s=document.getElementById('stand'),p=document.getElementById('pausem');if(s)b('flus',e=>s.after(e));if(p)b('flup',e=>p.append(e));FLU.schreib();
  for(const id of ['menu','pausem']){const m=document.getElementById(id);if(m)new MutationObserver(()=>{if(m.classList.contains('on'))FLU.schreib()}).observe(m,{attributes:true,attributeFilter:['class']})}
  const l=t=>{requestAnimationFrame(l);FLU.takt(t)};requestAnimationFrame(l)});
 addEventListener('keydown',e=>{if(e.key==='Escape'&&FLU.ov){e.preventDefault();e.stopPropagation();FLU.zu()}},true);addEventListener('pagehide',()=>FLU.merk())}

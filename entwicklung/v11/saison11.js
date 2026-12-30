
// ===== Variante 11, Runde 14 (Ideenliste «Saison mit Gesamtwertung»): die drei Contests nacheinander, Punkte nach Platz, dieselben fünf Gegner =====
const SAI={P:[100,80,65,52,42,34],W:[['laax','lxc'],['obeton','obc'],['aare','cont']],
 // Jeder Gegner hat einen Ort, der ihm liegt
 G:[['Luchs',1.5,0],['Falke',3,1],['Otter',-1,2],['Marder',-3,1],['Steinbock',.5,0]],on:0,
 lies(){try{const o=JSON.parse(localStorage.getItem('kf11_saison'));if(o&&o.p)return o}catch(e){}return{st:0,i:0,p:{},titel:0}},
 schreib(o){try{localStorage.setItem('kf11_saison',JSON.stringify(o))}catch(e){}},
 los(){let o=this.lies();if(o.i>2){o={st:o.st,i:0,p:{},titel:o.titel||0};this.schreib(o)}const [w,id]=this.W[o.i];this.on=1;if(WE!==w)weltStart(w);this.on=1;const i=EVENTS.findIndex(e=>e.id===id);start(i)},
 gegner(){const o=this.lies(),k=o.i,m=[46,61,76][Math.min(2,o.st)],r=Math.random;return this.G.map(([n,d,ort])=>{const b=m+d*1.6+(ort===k?6:0)+(r()-.5)*4,R=[];for(let j=0;j<3;j++)R.push(Math.round(10*(r()<.25?b*(.25+.3*r()):klem(b+(r()+r()+r()-1.5)*9+(j-1)*1.5,8,97)))/10);return{n:n,R:R}})},
 // nach dem dritten Lauf: Punkte gutschreiben
 zaehl(L){const o=this.lies();L.forEach((q,i)=>{o.p[q.n]=(o.p[q.n]||0)+this.P[i]});o.i++;const T=this.tab(o),pl=T.findIndex(q=>q.n==='Du')+1;if(o.i>2){o.platz=pl;if(pl===1){o.titel=(o.titel||0)+1;o.st=Math.min(2,o.st+1)}}this.schreib(o);return{o:o,T:T,pl:pl}},
 tab(o){return['Du'].concat(this.G.map(q=>q[0])).map(n=>({n:n,z:o.p[n]||0,du:n==='Du'})).sort((a,b)=>b.z-a.z||(a.du?-1:1))},
 text(){const o=this.lies();return o.i>2||!o.i?'Contest-Saison starten':'Saison: weiter, Contest '+(o.i+1)+' von 3'},
 knopf(){const m=document.getElementById('tagb')||document.getElementById('tokarte');if(!m||!m.parentNode||document.getElementById('saib'))return;const b=document.createElement('button');b.className='sec';b.id='saib';b.textContent=this.text();b.onclick=()=>this.los();m.parentNode.insertBefore(b,m);setInterval(()=>{if(mode==='menu')b.textContent=this.text()},900)}};
if(typeof addEventListener==='function')addEventListener('load',()=>{try{SAI.knopf()}catch(e){console.error(e)}});
{const n0=CON.neu;CON.neu=function(){n0.call(this);const o=SAI.lies();this.g.sai=SAI.on&&o.i<3&&SAI.W[o.i][0]===WE?1:0;SAI.on=0;if(this.g.sai){this.g.st=Math.min(2,o.st);this.g.L=SAI.gegner()}};
 const s0=CON.schluss;CON.schluss=function(){const g=this.g;if(!g.sai||g.lauf<2)return s0.apply(this,arguments);
  // die eigene Stufe der einzelnen Contests bleibt von der Saison unberührt
  const mk=this.merk,sc=this.schreib;this.merk=()=>({});this.schreib=()=>{};try{s0.apply(this,arguments)}finally{this.merk=mk;this.schreib=sc}g.auf=0;
  const r=SAI.zaehl(this.tabelle()),fin=r.o.i>2,E=$('et'),n=$('next2'),a=$('again2');g.fin=fin;if(fin)E.textContent=r.pl===1?'Saison gewonnen!':'Saison: Platz '+r.pl;if(n)n.textContent=fin?'Neue Saison':'Weiter: '+this.ORT[SAI.W[r.o.i][0]].n;if(a)a.textContent='Einzelner Contest';
  const w=$('epl');if(typeof document!=='undefined'&&w&&w.querySelector){const p=w.querySelector('.cw');if(p){const s=p.children[0],el=(t,c,q)=>{const e=document.createElement(t);if(c)e.textContent=c;if(q)q.appendChild(e);return e};s.textContent='';const h=el('div',fin?'Schlusstabelle':'Saison nach '+r.o.i+' von 3',s);h.style.cssText='font-weight:650;opacity:.8';r.T.forEach((q,i)=>{const e=el('div','',s);e.style.cssText='display:flex;justify-content:space-between;gap:18px;'+(q.du?'font-weight:750;color:#ffd24a':'');el('span',(i+1)+'. '+q.n,e);el('span',String(q.z),e)});const h2=document.createElement('div');h2.textContent='Dieser Contest';h2.style.cssText='font-weight:650;opacity:.8';p.children[1].prepend(h2)}const k=w.querySelector('.ck');if(k)k.textContent=g.o.n+', '+this.STUFE[g.st]+' · dein bester Lauf '+this.zahl(this.besteZahl())+(fin&&r.pl===1?' · '+r.o.titel+(r.o.titel>1?' Titel':'. Titel'):'')}};
 const w0=CON.weiter;CON.weiter=function(){const g=this.g;if(g&&g.sai&&g.p==='ende'){SAI.los();return}w0.call(this)}}

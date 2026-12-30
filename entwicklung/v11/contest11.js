
// ===== Variante 11, Runde 13 (Ideenliste «Contests»): drei Läufe, der beste zählt. Drei Richter, erfundene Gegner, neutraler Sprecher als Text =====
// Es zählt nur, was im Lauf gelingt. Wer gewinnt, startet beim nächsten Mal eine Stufe höher
const CON={g:null,li:0,
 ORT:{laax:{n:'Superpipe Laax',D:300,T:1.15,soll:6,L:['Murmel','Bergdohle','Gämse','Steinbock','Schneehuhn']},obeton:{n:'Betonoase Aarau',D:105,T:.62,soll:9,L:['Marder','Spatz','Dachs','Iltis','Turmfalke']},aare:{n:'Homespot Aare',D:190,T:.95,soll:7,L:['Otter','Biber','Reiher','Eisvogel','Hecht']}},
 STUFE:['Locals','Regional','Final'],
 merk(){try{return JSON.parse(localStorage.getItem('kf11_contest'))||{}}catch(e){return{}}},
 schreib(o){try{localStorage.setItem('kf11_contest',JSON.stringify(o))}catch(e){}},
 an(){return !!(this.g&&S&&S.E&&S.E.con)},
 neu(){const o=this.ORT[WE],st=Math.min(2,(this.merk()[WE]||{}).st||0),m=[46,61,76][st],r=Math.random,L=o.L.map((n,i)=>{const k=m+(i-2)*4.2+(r()-.5)*4,R=[];for(let j=0;j<3;j++)R.push(Math.round(10*(r()<.27?k*(.25+.3*r()):klem(k+(r()+r()+r()-1.5)*9+(j-1)*1.5,8,97)))/10);return{n:n,R:R}});this.g={WE:WE,o:o,st:st,L:L,R:[],lauf:0,p:'lauf'}},
 lauf(){const s=S,g=this.g;g.p='lauf';g.los=0;g.tr=[];g.T=[];g.air=null;g.st0=s.falls||0;g.stuerze=0;g.sag='';g.sagT=0;g.last=null;this.sag('Lauf '+(g.lauf+1)+' von 3. Du bist dran.',3)},
 sag(t,z){const g=this.g;g.sag=t;g.sagT=z||3},
 // Name und Wert jedes Tricks, vor dem Abzug für Wiederholungen
 trick(p,n){const g=this.g;if(!g||g.p!=='lauf'||p<=0||/^Kombo|^Anlauf|Landstart|^Kante|^Aus dem Bogen/.test(n))return;const s=S,q={n:n.replace(/^(Switch|Fakie) /,''),p:p,st:60,t:s.t};g.tr.push(q);g.last=q},
 besteZahl(){const R=this.g.R;return R.length?Math.max(...R.map(q=>q.z)):0},
 tabelle(){const g=this.g,k=g.R.length,L=g.L.map(q=>({n:q.n,z:k?Math.max(...q.R.slice(0,k)):0}));L.push({n:'Du',z:this.besteZahl(),du:1});return L.sort((a,b)=>b.z-a.z||(a.du?-1:1))},
 // Fünf Teilnoten von 0 bis 100
 noten(){const g=this.g,o=g.o,sat=(x,k)=>100*(1-Math.exp(-x/k)),top=(L,n)=>{const a=L.slice().sort((x,y)=>y-x).slice(0,n);return a.reduce((x,y)=>x+y,0)/n};
  const M=new Map();for(const q of g.tr)M.set(q.n,(M.get(q.n)||0)+1);const ver=M.size,ge=g.tr.filter(q=>q.p>=40);
  return{Schwierigkeit:sat(top(g.tr.map(q=>q.p),3),o.D),Höhe:sat(top(g.T,3),o.T),Abwechslung:100*Math.min(1,ver/5)*(g.tr.length?.6+.4*ver/g.tr.length:0),Landung:ge.length?ge.reduce((a,q)=>a+q.st,0)/ge.length*Math.min(1,ge.length/3):0,Fluss:100*Math.min(1,ge.length/o.soll)}},
 // Drei Richter mit eigenem Blick, der Schnitt zählt. Der erste Sturz kostet am meisten
 werte(){const g=this.g,N=this.noten(),ab=g.stuerze?14+6*(g.stuerze-1):0,G=[[.4,.28,.1,.14,.08],[.2,.12,.16,.4,.12],[.26,.16,.32,.12,.14]],K=Object.keys(N),R=G.map(w=>Math.round(10*klem(K.reduce((a,k,i)=>a+N[k]*w[i],0)*1.04-ab,0,100))/10);return{N:N,R:R,z:Math.round(10*(R[0]+R[1]+R[2])/3)/10,st:g.stuerze,ab:ab}},
 tick(dt){const s=S,g=this.g;if(!this.an()||g.p!=='lauf')return;if(s.count>0){return}if(!g.los){g.los=1;if(s.E.con.v)s.v=s.v2=Math.max(s.v||0,s.E.con.v)}g.sagT-=dt;
  if((s.falls||0)>g.st0){g.stuerze+=(s.falls||0)-g.st0;g.st0=s.falls||0;g.air=null;this.sag('Sturz. Weiterfahren, der Lauf läuft noch.',2.6)}
  if(mode!=='play')return;if(s.air&&!s.grind){if(!g.air)g.air={t:0};g.air.t+=dt}else if(g.air){if(g.air.t>.3&&!s.fall)g.T.push(g.air.t);g.air=null}
  const q=g.last;if(q&&s.t-q.t<.4&&s.trickT>2.3&&!q.ok){q.ok=1;q.st=s.trickS||q.st}if(q&&!q.sag&&s.t-q.t>.05){q.sag=1;if(q.p>=45)this.sag(q.n+(q.st>=80?', sauber gestanden.':q.st>=60?', gestanden.':', knapp gestanden.'),2.8)}
  if(!s.air&&!s.grind&&!s.fall&&(s.E.con.zeit&&s.t>=s.E.con.zeit||s.E.con.bis&&(OFFEN.an?OFFEN.pd:s.d)>s.E.con.bis))fertig()},
 text(){const g=this.g,s=S;if(!g||g.p!=='lauf')return null;const c=s.E.con,A=g.R.length?this.tabelle():null,b=this.besteZahl(),v=A&&A.find(q=>!q.du&&q.z>=b),rest=c.zeit?Math.max(0,c.zeit-s.t):0,u=c.zeit&&!c.bis?rest/c.zeit:c.bis?klem(((OFFEN.an?OFFEN.pd:s.d)-c.von)/(c.bis-c.von),0,1):0;
  return[g.sagT>0?g.sag:'Lauf '+(g.lauf+1)+' von 3'+(v?' · vor dir '+v.n+' mit '+this.zahl(v.z):A?' · du führst':''),(c.zeit&&!c.bis?Math.ceil(rest)+' s':g.R.length?'Bestes '+this.zahl(b):g.o.n),u]},
 zahl:z=>z.toFixed(1).replace('.',','),
 schluss(){const g=this.g,w=this.werte();g.R.push(w);g.p='wertung';const L=this.tabelle(),pl=L.findIndex(q=>q.du)+1,aus=g.lauf>=2,E=$('et'),T=$('em'),B=$('epl');
  if(aus){g.p='ende';const o=this.merk(),q=o[WE]=o[WE]||{st:0,best:0};q.best=Math.max(q.best||0,this.besteZahl());g.auf=pl===1&&g.st<2&&q.st===g.st;if(g.auf)q.st=g.st+1;if(pl===1&&g.st===2)q.sieg=(q.sieg||0)+1;this.schreib(o)}
  E.textContent=aus?(pl===1?'Gewonnen!':'Platz '+pl):this.zahl(w.z)+' Punkte';
  const zeile=g.o.n+', '+this.STUFE[g.st]+(aus?' · dein bester Lauf '+this.zahl(this.besteZahl())+(g.auf?' · nächstes Mal: '+this.STUFE[g.st+1]:''):' · Lauf '+(g.lauf+1)+' von 3 · Platz '+pl);T.textContent=zeile;
  if(typeof document!=='undefined'&&B&&B.appendChild){B.textContent='';T.textContent='';const el=(t,c,p)=>{const e=document.createElement(t);if(c)e.textContent=c;if(p&&p.appendChild)p.appendChild(e);return e},pa=el('div','',B);pa.style.cssText='background:rgba(12,24,40,.82);border-radius:14px;padding:10px 18px 12px;display:inline-block;max-width:100%;box-sizing:border-box';const kopf=el('div',zeile,pa);kopf.className='ck';kopf.style.cssText='font-weight:650;margin-bottom:6px;text-align:center';const wr=el('div','',pa);wr.className='cw';wr.style.cssText='display:flex;gap:14px 34px;flex-wrap:wrap;justify-content:center;text-align:left;font-variant-numeric:tabular-nums';
   const a=el('div','',wr);a.style.cssText='min-width:190px';const z=(p,l,r,f)=>{const e=el('div','',p);e.style.cssText='display:flex;justify-content:space-between;gap:18px;'+(f?'font-weight:750;color:#ffd24a':'');el('span',l,e);el('span',r,e)};
   for(const k in w.N)z(a,k,String(Math.round(w.N[k])));if(w.st)z(a,w.st>1?w.st+' Stürze':'1 Sturz','− '+w.ab);z(a,'Richter',w.R.map(q=>this.zahl(q)).join('  '));
   const b=el('div','',wr);b.style.cssText='min-width:190px';L.forEach((q,i)=>z(b,(i+1)+'. '+q.n,this.zahl(q.z),q.du))}
  const n=$('next2'),c=$('again2');if(n)n.textContent=aus?'Neuer Contest':'Lauf '+(g.lauf+2);if(c)c.textContent=aus?'Nochmal':'Contest neu';if(pl===1&&aus)sfx('win')},
 weiter(){const g=this.g;if(g&&g.p==='wertung'){g.lauf++;this.li=1}start(S.ev,S.at)}};
{const s0=start;start=function(){const li=CON.li;CON.li=0;const r=s0.apply(this,arguments);if(S&&S.E&&S.E.con){if(!li||!CON.g||CON.g.WE!==WE)CON.neu();CON.lauf()}else CON.g=null;return r}}
{const p0=punkte;punkte=function(p,n){if(CON.g)CON.trick(p,String(n));return p0.apply(this,arguments)}}
{const u0=upd;upd=function(dt){u0(dt);CON.tick(dt)}}
{const f0=fertig;fertig=function(){const c=CON.an()&&CON.g.p==='lauf',n=$('next2'),a=$('again2');if(n)n.textContent='Weiter';if(a)a.textContent='Nochmal';const r=f0.apply(this,arguments);if(c)CON.schluss();return r}}
{const w0=weiter;weiter=function(){if(CON.an())return CON.weiter();return w0.apply(this,arguments)}}
if(typeof addEventListener==='function')addEventListener('load',()=>{const a0=AUFG.an,t0=AUFG.text,w0=AUFG.weiter,k0=AUFG.tick;AUFG.tick=function(dt){if(!CON.an())k0.call(this,dt)};AUFG.an=function(){return CON.an()||a0.call(this)};AUFG.text=function(){return CON.an()?CON.text():t0.call(this)};AUFG.weiter=function(){if(!CON.an())w0.call(this)}});
PARKS.laax.ev.push({id:'lxc',name:'Contest Superpipe',sub:'Drei Läufe durch die Superpipe, der beste zählt. Drei Richter bewerten Höhe, Schwierigkeit, Abwechslung und Landung.',a:3200,x:152,th:0,ab:'csg',con:{von:3222,bis:3450,zeit:80,v:9}});
PARKS.obeton.ev.push({id:'obc',name:'Contest Betonoase',sub:'Drei Läufe zu 45 Sekunden auf dem Terrain Sud, der beste zählt. Drei Richter, fünf Gegner.',a:62,x:-4,th:0,con:{zeit:45}});
EV_AARE.push({id:'cont',name:'Contest Homespot',sub:'Drei Läufe über 500 Meter bis zur Winde, der beste zählt. Drei Richter, fünf Gegner.',a:HSTEG-508,b:HSTEG-8,x:0,con:{von:HSTEG-508,bis:HSTEG-14}});
// Superpipe Laax: eine echte Superpipe ist rund 18 Grad steil. Das Gelände hier ist flacher, darum gibt die Pipe selber Tempo, bis man Air um Air schafft
const SPIPE={x:152,a:3222,b:3442,V:12.5,in(){const O=OFFEN;return WE==='laax'&&O.pd>this.a&&O.pd<this.b-6&&Math.abs(O.px-this.x)<11.6}};
// Air wie in der Mini-Pipe: wer mit Schwung an die Kante kommt, steigt senkrecht auf und kommt wieder in der Pipe herunter. Höhe aus dem Schwung quer zur Pipe und dem Absprung
{const u0=upd;upd=function(dt){const s=S;if(s&&mode==='play'&&OFFEN.an&&SPIPE.in()&&!s.air&&!s.grind&&!s.halt&&!s.zuFuss&&!s.lift){const O=OFFEN,P=SPIPE;if(!(s.rutsch>0)&&s.v>1.5&&s.v<P.V)s.v+=klem((P.V-s.v)*1.1,0,4.2)*dt;
  const u=O.px-P.x,n=Math.sign(u)||1,a=Math.abs(u),c=Math.cos(O.th),q=Math.sin(O.th),vo=n*(q*s.v+c*(s.vx||0));if(a<9)P.ein=1;
  if(P.ein&&a>9.9&&vo>2.2&&O.pd>P.a+9&&O.pd<P.b-14){P.ein=0;const pop=s.pop?2.2:0,X=P.x+n*10.3;s.y=O.real(()=>bergY(X,O.pd));let e=-2*O.th;e-=Math.round(e/6.2832)*6.2832;s.vx=-(s.vx||0)*.4;O.rot(e,s);const v=O.r2v(X,O.pd);s.x=v[0];s.d=v[1];O.px=X;O.lp=[X,O.pd];hebAb('pipe',klem(vo*.85,4,9)+pop);s.sprung='';s.pop=false;sfx('kick')}}
 return u0(dt)}}

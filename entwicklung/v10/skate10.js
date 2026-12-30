// ===== Runde 96 (Nero 30.12.): Game of SKATE in den Skate-Welten. Einer gibt einen Trick vor, der andere muss ihn nachmachen. Wer ihn verfehlt, bekommt einen Buchstaben; bei SKATE ist Schluss =====
// Läuft in der Aufgabenkarte oben im Bild (aufg 2 = gegen den Computer, 3 = zu zweit auf einem Handy)
const GOS={g:null,W:'SKATE',
 T:[['Ollie',.92],['Nollie',.8],['Kickflip',.82],['Heelflip',.78],['Pop Shove-it',.8],['180',.84],['Powerslide',.85],['Varial Flip',.62],['Hardflip',.55],['50-50',.72],['Boardslide',.6],['Nosegrind',.52],['5-0',.55],['Revert 180',.62],['360',.45],['360 Flip',.45],['Doppelter Boardflip',.3]],
 an(){return OFFEN.an&&SK&&!WA()&&!OFFEN.W.surf&&!OFFEN.W.mx&&!OFFEN.W.flieg&&CFG.aufg>1&&!!S&&(mode==='play'||mode==='fall')},
 re(n){if(!this.R){this.R={};for(const g of (typeof TRL!=='undefined'&&TRL.liste.Skateboard)||[])for(const q of g[1])this.R[q[0]]=q[1]}return this.R[n]},
 // der schwierigste passende Name zählt: ein Kickflip ist nicht nur ein Ollie
 was(t){let r=null;for(const [n,p] of this.T){const x=this.re(n);if(x&&x.test(t)&&(!r||p<=r[1]))r=[n,p]}return r&&r[0]},
 name(i){return CFG.aufg===3?'Spieler '+(i+1):i?'Computer':'Du'},
 neu(){this.g={b:[0,0],vor:Math.random()<.5?0:1,p:'pause',z:2.4,sag:'Game of SKATE',weiter:'vor',war:[],r:0};this.merk()},
 merk(){const s=S;this.li=s.log.length;this.pi=(s.pl||[]).length;this.st=s.falls},
 mensch(i){return CFG.aufg===3||i===0},
 // eine Meldung zeigen, danach geht es mit der nächsten Runde weiter
 dann(sag,w,z){Object.assign(this.g,{p:'pause',sag:sag,weiter:w,z:z||2.6})},
 buch(i,sag){const g=this.g;g.b[i]++;if(g.b[i]>=5)this.dann((this.mensch(1-i)&&CFG.aufg===2&&i===1?'Gewonnen! ':'')+this.name(i)+(this.name(i)==='Du'?' hast SKATE':' hat SKATE'),'ende',6);else this.dann(sag+' · Buchstabe '+this.W[g.b[i]-1],'vor')},
 tick(dt){const s=S;if(!this.an()){if(!OFFEN.an||CFG.aufg<2)this.g=null;return}if(this.ss!==s){this.ss=s;if(this.g)this.merk();else this.neu()}
  const g=this.g;if(!g){this.neu();return}if(s.count>0)return;
  if(g.p==='pause'){this.merk();if(mode==='play')g.z-=dt;if(g.z>0)return;
   if(g.weiter==='ende'){this.neu();return}
   if(g.weiter==='vor'){if(++g.r>2){g.r=1;g.vor=1-g.vor}if(g.war.length>11)g.war=[];g.p='vor';g.rest=40;g.trick=null;if(!this.mensch(g.vor)){let q=null;const F=this.T.filter(q=>!g.war.includes(q[0]));if(!F.length){g.war=[];return}q=F[Math.floor(Math.random()*F.length)];if(Math.random()<Math.min(.95,q[1]+.12)){g.trick=q[0];g.war.push(q[0]);g.p='nach';g.v=2;g.rest=45}else{g.vor=1-g.vor;g.r=0;this.dann('Computer verfehlt '+q[0]+', du gibst vor','vor')}}}
   else if(g.weiter==='nach'){const i=1-g.vor;if(this.mensch(i)){g.p='nach';g.v=2;g.rest=45}else{const p=(this.T.find(q=>q[0]===g.trick)||[0,.6])[1];if(Math.random()<p)this.dann('Computer steht '+g.trick,'vor');else this.buch(i,'Computer verfehlt '+g.trick)}}
   this.merk();return}
  // zuhören: Namen der gelandeten Tricks, Landungen ohne Treffer und Stürze sind Versuche
  const N=[];let ver=0;const L=s.pl||[];while(this.pi<L.length)N.push(L[this.pi++][0]);while(this.li<s.log.length){const q=s.log[this.li++];if(q.T>.3||q.from==='grind')ver=1}if(s.falls!==this.st){this.st=s.falls;ver=1}
  g.rest-=dt;
  if(g.p==='vor'){let b=null;for(const n of N){const w=this.was(n);if(w&&!g.war.includes(w))b=w}if(b){g.trick=b;g.war.push(b);this.dann(this.name(g.vor)+': '+b+' vorgegeben'+(CFG.aufg===3?' · Handy an '+this.name(1-g.vor):''),'nach',CFG.aufg===3?5:2.4)}else if(g.rest<=0){g.vor=1-g.vor;g.r=0;this.dann(this.name(g.vor)+(this.name(g.vor)==='Du'?' gibst vor':' gibt vor'),'vor')}}
  else if(g.p==='nach'){const i=1-g.vor,x=this.re(g.trick);if(N.some(n=>x&&x.test(n))){s.score+=150;this.dann(g.trick+' steht!'+(CFG.aufg===3?' Handy zurück an '+this.name(g.vor):''),'vor',CFG.aufg===3?5:2.4)}else if(ver||g.rest<=0){g.v--;if(g.rest<=0)g.v=0;if(g.v<=0)this.buch(i,'Verfehlt')}}},
 text(){const g=this.g;if(!g)return null;const st=i=>this.W.slice(0,g.b[i])||'–',P=this.name(0)+' '+st(0)+' · '+this.name(1)+' '+st(1);
  if(g.p==='pause')return[g.sag,P,1];if(g.p==='vor')return[(this.name(g.vor)==='Du'?'Gib':this.name(g.vor)+': gib')+' einen neuen Trick vor',P,Math.max(0,g.rest/40)];return['Nachmachen: '+g.trick+(g.v>1?' (2 Versuche)':' (letzter Versuch)'),P,Math.max(0,g.rest/45)]}};
{const u0=upd;upd=function(dt){u0(dt);GOS.tick(dt)};const a0=AUFG.an,t0=AUFG.text,w0=AUFG.weiter;AUFG.an=function(){return GOS.an()||a0.call(this)};AUFG.text=function(){return GOS.an()?GOS.text():t0.call(this)};AUFG.weiter=function(){if(GOS.an()){GOS.neu();return}w0.call(this)}}

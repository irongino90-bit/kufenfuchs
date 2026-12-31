
// ===== Variante 11, Runde 61 (Nero 30.12.: «mit einer zusammenhängenden Schweiz»): das eigene Auto steht dort, wo man es abgestellt hat, mit der Ladung drauf. In Aarau und Erlinsbach fährt man es selber (auto11.js), an den andern Spots steht es fest und bringt einen weiter =====
// Standplätze an echten Strassen nach OpenStreetMap (Estavayer: Stellplatz des Campings am Ufer. Laax: am Platz des Resorts, Flims: beim Ziel des Runca-Trails, beide geschätzt. Homespot: Strasse am Damm, gleich neben der Brücke). x, d, Richtung
const PARKT={P:{obeton:[16,109.5,-.7],osurf1:[37.6,50,-.02],osurf3:[-19,56,-3.13],oesta:[19,64,2.4],obipp:[-106,212.5,-.72],laax:[-1693.5,3973,1.571],orunca:[-1530.4,4372.5,-1.81],aare:[26.5,2889.5,Math.PI]},
 m:null,
 lade(){try{const q=JSON.parse(localStorage.getItem('kf11_mit')||'null');if(q&&REISE.NAMEN[q.o])this.m={o:q.o,a:q.a===2?2:1,l:Array.isArray(q.l)?q.l.filter(w=>w&&w.art):null}}catch(e){}},
 merk(){try{localStorage.setItem('kf11_mit',JSON.stringify(this.m))}catch(e){}},
 // Hier abgestellt? In die Betonoase geht man aus Aarau auch zu Fuss, dann steht es dort nicht
 hier(){const p=(OFFEN.an||WE==='aare')&&this.P[WE];return p&&this.m&&this.m.o===REISE.ort(WE)&&!FAHR.ge?p:null},
 ladung(){return this.m&&this.m.l&&(OFFEN.an||WE==='aare')&&this.m.o===REISE.ort(WE)?this.m.l:null},
 y(p){return p[3]===undefined||this.hb!==BAU?(this.hb=BAU,p[3]=this.gy(p[0],p[1])):p[3]},
 gy(x,d){return OFFEN.an?OFFEN.W.Y(x,d):bergY(x,d)},
 trifft(rl,rb){const p=this.hier(),s=S;if(!p||!s||!OFFEN.an)return false;const X=OFFEN.px-p[0],D=OFFEN.pd-p[1];if(X*X+D*D>60)return false;const n=Math.sin(p[2]),c=Math.cos(p[2]);return Math.abs(X*c-D*n)<rb&&Math.abs(X*n+D*c)<rl},
 nah(){const s=S;return!!s&&OFFEN.an&&!!this.hier()&&mode==='play'&&!s.air&&!s.grind&&!(s.count>0)&&!s.be&&!((s.v2||0)>7)&&!OFFEN.W.surf&&this.trifft(WE==='orunca'?9:5.4,WE==='orunca'?8:4.2)&&Math.abs(s.y-this.y(this.hier()))<2.2},
 ein(){const b=document.getElementById('spotb');if(!b||!this.nah())return false;FAHR.fern={steh:1};S.v=S.v2=0;mode='pause';b.click();return true}};
window.PARKT=PARKT;PARKT.lade();
{const F=FAHR,n0=F.nah,e0=F.ein,u0=F.umkehr,a0=F.art;F.nah=function(){return n0.call(this)||!this.ok()&&PARKT.nah()};F.ein=function(){return this.ok()?e0.call(this):PARKT.ein()};
 F.art=function(){return PARKT.m&&(this.fern&&this.fern.steh||PARKT.m.o===REISE.ort(WE)&&(OFFEN.an||WE==='aare'))?PARKT.m.a:a0.call(this)};
 F.umkehr=function(){if(this.fern&&this.fern.steh){this.fern=0;if(!S)return false;mode='play';S.safe=1.5;return true}return u0.apply(this,arguments)}}
// Ankunft mit Bus oder Pickup: ab jetzt steht das Auto dort. Wer mit demselben Auto weiterfährt, ohne neu zu packen, behält die Ladung
{const e0=REISE.ende;REISE.ende=function(){if(this.an){const f=typeof PACK!=='undefined'&&PACK.fr,m=PARKT.m;PARKT.m={o:this.b,a:this.art===2?2:1,l:f?f.map(d=>{const w=d.w[d.i];return{art:w.art,n:w.n,b:w.b,id:d.id}}):m&&m.o===this.a?m.l:null};PARKT.merk()}return e0.apply(this,arguments)}}
// Fest wie das Auto in Aarau: langsam prallt man ab, schnell stürzt man
{const u0=upd;upd=function(dt){const r=u0(dt),s=S;if(s&&mode==='play'&&OFFEN.an&&!s.fall&&!s.grind&&!(s.safe>0)&&!(s.count>0)&&!OFFEN.W.surf&&PARKT.trifft(2.6,1.1)&&s.y<PARKT.y(PARKT.hier())+1.9){if((s.v2||0)>3)crash('In dein eigenes Auto gefahren');else{s.v=0;s.vx=0}}
 if(s&&mode==='play'&&!s.parkS&&!(s.count>0)&&s.t>3.5){s.parkS=1;const p=PARKT.hier();if(p&&OFFEN.an&&!OFFEN.W.surf&&!PARKT.sag){PARKT.sag=1;toast('Dein '+FAHR.NAME[PARKT.m.a]+(WE==='laax'?' steht unten im Resort, neben dem Shop':WE==='orunca'?' wartet unten am Ziel in Flims':' steht hier, gelber Punkt auf der Karte'))}}return r}}
for(const w in PARKT.P){const W=OW[w];if(!W||!W.radarZ)continue;const r0=W.radarZ;W.radarZ=function(g,q,k){r0.apply(this,arguments);const p=PARKT.hier();if(!p)return;const z=q(p[0],p[1]);g.fillStyle='#ffd23e';g.strokeStyle='#14202e';g.lineWidth=1.5;g.beginPath();g.roundRect(z[0]-4.5,z[1]-4.5,9,9,2.5);g.fill();g.stroke()}}
if(typeof document!=='undefined'&&typeof setInterval==='function')setInterval(()=>{const b=document.getElementById('autob');if(b){const t=FAHR.ok()?'Einsteigen':'Weiterfahren';if(b.textContent!==t)b.textContent=t}},300);

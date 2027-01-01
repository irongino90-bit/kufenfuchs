
// ===== Variante 11, Runde 94 (Nachtliste «Offene Schweiz»: Aarau, Erlinsbach, Homespot und Pont Neuf direkt verbunden): von der Strasse über den Damm zum Homespot und zurück, vom Pont Neuf zu Fuss nach Aarau =====
const HOMEZU={
 // Mit dem Auto angekommen: es steht neben der Brücke, man steigt aus und steht am Kanal
 hin(){const F=FAHR,a=F.art(),l=PARKT.m&&PARKT.m.l;F.v=0;F.vs=F.rz=F.ab=0;F.an=0;F.ge=null;F.klasse();PARKT.m={o:REISE.ort('aare'),a,l:l||null};PARKT.merk();TUER.von=null;this.los();this.land();toast('Homespot. Dein '+F.NAME[a]+' steht neben der Brücke')},
 los(){S=null;weltStart('aare');start(Math.max(0,EVENTS.findIndex(e=>e.id==='bhome')));S.count=0},
 land(){const s=S;s.sw=null;s.d=2879;s.x=aareUfer(2879,1)+3.4;WST.los('lauf',{frei:1,zu:1,sd:1,th:Math.PI*.999,cam:Math.PI*.999,ziel:Math.max(1866,HSTEG-(CFG.seill||1000))});s.y=WST.boden(s)},
 auto(){const s=S,p=WE==='aare'&&PARKT.hier();return!!p&&!!s&&!!s.sw&&!!s.sw.frei&&Math.hypot(s.x-p[0],s.d-p[1])<11},
 // Mit dem Auto vom Homespot zurück auf den Damm
 weg(){const a=PARKT.m?PARKT.m.a:1,l=PARKT.m&&PARKT.m.l;S=null;weltStart('ostrecke');PARKT.m={o:REISE.ort('ostrecke'),a,l:l||null};PARKT.merk();start(0);S.count=0;FAHR.ankunft(4,STRA.anZ(42,-1,.9));toast('Zurück auf dem Damm, vorn links und rechts geht es auf die Strasse')},
 // Zu Fuss von der Aare hinaus
 tuer(){const s=S;if(WE!=='aare'||mode!=='play'||!s||!s.sw||!s.sw.frei)return null;if(s.d>2858&&s.sw.sd>0&&!this.auto())return['ostrecke','Auf den Dammweg'];return Math.abs(s.d-724)<26?['oaarau','Nach Aarau hinauf']:null},
 geh(w){if(TUER.von&&TUER.vw===w){TUER.raus();return}S=null;weltStart(w);start(w==='ostrecke'?2:0);S.count=0;TUER.vw=w;const p=w==='ostrecke'?STRA.anZ(STRA.Z.l-24,1,1):[-369,544];TUER.ort(p[0],p[1]);TUER.von=null;const F=FAHR;F.an=0;F.klasse();try{F.stelle()}catch(e){console.error(e)}}};
window.HOMEZU=HOMEZU;
{const w0=WST.wahl;WST.wahl=function(){const L=w0.call(this),s=S,q=s&&s.sw;if(!q||!q.frei||mode!=='play')return L;const M=q.zu?[['Seil ausziehen und starten',()=>{s.d=q.ziel;s.d0=q.ziel;this.anUfer()}],['Gleich losfahren',()=>{s.d=q.ziel;s.d0=q.ziel;this.weiter()}]]:L;if(HOMEZU.auto())M.push(['Ins Auto',()=>HOMEZU.weg()]);return M};
 const n0=TUER.nah;TUER.nah=function(){return HOMEZU.tuer()||n0.apply(this,arguments)};
 const r0=TUER.rein;TUER.rein=function(w){if(WE==='aare'){HOMEZU.geh(w);return}const v=WE,r=r0.apply(this,arguments);if(v==='ostrecke'&&w==='aare')HOMEZU.land();return r};
 const z0=TUER.raus;TUER.raus=function(){if(this.vw==='ostrecke'&&this.von)this.von[2]=2;return z0.apply(this,arguments)}}
if(typeof document!=='undefined'&&typeof addEventListener==='function')addEventListener('load',()=>{const r=document.getElementById('resume');if(!r)return;const b=document.createElement('button');b.id='hzauto';b.className='sec';b.textContent='Ins Auto und weiter';b.style.display='none';b.onclick=()=>{if(WE==='aare'&&PARKT.hier())HOMEZU.weg()};r.after(b);setInterval(()=>{b.style.display=WE==='aare'&&PARKT.hier()?'':'none'},300)});

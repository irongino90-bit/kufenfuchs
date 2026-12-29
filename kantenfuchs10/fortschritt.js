// Fortschritt (Wunsch Nero 25.12.2026): Tricks und Münzen füllen den Ladebalken, jeder Stern macht den Fahrer besser und schaltet wildere Tricks frei.
const STUFEN=[0,600,2000,5000,10000]; // Punkte für Stern 1 bis 5
const STERNTXT=['','','Zweiter Stern: doppelte Flips sind frei','Dritter Stern: er dreht schneller und hält Tweaks','Vierter Stern: dreifache Flips sind frei','Fünfter Stern: vierfache Flips. Jetzt wird es wild'];
const alleFrei=()=>CFG.stern===0;
const xp=()=>SAVE.xp||0,sterne=()=>{let n=0;for(const q of STUFEN)if(xp()>=q)n++;return alleFrei()?5:n};
// Was ein Stern bewirkt: höherer Absprung, schnellere Flips, mehr Umdrehungen
const popStern=()=>1+.025*(sterne()-1),flipDauer=()=>1.05-.07*(sterne()-1),maxFlips=()=>typeof SK!=='undefined'&&SK&&!(typeof WA==='function'&&WA())&&!mondLicht()?(typeof poolHoch==='function'?poolHoch():0):typeof ZUG!=='undefined'&&ZUG.an()?Math.min(ZUG.flips(),[1,1,2,2,3,4][sterne()]):[1,1,2,2,3,4][sterne()],mondLicht=()=>((typeof S!=='undefined'&&S&&S.E&&S.E.grav)||(typeof WELTEN!=='undefined'&&WELTEN[WE]&&WELTEN[WE].grav)||1)<1;
let XPV={n:0,t:-1e9};
function xpPlus(p){if(!(p>0))return;const a=STUFEN.filter(q=>xp()>=q).length;SAVE.xp=Math.round(xp()+p);XPV.t=performance.now();const b=STUFEN.filter(q=>xp()>=q).length;
 if(b>a&&!alleFrei()){sichern();toast(STERNTXT[b],true);S.toastT=4;XPV.neu=performance.now();sfx('win');if(typeof sag==='function')sag(['Und das ist Stern Nummer '+b+'! Jetzt wird es wilder.','Er hat Stern '+b+'. Das hat er sich verdient.'],true)}}
const sternText=()=>{const n=STUFEN.filter(q=>xp()>=q).length;return n>=5?'5 Sterne, alles frei.':n+(n===1?' Stern':' Sterne')+', noch '+(STUFEN[n]-xp())+' Punkte bis Stern '+(n+1)+'.'};
// Balken rechts unter dem Pausenknopf
function sternBild(k){if(alleFrei()||OFFEN.an&&(OFFEN.W.flieg||OFFEN.W.surf||OFFEN.W.mx))return;const n=STUFEN.filter(q=>xp()>=q).length,a=STUFEN[n-1],b=STUFEN[n]||a,f=n>=5?1:(xp()-a)/(b-a);XPV.f=XPV.f===undefined||XPV.n!==n?f:XPV.f+(f-XPV.f)*.12;XPV.n=n;const w=104*k,x=W-86*k-w,y=30*k,g0=performance.now()-(XPV.neu||-1e9)<2500;
 g.fillStyle='rgba(10,20,36,.55)';g.beginPath();if(g.roundRect)g.roundRect(x-9*k,y-14*k,w+18*k,36*k,10*k);else g.rect(x-9*k,y-14*k,w+18*k,36*k);g.fill();
 for(let i=0;i<5;i++){const cx=x+w*(i+.5)/5,r=(i<n?7.5:6)*k*(g0&&i===n-1?1.5:1);g.beginPath();for(let j=0;j<10;j++){const q=j%2?r*.45:r,t=-1.5708+j*.6283;g[j?'lineTo':'moveTo'](cx+Math.cos(t)*q,y+Math.sin(t)*q)}g.closePath();g.fillStyle=i<n?'#ffd24a':'rgba(255,255,255,.28)';g.fill()}
 g.fillStyle='rgba(255,255,255,.25)';g.fillRect(x,y+12*k,w,4*k);g.fillStyle='#ffd24a';g.fillRect(x,y+12*k,w*XPV.f,4*k)}
// Münzen: Bögen in der Flugbahn der Kicker, Reihen auf Rails.
function muenzenBau(O){const V=VNOM;if(WE==='grotte')return;let n=0;for(const o of KICKS.slice()){if(o.nat&&n++%2)continue;const K=KICK[o.kind],v=K.vh[0],L=o.d+K.dep,T=flugT(o.kind,0)*.72,y0=bergY(o.x,L)+K.top;for(let i=1;i<=4;i++){const t=T*i/4.6,d=L+V*t,vy=v+(grundY(L+.5)-grundY(L-.5))*0,y=y0+vy*t-GRAV/2*t*t;const X=o.x+(o.sk||0)+(o.q||0)*t;O({t:'taler',mz:1,x:X,d:d,h:Math.max(.3,y-bergY(X,d)+.1)})}}
 for(const o of OBJ.filter(q=>q.t==='rail'))for(let i=0;i<3;i++){const u=o.len*(.3+.22*i);O({t:'taler',mz:1,x:railX(o,o.d+u),d:o.d+u,h:rhAt(o,u)+.35})}}

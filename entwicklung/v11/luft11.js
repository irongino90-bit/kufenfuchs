// Variante 11, Runde 4: Flüge in Laax aus der Luft. node luft11.js (neben sim10.js mit Pfad kantenfuchs11)
const G=require(process.env.SIM||'./sim10.js');G.yaw(0);const O=G.OFFEN;let F=0;const ok=(b,...t)=>{if(!b)F++;console.log(b?'ok    ':'FALSCH',...t)};
const zu=(X,D)=>{let e=Math.atan2(X-O.px,D-O.pd)-O.th;e-=Math.round(e/6.2832)*6.2832;return Math.max(-1,Math.min(1,e*2))};
function lauf(n,ev,lenk,ziel){G.weltSetzen('olaaxf');G.start(ev);let i=0,mn=1e9,h0=null,hx=-1e9;while(G.mode==='play'&&i++<60*900){G.tick();const s=G.S;G.tilt(lenk(s,i/60));G.upd(1/60);if(s.fl&&s.fl.hg!==undefined){if(h0===null)h0=s.y;hx=Math.max(hx,s.y);if(s.t>4)mn=Math.min(mn,s.fl.hg)}if(!Number.isFinite(s.x+s.d+s.y+O.th))throw new Error('NaN')}
 const s=G.S,q=O.W.LP,w=Math.hypot(O.px-q[0],O.pd-q[1]);ok(ziel(w,s,hx-h0),n.padEnd(34),'t',s.t.toFixed(0),'Abstand Landeplatz',w.toFixed(0),'gestiegen',(hx-h0).toFixed(0),'Punkte',s.score,'|',s.toast||'')}
// direkt hin, über dem Platz abkreisen
const hin=s=>{const q=O.W.LP,w=Math.hypot(O.px-q[0],O.pd-q[1]),hg=s.y-O.W.Y(q[0],q[1]);return w>70||hg<w*.13?zu(q[0],q[1]):hg>14?.95:zu(q[0],q[1])};
[0,1,2,3].forEach(e=>lauf(['Süd nach Larnags','Nord nach Plaun','Vorab nach Larnags','La Siala nach Flims'][e],e,hin,(w)=>w<60));
lauf('Thermik',4,(s)=>{const t=O.W.TH[0],cx=t[0]+O.W.LEE*Math.max(0,s.y-O.W.Y(t[0],t[1])),r=Math.hypot(O.px-cx,O.pd-t[1]);return r>40?zu(cx,t[1]):.7},(w,s,h)=>h>40);
lauf('ab Nagens geradeaus',5,()=>0,()=>true);console.log(F?F+' Fehler':'alles gut');

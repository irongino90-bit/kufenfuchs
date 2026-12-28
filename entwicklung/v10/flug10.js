const G=require('/home/claude/kufenfuchs/entwicklung/v10/sim10.js');G.yaw(0);const O=G.OFFEN;
function lauf(name,ev,lenk){G.weltSetzen('oflug');G.start(ev);let n=0,mx=-1e9,mn=1e9;while(G.mode==='play'&&n++<60*400){G.tick();const s=G.S;G.tilt(lenk(s,O,n/60));G.upd(1/60);G.hud();if(s.fl&&O.W.R)for(const o of O.W.R){const q=Math.hypot(O.px-o.x,O.pd-o.d);if(q<9&&!o._p){o._p=1;process.stdout.write(' dy'+(s.y-o.hy).toFixed(0))}}if(s.fl){mx=Math.max(mx,s.fl.hg||0);mn=Math.min(mn,s.fl.hg||0)}if(!Number.isFinite(s.x+s.d+s.y+O.th))throw new Error('NaN')}
 const s=G.S;console.log(name.padEnd(22),G.mode,'t'+s.t.toFixed(0),'Ort',O.px.toFixed(0)+'/'+O.pd.toFixed(0),'Ringe',s.fl&&s.fl.ri,'Punkte',s.score,'Höhe über Grund',mn.toFixed(0)+'..'+mx.toFixed(0),'|',s.toast||'')}
const zu=(s,O,X,D)=>{const w=Math.atan2(X-O.px,D-O.pd);let e=w-O.th;e-=Math.round(e/6.2832)*6.2832;return Math.max(-1,Math.min(1,e*2))};
lauf('geradeaus',4,()=>0);
lauf('Ringe abfliegen',0,(s,O)=>{const W=O.W,o=(W.R||[]).find(o=>!o.ok&&!(o._m=o._m||Math.hypot(O.px-o.x,O.pd-o.d)<14));return o?zu(s,O,o.x,o.d):zu(s,O,W.LP[0],W.LP[1])});
lauf('Hangflug',2,(s,O)=>{const W=O.W,o=(W.R||[]).find(o=>!o.ok&&!(o._m=o._m||Math.hypot(O.px-o.x,O.pd-o.d)<14));return o?zu(s,O,o.x,o.d):zu(s,O,W.LP[0],W.LP[1])});
const kern=(s,O,q)=>[q[0]+O.W.LEE*Math.max(0,s.y-O.W.Y(q[0],q[1])),q[1]];
lauf('Thermik kreisen',1,(s,O)=>{const c=kern(s,O,O.W.TH[0]),r=Math.hypot(O.px-c[0],O.pd-c[1]);return r>45?zu(s,O,c[0],c[1]):.7});
// Streckenflug: Wendepunkte der Reihe nach; wird es tief, zur nächsten Thermik und aufdrehen bis 380 m über Grund
{let dreh=null;lauf('Streckenflug',3,(s,O)=>{const W=O.W,hg=s.fl?s.fl.hg||0:200,z=(W.R||[]).find(o=>!o.ok)||{x:W.LP[0],d:W.LP[1],lp:1};
 if(!dreh&&hg<110&&!(z.lp&&Math.hypot(O.px-z.x,O.pd-z.d)<500)){let m=1e9;for(const q of W.TH){const e=Math.hypot(O.px-q[0],O.pd-q[1]);if(e<m){m=e;dreh=q}}}
 if(dreh){const fu=W.Y(dreh[0],dreh[1]);if(s.y-fu>400||s.t-(dreh.t0||(dreh.t0=s.t))>150){dreh.t0=0;dreh=null}else{const c=kern(s,O,dreh),r=Math.hypot(O.px-c[0],O.pd-c[1]);return r>45?zu(s,O,c[0],c[1]):.7}}
 return zu(s,O,z.x,z.d)})}

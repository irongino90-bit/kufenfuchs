// Testfahrer für die offenen Welten: node fahr10.js <welt> [sekunden]
const G=require('./sim10.js');G.yaw(0);G.CFG.diff=1.2;const w=process.argv[2]||'ostadt',T=+(process.argv[3]||60);
function lauf(name,lenk,o={}){G.weltSetzen(w);G.start(o.ev||+(process.argv[4]||0));const O=G.OFFEN;let n=0,cr=[],mn=[1e9,1e9],mx=[-1e9,-1e9],dreh=0,th0=O.th,vs=0,luft=0,gr=0,wend=0,lw=0;
 while(G.mode!=='end'&&n++<60*T){G.tick();const s=G.S;if(G.mode==='fall'){if(!s.fall._l){s.fall._l=1;cr.push(s.fall.msg+'@'+O.px.toFixed(0)+'/'+O.pd.toFixed(0))}G.fallUpd(1/60);continue}
  G.tilt(lenk(s,O,n/60));if(o.clap&&(s.ramp||s.nah)&&!s.pop&&!s.air)G.clap();G.upd(1/60);G.hud();G.fox3();const q=G.S;if(!Number.isFinite(q.x+q.d+q.y+q.v2+O.th+O.ax+O.ad))throw new Error('NaN bei '+n);
  mn=[Math.min(mn[0],O.px),Math.min(mn[1],O.pd)];mx=[Math.max(mx[0],O.px),Math.max(mx[1],O.pd)];dreh+=Math.abs(O.th-th0);th0=O.th;vs+=q.v2;if(q.air)luft++;if(q.grind)gr++;if(O.wend>0&&!lw)wend++;lw=O.wend>0}
 const s=G.S;console.log(name.padEnd(16),G.mode,'t'+s.t.toFixed(0),'x '+mn[0].toFixed(0)+'..'+mx[0].toFixed(0),'d '+mn[1].toFixed(0)+'..'+mx[1].toFixed(0),'gedreht '+(dreh*57.3).toFixed(0)+'°','v '+(vs/n).toFixed(1),'Luft '+(luft/60).toFixed(1)+'s','Rail '+(gr/60).toFixed(1)+'s','Wenden '+wend,s.score+'P',[...new Set(s.log.filter(l=>l.n).map(l=>l.n))].slice(0,6).join(', '),'| Sturz',cr.join(' '))}
lauf('geradeaus',()=>0);
lauf('Kreis rechts',()=>.6);
lauf('Achten',(s,O,t)=>Math.sin(t*.9)*.9);
lauf('Zufall + Sprung',(s,O,t)=>Math.sin(t*.37)*Math.sin(t*1.3+2)*1.2,{clap:1});
// Ziele abfahren: lenkt auf das nächste Hindernis in der Nähe zu
lauf('Hindernisse',(s,O,t)=>{let b=null,bd=1e9;for(const p of O.sicht||[]){if(p.t!=='kick'&&p.t!=='rail')continue;const v=O.r2v(p.x,p.d),dx=v[0]-s.x,dd=v[1]-s.d;if(dd<6||dd>60)continue;const c=Math.abs(dx)+dd*.5;if(c<bd){bd=c;b=dx}}return b===null?.5:Math.max(-1,Math.min(1,b*.2))},{clap:1});

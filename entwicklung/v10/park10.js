const G=require('/home/claude/kufenfuchs/entwicklung/v10/sim10.js');G.yaw(0);G.CFG.diff=1.2;const O=G.OFFEN;
function lauf(name,X,D,lenk,T,clap){G.weltSetzen('laax');G.start(2);for(let i=0;i<110;i++){G.tick();G.upd(1/60)}const s0=G.S;O.setz(0,X-s0.x,D-s0.d);s0.y=G.surf(s0.x,s0.d);O.lp=[X,D];O.ly=undefined;let cr=[],n=0;
 while(G.mode!=='end'&&n++<60*T){G.tick();const s=G.S;if(G.mode==='fall'){if(!s.fall._l){s.fall._l=1;cr.push(s.fall.msg+'@'+O.px.toFixed(0)+'/'+O.pd.toFixed(0))}G.fallUpd(1/60);continue}G.tilt(lenk(s,O,n/60));if(clap&&(s.ramp||s.nah)&&!s.pop&&!s.air)G.clap();G.upd(1/60);G.hud();if(!Number.isFinite(s.x+s.d+s.y+O.th))throw new Error('NaN')}
 const s=G.S;console.log(name.padEnd(14),'Ort',O.px.toFixed(0)+'/'+O.pd.toFixed(0),s.score+'P',[...new Set(s.log.filter(l=>l.n).map(l=>l.n+(l.from?'('+l.from+')':'')))].slice(0,8).join(', '),'| Sturz',cr.join(' '))}
lauf('Parklinie Mitte',326,2085,(s,O)=>Math.max(-1,Math.min(1,(326-O.px)*.25)),26,1);
lauf('Parklinie links',292,2085,(s,O)=>Math.max(-1,Math.min(1,(292-O.px)*.25)),26,1);
lauf('Rails',309,2110,(s,O)=>Math.max(-1,Math.min(1,(309-O.px)*.25)),26,0);
lauf('Halfpipe',420,2100,(s,O,t)=>O.pd<2150?Math.max(-1,Math.min(1,(420-O.px)*.25)):(Math.floor(t/2.2)%2?1:-1),30,0);

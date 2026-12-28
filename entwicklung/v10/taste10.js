// Tastatur ohne Browser: node taste10.js  prüft je Sportart Lenken, Bremsen, Anschieben, Sprung und Tricks
const G=require('./sim10.js');G.yaw(0);const K=G.KB;
function L(w,ev,plan){G.weltSetzen(w);G.start(ev||0);K.t={};let n=0;while(G.S.count>0&&n++<900)G.upd(1/60);const O=G.OFFEN,r=[];
 for(const [ta,sek] of plan){const th=O.th,v=G.S.v,pk=G.S.score,seen={};let hm=0,luft=0;for(const t of ta)K.ab(t);
  for(let i=0;i<sek*60;i++){if(G.mode==='fall'){seen['STURZ '+G.S.fall.msg]=1;G.fallUpd(1/60);continue}if(G.mode!=='play')break;G.tick();G.upd(1/60);const s=G.S;if(!Number.isFinite(s.x+s.d+s.y+s.v+O.th))throw Error('NaN '+w);if(s.air)luft++;if(s.trickGrab)seen[s.trickGrab]=1;if(s.bf&&s.bf.n)seen[s.bf.n]=1;if(s.flips)seen['Flip'+s.flips]=1;if(s.fl&&s.fl.ak&&s.fl.ak.n)seen[s.fl.ak.n]=1;if(s.halt)seen.HALT=1;if(s.zuFuss)seen.FUSS=1}
  for(const t of ta)K.auf(t);const s=G.S;r.push('  '+(ta.join('+')||'nichts').padEnd(14)+sek+'s  v '+v.toFixed(1)+'→'+s.v.toFixed(1)+'  gedreht '+((O.th-th)*57.3).toFixed(0)+'  zt '+G.HAND.zt.toFixed(0)+'  Luft '+(luft/60).toFixed(2)+'  Punkte +'+(s.score-pk)+'  '+Object.keys(seen).join(', ')+' '+G.mode)}
 console.log(w+' ev'+(ev||0)+'\n'+r.join('\n'))}
const T=[[[],.12]],luft=(t,d=.5)=>[[['sprung'],.6],[[],.12],[t,d],[[],1.6]];
const brett=[[['vor'],3],[['re'],1],[[],.4],...luft(['flip']),...luft(['zur','grab']),...luft(['li','grab']),...luft(['dreh'],.1),...luft(['re'],.45),...luft([1],.1),...luft([8],.1),[['nose','li'],1],[[],.6],[['zur'],3],[['fuss'],.3],[['vor'],1.5],[['fuss'],.3],[['vor'],2]];
const P={brett,nichts:[[[],2],[[],2]],vor:[[['vor'],2],[['vor'],2]],flug:[[[],4],[['re'],2],[['li'],2],[['vor'],2],[['zur'],2],[['dreh'],3],[[],3],[['flip'],3],[[],3],[['sprung'],1],[[],4]],welle:[[[],2],[['re'],1],[['li'],2],[['vor'],1],[['zur'],1],[['sprung'],.3],[[],1.5],[['grab'],.3],[[],1.5],[['dreh'],.3],[[],2],[['flip'],.3],[[],2]],mx:[[['vor'],3],[['re'],1],[['li'],1],[['zur'],1.5],[[],1],[['vor'],2],[['sprung'],.5],[[],1],[['vor'],3],[['vor','flip'],1],[['vor'],2],[['vor','re'],1],[['vor'],3],[['vor','grab'],.4],[['vor'],3]]};
L(process.argv[2],+(process.argv[3]||0),P[process.argv[4]||'brett']);

// Fährt in einer offenen Welt eine Linie gerade hinunter (x fest) und meldet jeden Flug: Absprung, Landung, Weite, Zeit, Tempo. Aufruf: node linie10.js welt ev x [sekunden]
const G=require('./sim10.js');G.yaw(0);const O=G.OFFEN,w=process.argv[2],ev=+process.argv[3],X=+process.argv[4],T=+(process.argv[5]||70);
G.weltSetzen(w);G.start(ev);let k=0;while(G.S.count>0&&k++<900)G.upd(1/60);let war=false,d0=0,v0=0,t0=0,out=[],stz=[];
for(let n=0;n<60*T&&G.mode!=='end';n++){const s=G.S;if(G.mode==='play'){const wi=Math.atan2(X-O.px,40);let e=wi-O.th;e-=Math.round(e/6.2832)*6.2832;G.tilt(s.air?0:Math.max(-1,Math.min(1,e*2)));
  if(s.air&&!war){d0=O.pd;v0=s.v2;t0=s.t}if(!s.air&&war&&s.t-t0>.5)out.push('ab d'+d0.toFixed(0)+' v'+v0.toFixed(0)+' → '+(O.pd-d0).toFixed(0)+' m in '+(s.t-t0).toFixed(1)+' s');war=s.air}
 else if(G.mode==='fall'&&G.S.fall&&!G.S.fall._l){G.S.fall._l=1;stz.push(G.S.fall.msg+'@d'+O.pd.toFixed(0));war=false}
 G.ori(0,0);G.upd(1/60)}
console.log(w,'x',X,'bis d',O.pd.toFixed(0),'Punkte',G.S.score,'Stürze',G.S.falls,stz.join(', '));for(const o of out)console.log('  '+o);

const G=require('/home/claude/kf-test/sim91.js');G.yaw(0);
function t(hand,fang,tilt,rutsch){G.CFG.hand=hand;G.CFG.fang=fang;G.CFG.rutsch=rutsch;G.weltSetzen('slider');G.start(1);let n=0,ab=null,mx=0,t0=null;
 while(n++<60*40&&G.mode==='play'){G.tick();const s=G.S;if(s.grind){if(t0===null)t0=s.t;G.tilt(tilt);mx=Math.max(mx,Math.abs(s.grind.bal||0))}else{G.tilt(Math.max(-1,Math.min(1,(0-s.x)*.25)));if(t0!==null&&!s.air&&ab===null&&s.toast==='Abgerutscht'){ab=(s.t-t0).toFixed(1)}}
  G.upd(1/60);if(ab!==null||(t0!==null&&!G.S.grind&&G.S.toast!=='Abgerutscht'&&G.S.t-t0>4))break}
 console.log('hand',hand,'fang',fang,'lehnen',tilt,'rutsch',rutsch,'-> grösste Auslenkung',mx.toFixed(2),ab?'abgerutscht nach '+ab+' s':'bleibt drauf')}
for(const h of [0,1])for(const f of [.55,1,2.2])for(const k of [0,.5,1])t(h,f,k,1);t(1,1,1,0)

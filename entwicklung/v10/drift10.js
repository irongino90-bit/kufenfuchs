// Runde 72: Übergang vom Carve in den Drift. Kippen wird langsam verstärkt, gehalten und zurückgenommen. node drift10.js
const G=require('./sim10.js'),H=G.HAND,O=G.OFFEN;
for(const [W,v0] of [['oshred',9],['oshred',14],['okar',14],['laax',14],['ostadt',7]]){G.KB.an=0;G.CFG.hand=1;G.weltSetzen(W);G.start(0);const s=G.S;s.count=0;O.liftT=1e9;H.nul=0;H.z=H.zt=H.zr=0;H.w=H.deg=H.pr=H.bw=0;for(let i=0;i<120;i++){G.tick();s.safe=9;G.upd(1/60)}s.v=v0;const r=[];let th=O.th,sp=0,wl=0;
 for(let i=0;i<330;i++){const t=i/60,w=t<2?t*13:t<3.6?26:t<4.2?26*(1-(t-3.6)/.6):0;H.w=w;H.deg+=(w-H.deg)*.5;G.tick();s.safe=9;G.upd(1/60);const wr=(O.th-th)*57.3*60;th=O.th;if(i>5)sp=Math.max(sp,Math.abs(wr-wl));wl=wr;if(i%30===29)r.push(`${Math.round(w)}°:${Math.round(wr)}/s df${(s.df||0).toFixed(2)} ${Math.round(s.dw||0)}° v${s.v2.toFixed(1)}`)}
 console.log(W,v0,'| grösster Sprung der Drehrate je Bild',sp.toFixed(1),'\n  ',r.join(' | '))}

// Variante 11, Runde 6: fährt die Kicker- und die Rail-Linie jedes Parks ab. node curn11.js (neben sim10.js mit Pfad kantenfuchs11)
const G=require(process.env.SIM||'./sim10.js');G.yaw(0);const O=G.OFFEN,A=globalThis.PARK11||G.PARK11;let F=0;const ok=(b,...t)=>{if(!b)F++;console.log(b?'ok    ':'FALSCH',...t)};
const ab=G.OBJ;G.weltSetzen('laax');
[['p60',4],['plauns',5],['anfang',6]].forEach(([id,ev])=>{for(const v of [0,1]){G.start(ev);const b=A.B.find(q=>q.id===id),V=v?b.R[0][1]:b.J[0].v;let k=0,fl=[],war=0,u0=0,t0=0,v0=0,st=[],um=0,gr=0,hl=0;while(G.S.count>0&&k++<900)G.upd(1/60);
 for(let n=0;n<60*110&&G.mode!=='end';n++){const s=G.S;if(G.mode==='play'){const q=A.uv(b,O.px,O.pd);if(!q||q[0]>b.len-6)break;um=q[0];const z=A.ort(b,q[0]+14,v&&q[0]>205&&q[0]<300?-5*(id==='p60'):v&&id==='p60'&&q[0]>300?-9:V),w=Math.atan2(z.x-O.px,z.d-O.pd);let e=w-O.th;e-=Math.round(e/6.2832)*6.2832;G.tilt(s.air?0:Math.max(-1,Math.min(1,e*2.2)));if(s.grind)gr++;
   if(s.air&&!war){u0=q[0];t0=s.t;v0=s.v2;hl=0}if(s.air)hl=Math.max(hl,s.y-O.W.Y(O.px,O.pd));if(!s.air&&war&&s.t-t0>.45)fl.push('u'+u0.toFixed(0)+' v'+v0.toFixed(0)+' '+(q[0]-u0).toFixed(0)+'m '+hl.toFixed(1)+'h');war=s.air}
  else if(G.mode==='fall'&&G.S.fall&&!G.S.fall._l){G.S.fall._l=1;st.push(G.S.fall.msg+'@'+um.toFixed(0));war=0}G.ori(0,0);G.upd(1/60)}
 ok(um>b.len-12&&st.length<=1,id,v?'Rails ':'Kicker','Länge',b.len.toFixed(0),'bis',um.toFixed(0),'Zeit',G.S.t.toFixed(0),'Grind',(gr/60).toFixed(1)+'s','Flüge',fl.join(' | '),'Stürze',st.join(','))}});
console.log(F?F+' Fehler':'alles gut');

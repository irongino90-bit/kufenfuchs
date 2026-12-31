
// ===== Variante 11, Runde 69 (Nero 31.12.: «Mach doch aber zuerst mal einen riesen Sprung … bei allen Sportarten, was die Physik anbelangt», «völlig auf Amateurniveau»): Fahrwerk =====
// Skateboard und BMX lenken über die Achsen statt über seitliches Schieben: Neigung stellt die Achsen schräg, daraus folgt der Kurvenradius. Bei Tempo setzt die Seitenkraft die Grenze, die er stehen kann. Vorher wurde er quer geschoben und die Fahrtrichtung nachgezogen, darum fühlte es sich an wie auf Eis
// Vorder- und Hinterachse folgen dem Boden einzeln. Einstellung «Fahrphysik» stellt auf «wie bisher»
const FW={an(){return CFG.fahrw!==0&&OFFEN.an&&!WA()&&!OFFEN.W.flieg&&!OFFEN.W.surf},
 sk(){return this.an()&&SK&&!OFFEN.W.mx&&!!S&&!S.zuFuss},rad(){return typeof BMX!=='undefined'&&BMX.an()},
 // engster Bogen in Metern im Schritttempo, Seitenkraft in g, Zeit bis er in der Kurve liegt, halber Radstand
 T:{brett:{r:1.75,g:.74,t:.09,h:.3},rad:{r:1.9,g:.82,t:.13,h:.52}},
 kipp(){return klem(tiltSm*(CFG.hand?1:CFG.inv)+keyTilt,-1,1)},
 lenk(s,dt){const q=this.rad()?this.T.rad:this.T.brett,k=this.kipp(),v=Math.max(s.v2||0,.4),a=Math.sign(k)*Math.pow(Math.abs(k),1.2)/q.r,b=a*v*v/(q.g*9.81),z=a/Math.sqrt(1+b*b);s.fwK=(s.fwK||0)+(z-(s.fwK||0))*(1-Math.exp(-dt/q.t));return s.fwK*v*dt},
 // Achsen: Höhe vorn und hinten, daraus Neigung längs und quer
 achse(s,dt){if(!this.sk()||s.air||s.grind||s.pipe||s.fall){s.fwP=s.fwR=undefined;return}const q=this.rad()?this.T.rad:this.T.brett,h=q.h,v=surf(s.x,s.d+h,s.y),r=surf(s.x,s.d-h,s.y),u=(surf(s.x+.13,s.d,s.y)-surf(s.x-.13,s.d,s.y))/.26,p=Math.atan(klem((v-r)/(2*h),-3,3)),w=1-Math.exp(-dt*30);s.fwP=s.fwP===undefined?p:s.fwP+(p-s.fwP)*w;s.fwR=s.fwR===undefined?Math.atan(u):s.fwR+(klem(Math.atan(u),-1.2,1.2)-s.fwR)*w},
 // Velo und Töff: Bremse gehalten heisst ganz anhalten und stehen bleiben. Los geht es mit Gewicht nach vorn, Gas oder Sprung
 brems(s,dt){if(!this.an()||!OFFEN.W.mx||s.air||s.grind||s.lift||s.count>0){s.mxH=0;return}const p=CFG.hand?-(HAND.jy||0)*13:KB.an?((KB.t.vor?1:0)-(KB.t.zur?1:0))*13:pressDeg(),br=p<-6||!CFG.hand&&CFG.spin&&haveYaw&&Math.abs(offDeg())>48;
  if(br){s.mxB=(s.mxB||0)+dt;if(s.mxB>.12){s.mxH=1;s.mxG=0;if(!(s.mxS&&s.v<1))s.v=Math.max(0,s.v-(CFG.hand||KB.an?3:.5)*dt);if(s.v<.35){s.v=0;s.vx=0;if(!s.mxS){s.mxS=1;toast('Steht. Nach vorn heisst weiter')}}}}
  // losgelassen: steht er, bleibt er stehen, auch am Hang; rollt er noch, rollt er weiter
  else{s.mxB=0;if(s.mxH){if(!s.mxS||p>5||s.mxG>0)s.mxH=s.mxS=0;else s.v=s.vx=0}}},
 steht(s){return !!s.mxH}};
window.FW=FW;
{const u0=upd;upd=function(dt){const s=S;if(s&&mode==='play'&&OFFEN.an&&OFFEN.W.mx)FW.brems(s,dt);u0(dt);if(S&&S===s&&mode==='play'&&OFFEN.an)FW.achse(s,dt)};
 const c0=clap;clap=function(){if(S&&S.mxH){S.mxG=1;S.v=Math.max(S.v,2.2)}return c0.apply(this,arguments)}}

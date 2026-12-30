
// ===== Variante 11, Runde 2 (Nero 30.12.): Benzin- oder Elektrowinde, selber Gas geben, Nacht mit Stirnlampe =====
// CFG.wart 0 Benzin (laut, jemand bedient), 1 Elektro (leise, niemand daneben). CFG.wgas 0 jemand steuert, 1 selber mit Druck nach vorn oder Stick
var WG={g:1,z:0,
 an(){return WE==='aare'&&!!S&&!!windeBei(S.d)},
 tick(dt){const s=S;let z=0;if(this.an()&&(mode==='play'||mode==='fall')&&!s.aus){const q=s.sw;z=q?(q.p==='anlauf'||q.zieh?1:.12):.8;
   if(CFG.wgas&&!q&&!s.air){const v=CFG.hand===2?-(HAND.jy||0):CFG.hand===1?0:klem(pressDeg()/10,-1,1);z=klem(.62+.5*v,.14,1.15)}else if(CFG.wgas&&s.air)z=this.z}
  this.z+=(z-this.z)*Math.min(1,dt*(CFG.wart?6:3));return this.z},
 fak(){return CFG.wgas&&this.an()&&S&&!S.sw?klem(.35+.92*this.z,.5,1.1):1}};
{const u0=upd;upd=function(dt){if(WE!=='aare'){u0(dt);return}WG.tick(dt);const w=CFG.winch;CFG.winch=(w||1)*WG.fak();try{u0(dt)}finally{CFG.winch=w}}}
if(typeof document!=='undefined'&&typeof addEventListener==='function')addEventListener('load',()=>{const so0=soundTick;soundTick=function(){so0();if(!SN)return;const an=CFG.snd&&WE==='aare'&&S&&(mode==='play'||mode==='fall')&&windeBei(S.d);let M=SN.wm;if(!M){if(!an)return;
   const t=AC.currentTime,g=AC.createGain(),f=AC.createBiquadFilter(),o=AC.createOscillator(),o2=AC.createOscillator(),n=AC.createBufferSource(),nf=AC.createBiquadFilter(),ng=AC.createGain(),am=AC.createGain();g.gain.value=0;f.type='lowpass';o.type='sawtooth';o2.type='square';n.buffer=SN.noise;n.loop=true;nf.type='bandpass';nf.frequency.value=700;nf.Q.value=.5;ng.gain.value=.35;am.gain.value=.5;o.connect(f);o2.connect(f);n.connect(nf);nf.connect(ng);ng.connect(am);o.connect(am.gain);am.connect(f);f.connect(g);g.connect(SN.out);o.start(t);o2.start(t);n.start(t);M=SN.wm={g,f,o,o2,ng}}
  const t=AC.currentTime,w=an?windeBei(S.d):null,di=w?Math.hypot(w[0]-S.x,w[1]-S.d):999,z=WG.z,b=!CFG.wart,nah=1/(1+di/55),hz=b?34+62*z+1.5*Math.sin(t*9)*(1-z):120+520*z;
  M.o.frequency.setTargetAtTime(hz,t,.06);M.o2.frequency.setTargetAtTime(b?hz*.5:hz*2.01,t,.06);M.f.frequency.setTargetAtTime(b?260+900*nah*(.4+z):900+1500*nah,t,.1);M.ng.gain.setTargetAtTime(b?.55:.04,t,.1);
  M.g.gain.setTargetAtTime(an?(b?(.012+.3*nah)*(.45+.55*z):.05*nah*nah*z):0,t,.12)}});

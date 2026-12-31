let KANF=null;const KAN={h(e,xe){if(!KANF)KANF=Uint8Array.from(atob(KANAL.Z),c=>c.charCodeAt(0));const u=klem((xe+200)/2.5,0,159.99),v=klem((e+190)/20,0,94.99),i=Math.floor(u),j=Math.floor(v),a=u-i,b=v-j,o=j*161+i;return((KANF[o]*(1-a)+KANF[o+1]*a)*(1-b)+(KANF[o+161]*(1-a)+KANF[o+162]*a)*b)/5-8},
 aa(e){const v=klem((e+190)/20,0,94.99),j=Math.floor(v),b=v-j,p=KANAL.AA[j],q=KANAL.AA[j+1];if(!p||!q)return null;return[p[0]+(q[0]-p[0])*b,p[1]+(q[1]-p[1])*b]},
 // Höhe über dem Kanalwasser neben dem Kanal. o = Abstand vom Ufer, a = Abstand von der Achse
 y(e,xe,a,o,bd){let r=this.h(e,xe)+(vnoise(xe/9,e/11)-.5)*.3*Math.min(1,o/6);if(a>200)r=this.h(e,xe)+Math.min(40,(a-200)*(xe<0&&e>1040?.16:.004));const q=this.aa(e);if(q&&xe>q[0]-3&&xe<q[1]+3)r=Math.min(r,-6.2-1.3*glatt((Math.min(xe-q[0],q[1]-xe)+3)/7));
  const k=1.2*Math.min(1,o/3);r=k+(r-k)*glatt(o/4);if(bd){const z=a<bd[0]?bd[0]-a:a-bd[1];r=Math.min(r,.25+z*.6)}
  // Rampen zu den zwei Fussgängerbrücken
  for(const s of [AL-HSTEG,AL-STEG]){const l=Math.abs(e-s);if(l<9){const z=xe<0?a-(s>500?30:25):a-(s>500?46:55);if(z>-1&&z<22){const w=1-glatt((l-1.5)/6);r+=Math.max(0,STEGH-.1-Math.max(0,z)*.11-r)*w}}}
  // Mitteldamm (Runde 65, Nero 31.12., 19:03): die Stege liegen auf dem Damm auf. Der Weg steigt sanft auf die Höhe der Gehplatte, quert sie eben und fällt wieder. Der Anstieg ist angenommen
  if(xe>0&&bd)for(const s of [AL-HSTEG,AL-STEG]){const l=Math.abs(e-s);if(l<24){const w=(1-glatt((l-2)/21))*glatt(o/2.4)*glatt((bd[0]-a)/1.9);r+=Math.max(0,STEGH+.02-r)*w}}return r},
 // Mitte des Damms, Abstand von der Achse
 mitte(e){const b=bandE(e,1),u=uferE(e,1);return b&&b[0]-u<12?(u+b[0])/2:0}};

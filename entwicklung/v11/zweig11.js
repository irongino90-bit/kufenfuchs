// Runde 76: Zweig mit Blättern statt runder Blattscheibe; die Ränder bleiben licht
export const zweigTex=()=>canv(512,512,(x,w,h)=>{const r=zz(4711);x.clearRect(0,0,w,h);x.lineCap='round';const B=[];
 const ast=(a,b,c,l,d)=>{const X=a+Math.cos(c)*l,Y=b+Math.sin(c)*l;if(X<14||X>498||Y<14||Y>498)return;x.strokeStyle='#4b3c28';x.lineWidth=1.5+d*1.3;x.beginPath();x.moveTo(a,b);x.lineTo(X,Y);x.stroke();const n=Math.ceil(l/10);for(let i=1;i<=n;i++)for(const s of [-1,1])if(r()<.93)B.push([a+(X-a)*i/n,b+(Y-b)*i/n,c+s*(.6+.6*r()),17+12*r()]);B.push([X,Y,c,26]);if(d<1)return;for(const s of [-1,0,1])ast(X,Y,c+s*(.55+.35*r())+(r()-.5)*.3,l*(.66+.2*r()),d-1)};
 for(let i=0;i<7;i++)ast(256+(r()-.5)*50,256+(r()-.5)*50,i*.9+r()*.4,62+20*r(),2);
 for(let i=B.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[B[i],B[j]]=[B[j],B[i]]}
 B.forEach((q,i)=>{const l=(i/B.length)*.6+.4*r(),s=q[3];x.save();x.translate(q[0],q[1]);x.rotate(q[2]);x.fillStyle=`rgb(${62+l*74|0},${88+l*74|0},${30+l*26|0})`;x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(s*.45,-s*.52,s,0);x.quadraticCurveTo(s*.45,s*.52,0,0);x.fill();x.strokeStyle='rgba(170,190,110,.28)';x.lineWidth=1.3;x.beginPath();x.moveTo(1,0);x.lineTo(s*.9,0);x.stroke();x.restore()});
 // Farbe unter die durchsichtigen Stellen ziehen, sonst entstehen helle oder dunkle Säume
 const d=x.getImageData(0,0,w,h),p=d.data;for(let i=0;i<p.length;i+=4)if(p[i+3]<8){p[i]=72;p[i+1]=94;p[i+2]=36;p[i+3]=1}x.putImageData(d,0,0)});

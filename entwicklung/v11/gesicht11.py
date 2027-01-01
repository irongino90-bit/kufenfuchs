# Runde 85: Gesicht neu: Verhältnisse nach gemessenen Köpfen (Augenabstand, Nase, Mund, Kiefer), feineres Netz vorne, Haut mit Poren
import re
def machen(s):
    def R(a,b,n=1):
        nonlocal s
        assert s.count(a)==n,(s.count(a),a[:70]); s=s.replace(a,b)
    R("const y0=-Math.cos(h*Math.PI),r0=Math.sin(h*Math.PI),","const y0=-Math.cos(h*Math.PI),r0=Math.pow(Math.max(0,Math.sin(h*Math.PI)),h<.5?.62:1),")
    R("bz*=1-.27*fp.k*ki;","bz*=1-.215*fp.k*ki;")
    i=s.index("  let d=0;d+=.0085*fp.b*ga(y-.036,.014)");j=s.index("  const n=Math.hypot(x/.0125,y/.022,z/.01)||1;",i)
    s=s[:i]+"""  let d=.017*gl((-.01-y)/.075)*(1-gl((-.128-y)/.02))*ga(az,.06);
  d+=.0075*fp.b*ga(y-.036,.012)*ga(az-.036,.03);d-=.012*ga(y-.0095,.0135)*ga(az-.0395,.019);d-=.004*ga(y-.008,.012)*ga(az-.0165,.007); // Braue, Augenhöhle, innerer Augenwinkel
  d+=.0062*ga(y+.019,.019)*ga(az-.062,.02);d-=.0048*ga(y+.058,.024)*ga(az-.064,.017);{const fa=.0225+(-.034-y)*.42;d-=.0021*ga(az-fa,.0045)*gl((-.034-y)/.008)*gl((y+.074)/.012)} // Wangenknochen, Wange, Falte neben der Nase
  const nl=gl((.03-y)/.066);d+=(.0055+.0215*nl)*fp.n*ga(az,.0072+.0098*nl*nl)*gl((y+.0455)/.0075)*gl((.044-y)/.022);d+=.0048*fp.n*ga(y+.0305,.0095)*ga(az,.0088);d+=.0105*fp.n*ga(y+.0345,.0078)*ga(az-.0165,.0064);d-=.009*ga(y+.0455,.0036)*ga(az-.0092,.0046); // Rücken, Spitze, Flügel, Nasenlöcher
  const ob=-.0655+.0016*ga(az-.0065,.0045)-.0012*ga(az,.003),mb=gl((.0305-az)/.011);d+=(.0066*ga(y-ob,.0054)*mb+.0082*ga(y+.0806,.0064)*gl((.027-az)/.012))*fp.l-.0066*ga(y+.0726-.02*az*az/.03,.0021)*gl((.033-az)/.008)-.0026*ga(y+.055,.007)*ga(az,.0042)-.0022*ga(y+.0715,.006)*ga(az-.0325,.0045);
  d+=.0115*ga(y+.118,.017)*ga(az,.023)-.0042*ga(y+.0955,.007)*ga(az,.024); // Kinn und Falte darüber
"""+s[j:]
    i=s.index(" const gm=new T.MeshStandardMaterial({color:s.haut.color,vertexColors:true,roughness:.68});o.gm=gm;");j=s.index("\n",i)
    s=s[:i]+""" // Haut: feine Poren und Flecken als Bild, dazu ein warmer Saum gegen das Licht
 const hc=document.createElement('canvas'),hb=document.createElement('canvas');hc.width=hc.height=hb.width=hb.height=512;{const x=hc.getContext('2d'),q=hb.getContext('2d'),r=zz(5150);x.fillStyle='#fbfaf9';x.fillRect(0,0,512,512);q.fillStyle='#808080';q.fillRect(0,0,512,512);const P=(c,X,Y,R,f)=>{for(const a of [0,-512])for(const b of [0,-512]){if(X+a+R<0||Y+b+R<0)continue;c.fillStyle=f;c.beginPath();c.arc(X+a,Y+b,R,0,7);c.fill()}};
  for(let i=0;i<160;i++){const X=r()*512,Y=r()*512,R=14+r()*46;for(let k=0;k<4;k++)P(x,X,Y,R*(1-k*.22),r()<.5?'rgba(224,150,128,.022)':'rgba(255,246,226,.03)')}
  for(let i=0;i<9000;i++){const X=r()*512,Y=r()*512,R=.5+r()*.9;P(x,X,Y,R,'rgba(150,92,70,.1)');P(q,X,Y,R*1.25,'rgba(70,70,70,.5)')}for(let i=0;i<4200;i++)P(q,r()*512,r()*512,1+r()*2.2,'rgba(160,160,160,.16)');for(let i=0;i<46;i++)P(x,r()*512,r()*512,.9+r()*1.3,'rgba(120,70,48,.3)')}
 const hT=c=>{const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(5,4);t.anisotropy=4;return t},ht=hT(hc);ht.colorSpace=T.SRGBColorSpace;
 const gm=new T.MeshPhysicalMaterial({color:s.haut.color,vertexColors:true,roughness:.58,map:ht,bumpMap:hT(hb),bumpScale:.55,sheen:.32,sheenRoughness:.5,sheenColor:new T.Color('#ff9a7c')});o.gm=gm;"""+s[j:]
    R("const W=72,HH=64,au=i=>i*6.283185-Math.PI;","const W=92,HH=112,au=i=>i*6.283185-Math.PI,av=i=>{const t=i*6.283185-Math.PI;return t-.52*Math.sin(t)};")
    i=s.index(" const kfa=(u,h,q)=>{");j=s.index("kopf=netz(W,HH,(u,h)=>form(au(u),h),gm,kfa,1);",i)
    s=s[:i]+""" const kfa=(u,h,q)=>{const y=q[1],az=Math.abs(q[2]),ca=Math.cos(av(u)),b=bart(y,az,ca),vo=gl((ca-.35)/.3),ob=-.0655+.0016*ga(az-.0065,.0045)-.0012*ga(az,.003);
  const li=Math.max(gl((y-ob+.0078)/.0022)*gl((ob+.0066-y)/.0022)*gl((.0295-az-(y>ob?(y-ob)*1.5:0))/.004),gl((y+.0888)/.003)*gl((-.0722-y)/.002)*gl((.0285-az-Math.max(0,-.08-y)*1.4)/.005))*vo,sp=ga(y+.0726-.02*az*az/.03,.0018)*gl((.032-az)/.006)*vo,nas=ga(y+.0452,.0034)*ga(az-.0092,.0046)*vo;
  const ro=.6*ga(y+.022,.02)*ga(az-.054,.022)+.75*ga(y+.032,.011)*ga(az,.02)+.25*ga(y+.118,.014)*ga(az,.02),k=(.17*ga(y-.006,.012)*ga(az-.0395,.018)+.08*ga(y+.0065,.005)*ga(az-.036,.012))*vo;
  let c=[1-k,1-k*1.12-.085*ro,1-k*1.06-.1*ro];c=[c[0]*(1-.17*li),c[1]*(1-.38*li),c[2]*(1-.31*li)];const du=1-.62*sp-.72*nas;c=c.map((v,i)=>v*(du+(1-du)*(i?0:.22)));const w=[.33,.315,.33];return c.map((v,i)=>v*(1-b*.62*fp.ba)+v*w[i]*b*.62*fp.ba)},kopf=netz(W,HH,(u,h)=>form(av(u),h),gm,kfa,1);"""+s[j+len("kopf=netz(W,HH,(u,h)=>form(au(u),h),gm,kfa,1);"):]
    R("const p=form(au(i/W),j/HH),c=kfa(i/W,j/HH,p);","const p=form(av(i/W),j/HH),c=kfa(i/W,j/HH,p);")
    # Augen: grösser, weiter auseinander, in die Höhle gesetzt
    R("R(21,'#2a1c12');R(19,'#6b4a2c');","x.fillStyle='rgba(206,150,138,.35)';x.fillRect(0,0,26,128);x.fillRect(102,0,26,128);R(25,'#20150d');R(23,'#6b4a2c');")
    R("for(let i=0;i<40;i++){const a=i/40*6.283;x.beginPath();x.moveTo(64+9*Math.cos(a),64+9*Math.sin(a));x.lineTo(64+18*Math.cos(a),64+18*Math.sin(a));x.stroke()}R(8.5,'#070606');","for(let i=0;i<60;i++){const a=i/60*6.283;x.strokeStyle=i%3?'#8a6238':'#4a3018';x.beginPath();x.moveTo(64+10*Math.cos(a),64+10*Math.sin(a));x.lineTo(64+21*Math.cos(a),64+21*Math.sin(a));x.stroke()}R(10,'#070606');")
    R("new T.SphereGeometry(.0148,20,16),am);e.position.set(.0885,.0125,z*.0345);","new T.SphereGeometry(.0162,24,18),am);e.position.set(form(Math.atan2(.0395/.098,.93),.5+Math.asin(.0095/.152)/Math.PI)[0]-.0128,.0095,z*.0395);")
    R(".5-p.getZ(i)/.034,.5+p.getY(i)/.034",".5-(p.getZ(i)+z*.0008)/.0372,.5+p.getY(i)/.0372")
    R("new T.SphereGeometry(.0162,20,8,0,6.2832,a,b),s.haut)","new T.SphereGeometry(.0174,22,9,0,6.2832,a,b),lm)")
    R("const lo=lid(0,1.33,-.03),lu=lid(1.95,1.19,.04),wi=new T.Mesh(new T.TorusGeometry(.0163,.0011,5,20,2.5),M_.stil.haar);","const lo=lid(0,1.29,-.06),lu=lid(1.97,1.17,.04);lo.onBeforeRender=lu.onBeforeRender=()=>{const q=s.haut.color;lm.color.setRGB(q.r*.84,q.g*.77,q.b*.75)};const wi=new T.Mesh(new T.TorusGeometry(.0179,.00125,5,22,2.7),wm);")
    R(" const aug=[];for(const z of [-1,1]){"," const aug=[],wm=new T.MeshStandardMaterial({color:'#1a110d',roughness:.9}),lm=new T.MeshStandardMaterial({roughness:.6});for(const z of [-1,1]){")
    R("const t=u*2-1,zz=z*(.035+.0215*t),y=.0415+.0065*(1-t*t)-.0035*t+(v-.5)*.0085*(1-.55*Math.max(0,t)),n=form(Math.atan2(zz/.098,.9),.5+Math.asin(kl(y/.152,-1,1))/Math.PI,.0035);","const t=u*2-1,zz=z*(.0385+.0225*t),y=.0375+.0058*(1-t*t)-.0022*t+(v-.5)*.0088*(1-.6*Math.max(0,t)),n=form(Math.atan2(zz/.098,.9),.5+Math.asin(kl(y/.152,-1,1))/Math.PI,.0026);")
    R(" const bart=(y,az,ca)=>gl((ca+.05)/.35)*Math.max("," const bart=(y,az,ca)=>(1-gl((y+.0945)/.005)*gl((-.0585-y)/.004)*gl((.0345-az)/.006)*gl((ca-.3)/.2))*gl((ca+.05)/.35)*Math.max(")
    R("gl((-.05-y)/.035)*(1-.85*ga(y+.0815,.008)*ga(az,.017))","gl((-.05-y)/.035)")
    R("const vb=netz(56,26,","const vb=netz(110,60,")
    R("br.material=s.haar.clone();","br.material=s.haar.clone();br.onBeforeRender=()=>{const q=s.haar.color;br.material.color.setRGB(q.r*.62,q.g*.6,q.b*.58)};")
    R(".9*ga(y+.053,.0075)*gl((.034-az)/.01)*gl((az-.004)/.004)","ga(y+.0535,.0064)*gl((.046-az)/.009)*gl((az-.0012)/.003)")
    return s

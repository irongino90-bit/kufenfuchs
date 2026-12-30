# Variante 11, Runde 31: Erlinsbach. Aufruf: python3 erli_t.py <Ordner mit kantenfuchs11>
import subprocess,time,sys
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8896'],cwd=sys.argv[1],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7)
JS=r"""async()=>{window.TEST=1;const O=[];let f=0;const ok=(b,...t)=>{if(!b)f++;O.push((b?'ok    ':'FALSCH')+' '+t.join(' '))},setz=(x,d,t,v)=>{const s=S,o=OFFEN,th=t*Math.PI/180;o.setz(th,x-(s.x*Math.cos(th)+s.d*Math.sin(th)),d-(-s.x*Math.sin(th)+s.d*Math.cos(th)));o.px=x;o.pd=d;o.lp=[x,d];o.ly=undefined;o.um=null;s.y=surf(s.x,s.d);s.v=s.v2=v;s.safe=0;s.air=false;s.fall=null};
S=null;weltStart('oerli');ok(ERLI.h.length>100&&ERL.f&&ERL.f.l>10,'Häuser',ERLI.h.length,'Ladenfront',ERL.f.l.toFixed(1),'m');
for(const [i,e] of PARKS.oerli.ev.entries()){start(i);S.count=0;ok(!ERL.haus(OFFEN.px,OFFEN.pd,1),'Start frei:',e.name);let st=0;for(let k=0;k<240;k++){upd(1/60);if(S.fall)st=1}ok(!st,'vier Sekunden ohne Eingabe kein Sturz',OFFEN.px.toFixed(0),OFFEN.pd.toFixed(0))}
let schlecht=0;for(const o of OBJ)if(/baum|lampe|leute/.test(o.t)&&ERL.haus(o.x,o.d,.2))schlecht++;for(const o of OFFEN.W.moebel)if(ERL.haus(o.x,o.d,.2))schlecht++;ok(!schlecht,'nichts steht in einem Haus',OBJ.length,'Dinge',OFFEN.W.moebel.length,'Möbel');
let auf=0;for(const o of OBJ)if(/baum|lampe/.test(o.t))for(const s of ERLI.st)if(s[2])for(let i=5;i<s.length;i+=2){const a=[s[i-2]/10,s[i-1]/10],b=[s[i]/10,s[i+1]/10],ex=b[0]-a[0],ed=b[1]-a[1],t=klem(((o.x-a[0])*ex+(o.d-a[1])*ed)/(ex*ex+ed*ed||1),0,1);if(Math.hypot(o.x-a[0]-t*ex,o.d-a[1]-t*ed)<s[0]/20)auf++}ok(auf<3,'Bäume und Lampen auf der Fahrbahn',auf);
start(0);S.count=0;setz(12,148,-90,6);let w=0;for(let k=0;k<200&&!w;k++){S.v=Math.max(S.v,6);upd(1/60);if(S.fall||mode==='fall')w=1}ok(w,'Hauswand ist fest');
start(0);S.count=0;const t=OFFEN.W.resort.tuer;setz(t[0]+3,t[1],180,.3);mode='play';await new Promise(r=>setTimeout(r,600));ok(document.getElementById('shopb').style.display==='block','Knopf «In den Shop»');
let mi=1e9,ma=-1e9,st=0;for(let x=-168;x<128;x+=3)for(let d=22;d<268;d+=3){const y=OFFEN.W.Y(x,d);mi=Math.min(mi,y);ma=Math.max(ma,y);if(ERL.kl(x,d)===1)st=Math.max(st,Math.abs(OFFEN.W.Y(x+1,d)-y))}ok(mi>-20&&ma<40,'Gelände',(mi+403).toFixed(0),'bis',(ma+403).toFixed(0),'m, steilster Belag',(st*100).toFixed(0)+' %');
O.push(f?f+' Fehler':'alles gut');return O.join('\n')}"""
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page(viewport={'width':844,'height':390});g.set_default_timeout(150000);g.on('pageerror',lambda m:print('FALSCH',str(m)[:300]))
  g.goto('http://localhost:8896/kantenfuchs11/');g.wait_for_function('window.R3&&R3.ok&&window.TIT',polling=300);print(g.evaluate(JS));b.close()
finally:srv.terminate()

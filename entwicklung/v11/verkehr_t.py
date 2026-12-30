# Variante 11, Runde 38: Verkehr in Aarau. Aufruf: python3 verkehr_t.py <Ordner des Repos>
import subprocess,time,sys
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8881'],cwd=sys.argv[1],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7)
JS=r"""async()=>{window.TEST=1;const O=[];let f=0;const ok=(b,...t)=>{if(!b)f++;O.push((b?'ok ':'FEHLER')+' '+t.join(' '))},setz=(x,d,t,v)=>{const s=S,o=OFFEN,th=t*Math.PI/180;o.setz(th,x-(s.x*Math.cos(th)+s.d*Math.sin(th)),d-(-s.x*Math.sin(th)+s.d*Math.cos(th)));o.px=x;o.pd=d;o.lp=[x,d];o.ly=undefined;o.um=null;s.y=surf(s.x,s.d);s.v=s.v2=v;s.safe=0;s.air=false;s.fall=null;mode='play'};
S=null;CFG.hand=2;let q=12345;VERK.R=()=>(q=(q*16807)%2147483647)/2147483647;weltStart('oaarau');ok(AVK.K.length>150,'Strassenstücke',AVK.K.length);
start(1);S.count=0;let im=0,eng=0,sp=0,nah=0,v=0,n=0,wartend=0;const T0=performance.now();for(let t=0;t<90*60;t++){VERK.tick(1/60);if(t%30)continue;for(const c of VERK.L){if(c.i===undefined)continue;n++;v+=c.v;if(c.v<.3)wartend++;if(AAR.haus(c.x,c.d,.3))im++;const e=AVK.K[c.i],p=AVK.bei(e,c.u,c.z);if(Math.hypot(p[0]-c.x,p[1]-c.d)>e.b/2+1.2)sp++;for(const o of VERK.L)if(o!==c&&o.i!==undefined&&Math.hypot(o.x-c.x,o.d-c.d)<2.1)eng++}}
ok(VERK.L.filter(c=>c.i!==undefined).length>=16,'Autos unterwegs',VERK.L.filter(c=>c.i!==undefined).length,'Mittel',(v/n*3.6).toFixed(0),'km/h, stehend',(100*wartend/n).toFixed(0)+' %, Rechenzeit',((performance.now()-T0)/5400).toFixed(3),'ms je Bild');ok(im/n<.004,'nicht in Häusern',im,'von',n);ok(sp/n<.01,'auf der Strasse',sp);ok(eng/n<.02,'kaum Berührungen',eng);
// Bremst vor dem Fahrer
{const c=VERK.L.find(c=>c.i!==undefined&&AVK.K[c.i].l-c.u>45);const L=VERK.L;VERK.L=[c];const N=VERK.n;VERK.n=1;const e=AVK.K[c.i],p=AVK.bei(e,c.u+34,c.z);setz(p[0]+p[3]*e.b/4,p[1]-p[2]*e.b/4,0,0);let ma=0;for(let t=0;t<600;t++){S.v=S.v2=0;VERK.tick(1/60);if(S.fall)ma=1}const r=Math.hypot(c.x-OFFEN.px,c.d-OFFEN.pd);ok(!ma&&c.v<.3&&r>3&&r<9,'hält vor dem Fahrer',r.toFixed(1),'m, Tempo',c.v.toFixed(1));setz(OFFEN.px+40,OFFEN.pd+40,0,0);for(let t=0;t<240;t++)VERK.tick(1/60);ok(c.v>2,'fährt weiter',c.v.toFixed(1));setz(c.x+Math.sin(c.h)*1,c.d+Math.cos(c.h)*1,0,6);VERK.tick(1/60);ok(S.fall||mode==='fall','Zusammenstoss gibt Sturz');VERK.n=N;VERK.L=L}
CFG.bleute=2;VERK.tick(1/60);ok(!VERK.L.length,'Leute aus: kein Verkehr');CFG.bleute=undefined;
start(0);S.count=0;const t=OFFEN.W.tueren[1];setz(t.x,t.d,90,1);const k=TUER.nah();ok(k&&k[1]==='Zum Pont Neuf','Tür am Aareufer');TUER.rein('aare');ok(WE==='aare'&&EVENTS[S.ev].id==='bneuf','Pont Neuf',EVENTS[S.ev].name);VERK.tick(1/60);ok(!VERK.L.length,'dort kein Verkehr');mode='pause';await new Promise(r=>setTimeout(r,500));ok(document.getElementById('zurlaax').style.display!=='none','Zurück nach Aarau');TUER.raus();ok(WE==='oaarau','zurück');
R3.render(S,fox3());ok(AAR.laeden>60,'Läden',AAR.laeden);O.push(f?f+' Fehler':'alles gut');return O.join('\n')}"""
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page(viewport={'width':844,'height':390});g.set_default_timeout(100000);g.on('pageerror',lambda m:print('FEHLER',str(m)[:300],(m.stack or '')[:300]))
  g.goto('http://localhost:8881/kantenfuchs11/');g.wait_for_function('window.R3&&R3.ok&&window.TIT',polling=300);print(g.evaluate(JS));b.close()
finally:srv.terminate()

# Test Runde 53: Never End Trail Laax. Aufruf: python3 never_t.py <Ordner des Repos>
import subprocess,time,sys
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8880'],cwd=sys.argv[1],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7);F=[]
JS="""()=>{const O=[];let f=0;const ok=(b,...t)=>{O.push((b?'ok ':'FEHLER ')+t.join(' '));if(!b)f++};window.TEST=1;CFG.hand=2;CFG.zeit=1;S=null;const t0=performance.now();weltStart('onever');const W=OFFEN.W;ok(W.mtb,'Welt gebaut in',(performance.now()-t0).toFixed(0),'ms, Objekte',OBJ.length);
let w=0;for(let i=1;i<W.P.length;i+=3)w=Math.max(w,Math.abs(W.Y(W.P[i][0],W.P[i][1])-W.HP[i]));ok(w<2.6,'Weg folgt der Höhe, grösste Abweichung (Sprünge, Anlieger)',w.toFixed(2),'m');let st=0;for(let i=0;i<OBJ.length;i++){const o=OBJ[i];if(o.t!=='baum'&&o.t!=='fels')continue;const q=W.an(o.x,o.d);if(q&&q[0]<W.BR+1.2)st++}ok(!st,'keine Bäume oder Felsen im Weg',st);
for(const [i,e] of PARKS.onever.ev.entries()){start(i);S.count=0;let n=0,t=0,ab=0,v=0,vm=0,l=0,war=0,lf=0,raus=0;const G=[],Z=e.id==='oneg'?1000:e.id==='oneu'?500:e.id==='onef'?20:360;for(;t<Z&&mode==='play';t+=1/60){upd(1/60);const q=W.an(OFFEN.px,OFFEN.pd);if(S.fall&&!war){n++;G.push((q?q[1].toFixed(0):'?')+':'+(S.warum||S.grund||''))}war=S.fall;ab=Math.max(ab,q?q[0]:99);if(!q||q[0]>3)raus++;v+=S.v2||0;l++;vm=Math.max(vm,S.v2||0);if(S.air)lf++;if(e.bis&&q&&q[1]>e.bis&&q[0]<9&&t>3)break}
const q=W.an(OFFEN.px,OFFEN.pd);ok(n<2,e.name,'Zeit',t.toFixed(0),'s, Mittel',(v/l*3.6).toFixed(0),'max',(vm*3.6).toFixed(0),'km/h, Luft',(lf/60).toFixed(1),'s, Stürze',n,G.slice(0,8).join(' '),'Abstand',ab.toFixed(1),'neben dem Weg',(raus/60).toFixed(1),'s, am Ende',q?q[1].toFixed(0):'-',mode);if(e.bis)ok(mode!=='play'||q&&q[1]>e.bis,'Ziel erreicht',e.name);mode='play'}
{// oben ist Alp: kein Baum; Umgebung stimmt
let b=0,fe=0,wa=0;const W=OFFEN.W;for(const o of OBJ){const q=W.an(o.x,o.d);if(!q)continue;const z=W.HP[q[3]]/W.M+1060;if(o.t==='baum'){if(z>1925)b++;else wa++}if(o.t==='fels'&&z>1900)fe++}ok(!b&&fe>40&&wa>400,'Alp ohne Bäume, mit Steinen, unten Wald',b,fe,wa);ok(SPORTVON.onever==='Mountainbike'&&QUELLE.onever&&SPOTS10.ORTE.some(o=>o.id==='laax'&&o.w.includes('onever')),'in der Karte bei Laax, Quelle genannt');
weltStart('laax');start(0);ok(!MTB.an()&&!SK&&WE==='laax','Laax im Winter bleibt Snowboard')}
O.push(f?f+' Fehler':'alles gut');return O.join('\\n')}"""
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page(viewport={'width':844,'height':390});g.set_default_timeout(280000);g.on('pageerror',lambda m:F.append(str(m)[:300]+(m.stack or '')[:400]))
  g.goto('http://localhost:8880/kantenfuchs11/');g.wait_for_function('window.R3&&R3.ok&&R3.skel',polling=300);print(g.evaluate(JS));print(F) if F else None;b.close()
finally:srv.terminate()

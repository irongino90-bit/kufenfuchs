# Pistenplan im Pausenmenü: python3 plan10.py <welt> <bild> [x d]   Zeichnet den ganzen Plan und die Ansicht auf dem Handy, prüft Antippen
import subprocess,time,sys,base64
from playwright.sync_api import sync_playwright
w,out=sys.argv[1],sys.argv[2];o=[float(v) for v in sys.argv[3:5]]
srv=subprocess.Popen(['python3','-m','http.server','8783'],cwd='/home/claude/kufenfuchs',stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);pg=b.new_page(viewport={'width':844,'height':390});pg.set_default_timeout(180000)
  pg.on('pageerror',lambda e:print('ERR',str(e)[:500]))
  pg.goto('http://localhost:8783/kantenfuchs10/');pg.wait_for_function('window.R3&&R3.ok&&R3.skel',timeout=90000,polling=300);time.sleep(1)
  pg.evaluate("(w)=>{weltStart(w);start(0)}",w);pg.wait_for_function("S&&S.count<=0&&mode==='play'",polling=100);time.sleep(1)
  if o:pg.evaluate("(o)=>{const O=OFFEN;O.setz(.3,o[0]-(S.x*Math.cos(.3)+S.d*Math.sin(.3)),o[1]-(-S.x*Math.sin(.3)+S.d*Math.cos(.3)));O.lp=[o[0],o[1]];S.y=surf(S.x,S.d);S.v=1;O.liftT=1e9}",o);time.sleep(1.2)
  pg.evaluate("pause()");print('ms',pg.evaluate("(()=>{const t=performance.now();karteAuf('pausem');return Math.round(performance.now()-t)})()"));time.sleep(1);pg.screenshot(path=out+'-handy.png')
  d=pg.evaluate("document.getElementById('kc').toDataURL('image/png')");open(out+'.png','wb').write(base64.b64decode(d.split(',')[1]))
  print('Antippen',pg.evaluate("(()=>{const b=PLAN.b,a=OFFEN.W.orte[1],p=b.auf(a[1],a[2]);return [a,b.von(p[0],p[1]+1).map(Math.round)]})()"))
  b.close()
finally: srv.terminate()

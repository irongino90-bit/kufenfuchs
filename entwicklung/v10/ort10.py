# Bilder von bestimmten Orten mit freier Kamera. Viertes Argument: Tageszeit (Wert der Einstellung). Aufruf: python3 ort10.py <welt> <ausgabe-präfix> '[[x,d,winkel,höhe,abstand],...]'  (winkel und höhe in rad, Kamera um den Punkt)
import subprocess,time,sys,json
from playwright.sync_api import sync_playwright
w,out,orte=sys.argv[1],sys.argv[2],json.loads(sys.argv[3])
srv=subprocess.Popen(['python3','-m','http.server','8779'],cwd='/home/claude/kufenfuchs',stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);pg=b.new_page(viewport={'width':700,'height':330});pg.set_default_timeout(180000)
  pg.on('pageerror',lambda e:print('ERR',str(e)[:400]));pg.on('console',lambda m:print('LOG',m.text[:300]) if m.type=='error' else None)
  pg.goto('http://localhost:8779/kantenfuchs10/');pg.wait_for_function('window.R3&&R3.ok&&R3.skel',timeout=90000,polling=300);time.sleep(1)
  pg.evaluate("(a)=>{CFG.zeit=a[1];weltStart(a[0]);start(0)}",[w,int(sys.argv[4]) if len(sys.argv)>4 else 0]);pg.wait_for_function("S&&S.count<=0&&mode==='play'",polling=100);time.sleep(1)
  for i,o in enumerate(orte):
    pg.evaluate("""(o)=>{const O=OFFEN,s=S;window.FOTOK=null;mode='play';const c=Math.cos(O.th),n=Math.sin(O.th);O.setz(0,o[0]-s.x,o[1]-s.d);O.lp=[o[0],o[1]];O.ly=undefined;s.y=surf(s.x,s.d);s.v=0;s.vx=0;s.air=false;s.fall=null;s.lift=null;O.liftT=1e9}""",o);time.sleep(.6)
    pg.evaluate("(o)=>{pause();document.getElementById('pausem').classList.remove('on');document.getElementById('c').style.visibility='hidden';window.FOTOK={a:o[2],e:o[3],r:o[4]}}",o);time.sleep(4);pg.screenshot(path='%s%d.png'%(out,i))
    print(i,pg.evaluate("[OFFEN.px.toFixed(0),OFFEN.pd.toFixed(0),JSON.stringify(R3.info&&R3.info())]"))
  b.close()
finally: srv.terminate()

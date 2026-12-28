# Prüft das Geister-Duell im Browser: Fahrt aufzeichnen, als Text teilen, laden, Geist fährt mit. Aufruf: python3 geist10.py <ausgabe-präfix>
import subprocess,time,sys
from playwright.sync_api import sync_playwright
out=sys.argv[1]
srv=subprocess.Popen(['python3','-m','http.server','8777'],cwd='/home/claude/kufenfuchs',stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);pg=b.new_page(viewport={'width':700,'height':330});pg.set_default_timeout(180000)
  pg.on('pageerror',lambda e:print('ERR',str(e)[:400]))
  pg.goto('http://localhost:8777/kantenfuchs10/');pg.wait_for_function('window.R3&&R3.ok&&R3.skel',timeout=90000,polling=300);time.sleep(1)
  print('Knöpfe:',pg.evaluate("[(document.getElementById('geistl')||{}).textContent,(document.getElementById('geistt')||{}).textContent]"))
  pg.evaluate("()=>{localStorage.setItem('kf10_name','Testfahrer');weltStart('ostadt');start(0)}");pg.wait_for_function("S&&S.count<=0&&mode==='play'",polling=100)
  pg.evaluate("()=>{keyTilt=0}");pg.wait_for_function("S.gT>3",polling=200);pg.evaluate("()=>{S.score=640}");pg.wait_for_function("S.gT>11.5",polling=200)
  code=pg.evaluate("GEIST.code()");print('Aufgezeichnet:',pg.evaluate("S.grec.length"),'Orte, Text',len(code),'Zeichen:',code[:70]+'…')
  r=pg.evaluate("(c)=>{localStorage.removeItem(GEIST.key());return GEIST.lade(c)}",code);print('Geladen:',r)
  pg.evaluate("()=>{mode='menu';start(0)}");pg.wait_for_function("S&&S.count<=0&&mode==='play'",polling=100);pg.evaluate("()=>{keyTilt=0}");pg.wait_for_function("S.gT>1.5",polling=200);pg.evaluate("()=>{S.gT+=1.6}");time.sleep(.6)
  print('Gegner:',pg.evaluate("S.opp.map(o=>[o.real,o.x.toFixed(1),o.d.toFixed(1),S.x.toFixed(1),S.d.toFixed(1),o.rx.toFixed(1),o.rd.toFixed(1),OFFEN.px.toFixed(1),OFFEN.pd.toFixed(1)])"),pg.evaluate("S.gName"))
  pg.screenshot(path=out+'0.png');pg.wait_for_function('S.gT>5',polling=200);pg.screenshot(path=out+'1.png')
  pg.evaluate("()=>{S.score=9999}");time.sleep(1);print('Sieg gemeldet:',pg.evaluate("S.gWin"))
  b.close()
finally: srv.terminate()

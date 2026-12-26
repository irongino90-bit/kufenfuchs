import subprocess,time
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8776'],cwd='/home/claude/kufenfuchs',stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);pg=b.new_page(viewport={'width':852,'height':393});pg.set_default_timeout(180000)
  pg.on('pageerror',lambda e:print('ERR',str(e)[:400]));pg.on('console',lambda m:print('LOG',m.text[:300]) if m.type=='error' else None)
  pg.goto('http://localhost:8776/kantenfuchs10/');pg.wait_for_function('window.R3&&R3.ok&&R3.skel',timeout=90000,polling=300);time.sleep(2)
  pg.evaluate("()=>{weltStart('ostadt');start(1)}");pg.wait_for_function("S&&S.count<=0&&mode==='play'",polling=100);pg.evaluate("S.t=178.5")
  try:
    pg.wait_for_function("mode==='end'",timeout=60000,polling=200);print('Session-Ende',pg.evaluate("[mode,S.t|0,S.score]"))
  except Exception as e:print('Session endet nicht',pg.evaluate("[mode,S.t]"))
  time.sleep(1);pg.screenshot(path='/tmp/s10_end.png');pg.evaluate("menu()")
  pg.evaluate("()=>{weltStart('laax');start(2)}");pg.wait_for_function("S&&S.count<=0&&mode==='play'",polling=100);pg.evaluate("()=>{OFFEN.setz(0,0-S.x,3470-S.d);S.y=surf(S.x,S.d);OFFEN.lp=[0,3470];OFFEN.ly=undefined;S.v=12}")
  try:
    pg.wait_for_function("mode==='end'",timeout=90000,polling=200);print('Tal erreicht',pg.evaluate("[mode,OFFEN.pd|0,S.t|0]"))
  except Exception as e:print('Tal: kein Ende',pg.evaluate("[mode,OFFEN.pd,S.v2]"))
  b.close()
finally: srv.terminate()

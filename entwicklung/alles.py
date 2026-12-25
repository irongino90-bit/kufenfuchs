import subprocess,time
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8769'],cwd='/home/claude/kufenfuchs',stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);pg=b.new_page(viewport={'width':852,'height':393});pg.set_default_timeout(120000)
  pg.on('pageerror',lambda e:print('ERR',str(e)[:400]));pg.on('console',lambda m:print('LOG',m.text[:200]) if m.type=='error' else None)
  pg.goto('http://localhost:8769/kantenfuchs91/');pg.wait_for_function('window.R3&&R3.ok&&R3.skel',timeout=60000,polling=300);time.sleep(2)
  for i in range(7):
    print(pg.evaluate("[WE,$('weltb').textContent,EVENTS.map(e=>e.name).join(', '),SPOTS.length]"));pg.evaluate("$('weltb').click()");time.sleep(1.2)
  # echter Ablauf mit laufender Schleife, Wakepark
  pg.evaluate("()=>{weltStart('aare');start(1,380)}");time.sleep(12);print(pg.evaluate("[mode,WE,S.d|0,KO.txt]"));pg.screenshot(path='/tmp/a1.png')
  pg.evaluate("()=>{pause()}");pg.evaluate("$('tokarte2').click()");pg.screenshot(path='/tmp/a2.png');pg.evaluate("menu()")
  pg.reload();pg.wait_for_function('window.R3&&R3.ok',timeout=60000,polling=300);print('nach Neuladen',pg.evaluate("WE"));pg.screenshot(path='/tmp/a3.png')
  b.close()
finally: srv.terminate()

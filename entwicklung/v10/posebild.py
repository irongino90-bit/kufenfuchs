import subprocess,time,sys
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8776'],cwd='/home/claude/kufenfuchs',stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);pg=b.new_page(viewport={'width':1500,'height':900})
  pg.on('pageerror',lambda e:print('ERR',str(e)[:400]));pg.on('console',lambda m:print('LOG',m.text[:300]) if m.type=='error' else None)
  if len(sys.argv)>2:pg.add_init_script('window.WINKEL=%s'%sys.argv[2])
  pg.goto('http://localhost:8776/entwicklung/v10/posetest.html');pg.wait_for_function('window.FERTIG',timeout=120000);time.sleep(.5);pg.screenshot(path=sys.argv[1]);b.close()
finally: srv.terminate()

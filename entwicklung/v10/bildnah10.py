import subprocess,time,sys,json
from playwright.sync_api import sync_playwright
w=sys.argv[1];ev=int(sys.argv[2]);plan=json.loads(sys.argv[3]);out=sys.argv[4]  # plan: [[sekunden, tilt, "js"],...] nach jedem Schritt ein Bild
srv=subprocess.Popen(['python3','-m','http.server','8775'],cwd='/home/claude/kufenfuchs',stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);pg=b.new_page(viewport={'width':1400,'height':660});pg.set_default_timeout(180000)
  pg.on('pageerror',lambda e:print('ERR',str(e)[:400]));pg.on('console',lambda m:print('LOG',m.text[:300]) if m.type=='error' else None)
  pg.goto('http://localhost:8775/kantenfuchs10/');pg.wait_for_function('window.R3&&R3.ok&&R3.skel',timeout=90000,polling=300);time.sleep(1)
  pg.evaluate("(a)=>{weltStart(a[0]);start(a[1])}",[w,ev]);pg.wait_for_function("S&&S.count<=0&&mode==='play'",polling=100)
  for i,(sek,tilt,js) in enumerate(plan):
    pg.evaluate("(a)=>{keyTilt=a[0];if(a[1])eval(a[1])}",[tilt,js]);time.sleep(sek);pg.screenshot(path='%s%d.png'%(out,i));print(i,pg.evaluate("[mode,OFFEN.px.toFixed(0),OFFEN.pd.toFixed(0),(OFFEN.th*57.3).toFixed(0),S.v2.toFixed(1),R3.ST(),S.falls]"))
  b.close()
finally: srv.terminate()

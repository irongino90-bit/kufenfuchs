# Prüft «Mein Rider» im Browser. python3 rider10.py <gesicht.json mit L> <netz.json> <foto> <praefix>
import subprocess,time,sys,json,base64
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8795'],cwd='/home/claude/kufenfuchs',stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7)
L=json.load(open(sys.argv[1]))['L'];N=json.load(open(sys.argv[2]));F='data:image/png;base64,'+base64.b64encode(open(sys.argv[3],'rb').read()).decode();o=sys.argv[4]
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);pg=b.new_page(viewport={'width':844,'height':390});pg.set_default_timeout(120000)
  pg.on('pageerror',lambda e:print('ERR',str(e)[:500]));pg.on('console',lambda m:print('LOG',m.text[:300]) if m.type=='error' else None)
  pg.goto('http://localhost:8795/kantenfuchs10/');pg.wait_for_function('window.R3&&R3.ok&&R3.skel',polling=300);time.sleep(1)
  pg.evaluate("document.getElementById('riderb').click()");time.sleep(4);pg.screenshot(path=o+'0.png')
  print(pg.evaluate("""async([L,N,F])=>{RIDER.netz=N;RIDER.fl={detect:()=>({faceLandmarks:[L.map(q=>({x:q[0],y:q[1],z:q[2]}))]})};const i=new Image();i.src=F;await i.decode();const g=await RIDER.aus(i);return[g.haut,g.haar,g.gross,g.dreh,g.p.slice(3,6),localStorage.getItem('kf10_rider').length]}""",[L,N,F]))
  pg.evaluate("document.querySelectorAll('#riderm .reit button')[0].click()");time.sleep(5);pg.screenshot(path=o+'1.png')
  pg.evaluate("document.querySelectorAll('#riderm .reit button')[1].click()");time.sleep(1);pg.evaluate("[...document.querySelectorAll('#riderm .st button')][5].click()");time.sleep(5);pg.screenshot(path=o+'2.png')
  pg.evaluate("document.querySelectorAll('#riderm .reit button')[2].click()");time.sleep(1);pg.evaluate("[...document.querySelectorAll('#riderm .bl button')][3].click()");time.sleep(5);pg.screenshot(path=o+'3.png')
  pg.evaluate("document.querySelector('#riderm .zur').click()");pg.evaluate("weltStart('arena');start(0)");pg.wait_for_function("S&&S.count<=0",polling=100);time.sleep(3);pg.evaluate("S.count=1e9;window.FOTOK={a:1.3,e:.15,r:2.6}");time.sleep(3);pg.screenshot(path=o+'4.png')
  pg.evaluate("window.FOTOK=null;S=null;mode='menu';weltStart('ostadt');start(0)");pg.wait_for_function("S&&S.count<=0",polling=100);time.sleep(3);pg.evaluate("S.count=1e9;window.FOTOK={a:1.3,e:.1,r:2.6}");time.sleep(3);pg.screenshot(path=o+'5.png');b.close()
finally: srv.terminate()

# Natürlicher Stand: je Sport von der Seite und von vorn. python3 stand10.py <ziel.png>
import subprocess,time,sys
from playwright.sync_api import sync_playwright
from PIL import Image
srv=subprocess.Popen(['python3','-m','http.server','8794'],cwd='/home/claude/kufenfuchs',stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7);L=[]
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);pg=b.new_page(viewport={'width':470,'height':330});pg.set_default_timeout(120000);pg.on('pageerror',lambda e:print('ERR',str(e)[:300]))
  pg.goto('http://localhost:8794/kantenfuchs10/');pg.wait_for_function('window.R3&&R3.ok&&R3.skel',polling=300)
  for w in ['oshred','ostadt','osee','osurf1','oinsel']:
   pg.evaluate("(w)=>{window.FOTOK=null;CFG.hand=2;S=null;weltStart(w);start(0)}",w);time.sleep(1);pg.wait_for_function("S&&S.count<=0",polling=100);time.sleep(3)
   for a,e in [(1.5,.12),(2.7,.15),(0,.75)]:
    pg.evaluate("([a,e])=>{window.FOTOK={a:a,e:e,r:3.4}}",[a,e]);time.sleep(1.5);f='/tmp/s/sd%d.png'%len(L);pg.screenshot(path=f);L.append(f)
   print(w,flush=True)
  b.close()
finally: srv.terminate()
im=Image.new('RGB',(1416,332*5))
for i,f in enumerate(L):im.paste(Image.open(f).convert('RGB'),((i%3)*472,(i//3)*332))
im.save(sys.argv[1])

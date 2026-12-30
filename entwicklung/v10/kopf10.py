# Fahrer aus der Nähe: python3 kopf10.py <ziel.png> [kleid] [js]
import subprocess,time,sys
from playwright.sync_api import sync_playwright
from PIL import Image
k=sys.argv[2] if len(sys.argv)>2 else '0';js=sys.argv[3] if len(sys.argv)>3 else ''
srv=subprocess.Popen(['python3','-m','http.server','8794'],cwd='/home/claude/kufenfuchs',stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7);F=[]
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page(viewport={'width':640,'height':640});g.set_default_timeout(120000);g.on('pageerror',lambda e:print('ERR',str(e)[:600]))
  g.goto('http://localhost:8794/kantenfuchs10/');g.wait_for_function('window.R3&&R3.ok&&!!window.riderVorschau',polling=300);g.evaluate(js or '0')
  g.evaluate("(k)=>{const c=document.createElement('canvas');c.style.cssText='position:fixed;inset:0;width:640px;height:640px;z-index:99999;background:#8fa3b8';document.body.appendChild(c);window.VS=riderVorschau(c);VS.kleid=k}",int(k))
  for nah,a in [(1,0),(1,-.75),(1,-1.57),(1,2.6),(0,-.6),(0,2.4)]:
   g.evaluate("([n,a])=>{VS.nah=n;VS.dreh=a}",[nah,a]);time.sleep(5);f='/tmp/s/ko_%d.png'%len(F);g.screenshot(path=f);F.append(f)
  b.close()
finally: srv.terminate()
im=Image.new('RGB',(1920,1280))
for i,f in enumerate(F):im.paste(Image.open(f).convert('RGB'),((i%3)*640,(i//3)*640))
im.save(sys.argv[1])

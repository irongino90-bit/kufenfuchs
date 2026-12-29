# Galerie: jede Welt einmal im Spielbild. python3 galerie10.py <zielordner> [welt ...]
import subprocess,time,sys,os,math
from playwright.sync_api import sync_playwright
from PIL import Image,ImageDraw
out=sys.argv[1];os.makedirs(out,exist_ok=True);nur=sys.argv[2:]
srv=subprocess.Popen(['python3','-m','http.server','8797'],cwd='/home/claude/kufenfuchs',stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7);L=[]
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);pg=b.new_page(viewport={'width':700,'height':330});pg.set_default_timeout(120000);akt=['']
  pg.on('pageerror',lambda e:print('ERR',akt[0],str(e)[:300]))
  pg.goto('http://localhost:8797/kantenfuchs10/');pg.wait_for_function('window.R3&&R3.ok&&R3.skel',polling=300);time.sleep(1)
  W=nur or pg.evaluate("Object.keys(WELTEN)");print(len(W),W)
  for w in W:
   akt[0]=w
   try:
    pg.evaluate("(w)=>{CFG.hand=2;weltStart(w);start(0)}",w);pg.wait_for_function("S&&S.count<=0",polling=100);time.sleep(7);f=f'{out}/{w}.png';pg.screenshot(path=f);L.append((w,f));print(w,pg.evaluate("[WELTEN[WE].name,JSON.stringify(R3.info&&R3.info())]"),flush=True)
   except Exception as e:print('AUS',w,str(e)[:200],flush=True)
  b.close()
finally: srv.terminate()
for k in range(0,len(L),15):
 T=L[k:k+15];im=Image.new('RGB',(3*470,5*222));d=ImageDraw.Draw(im)
 for i,(w,f) in enumerate(T):
  x,y=(i%3)*470,(i//3)*222;im.paste(Image.open(f).convert('RGB').resize((470,222)),(x,y));d.rectangle([x,y+204,x+90,y+222],fill='black');d.text((x+4,y+207),w,fill='white')
 im.save(f'{out}/bogen{k//15}.png')

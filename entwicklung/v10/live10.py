# Bilder waehrend der Fahrt: live.py <praefix> welt [zeit]
import subprocess,time,sys
from playwright.sync_api import sync_playwright
from PIL import Image
pre=sys.argv[1];w=sys.argv[2];z=int(sys.argv[3]) if len(sys.argv)>3 else 0
srv=subprocess.Popen(['python3','-m','http.server','8796'],cwd='/home/claude/kufenfuchs',stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7);F=[]
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page(viewport={'width':620,'height':350});g.set_default_timeout(120000);g.on('pageerror',lambda e:print('ERR',str(e)[:300]))
  g.goto('http://localhost:8796/kantenfuchs10/');g.wait_for_function('window.R3&&R3.ok&&R3.skel',polling=300);time.sleep(1)
  g.evaluate("([w,z])=>{CFG.hand=1;CFG.zeit=z;weltStart(w);start(0);window.TW=0;const h0=handTick;handTick=function(s,dt){R3.ql.lv=0;HAND.w=TW;HAND.deg+=(TW-HAND.deg)*.3;return h0(s,dt)};for(const e of document.querySelectorAll('#handui,#hud'))e.style.opacity=0}",[w,z]);g.wait_for_function("S&&S.count<=0",polling=100)
  for tw,sek in [(0,2),(27,1.0),(27,.5),(-27,1.2),(-27,.5),(0,1)]:
   g.evaluate("(t)=>{TW=t;S.safe=0;if(S.v<13)S.v=14;window.T0=S.t}",tw);g.wait_for_function("(s)=>S.t-T0>s",arg=sek,polling=20);f=f'{pre}{len(F)}.png';g.screenshot(path=f);F.append(f);print(g.evaluate("[S.v2.toFixed(1),(S.df||0).toFixed(2),(S.dw||0).toFixed(0),(S.kl||0).toFixed(2),R3.ql.lv]"))
  b.close()
finally: srv.terminate()
im=Image.new('RGB',(1240,1050));[im.paste(Image.open(f).convert('RGB'),((i%2)*620,(i//2)*350)) for i,f in enumerate(F)];im.save(pre+'blatt.png')

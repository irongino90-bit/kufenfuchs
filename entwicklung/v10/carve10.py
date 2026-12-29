# Nahaufnahmen im Bogen: carve.py <praefix> [welt]
import subprocess,time,sys
from playwright.sync_api import sync_playwright
from PIL import Image
pre=sys.argv[1];w=sys.argv[2] if len(sys.argv)>2 else 'oshred'
srv=subprocess.Popen(['python3','-m','http.server','8798'],cwd='/home/claude/kufenfuchs',stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7);F=[]
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page(viewport={'width':620,'height':420});g.set_default_timeout(120000);g.on('pageerror',lambda e:print('ERR',str(e)[:300]))
  g.goto('http://localhost:8798/kantenfuchs10/');g.wait_for_function('window.R3&&R3.ok&&R3.skel',polling=300);time.sleep(1)
  g.evaluate("(w)=>{CFG.hand=1;weltStart(w);start(0);window.TW=0;const h0=handTick;handTick=function(s,dt){HAND.w=TW;HAND.deg+=(TW-HAND.deg)*.3;return h0(s,dt)}}",w);g.wait_for_function("S&&S.count<=0",polling=100)
  for i,(tw,sek) in enumerate([(0,3),(24,1.3),(-24,1.6)]):
   g.evaluate("(t)=>{TW=t;S.safe=99;window.T0=S.t}",tw);g.wait_for_function("(s)=>S.t-T0>s",arg=sek,polling=30)
   for a,e,r in [(3.6 if tw>=0 else 2.7,.22,4.2)]+([(1.2,.3,4.2)] if tw else []):
    g.evaluate("([a,e,r])=>{mode='pause';S.safe=0;window.FOTOK=null;FOTO.auf();FOTO.a=a;FOTO.e=e;FOTO.r=r}",[a,e,r]);time.sleep(1.6);f=f'{pre}{len(F)}.png';g.screenshot(path=f);F.append(f);print(f,g.evaluate("[S.v2.toFixed(1),(S.edge||0).toFixed(2),mode]"))
    g.evaluate("()=>{FOTO.zu();for(const e of document.querySelectorAll('#pausem'))e.classList.remove('on');mode='play';S.safe=99}")
  b.close()
finally: srv.terminate()
im=Image.new('RGB',(620*3,840));[im.paste(Image.open(f).convert('RGB'),((i%3)*620,(i//3)*420)) for i,f in enumerate(F)];im.save(pre+'blatt.png')

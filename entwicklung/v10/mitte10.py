# Spielbilder mitten in der Strecke: python3 mitte10.py <ziel.png> welt:d[:x] ... (offene Welten: welt:x,d)
import subprocess,time,sys
from playwright.sync_api import sync_playwright
from PIL import Image
srv=subprocess.Popen(['python3','-m','http.server','8796'],cwd='/home/claude/kufenfuchs',stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7);L=[]
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);pg=b.new_page(viewport={'width':700,'height':330});pg.set_default_timeout(120000);akt=['']
  pg.on('pageerror',lambda e:print('ERR',akt[0],str(e)[:300]))
  pg.goto('http://localhost:8796/kantenfuchs10/');pg.wait_for_function('window.R3&&R3.ok&&R3.skel',polling=300);last=''
  for q in sys.argv[2:]:
   w,o=q.split(':',1);akt[0]=q
   if w!=last:pg.evaluate("(w)=>{CFG.hand=2;weltStart(w);start(0);}",w);last=w;time.sleep(1)
   pg.wait_for_function("S&&S.count<=0",polling=100)
   if ',' in o:
    x,d=map(float,o.split(',')[:2]);pg.evaluate("([x,d])=>{const O=OFFEN,s=S,c=Math.cos(O.th),n=Math.sin(O.th);O.setz(0,x-s.x,d-s.d);O.lp=[x,d];s.y=surf(s.x,s.d);s.air=false;s.safe=9;mode='play'}",[x,d])
   else:
    v=[float(a) for a in o.split(':')]+[0];pg.evaluate("([d,x])=>{const s=S;mode='play';s.fall=null;s.grind=null;s.air=false;s.d=d;s.x=x;s.y=surf(x,d);s.safe=9}",v[:2])
   time.sleep(5);f='/tmp/s/mi_%d.png'%len(L);pg.screenshot(path=f);L.append(f);print(q,pg.evaluate("[S.d,S.x,mode,JSON.stringify(R3.info())]"),flush=True)
  b.close()
finally: srv.terminate()
im=Image.new('RGB',(1410,334*((len(L)+1)//2)))
for i,f in enumerate(L):im.paste(Image.open(f).convert('RGB'),((i%2)*705,(i//2)*334))
im.save(sys.argv[1])

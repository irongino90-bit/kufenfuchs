# Bilder der Bewegungen beim Pushen und Gehen: python3 bein10.py <welt> <out> <foot 1|-1> '[["js zum Einstellen", winkel, höhe, abstand],...]'  Die Zeit steht still, S wird direkt gestellt
import subprocess,time,sys,json
from playwright.sync_api import sync_playwright
w,out,fo,plan=sys.argv[1],sys.argv[2],int(sys.argv[3]),json.loads(sys.argv[4])
srv=subprocess.Popen(['python3','-m','http.server','8783'],cwd='/home/claude/kufenfuchs',stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);pg=b.new_page(viewport={'width':360,'height':360});pg.set_default_timeout(180000)
  pg.on('pageerror',lambda e:print('ERR',str(e)[:400]));pg.on('console',lambda m:print('LOG',m.text[:300]) if m.type=='error' else None)
  pg.goto('http://localhost:8783/kantenfuchs10/');pg.wait_for_function('window.R3&&R3.ok&&R3.skel',timeout=90000,polling=300);time.sleep(1)
  pg.evaluate("(a)=>{CFG.foot=a[1];CFG.hand=2;weltStart(a[0]);start(0)}",[w,fo]);pg.wait_for_function("S&&S.count<=0&&mode==='play'",polling=100);time.sleep(1.5)
  for i,(js,a,e,r) in enumerate(plan):
    pg.evaluate("""(o)=>{if(!window.U0){window.U0=upd;upd=function(){}}const s=S;s.be=null;s.zuFuss=0;s.fuss=0;s.puP=undefined;s.puN=0;s.v=s.v2=0;s.gehPh=0;eval(o[0]);window.FOTOK={a:o[1],e:o[2],r:o[3]};document.querySelectorAll('#c,#beinui,#handui,#kbtipp,#pause').forEach(q=>q.style.visibility='hidden')}""",[js,a,e,r]);time.sleep(1.6);pg.screenshot(path='%s%d.png'%(out,i))
  b.close()
finally: srv.terminate()
from PIL import Image
n=len(plan);c=min(6,n);W=Image.new('RGB',(c*300,((n+c-1)//c)*300))
for i in range(n):W.paste(Image.open('%s%d.png'%(out,i)).convert('RGB').resize((300,300)),((i%c)*300,i//c*300))
W.save(out+'alle.png')

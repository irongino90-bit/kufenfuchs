# Tastaturtest im Browser: python3 taste10.py <welt> <ev> '<plan json>' <out>   plan: [[["ArrowUp","KeyA"],sekunden],...]  Tasten werden so lange gehalten
import subprocess,time,sys,json
from playwright.sync_api import sync_playwright
w=sys.argv[1];ev=int(sys.argv[2]);plan=json.loads(sys.argv[3]);out=sys.argv[4]
srv=subprocess.Popen(['python3','-m','http.server','8776'],cwd='/home/claude/kufenfuchs',stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7)
ST="[mode,'an'+KB.an,'x'+(OFFEN.an?OFFEN.px:S.x).toFixed(0),'d'+(OFFEN.an?OFFEN.pd:S.d).toFixed(0),'th'+(OFFEN.th*57.3).toFixed(0),'v'+S.v2.toFixed(1),'t'+S.t.toFixed(1),'luft'+(S.air?1:0),'halt'+(S.halt?1:0),'fuss'+(S.zuFuss?1:0),'zt'+HAND.zt.toFixed(0),'falls'+S.falls,'pt'+S.score]"
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);pg=b.new_page(viewport={'width':900,'height':450});pg.set_default_timeout(180000)
  pg.on('pageerror',lambda e:print('ERR',str(e)[:400]));pg.on('console',lambda m:print('LOG',m.text[:200]) if m.type=='error' else None)
  pg.goto('http://localhost:8776/kantenfuchs10/');pg.wait_for_function('window.R3&&R3.ok&&R3.skel',timeout=90000,polling=300);time.sleep(1)
  pg.evaluate("(a)=>{weltStart(a[0]);start(a[1])}",[w,ev]);pg.wait_for_function("S&&S.count<=0&&mode==='play'",polling=100)
  for i,(t,sek) in enumerate(plan):
    for k in t: pg.keyboard.down(k)
    if sek>0:
      t0=pg.evaluate('S.t');pg.wait_for_function("(z)=>S.t>=z||mode!=='play'",arg=t0+sek,polling=30)
    pg.screenshot(path='%s%d.png'%(out,i));r=pg.evaluate(ST)
    for k in t: pg.keyboard.up(k)
    print(i,'+'.join(t),*r,'| Fokus',pg.evaluate("(document.querySelector('.ov.on')||{}).id+' '+(document.activeElement.id||document.activeElement.tagName)"))
  b.close()
finally: srv.terminate()

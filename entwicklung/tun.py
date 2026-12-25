import subprocess,time
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8768'],cwd='/home/claude/kufenfuchs',stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);pg=b.new_page(viewport={'width':852,'height':393});pg.set_default_timeout(120000)
  pg.on('pageerror',lambda e:print('ERR',str(e)[:400]));pg.on('console',lambda m:print('LOG',m.text[:200]) if m.type=='error' else None)
  pg.add_init_script('window.TEST=1');pg.goto('http://localhost:8768/kantenfuchs91/');pg.wait_for_function('window.R3&&R3.ok&&R3.skel',timeout=60000)
  n=[0]
  def bild(js):
    print(pg.evaluate("(js)=>{const r=(new Function(js))();for(let i=0;i<3;i++)R3.render(S,fox3());g.clearRect(0,0,W,H);hud();return [WE,mode,S.d|0,S.x|0,S.score,S.kr||0,S.toast,KO.txt,r]}",js));pg.screenshot(path='/tmp/q%d.png'%n[0]);n[0]+=1
  run="const F=(n,x,st)=>{for(let i=0;i<n;i++){if(mode==='fall'){fallUpd(1/60);continue}keyTilt=klem((x()-S.x)*.3,-1,1);upd(1/60);kommTick();if(st&&st())break}};"
  for w,i in (('schnee',0),('schnee',2),('stadt',0),('wild',1)):
    pg.evaluate("w=>weltStart(w)",w)
    bild(run+"const o=TUNNEL['%s'][%d];start(1,o.d-60);S.x=o.x;S.y=surf(S.x,S.d);S.count=0;F(400,()=>o.x,()=>S.d>o.d-22)"%(w,i))
  bild(run+"const q=TUNNEL.wild[1];F(200,()=>WE==='grotte'?0:q.x,()=>WE==='grotte'&&S.d>70)")
  bild(run+"F(4000,()=>6*Math.sin(S.d/18),()=>WE!=='grotte')")
  print(pg.evaluate("()=>{menu();return $('unter').textContent+' | '+$('weltb').textContent+' | '+STAND}"));pg.screenshot(path='/tmp/q6.png')
  pg.evaluate("()=>{weltStart('wild');karteAuf('menu')}");pg.screenshot(path='/tmp/q7.png')
  # Welt wechselt im laufenden Betrieb: wie lange dauert der Aufbau?
  print(pg.evaluate("()=>{const t=performance.now();weltSetzen('grotte');start(1,14);const a=performance.now();R3.render(S,fox3());return [Math.round(a-t),Math.round(performance.now()-a)]}"))
  b.close()
finally: srv.terminate()
from PIL import Image
S=Image.new('RGB',(1704,393*4))
for i in range(8):S.paste(Image.open('/tmp/q%d.png'%i).convert('RGB'),((i%2)*852,(i//2)*393))
S.save('/tmp/q.png')

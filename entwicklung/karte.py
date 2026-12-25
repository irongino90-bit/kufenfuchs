import subprocess,time
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8767'],cwd='/home/claude/kufenfuchs',stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);pg=b.new_page(viewport={'width':852,'height':393});pg.set_default_timeout(120000)
  pg.on('pageerror',lambda e:print('ERR',str(e)[:400]))
  pg.add_init_script('window.TEST=1');pg.goto('http://localhost:8767/kantenfuchs91/');pg.wait_for_function('window.R3&&R3.ok&&R3.skel',timeout=60000)
  pg.evaluate("weltStart('schnee')");pg.screenshot(path='/tmp/k0.png')
  print(pg.evaluate("()=>{const t=performance.now();$('tokarte').click();return [Math.round(performance.now()-t)+' ms',KARTEN.baeume.length,OBJ.length]}"));pg.screenshot(path='/tmp/k1.png')
  # Antippen: Mitte der Karte
  pg.mouse.click(426,170);print('Tipp',pg.evaluate("[mode,S.d,S.x]"))
  def fahr(ev,at,n,js):
    r=pg.evaluate("([ev,at,n,js])=>{const f=new Function(js);f();return 0}",[ev,at,n,js]);
  def bild(js,f):
    print(pg.evaluate("(js)=>{const f=new Function(js);f();R3.render(S,fox3());g.clearRect(0,0,W,H);hud();return [mode,S.d|0,S.x|0,JSON.stringify(kompassZiel(S)),S.log.filter(l=>l.from==='pipe').length]}",js));pg.screenshot(path=f)
  run="for(let i=0;i<%d;i++){if(mode==='fall'){fallUpd(1/60);continue}const p=pipeZiel(S.d);keyTilt=klem((p.x-S.x)*.05,-1,1);upd(1/60)}"
  bild("start(1);"+run%1500,'/tmp/k2.png')
  run2="CFG.ziel='pipe';start(%s);S.t=0;for(let i=0;i<%d;i++){if(mode==='fall'){fallUpd(1/60);continue}keyTilt=Math.sin(i/60)*.5;upd(1/60);if(!(i%%8))karteDaten()}"
  bild(run2%('2,2880',420),'/tmp/k3.png')
  print(pg.evaluate("()=>{const t=performance.now();for(let i=0;i<60;i++){g.clearRect(0,0,W,H);hud()}const a=(performance.now()-t)/60;return a.toFixed(2)+' ms je Bild'}"))
  pg.evaluate("()=>{mode='pause';karteAuf('pausem')}");pg.screenshot(path='/tmp/k4.png');pg.evaluate("$('kback').click()")
  bild(run2%('1,4500',300),'/tmp/k5.png');bild(run2%('1,6300',300),'/tmp/k6.png')
  pg.evaluate("()=>{S=null;mode='menu';weltStart('stadt')}")
  bild(run2%('1,1300',300),'/tmp/k7.png')
  b.close()
finally: srv.terminate()
from PIL import Image
S=Image.new('RGB',(1704,393*4))
for i,f in enumerate(['k1','k2','k3','k4','k5','k6','k7']):S.paste(Image.open('/tmp/%s.png'%f).convert('RGB'),((i%2)*852,(i//2)*393))
S.save('/tmp/k.png')

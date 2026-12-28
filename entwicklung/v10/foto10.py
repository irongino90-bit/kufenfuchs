# Prüft Foto-Modus und Tageschallenge im Browser: Knöpfe da, Kamera dreht, Bild wird erzeugt. Aufruf: python3 foto10.py <ausgabe-präfix>
import subprocess,time,sys
from playwright.sync_api import sync_playwright
out=sys.argv[1]
srv=subprocess.Popen(['python3','-m','http.server','8776'],cwd='/home/claude/kufenfuchs',stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);pg=b.new_page(viewport={'width':700,'height':330});pg.set_default_timeout(180000)
  pg.on('pageerror',lambda e:print('ERR',str(e)[:400]))
  pg.goto('http://localhost:8776/kantenfuchs10/');pg.wait_for_function('window.R3&&R3.ok&&R3.skel',timeout=90000,polling=300);time.sleep(1)
  print('Knopf Tageschallenge:',pg.evaluate("(document.getElementById('tagb')||{}).textContent"));print('Knopf Foto:',pg.evaluate("(document.getElementById('fotob')||{}).textContent"))
  pg.evaluate("()=>{weltStart('ostadt');start(0)}");pg.wait_for_function("S&&S.count<=0&&mode==='play'",polling=100);time.sleep(4)
  pg.evaluate("()=>{pause();FOTO.auf()}");time.sleep(1.5);pg.screenshot(path=out+'0.png')
  pg.evaluate("()=>{FOTO.a=2.4;FOTO.e=.5;FOTO.r=9}");time.sleep(1.5);pg.screenshot(path=out+'1.png')
  pg.evaluate("()=>{navigator.canShare=null;FOTO.speicher()}");time.sleep(2);print('Bild erzeugt:',pg.evaluate('FOTO.letzt'),'Bytes')
  pg.evaluate("()=>FOTO.zu()");time.sleep(.5);print('zurück in der Pause:',pg.evaluate("document.getElementById('pausem').classList.contains('on')&&mode"))
  pg.evaluate("()=>{mode='menu';TAG.los()}");pg.wait_for_function("S&&S.count<=0&&mode==='play'",polling=100);pg.evaluate("()=>{S.score=99999}");time.sleep(1);print('Tageschallenge danach:',pg.evaluate("TAG.text()"))
  b.close()
finally: srv.terminate()

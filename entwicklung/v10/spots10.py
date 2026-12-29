# Spot-Karte: Fehler, Welten vollständig, Start aus der Karte, Bilder. python3 spots10.py <praefix>
import subprocess,time,sys
from playwright.sync_api import sync_playwright
pre=sys.argv[1];srv=subprocess.Popen(['python3','-m','http.server','8787'],cwd='/home/claude/kufenfuchs',stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page(viewport={'width':844,'height':390},has_touch=True);g.set_default_timeout(60000);g.on('pageerror',lambda e:print('ERR',str(e)[:300]))
  g.goto('http://localhost:8787/kantenfuchs10/');g.wait_for_function('window.SPOTS10&&window.R3&&R3.ok',polling=300);time.sleep(1);g.screenshot(path=pre+'0.png')
  print(g.evaluate("[Object.values(SPORTW).flat().length,SPOTS10.echt.size+SPOTS10.FAN.length,Object.values(SPORTW).flat().filter(w=>!WELTEN[w])]"))
  g.click('#spotb');time.sleep(.4);g.screenshot(path=pre+'1.png');[(g.click('.pin[data-id=%s]'%q),print(q,g.evaluate("document.querySelector('#spotm h3').textContent"))) for q in ('laax','brem','zh','ebi','muc','aarau')];time.sleep(.3);g.screenshot(path=pre+'2.png')
  g.click('#spotm .auf');g.click('#spotm .reit button:has-text("Flusssurfen")');time.sleep(.3);g.screenshot(path=pre+'3.png');g.click('#spotm .reit button:has-text("Alle")');g.click('.pin[data-id=laax]')
  print(g.evaluate("[...document.querySelectorAll('#spotm .liste *,#spotm .reit *')].filter(e=>e.scrollWidth>e.clientWidth+2&&e.clientWidth>0).map(e=>e.className+':'+e.textContent.slice(0,40))"))
  g.click('.pin[data-id=aarau]');g.click('#spotm .lv button:has-text("Miniramp")');g.wait_for_function("mode==='play'",polling=100);print('Start aus der Karte:',g.evaluate("[WELT,S.E.id,mode,document.querySelector('#spotm').classList.contains('on')]"))
  g.evaluate("()=>{pause();menu()}");g.set_viewport_size({'width':390,'height':844});time.sleep(.6);g.evaluate("document.getElementById('spotb').click()");time.sleep(.4);g.screenshot(path=pre+'4.png');b.close()
finally: srv.terminate()

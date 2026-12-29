# Menü im Browser prüfen und fotografieren: menu10.py <ordner> <bildordner>
import subprocess,time,sys
from playwright.sync_api import sync_playwright
O=sys.argv[2];srv=subprocess.Popen(['python3','-m','http.server','8832'],cwd=sys.argv[1],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7)
WI="""(a)=>{const el=document.elementFromPoint(a[0],a[1]),T=(x,y)=>new Touch({identifier:1,target:el,clientX:x,clientY:y});el.dispatchEvent(new TouchEvent('touchstart',{bubbles:true,touches:[T(a[0],a[1])],changedTouches:[T(a[0],a[1])]}));el.dispatchEvent(new TouchEvent('touchend',{bubbles:true,touches:[],changedTouches:[T(a[2],a[1])]}))}"""
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);c=b.new_context(viewport={'width':844,'height':390},has_touch=True,is_mobile=True);pg=c.new_page();pg.set_default_timeout(90000);pg.on('pageerror',lambda e:print('FEHLER',str(e)[:400]))
  pg.goto('http://localhost:8832/kantenfuchs10/');pg.wait_for_function('window.R3&&R3.ok&&R3.skel',polling=300);time.sleep(.5)
  w=lambda:pg.evaluate("[document.getElementById('sportb').textContent,document.getElementById('weltb').textContent].join(' | ')")
  bild=lambda n:(time.sleep(.4),pg.screenshot(path=f'{O}/n{n}.png'))
  a=w();pg.click('button[aria-label="Welt weiter"]');time.sleep(.6);x=w();pg.click('button[aria-label="Welt zurück"]');time.sleep(.6);y=w();pg.click('button[aria-label="Welt zurück"]');time.sleep(.6);print('Welt:',a,'→',x,'→',y,'→',w());pg.click('button[aria-label="Sport weiter"]');time.sleep(.6);print('Sport weiter:',w());pg.click('button[aria-label="Sport zurück"]');time.sleep(.6);a=w();pg.evaluate(WI,[500,45,300]);time.sleep(.6);print('gewischt:',a,'→',w());bild(1)
  pg.evaluate("document.getElementById('toset1').click()");bild(2)
  r=lambda:pg.evaluate("document.querySelector('#setm [aria-selected=true]').textContent")
  pg.evaluate("()=>{const r=document.getElementById('reg_blim');r.value=900;r.dispatchEvent(new Event('input'))}");print('Regler Butter:',pg.evaluate("[CFG.blim,localStorage.getItem('kf10_r_blim')]"));pg.evaluate("document.getElementById('setm').scrollTop=250");bild(3)
  z=[r()]
  for i in range(8):pg.evaluate(WI,[600,200,300]);time.sleep(.25);z.append(r());i in(0,2,3) and bild(4+i)
  print('Reiter durch Wischen:',' > '.join(z));print('leere Seiten:',pg.evaluate("[...document.querySelectorAll('#setm .reit button')].filter(b=>{b.click();return !document.querySelector('#setm .zeile')}).map(b=>b.textContent)"))
  pg.evaluate("document.querySelector('#setm .reit button').click()");pg.click('#setm .rst');print('auf normal:',pg.evaluate("[CFG.blim,localStorage.getItem('kf10_r_blim'),CFG.fine]"));pg.evaluate(WI,[300,200,600]);time.sleep(.3);print('nach rechts gewischt auf erster Seite, offen:',pg.evaluate("document.querySelector('.ov.on').id"))
  pg.evaluate("document.getElementById('tohelp').click()");bild(8);pg.click('#help .zur');print('Zurück aus Anleitung:',pg.evaluate("document.querySelector('.ov.on').id"))
  pg.evaluate("()=>{weltStart('oshred');start(0)}");time.sleep(1);pg.evaluate("pause()");bild(9);pg.evaluate("document.getElementById('toset2').click()");pg.click('#setm .zur');print('Zurück aus Einstellungen in der Pause:',pg.evaluate("document.querySelector('.ov.on').id"))
  pg.evaluate("()=>{const r=document.createElement('b')}");b.close()
finally: srv.terminate()

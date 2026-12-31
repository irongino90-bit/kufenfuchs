# Test Runde 57: Was ist neu, Hinweis auf eine neuere Fassung, mit Service Worker. Aufruf: python3 neu_t.py <Ordner des Repos>
import subprocess,time,sys,shutil,tempfile,json,re
from playwright.sync_api import sync_playwright
T=tempfile.mkdtemp();shutil.copytree(sys.argv[1]+'/kantenfuchs11',T+'/kantenfuchs11');Z=T+'/kantenfuchs11/';STAND=json.load(open(Z+'fassung.json'))['s']
srv=subprocess.Popen(['python3','-m','http.server','8878'],cwd=T,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7);f=0
def ok(b,*t):
    global f
    print('ok ' if b else 'FEHLER',*t);f+=not b
def fassung(neu):# neue Fassung auf den Server legen, wie nach einem Push
    global STAND
    for n in('index.html','sw.js','fassung.json'):
        t=open(Z+n).read();open(Z+n,'w').write(t.replace(json.dumps(STAND,ensure_ascii=False)[1:-1],neu))
    STAND=neu
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);x=b.new_context(viewport={'width':844,'height':390});g=x.new_page();g.set_default_timeout(150000);F=[];g.on('pageerror',lambda m:F.append(str(m)[:300]))
  da=lambda:g.wait_for_function('window.R3&&R3.ok&&window.NEU&&document.getElementById("neub")',polling=300)
  g.goto('http://localhost:8878/kantenfuchs11/');da();J=g.evaluate
  sicht=lambda:J("()=>getComputedStyle(document.getElementById('neub')).display!=='none'")
  J("()=>NEU.frag()");ok(not sicht(),'gleiche Fassung, kein Hinweis')
  ok(J("()=>!!document.querySelector('#wneu i')"),'Punkt bei Was ist neu');J("()=>document.getElementById('wneu').click()");n=J("()=>document.querySelectorAll('#neum .ne').length");ok(n>9 and J("()=>document.getElementById('neum').classList.contains('on')&&!document.querySelector('#wneu i')"),'Liste offen',n);g.screenshot(path='/tmp/s/neu0.png')
  L=J("()=>NEU.L.filter(q=>q[3]&&q[3]!=='rider'&&q[3]!=='modus'&&q[3]!=='karte').map(q=>[q[1],q[3],q[4]])")
  for t,w,e in L:
    J("t=>{menu();document.getElementById('wneu').click();[...document.querySelectorAll('#neum .ne')].find(q=>q.textContent.includes(t)).querySelector('button').click()}",t);time.sleep(1.2)
    r=J("()=>[WE,mode,S&&S.E&&S.E.id,[...document.querySelectorAll('.ov.on')].map(q=>q.id).join()]");ok(r[0]==w and (r[1]=='play' or r[2]=='bzusch'),t,r);time.sleep(1.5 if w=='aare' else 0);J("()=>{const f=document.getElementById('fotom'),b=f&&[...f.querySelectorAll('button')].find(b=>/Zurück/.test(b.textContent)&&b.offsetParent);if(b)b.click()}")
  J("()=>{menu();document.getElementById('wneu').click();[...document.querySelectorAll('#neum .ne')].find(q=>q.textContent.includes('Pullis')).querySelector('button').click()}");ok(J("()=>document.getElementById('riderm').classList.contains('on')&&!!document.querySelector('#riderm .eigz')"),'Pullis öffnen Mein Rider, Kleider')
  J("()=>menu()");g.wait_for_function("navigator.serviceWorker.controller||navigator.serviceWorker.ready.then(()=>true)",polling=500);time.sleep(2)
  fassung('V11 Probe 2');J("()=>{weltStart('oerli');start(0);S.count=0;mode='play';show('')}");J("()=>NEU.frag()");time.sleep(.3);ok(J("()=>!!NEU.neu") and not sicht(),'neue Fassung erkannt, während der Fahrt kein Knopf')
  J("()=>pause()");time.sleep(1.7);ok(sicht(),'in der Pause steht der Knopf',J("()=>document.getElementById('neub').textContent"));g.screenshot(path='/tmp/s/neu1.png')
  g.click('#neub');g.wait_for_function("window.STAND==='V11 Probe 2'",polling=300);da();J("()=>NEU.frag()");ok(not sicht(),'nach dem Laden die neue Fassung, Hinweis weg')
  time.sleep(8);fassung('V11 Probe 3');J("()=>{menu();const n=Date.now,d=document;Object.defineProperty(d,'hidden',{configurable:true,get:()=>window.HI});window.HI=true;d.dispatchEvent(new Event('visibilitychange'));let o=0;Date.now=()=>n()+o;o=7e5;window.HI=false;d.dispatchEvent(new Event('visibilitychange'))}")
  g.wait_for_function("window.STAND==='V11 Probe 3'",polling=300);ok(True,'nach langer Pause im Startmenü lädt es selber');da()
  ok(not F,'keine Fehler',F);print(f'{f} Fehler' if f else 'alles gut');b.close()
finally:srv.terminate();shutil.rmtree(T,ignore_errors=True)

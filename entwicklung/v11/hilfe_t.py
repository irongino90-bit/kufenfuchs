# Variante 11, Runde 93: Hilfe. Aufruf: python3 hilfe_t.py <Ordner des Repos>
import subprocess,time,sys
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8878'],cwd=sys.argv[1],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7);F=[];E=[]
def ok(b,*t):
 print('ok ' if b else 'FEHLER',*t);b or F.append(1)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
  g=b.new_page(viewport={'width':844,'height':390});g.set_default_timeout(150000);g.on('pageerror',lambda m:E.append(str(m)[:300]))
  g.goto('http://localhost:8878/kantenfuchs11/');g.wait_for_function('window.R3&&R3.ok&&window.HILF&&HILF.B',polling=300);g.wait_for_timeout(500)
  bild=lambda n:(g.wait_for_timeout(350),g.screenshot(path='/tmp/s/hi%s.png'%n))
  ok(g.inner_text('#tohelp')=='Hilfe','Knopf heisst Hilfe');g.evaluate("document.getElementById('tohelp').click()");ok(g.evaluate("HILF.ov.classList.contains('on')&&!document.getElementById('help').classList.contains('on')"),'Hilfe geht auf')
  # jede Sportart mit jeder Spielart: Text und Bild da
  r=g.evaluate("""()=>{const A=[],M=[{a:'roll',tv:0},{a:'roll',tv:1},{a:'nix',tv:1},{a:'hand',kipp:0},{a:'hand',kipp:1},{a:'pc'}];for(const m of M)for(const w of [0,1]){MODUS.d=m;CFG.hand=m.a==='hand'?(m.kipp?1:2):0;CFG.wisch=w;for(const sp of Object.keys(HILF.TUN)){const L=HILF.karten(sp);if(L.length<3||L.some(q=>!q[1]||!q[3]||/undefined|NaN/.test(HILF.bild(q[3])+q[1]+q[2])))A.push([m.a,w,sp])}}CFG.wisch=0;return[A,Object.keys(SPORTW).filter(s=>!HILF.TUN[s])]}""");ok(r==[[],[]],'alle Sportarten und Spielarten vollständig',r)
  for i,(m,sp) in enumerate([("{a:'roll',tv:0}",'Snowboard'),("{a:'hand',kipp:0}",'Skateboard'),("{a:'roll',tv:1}",'Skateboard'),("{a:'pc'}",'Gleitschirm')]):
   g.evaluate("()=>{MODUS.nimm("+m+");HILF.auf('menu');HILF.sp='"+sp+"';HILF.mal()}");bild(i)
  t=g.inner_text('#hilfm');ok('Computer' in t,'zeigt die Spielart')
  # Etwas klemmt
  g.evaluate("MODUS.nimm({a:'roll',tv:0});HILF.auf('menu',1)");t=g.inner_text('#hilfm .hp');ok('kommt nicht an' in t and 'Mikrofon' in t,'ohne Sensor steht es da',t.replace('\n',' ')[:120])
  bild(4);g.evaluate("onOri({beta:12,gamma:3,alpha:0})");g.wait_for_timeout(600);g.evaluate("onOri({beta:12,gamma:3,alpha:0})");g.wait_for_timeout(450);ok('kommt an' in g.inner_text('#hilfm .hp'),'mit Sensor wird es grün')
  q=g.evaluate("""()=>{const L=[];for(const b of document.querySelectorAll('#hilfm .ha>button')){b.click();const d=b.nextSibling;L.push([b.textContent,d.querySelectorAll('.zeile').length,d.textContent.length])}return L}""");ok(len(q)>=9 and all(x[2]>30 for x in q),'Antworten klappen auf',len(q));ok(sum(x[1] for x in q)>=9,'Regler stehen in der Antwort',sum(x[1] for x in q))
  ok(g.evaluate("(()=>{const r=document.querySelector('#hilfm #reg_fine');r.value=900;r.oninput();const v=CFG.fine;r.value=1000*0;return v})()")<9,'Regler wirkt');g.evaluate("CFG.fine=14;localStorage.removeItem('kf10_r_fine')")
  g.evaluate("HILF.mal();[...document.querySelectorAll('#hilfm .ha>button')].find(b=>/vertauscht/.test(b.textContent)).click()");g.evaluate("HILF.ov.scrollTop=250");bild(5)
  for m in ("{a:'hand',kipp:0}","{a:'pc'}"):
   g.evaluate("()=>{MODUS.nimm("+m+");HILF.auf('menu',1)}");t=g.inner_text('#hilfm');ok('Kamera' not in t and 'Mikrofon ' not in t and 'kommt nicht an' not in t,'ohne Sensoren keine falsche Warnung',m)
  # Nachschlagen
  g.evaluate("HILF.auf('menu',2)");n=g.evaluate("document.querySelectorAll('#hilfm .ha').length");alt=g.evaluate("document.querySelectorAll('#help .grp').length");ok(alt>10 and n==alt+g.evaluate("HILF.MEHR.length"),'alte Anleitung vollständig drin',alt,n);bild(6)
  g.fill('#hilfm .hi','thermik');m=g.evaluate("document.querySelectorAll('#hilfm .ha').length");g.fill('#hilfm .hi','halfpipe');h=g.evaluate("document.querySelectorAll('#hilfm .ha').length");ok(0<h<6,'Suche findet',h);bild(7);g.fill('#hilfm .hi','xyzq');ok('anderes Wort' in g.inner_text('#hilfm'),'nichts gefunden steht da')
  # aus der Pause und zurück
  g.evaluate("window.TEST=1;MODUS.nimm({a:'hand',kipp:0});weltStart('ostadt');start(0);S.count=0;for(let i=0;i<30;i++)upd(1/60);pause();document.getElementById('tohilf2').click()");ok(g.evaluate("HILF.sp")=='Skateboard' and g.evaluate("HILF.von")=='pausem','aus der Pause: gleich die Sportart');g.evaluate("document.querySelector('#hilfm .zur').click()");ok(g.evaluate("document.getElementById('pausem').classList.contains('on')&&mode==='pause'"),'Zurück geht in die Pause');g.evaluate("show('help')");ok(g.evaluate("HILF.ov.classList.contains('on')"),'alte Wege führen zur neuen Hilfe')
  # Hochformat: nichts läuft seitlich hinaus
  g.set_viewport_size({'width':390,'height':844});g.evaluate("rs();HILF.auf('pausem')");ok(g.evaluate("HILF.ov.scrollWidth<=HILF.ov.clientWidth+1"),'Hochformat passt');bild(8);g.set_viewport_size({'width':844,'height':780});g.evaluate("rs();MODUS.nimm({a:'roll',tv:0});HILF.auf('menu');HILF.sp='Skateboard';HILF.mal()");bild(9)
  ok(not E,'keine Fehler',E[:3]);b.close()
finally:srv.terminate()
print('alles gut' if not F else 'FEHLER: %d'%len(F))

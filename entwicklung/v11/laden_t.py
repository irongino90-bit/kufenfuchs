# Variante 11, Runde 59: Auto selber beladen. Aufruf: python3 laden_t.py <Ordner des Repos>
import subprocess,time,sys
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8875'],cwd=sys.argv[1],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7);F=[];E=[]
def ok(b,*t):
 print('ok ' if b else 'FEHLER',*t);b or F.append(1)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page(viewport={'width':844,'height':390});g.set_default_timeout(120000);g.on('pageerror',lambda m:E.append(str(m)[:300]))
  g.goto('http://localhost:8875/kantenfuchs11/');g.wait_for_function('window.R3&&R3.ok&&window.REISE&&window.PACK',polling=300)
  oben="document.querySelector('.pin[data-id=%s]').dispatchEvent(new KeyboardEvent('keydown',{key:'Enter'}))"
  def karte(o):g.evaluate("menu()");g.wait_for_timeout(200);g.click('#spotb');g.evaluate(oben%o);g.wait_for_timeout(200)
  sk='#spotm .lv button >> nth=%d'
  ok(g.evaluate("PACK.an===0"),'Grundwert von selbst')
  g.evaluate("REISE.art=0;REISE.hier='erli'");karte('zh');ok(g.locator('#packb').count()==0,'direkt: kein Beladen')
  g.click('#reiseb');ok('von selbst' in g.inner_text('#packb'),'mit Bus: Knopf da');g.click(sk%0);g.wait_for_timeout(300);ok(g.evaluate("REISE.an&&!PACK.auf&&!PACK.fr"),'von selbst: Fahrt wie bisher');g.evaluate("REISE.ende()");g.wait_for_timeout(200)
  karte('aarau');g.click('#packb');g.click(sk%0);g.wait_for_timeout(500);ok(g.evaluate("PACK.auf&&!REISE.an&&WE==='osurf3'"),'Beladen offen, noch keine Fahrt',g.evaluate("PACK.D.map(d=>d.id+d.w.length).join()"))
  ok(g.evaluate("(()=>{const r=[...document.querySelectorAll('#packm button')].map(b=>b.getBoundingClientRect());return r.every(q=>q.height>=43.5&&q.width>=43.5)})()"),'Knöpfe gross genug')
  ok(g.evaluate("(()=>{const r=document.querySelector('#packm .kn').getBoundingClientRect();return r.bottom<=391&&r.right<=845})()"),'Losfahren im Bild')
  g.keyboard.press('Escape');g.wait_for_timeout(200);ok(g.evaluate("!PACK.auf&&!REISE.an&&REISE.art===1&&REISE.hier==='zh'"),'Zurück: nichts passiert');g.click(sk%0);g.wait_for_timeout(300)
  vor=g.evaluate("JSON.stringify(SETS.d.o)");g.click('#packm .st[data-d=strasse] .m');g.wait_for_timeout(500);g.screenshot(path='/tmp/s/pa0.png');ok(g.evaluate("PACK.D.filter(d=>d.da).length")==1,'Skateboard eingepackt')
  g.click('#packm .al');g.wait_for_timeout(1300);g.screenshot(path='/tmp/s/pa1.png');ok(g.evaluate("PACK.D.every(d=>d.da)"),'alles eingepackt')
  g.click('#packm .los');g.wait_for_timeout(600);ok(g.evaluate("REISE.an&&!PACK.auf&&PACK.fr.length>3"),'Fahrt mit Ladung');ok(g.evaluate("JSON.stringify(SETS.d.o)")==vor,'nichts geändert: kein Set')
  g.evaluate("REISE.bild=()=>{};REISE.u=.5;REISE.mal(2)");g.screenshot(path='/tmp/s/pa2.png');g.evaluate("REISE.ende()");g.wait_for_timeout(500);ok(g.evaluate("PACK.fr===null&&REISE.hier==='aarau'&&WE==='obeton'"),'angekommen',g.evaluate("WE"))
  g.reload();g.wait_for_function('window.PACK&&window.R3&&R3.ok',polling=300);ok(g.evaluate("PACK.an===1&&REISE.art===1"),'Wahl gespeichert')
  g.evaluate("REISE.hier='laax'");g.evaluate("RIDER.d.s='Original';RIDER.d.bmx=0;RIDER.d.bs=0;CFG.wart=0;RIDER.merk()");karte('aarau');g.click(sk%0);g.wait_for_timeout(300)
  for _ in range(5):g.click('#packm .st[data-d=strasse] .w >> nth=1')
  g.click('#packm .st[data-d=kleid] .w >> nth=1');g.click('#packm .st[data-d=winde] .w >> nth=1');ok(g.evaluate("RIDER.d.bmx||0")==0 and g.evaluate("RIDER.d.s")=='Original','bis zum Losfahren bleibt er, wie er ist',g.inner_text('#packm .st[data-d=strasse] .m b'))
  g.click('#packm .los');g.wait_for_timeout(300);ok(g.evaluate("PACK.fr.some(d=>d.id==='strasse')"),'Vergessenes liegt dabei');g.evaluate("REISE.ende()");g.wait_for_timeout(500)
  ok(g.evaluate("SETS.d.an==='aarau'&&RIDER.d.bmx===1&&RIDER.d.s==='Nacht'&&CFG.wart===1&&SETS.d.u.s==='Original'&&SETS.d.o.aarau.wart===undefined"),'Set angezogen, Winde Elektro, Übliches bleibt',g.evaluate("JSON.stringify([SETS.d.an,RIDER.d.bmx,RIDER.d.s,CFG.wart])"))
  karte('laax');g.click(sk%0);g.wait_for_timeout(300);ok(g.evaluate("PACK.q.s==='Original'&&PACK.D.map(d=>d.id).join().includes('mtb')"),'Laax geht vom Üblichen aus',g.evaluate("PACK.D.map(d=>d.id).join()"));g.click('#packm .al');g.wait_for_timeout(1300);g.screenshot(path='/tmp/s/pa3.png')
  g.set_viewport_size({'width':390,'height':844});g.wait_for_timeout(500);g.evaluate("REISE.art=2");g.wait_for_timeout(300);g.screenshot(path='/tmp/s/pa4.png');ok(g.evaluate("document.querySelector('#packm .kn').getBoundingClientRect().bottom<=845"),'Hochformat passt');g.set_viewport_size({'width':844,'height':390});g.evaluate("PACK.zurueck()")
  ok(g.evaluate("(()=>{REISE.art=0;REISE.hier='aarau';FAHR.fern=1;REISE.vor('laax',()=>{});const a=PACK.auf&&REISE.art>0;PACK.zurueck();const b=REISE.art===0&&FAHR.fern===1&&!PACK.auf;let n=0;REISE.vor('laax',()=>n++);PACK.los();const c=REISE.an;REISE.ende();FAHR.fern=0;return a&&b&&c&&n===1&&REISE.art===0})()"),'mit dem eigenen Auto von der Autobahn')
  ok(not E,'keine Fehler',E[:2]);b.close()
finally:srv.terminate()
print('alles gut' if not F else str(len(F))+' Fehler')

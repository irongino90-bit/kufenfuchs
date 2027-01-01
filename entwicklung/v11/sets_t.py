# Variante 11, Runde 48: Sets je Spot. Aufruf: python3 sets_t.py <Ordner des Repos>
import subprocess,time,sys
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8876'],cwd=sys.argv[1],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7);F=[];E=[]
def ok(b,*t):
 print('ok ' if b else 'FEHLER',*t);b or F.append(1)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page(viewport={'width':844,'height':390});g.set_default_timeout(120000);g.on('pageerror',lambda m:E.append(str(m)[:300]))
  da=lambda:g.wait_for_function('window.R3&&R3.ok&&window.SETS&&window.TIT',polling=300)
  g.goto('http://localhost:8876/kantenfuchs11/');da()
  oben="document.querySelector('.pin[data-id=%s]').dispatchEvent(new KeyboardEvent('keydown',{key:'Enter'}))"
  def karte(o):g.evaluate("menu()");g.wait_for_timeout(200);g.click('#spotb');g.evaluate(oben%o);g.wait_for_timeout(200)
  D=lambda:g.evaluate("[RIDER.d.s,RIDER.d.b,RIDER.d.bs,RIDER.d.ski||0,SETS.d.an||'-'].join()")
  los=lambda w,i=0:g.evaluate("([w,i])=>{weltStart(w);start(i);S.count=0;for(let k=0;k<20;k++)upd(1/60)}",[w,i])
  v=g.evaluate("JSON.stringify(RIDER.d)");los('laax');los('obeton');los('schnee');ok(g.evaluate("JSON.stringify(RIDER.d)")==v and not g.evaluate("localStorage.getItem('kf11_sets')"),'ohne Set ändert sich nichts')
  karte('laax');ok(g.locator('#spotm .setz').count()==0 and 'Laax' in g.inner_text('.setn'),'Karte: noch keins',g.inner_text('.setn'))
  g.evaluate("RIDER.d.s='Mint';RIDER.d.b=2;RIDER.d.ski=1;RIDER.merk()");g.click('.setn');t=g.inner_text('.setz p');ok('Mint' in t and 'Ski' in t,'gespeichert',t);g.screenshot(path='/tmp/s/st0.png')
  g.evaluate("RIDER.d.s='Lava';RIDER.d.b=0;RIDER.d.bs=3;RIDER.d.ski=0;RIDER.merk()")
  los('obeton');ok(D()=='Lava,0,3,0,-','Aarau ohne Set: das Übliche',D())
  los('laax');ok(D()=='Mint,2,0,1,laax' and 'Laax' in g.evaluate("S.toast||''"),'Laax: Set angezogen',D(),g.evaluate("S.toast"))
  los('laax',1);ok(D()=='Mint,2,0,1,laax','zweiter Start bleibt')
  g.evaluate("RIDER.d.s='Senf';RIDER.merk()");los('obeton');ok(D()=='Lava,0,3,0,-','zurück im Üblichen',D());los('oacad');ok(D()=='Senf,2,0,1,laax','Änderung gehört zum Set, gilt am ganzen Ort',D())
  los('schnee');ok(D()=='Lava,0,3,0,-','Fantasiewelt: das Übliche',D())
  los('oerli');g.evaluate("SETS.speichern('erli')");los('obeton');g.evaluate("RIDER.d.bs=1;RIDER.merk();SETS.speichern('aarau')");los('oerli');ok(D()=='Lava,0,3,0,erli','Erlinsbach eigenes Set',D());los('oaarau');ok(D()=='Lava,0,1,0,aarau','von Set zu Set',D())
  g.reload();da();ok(D()=='Lava,0,1,0,aarau','nach dem Neuladen',D());los('schnee');ok(D().endswith('-'),'danach das Übliche',D())
  g.evaluate("menu()");g.click('#riderb');g.wait_for_timeout(500);g.click('#riderm .reit button:has-text("Sets")');g.wait_for_timeout(400);ok(g.locator('#riderm .setz').count()==10,'Reiter Sets mit zehn Orten',g.locator('#riderm .setz').count());g.wait_for_timeout(1500);g.screenshot(path='/tmp/s/st1.png')
  g.click('#riderm .setz[data-ort=laax] button.l');ok(g.evaluate("!SETS.d.o.laax"),'entfernt');los('laax');ok(D().endswith('-'),'Laax wieder ohne Set',D())
  los('oaarau');g.evaluate("SETS.weg('aarau')");ok(D().endswith('-'),'Entfernen am Ort zieht das Übliche an',D())
  g.evaluate("localStorage.setItem('kf11_sets','{\"o\":{\"laax\":5,\"xx\":{}},\"an\":\"laax\",\"u\":3}');SETS.lade()");ok(g.evaluate("Object.keys(SETS.d.o).length===0&&SETS.d.an===null"),'kaputter Eintrag schadet nicht')
  # Tasche auf dem Auto
  g.evaluate("SETS.d.o.laax=SETS.jetzt();SETS.d.o.laax.s='Mint'");g.evaluate("REISE.bild=()=>{};REISE.art=2;REISE.start('erli','laax',REISE.weg('erli','laax'),'Snowboard',()=>{});REISE.u=.7;REISE.mal(2)");g.screenshot(path='/tmp/s/st2.png');g.evaluate("REISE.ende()")
  g.set_viewport_size({'width':390,'height':844});karte('aarau');g.screenshot(path='/tmp/s/st3.png');ok(g.locator('#spotm .setn').count()==2,'Aarau und Erlinsbach je ein Set')
  ok(not E,'keine Fehler',E[:2]);b.close()
finally:srv.terminate()
print('alles gut' if not F else str(len(F))+' Fehler')

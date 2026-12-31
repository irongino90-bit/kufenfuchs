# Variante 11, Runde 45: Kleider nach Sport und Jahreszeit. Aufruf: python3 kleid_t.py <Ordner des Repos>
import subprocess,time,sys
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8876'],cwd=sys.argv[1],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7);F=[];E=[]
def ok(b,*t):
 print('ok ' if b else 'FEHLER',*t);b or F.append(1)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page(viewport={'width':844,'height':390});g.set_default_timeout(120000);g.on('pageerror',lambda m:E.append(str(m)[:300]));g.on('console',lambda m:m.type=='error' and E.append(m.text[:300]))
  g.goto('http://localhost:8876/kantenfuchs11/');g.wait_for_function('window.R3&&R3.ok&&R3.skel&&window.KLEID&&window.TIT',polling=300);g.evaluate("window.TEST=1")
  ok(g.evaluate("!RIDER.d.an&&[0,1,2].every(k=>KLEID.spiel(k)===0&&KLEID.vor(k)===0)"),'Grundwert aus: immer wie bisher')
  r=g.evaluate("[KLEID.art(0,0,3),KLEID.art(1,0,0),KLEID.art(1,0,0,1),KLEID.art(1,0,2),KLEID.art(1,0,3),KLEID.art(2,0,0),KLEID.art(2,1,0),KLEID.art(2,0,2),KLEID.art(2,0,3)]");ok(r==[0,3,0,0,4,0,1,1,2],'Regeln',r)
  g.click('#riderb');g.wait_for_timeout(700);g.click('#riderm [role=tab] >> text=Kleider');g.wait_for_timeout(900);T=[]
  def knopf():return g.locator('#riderm button',has_text='an').first
  def shot(n):g.wait_for_timeout(900);g.locator('#riderm .bue').screenshot(path=f'/tmp/s/kv{n}.png')
  un=g.locator('#riderm .bue .un button');ok(un.count()==3,'drei Ansichten',un.all_inner_texts())
  un.nth(1).click();shot(0);un.nth(2).click();shot(1)
  g.locator('#riderm .wahlr[aria-label="Kleider passen sich an"] button').nth(1).click();ok(g.evaluate("RIDER.d.an===1&&JSON.parse(localStorage.getItem('kf10_rider')).an===1"),'eingeschaltet und gespeichert')
  un.nth(1).click();shot(2);g.evaluate("CFG.jahr=3");shot(3);un.nth(2).click();shot(4);g.evaluate("CFG.jahr=2");shot(5);un.nth(0).click();shot(6);g.evaluate("CFG.jahr=0")
  ok(g.evaluate("RIDER.farben()===null||!!RIDER.farben()") and g.evaluate("RIDER.d.s")=='Original','eigene Auswahl unverändert')
  g.locator('#riderm .wahlr[aria-label="Kleider passen sich an"] button').nth(0).click();un.nth(1).click();shot(7)
  from PIL import Image,ImageChops
  a=Image.open('/tmp/s/kv0.png').convert('RGB');z=Image.open('/tmp/s/kv2.png').convert('RGB');ok(ImageChops.difference(a,z).getbbox() is not None,'T-Shirt sichtbar')
  g.screenshot(path='/tmp/s/kvm.png');ok(not E,'keine Fehler',E[:3]);b.close()
finally:srv.terminate()
print('alles gut' if not F else str(len(F))+' Fehler')

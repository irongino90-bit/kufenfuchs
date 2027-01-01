# Variante 11, Runde 42: Hinfahrt von Spot zu Spot. Aufruf: python3 reise_t.py <Ordner des Repos>
import subprocess,time,sys
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8874'],cwd=sys.argv[1],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7);F=[];E=[]
def ok(b,*t):
 print('ok ' if b else 'FEHLER',*t);b or F.append(1)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page(viewport={'width':844,'height':390});g.set_default_timeout(120000);g.on('pageerror',lambda m:E.append(str(m)[:300]))
  g.goto('http://localhost:8874/kantenfuchs11/');g.wait_for_function('window.R3&&R3.ok&&window.REISE&&window.TIT',polling=300)
  r=g.evaluate("""()=>{const K=Object.keys(REISE.NAMEN),o=[];for(const a of K)for(const z of K){if(a===z)continue;const r=REISE.weg(a,z);if(!r||r.P.length<4||r.km<3||r.P.some(p=>!(a==='hoss'||z==='hoss'?p[0]>-1120&&p[1]<1000:p[0]>-20&&p[0]<900&&p[1]>-60&&p[1]<500))){o.push(a+z);continue}if(a!=='muc'&&z!=='muc'&&a!=='hoss'&&z!=='hoss'){const luft=Math.hypot(r.P[0][0]-r.P[r.P.length-1][0],r.P[0][1]-r.P[r.P.length-1][1])*.5172;if(r.km<luft*.98||r.km>luft*2.6)o.push(a+z+r.km+'/'+luft.toFixed(0))}}return o}""");ok(not r,'alle 72 Richtungen, Länge passt zur Luftlinie',r)
  ok(g.evaluate("REISE.art===0&&REISE.hier==='erli'"),'Grundwert direkt, Start in Erlinsbach')
  oben="document.querySelector('.pin[data-id=%s]').dispatchEvent(new KeyboardEvent('keydown',{key:'Enter'}))"
  def karte(o):g.evaluate("menu()");g.wait_for_timeout(200);g.click('#spotb');g.evaluate(oben%o);g.wait_for_timeout(200)
  karte('brem');g.click('#spotm .lv button');g.wait_for_timeout(300);ok(g.evaluate("!REISE.an&&WE==='osurf1'&&REISE.hier==='brem'"),'direkt: sofort dort, Ort gemerkt',g.evaluate("[WE,REISE.hier,mode].join()"))
  karte('zh');g.click('#reiseb');ok(g.evaluate("REISE.art")==1 and 'Bus' in g.inner_text('#reiseb'),'Bus gewählt',g.inner_text('#spotm .liste p >> nth=1'))
  g.click('#spotm .lv button');ok(g.evaluate("REISE.an&&WE==='osurf1'"),'Fahrt läuft, die Welt wechselt erst am Ziel');g.wait_for_timeout(700);g.mouse.click(400,150);g.wait_for_timeout(500);ok(g.evaluate("!REISE.an&&WE==='osurf3'&&REISE.hier==='zh'&&REISE.el.style.display==='none'"),'Tippen überspringt',g.evaluate("WE+mode"))
  karte('zh');ok('schon hier' in g.inner_text('.liste'),'schon hier');g.click('#spotm .lv button');ok(g.evaluate("!REISE.an"),'am gleichen Ort keine Fahrt')
  karte('aarau');g.click('#reiseb');g.click('#spotm .lv button');g.wait_for_function("!REISE.an",timeout=60000);g.wait_for_timeout(300);ok(g.evaluate("REISE.hier==='aarau'&&WE==='obeton'&&mode!=='menu'"),'von selbst am Ziel angekommen',g.evaluate("[WE,mode,REISE.art].join()"))
  karte('esta');g.click('#spotm .lv button');g.wait_for_timeout(500);g.keyboard.press('Escape');g.wait_for_timeout(300);ok(g.evaluate("WE==='oesta'&&!REISE.an"),'Taste überspringt')
  g.reload();g.wait_for_function('window.REISE&&window.R3&&R3.ok',polling=300);ok(g.evaluate("REISE.art===2&&REISE.hier==='esta'"),'bleibt gespeichert')
  g.evaluate("REISE.bild=()=>{};REISE.art=1;REISE.start('erli','hoss',REISE.weg('erli','hoss'),'Surfen',()=>{})")
  ok(g.evaluate("REISE.r.km>1000&&REISE.weg('hoss','laax').P.length>40&&REISE.ort('ohoss')==='hoss'"),'Hossegor',g.evaluate("REISE.kmT(REISE.r.km)+' km, '+REISE.zeit(REISE.r.min)+REISE.r.st"))
  for i,u in enumerate((.45,.97)):g.evaluate("u=>{REISE.u=u;REISE.mal(3)}",u);g.screenshot(path=f'/tmp/s/ho{i}.png')
  g.evaluate("REISE.an=0");g.set_viewport_size({'width':390,'height':844});g.evaluate("REISE.bild=()=>{};REISE.start('esta','laax',REISE.weg('esta','laax'),'Snowboard',()=>{});REISE.u=.7;REISE.mal(2)");g.screenshot(path='/tmp/s/reh.png');ok(not E,'keine Fehler',E[:2]);b.close()
finally:srv.terminate()
print('alles gut' if not F else str(len(F))+' Fehler')

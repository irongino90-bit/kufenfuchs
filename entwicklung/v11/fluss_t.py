# Variante 11, Runde 64: Flüssigkeit messen und Bildqualität je Welt. Aufruf: python3 fluss_t.py <Ordner des Repos>. Die Bildzeiten sind gerechnet, ein echtes Handy ersetzt das nicht
import subprocess,time,sys
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8869'],cwd=sys.argv[1],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7);F=[];E=[]
def ok(b,*t):
 print('ok ' if b else 'FEHLER',*t);b or F.append(1)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page(viewport={'width':844,'height':390});g.set_default_timeout(150000);g.on('pageerror',lambda m:E.append(str(m)[:300]))
  auf=lambda:(g.goto('http://localhost:8869/kantenfuchs11/'),g.wait_for_function('window.R3&&R3.ok&&window.FLU&&document.getElementById("flus")',polling=300),g.wait_for_timeout(500))
  auf();ok('noch nicht gemessen' in g.inner_text('#flus'),'am Anfang: nichts gemessen')
  g.evaluate("window.TEST=1;CFG.hand=2;window.fahr=(w,ms,n,ru)=>{S=null;weltStart(w);start(0);for(let i=0;i<n;i++)FLU.bild(ru&&i%ru===0?80:ms+(i%3-1)*.4,w)};0")
  g.evaluate("fahr('schnee',16.7,1200,0)");ok(g.evaluate("JSON.stringify(FLU.werte('schnee'))")=='{"b":60,"r":0,"lv":%d}'%g.evaluate("R3.ql.lv"),'60 Bilder erkannt',g.evaluate("FLU.zeile('schnee')"))
  g.evaluate("R3.stufe(0);fahr('stadt',28,900,60)");v=g.evaluate("FLU.werte('stadt')");ok(33<=v['b']<=36 and v['r']>20,'langsame Welt',v);ok(g.evaluate("FLU.urteil(FLU.werte('stadt'))==='ruckelt'&&FLU.urteil(FLU.werte('schnee'))==='flüssig'"),'Urteil')
  # Stufe je Welt
  g.evaluate("R3.stufe(2);FLU.runter(2)");ok(g.evaluate("FLU.d.stadt.lv===2&&FLU.d.stadt.f===1"),'Stadt merkt sich Stufe 2')
  g.evaluate("R3.stufe(0);FLU.d.schnee.lv=0;S=null;weltStart('schnee');start(0)");ok(g.evaluate("R3.ql.lv")==0,'Piz Kante bleibt voll');g.evaluate("S=null;weltStart('stadt');start(0)");ok(g.evaluate("R3.ql.lv")==2,'zurück in der Stadt gleich wieder Stufe 2')
  r=g.evaluate("()=>{const o=[];for(const lv of [4,0,3,1,0]){R3.stufe(lv);o.push([R3.ql.lv,+R3.ql.pr.toFixed(2)])}return o}");ok([q[0] for q in r]==[4,0,3,1,0] and r[0][1]<r[2][1]<r[3][1]<r[1][1]==r[4][1],'Stufen gehen in beide Richtungen',r)
  g.evaluate("FLU.d.stadt={n:2000,s:33400,r:0,lv:3,f:-1};FLU.w=null;S=null;weltStart('stadt');start(0)");ok(g.evaluate("R3.ql.lv")==2,'lief sauber: eine Stufe besser')
  g.evaluate("FLU.d.stadt={n:2000,s:33400,r:0,lv:3,f:2};FLU.w=null;S=null;weltStart('stadt');start(0)");ok(g.evaluate("R3.ql.lv")==3,'diese Stufe hat schon geruckelt: bleibt')
  g.evaluate("CFG.graf=1;FLU.w=null;S=null;weltStart('stadt');start(0)");ok(g.evaluate("R3.ql.lv===0&&!FLU.darf()"),'«maximal» bleibt voll');g.evaluate("CFG.graf=0")
  g.evaluate("fahr('wild',33.3,300,0)");ok(g.evaluate("FLU.drossel===1&&!FLU.darf()&&FLU.zeile('wild').includes('Stromsparmodus')"),'fest auf 30 erkannt, schaltet nicht zurück');g.evaluate("fahr('form',25,300,0)");ok(g.evaluate("!FLU.drossel&&FLU.darf()"),'langsam ist nicht dasselbe wie gedrosselt')
  t=g.evaluate("MELDE.stand('')");ok('Je Ort:' in t and 'Piz Kante: 60/s' in t,'steht in der Rückmeldung')
  # wirklich gezählt beim Fahren, nicht im Menü
  g.evaluate("FLU.d={};FLU.w=null;menu();window.TEST=0");g.wait_for_timeout(1200);ok(g.evaluate("Object.values(FLU.d).every(e=>!e.n)"),'im Menü zählt nichts');g.evaluate("start(1);S.count=0");g.wait_for_function("Object.values(FLU.d).some(e=>e.n>3)",timeout=60000);ok(True,'zählt beim Fahren')
  g.evaluate("window.TEST=1;fahr('laax',19,900,90);fahr('aare',16.7,900,0);fahr('oaarau',27,900,40);pause()");g.wait_for_timeout(400);ok('Bilder' in g.inner_text('#flup') or 'pro Sekunde' in g.inner_text('#flup'),'Zeile in der Pause',g.inner_text('#flup'));g.screenshot(path='/tmp/s/fl0.png');g.click('#flup');g.wait_for_timeout(200);t=g.inner_text('#flum');ok(t.index('Aarau')<t.index('Laax') and 'NaN' not in t and 'undefined' not in t,'Übersicht, das Langsamste oben');g.screenshot(path='/tmp/s/fl1.png');g.keyboard.press('Escape');ok(g.evaluate("!FLU.ov"),'Escape schliesst')
  g.evaluate("FLU.merk();menu()");g.wait_for_timeout(300);g.screenshot(path='/tmp/s/fl2.png');ok('am langsamsten' in g.inner_text('#flus'),'Zeile im Startmenü',g.inner_text('#flus'))
  auf();ok(g.evaluate("FLU.werte('laax')&&FLU.werte('laax').b>45"),'bleibt gespeichert');g.evaluate("localStorage.setItem('kf11_fluss','{\"laax\":null,\"x\":{\"n\":1}}');FLU.lade()");ok(g.evaluate("Object.keys(FLU.d).length")==0,'kaputter Eintrag stört nicht')
  ok(not E,'keine Fehler',E[:2]);b.close()
finally:srv.terminate()
print('alles gut' if not F else str(len(F))+' Fehler')

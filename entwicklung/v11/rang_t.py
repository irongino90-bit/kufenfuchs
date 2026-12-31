# Variante 11, Runde 63: Rangliste auf dem Gerät und Hinweis vor dem Brett. Aufruf: python3 rang_t.py <Ordner des Repos>
import subprocess,time,sys,json
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8870'],cwd=sys.argv[1],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7);F=[];E=[]
def ok(b,*t):
 print('ok ' if b else 'FEHLER',*t);b or F.append(1)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);c=b.new_context(viewport={'width':844,'height':390},has_touch=True);g=c.new_page();g.set_default_timeout(120000);g.on('pageerror',lambda m:E.append(str(m)[:300]))
  def auf():g.goto('http://localhost:8870/kantenfuchs11/');g.wait_for_function('window.R3&&R3.ok&&window.WARN&&document.getElementById("rangb")',polling=300);g.wait_for_timeout(600)
  auf();L=lambda:g.evaluate("start(EVENTS.findIndex(e=>e.med&&!e.session))")
  L();g.wait_for_timeout(500);ok(g.evaluate("!!WARN.ov&&mode==='pause'&&!!S"),'erstes Mal: ausführlich, das Spiel wartet');g.screenshot(path='/tmp/s/ra0.png')
  ok(g.evaluate("[...document.querySelectorAll('#warnm button')].every(b=>{const r=b.getBoundingClientRect();return r.height>=44&&r.bottom<=390})"),'Knöpfe gross und im Bild')
  a=g.evaluate("S.count");g.wait_for_timeout(500);ok(g.evaluate("S.count")==a,'Startzähler steht');g.click('#warnm .los');g.wait_for_timeout(300);ok(g.evaluate("!WARN.ov&&mode==='play'&&CFG.hand===0&&WARN.war()"),'«Alles bereit» fährt los')
  g.evaluate("menu()");L();g.wait_for_timeout(300);ok(g.evaluate("!WARN.ov&&mode==='play'"),'gleiche Sitzung: nichts mehr')
  auf();g.evaluate("window.TT=[];{const t0=toast;toast=function(t){TT.push(t);return t0.apply(this,arguments)}};0");L();g.wait_for_timeout(300);ok(g.evaluate("!WARN.ov&&TT.filter(t=>/Platz frei/.test(t)).length===1"),'nächste Sitzung: eine kurze Zeile')
  g.evaluate("localStorage.removeItem('kf11_warn');menu();WARN.kurz=0");L();g.wait_for_timeout(300);g.click('#warnm .kn button >> nth=1');g.wait_for_timeout(300);ok(g.evaluate("CFG.hand===1&&mode==='play'&&localStorage.getItem('kf91_hand')===String(OPT.hand.v.findIndex(q=>q[1]===1))"),'«In der Hand» stellt um')
  g.evaluate("localStorage.removeItem('kf11_warn');menu()");L();g.wait_for_timeout(300);ok(g.evaluate("!WARN.ov&&mode==='play'"),'in der Hand: kein Hinweis');g.evaluate("menu()")
  # Rangliste
  ok(g.evaluate("RANG.satz(EVENTS[0])")=='','allein: kein Satz am Schluss');g.click('#rangb');ok('zweite an' in g.inner_text('#rangm'),'allein: sagt, was fehlt');g.click('#rangm .zur')
  r=g.evaluate("""()=>{const e=EVENTS.filter(e=>e.med&&!e.zeit&&!e.session);SAVE.best[e[0].id]=5400;SAVE.med[e[0].id]=2;SAVE.best[e[1].id]=900;const z=RANG.levels().flatMap(r=>r.L).find(e=>e.zeit);SAVE.best[z.id+'_t']=70.4;SAVE.best.unbekannt=99;sichern();SPIELER.liste();const L=SPIELER.liste();SPIELER.sag(L);const id=SPIELER.neu('Mia');const o=JSON.parse(localStorage.getItem('kfp_'+id));const b={};b[e[0].id]=7200;b[e[1].id]=300;b[z.id+'_t']=66.2;o.kf91_save=JSON.stringify({spot:{},med:{[e[0].id]:3},best:b});localStorage.setItem('kfp_'+id,JSON.stringify(o));const id2=SPIELER.neu('Kaputt');localStorage.setItem('kfp_'+id2,'{nein');const D=RANG.rechne();window.Q=[e[0],e[1],z];return[D.S,D.W[0].w===WELT,RANG.satz(e[0]),RANG.satz(e[1]),RANG.satz(z),RANG.levels().length]}""")
  ok([q['k'] for q in r[0]]==[2,1,0] and r[0][0]['n']=='Mia' and r[0][0]['m']==[1,0,0],'Rekorde richtig gezählt',r[0]);ok(r[1],'aktuelle Welt zuoberst');ok('Mia, 7’200' in r[2] and '5’400' in r[2],r[2]);ok(r[3].startswith('Rekord auf diesem Handy!') and '300' in r[3],r[3]);ok('66.2 s' in r[4],'Zeit: kürzer ist besser',r[4]);ok(r[5]>25,'Levels aus allen Welten',r[5])
  g.click('#rangb');t=g.inner_text('#rangm');ok('Mia' in t and 'unbekannt' not in t and 'NaN' not in t and 'undefined' not in t,'Tafel lesbar');g.screenshot(path='/tmp/s/ra1.png');g.keyboard.press('Escape');ok(g.evaluate("!RANG.ov"),'Escape schliesst')
  g.evaluate("CFG.hand=2;start(EVENTS.findIndex(e=>e.id===Q[1].id));S.count=0;S.score=1200;mode='play';try{ende&&ende()}catch(e){};show('end')");g.wait_for_timeout(300);ok('Rekord' in g.inner_text('#rangz'),'Satz am Schluss der Fahrt',g.inner_text('#rangz'))
  g.evaluate("menu()");g.set_viewport_size({'width':390,'height':844});g.evaluate("WARN.zeig(()=>{},1)");g.wait_for_timeout(300);g.screenshot(path='/tmp/s/ra2.png');ok(g.evaluate("document.querySelector('#warnm').scrollWidth<=391"),'Hochformat passt')
  ok(not E,'keine Fehler',E[:2]);b.close()
finally:srv.terminate()
print('alles gut' if not F else str(len(F))+' Fehler')

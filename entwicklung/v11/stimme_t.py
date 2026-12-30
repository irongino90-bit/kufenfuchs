# Prüft «Menü per Stimme» mit nachgestellter Spracherkennung
import subprocess,time,sys
from playwright.sync_api import sync_playwright
D=sys.argv[1];srv=subprocess.Popen(['python3','-m','http.server','8879'],cwd=D,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7);F=[]
FAKE="""window.SR=[];class R{constructor(){SR.push(this);this.l=0}start(){this.l=1}abort(){this.l=0}stop(){this.l=0;this.onend&&this.onend()}};window.SpeechRecognition=window.webkitSpeechRecognition=R;
window.sprich=t=>{const r=SR.filter(q=>q.l).pop();if(!r)return'taub';const e=[{transcript:t}];e.isFinal=true;r.onresult({resultIndex:0,results:[e]});return STIM.txt}"""
def ok(n,b,x=''):
 print(('gut   ' if b else 'FEHLER'),n,x);b or F.append(n)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page(viewport={'width':844,'height':390});g.set_default_timeout(150000);E=[];g.on('pageerror',lambda e:E.append(str(e)));g.add_init_script(FAKE)
  g.goto('http://localhost:8879/kantenfuchs11/');g.wait_for_function('window.R3&&R3.ok&&window.STIM',polling=300);g.wait_for_timeout(1200)
  ok('Grundwert aus, hört nicht',g.evaluate('!CFG.stim&&SR.length===0'))
  g.evaluate("CFG.stim=1;show('menu')");g.wait_for_function('SR.some(r=>r.l)');ok('hört im Menü',g.evaluate('SR.some(r=>r.l)'))
  def sag(t):
   g.wait_for_function('SR.some(r=>r.l)')
   r=g.evaluate('t=>sprich(t)',t);g.wait_for_timeout(300);return r,g.evaluate('[WELT,mode,(document.querySelector(".ov.on")||{}).id||""]')
  def menue():g.evaluate("menu()");g.wait_for_timeout(1100)
  for t,w in [('Laax','laax'),('Fahr nach Aarau','oaarau'),('Betonoase','obeton'),('Runca Trail','orunca'),('Pont Neuf','aare'),('Homespot','aare'),('Erlinsbach','oerli'),('Niederbipp','obipp'),('Bremgarten','osurf1')]:
   r=sag(t);ok('«%s»'%t,r[1][0]==w,r);g.wait_for_timeout(300)
   ok('  beim Fahren taub',r[1][1]!='play' or (g.wait_for_timeout(700) or g.evaluate('!SR.some(r=>r.l)')));menue()
  sag('Laax');g.wait_for_function("mode==='play'&&WELT==='laax'");ok('«Laax» fährt los',True);g.evaluate("if(mode!=='play')start(0);pause()");g.wait_for_timeout(1300)
  r=sag('weiter');ok('«weiter»',r[1][1]=='play',r);g.evaluate('pause()');g.wait_for_timeout(1300)
  r=sag('Einstellungen');ok('«Einstellungen»',r[1][2]=='setm',r)
  r=sag('zurück');ok('«zurück»',r[1][2]=='pausem',r)
  for t,k,v in [('es soll Nacht sein','zeit',3),('Tag','zeit',1),('es schneit','wett',1),('Nebel','wett',2),('Sturm','wett',3),('Sonne','wett',0)]:
   r=sag(t);ok('«%s»'%t,g.evaluate('k=>CFG[k]',k)==v,(r,g.evaluate('k=>CFG[k]',k)))
  ok('Knopf zeigt den neuen Wert',g.evaluate("[...document.querySelectorAll('#pausem button')].some(b=>b.textContent==='Tageszeit: Tag')"))
  sag('Abend');g.evaluate('SR.filter(r=>r.l).pop().stop()');g.wait_for_timeout(1200);ok('Verstandenes bleibt nach Neustart stehen',g.evaluate("STIM.txt.includes('Abend')||performance.now()-STIM.t<900"),g.evaluate('STIM.txt'))
  r=sag('nochmal');ok('«nochmal»',r[1][1]=='play',r);g.evaluate('pause()');g.wait_for_timeout(1300)
  r=sag('das Wetter von gestern war komisch');r2=sag('wir waren gestern in Laax am Berg');ok('Gespräch tut nichts',r2[1][1]=='pause',r2)
  ok('Unsinn tut nichts',r[1][1]=='pause' and 'kenne ich nicht' in r[0],r)
  r=sag('Hauptmenü');ok('«Hauptmenü»',r[1][1]=='menu',r);g.wait_for_timeout(1000)
  ok('gefährliche Knöpfe gesperrt',g.evaluate("['löschen','Clip teilen','Rückmeldung','zurücksetzen','Mein Gesicht'].every(t=>STIM.NIE.test(STIM.norm(t)))"))
  g.screenshot(path='/tmp/s/stim.png')
  g.evaluate("CFG.stim=0");g.wait_for_timeout(1100);ok('aus heisst aus',g.evaluate("!SR.some(r=>r.l)&&STIM.el.style.display==='none'"))
  ok('keine Fehler',not E,E[:3]);b.close()
finally:srv.terminate()
print('alles gut' if not F else 'FEHLER: '+', '.join(F))

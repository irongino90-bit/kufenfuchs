# Variante 11, Runde 49: vom Pont Neuf zuschauen. Aufruf: python3 zus_t.py <Ordner des Repos>
import subprocess,time,sys
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8877'],cwd=sys.argv[1],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7);F=[];E=[]
def ok(b,*t):
 print('ok ' if b else 'FEHLER',*t);b or F.append(1)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page(viewport={'width':844,'height':390});g.set_default_timeout(150000);g.on('pageerror',lambda m:E.append(str(m)[:300]+(m.stack or '')[:300]))
  g.goto('http://localhost:8877/kantenfuchs11/');g.wait_for_function('window.R3&&R3.ok&&R3.skel&&window.ZUS&&window.TIT',polling=300)
  sp="['kf11_titel','kf11_tage','kf10_tricks','kf91_save'].map(k=>localStorage.getItem(k)).join()"
  g.evaluate("()=>{window.TEST=1;CFG.zeit=1;CFG.hand=2;weltStart('aare');show('menu')}");vor=g.evaluate(sp)
  g.evaluate("()=>{const i=EVENTS.findIndex(e=>e.id==='bzusch');document.getElementById('levels').children[i].click()}")
  g.wait_for_function("ZUS.an&&WIED.an&&FOTO.dr",polling=200);ok(g.evaluate("mode==='pause'&&ZUS.br===1&&WIED.R.length>400"),'Fahrt läuft',g.evaluate("WIED.R.length"))
  ok(g.locator('#wnae').count()==1 and g.locator('#wbru').inner_text()=='Kamera lösen' and g.locator('[id^=wm]').count()<5,'Knöpfe',g.locator('#zusn').inner_text())
  HALT="""async n=>{for(let i=0;i<n;i++){R3.render(S,fox3());await new Promise(r=>setTimeout(r,60))}}"""
  def bei(d,name=None):
   g.evaluate("d=>{const i=WIED.R.findIndex(q=>q.X[1]>=d);WIED.zuT(WIED.R[i].T);WIED.lauf=0}",d);g.evaluate(HALT,45 if name else 25)
   if name:g.screenshot(path=f'/tmp/s/{name}.png')
   return g.evaluate("""()=>{const s=WIED.ton.s,k=FOTO.dr,a=Math.atan2(s.x-k.x,s.d-k.d),w=Math.hypot(s.x-k.x,s.d-k.d);return{d:s.d,kd:k.d,y:k.y-ZUS.hoch(0),da:Math.abs(Math.sin(a-k.a)),dp:Math.abs(Math.atan2(s.y+1-k.y,w)-k.pi),fov:k.fov}}""")
  g.evaluate('()=>{WIED.p=0;WIED.lauf=0;ZUS.K=null}');g.evaluate(HALT,3);g.screenshot(path='/tmp/s/zu3.png');ok(g.evaluate("FOTO.dr.fov>40&&getComputedStyle(document.getElementById('wleiste')).display==='none'"),'Anfang: Brücke im Bild, ruhige Anzeige')
  for d,n in ((632,'zu0'),(690,'zu1'),(812,'zu2')):
   r=bei(d,n);ok(r['da']<.05 and r['dp']<.06 and 1<r['y']<2 and (r['kd']<724)==(d<706) and 12<r['fov']<56,'im Bild bei',d,{k:round(v,2) for k,v in r.items()})
  g.click('#wnae');g.evaluate(HALT,4);ok(g.evaluate("ZUS.n===1&&WIED.p<2&&WIED.lauf===1"),'nächste Fahrt',g.locator('#zusn').inner_text())
  g.evaluate("WIED.zuT(1e9);WIED.lauf=1");g.evaluate(HALT,34);ok(g.evaluate("ZUS.n===2"),'nach dem Ende von selbst weiter')
  g.click('#wbru');g.evaluate(HALT,3);ok(g.evaluate("!ZUS.br&&!FOTO.dr&&getComputedStyle(document.getElementById('wleiste')).display!=='none'"),'Kamera gelöst, alle Knöpfe da');g.click('#wbru');g.evaluate(HALT,3);ok(g.evaluate("!!FOTO.dr"),'wieder auf der Brücke')
  g.evaluate("FOTO.a+=.3");g.evaluate(HALT,3);ok(g.evaluate("!ZUS.br"),'Ziehen löst die Kamera')
  g.click('#wbru');g.click('#wdro');g.evaluate(HALT,3);ok(g.evaluate("DRO.an&&FOTO.dr===DRO.q"),'Drohne geht auch');g.evaluate("DRO.aus()")
  g.evaluate("FOTO.zu()");ok(g.evaluate("mode==='menu'&&!ZUS.an&&!WIED.an&&!FOTO.dr&&WIED.R.length===0"),'Fertig führt ins Menü',g.evaluate("mode"))
  ok(g.evaluate(sp).replace('{"spot":{},"med":{},"best":{}}','')==vor,'nichts gezählt: keine Titel, Tricks, Tagebuch')
  # eigener Lauf
  g.evaluate("""()=>{const pn=performance.now.bind(performance);window.OFF=0;performance.now=()=>pn()+OFF;start(EVENTS.findIndex(e=>e.id==='bneuf'));S.count=0;WST.weiter();S.d=640;S.v=S.v2=12;WIED.haken();for(let i=0;i<300&&mode==='play';i++){upd(1/60);upd(1/60);OFF+=34;WIED.nimm(S,fox3())}mode='play';pause()}""")
  ok(g.evaluate("WIED.auf()&&!ZUS.an"),'eigene Wiederholung');ok(g.locator('#wbru').count()==1 and g.locator('#wnae').count()==0,'Knopf «Von der Brücke»');g.click('#wbru');r=bei(690);ok(r['da']<.05,'eigener Lauf von der Brücke',round(r['d']));g.evaluate("FOTO.zu()");ok(g.evaluate("mode==='pause'"),'zurück in die Pause')
  g.evaluate("()=>{weltStart('laax');start(0);S.count=0;WIED.R=[];for(let i=0;i<120;i++){upd(1/60);upd(1/60);OFF+=34;WIED.nimm(S,fox3())}mode='play';pause();WIED.auf()}");ok(g.locator('#wbru').count()==0,'in Laax kein Knopf');g.evaluate("FOTO.zu()")
  ok(not E,'keine Fehler',E[:2]);b.close()
finally:srv.terminate()
print('alles gut' if not F else str(len(F))+' Fehler')

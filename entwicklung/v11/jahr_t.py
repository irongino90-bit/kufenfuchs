# Variante 11, Runde 41: Jahreszeiten. Aufruf: python3 jahr_t.py <Ordner des Repos>
import subprocess,time,sys
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8873'],cwd=sys.argv[1],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7);E=[]
JS=r"""async()=>{window.TEST=1;const O=[];let f=0;const ok=(b,...t)=>{if(!b)f++;O.push((b?'ok ':'FEHLER')+' '+t.join(' '))},bild=async n=>{for(let i=0;i<n;i++){R3.render(S,fox3());await new Promise(r=>setTimeout(r,15))}};
CFG.hand=2;CFG.wett=0;const Z=()=>R3.jahrT();
ok(!CFG.jahr,'Grundwert Sommer');
for(const w of ['oaarau','oerli','obeton','aare','osurf1','obipp','oesta']){S=null;weltStart(w);start(0);S.count=0;CFG.jahr=0;await bild(3);if(w==='oaarau')ok(Z().n===0&&!Z().j,'im Sommer kein Stoff verändert',Z().n);
 for(const j of [1,2,3]){CFG.jahr=j;await bild(3);ok(Z().j===j&&Z().n>4,w,'Jahreszeit',j,'Stoffe',Z().n)}
 ok(Z().kahl&&Z().eigen,'Winter: kahle Zweige, eigenes Bild');CFG.jahr=0;await bild(3);ok(Z().j===0&&!Z().kahl,'zurück im Sommer')}
CFG.jahr=3;CFG.wett=1;WETTER.neu=1;WETTER.tick(.02);ok(!WETTER.regen()&&WETTER.neuschnee()===0&&WETTER.halt()>.9,'im Winter schneit es, die Fahrt bleibt gleich');CFG.jahr=2;ok(WETTER.regen(),'im Herbst regnet es');CFG.wett=0;CFG.jahr=3;
S=null;weltStart('laax');start(0);ok(JAHR.j()===0&&!WETTER.regen(),'Laax unberührt');S=null;weltStart('ostadt');start(0);await bild(2);ok(JAHR.j()===0&&Z().j===0&&WETTER.regen(),'Freistadt unberührt');
ok([0,3,6,9,11].map(m=>JAHR.kal(m)).join()==='3,1,0,2,3','Kalender');CFG.jahr=0;
ok(STIM.tut(' winter ').includes('Winter')&&CFG.jahr===3,'per Stimme');STIM.tut(' sommer ');ok(CFG.jahr===0,'per Stimme zurück');
S=null;weltStart('oaarau');start(0);mode='play';pause();await new Promise(r=>setTimeout(r,200));const b=document.getElementById('jahrb');ok(b&&b.style.display!=='none'&&/Sommer/.test(b.textContent),'Knopf in der Pause',b&&b.textContent);
O.push(f?f+' Fehler':'alles gut');return O.join('\n')}"""
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page(viewport={'width':300,'height':160});g.set_default_timeout(280000);g.on('pageerror',lambda m:E.append(str(m)[:300]));g.on('console',lambda m:m.type in('error','warning') and 'hader' in m.text and E.append(m.text[:600]))
  g.goto('http://localhost:8873/kantenfuchs11/');g.wait_for_function('window.R3&&R3.ok&&R3.skel&&window.TIT',polling=300);r=g.evaluate(JS)
  if E:r='FEHLER '+' '.join(E[:3])+'\n'+r.replace('alles gut','Fehler')
  print(r);b.close()
finally:srv.terminate()

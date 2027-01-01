# Variante 11, Runde 95: Laax im Sommer und Winter umschalten, Bergkarte. Aufruf: python3 berg_t.py <Ordner des Repos>
import subprocess,time,sys
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8891'],cwd=sys.argv[1],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7);F=[];E=[]
def ok(b,*t):
 print('ok ' if b else 'FEHLER',*t);b or F.append(1)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
  g=b.new_page(viewport={'width':844,'height':390});g.set_default_timeout(250000);g.on('pageerror',lambda m:E.append(str(m)[:300]))
  g.goto('http://localhost:8891/kantenfuchs11/');g.wait_for_function('window.R3&&R3.ok&&window.BERGJ&&BERGJ.w',polling=300);g.wait_for_timeout(500);g.evaluate("window.TEST=1;CFG.hand=2")
  r=g.evaluate("""()=>{const B=BERGJ,A=[];let m=0,h=0;for(const w in B.T){const W=OW[w],P=W.P;for(const f of [0,.3,.6,.95]){const p=P[Math.floor((P.length-1)*f)],e=B.zuEN(w,p[0],p[1]),q=B.vonEN(w,e[0],e[1]),l=B.vonEN('laax',e[0],e[1]),z=B.zuEN('laax',l[0],l[1]);m=Math.max(m,Math.hypot(q[0]-p[0],q[1]-p[1]),Math.hypot(z[0]-e[0],z[1]-e[1]));const H={onever:1060,onagens:1280,osegnes:1520,orunca:1160}[w];weltStart(w);const a=OFFEN.W.Y(p[0],p[1])/1.4+H,b=OW.laax.planM(l[0],l[1]);h=Math.max(h,Math.abs(a-b));A.push(w+' '+Math.round(a)+'/'+b)}}return[m,h,A]}""");ok(r[0]<.01,'Umrechnung hin und zurück');ok(r[1]<45,'Höhe im Sommer und im Winter gleich (Trail/Berg)',round(r[1]),'m',r[2])
  # an vielen Stellen umschalten und weiterfahren
  r=g.evaluate("""()=>{const B=BERGJ,L=[];let n=0,gut=0;for(const w in B.T)for(const f of [.02,.25,.5,.75,.95]){weltStart(w);start(0);S.count=0;SOMB.setz(OFFEN.W.LG*f,3);for(let i=0;i<20;i++)upd(1/60);pause();const e=B.hier();B.um();const e2=B.hier(),r=Math.hypot(e[0]-e2[0],e[1]-e2[1]);let fall=0;for(let i=0;i<150;i++){upd(1/60);if(S.fall)fall=1}const k=WE==='laax'&&mode==='play'&&!fall&&r<160;n++;k&&gut++;if(!k)L.push([w,f,WE,mode,fall,Math.round(r)]);pause();const h=B.hier();B.um();const t=B.hier();for(let i=0;i<90;i++)upd(1/60);const z=WE==='osberg'&&mode==='play'&&Math.hypot(h[0]-t[0],h[1]-t[1])<170;n++;z&&gut++;if(!z)L.push(['zurück',w,f,WE,mode,Math.round(Math.hypot(h[0]-t[0],h[1]-t[1]))])}return[n,gut,L]}""");ok(r[0]==40 and r[1]==40,'umschalten und weiterfahren',r)
  # Pause
  g.evaluate("weltStart('onagens');start(0);S.count=0;SOMB.setz(900,3);pause()");g.wait_for_timeout(600);ok(g.inner_text('#bergu')=='Hier im Winter','Knopf im Sommer');g.click('#bergu');ok(g.evaluate("WE==='laax'&&mode==='play'&&!document.querySelector('.ov.on')"),'Winter am gleichen Ort');g.evaluate("pause()");g.wait_for_timeout(600);ok(g.inner_text('#bergu')=='Hier im Sommer','Knopf im Winter',g.inner_text('#bergu'))
  # Bergkarte
  g.evaluate("document.getElementById('tokarte2').click()");g.wait_for_timeout(500);g.screenshot(path='/tmp/s/be0.png');g.evaluate("document.getElementById('bergk').click()");g.wait_for_timeout(600);ok(g.evaluate("BERGJ.jz===0&&!!BERGJ.ich"),'Bergkarte beginnt im Winter, eigener Platz da');g.screenshot(path='/tmp/s/be1.png')
  g.click('#bergm .bu button');g.wait_for_timeout(500);g.screenshot(path='/tmp/s/be2.png')
  tp=lambda w,f:g.evaluate("([w,f])=>{const B=BERGJ,P=OW[w].P,e=B.zuEN(w,...P[Math.floor(P.length*f)]),p=B.px(e[0],e[1]);B.zu(p[0],p[1],1.3);const r=B.w.getBoundingClientRect();return[r.left+B.x+p[0]*B.s,r.top+B.y+p[1]*B.s]}",[w,f])
  x,y=tp('onever',.4);g.mouse.click(x,y);g.wait_for_timeout(300);ok('Never End' in g.inner_text('#bergf') and g.evaluate("getComputedStyle(BERGJ.fr).display")=='flex','antippen fragt',g.inner_text('#bergf').replace('\n',' '));g.screenshot(path='/tmp/s/be3.png')
  g.click('#bergf .ja');ok(g.evaluate("WE==='onever'&&mode==='play'&&Math.abs(MTB.u/OFFEN.W.LG-.4)<.05"),'hingebeamt im Sommer')
  g.evaluate("pause();BERGJ.auf('pausem');BERGJ.schalt(1)");g.evaluate("BERGJ.frage(...BERGJ.px(2730505,1194900))");ok('Ausserhalb' in g.inner_text('#bergf'),'weit weg: ausserhalb')
  g.evaluate("BERGJ.schalt(0);BERGJ.frage(...BERGJ.px(2734860,1189300))");ok('Hierhin' in g.inner_text('#bergf'),'Winter: jede Stelle',g.inner_text('#bergf').replace('\n',' '));g.click('#bergf .ja');ok(g.evaluate("WE==='laax'&&mode==='play'&&Math.hypot(BERGJ.hier()[0]-2734860,BERGJ.hier()[1]-1189300)<90"),'hingebeamt im Winter')
  g.evaluate("pause();BERGJ.auf('pausem')");v=g.evaluate("BERGJ.s");g.evaluate("KART.da().zoom(1.6)");ok(g.evaluate("BERGJ.s")>v,'zoomen, auch für die Handgeste');g.click('#bergm .zur');ok(g.evaluate("document.getElementById('pausem').classList.contains('on')"),'zurück in die Pause')
  g.set_viewport_size({'width':844,'height':700});g.evaluate("rs();BERGJ.auf('pausem');BERGJ.schalt(1);BERGJ.s=0;BERGJ.leg()");g.wait_for_timeout(300);g.screenshot(path='/tmp/s/be4.png');g.evaluate("BERGJ.schalt(0)");g.screenshot(path='/tmp/s/be5.png');g.set_viewport_size({'width':844,'height':390});g.evaluate('rs()')
  g.evaluate("menu();weltStart('orunca');document.getElementById('tokarte').click()");g.wait_for_timeout(300);ok(g.evaluate("!!document.getElementById('bergk')"),'Knopf auch im Startmenü');g.evaluate("document.getElementById('bergk').click()");ok(g.evaluate("BERGJ.jz===1&&!BERGJ.ich"),'vom Trail aus: Sommer');g.evaluate("weltStart('obeton');karteAuf('menu')");ok(g.evaluate("!document.getElementById('bergk')"),'anderswo nicht')
  ok(not E,'keine Fehler',E[:3]);b.close()
finally:srv.terminate()
print('alles gut' if not F else 'FEHLER: %d'%len(F))

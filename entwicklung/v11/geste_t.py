# Variante 11, Runde 60: Menü mit der Hand. Aufruf: python3 geste_t.py <Ordner des Repos>. Die Handpunkte sind gerechnet, die Kamera ist die Testkamera des Browsers
import subprocess,time,sys
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8871'],cwd=sys.argv[1],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7);F=[];E=[]
def ok(b,*t):
 print('ok ' if b else 'FEHLER',*t);b or F.append(1)
# Hand als 21 Punkte: Mitte x,y, Grösse g, Faust oder offen, gedreht um w
HAND="""window.HD=[];window.CAMN=0;window.CAMT=[];window.handP=(x,y,g,faust,w=0,q=4/3)=>{const B=[[0,0]],F=[[-.45,-.35],[-.22,-1],[0,-1],[.2,-.95],[.4,-.85]];F.forEach((f,i)=>{const n=Math.hypot(f[0],f[1]),e=[f[0]/n,f[1]/n],L=i?(faust?[0,.32,.1,-.28]:[0,.42,.68,.9]):(faust?[0,.2,.3,.35]:[0,.3,.55,.75]);for(const l of L)B.push([f[0]+e[0]*l,f[1]+e[1]*l])});const c=Math.cos(w),s=Math.sin(w);return B.map(p=>({x:x+(p[0]*c-p[1]*s)*g/q,y:y+(p[0]*s+p[1]*c+.6)*g,z:0}))};
const g0=navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);navigator.mediaDevices.getUserMedia=async c=>{const s=await g0(c);if(c.video){CAMN++;CAMT.push(...s.getVideoTracks())}return s};
window.stell=()=>{GEST.hl={detectForVideo:()=>({landmarks:HD})}}"""
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']);g=b.new_page(viewport={'width':844,'height':390});g.set_default_timeout(150000);g.on('pageerror',lambda m:E.append(str(m)[:300]));g.add_init_script(HAND)
  g.goto('http://localhost:8871/kantenfuchs11/');g.wait_for_function('window.R3&&R3.ok&&window.GEST',polling=300);g.wait_for_timeout(1000)
  ok(g.evaluate("!CFG.gest&&CAMN===0&&!GEST.v"),'Grundwert aus, keine Kamera')
  # Regeln ohne Bildtakt: Hände von Hand einspeisen
  g.evaluate("CFG.hand=2;stell();show('menu')")
  r=g.evaluate("""()=>{const o=[];for(const w of [0,.6,-.9,1.57,3.1])for(const gr of [.06,.15,.35]){const a=GEST.lies(handP(.5,.5,gr,0,w),4/3),z=GEST.lies(handP(.5,.5,gr,1,w),4/3);if(!a.auf||a.zu||!z.zu||z.auf)o.push([w,gr,a.auf,a.zu,z.auf,z.zu])}return o}""");ok(not r,'offen und Faust erkannt, nah und fern, auch schräg',r)
  LAUF="""([x0,y0,x1,y1,gr,n,faust])=>{let t=window.TT=(window.TT||performance.now())+80;for(let i=0;i<=n;i++){const k=n?i/n:1;t+=70;GEST.hand([handP(x0+(x1-x0)*k,y0+(y1-y0)*k,gr,faust)],4/3,t)}window.TT=t;return[Math.round(GEST.x),Math.round(GEST.y),GEST.ziel?GEST.name(GEST.ziel):'',WELT,mode]}"""
  l=lambda *a:g.evaluate(LAUF,list(a))
  a=l(.5,.5,.5,.5,.12,8,0);ok(abs(a[0]-422)<3 and abs(a[1]-195)<3,'Zeiger startet in der Mitte',a)
  a=l(.5,.5,.35,.5,.12,10,0);c=l(.35,.5,.35,.35,.12,10,0);ok(a[0]>560,'Hand nach rechts, Zeiger nach rechts (gespiegelt)',a);ok(c[1]<a[1]-60,'Hand hoch, Zeiger hoch',c)
  g.evaluate("GEST.verlor()");l(.5,.5,.5,.5,.05,8,0);d=l(.5,.5,.4375,.5,.05,10,0);ok(abs(d[0]-a[0])<25,'gleicher Weg in Handlängen, egal wie weit weg',(d[0],a[0]))
  # Zu einem Knopf führen und Faust
  ZU="""n=>{const b=GEST.knoepfe().find(b=>GEST.name(b).includes(n));if(!b)return'fehlt';b.scrollIntoView({block:'center'});const r=b.getBoundingClientRect(),X=(r.left+r.right)/2,Y=(r.top+r.bottom)/2;let t=(window.TT||performance.now())+1000;GEST.verlor();let hx=.5,hy=.5,G=.1;const h=(f,k)=>{for(let i=0;i<k;i++){t+=70;GEST.hand([handP(hx,hy,G,f)],4/3,t)}};h(0,7);for(let i=0;i<60;i++){const dx=X-GEST.vx,dy=Y-GEST.vy;if(Math.abs(dx)+Math.abs(dy)<3)break;hx-=klem(dx/innerWidth*4.6*G/(4/3),-.03,.03);hy+=klem(dy/innerHeight*3.4*G,-.03,.03);h(0,1)}h(0,3);const z=GEST.ziel===b;h(1,6);window.TT=t;return z?GEST.tx.textContent:'daneben '+(GEST.ziel?GEST.name(GEST.ziel):'')}"""
  zu=lambda n:(g.evaluate(ZU,n),g.wait_for_timeout(350))[0]
  oben=lambda:g.evaluate("[mode,(document.querySelector('.ov.on')||{}).id||'',WELT]")
  r=zu('Einstellungen');ok(oben()[1]=='setm','Faust drückt «Einstellungen»',r,oben());r=zu('Zurück');ok(oben()[1]=='menu','«Zurück»',r,oben())
  r=g.evaluate("(()=>{const e=document.querySelector('.ov.on'),L=[e,...e.querySelectorAll('*')].filter(e=>e.scrollHeight>e.clientHeight+6&&/auto|scroll/.test(getComputedStyle(e).overflowY));L.forEach(e=>e.scrollTop=0);let t=TT+2000;GEST.verlor();for(let i=0;i<6;i++){t+=70;GEST.hand([handP(.5,.5,.1,0)],4/3,t)}for(let i=0;i<30;i++){t+=70;GEST.hand([handP(.5,.5+Math.min(i,8)*.03,.1,0)],4/3,t)}TT=t;return[L.length,Math.max(0,...L.map(e=>e.scrollTop))]})()");ok(not r[0] or r[1]>10,'am Rand rollt die Liste',r)
  r=zu('Spot auf der Karte');ok(oben()[1]=='spotm','Karte offen',r,oben());r=g.evaluate("GEST.knoepfe().filter(b=>b.classList.contains('pin')).length");ok(r>5,'Orte auf der Karte sind Ziele',r)
  r=g.evaluate("(()=>{const n=GEST.name(document.querySelector('.pin[data-id=laax]'));return n})()");r2=zu(r);ok(g.evaluate("!!document.querySelector('#spotm .liste h3')&&document.querySelector('#spotm .liste h3').textContent==='Laax'"),'Faust auf Laax',r,r2);g.evaluate("GEST.H=[];GEST.markier(document.querySelector('.pin[data-id=zh]'));GEST.mal()");g.screenshot(path='/tmp/s/ge1.png')
  ok(g.evaluate("(()=>{const e=document.createElement('button');e.textContent='Alles löschen';let n=0;e.onclick=()=>n++;document.querySelector('.ov.on').append(e);GEST.markier(e);GEST.druck();const r=!n&&GEST.tx.textContent.includes('nur mit dem Finger');e.remove();return r})()"),'Löschen und Teilen gehen nicht mit der Hand')
  ok(g.evaluate("(()=>{let n=0,t=TT+3000;GEST.verlor();const e=document.querySelector('#spotm .zur')||GEST.knoepfe()[0],c=e.click;e.click=()=>n++;for(let i=0;i<20;i++){t+=70;GEST.hand([handP(.5,.5,.1,1)],4/3,t)}e.click=c;TT=t;return n===0&&!GEST.da})()"),'Faust ohne offene Hand davor tut nichts')
  # flach auf dem Brett: Richtung Fernseher = oben
  r=g.evaluate("""()=>{CFG.hand=0;CFG.tv=0;const [R,U]=GEST.achsen(),T=kamT();CFG.hand=2;return[R,U,T]}""");ok(r[1]==r[2] and abs(r[0][0]*r[1][0]+r[0][1]*r[1][1])<1e-9,'Handy flach: Achsen vom Brett',r)
  # Mit der Testkamera: läuft im Menü, aus beim Fahren
  g.evaluate("show('menu');HD=[handP(.5,.45,.2,0)];CFG.gest=1");g.wait_for_function("GEST.da&&GEST.v",polling=200);ok(g.evaluate("CAMN===1&&CAMT[0].readyState==='live'"),'Kamera läuft im Menü');g.evaluate("HD=[handP(.4,.4,.2,0)]");g.wait_for_timeout(900);g.screenshot(path='/tmp/s/ge0.png')
  g.evaluate("start(0)");g.wait_for_function("!GEST.v",polling=100);ok(g.evaluate("CAMT.every(t=>t.readyState==='ended')&&GEST.fen.style.display==='none'&&GEST.zg.style.display==='none'"),'beim Fahren Kamera aus, nichts im Bild')
  g.evaluate("HD=[];pause()");g.wait_for_function("GEST.v&&!GEST.laedt",polling=200);ok(g.evaluate("CAMN===2"),'in der Pause wieder an');g.wait_for_timeout(600)
  g.evaluate("CFG.gest=0");g.wait_for_timeout(900);ok(g.evaluate("!GEST.v&&CAMT.every(t=>t.readyState==='ended')&&GEST.fen.style.display==='none'"),'aus heisst aus')
  ok(g.evaluate("[...document.querySelectorAll('button')].some(b=>/^Menü per Hand/.test(b.textContent))"),'Einstellung im Menü')
  ok(not E,'keine Fehler',E[:2]);b.close()
finally:srv.terminate()
print('alles gut' if not F else str(len(F))+' Fehler')

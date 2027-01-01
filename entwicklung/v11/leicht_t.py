# Variante 11, Runde 99: leichter zu zeichnen. Aufruf: python3 leicht_t.py <Ordner des Repos>
import subprocess,time,sys
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8896'],cwd=sys.argv[1],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7);F=[];E=[]
def ok(b,*t):
 print('ok ' if b else 'FEHLER',*t);b or F.append(1)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page(viewport={'width':640,'height':360});g.set_default_timeout(200000)
  g.on('pageerror',lambda m:E.append(str(m)[:200]));g.on('console',lambda m:m.type=='error' and E.append(m.text[:200]))
  g.goto('http://localhost:8896/kantenfuchs11/');g.wait_for_function('window.R3&&R3.ok&&window.STAND',polling=300);g.wait_for_timeout(500)
  g.evaluate("()=>{window.TEST=1;CFG.hand=2;window.zl=(an,w)=>{R3.leicht(an);if(w){weltStart(w);start(0);S.count=0;mode='play'}for(let i=0;i<150;i++)upd(1/60);for(let i=0;i<4;i++){upd(1/60);R3.render(S,fox3())}const k=R3.leicht(an);R3.render(S,fox3());return Object.assign(k,{t:R3.zahl.triangles,c:R3.zahl.calls})}}")
  for w,st in [('osberg',1),('oufer',1),('oaarau',1),('ohoss',1),('laax',1),('aare',0),('orunca',1),('obeton',1)]:
   g.evaluate("(w)=>zl(true,w)",w);g.wait_for_timeout(2500);n=g.evaluate("()=>zl(true)");a=g.evaluate("()=>{const k=R3.leicht(false);for(let i=0;i<2;i++)R3.render(S,fox3());return Object.assign(k,{t:R3.zahl.triangles,c:R3.zahl.calls})}")
   print(w,'Dreiecke',a['t'],'->',n['t'],'Aufrufe',a['c'],'->',n['c'],'Boden',n['fein'],'->',n['grob'],'Stücke',n['n'])
   ok(n['loch']<.002,w,'Boden ohne Loch',round(n['loch'],5));ok(n['ring'] in(True,None),w,'fernes Land einmal');ok(n['t']<=a['t']*1.01 and n['c']<270,w,'nicht schwerer, Aufrufe',n['c'])
   if st:ok(n['n']>0 and n['grob']<n['fein']*.8,w,'ferner Boden leichter')
   z=g.evaluate("()=>{R3.leicht(false);const a=R3.leicht(false).n;R3.leicht(true);return a}");ok(z==0,w,'lässt sich ganz zurückstellen')
  # Runde 100: das Snowboard liegt auf dem Schnee, nicht darunter; ferne Bäume an der Aare sind leichter; Schuhe aus wenigen Teilen
  for w in ['laax','schnee']:
   y=g.evaluate("(w)=>{weltStart(w);start(0);S.count=0;mode='play';for(let i=0;i<100;i++)upd(1/60);for(let i=0;i<30;i++){upd(1/60);R3.render(S,fox3())}return [R3.figur().matrixWorld.elements[13]-surf(S.x,S.d),S.air]}",w);ok(y[1] or -.05<y[0]<.03,w,'Belag auf dem Schnee',round(y[0],3))
  n=g.evaluate("()=>{let n=0;R3.figur().traverse(m=>{if(m.isMesh){let v=1,p=m;while(p){v=v&&p.visible;p=p.parent}n+=v?1:0}});return n}");ok(n<62,'Einzelteile am Fahrer',n)
  ok(not E,'keine Fehler',E[:3]);b.close()
finally:srv.terminate()
print('alles gut' if not F else 'FEHLER: %d'%len(F))

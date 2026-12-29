# Bewegungssteuerung in der Hand: Kamera darf nicht absteigen, Wechsel der Spielweise nimmt die Mitte neu; Lage des Kamerafensters. Aufruf: hand10.py <ordner> <port> [bild]
import subprocess,time,sys
from playwright.sync_api import sync_playwright
d,port=sys.argv[1:3]
srv=subprocess.Popen(['python3','-m','http.server',port],cwd=d,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);pg=b.new_page(viewport={'width':844,'height':390});pg.set_default_timeout(150000);pg.on('pageerror',lambda e:print('FEHLER',str(e)[:300]))
  pg.goto(f'http://localhost:{port}/kantenfuchs10/');pg.wait_for_function('window.R3&&R3.ok&&R3.skel',polling=300)
  pg.evaluate("""()=>{window.GR=0;window.LL=null;setInterval(()=>{const g=GR/57.3;onOri({alpha:0,beta:GR*(CFG.hand?1:0),gamma:0});onMot({acceleration:{x:0,y:0,z:0},accelerationIncludingGravity:{x:9*Math.cos(g),y:9*Math.sin(g),z:3},rotationRate:{alpha:0,beta:0,gamma:0}})},30);
   const c=document.createElement('canvas');c.width=480;c.height=360;const x=c.getContext('2d');x.fillStyle='#5b7d92';x.fillRect(0,0,480,360);c.readyState=4;
   window.KOERPER=(dx)=>{const L=Array.from({length:33},()=>({x:.5,y:.5,visibility:.9})),P={0:[.5,.3],11:[.62,.42],12:[.38,.42],13:[.68,.55],14:[.32,.55],15:[.7,.66],16:[.3,.66],23:[.56,.68],24:[.44,.68],25:[.57,.82],26:[.43,.82],27:[.57,.95],28:[.43,.95]};for(const k in P)L[k]={x:P[k][0]+dx,y:P[k][1],visibility:.95};return L};
   KAM.an=1;KAM.ok=1;KAM.v=c;KAM.pl={detectForVideo(){return{landmarks:LL?[LL]:[]}}}}""")
  st="()=>[Math.round(HAND.deg)+'°','lenkt '+tiltSm.toFixed(2),'v '+S.v.toFixed(1),S.zuFuss?'ZU FUSS':'auf dem Brett'].join(', ')"
  def los(h,k,w='schnee'):
   pg.evaluate("a=>{S&&(S=null);CFG.hand=a[0];CFG.kam=a[1];GR=0;LL=KOERPER(0);['weg','wegV','cx','cy','nT','zT'].forEach(q=>delete KAM[q]);weltStart(a[2]||'schnee');start(0)}",[h,k,w]);pg.wait_for_function('S&&S.count<=0',polling=50);time.sleep(4)
  los(1,1,'oshred');pg.evaluate("()=>{S.v=.5;S.vx=0;LL=KOERPER(.33);window.BR=setInterval(()=>{S.v=Math.min(S.v,1)},20)}");time.sleep(7);pg.evaluate("()=>{GR=25}");time.sleep(3);pg.evaluate('clearInterval(BR)');print('1 Hand, Kamera an, neben der Bildmitte, 25° gekippt:',pg.evaluate(st))
  los(0,0);pg.evaluate("()=>{GR=70}");time.sleep(1);pg.evaluate("()=>{CFG.hand=1}");time.sleep(4);print('2 Wechsel in die Hand bei 70° Haltung, soll 0:',pg.evaluate(st));pg.evaluate("()=>{GR=95}");time.sleep(3);print('  dann 25° weiter:',pg.evaluate(st))
  if len(sys.argv)>3:
   los(0,1,'oshred');time.sleep(2);f="()=>{const r=document.getElementById('kamfen').getBoundingClientRect(),q=document.getElementById('c'),k=q.clientWidth/q.width;return JSON.stringify([RADAR.slice(0,3).map(v=>Math.round(v*k)),[r.x,r.y,r.width,r.height].map(Math.round)])}"
   print('3 Karte, Fenster:',pg.evaluate(f));pg.screenshot(path=sys.argv[3]);pg.mouse.click(260,60);time.sleep(1.5);print('  eingeklappt:',pg.evaluate(f));pg.screenshot(path=sys.argv[3].replace('.png','_zu.png'));pg.mouse.click(190,22);time.sleep(1.5);print('  wieder offen:',pg.evaluate(f))
  b.close()
finally: srv.terminate()

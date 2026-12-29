# Brettmodus mit Kamera: verliert die Kamera ihn, müssen Kippen, Kompass und Ollie bleiben. brett10.py <ordner> <port>
import subprocess,time,sys
from playwright.sync_api import sync_playwright
d,port=sys.argv[1:3]
srv=subprocess.Popen(['python3','-m','http.server',port],cwd=d,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);pg=b.new_page(viewport={'width':844,'height':390});pg.set_default_timeout(150000);pg.on('pageerror',lambda e:print('FEHLER',str(e)[:300]))
  pg.goto(f'http://localhost:{port}/kantenfuchs10/');pg.wait_for_function('window.R3&&R3.ok&&R3.skel',polling=300)
  pg.evaluate("""()=>{window.A=0;window.G=0;window.LL=null;let a0=0,g0=0,z=performance.now();setInterval(()=>{const n=performance.now(),dt=Math.max(.01,(n-z)/1000);z=n;const da=A-a0,dg=G-g0;a0=A;g0=G;onOri({alpha:A,beta:window.B||0,gamma:G});onMot({acceleration:{x:0,y:0,z:0},accelerationIncludingGravity:{x:0,y:0,z:9.8},rotationRate:{alpha:da/dt,beta:0,gamma:dg/dt}})},25);
   const c=document.createElement('canvas');c.width=480;c.height=360;c.readyState=4;window.KOERPER=dx=>{const L=Array.from({length:33},()=>({x:.5,y:.5,visibility:.9})),P={0:[.5,.3],11:[.62,.42],12:[.38,.42],13:[.68,.55],14:[.32,.55],15:[.7,.66],16:[.3,.66],23:[.56,.68],24:[.44,.68],25:[.57,.82],26:[.43,.82],27:[.57,.95],28:[.43,.95]};for(const k in P)L[k]={x:P[k][0]+dx,y:P[k][1],visibility:.95};return L};
   KAM.an=1;KAM.ok=1;KAM.v=c;KAM.pl={detectForVideo(){return{landmarks:LL?[LL]:[]}}}}""")
  st="()=>[S.zuFuss?'ZU FUSS':'auf dem Brett','Kippen '+tiltSm.toFixed(2),'Drehung '+Math.round(psi()),'Richtung '+Math.round((OFFEN.th||0)*57.3),STILL()?'Sensor AUS':'Sensor an'].join(', ')"
  for w in ('oshred','ostadt'):
   pg.evaluate("w=>{const sys_kams=0;S=null;CFG.hand=0;CFG.kam=1;CFG.kams=+(sys_kams||0);A=G=0;LL=KOERPER(.0);['weg','wegV','cx','cy','nT','zT'].forEach(q=>delete KAM[q]);weltStart(w);start(0)}",w);pg.wait_for_function('S&&S.count<=0',polling=50);time.sleep(2)
   pg.evaluate("()=>{LL=null;S.v=.8;window.BR=setInterval(()=>{S.v=Math.min(S.v,1)},20)}");time.sleep(5);print(w,'verloren 5 s:',pg.evaluate(st));pg.evaluate("()=>clearInterval(BR)")
   for i in range(6):pg.evaluate("i=>{G=i*2}",i);time.sleep(.12)
   time.sleep(1.5);print('  Brett gekippt 10° (eine Achse):',pg.evaluate(st));pg.evaluate("()=>{G=0;B=10}");time.sleep(1.5);print('  Brett gekippt 10° (andere Achse):',pg.evaluate(st));pg.evaluate("()=>{B=0}");time.sleep(1)
   for i in range(10):pg.evaluate("i=>{A=(i+1)*9}",i);time.sleep(.08)
   time.sleep(.8);print('  Brett 90° gedreht:',pg.evaluate(st));pg.evaluate("()=>{A=0}");time.sleep(1.5)
   pg.evaluate("()=>{LL=KOERPER(.33);S.v=.5;window.BR=setInterval(()=>{S.v=Math.min(S.v,1)},20)}");time.sleep(6);print('  wirklich daneben, Brett ruhig:',pg.evaluate(st));pg.evaluate("()=>clearInterval(BR)")
   for i in range(4):pg.evaluate("i=>{A=(i+1)*22}",i);time.sleep(.06)
   time.sleep(.5);print('  Brett kräftig gedreht:',pg.evaluate(st),pg.evaluate("()=>JSON.stringify({g:performance.now()-BRET.g,w:BRET.w,fk:S.fussKam,be:S.be})"))
  b.close()
finally: srv.terminate()

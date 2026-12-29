# Sensor-Hinweis und Kamera-Wächter im Browser: wache10.py <ordner> <bild>
import subprocess,time,sys
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8823'],cwd=sys.argv[1],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']);c=b.new_context(viewport={'width':844,'height':390},has_touch=True,is_mobile=True,permissions=['camera']);pg=c.new_page();pg.set_default_timeout(120000);pg.on('pageerror',lambda e:print('FEHLER',str(e)[:300]))
  pg.goto('http://localhost:8823/kantenfuchs10/');pg.wait_for_function('window.R3&&R3.ok&&R3.skel',polling=300)
  sb="getComputedStyle(document.getElementById('sensb')).display"
  pg.evaluate("()=>{CFG.hand=0;CFG.kam=0;weltStart('ostadt');start(0)}");time.sleep(5);print('ohne Sensoren, Hinweis:',pg.evaluate(sb));pg.screenshot(path=sys.argv[2])
  pg.evaluate("()=>{setInterval(()=>dispatchEvent(new DeviceOrientationEvent('deviceorientation',{alpha:1,beta:2,gamma:3})),50)}");time.sleep(1.5);print('mit Sensoren, Hinweis:',pg.evaluate(sb))
  print(pg.evaluate("""async()=>{KAM.an=1;CFG.kam=1;const v=document.createElement('video');v.muted=true;v.playsInline=true;v.srcObject=await navigator.mediaDevices.getUserMedia({video:true});document.body.append(v);await v.play();KAM.an=1;KAM.ok=1;KAM.v=v;KAM.pl={detectForVideo(){return{landmarks:[]}}};await new Promise(r=>setTimeout(r,2500));const a='läuft, schwarz: '+(KAM.schwarz||0);v.srcObject.getTracks()[0].stop();await new Promise(r=>setTimeout(r,3500));const h=KAM.hn||0;await new Promise(r=>setTimeout(r,4000));return a+' | Kamera gestoppt, neu geholt: '+h+'x | danach schwarz: '+(KAM.schwarz||0)+', Spur '+v.srcObject.getTracks()[0].readyState+', Tempo '+S.v.toFixed(1)}"""))
  b.close()
finally: srv.terminate()

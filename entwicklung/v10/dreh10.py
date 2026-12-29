# Prüft im Browser: Rückrechnung der gedrehten Kamerabilder, dann alle Welten kurz starten
import subprocess,time,sys
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8806'],cwd=sys.argv[1],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);pg=b.new_page(viewport={'width':844,'height':390});pg.set_default_timeout(150000);pg.on('pageerror',lambda e:print('FEHLER',str(e)[:300]))
  pg.goto('http://localhost:8806/kantenfuchs10/');pg.wait_for_function('window.R3&&R3.ok&&R3.skel',polling=300)
  print(pg.evaluate("""()=>{const c=document.createElement('canvas');c.width=480;c.height=360;const x=c.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,480,360);x.fillStyle='#fff';x.fillRect(115,85,10,10);KAM.v=c;const r=[];
   KAM.pl={detectForVideo(v){const d=v.getContext('2d').getImageData(0,0,v.width,v.height).data;let sx=0,sy=0,n=0;for(let i=0;i<d.length;i+=4)if(d[i]>200){const k=i/4;sx+=k%v.width;sy+=Math.floor(k/v.width);n++}return{landmarks:[Array.from({length:33},()=>({x:(sx/n+.5)/v.width,y:(sy/n+.5)/v.height,visibility:.9}))]}}};
   for(let i=0;i<4;i++){KAM.rot=i;KAM.rs=0;const l=kamPose(i)[0];r.push(i*90+'°: '+l.x.toFixed(3)+' / '+l.y.toFixed(3))}KAM.rot=0;KAM.pl=null;KAM.v=null;return 'Soll 0.250 / 0.250 → '+r.join(', ')}"""))
  for w in 'schnee ostadt ogross osee laax oinsel omx omx2 ohalle okar oshred oflug osurf1 obeton'.split():
   print(w,pg.evaluate("w=>{try{S=null;CFG.hand=0;CFG.kam=0;weltStart(w);start(0);return WE}catch(e){return 'gibt es nicht: '+e.message}}",w));time.sleep(3)
  b.close()
finally: srv.terminate()

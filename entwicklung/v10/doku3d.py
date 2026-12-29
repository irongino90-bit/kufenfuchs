# Bilder für die PowerPoint-Dokumentation: python3 doku3d.py <ausgabeordner> <bild für den Fernseher>
import subprocess,time,sys,json,shutil,base64
from playwright.sync_api import sync_playwright
out,tv=sys.argv[1:3]
srv=subprocess.Popen(['python3','-m','http.server','8785'],cwd='/home/claude/kufenfuchs',stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7)
J=[('aufbau','x',1500,1100)]+[('winkel',p,900,700) for p in ('seit','nose','quer')]+[(a,p,800,800) for a in ('unten','seite') for p in ('ruhe','grab','push','tief','weg')]+[('unten',p,800,800) for p in ('pushF','grabv','lehnZ','lehnF','nose','einfuss')]
P={}
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
  for a,q,w,h in J:
   pg=b.new_page(viewport={'width':w,'height':h});pg.on('pageerror',lambda e:print('ERR',str(e)[:400]));pg.on('console',lambda m:print('LOG',m.text[:200]) if m.type=='error' else None)
   pg.route('**/tmpbild.png',lambda r:r.fulfill(path=tv))
   pg.goto('http://localhost:8785/entwicklung/v10/doku3d.html');pg.wait_for_function('window.BEREIT',timeout=60000)
   P[a+'_'+q]=pg.evaluate("async a=>await bild(...a)",[a,q,w,h]);d=pg.evaluate("document.getElementById('c').toDataURL('image/png')");open(f'{out}/{a}_{q}.png','wb').write(base64.b64decode(d.split(',')[1]));pg.close()
  b.close()
finally: srv.terminate()
json.dump(P,open(out+'/punkte.json','w'));print(P['unten_ruhe'],P['aufbau_x'])

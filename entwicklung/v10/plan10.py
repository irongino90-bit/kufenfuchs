# Grundrisse aller Welten: öffnet das Spiel, ruft je Welt die Karte aus dem Pausenmenü auf und speichert sie als Bild
import subprocess,time,sys,json,base64
from playwright.sync_api import sync_playwright
out=sys.argv[1];nur=sys.argv[2].split(',') if len(sys.argv)>2 else None
srv=subprocess.Popen(['python3','-m','http.server','8776'],cwd='/home/claude/kufenfuchs',stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);pg=b.new_page(viewport={'width':1140,'height':1250});pg.set_default_timeout(240000)
  pg.on('pageerror',lambda e:print('ERR',str(e)[:300]))
  pg.goto('http://localhost:8776/kantenfuchs10/');pg.wait_for_function('window.R3&&R3.ok&&R3.skel',timeout=90000,polling=300);time.sleep(1)
  L=pg.evaluate("Object.entries(SPORTW).flatMap(([s,l])=>l.map(w=>[s,w,PARKS[w]?PARKS[w].name:w]))")
  info=[]
  for sp,w,nm in L:
    if nur and w not in nur:continue
    try:
      r=pg.evaluate("(w)=>{weltStart(w);start(0);mode='pause';karteAuf('pausem');const c=$('kc');return [c.toDataURL('image/png'),BERG.len,BERG.rand,OFFEN.an?OFFEN.W.grenze:null,OFFEN.an?[OFFEN.px,OFFEN.pd]:[S.x,S.d],((PARKS[w]&&PARKS[w].ev)||EVENTS).length,KARTEN.w,KARTEN.h]}",w)
    except Exception as e:
      print('FEHLER',w,str(e)[:200]);continue
    open('%s%s.png'%(out,w),'wb').write(base64.b64decode(r[0].split(',')[1]));info.append([sp,w,nm]+r[1:]);print(sp,w,nm,r[1:])
  json.dump(info,open(out+'info.json','w'),ensure_ascii=False)
finally:srv.terminate()

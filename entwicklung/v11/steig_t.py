# Variante 11, Runde 70: absteigen, Gleitschirm landen und weiterfahren. Aufruf: python3 steig_t.py <Ordner des Repos>
import subprocess,time,sys
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8944'],cwd=sys.argv[1],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7);F=[];E=[]
def ok(b,*t):
 print('ok ' if b else 'FEHLER',*t);b or F.append(1)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page(viewport={'width':844,'height':390});g.set_default_timeout(150000);g.on('pageerror',lambda m:E.append(str(m)[:300]+(m.stack or '')[:300]));g.on('console',lambda m:m.type=='error' and 'Failed to load' not in m.text and E.append(m.text[:300]))
  g.goto('http://localhost:8944/kantenfuchs11/');g.wait_for_function('window.R3&&R3.ok&&window.FLUG',polling=300);g.wait_for_timeout(900)
  g.evaluate("""()=>{window.TEST=1;CFG.hand=2;CFG.tv=0;KB.an=0;RIDER.d.bmx=0;window.auf=(w,i)=>{keyTilt=0;HAND.jx=HAND.jy=0;weltStart(w);start(i||0);document.querySelectorAll('.ov.on').forEach(e=>e.classList.remove('on'));let n=0;while(S.count>0&&n++<900)upd(1/60);S.safe=0};window.lauf=(n,f)=>{for(let i=0;i<n&&mode==='play';i++){f&&f(i);upd(1/60);if(i%30===29)draw(1/60)}if(n>5)draw(1/60)}}""")
  bild=lambda n:(g.evaluate("S.safe=0;draw(1/60)"),g.screenshot(path='/tmp/s/'+n+'.png'))
  for w in ('orunca','omx'):
   g.evaluate("w=>{auf(w);lauf(100)}",w);r=g.evaluate("(()=>{const a=RADL.ab();HAND.jy=1;lauf(150);HAND.jy=0;return[a,RADL.steht(),S.v]})()");ok(not r[0] and r[1] and r[2]==0,w+': fahrend kein Absteigen, nach dem Bremsen schon',r)
   g.wait_for_timeout(250);r=g.evaluate("[...document.querySelectorAll('#beinui button.da')].map(b=>b.textContent)");ok(r==['Absteigen'],'Knopf heisst Absteigen',r)
   g.evaluate("FUSS.knopfGeh();lauf(10)");x=g.evaluate("[OFFEN.px,OFFEN.pd,S.zuFuss]");ok(x[2]==1,'zu Fuss');bild('st_'+w+'0');g.evaluate("HAND.jy=-.6;HAND.jx=.25;lauf(150);HAND.jy=HAND.jx=0;lauf(20)")
   y=g.evaluate("[OFFEN.px,OFFEN.pd,RADL.weit(),S.v]");ok(y[2]>2.5 and y[2]<14,'er läuft vom Rad weg',y);bild('st_'+w+'1')
   g.wait_for_timeout(250);r=g.evaluate("[...document.querySelectorAll('#beinui button.da')].map(b=>b.textContent)");ok(r==['Aufsteigen'],'Knopf heisst Aufsteigen',r)
   r=g.evaluate("(()=>{FUSS.knopfGeh();const a=[S.zuFuss,S.mxS,S.v];lauf(60);a.push(S.v);HAND.jy=-1;lauf(150);HAND.jy=0;a.push(S.v,mode);return a})()");ok(r[0]==0 and r[3]==0 and r[4]>1.5,'steigt auf, steht, fährt wieder',r);bild('st_'+w+'2')
  # Fliegen: Schräglage und Kurve gehören zusammen
  g.evaluate("auf('olaaxf',0)");ok(g.evaluate("OFFEN.W.flieg===1&&S.fl!==null"),'fliegt')
  r=g.evaluate("(()=>{lauf(60);const h=OFFEN.th;let a=OFFEN.th;lauf(120,i=>{keyTilt=.7;if(i===90)a=OFFEN.th});const w=(OFFEN.th-a)/.5;return[w,S.fl.b,S.fl.v,9.81*Math.tan(S.fl.b*FLUG.T)/S.fl.v,R3.dbg().r[2]]})()");ok(abs(r[0]-r[3])<.12 and abs(r[4])>.35,'Kurve passt zur Schräglage, im Bild sichtbar',r);bild('st_flug');g.evaluate("keyTilt=0")
  r=g.evaluate("(()=>{lauf(90,()=>{HAND.jy=-.7});let m=-9;const y=[];lauf(60,()=>{HAND.jy=.8;y.push(S.y)});HAND.jy=0;for(let i=1;i<y.length;i++)m=Math.max(m,(y[i]-y[i-1])*60);return[m,S.fl.v]})()");ok(r[0]>-.4,'Bremsen fängt ab',r)
  # landen mit Board und weiterfahren
  r=g.evaluate("(()=>{let n=0;while(S.fl&&n++<900){S.y=surf(S.x,S.d)+.45;S.fl.vy=-1;lauf(1)};const a=[S.landet,mode,OFFEN.W.flieg,S.v,S.air];const x=OFFEN.px,d=OFFEN.pd;lauf(150);return a.concat([Math.hypot(OFFEN.px-x,OFFEN.pd-d),mode,S.zuFuss||0])})()");ok(r[0]==1 and r[1]=='play' and r[2]==0 and r[3]>5 and r[5]>8 and not r[7],'landet und fährt mit dem Board weiter',r);bild('st_board')
  r=g.evaluate("(()=>{let k=0;for(let i=0;i<1500&&!k&&mode==='play';i++){lauf(1);k=FLUG.kann()}const a=FLUG.los();lauf(60);return[k,a,OFFEN.W.flieg,S.fl&&S.fl.hg,mode]})()");ok(r[0] and r[1] and r[2]==1 and (r[3] or 0)>2,'hebt am Hang wieder ab',r);bild('st_ab')
  # ohne Board
  r=g.evaluate("(()=>{CFG.gbrd=0;auf('olaaxf',0);lauf(30);let n=0;while(S.fl&&n++<900){S.y=surf(S.x,S.d)+.45;S.fl.vy=-1;lauf(1)};lauf(60);const a=[S.landet,S.zuFuss,mode];CFG.gbrd=1;return a})()");ok(r==[1,1,'play'],'ohne Board landet er zu Fuss',r);bild('st_fuss')
  r=g.evaluate("(()=>{auf('oflug',0);lauf(30);let n=0;while(S.fl&&n++<900){S.y=surf(S.x,S.d)+.45;S.fl.vy=-1;lauf(1)};lauf(60);const a=[S.landet,S.zuFuss,mode];start(0);a.push(OFFEN.W.flieg,S.landet||0);return a})()");ok(r[:3]==[1,1,'play'] and r[3]==1 and r[4]==0,'im Sommer zu Fuss, Neustart fliegt wieder',r)
  r=g.evaluate("(()=>{auf('olaaxf',0);lauf(30);let n=0;while(S.fl&&n++<900){S.y=surf(S.x,S.d)+.45;S.fl.vy=-1;lauf(1)};lauf(30);fertig();return[mode,!!document.querySelector('#epl canvas')]})()");ok(r[0]=='end','Schluss mit Bericht',r)
  ok(not E,'keine Fehler',E[:3]);b.close()
finally:srv.terminate()
print('alles gut' if not F else str(len(F))+' Fehler')

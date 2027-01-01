# Variante 11, Runde 78: in den Laden hineingehen. Aufruf: python3 ladn_t.py <Ordner des Repos>
import subprocess,time,sys
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8879'],cwd=sys.argv[1],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7);f=0
def ok(b,*t):
    global f;print('ok ' if b else 'FEHLER',*t);f+=not b
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page(viewport={'width':844,'height':390});g.set_default_timeout(150000);E=[];g.on('pageerror',lambda m:E.append(str(m)[:300]))
  g.goto('http://localhost:8879/kantenfuchs11/');g.wait_for_function('window.R3&&R3.ok&&document.getElementById("kassm")',polling=300);J=g.evaluate
  J("()=>{window.TEST=1;CFG.hand=2;CFG.tv=0;KB.an=0}")
  for w in ('oerli','laax'):
   J("w=>{S=null;weltStart(w);start(0);S.count=0;S.safe=0;document.querySelectorAll('.ov.on').forEach(e=>e.classList.remove('on'));mode='play';const q=LADN.lage();LADN.stell(S,4,.3,Math.atan2(-q.nx,-q.nd));S.v=.4}",w);time.sleep(.7)
   ok(J("document.getElementById('shopb').style.display")=='block',w,'Knopf «In den Laden»')
   ok(J("()=>{let n=0;const c=crash;S.v=6;const q=LADN.Q;let m='';const c0=window.toast;for(let i=0;i<120;i++){S.v=Math.max(S.v,5);upd(1/60);if(S.fall||mode==='fall'){n=1;break}}return n}"),w,'auf dem Brett ist die Front fest')
   J("()=>{start(0);S.count=0;S.safe=0;document.querySelectorAll('.ov.on').forEach(e=>e.classList.remove('on'));mode='play';const q=LADN.lage();LADN.stell(S,4,.3,Math.atan2(-q.nx,-q.nd));S.v=.4}");time.sleep(.5)
   J("()=>document.getElementById('shopb').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,cancelable:true}))")
   ok(J("()=>LADN.drin()&&S.zuFuss===1&&mode==='play'"),w,'drin und zu Fuss')
   z=J("()=>{let weg=0,n=0;const R=(()=>{let a=7;return()=>(a=a*16807%2147483647)/2147483647})();for(let i=0;i<2400;i++){if(i%40===0)OFFEN.rot((R()-.5)*3,S);S.v=S.wv=1.8;upd(1/60);const q=LADN.lok(OFFEN.px,OFFEN.pd);if(q[0]>.4){LADN.rein();continue}if(!LADN.frei(q[0],q[1]))weg++;if(Math.abs(S.y-LADN.Q.y)>.05&&q[0]<-.3)n++;if(S.fall)weg+=100}return[weg,n,mode]}")
   ok(z[0]==0 and z[1]==0 and z[2]=='play',w,'40 Sekunden kreuz und quer: nie in Wand oder Möbel, Boden eben',z)
   for u,v,t in ((-6.2,-.45,'Zur Kasse'),(-8.5,.9,'In die Umkleide'),(-2.3,.35,'Brett aussuchen'),(-.9,0,'Hinaus')):
    J("([u,v])=>{LADN.stell(S,u,v);S.v=S.wv=0}",[u,v]);time.sleep(.35);ok(J("document.getElementById('ladb').style.display+document.getElementById('ladb').textContent")=='block'+t,w,t)
    J("()=>document.getElementById('ladb').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,cancelable:true}))");time.sleep(.3)
    if t=='Zur Kasse':ok(J("()=>document.getElementById('kassm').classList.contains('on')&&document.querySelectorAll('#kassm .po').length>1&&document.querySelector('#kassm a').href.includes('labor9.ch')"),w,'Kasse offen');g.screenshot(path='/tmp/s/kasse.png')
    elif t=='Hinaus':ok(J("()=>!LADN.drin()&&LADN.lok(OFFEN.px,OFFEN.pd)[0]>1"),w,'draussen');continue
    else:ok(J("()=>document.getElementById('riderm').classList.contains('on')"),w,'Mein Rider offen')
    J("()=>{document.querySelectorAll('.ov.on').forEach(e=>e.classList.remove('on'));mode='play'}")
   ok(J("()=>{FUSS.auf();for(let i=0;i<150;i++)upd(1/60);return !S.zuFuss&&mode==='play'}"),w,'wieder aufs Brett')
  J("()=>{S=null;weltStart('ostadt');start(0);S.count=0;mode='play'}");ok(J("()=>!LADN.lage()&&!LADN.rein()&&!LADN.drin()"),'anderswo kein Laden')
  ok(not E,'keine Fehler',E);print('alles gut' if not f else f'{f} Fehler');b.close()
finally:srv.terminate()

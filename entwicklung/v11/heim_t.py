# Variante 11, Runde 86: Daheim. Aufruf: python3 heim_t.py <Ordner des Repos>
import subprocess,time,sys
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8886'],cwd=sys.argv[1],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7);f=0
def ok(b,*t):
    global f;print('ok ' if b else 'FEHLER',*t);f+=not b
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page(viewport={'width':844,'height':390});g.set_default_timeout(150000);E=[];g.on('pageerror',lambda m:E.append(str(m)[:300]))
  g.goto('http://localhost:8886/kantenfuchs11/');g.wait_for_function('window.R3&&R3.ok&&document.getElementById("heimm")',polling=300);J=g.evaluate
  J("()=>{window.TEST=1;CFG.hand=2;CFG.tv=0;KB.an=0;REISE.art=0;localStorage.removeItem('kf11_heim');HEIM.lade()}")
  T="n=>document.getElementById(n).dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,cancelable:true}))"
  J("()=>document.getElementById('spotb').click()");time.sleep(.4)
  ok(J("()=>{const a=document.getElementById('heimb'),b=document.getElementById('shopk');return !!a&&!!b&&a.offsetWidth>60&&a.getBoundingClientRect().top<250}"),'Knöpfe «Daheim» und «Shop» oben auf der Karte');g.screenshot(path='/tmp/s/heimk.png')
  J("()=>document.getElementById('heimb').click()");time.sleep(2)
  J("()=>{document.querySelectorAll('.ov.on').forEach(e=>e.classList.remove('on'));mode='play';S.count=0}")
  ok(J("()=>WE==='oheim'&&S.zuFuss===1&&LADN.drin()"),'Daheim, zu Fuss');
  ok(J("()=>{for(const k in HEIM.M){const m=HEIM.M[k],h=HEIM.halb(k);if(HEIM.DING[k][6])continue;for(const o in HEIM.M){if(o<=k||HEIM.DING[o][6])continue;const q=HEIM.M[o],g=HEIM.halb(o);if(Math.abs(q[0]-m[0])<h[0]+g[0]-.03&&Math.abs(q[1]-m[1])<h[1]+g[1]-.03)return k+' in '+o}if(Math.abs(m[0])+h[0]>HEIM.X+.03||m[1]-h[1]<0||m[1]+h[1]>HEIM.D+.03)return k+' in der Wand'}return ''}")=='','Möbel stehen frei')
  z=J("()=>{let weg=0,n=0;const R=(()=>{let a=7;return()=>(a=a*16807%2147483647)/2147483647})();for(let i=0;i<3600;i++){if(i%40===0)OFFEN.rot((R()-.5)*3,S);S.v=S.wv=1.8;upd(1/60);if(!HEIM.frei(-OFFEN.pd,OFFEN.px))weg++;if(Math.abs(S.y)>.05)n++;if(S.fall||!S.zuFuss)weg+=100}return[weg,n,mode]}")
  ok(z[0]==0 and z[1]==0 and z[2]=='play','eine Minute kreuz und quer: nie in Wand oder Möbel, immer zu Fuss',z)
  for x,d,t in ((0,1,'Losfahren'),(-4.9,2.5,'Brett aussuchen'),(4.3,6.5,'Vitrine ansehen'),(-4.3,6.3,'Farben wählen'),(.8,9.1,'Tagebuch ansehen')):
   J("([x,d])=>{LADN.stell(S,-d,x);S.v=S.wv=0}",[x,d]);time.sleep(.4);ok(J("document.getElementById('ladb').style.display+document.getElementById('ladb').textContent")=='block'+t,t);J(T,'ladb');time.sleep(.4)
   w={'Losfahren':'spotm','Brett aussuchen':'riderm','Vitrine ansehen':'titelm','Farben wählen':'heimm','Tagebuch ansehen':'tagem'}[t];ok(J("w=>document.getElementById(w).classList.contains('on')&&mode!=='play'",w),' öffnet',w)
   if t=='Farben wählen':g.screenshot(path='/tmp/s/heimf.png');J("()=>document.querySelectorAll('#heimm .re')[2].children[1].click()");ok(J("()=>HEIM.F.sofa===1&&JSON.parse(localStorage.getItem('kf11_heim')).f.sofa===1"),' Sofa umgefärbt und gemerkt')
   J("w=>{const z=document.querySelector('#'+w+' .zur');z.click()}",w);time.sleep(.3);ok(J("()=>WE==='oheim'&&(mode==='play'||document.getElementById('pausem').classList.contains('on'))"),' zurück in die Wohnung',J("mode"))
   J("()=>{document.querySelectorAll('.ov.on').forEach(e=>e.classList.remove('on'));mode='play'}")
  J("()=>{LADN.stell(S,-8.3,-2.9,-1.57);S.v=S.wv=0}");time.sleep(.4);ok(J("document.getElementById('heimv').textContent")=='Gleitschirm verschieben','Gleitschirm verschieben',J("document.getElementById('heimv').textContent"))
  J(T,'heimv');time.sleep(.3);ok(J("HEIM.g")=='schirm' and J("document.getElementById('ladb').textContent")=='Hier abstellen','aufgenommen')
  J("()=>{LADN.stell(S,-9.2,-3.4,0);for(let i=0;i<5;i++)upd(1/60)}");time.sleep(.3);J(T,'heimv');ok(J("HEIM.M.schirm[2]")==1,'gedreht');J(T,'ladb');ok(J("()=>HEIM.g===null&&Math.abs(JSON.parse(localStorage.getItem('kf11_heim')).m.schirm[1]-HEIM.M.schirm[1])<1e-9&&HEIM.M.schirm[1]>9.5"),'abgestellt und gemerkt',J("HEIM.M.schirm.join()"))
  ok(J("()=>{LADN.stell(S,-8.3,-2.3,0);HEIM.g='schirm';HEIM.M.schirm=[1.7,9.1,0];const r=HEIM.geht('schirm');HEIM.g=null;HEIM.lade();return r.includes('Sofa')}"),'nicht ins Sofa stellen')
  J("()=>{FUSS.auf();FUSS.knopfGeh()}");ok(J("S.zuFuss")==1,'bleibt zu Fuss')
  J("()=>{document.getElementById('spotb').click()}");time.sleep(.3);J("()=>document.getElementById('shopk').click()");time.sleep(1.5);J("()=>{document.querySelectorAll('.ov.on').forEach(e=>e.classList.remove('on'));mode='play'}");time.sleep(1.2);ok(J("()=>WE==='oerli'&&LADN.drin()&&!HEIM.an()"),'Shop: gleich im Laden in Erlinsbach')
  J("()=>{S=null;weltStart('ostadt');start(0);S.count=0;mode='play';for(let i=0;i<60;i++)upd(1/60)}");ok(J("()=>!LADN.drin()&&!S.zuFuss"),'anderswo wie bisher')
  ok(not E,'keine Fehler',E);print('alles gut' if not f else f'{f} Fehler');b.close()
finally:srv.terminate()

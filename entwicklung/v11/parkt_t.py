# Variante 11, Runde 61: Auto steht am Spot. Aufruf: python3 parkt_t.py <Ordner des Repos>
import subprocess,time,sys
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8873'],cwd=sys.argv[1],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7);F=[];E=[]
def ok(b,*t):
 print('ok ' if b else 'FEHLER',*t);b or F.append(1)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page(viewport={'width':844,'height':390});g.set_default_timeout(120000);g.on('pageerror',lambda m:E.append(str(m)[:300]))
  g.goto('http://localhost:8873/kantenfuchs11/');g.wait_for_function('window.R3&&R3.ok&&window.REISE&&window.PARKT',polling=300)
  oben="document.querySelector('.pin[data-id=%s]').dispatchEvent(new KeyboardEvent('keydown',{key:'Enter'}))"
  def karte(o):g.evaluate("menu()");g.wait_for_timeout(200);g.click('#spotb');g.evaluate(oben%o);g.wait_for_timeout(200)
  g.evaluate("window.TEST=1;CFG.hand=2;REISE.art=0;REISE.hier='erli';PARKT.m=null")
  r=g.evaluate("""()=>{const o=[];for(const w in PARKT.P){if(w==='aare')continue;S=null;weltStart(w);start(0);S.count=0;const p=PARKT.P[w],W=OFFEN.W,n=Math.sin(p[2]),c=Math.cos(p[2]),y=W.Y(p[0],p[1]);let sp=0,wa=0;for(const a of [-2.4,0,2.4])for(const b of [-1,1]){const X=p[0]+n*a+c*b,D=p[1]+c*a-n*b;sp=Math.max(sp,Math.abs(W.Y(X,D)-y))}const nah=[...OBJ,...(W.moebel||[])].filter(b=>Math.hypot(b.x-p[0],b.d-p[1])<2.2+(b.t==='bau'?b.b/2:0)).map(b=>b.t||b.m),st=EVENTS.map((e,i)=>{start(i);return Math.hypot(OFFEN.px-p[0],OFFEN.pd-p[1])});o.push([w,+sp.toFixed(2),nah.join(),Math.round(Math.min(...st)),PARKT.hier()===null])}return o}""")
  for q in r:ok(q[1]<.5 and not q[2] and q[3]>9 and q[4],'Standplatz eben und frei, ohne Auto leer',q)
  sk='#spotm .lv button >> nth=%d'
  g.evaluate("window.TEST=0;PACK.an=1;REISE.art=2;REISE.hier='erli'");karte('laax');g.click(sk%0);g.wait_for_timeout(300);g.click('#packm .al');g.wait_for_timeout(200);g.click('#packm .los');g.wait_for_timeout(300);g.evaluate("REISE.ende()");g.wait_for_timeout(600)
  ok(g.evaluate("WE==='laax'&&PARKT.m.o==='laax'&&PARKT.m.a===2&&PARKT.m.l.length===5&&!!PARKT.hier()&&!FAHR.nah()"),'in Laax steht der Pickup mit Ladung',g.evaluate("JSON.stringify([WE,PARKT.m.o,PARKT.m.a,PARKT.m.l&&PARKT.m.l.map(q=>q.art)])"))
  HIN="""([a,v])=>{const p=PARKT.hier(),s=S,O=OFFEN,x=p[0]+Math.cos(p[2])*a,d=p[1]-Math.sin(p[2])*a,th=p[2]-Math.PI/2;O.setz(th,x-(s.x*Math.cos(th)+s.d*Math.sin(th)),d-(-s.x*Math.sin(th)+s.d*Math.cos(th)));O.px=x;O.pd=d;O.lp=[x,d];O.ly=undefined;s.y=surf(s.x,s.d);s.v=s.v2=v;s.vx=0;s.count=0;s.air=false;s.fall=null;s.safe=0;s.be=null;mode='play'}"""
  g.evaluate("window.TEST=1");g.evaluate(HIN,[2.9,.5]);ok(g.evaluate("PARKT.nah()&&FAHR.nah()"),'daneben: Knopf');g.wait_for_timeout(700);ok(g.inner_text('#autob')=='Weiterfahren' and g.is_visible('#autob'),'«Weiterfahren» steht da')
  ok(g.evaluate("FAHR.ein()&&mode==='pause'&&document.getElementById('spotm').classList.contains('on')"),'Karte offen');g.click('#spotm .zur');g.wait_for_timeout(200);ok(g.evaluate("mode==='play'&&WE==='laax'&&!FAHR.fern&&!FAHR.an"),'Zurück: weiter in Laax')
  g.evaluate(HIN,[2.9,.5]);g.evaluate("REISE.art=0;PACK.an=0;FAHR.ein()");g.evaluate("document.querySelector('.pin[data-id=bipp]').dispatchEvent(new KeyboardEvent('keydown',{key:'Enter'}))");g.click(sk%0);ok(g.evaluate("REISE.an&&REISE.art===2"),'fährt mit dem Pickup weiter, auch bei «direkt»');g.evaluate("REISE.ende()");g.wait_for_timeout(600)
  ok(g.evaluate("WE==='obipp'&&REISE.art===0&&PARKT.m.o==='bipp'&&PARKT.m.l.length===5&&mode!=='menu'"),'in Niederbipp, Ladung noch drauf, Wahl unverändert',g.evaluate("[WE,REISE.art,PARKT.m.o,mode].join()"))
  r=g.evaluate("""([H])=>{const f=eval(H);f([4.5,6]);let n=0;for(;n<120&&!S.fall;n++){S.v=S.v2=6;upd(1/60)}const a=!!S.fall;f([1.6,1]);for(let i=0;i<40;i++)upd(1/60);const p=PARKT.hier(),X=OFFEN.px-p[0],D=OFFEN.pd-p[1];return[a,Math.abs(X*Math.cos(p[2])-D*Math.sin(p[2]))]}""",[HIN]);ok(r[0],'schnell hinein: Sturz',r)
  g.evaluate("S=null;weltStart('laax');start(0)");ok(g.evaluate("PARKT.hier()===null"),'in Laax steht es jetzt nicht mehr')
  g.evaluate("REISE.hier='bipp';REISE.art=1;menu()");g.evaluate("REISE.start('bipp','aarau',REISE.weg('bipp','aarau'),'Skateboard',()=>{S=null;weltStart('obeton');start(0)});REISE.ende()");ok(g.evaluate("!!PARKT.hier()&&PARKT.m.a===1"),'in der Betonoase mit dem Bus')
  g.evaluate("S=null;weltStart('oaarau');start(2);S.count=0;TUER.rein('obeton')");ok(g.evaluate("WE==='obeton'&&PARKT.hier()===null"),'zu Fuss aus Aarau: dort steht keins');g.evaluate("TUER.raus()");ok(g.evaluate("WE==='oaarau'&&FAHR.art()===1&&FAHR.ok()"),'in Aarau wie bisher')
  g.evaluate("()=>{PARKT.m={o:'aarau',a:1,l:PACK.dinge('aarau',PACK.basis('aarau')).map(d=>({art:d.w[0].art,n:d.w[0].n,b:d.w[0].b,id:d.id}))};S=null;weltStart('aare');start(EVENTS.findIndex(e=>e.id==='bhome'));S.count=0;mode='play';for(let i=0;i<20;i++)upd(1/60);window.FOTOK={a:0,e:0,r:6,dr:{x:15,d:2880,y:bergY(26.5,2889.5)+3.2,a:Math.atan2(11.5,9.5),pi:-.14,ro:0}}}")
  g.evaluate("async()=>{for(let i=0;i<25;i++){R3.render(S,fox3());await new Promise(r=>setTimeout(r,200))}}");g.screenshot(path='/tmp/s/pk_home.png');ok(g.evaluate("!!PARKT.hier()&&!FAHR.nah()&&!S.fall&&Math.abs(bergY(24.5,2889.5)-bergY(28.5,2889.5))<.3&&!OBJ.some(o=>o.t!=='geo'&&Math.hypot(o.x-26.5,o.d-2889.5)<4)"),'am Homespot auf der Strasse')
  g.evaluate("window.FOTOK=null;PARKT.m={o:'laax',a:2,l:null};S=null;weltStart('orunca');start(4);S.count=0;mode='play';SOMB.setz(OFFEN.W.LG-70,6)");r=g.evaluate("(()=>{let n=0,k=0;for(;n<1500&&!FAHR.nah();n++)upd(1/60);const a=FAHR.nah();for(let i=0;i<240;i++){upd(1/60);if(FAHR.nah())k++;if(S.fall)return'Sturz'}return[a,n,k]})()");ok(r!='Sturz' and r[0] and r[2]>60,'Flims: am Ziel Knopf, kein Zusammenstoss',r)
  g.evaluate("window.TEST=0");karte('laax');ok(g.evaluate("[...document.querySelectorAll('.weblk a')].length===2&&[...document.querySelectorAll('.weblk a')].every(a=>a.href.startsWith('https://')&&a.target==='_blank'&&a.getBoundingClientRect().height>=43.5)"),'Webcams im Spot-Bericht');g.evaluate("document.querySelector('.weblk').scrollIntoView({block:'center'})");g.screenshot(path='/tmp/s/pk_web.png')
  g.reload();g.wait_for_function('window.PARKT&&window.R3&&R3.ok',polling=300);ok(g.evaluate("PARKT.m&&PARKT.m.o==='aarau'"),'bleibt gespeichert')
  g.evaluate("CFG.hand=2;S=null;weltStart('schnee');start(0);S.count=0;mode='play'");g.wait_for_timeout(700);ok(g.evaluate("PARKT.nah()===false&&!FAHR.nah()"),'alte Welten: kein Auto, kein Fehler')
  ok(not E,'keine Fehler',E[:2]);b.close()
finally:srv.terminate()
print('alles gut' if not F else str(len(F))+' Fehler')

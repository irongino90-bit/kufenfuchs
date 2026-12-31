# Variante 11, Runde 69: Fahrwerk. Lenken über die Achsen, Neigung im Bild, Anhalten mit Velo und Töff, Auto. Aufruf: python3 fahrw_t.py <Ordner des Repos>
import subprocess,time,sys
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8943'],cwd=sys.argv[1],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7);F=[];E=[]
def ok(b,*t):
 print('ok ' if b else 'FEHLER',*t);b or F.append(1)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page(viewport={'width':844,'height':390});g.set_default_timeout(150000);g.on('pageerror',lambda m:E.append(str(m)[:300]))
  g.goto('http://localhost:8943/kantenfuchs11/');g.wait_for_function('window.R3&&R3.ok&&window.FW',polling=300);g.wait_for_timeout(900)
  g.evaluate("""()=>{window.TEST=1;CFG.hand=2;CFG.tv=0;KB.an=0;RIDER.d.bmx=0;
   window.auf=(w,bm)=>{RIDER.d.bmx=bm||0;keyTilt=0;HAND.jx=HAND.jy=0;weltStart(w);start(0);S.count=0;S.safe=9;OBJ.length&&(OFFEN.um=null);for(let i=0;i<20;i++){S.v=2;upd(1/60)}};
   // Bogen auf ebenem Platz: Radius, Seitenkraft, Zeit bis zum Bogen, Neigung im Bild
   window.bogen=(v,k,n=70)=>{const th0=OFFEN.th;let th=th0,W=[],roll=0;S.fwK=0;S.sa=0;for(let i=0;i<n;i++){S.v=v;S.safe=9;S.brk=1;OFFEN.nah=[];OFFEN.um=[];OFFEN.umT=S.t+9;keyTilt=k;upd(1/60);draw(1/60);let d=OFFEN.th-th;d-=Math.round(d/6.2832)*6.2832;W.push(d*60);th=OFFEN.th}keyTilt=0;const e=W.slice(-15).reduce((a,b)=>a+b,0)/15,t=W.findIndex(w=>w/e>.9)/60;return{w:e,r:S.v2/Math.abs(e),g:Math.abs(e)*S.v2/9.81,t,roll:R3.dbg().r[2],mode}}}""")
  g.evaluate("auf('ostadt')");L=g.evaluate("bogen(2.5,.9)");S=g.evaluate("(auf('ostadt'),bogen(8,.9,50))");Z=g.evaluate("(auf('ostadt'),bogen(6,.25,50))");ok(1.6<L['r']<3.6,'langsam enger Bogen',L);ok(.55<S['g']<.85 and S['r']>2*L['r'],'schnell weiter Bogen, Seitenkraft begrenzt',S);ok(S['t']<.45 and L['t']<.45,'liegt rasch im Bogen');ok(.03<Z['g']<S['g']*.6,'wenig Kippen, wenig Bogen',Z);ok(.25<abs(S['roll'])<.75,'Fahrer liegt im Bogen',S['roll'])
  R=g.evaluate("(auf('ostadt'),bogen(6,-.9,50))");ok(R['w']*S['w']<0 and R['roll']*S['roll']<0,'andere Seite gleich',R)
  B=g.evaluate("(auf('ostadt',1),bogen(8,.9,50))");ok(abs(B['roll'])>abs(S['roll']),'BMX legt sich weiter hinein',B)
  # Nahbild
  for bm in (0,1):
   g.evaluate("bm=>{auf('ostadt',bm);bogen(6,.9,45);keyTilt=.9;for(let i=0;i<4;i++){S.v=6;upd(1/60);draw(1/60)}document.querySelectorAll('.ov.on').forEach(e=>e.classList.remove('on'));mode='play';window.FOTOK={r:3.1,a:.35,e:.16};draw(1/60);draw(1/60)}",bm);g.screenshot(path='/tmp/s/fwn%d.png'%bm);g.evaluate("window.FOTOK=null;keyTilt=0")
  # Achsen folgen dem Boden einzeln
  r=g.evaluate("(()=>{auf('ostadt');const s0=window.surf0||surf;S.x+=0;let m=0;FW.achse(S,.2);const f=S.fwP;return f})()");ok(abs(r)<.05,'auf dem Platz liegt das Brett flach',r)
  # Velo und Töff: anhalten, stehen, weiter
  for w in ('orunca','omx'):
   r=g.evaluate("""w=>{auf(w);const o=[];for(let i=0;i<150;i++){upd(1/60)}o.push(S.v);HAND.jy=1;let n=0;while(S.v>0&&n++<400)upd(1/60);o.push(n/60,S.v2);for(let i=0;i<120;i++)upd(1/60);o.push(S.v);HAND.jy=0;for(let i=0;i<120;i++)upd(1/60);o.push(S.v);HAND.jy=-1;for(let i=0;i<120;i++)upd(1/60);HAND.jy=0;o.push(S.v,mode);return o}""",w);ok(r[0]>2 and r[1]<4 and r[3]==0 and r[4]<.3 and r[5]>1.5,w+': bremst bis zum Stand, bleibt stehen, fährt wieder',r)
  # wie bisher bleibt wählbar
  r=g.evaluate("(()=>{CFG.fahrw=0;auf('ostadt');const a=bogen(6,.9,50);CFG.fahrw=1;return[a.g,FW.an(),S.fwP]})()");ok(r[0]>.2,'«wie bisher» fährt noch',r)
  # Auto
  r=g.evaluate("""()=>{auf('oaarau');const f=FAHR;f.zu=()=>false;f.verkehr=()=>false;f.voraus=(k,E)=>E;f.an=1;const m=(neu,v,l)=>{CFG.fahrw=neu;f.k=0;f.lt=0;CFG.hand=2;const x=f.x,d=f.d,h=f.h;const K=[];for(let i=0;i<90;i++){f.v=v;HAND.jx=l;f.x=x;f.d=d;f.h=h;f.y=f.gy(x,d);f.upd(1/60);K.push(Math.tan(f.k)/2.75)}HAND.jx=0;const e=K[89];return[+(e*v*v/9.81).toFixed(2),K.findIndex(q=>q>.9*e)/60]};const o={};for(const v of [6,14])for(const l of [.25,.5,1])o[v+'/'+l]=[m(0,v,l),m(1,v,l)];CFG.fahrw=1;f.an=0;return o}""");print(r)
  ok(all(q[1][1]<q[0][1]*.7 for q in r.values()),'Auto spricht schneller an');ok(r['14/1'][1][0]<r['14/1'][0][0] and r['14/1'][1][0]<.75,'bei Tempo lenkt es weniger stark')
  ok(not E,'keine Fehler',E[:2]);b.close()
finally:srv.terminate()
print('alles gut' if not F else str(len(F))+' Fehler')

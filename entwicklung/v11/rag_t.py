# Variante 11, Runde 74: Stürze als Gliederpuppe. Aufruf: python3 rag_t.py <Ordner des Repos> [Bilder]
import subprocess,time,sys
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8948'],cwd=sys.argv[1],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7);F=[];E=[]
def ok(b,*t):
 print('ok ' if b else 'FEHLER',*t);b or F.append(1)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page(viewport={'width':844,'height':475});g.set_default_timeout(150000);g.on('pageerror',lambda m:E.append(str(m)[:300]));g.on('console',lambda m:m.type=='error' and 'favicon' not in m.text and E.append(m.text[:300]))
  g.goto('http://localhost:8948/kantenfuchs11/');g.wait_for_function('window.R3&&R3.ok&&window.RAG',polling=300);g.wait_for_timeout(900)
  g.evaluate("""()=>{window.TEST=1;CFG.hand=2;CFG.tv=0;KB.an=0;CFG.sturz=1;
   window.auf=(w,bm,ski)=>{RIDER.d.bmx=bm||0;RIDER.d.ski=ski||0;weltStart(w);start(0);S.count=0;document.querySelectorAll('.ov.on').forEach(e=>e.classList.remove('on'));mode='play';for(let i=0;i<70;i++){S.v=Math.max(S.v,5);S.safe=9;upd(1/60)}S.safe=0;draw(1/60);draw(1/60)};
   window.fall=(v,m,foto)=>{S.v=S.v2=v;S.safe=0;S.wobT=S.t+9;const a=[S.x,S.d];crash(m);const k=S.fall&&S.fall.kind;let n=0,nan=0,tief=0,ms=0,len=0;const h=[];while(mode==='fall'&&n++<900){const t=performance.now();fallUpd(1/60);ms=Math.max(ms,performance.now()-t);if(S.fall&&S.fall.P){const P=S.fall.P;for(const q of P)if(!isFinite(q))nan++;for(let i=0;i<10;i++)tief=Math.max(tief,surf(P[i*7],-P[i*7+2])-P[i*7+1])}if(n%40===0)draw(1/60)}const w=Math.hypot(S.x-a[0],S.d-a[1]);draw(1/60);return{k,s:+(n/60).toFixed(1),nan,tief:+tief.toFixed(2),ms:+ms.toFixed(1),w:+w.toFixed(1),mode,v:+S.v.toFixed(1)}}}""")
  g.evaluate("auf('oshred')");r=g.evaluate("fall(12,'Verkantet')");ok(r['k']=='rutsch' and r['mode']=='play','ohne Rapier der bisherige Sturz',r)
  ok(g.evaluate("(async()=>{await RAG.lade();return !!RAG.R})()"),'Rapier lädt')
  N=[('oshred',0,0,13,'Verkantet'),('laax',0,1,15,'Verkantet'),('ostadt',0,0,7,'Hängen geblieben'),('ostadt',1,0,8,'In die Hauswand'),('orunca',0,0,8,'In den Baum gefahren'),('omx',0,0,12,'Umgefallen')]
  for i,(w,bm,ski,v,m) in enumerate(N):
   g.evaluate("([a,b,c])=>auf(a,b,c)",[w,bm,ski]);r=g.evaluate("([v,m])=>fall(v,m)",[v,m]);ok(r['k']=='rag' and r['mode']=='play' and not r['nan'] and r['tief']<.35 and 1<r['s']<8 and r['w']<50,w,m,r)
   if len(sys.argv)>2:
    g.evaluate("([a,b,c])=>{auf(a,b,c);window.FOTOK={r:5,a:1.9,e:.22};draw(1/60)}",[w,bm,ski]);g.evaluate("([v,m])=>{S.v=S.v2=v;S.safe=0;S.wobT=S.t+9;crash(m);for(let i=0;i<46;i++)fallUpd(1/60);draw(1/60);draw(1/60)}",[v,m]);g.screenshot(path=f'{sys.argv[2]}/rag{i}.png');g.evaluate("window.FOTOK=null")
  r=g.evaluate("(()=>{auf('oshred');const o=[];for(let i=0;i<12;i++){const q=fall(6+i%9,i%3?'Verkantet':'In den Baum gefahren');o.push(q.k+q.mode+q.nan);for(let k=0;k<12;k++){S.safe=9;upd(1/60)}S.safe=0;draw(1/60)}return[new Set(o).size,o[0],RAG.w]})()");ok(r==[1,'ragplay0',None],'zwölf Stürze nacheinander, alles frei',r)
  r=g.evaluate("(()=>{auf('oshred');const M=R3.figur(),a=M.children.length;fall(10,'Verkantet');S.safe=0;for(let i=0;i<30;i++){upd(1/60);draw(1/60)}const q=R3.dbg();return[Math.hypot(...M.position.toArray())<.01,q.v!==undefined]})()");ok(r[0],'Figur danach wieder normal',r)
  g.evaluate("CFG.sturz=0;auf('oshred')");r=g.evaluate("fall(12,'Verkantet')");ok(r['k']=='rutsch','abschaltbar',r);g.evaluate("CFG.sturz=1")
  ok(not E,'keine Fehler',E[:3]);b.close()
finally:srv.terminate()
print('alles gut' if not F else str(len(F))+' Fehler')

# Variante 11, Runde 96: Laax im Sommer, ganzer Berg. Aufruf: python3 som_t.py <Ordner des Repos>
import subprocess,time,sys
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8893'],cwd=sys.argv[1],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7);F=[];E=[]
def ok(b,*t):
 print('ok ' if b else 'FEHLER',*t);b or F.append(1)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
  g=b.new_page(viewport={'width':844,'height':390});g.set_default_timeout(250000);g.on('pageerror',lambda m:E.append(str(m)[:300]));g.on('console',lambda m:m.type=='error' and 'favicon' not in m.text and E.append(m.text[:300]))
  g.goto('http://localhost:8893/kantenfuchs11/');g.wait_for_function('window.R3&&R3.ok&&window.BERGJ&&BERGJ.w',polling=300);g.wait_for_timeout(500);g.evaluate("window.TEST=1;CFG.hand=2")
  r=g.evaluate("""()=>{const t=performance.now();weltStart('osberg');const W=OFFEN.W;let n=0,m=0;for(let i=0;i<4000;i++){const x=(Math.random()*2-1)*2600,d=60+Math.random()*4100;if(SOMO.an(x,d))continue;n++;m=Math.max(m,Math.abs(W.Y(x,d)*2+995-SOMO.roh(x,d)))}let a=0,s=0;for(let i=0;i<40000;i++){const p=W.bahn(Math.random()*SOMO.LG),k=Math.random()*6.28,r=Math.random()*7,x=p[0]+Math.cos(k)*r,d=p[1]+Math.sin(k)*r;a=Math.max(a,Math.abs(W.Y(x+.05,d)-W.Y(x-.05,d)))}
   for(const o of OBJ)if(o.t==='baum'||o.t==='fels'||o.t==='kuh11'){const q=SOMO.an(o.x,o.d);if(q&&q[0]<q[5].hw+.9)s++}return[performance.now()-t|0,m,n,a,s,OBJ.length,SOMO.W.length,W.lifte.length]}""");ok(r[1]<4.5,'Höhen wie im Modell, Abweichung höchstens',round(r[1],1),'m');ok(r[3]<.9,'keine Absätze an den Wegen',round(r[3],2));ok(r[4]==0,'kein Baum, Fels oder Tier auf einem Weg',r[4]);ok(r[5]>15000 and r[6]>1000 and r[7]>=8,'Dinge, Wege, Bahnen',r)
  # alle Starts, auf den Wegen gesteuert
  r=g.evaluate("""()=>{const L=[];for(let v=0;v<5;v++){start(v);S.count=0;let f=0,w=0,n=0,st=0;const h0=OFFEN.W.muem();let u=SOMO.an(OFFEN.px,OFFEN.pd)[1];for(let i=0;i<60*45;i++){const q=SOMO.an(OFFEN.px,OFFEN.pd);if(q&&q[5].u1-q[1]>9){const p=OFFEN.W.bahn(q[1]+5),a=Math.atan2(p[0]-OFFEN.px,p[1]-OFFEN.pd);let z=a-OFFEN.th;z=Math.atan2(Math.sin(z),Math.cos(z));keyTilt=S.air?0:klem(z*1.6,-1,1)}else keyTilt=0;upd(1/60);n++;if(q&&q[0]<q[5].hw+1)w++;if(mode==='fall'){f++;crashEnd();mode='play'}if((S.v2||0)<1&&!S.lift)st++}keyTilt=0;L.push([v,f,Math.round(w/n*100),h0,OFFEN.W.muem(),st])}return L}""");ok(all(x[1]<=2 for x in r),'alle fünf Starts fahren 45 s: Start, Stürze, % auf dem Weg, Höhe vorher und nachher, Stillstand',r)
  # Jahreszeit am gleichen Ort wechseln, hin und zurück
  r=g.evaluate("""()=>{const B=BERGJ,L=[];let n=0,gut=0;for(const [E,N] of [[2735600,1188700],[2737000,1191500],[2733500,1190000],[2738500,1189500],[2736200,1187600],[2732500,1192000]]){B.winter(E,N,'osberg');for(let i=0;i<30;i++)upd(1/60);const a=B.hier(),k=WE==='osberg'&&mode==='play';B.um();const b=B.hier(),l=WE==='laax';for(let i=0;i<30;i++)upd(1/60);const c=B.hier();B.um();const d=B.hier();n++;const q=[Math.hypot(a[0]-E,a[1]-N),Math.hypot(b[0]-a[0],b[1]-a[1]),Math.hypot(d[0]-c[0],d[1]-c[1])].map(Math.round);if(k&&l&&WE==='osberg'&&q.every(v=>v<170))gut++;else L.push([E,N,k,l,WE,q])}return[n,gut,L]}""");ok(r[0]==r[1],'Sommer, Winter, Sommer am gleichen Ort',r)
  # An einem Trail: Knopf, hinein
  for w in ['onever','onagens','osegnes','orunca']:
   r=g.evaluate("""w=>{const P=SOMO.W.find(q=>q.w===w).P,p=P[Math.floor(P.length*.3)],e=BERGJ.zuEN('osberg',p[0],p[1]);weltStart('osberg');start(0);S.count=0;const s=S,O=OFFEN;O.setz(0,p[0]-s.x,p[1]-s.d);O.px=p[0];O.pd=p[1];O.lp=[p[0],p[1]];O.fP=null;s.y=surf(s.x,s.d);s.v=s.v2=0;const a=SOMT.nah();if(a!==w)return[a,SOMO.an(O.px,O.pd)&&SOMO.an(O.px,O.pd)[5].a];SOMT.rein();const h=BERGJ.hier();for(let i=0;i<60;i++)upd(1/60);return[a,WE,mode,Math.round(Math.hypot(h[0]-e[0],h[1]-e[1]))]}""",w);ok(r[0]==w and r[1]==w and r[2]=='play' and r[3]<60,'in den Trail',w,r)
  # Hinauf mit der Bahn
  r=g.evaluate("""()=>{weltStart('osberg');start(4);S.count=0;const L=OFFEN.W.lifte.find(l=>/^LAAX - Crap/.test(l.n)),s=S,O=OFFEN,T=L.tor||{x:L.a[0],d:L.a[1],ro:L.ro};O.setz(T.ro,0,0);const x=T.x-Math.sin(T.ro)*9,d=T.d-Math.cos(T.ro)*9,c=Math.cos(O.th),n=Math.sin(O.th);O.setz(O.th,x-(s.x*c+s.d*n),d-(-s.x*n+s.d*c));O.px=x;O.pd=d;O.lp=[x,d];O.fP=null;s.y=surf(s.x,s.d);s.v=s.v2=4;s.safe=3;const h0=O.W.muem();let auf=0,i=0;for(;i<60*400;i++){upd(1/60);if(S.lift)auf=1;else if(auf)break}return[auf,h0,O.W.muem(),mode,Math.round(i/60)]}""");ok(r[0] and r[2]>r[1]+500 and r[3]=='play','mit der Seilbahn hinauf',r)
  # Bergkarte: freie Stelle antippen
  g.evaluate("pause();BERGJ.auf('pausem');BERGJ.schalt(1);BERGJ.frage(...BERGJ.px(2733500,1190000))");ok('Freie Fahrt' in g.inner_text('#bergf'),'Karte: freie Stelle',g.inner_text('#bergf').replace('\n',' '));g.screenshot(path='/tmp/s/sk.png');g.click('#bergf .ja');ok(g.evaluate("WE==='osberg'&&mode==='play'&&Math.hypot(BERGJ.hier()[0]-2733500,BERGJ.hier()[1]-1190000)<90"),'hingebeamt')
  g.evaluate("pause()");g.wait_for_timeout(600);ok(g.inner_text('#bergu')=='Hier im Winter','Knopf in der Pause')
  # Winterberg unverändert
  r=g.evaluate("""()=>{weltStart('laax');start(0);return[WE,OBJ.filter(o=>o.so||o.t==='kuh11').length,fernOrt?'':'' ]}""") if False else g.evaluate("(()=>{weltStart('laax');start(0);return[WE,OBJ.filter(o=>o.so||o.t==='kuh11').length]})()");ok(r==['laax',0],'Winterberg ohne Sommerdinge',r)
  ok(not E,'keine Fehler',E[:3]);b.close()
finally:srv.terminate()
print('alles gut' if not F else 'FEHLER: %d'%len(F))

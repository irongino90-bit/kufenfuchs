# Variante 11, Runde 72: Surfen im Meer. Aufruf: python3 meer_t.py <Ordner des Repos> [Bildordner]
import subprocess,time,sys
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8947'],cwd=sys.argv[1],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7);F=[];E=[]
def ok(b,*t):
 print('ok ' if b else 'FEHLER',*t);b or F.append(1)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page(viewport={'width':844,'height':475});g.set_default_timeout(150000);g.on('pageerror',lambda m:E.append(str(m)[:300]));g.on('console',lambda m:m.type=='error' and 'favicon' not in m.text and E.append(m.text[:300]))
  g.goto('http://localhost:8947/kantenfuchs11/');g.wait_for_function('window.R3&&R3.ok&&window.STAND',polling=300);g.wait_for_timeout(900)
  g.evaluate("""()=>{window.TEST=1;CFG.hand=2;CFG.tv=0;KB.an=0;CFG.hilfeM=1;window.LG=[];const t0=toast;toast=(a,b)=>{LG.push([S?+S.t.toFixed(1):0,String(a)]);t0(a,b)};
   window.auf=(w,e)=>{keyTilt=0;HAND.jx=HAND.jy=0;weltStart(w);start(e);S.count=0;LG.length=0;document.querySelectorAll('.ov.on').forEach(e=>e.classList.remove('on'));mode='play'};
   window.spiel=(sek,f)=>{let nan=0;for(let i=0;i<sek*60&&mode==='play';i++){f&&f(S.me,S);upd(1/60);if(!(Math.abs(S.x+S.y+S.d)<1e9))nan++}keyTilt=0;HAND.jy=0;return{nan,p:S.score,st:S.falls,a:S.me.a,L:LG.map(q=>q.join(' '))}}}""")
  r=g.evaluate("""()=>{MEER.neu({H:2,tide:0});const L=MEER.linie(2),T=MEER.linie(1.2);MEER.neu({H:2,tide:1.8});const F=MEER.linie(2);MEER.neu({H:2,tide:-1.8});const E=MEER.linie(2);return[L[130],L[170],L[100],T[130],F[130],E[130]]}""");ok(r[0]>r[1]+20 and r[0]>r[2]+20 and r[3]<r[0]-60,'Bank bestimmt den Brechpunkt, kleine Wellen brechen erst am Strand',r);ok(r[4]<110 and r[5]>r[0],'Tide verschiebt ihn',r)
  g.evaluate("auf('ohoss',0)");r=g.evaluate("(()=>{const q=spiel(9);return Object.assign(q,{v:S.v2,k:S.me.k,x:S.me.x})})()");ok(r['nan']==0 and r['a']=='ritt' and 6<r['v']<12 and -5<r['k']<1,'ohne Eingabe hält er die Linie vor dem Weisswasser',r)
  r=g.evaluate("(auf('ohoss',0),spiel(24,(M,s)=>{HAND.jy=M.a==='ritt'&&M.t>1.5&&M.k<1.4?.8:0}))");ok(any('Tube' in q for q in r['L']) and r['p']>300,'bremsen führt in die Tube',r['p'],r['L'][-3:])
  r=g.evaluate("(auf('ohoss',0),spiel(40,(M,s)=>{keyTilt=M.a!=='ritt'?0:Math.sin(s.t*2.2)*.8*-M.sg}))");t=' '.join(r['L']);ok('Bottom Turn' in t and ('Cutback' in t or 'Roundhouse' in t),'Manöver',r['p'],r['st'])
  r=g.evaluate("(auf('ohoss',0),spiel(40,(M,s)=>{if(M.a==='ritt'){keyTilt=(M.t%4<1.3?-.9:M.t%4<2.6?.9:0)*-M.sg;if((s.y-MEER.tide)/2.3>.8&&M.va>1)s.pop=1}else keyTilt=.5}))");t=' '.join(r['L']);ok('Air' in t,'Airs',r['p'])
  li=g.evaluate("(()=>{auf('ohoss',0);S.me.sg=1;const a=S.me.th;for(let i=0;i<50;i++){keyTilt=.8;upd(1/60)}const b=S.me.om;keyTilt=-.8;for(let i=0;i<50;i++)upd(1/60);return[b,S.me.om]})()");ok(li[0]<0<li[1],'rechts lehnen dreht rechts, links links',li)
  r=g.evaluate("(auf('ohoss',1),window.PT=0,spiel(200,(M,s)=>{if(M.a==='paddel'&&!(M.an>0)&&s.t>PT){const q=MEER.wn.filter(w=>w.d>M.d).sort((a,b)=>a.d-b.d)[0],see=Math.cos(M.ps)>.2,w=MEER.wn.find(w=>MEER.db(w,M.x)>w.d&&w.d>M.d-1&&w.d-M.d<11);if(w){s.pop=1;PT=s.t+1.5}else if(q&&M.d>MEER.db(q,M.x)-4&&q.d-M.d<30&&q.d-M.d>10){s.pop=1;PT=s.t+7}}}))");t=' '.join(r['L']);ok('Hinauspaddeln' in t and 'Durchgetaucht' in t and 'Aufstehen' in t,'vom Strand hinaus, durchtauchen, Welle nehmen',r['L'][:9])
  ok(g.evaluate("(auf('ohoss',0),draw(1/60),(()=>{const t=performance.now();for(let i=0;i<60;i++)meerNetzT();return (performance.now()-t)/60})())")<9,'Netz schnell genug',g.evaluate("(()=>{const t=performance.now();for(let i=0;i<60;i++)meerNetzT();return +((performance.now()-t)/60).toFixed(2)})()"),'ms')
  r=g.evaluate("(()=>{auf('ohoss',0);const Z=new Set();let nan=0;for(let i=0;i<60*70;i++){upd(1/60);for(const m of MITS.L){Z.add(m.a);if(!(Math.abs(m.x)+m.d<1e4))nan++}}return[[...Z].sort().join(),nan]})()");ok(r==['pad,ritt,sitz',0],'andere Surfer warten, fahren, paddeln zurück',r)
  r=g.evaluate("(()=>{auf('ohoss',1);S.me.x=64;S.me.d=-10;MEER.setz2(S);const a=FAHR.nah();S.me.d=58;MEER.setz2(S);return[a,FAHR.nah()]})()");ok(r==[True,False],'Bus auf dem Parkplatz',r)
  r=g.evaluate("(()=>{const n=Math.floor(Date.now()/1000),h0=MEER.h;MEER.h=MEER.liesM({current:{time:n,wave_height:5.5,wave_period:12,wave_direction:300,sea_surface_temperature:14},hourly:{time:[n-1800,n+1800],sea_level_height_msl:[-1,-1.4]}});CFG.wellen=1;auf('ohoss',0);const a=[MEER.H,MEER.per,+MEER.tide.toFixed(1),MEER.zeilenM().length];const q=spiel(12);CFG.wellen=0;MEER.h=h0;auf('ohoss',0);return a.concat([q.nan,MEER.H,MEER.liesM({}),MEER.liesM({current:{wave_height:'x'}})])})()");ok(r==[4.5,12,-1.2,3,0,2.3,None,None],'Wellen von heute, begrenzt, und zurück',r)
  # danach andere Welten: Figur, Meer, Berge wieder normal
  r=g.evaluate("(()=>{auf('osurf3',0);for(let i=0;i<30;i++){upd(1/60);draw(1/60)}const a=[!S.me,!!S.sf];auf('ostadt',0);for(let i=0;i<30;i++){upd(1/60);draw(1/60)}return a.concat([S.v2<60,mode])})()");ok(r[0] and r[1] and r[3]=='play','Flusswelle und Stadt danach normal',r)
  g.evaluate("()=>{auf('ohoss',0);spiel(3);draw(1/60);pause()}");g.wait_for_timeout(200)
  r=g.evaluate("()=>{menu();return PARKS.ohoss.name+SPORTVON.ohoss}");ok(r=='HossegorSurfen','im Menü')
  ok(not E,'keine Fehler',E[:3]);b.close()
finally:srv.terminate()
print('alles gut' if not F else str(len(F))+' Fehler')

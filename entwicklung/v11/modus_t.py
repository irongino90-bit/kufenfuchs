# Variante 11, Runde 67: «Womit spielst du?», eigenes Bild in Wiederholung und Clip, Arme. Aufruf: python3 modus_t.py <Ordner des Repos>. Die Erkennung prüft tv11.js mit gerechneten Körpern, eine echte Kamera ersetzt das nicht
import subprocess,time,sys
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8877'],cwd=sys.argv[1],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7);F=[];E=[]
def ok(b,*t):
 print('ok ' if b else 'FEHLER',*t);b or F.append(1)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
  g=b.new_page(viewport={'width':844,'height':390});g.set_default_timeout(150000);g.on('pageerror',lambda m:E.append(str(m)[:300]))
  # zählt jede Frage nach Mikrofon, Kamera und Bewegung
  g.add_init_script("window.FRAG=[];try{const m=navigator.mediaDevices||{};m.getUserMedia=async c=>{FRAG.push(c.video?'kamera':'mikrofon');throw new Error('Test')};if(!navigator.mediaDevices)Object.defineProperty(navigator,'mediaDevices',{value:m})}catch(e){}for(const n of ['DeviceOrientationEvent','DeviceMotionEvent']){window[n]=window[n]||function(){};window[n].requestPermission=async()=>{FRAG.push('bewegung');return'granted'}}")
  auf=lambda:(g.goto('http://localhost:8877/kantenfuchs11/'),g.wait_for_function('window.R3&&R3.ok&&window.MODUS&&document.getElementById("modb")',polling=300),g.wait_for_timeout(600))
  auf();t=g.inner_text('#modb');ok('Vew-Do mit Rolle' in t and 'auf dem Brett' in t,'Startmenü zeigt die Spielart',t.replace('\n',' '));g.screenshot(path='/tmp/s/mo0.png')
  w=lambda n:g.evaluate("n=>[...document.querySelectorAll('#modm button')].find(b=>b.textContent.startsWith(n)).click()",n)
  g.click('#modb');ok(g.evaluate("FRAG.length")==0 and g.evaluate("document.getElementById('modm').classList.contains('on')"),'Auswahl offen, noch nichts gefragt');ok(g.evaluate("document.querySelectorAll('#modm .mk button').length")==6,'sechs Spielarten')
  for a,tv,brt in (('Vew-Do mit Rolle',1,0),('Vew-Do ohne Rolle',1,1),('Skateboard',1,2),('Skateboard',0,2),('Ganz ohne',1,3)):
   w(a);tv==1 and a!='Ganz ohne' and w('Beim Fernseher');tv==0 and w('Auf dem Brett');a=='Ganz ohne' or 1
   if a=='Vew-Do ohne Rolle':g.screenshot(path='/tmp/s/mo1.png')
   w('So spielen');r=g.evaluate("[CFG.hand,CFG.tv,CFG.brt,TVK.an(),MODUS.still()]");ok(r==[0,tv,brt,bool(tv),False],a,r);g.evaluate("MODUS.auf('menu')")
  auf();ok('Ganz ohne Brett' in g.inner_text('#modb') and g.evaluate("TVK.an()&&CFG.brt===3"),'Wahl bleibt gespeichert')
  # ohne Sensoren
  g.evaluate("FRAG.length=0;MODUS.auf('menu')");w('Handy in der Hand');w('Nur Daumen');w('So spielen');g.evaluate("perms();window.TEST=1;weltStart('ostadt');start(0);for(let i=0;i<120;i++)upd(1/60);kamStart()");g.wait_for_timeout(500);ok(g.evaluate("FRAG.length")==0 and g.evaluate("CFG.hand")==2,'nur Daumen: fragt nie nach Sensoren',g.evaluate("FRAG"))
  g.evaluate("menu();MODUS.auf('menu')");w('Computer');w('So spielen');g.evaluate("perms()");g.wait_for_timeout(200);ok(g.evaluate("FRAG.length")==0,'Computer: auch nicht')
  g.evaluate("MODUS.auf('menu')");w('Handy in der Hand');w('Daumen und Kippen');w('So spielen');g.wait_for_timeout(400);ok('bewegung' in g.evaluate("FRAG") and g.evaluate("CFG.hand")==1,'Kippen gewählt: jetzt fragt es',g.evaluate("FRAG"))
  ok(g.evaluate("(()=>{SETM.auf(0);const L=[];document.querySelectorAll('#setm .reit button').forEach((b,i)=>{SETM.auf(i);L.push(document.querySelector('#setm .seite').textContent)});return !L.some(t=>/Spielweise|Handy steht|Dein Brett/.test(t))&&L.some(t=>/Skelett im Kamerabild/.test(t))})()"),'in den Einstellungen nichts doppelt')
  # eigenes Bild: ein gezeichneter Körper statt der Kamera
  r=g.evaluate("""async()=>{MODUS.nimm({a:'ohne',tv:1});weltStart('oshred');start(0);S.count=0;const c=document.createElement('canvas');c.width=480;c.height=360;window.VID=c;const x=c.getContext('2d');KAM.v=c;KAM.an=1;let n=0;
   window.KP=t=>{const a=Math.sin(t*1.6)*.05,P={};const s=(i,X,Y)=>P[i]={x:X,y:Y,z:0,visibility:.95};s(0,.5+a*1.2,.2);s(11,.45+a,.32);s(12,.56+a,.33);s(13,.36+a,.4);s(14,.65+a,.4);s(15,.27+a,.36-a);s(16,.74+a,.38+a);s(23,.47+a*.6,.56);s(24,.54+a*.6,.56);s(25,.44+a*.3,.72);s(26,.58+a*.3,.72);s(27,.42,.88);s(28,.6,.88);s(29,.44,.9);s(30,.58,.9);s(31,.38,.91);s(32,.64,.91);const L=[];for(let i=0;i<33;i++)L[i]=P[i]||P[0];return L};
   window.mensch=(t)=>{const L=KP(t),p=i=>[L[i].x*480,L[i].y*360];x.fillStyle='#b9c4c9';x.fillRect(0,0,480,360);x.fillStyle='#8d7a66';x.fillRect(0,300,480,60);x.lineCap='round';x.strokeStyle='#27506b';x.lineWidth=30;for(const [a,b] of [[11,23],[12,24]]){x.beginPath();x.moveTo(...p(a));x.lineTo(...p(b));x.stroke()}x.lineWidth=15;for(const [a,b,f] of [[11,13,'#27506b'],[13,15,'#c99a78'],[12,14,'#27506b'],[14,16,'#c99a78'],[23,25,'#33383f'],[25,27,'#33383f'],[24,26,'#33383f'],[26,28,'#33383f']]){x.strokeStyle=f;x.beginPath();x.moveTo(...p(a));x.lineTo(...p(b));x.stroke()}x.fillStyle='#c99a78';x.beginPath();x.arc(...p(0),20,0,7);x.fill();x.fillStyle='#e8a23a';x.fillRect(150,328,190,11);return L};
   for(let i=0;i<300;i++){const t=i/30;upd(1/60);upd(1/60);WIED.z=-1e9;WIED.nimm(S,fox3());WIED.R[WIED.R.length-1].T=t;if(i%3===0){BIB.z=-1e9;const L=mensch(t);BIB.nimm(c,L);await new Promise(q=>setTimeout(q,12))}}
   KAM.L=KP(10);R3.render(S,fox3());kamFenster(KP(10));return[WIED.R.length,BIB.R.length,BIB.R.filter(q=>q.b).length]}""");ok(r[1]>60 and r[2]>50,'Kamerabilder laufen mit',r);g.wait_for_timeout(300);g.screenshot(path='/tmp/s/mo2.png')
  v0=g.evaluate("CFG.skel");g.evaluate("kamKlapp()");v1=g.evaluate("[CFG.skel,KAM.zu||0]");g.evaluate("kamKlapp()");v2=g.evaluate("[CFG.skel,KAM.zu]");g.evaluate("kamKlapp()");ok(v0==1 and v1==[0,0] and v2==[1,1] and g.evaluate("KAM.zu")==0,'Antippen: ohne Skelett, klein, wieder gross',v1,v2)
  g.evaluate("window.TEST=0;pause();WIED.auf()");g.wait_for_function("document.getElementById('bibf')&&document.getElementById('bibf').style.display==='block'",timeout=60000);g.wait_for_timeout(1500);g.screenshot(path='/tmp/s/mo3.png');ok(g.evaluate("(()=>{const c=document.getElementById('bibf'),d=c.getContext('2d').getImageData(c.width/2,c.height*.2,1,1).data;return d[3]>200&&BIB.B.size>0})()"),'eigenes Bild in der Wiederholung')
  g.evaluate("CLIP.auf()");g.wait_for_timeout(2500);ok(g.evaluate("!!document.querySelector('#clipm .bibk')"),'im Clip wählbar');g.screenshot(path='/tmp/s/mo4.png');g.evaluate("CLIP.zu();FOTO.zu()")
  # Arme: Haltungen wechseln, ohne Sprünge
  a=g.evaluate("""()=>{const V=(x,y,z)=>({x,y,z,lerp(b,k){this.x+=(b.x-this.x)*k;this.y+=(b.y-this.y)*k;this.z+=(b.z-this.z)*k;return this}}),A=ARMST,p0=performance.now;let T=1e6;performance.now=()=>T;let mx=0,l=null;const N=new Set;try{A.t=0;for(let i=0;i<3600;i++){T+=16.7;const f=V(.24,.17,-.46),b=V(.02,.15,.47);A.mix(f,b,V,{air:i%400>340},1);N.add((i%400>340?'L':'F')+A.n);if(l)mx=Math.max(mx,Math.hypot(f.x-l.x,f.y-l.y,f.z-l.z));l=f}}finally{performance.now=p0}return[N.size,mx]}""");ok(a[0]>=6 and a[1]<.09,'Arme wechseln weich',a)
  ok(not E,'keine Fehler',E[:3]);b.close()
finally:srv.terminate()
print('alles gut' if not F else str(len(F))+' Fehler')

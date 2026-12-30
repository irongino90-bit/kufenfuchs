# Variante 11, Runde 28: Titel, Aufgabe der Woche. Aufruf: python3 titel_t.py <Ordner mit kantenfuchs11> [Bild]
import subprocess,time,sys
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8889'],cwd=sys.argv[1],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7)
JS=r"""(()=>{window.TEST=1;const O=[];let f=0;const ok=(b,...t)=>{if(!b)f++;O.push((b?'ok    ':'FALSCH')+' '+t.join(' '))};
ok(TIT.wid('2026-12-30')==='2026-53'&&TIT.wid('2027-01-03')==='2026-53'&&TIT.wid('2027-01-04')==='2027-01'&&TIT.wid('2025-12-29')==='2026-01','Kalenderwochen',TIT.wid('2026-12-30'),TIT.wid('2027-01-04'));
const A=new Set();for(let k=1;k<=52;k++)A.add(TIT.aufgabe('2027-'+String(k).padStart(2,'0'))[3]);ok(A.size===TIT.W.length,'alle Aufgaben kommen im Jahr vor',A.size);
let gl=0;for(let k=1;k<52;k++)if(TIT.aufgabe('2027-'+String(k).padStart(2,'0'))===TIT.aufgabe('2027-'+String(k+1).padStart(2,'0')))gl++;ok(!gl,'nie zweimal hintereinander dieselbe');
for(const a of TIT.W)ok(WELTEN[a[0]]||PARKS[a[0]],'Welt gibt es:',a[0]);
const fahr=(w,n,g)=>{S=null;weltStart(w);start(0);S.count=0;for(let i=0;i<n;i++){if(g)g(i);upd(1/60)}};
fahr('oshred',1500,i=>{CFG.hand=2;HAND.jx=Math.sin(i/60)*.7;if(i%170===100)whip(9)});ok(TIT.d.v.air>0,'Airtime gemessen',TIT.d.v.air,'s, Fahrt',S.ti.air.toFixed(1));ok(TIT.d.v.hill>0&&TIT.d.o.oshred===TIT.d.v.hill,'Punkte im Schnee',TIT.d.v.hill);
fahr('aare',900);ok(TIT.d.v.home>100,'Meter am Seil',TIT.d.v.home);ok(!TIT.d.v.hill||TIT.d.o.aare!==TIT.d.v.hill,'Aare zählt nicht als Schnee');
fahr('osurf3',600);ok(TIT.d.v.wave>=2,'Sekunden auf der Welle',TIT.d.v.wave);
S=null;weltStart('oshred');start(0);S.count=0;for(let i=0;i<60;i++)upd(1/60);S.v2=24;S.vx=0;S.safe=0;crash('Test');ok(TIT.wert('slam')>=85&&TIT.stufe('slam')===2,'Sturz mit',TIT.wert('slam'),'km/h');TIT.d.v.slamW='2020-01';ok(TIT.wert('slam')===0,'neue Woche beginnt bei null');
S.falls=0;S.ti=null;TIT.rail(S,70);ok(TIT.stufe('rail')===1&&TIT.neu.some(t=>/Rail/.test(t)),'Titel Rail Bronze',TIT.neu.join(' | '));TIT.trick('Butter 180');TIT.trick('Rail Slide');ok(S.ti.butter===1,'Butter gezählt');
const w=TIT.wid(),t=TIT.text();ok(TIT.lies(t.replace(/ (\S+)\]$/,' Beni]').replace(/KF11 (\S+) \d+/,'KF11 $1 4321'))===''&&TIT.d.w.k[0][0]==='Beni'&&TIT.d.w.k[0][1]===4321,'Stand vom Kollegen gelesen');ok(TIT.lies('hallo')!==''&&TIT.lies('[KF11 2020-01 5 x]')!=='','falsche Texte abgelehnt');ok(TIT.lies('[KF11 '+w+' 7 %3Cb%3Ex]')==='','Name mit Zeichen bleibt Text');
TIT.merk();const v=JSON.stringify(TIT.d);TIT.lade();ok(JSON.stringify(TIT.d)===v,'gespeichert und gelesen');O.push(f?f+' Fehler':'alles gut');return O.join('\n')})()"""
with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page(viewport={'width':844,'height':390});g.set_default_timeout(150000);g.on('pageerror',lambda m:print('FALSCH',str(m)[:300]))
  g.goto('http://localhost:8889/kantenfuchs11/');g.wait_for_function('window.R3&&R3.ok&&window.TIT',polling=300);print(g.evaluate(JS))
  if len(sys.argv)>2:
    g.evaluate("""(()=>{Object.assign(TIT.d,{v:{hill:9120,wave:52,rail:320,butter:7,home:6240,homeR:6240,air:22,iron:2,slam:74,slamW:TIT.wid()},o:{laax:9120,obeton:4310,aare:2280,oshred:7050,osurf3:1190},w:{id:TIT.wid(),v:Math.round(TIT.aufgabe()[2]*.72),k:[['Beni',Math.round(TIT.aufgabe()[2]*1.1)]]}});localStorage.setItem('kf11_contest',JSON.stringify({laax:{st:2,best:71.4},obeton:{st:2,best:88.1,sieg:1}}));show('menu')})()""")
    g.wait_for_timeout(600);g.screenshot(path='/tmp/s/t0.png');g.evaluate("document.getElementById('totitel').click();document.querySelectorAll('.k,#hud').forEach(q=>q.style.visibility='hidden')");g.wait_for_timeout(300);g.screenshot(path='/tmp/s/t1.png')
    for i,y in ((2,285),(3,860)):g.evaluate("y=>{document.querySelector('#titelm .tl').scrollTop=y}",y);g.wait_for_timeout(200);g.screenshot(path=f'/tmp/s/t{i}.png')
    from PIL import Image
    c=Image.new('RGB',(1688,780))
    for k in range(4):c.paste(Image.open(f'/tmp/s/t{k}.png').convert('RGB'),(844*(k%2),390*(k//2)))
    c.save(sys.argv[2])
  b.close()
srv.terminate()

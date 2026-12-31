# Variante 11, Runde 65: Lenkgefühl, Mitteldamm, Drohnen-Modelle, Shop-Link. Aufruf: python3 lenk_t.py <Ordner des Repos>. Zahlen zur Lenkung: node steuer11.js
import subprocess,time,sys
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8871'],cwd=sys.argv[1],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7);F=[];E=[]
def ok(b,*t):
 print('ok ' if b else 'FEHLER',*t);b or F.append(1)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page(viewport={'width':844,'height':390});g.set_default_timeout(150000);g.on('pageerror',lambda m:E.append(str(m)[:300]))
  g.goto('http://localhost:8871/kantenfuchs11/');g.wait_for_function('window.R3&&R3.ok&&window.LENK',polling=300)
  # Kippen in der Hand: kleine Winkel kommen an, grosse bleiben begrenzt, wie bisher ist noch da
  J="""()=>{window.TEST=1;show('');weltStart('oshred');start(0);const aus=(hand,neu,w)=>{CFG.hand=hand;CFG.lenkg=neu;LENK.neu();tiltSm=0;const R=[];if(hand!==1)return null;for(let i=0;i<90;i++){HAND.deg=w;tiltLes(1/60);R.push(tiltSm)}return[R[89],R.findIndex(v=>v>=.9*R[89])/60]};return{n:[1,2,4,8,16,24].map(w=>aus(1,1,w)),a:[1,2,4,8,16,24].map(w=>aus(1,0,w))}}"""
  r=g.evaluate(J);m=lambda v:max(0,v)**1.3
  ok(all(x[0]<y[0] for x,y in zip(r['n'],r['n'][1:])) and abs(r['n'][-1][0])<=1.001,'neu: steigt gleichmässig, höchstens voll',[round(m(q[0]),3) for q in r['n']]);ok(m(r['n'][1][0])>1.4*m(r['a'][1][0]),'2 Grad wirken deutlich mehr als bisher',round(m(r['n'][1][0]),3),round(m(r['a'][1][0]),3))
  ok(r['n'][2][1]<.6*r['a'][2][1],'schneller da',r['n'][2][1],'statt',r['a'][2][1])
  z=g.evaluate("""()=>{CFG.hand=1;CFG.lenkg=1;LENK.neu();const R=[];for(let i=0;i<240;i++){HAND.deg=Math.sin(i*2.1)*.35;tiltLes(1/60);R.push(Math.abs(tiltSm))}HAND.deg=0;return Math.max(...R.slice(60))}""");ok(m(z)<.03,'Zittern der Hand lenkt nicht',round(m(z),4))
  ok(g.evaluate("OPT.lenkg.v.length===2&&OPT.lenkg.v[1][1]===0"),'Einstellung da')
  # Mitteldamm
  d=g.evaluate("""()=>{CFG.hand=2;CFG.lenkg=1;CFG.wstart=3;weltStart('aare');start(EVENTS.findIndex(e=>e.id==='bhome'));S.count=0;for(let k=0;k<12;k++)upd(1/60);const a=[S.sw.p,S.x,S.y-wasserY(0,S.d)];S.d=2872;WST.anUfer();const n=WST.wahl().map(q=>q[0]);WST.wahl()[n.indexOf('Zu Fuss')][1]();S.sw.th=S.sw.cam=0;let nass=0,sprung=0,y=S.y;for(let k=0;k<60*32;k++){keyTilt=k>1500?1:0;upd(1/60);if(aareNass(S.x,S.d))nass++;sprung=Math.max(sprung,Math.abs(S.y-y));y=S.y}keyTilt=0;const e=[S.d,S.x];
   const F=[];for(let q=2890;q<=2910;q++)F.push(bergY(-24,q,1)-wasserY(0,q)-STEGH);const w=[];for(const o of OBJ)if((o.t==='baum'||o.t==='plakat')&&o.d>1295&&o.d<2945&&KAN.mitte(AL-o.d)&&Math.abs(o.x+KAN.mitte(AL-o.d))<1.5)w.push([o.t,o.x,o.d]);
   WST.wahl()[1][1]();return{a,n,nass,sprung,e,steg:F[10],rand:Math.min(...F),w,frei:!S.sw}}""")
  ok(d['a'][0]=='lauf' and d['a'][2]>2.4,'Start oben auf dem Steg',d['a']);ok(len(d['n'])==4,'vier Knöpfe',d['n']);ok(d['nass']==0 and d['sprung']<.1 and d['e'][0]>2905,'geht über den Steg hinweg, nie ins Wasser, keine Stufe',d['e'],round(d['sprung'],3));ok(abs(d['steg'])<.12,'Weg eben mit der Gehplatte',round(d['steg'],3));ok(not d['w'],'nichts steht im Weg',d['w'][:2]);ok(d['frei'],'überspringen geht')
  # Drohne
  t=g.evaluate("()=>[DRO.TYP.map(q=>q.slice(1,4)),(()=>{const v=[];for(const ty of [0,1]){DRO.ty=ty;v.push(DRO.TYP[DRO.ty][0])}DRO.ty=0;return v})()]");ok(t[0]==[[8,3,2],[21,8,6]],'zwei Drohnen',t)
  ok(g.evaluate("ECHT.LINK.aarau[0][1]")=='https://www.labor9.ch','Shop-Link')
  ok(not E,'keine Fehler',E[:2]);b.close()
finally:srv.terminate()
print('alles gut' if not F else str(len(F))+' Fehler')

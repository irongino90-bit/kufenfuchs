# Variante 11, Runde 30: eigenes Design. Aufruf: python3 eigen_t.py <Ordner mit kantenfuchs11> [Bildordner]
import subprocess,time,sys
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8895'],cwd=sys.argv[1],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7)
JS=r"""async()=>{const O=[];let f=0;const ok=(b,...t)=>{if(!b)f++;O.push((b?'ok    ':'FALSCH')+' '+t.join(' '))},w=ms=>new Promise(r=>setTimeout(r,ms)),L={b:'BRETTER',bs:'SKATES',bw:'WAKES',bu:'SURFS',bk:'SKI'};
for(const k in L)ok(EIG.q(k,RIDER[L[k]][0])===RIDER[L[k]][0],'ohne Design wie bisher',k);
for(const k in L){const id=EIG.start(k),q=EIG.q(k,RIDER[L[k]][1]);ok(q.eig&&q.n===RIDER[L[k]][1].n&&EIG.q(k,RIDER[L[k]][1])===q,'eigenes Design auf der Form von',q.n);const c=EIG.bild(q.bild,0);ok(c&&c.width===EIG.ART[k][2],'Bild',c.width,c.height);await EIG.sichern(id)}
const s=EIG.st[RIDER.d.eig.b.id];s.p[0].t='Testcrew';s.p[0].m='karo';s.mal[1]=document.createElement('canvas');s.mal[1].width=1024;s.mal[1].height=290;s.mal[1].getContext('2d').fillRect(100,100,50,50);s.v=++EIG.v;await EIG.sichern(RIDER.d.eig.b.id);
const alt=EIG.st;EIG.st={};ok(EIG.q('b',RIDER.BRETTER[0]).bild==='labor','noch nicht geladen: gewähltes Brett');await EIG.laden();const n=EIG.st[RIDER.d.eig.b.id];ok(n&&n.p[0].t==='Testcrew'&&n.p[0].m==='karo'&&n.mal[1]&&n.mal[1].getContext('2d').getImageData(120,120,1,1).data[3]>200,'gespeichert und gelesen');
ok(EIG.rein({a:'javascript:1',t:'x'.repeat(99),tg:NaN,m:'karo'}).a==='#e9dfca'&&EIG.rein({t:'x'.repeat(99)}).t.length===20,'falsche Werte abgefangen');
await SPRAY.tu('readwrite',o=>o.put({p:[],foto:[],mal:[]},'brett|waise'));await EIG.putz();const K=await SPRAY.tu('readonly',o=>o.getAllKeys());ok(!K.includes('brett|waise')&&K.length===5,'verwaiste Designs weg',K.length);
RIDER.d.eig.b.an=0;ok(EIG.q('b',RIDER.BRETTER[0]).bild==='labor','ausgeschaltet');RIDER.d.eig.b.an=1;O.push(f?f+' Fehler':'alles gut');return O.join('\n')}"""
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page(viewport={'width':844,'height':390});g.set_default_timeout(150000);g.on('pageerror',lambda m:print('FALSCH',str(m)[:300]))
  g.goto('http://localhost:8895/kantenfuchs11/');g.wait_for_function('window.R3&&R3.ok&&window.EIG',polling=300);g.wait_for_timeout(700);print(g.evaluate(JS))
  if len(sys.argv)>2:
    D=sys.argv[2];g.evaluate("RIDER.d.eig=null;RIDER.d.ski=0;RIDER.merk();document.querySelectorAll('#menu button').forEach(b=>{if(/Mein Rider/.test(b.textContent))b.click()})");g.wait_for_timeout(1500);g.evaluate("document.querySelectorAll('#riderm .reit button')[2].click()");g.wait_for_timeout(1500);g.screenshot(path=D+'/b0.png')
    n=1
    for art in (0,1,2,3,4):
      g.evaluate("a=>{document.querySelectorAll('#riderm .wahlr[aria-label=Sportart] button')[a].click();document.querySelector('.eigz .haupt').click()}",art);g.wait_for_timeout(400)
      g.evaluate("""a=>{const P=EIG.ed.s.p;Object.assign(P[0],{t:'KANTE',m:['berge','berge','wellen','strahlen','streifen'][a]});Object.assign(P[1],{t:'FUCHS',m:['streifen','wellen','punkte','verlauf','verlauf'][a]});EIG.ed.neu();if(a===0)EIG.ed.teil(1)}""",art)
      if art==0:
        q=g.locator('#riderm .eig canvas').first.bounding_box();g.mouse.move(q['x']+60,q['y']+30);g.mouse.down()
        for t in range(1,30):g.mouse.move(q['x']+60+t*4,q['y']+45+25*(-1)**(t//4))
        g.mouse.up()
      g.wait_for_timeout(3500);g.screenshot(path=f'{D}/b{n}.png');n+=1
      if art in(0,2,3):g.evaluate("EIG.ed.wechsel(1)");g.wait_for_timeout(2500);g.screenshot(path=f'{D}/b{n}.png');n+=1
      g.evaluate("document.querySelector('#riderm .eig .haupt').click()");g.wait_for_timeout(500)
    g.screenshot(path=f'{D}/b{n}.png')
    # Zeichnen, während die Seite gescrollt und um 90 Grad gedreht ist (Hochformat am Handy)
    h=b.new_page(viewport={'width':390,'height':844},has_touch=True,is_mobile=True);h.set_default_timeout(150000);h.goto('http://localhost:8895/kantenfuchs11/');h.wait_for_function('window.R3&&R3.ok&&window.EIG',polling=300);h.evaluate("document.querySelectorAll('#menu button').forEach(b=>{if(/Mein Rider/.test(b.textContent))b.click()});document.querySelectorAll('#riderm .reit button')[2].click();document.querySelector('.eigz .haupt').click();document.querySelector('#riderm .re2').scrollTop=60");h.wait_for_timeout(600)
    r=h.evaluate("""()=>{const c=EIG.ed.cv,r=c.getBoundingClientRect(),X=r.left+r.width/2,Y=r.top+r.height/2,o={pointerId:1,bubbles:true,clientX:X,clientY:Y};c.setPointerCapture=()=>{};c.dispatchEvent(new PointerEvent('pointerdown',o));c.dispatchEvent(new PointerEvent('pointerup',o));const m=EIG.ed.s.mal[0],d=m.getContext('2d').getImageData(m.width/2,m.height/2,1,1).data[3];return[getComputedStyle(document.getElementById('root')).transform,d]}""");print('ok    ' if r[1]>200 else 'FALSCH','malt unter dem Finger',r);h.close()
    # im Spiel
    g.evaluate("async()=>{window.TEST=1;CFG.zeit=1;CFG.hand=2;show('');weltStart('oshred');start(0);S.count=0;for(let i=0;i<200;i++)upd(1/60);S.air=true;S.y+=2;for(let i=0;i<8;i++){R3.render(S,fox3());await new Promise(r=>setTimeout(r,150))}}");g.screenshot(path=D+'/bspiel.png')
    print('ok     im Spiel auf dem Brett' if g.evaluate("(()=>{let o=R3.figur(),n=0;while(o.parent)o=o.parent;const w=EIG.ed.s,B=EIG.st[RIDER.d.eig.b.id].c.map(q=>q&&q.c);o.traverse(m=>{if(m.isMesh&&m.material&&m.material.map&&B.includes(m.material.map.image))n++});return n>=2})()") else 'FALSCH nicht im Spiel')
    from PIL import Image
    F=range(0,n+1);c=Image.new('RGB',(1688,390*((n+2)//2)))
    for i in F:c.paste(Image.open(f'{D}/b{i}.png').convert('RGB'),(844*(i%2),390*(i//2)))
    c.save(D+'/brett.jpg',quality=85)
  b.close()
finally:srv.terminate()

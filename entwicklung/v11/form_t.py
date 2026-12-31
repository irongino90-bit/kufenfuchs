# Variante 11, Runde 66: Formen der Snowboards. Aufruf: python3 form_t.py <Ordner des Repos>
import subprocess,time,sys
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8873'],cwd=sys.argv[1],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7);F=[];E=[]
def ok(b,*t):
 print('ok ' if b else 'FEHLER',*t);b or F.append(1)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page(viewport={'width':844,'height':390});g.set_default_timeout(150000);g.on('pageerror',lambda m:E.append(str(m)[:300]))
  g.goto('http://localhost:8873/kantenfuchs11/');g.wait_for_function('window.R3&&R3.ok&&window.riderVorschau&&window.SHAPE',polling=300);g.evaluate('window.TEST=1')
  r=g.evaluate("""()=>RIDER.BRETTER.map(q=>{const f=SHAPE.f(q),K=SHAPE.k(f);let mi=1e9,st=0,v=null,knick=0;for(let s=0;s<=f.l;s+=2){const w=SHAPE.hw(f,s);if(s>K.n&&s<K.b)mi=Math.min(mi,w);if(v!==null&&s>30&&s<f.l-30)st=Math.max(st,Math.abs(w-v));v=w}
    // Pfeilhöhe der Kante aus Radius und Länge gegen die Breiten im Datenblatt
    const pf=f.ee*f.ee/8/(1e3*(f.r[0]+f.r[1])/2),so=(Math.max(f.no,f.t)-f.w)/2;return{n:q.n,l:q.l,ee:K.b-K.n,no:2*SHAPE.hw(f,K.n),t:2*SHAPE.hw(f,K.b),w:2*mi,st,pf,so,f}})""")
  for q in r:
   f=q['f'];ok(abs(q['ee']-f['ee'])<.01 and abs(q['no']-f['no'])<1 and abs(q['t']-f['t'])<1 and abs(q['w']-f['w'])<2.5,q['n'],'Masse stimmen: Nose %.0f, Taille %.0f, Tail %.0f, Kante %.0f mm'%(q['no'],q['w'],q['t'],q['ee']))
   ok(q['st']<9,'Umriss ohne Stufe',round(q['st'],1));ok(abs(q['pf']-q['so'])<4,'Radius passt zu den Breiten',round(q['pf'],1),round(q['so'],1))
  ok(g.evaluate("RIDER.FORM.pulver.sw>0&&SHAPE.kerbe(RIDER.FORM.pulver,1540,0)<1460&&SHAPE.kerbe(RIDER.FORM.pulver,1540,1)===1540"),'Schwalbenschwanz')
  n=g.evaluate("""()=>{const c=document.createElement('canvas');c.style='width:300px;height:300px;position:fixed';document.body.append(c);const v=riderVorschau(c);v.zeig=1;return new Promise(async fertig=>{const o=[];for(let i=0;i<5;i++){RIDER.d.b=i;RIDER.v++;await new Promise(r=>setTimeout(r,900));const N=v.M_.brett.userData.neu||[];let x=0,z0=9,z1=-9,nan=0;for(const m of N){const a=m.geometry.attributes.position.array;for(let k=0;k<a.length;k+=3){if(!isFinite(a[k]+a[k+1]+a[k+2]))nan++;x=Math.max(x,Math.abs(a[k]));z0=Math.min(z0,a[k+2]);z1=Math.max(z1,a[k+2])}}o.push([N.length,nan,+x.toFixed(3),+(z1-z0).toFixed(3),v.M_.brett.userData.alt.every(m=>!m.visible)])}RIDER.d.b=0;RIDER.v++;v.zu();c.remove();fertig(o)})}""")
  ok(all(q[0]==5 and q[1]==0 and q[4] for q in n),'alle fünf gebaut',n);ok(n[2][3]>n[0][3]>n[4][3],'Längen verschieden');ok(all(.17<q[2]<.24 for q in n),'Breite passt zu den Boots')
  k=g.evaluate("""()=>['snow','skate','wake','surf','ski','bmx'].map(a=>{const q={snow:RIDER.BRETTER,skate:RIDER.SKATES,wake:RIDER.WAKES,surf:RIDER.SURFS,ski:RIDER.SKI,bmx:RIDER.BMX}[a][1],c=brettKachel(a,q),d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let n=0;for(let i=3;i<d.length;i+=4)if(d[i]>200)n++;return n})""");ok(all(q>3000 for q in k),'Bilder für die Auswahl',k)
  u=g.evaluate("""()=>{const o=[];for(const b of [0,3]){RIDER.d.b=b;const c=document.createElement('canvas');c.width=1024;c.height=256;const x=c.getContext('2d');EIG.umriss(x,1024,256,'b',0);x.fill();const d=x.getImageData(0,0,1024,256).data;let n=0;for(let i=3;i<d.length;i+=4)if(d[i])n++;o.push(n/262144)}RIDER.d.b=0;return o}""");ok(all(.7<q<.99 for q in u),'Umriss im Editor',u)
  ok(not E,'keine Fehler',E[:2]);b.close()
finally:srv.terminate()
print('alles gut' if not F else str(len(F))+' Fehler')

# Variante 11, Runde 98: Grössen von Fahrer und Geräten in der Welt, in Metern. Aufruf: python3 gross_t.py <Ordner des Repos>
import subprocess,time,sys,os,shutil,tempfile
from playwright.sync_api import sync_playwright
Z=tempfile.mkdtemp();shutil.copytree(sys.argv[1]+'/kantenfuchs11',Z+'/k');s=open(Z+'/k/r3.js').read();i=s.rindex('const api={');open(Z+'/k/r3.js','w').write(s[:i]+'window.PP=P;window.TT=T;window.GP=gruppe;'+s[i:])
srv=subprocess.Popen(['python3','-m','http.server','8897'],cwd=Z,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7);F=[]
def ok(b,*t):
 print('ok ' if b else 'FEHLER',*t);b or F.append(1)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page(viewport={'width':500,'height':300});g.set_default_timeout(250000);E=[];g.on('pageerror',lambda m:E.append(str(m)[:300]))
  g.goto('http://localhost:8897/k/');g.wait_for_function('window.R3&&R3.ok&&window.STAND',polling=300);g.wait_for_timeout(800)
  r=g.evaluate("""()=>{window.TEST=1;CFG.hand=2;const T=TT,P=PP,R={};const V=o=>{const b=new T.Box3(),v=new T.Vector3();o.updateWorldMatrix(true,true);const i=o.matrixWorld.clone().invert(),k=new T.Vector3().setFromMatrixScale(o.matrixWorld);o.traverse(m=>{if(!m.isMesh||m.isSkinnedMesh||!m.geometry.attributes.position)return;const a=m.geometry.attributes.position,M=i.clone().multiply(m.matrixWorld);for(let j=0;j<a.count;j+=2)b.expandByPoint(v.fromBufferAttribute(a,j).applyMatrix4(M))});const s=b.getSize(new T.Vector3()).multiply(new T.Vector3(Math.abs(k.x),Math.abs(k.y),Math.abs(k.z)));return[s.x,s.y,s.z].map(q=>+q.toFixed(2))};
   const los=w=>{weltStart(w);start(0);S.count=0;mode='play';for(let i=0;i<12;i++){upd(1/60);R3.render?draw(1/60):0}};los('obeton');R.skala=P.mensch.g.parent.parent.scale.x;const J=P.mensch.g.userData.J;R.skate=V(P.rollen.g.children[0]);los('laax');R.snow=V(P.mensch.brett);los('osee');R.wake=V(P.mensch.wake);los('ohoss');start(1);S.count=0;for(let i=0;i<20;i++){upd(1/60);draw(1/60)}const b=new T.Box3(),v=new T.Vector3();P.mensch.g.updateWorldMatrix(true,true);P.mensch.g.traverse(m=>{if(!m.isMesh)return;let q=m;while(q){if(!q.visible||q===P.mensch.surf)return;q=q.parent}const a=m.geometry.attributes.position;for(let j=0;j<a.count;j+=2){m.getVertexPosition(j,v);b.expandByPoint(v.applyMatrix4(m.matrixWorld))}});R.mensch=+(b.max.y-b.min.y).toFixed(2);const q=new T.Box3().setFromObject(GP({t:'leute',x:0,d:0,n:1,k:3,ab:1,ro:0}));R.leute=+(q.max.y-q.min.y).toFixed(2);return R}""");print(r)
  ok(r['skala']==1,'Massstab 1');ok(1.6<r['mensch']<1.95,'Fahrer steht',r['mensch'],'m, Leute am Rand',r['leute'],'m');ok(.85<r['skate'][2]<.97,'Skateboard',r['skate']);ok(1.5<r['snow'][2]<1.66,'Snowboard',r['snow']);ok(1.38<r['wake'][2]<1.5,'Wakeboard',r['wake']);ok(not E,'keine Fehler',E[:3]);b.close()
finally:srv.terminate();shutil.rmtree(Z)
print('alles gut' if not F else 'FEHLER: %d'%len(F))

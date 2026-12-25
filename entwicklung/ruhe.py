# Unruhe des Körpers messen: Hüfthöhe gegenüber Weg, zweite Ableitung, vorher und nachher
import subprocess,time,sys
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8771'],cwd='/home/claude/kufenfuchs',stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);pg=b.new_page(viewport={'width':320,'height':160});pg.set_default_timeout(200000);pg.on('pageerror',lambda e:print('ERR',str(e)[:300]))
  pg.add_init_script('window.TEST=1');pg.goto('http://localhost:8771/kantenfuchs91/');pg.wait_for_function('window.R3&&R3.ok&&R3.skel',timeout=60000)
  print(pg.evaluate("""()=>{weltStart('schnee');R3.leer=true;const aus={};for(const [n,d,js] of [['Pulver gerade',2200,()=>0],['Bögen',3500,s=>Math.sin(s.t*1.6)>0?.8:-.8]]){start(1,d);S.x=100;S.y=surf(100,d);S.count=0;let A=[],B=[];for(let i=0;i<420;i++){keyTilt=js(S);if(mode==='fall'){fallUpd(1/60);continue}upd(1/60);R3.render(S,fox3());const g=R3.figur();if(i>90&&!S.air){const m=g.children.find(o=>o.isMesh&&o.geometry.type==='SphereGeometry');g.updateMatrixWorld(true);const e=m.matrixWorld.elements;A.push(e[13]);B.push(S.y)}}const ac=q=>{let s=0;for(let i=2;i<q.length;i++){const a=(q[i]-2*q[i-1]+q[i-2])*3600;s+=Math.min(400,a*a)}return Math.sqrt(s/q.length).toFixed(2)};aus[n]={huefte:ac(A),brett:ac(B),n:A.length}}return JSON.stringify(aus)}"""))
  b.close()
finally: srv.terminate()

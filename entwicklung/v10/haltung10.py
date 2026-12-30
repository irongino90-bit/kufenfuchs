# Haltungen aus der Nähe: python3 haltung10.py <ziel.png> <welt> name[,name...]   namen: zehen fersen drift butter nose rail quer sturz1 sturz2 sturz3 wackler stand
import subprocess,time,sys
from playwright.sync_api import sync_playwright
from PIL import Image
ziel,w,N=sys.argv[1],sys.argv[2],sys.argv[3].split(',')
RAIL="(()=>{const o=OBJ.filter(o=>o.t==='rail'&&!o.kr&&(o.len||0)>9&&(o.rh||0)>.3)[0],r=o.ro||0,O=OFFEN,x=o.x+Math.sin(r)*1.2,d=o.d+Math.cos(r)*1.2,s=S;O.setz(r,x-(s.x*Math.cos(r)+s.d*Math.sin(r)),d-(-s.x*Math.sin(r)+s.d*Math.cos(r)));O.lp=[x,d];O.ly=undefined;O.um=null;s.v=s.v2=7;s.vx=0;s.y=surf(s.x,s.d)+1.15;s.air=true;s.airT=.3;s.vy=-.5;s.from='jump';s.safe=0;%s})()"
P={'stand':("TW=0",.6,0),'zehen':("S.v=13;TW=22*CFG.foot",1.1,0),'fersen':("S.v=13;TW=-22*CFG.foot",1.1,0),'drift':("S.v=17;TW=30",1.0,0),'butter':("S.v=12;HAND.pr=-12;TW=36",.8,0),'nose':("S.v=12;TW=0;S.pr=.95;PRS=9",.7,0),
 'rail':(RAIL%"",.55,0),'quer':(RAIL%"HAND.z=HAND.zt=90;yaw=yawZero-90*CFG.dir",.55,0),'sturz1':("S.safe=0;S.v=S.v2=14;crash('Quer hingefallen')",.35,1),'sturz2':("S.safe=0;S.v=S.v2=14;crash('Quer hingefallen')",1.3,1),'sturz3':("S.safe=0;S.v=S.v2=12;crash('In die Hauswand')",.45,1),'wackler':("S.wob=1",.25,0)}
srv=subprocess.Popen(['python3','-m','http.server','8797'],cwd='/home/claude/kufenfuchs',stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7);F=[]
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page(viewport={'width':620,'height':420});g.set_default_timeout(120000);g.on('pageerror',lambda e:print('ERR',str(e)[:300]))
  g.goto('http://localhost:8797/kantenfuchs10/');g.wait_for_function('window.R3&&R3.ok&&R3.skel',polling=300);time.sleep(1)
  g.add_style_tag(content='button,#hud,#c{visibility:hidden!important}');g.evaluate("(w)=>{CFG.hand=1;weltStart(w);start(0);window.TW=0;window.PRS=0;const h0=handTick;handTick=function(s,dt){HAND.w=TW;HAND.deg+=(TW-HAND.deg)*.3;return h0(s,dt)};const p0=pressDeg;pressDeg=function(){return PRS||p0()}}",w);g.wait_for_function("S&&S.count<=0",polling=100)
  for n in N:
   js,sek,fall=P[n]
   g.evaluate("()=>{mode='play';S.fall=null;TW=0;PRS=0;HAND.pr=0;S.air=false;S.grind=null;S.safe=0;HAND.z=HAND.zt=0;yaw=yawZero;S.wob=0}");time.sleep(.5)
   g.evaluate("(j)=>{S.t0_=S.t;(0,eval)(j)}",js);g.wait_for_function("(s)=>S.t-S.t0_>s",arg=sek,polling=16)
   for a,e,r in [(2.5,.25,4.4),(3.9,.28,4.4)]:
    g.evaluate("([a,e,r])=>{window.M0=mode;const f=S.fall;mode='pause';window.FOTOK=null;FOTO.auf();S.fall=f;FOTO.a=a;FOTO.e=e;FOTO.r=r;for(const e of document.querySelectorAll('#fotoui button'))e.style.display='none'}",[a,e,r]);time.sleep(1.5);f='/tmp/s/ha_%d.png'%len(F);g.screenshot(path=f);F.append(f)
    print(n,g.evaluate("[M0,S.v2.toFixed(1),(S.gq||0).toFixed(2),(S.sa||0).toFixed(2),!!S.grind,(S.pr||0).toFixed(1),psi().toFixed(0)]"));g.evaluate("()=>{const f=S.fall;FOTO.zu();for(const e of document.querySelectorAll('#pausem'))e.classList.remove('on');S.fall=f;mode=M0;show('')}")
    if a<3:g.evaluate("()=>{mode='pause'}")
   g.evaluate("()=>{mode='play';S.fall=null}")
  b.close()
finally: srv.terminate()
im=Image.new('RGB',(1240,420*len(N)))
for i,f in enumerate(F):im.paste(Image.open(f).convert('RGB'),((i%2)*620,(i//2)*420))
im.save(ziel)

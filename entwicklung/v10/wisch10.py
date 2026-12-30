# Wischen auf den vier Knöpfen (Runde 88): löst per Zeigerereignis alle Richtungen aus und liest den Trick. Aufruf: wisch10.py [bild]
import subprocess,time,sys
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8805'],cwd='/home/claude/kufenfuchs',stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7);F=0
JS="""async(a)=>{const [k,dx,dy,hold,rot]=a,el=document.querySelector('#handui .'+k),r=el.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,P=(n,X,Y)=>{const e=new PointerEvent(n,{bubbles:true,cancelable:true,pointerId:7,isPrimary:true,clientX:X,clientY:Y});el.dispatchEvent(e)};
 const [ux,uy]=rot?[-dy,dx]:[dx,dy];P('pointerdown',x,y);if(dx||dy){P('pointermove',x+ux*.7,y+uy*.7);P('pointermove',x+ux,y+uy)}await new Promise(f=>setTimeout(f,hold||30));const im=[S.trickGrab,S.flips,S.flipDir,S.bf&&S.bf.n,Math.round(HAND.zt)];P('pointerup',x+ux,y+uy);return im.concat([S.grabN||'',HAND.jx,HAND.dh])}"""
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
  for vp,rot in (((844,390),0),((390,844),1)):
   c=b.new_context(viewport={'width':vp[0],'height':vp[1]},has_touch=True,is_mobile=True,service_workers='block');g=c.new_page();g.set_default_timeout(150000);g.on('pageerror',lambda e:print('FEHLER',str(e)[:300]))
   g.goto('http://localhost:8805/kantenfuchs10/');g.wait_for_function('window.R3&&R3.ok&&R3.skel',polling=300)
   for welt in ('laax','obeton'):
    g.evaluate("(w)=>{CFG.hand=2;CFG.fmt=90;rs();weltStart(w);start(0)}",welt);g.wait_for_function("S&&S.count<=0&&mode==='play'",polling=100);time.sleep(1)
    LU="()=>{mode='play';if(!S||S.fall)start(0);S.count=0;S.air=true;S.airT=.3;S.vy=16;S.y=surf(S.x,S.d)+14;S.flips=0;S.bf=null;S.trickGrab=null;S.grabN=null;S.v=8;S.stars=5;HAND.z=HAND.zt=0;HAND.q=null}"
    for k,L in {'h2':[(0,0),(0,-50),(50,0),(-50,0),(0,50),(-40,-40),(40,40)],'h3':[(0,0),(0,-50),(0,50),(40,40),(-40,40),(50,0),(-50,0)],'h4':[(0,0),(50,0),(-50,0)]}.items():
     for dx,dy in L:
      g.evaluate(LU);r=g.evaluate(JS,[k,dx,dy,60,rot]);print(welt,'gedreht' if rot else 'quer',k,(dx,dy),r)
    if len(sys.argv)>1 and not rot:
     g.evaluate(LU);g.evaluate("()=>{const el=document.querySelector('#handui .h3'),r=el.getBoundingClientRect(),x=r.left+37,y=r.top+37,P=(n,X,Y)=>el.dispatchEvent(new PointerEvent(n,{bubbles:true,cancelable:true,pointerId:7,isPrimary:true,clientX:X,clientY:Y}));P('pointerdown',x,y);P('pointermove',x-20,y+20)}");time.sleep(.5);g.screenshot(path=sys.argv[1].replace('.png',welt+'.png'));g.evaluate("()=>{document.querySelector('#handui .h3').dispatchEvent(new PointerEvent('pointerup',{bubbles:true,pointerId:7}))}")
   c.close()
  b.close()
finally: srv.terminate()

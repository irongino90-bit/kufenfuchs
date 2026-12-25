# Bilder aus Variante 6. Aufruf: bild6.py out.png '[(event,at,sekunden,ziel_x|None,extra_js)]'
import sys,ast,time,subprocess
from playwright.sync_api import sync_playwright
from PIL import Image
out=sys.argv[1];jobs=ast.literal_eval(sys.argv[2]);WE=sys.argv[3] if len(sys.argv)>3 else 'schnee';W,H=(1180,545) if len(sys.argv)<5 else map(int,sys.argv[4].split('x'))
srv=subprocess.Popen(['python3','-m','http.server','8766'],cwd='/home/claude/kufenfuchs',stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7)
PIL_='''(a)=>{const [ev,at,sec,zx,ex]=a;window.TEST=1;R3.leer=true;performance.now=()=>window.__n;window.__n=1e5;haveYaw=false;yaw=0;yawZero=0;start(ev,at===null?undefined:at);window.__a=0;const auto=ex;let n=0;const f=new Function('s','i',ex||'');
 while(S.t<sec&&n++<20000&&mode!=='end'){window.__n+=16.7;if(mode==='fall'){fallUpd(1/60);continue}const s=S;let tx=zx===null?pisteX(s.d+14):zx;const ob=[];inDerNaehe(s.d+20,o=>{if((['baum','fels','huette','haus'].includes(o.t)||o.nk)&&o.d>s.d&&o.d<s.d+26)ob.push([o.x,(o.r||1.2)+1.4])});if(ob.some(q=>Math.abs(q[0]-tx)<q[1])){let b=1e9,bx=tx;for(let x=-120;x<=120;x++)if(ob.every(q=>Math.abs(q[0]-x)>=q[1])&&Math.abs(x-s.x)+.4*Math.abs(x-tx)<b){b=Math.abs(x-s.x)+.4*Math.abs(x-tx);bx=x}tx=bx}
  keyTilt=Math.max(-1,Math.min(1,(tx-s.x)*.25));f(s,n);if(window.STOP&&window.STOP(s))break;upd(1/60);if(S.t>sec-1.2||S.count>0||sec>=60||s.air)R3.render(S,fox3())}
 R3.leer=false;return [mode,S.t.toFixed(1),S.d.toFixed(0),S.x.toFixed(0),S.y-bergY(S.x,S.d),S.from,R3.info().triangles,R3.info().calls,R3.ST()]}'''
with sync_playwright() as p:
    b=p.chromium.launch(args=['--disable-gpu-vsync','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);pg=b.new_page(viewport={'width':W,'height':H});pg.set_default_timeout(280000)
    pg.on('console',lambda m:print('LOG',m.text[:300]) if m.type in('error','warning','log') and 'GPU stall' not in m.text else None);pg.on('pageerror',lambda e:print('ERR',str(e)[:400]))
    pg.add_init_script('window.TEST=1');pg.goto('http://localhost:8766/kantenfuchs91/');pg.wait_for_function('window.R3&&R3.ok&&R3.skel',timeout=60000)
    pg.evaluate('(w)=>{S=null;weltStart(w)}',WE)
    ims=[]
    for i,j in enumerate(jobs):
        t=time.time();r=pg.evaluate("(a)=>{window.STOP=null;return ("+PIL_+")(a)}",list(j));print(j[:4],r,round(time.time()-t,1),'s')
        d=pg.evaluate("()=>{R3.leer=false;R3.render(S,fox3());const a=document.getElementById('c3'),q=document.createElement('canvas');q.width=%d;q.height=%d;const x=q.getContext('2d');x.drawImage(a,0,0,q.width,q.height);if(mode==='play'||mode==='fall'){g.clearRect(0,0,W,H);hud()}x.drawImage(cv,0,0,q.width,q.height);return q.toDataURL('image/jpeg',.9)}"%(W,H))
        import base64,io;ims.append(Image.open(io.BytesIO(base64.b64decode(d.split(',')[1]))))
    b.close()
srv.terminate()
n=len(ims);c=1 if n==1 else 2;r=(n+c-1)//c;S=Image.new('RGB',(W*c,H*r))
for i,m in enumerate(ims):S.paste(m,((i%c)*W,(i//c)*H))
S.save(out)

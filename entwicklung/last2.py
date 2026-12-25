import subprocess,time,sys
from playwright.sync_api import sync_playwright
root=sys.argv[1]
srv=subprocess.Popen(['python3','-m','http.server','8771'],cwd=root,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7)
W=sys.argv[2].split(',')
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);pg=b.new_page(viewport={'width':426,'height':196});pg.set_default_timeout(200000)
  pg.on('console',lambda m:print('LOG',m.text[:300]) if m.type in('error','warning') else None);pg.on('requestfailed',lambda r:print('FAIL',r.url));pg.on('pageerror',lambda e:print('ERR',str(e)[:300]))
  pg.add_init_script("""(()=>{const C=window.C={d:0,t:0,inst:0,buf:0};window.requestAnimationFrame=f=>{window.RAF=f;return 1};
   const P=WebGL2RenderingContext.prototype;for(const n of ['drawElements','drawArrays','drawElementsInstanced','drawArraysInstanced']){const o=P[n];P[n]=function(...a){C.d++;const e=n.includes('Elements'),cnt=e?a[1]:a[2],k=n.includes('Instanced')?a[a.length-1]:1;C.t+=cnt/3*k;if(window.ECHT)return o.apply(this,a)}}
   for(const n of ['bufferData','bufferSubData']){const o=P[n];P[n]=function(...a){const x=a.find(q=>q&&q.byteLength);C.buf+=x?x.byteLength:0;return o.apply(this,a)}}
   const rp=P.readPixels;})()""")
  pg.goto('http://localhost:8771/kantenfuchs91/');pg.wait_for_function('window.R3&&R3.ok&&R3.skel',timeout=60000,polling=300)
  for w in W:
   r=pg.evaluate("""([w])=>{CFG.graf=2;grafik();weltStart(w);const i=EVENTS.findIndex(e=>e.id!=='frei'&&!e.session);start(i);let t=performance.now();let mx=[],n=0,js=0;
     while(S.d<Math.min(1700,BERG.len-200)&&n<4500&&mode==='play'){t+=33;const a=performance.now();RAF(t);const q=performance.now()-a;js+=q;n++;if(q>9)mx.push([Math.round(q),S.d|0])}
     ECHT=1;const gl=document.getElementById('c3').getContext('webgl2'),B=new Uint8Array(4);const go=k=>{const a=performance.now();for(let i=0;i<k;i++){t+=33;RAF(t);gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,B)}return (performance.now()-a)/k};go(3);const e=go(12);ECHT=0;R3.ql.lv=0;
     return [w,'js',(js/n).toFixed(2),'Bilder',n,'Hänger',mx.length,JSON.stringify(mx.sort((a,b)=>b[0]-a[0]).slice(0,8)),'Bild gezeichnet ms',e.toFixed(0),'d',S.d|0]}""",[w]);print(*r)
  b.close()
finally: srv.terminate()

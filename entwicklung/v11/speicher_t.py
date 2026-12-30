import subprocess,time,sys,json
from playwright.sync_api import sync_playwright
W=sys.argv[1] if len(sys.argv)>1 else '/home/claude/kufenfuchs'
srv=subprocess.Popen(['python3','-m','http.server','8884'],cwd=W,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7)
INIT='''(()=>{const P=WebGL2RenderingContext.prototype,G=window.GPU={tex:new Map(),buf:new Map(),rb:new Map(),t:null};let bt={},bb={},cr=null;
const w=(n,f)=>{const o=P[n];P[n]=function(...a){const r=o.apply(this,a);try{f.call(this,a,r)}catch(e){}return r}};
w('bindTexture',a=>{bt[a[0]]=a[1]});w('bindBuffer',a=>{bb[a[0]]=a[1]});w('bindRenderbuffer',a=>{cr=a[1]});
const cu=t=>(t>=34069&&t<=34074)?34067:t,bpp=f=>({33321:1,32856:4,35907:4,34842:8,34836:16,35056:4,33190:4,36012:4,35898:4,33189:2,33326:4,34843:6,33325:2,36193:2})[f]||4;
w('texImage2D',a=>{const x=bt[cu(a[0])];if(!x)return;let W=a[3],H=a[4];if(a.length<9){const s=a[5];W=s.width||s.videoWidth;H=s.height}const m=G.tex.get(x)||{};m[a[0]+'_'+a[1]]=W*H*bpp(a[2]);m.w=Math.max(m.w||0,W);m.h=H;G.tex.set(x,m)});
w('texStorage2D',a=>{const x=bt[a[0]];if(!x)return;let s=0,W=a[3],H=a[4];for(let i=0;i<a[1];i++){s+=W*H*bpp(a[2]);W=Math.max(1,W>>1);H=Math.max(1,H>>1)}G.tex.set(x,{s:a[0]===34067?s*6:s,w:a[3],h:a[4]})});
w('texStorage3D',a=>{const x=bt[a[0]];if(x)G.tex.set(x,{s:a[3]*a[4]*a[5]*bpp(a[2]),w:a[3],h:a[4]})});
w('generateMipmap',a=>{const m=G.tex.get(bt[a[0]]);if(m&&!m.s)m.mip=1});
w('deleteTexture',a=>G.tex.delete(a[0]));w('bufferData',a=>{const x=bb[a[0]];if(x)G.buf.set(x,typeof a[1]==='number'?a[1]:a[1].byteLength)});w('deleteBuffer',a=>G.buf.delete(a[0]));
w('renderbufferStorage',a=>{if(cr)G.rb.set(cr,a[2]*a[3]*bpp(a[1]))});w('renderbufferStorageMultisample',a=>{if(cr)G.rb.set(cr,a[1]*a[3]*a[4]*bpp(a[2]))});w('deleteRenderbuffer',a=>G.rb.delete(a[0]));
G.sum=()=>{let t=0,L=[];for(const m of G.tex.values()){let s=0;for(const k in m)if(k!=='w'&&k!=='h'&&k!=='mip')s+=m[k];if(m.mip)s*=1.33;t+=s;L.push([Math.round(s/1048576*10)/10,m.w,m.h])}let b=0;for(const v of G.buf.values())b+=v;let r=0;for(const v of G.rb.values())r+=v;L.sort((a,b)=>b[0]-a[0]);return{tex:Math.round(t/1048576),buf:Math.round(b/1048576),rb:Math.round(r/1048576),nt:G.tex.size,nb:G.buf.size,L:L.slice(0,14)}}})()'''
with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--enable-precise-memory-info']);g=b.new_page(viewport={'width':844,'height':390});g.set_default_timeout(150000);g.add_init_script(INIT)
  g.on('pageerror',lambda m:print('F',str(m)[:200]))
  g.goto('http://localhost:8884/kantenfuchs11/');g.wait_for_function('window.R3&&R3.ok&&R3.skel',polling=300);print('start',json.dumps(g.evaluate('GPU.sum()')))
  for w in ['aare','laax','schnee','osurf3','osurf1','oesta','obipp','laax','olaaxf','obeton','aare','oshred','ostadt','schnee']:
   mx=g.evaluate("(w)=>{window.TEST=1;const t=performance.now();weltStart(w);start(0);for(let k=0;k<3;k++)upd(1/60);R3.render(S,fox3());return Math.round(performance.now()-t)}",w);l=[]
   for i in range(14):
    l.append(g.evaluate("(()=>{upd(1/60);const t=performance.now();R3.render(S,fox3());return Math.round(performance.now()-t)})()"));g.wait_for_timeout(100)
   s=g.evaluate('GPU.sum()');print(w,'laden',mx,'bild max',max(l),sorted(l)[7],'tex',s['tex'],'buf',s['buf'],'rb',s['rb'],s['nt'],s['nb'],'js',g.evaluate('Math.round(performance.memory.usedJSHeapSize/1048576)'))
   if w in('osurf3','laax','aare'):print('   ',s['L'])
  b.close()
srv.terminate()

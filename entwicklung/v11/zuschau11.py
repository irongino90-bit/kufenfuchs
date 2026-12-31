# Runde 49: nimmt die drei Fahrten unter dem Pont Neuf auf (Autopilot im echten Spiel) und schreibt fern/zuschau.json. Aufruf: python3 zuschau11.py '<Fahrten>' <Zieldatei>
import subprocess,time,sys,json
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8892'],cwd='/home/claude/kufenfuchs',stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7)
JS=r"""()=>{window.REC=[];window.TEST=1;CFG.zeit=1;CFG.hand=2;show('');weltStart('aare');const i=EVENTS.findIndex(e=>e.id==='bneuf');const L=[];L.push(Object.keys(TV).map(k=>k+':'+TV[k][0]).join(' '));
for(const v of window.V){start(i);S.count=0;WST.weiter();const s=S;s.d=520;s.x=v.x||0;s.y=surf(s.x,s.d);s.v=s.v2=v.v||10;let R=[],t='',la=0,tr=[...v.t],lg=0;for(let k=0;k<60*45&&mode==='play'&&S.d<965;k++){const z=v.z.find(q=>S.d<q[0])||[0,0];if(k%3===0&&S.d>=525){const q=WIED.kopie(S);q.toast='';q.toastT=0;delete q.E;delete q.gen;delete q.opp;delete q.ev;delete q.ti;for(const k in WIED.aus)delete q[k];delete q.tp;R.push({s:q,f:Object.assign({},fox3()),t:tiltSm,k:keyTilt,d:0})}keyTilt=S.air?0:klem((z[1]-S.x)*.09-S.vx*.06,-1,1);if(S.air&&!la){la=1;lg=S.t;t+='\n   ab '+S.d.toFixed(0)}if(S.air&&la===1&&S.t-lg>.12){la=2;if(S.vy>2||1){const n=tr.shift();for(const id of n||[])t+=' '+TV[id][0]+trickTun(id)}}if(!S.air&&la){la=0;t+=' land '+S.d.toFixed(0)+' '+(S.toast||'')}if(S.grind&&!lg.g)t+='';upd(1/60);if(k%120===0)t+=' '+S.d.toFixed(0)+'/'+S.x.toFixed(0)+'/'+S.v.toFixed(1)}REC.push(R);L.push(R.length+JSON.stringify(v)+t+' ENDE '+mode+' '+S.d.toFixed(0)+' '+(S.fall&&S.fall.msg||'')+' '+S.score);mode='play'}return L.join('\n')}"""
V=json.loads(sys.argv[1])
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page(viewport={'width':844,'height':390});g.set_default_timeout(100000);g.on('pageerror',lambda m:print('F',str(m)[:300]))
  g.goto('http://localhost:8892/kantenfuchs11/');g.wait_for_function('window.R3&&R3.ok&&R3.skel',polling=300);g.evaluate("v=>{window.V=v}",V);print(g.evaluate(JS));
  if len(sys.argv)>2:
   import os
   REC=g.evaluate("JSON.parse(JSON.stringify(REC))");N=['Backflip, Method, 360','Rail, 360, Frontflip','Slalom, 360, Backflip'];O=[]
   def ru(v):return round(v,3) if isinstance(v,float) else {k:ru(x) for k,x in v.items()} if isinstance(v,dict) else [ru(x) for x in v] if isinstance(v,list) else v
   def rle(l):
    o=[]
    for v in l:
     v=ru(v)
     if v==0:v=0
     if o and json.dumps(o[-1][0])==json.dumps(v):o[-1][1]+=1
     else:o.append([v,1])
    if len(o)>len(l)*.45:return {'l':[ru(v) for v in l]}
    return {'r':[x for q in o for x in q]}
   for n,R in zip(N,REC):
    q={'n':n,'z':len(R)}
    for a in 'sf':
     ks=set().union(*[r[a].keys() for r in R]);q[a]={k:rle([r[a].get(k) for r in R]) for k in sorted(ks)}
    for a in 'tkd':q[a]=rle([r[a] for r in R])
    O.append(q)
   t=json.dumps({'dt':.05,'L':O},ensure_ascii=False,separators=(',',':'));open(sys.argv[2],'w').write(t);import gzip;print(len(t),len(gzip.compress(t.encode())));print(sorted(((len(json.dumps(v)),k) for k,v in O[0]['s'].items()),reverse=True)[:12])
  b.close()
finally:srv.terminate()

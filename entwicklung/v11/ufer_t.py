# Variante 11, Runde 97: Ufer der Aare in Aarau. Aufruf: python3 ufer_t.py <Ordner des Repos>
import subprocess,time,sys
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8895'],cwd=sys.argv[1],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7);F=[];E=[]
def ok(b,*t):
 print('ok ' if b else 'FEHLER',*t);b or F.append(1)
JS="""()=>{window.TEST=1;CFG.hand=2;const O=[],ok=(b,...t)=>O.push([!!b,t.join(' ')]);
const setz=(x,d,th,v)=>{const s=S,o=OFFEN;o.setz(th,x-(s.x*Math.cos(th)+s.d*Math.sin(th)),d-(-s.x*Math.sin(th)+s.d*Math.cos(th)));o.px=x;o.pd=d;o.lp=[x,d];o.ly=undefined;o.um=null;s.y=UFS.hoehe(x,d,undefined,UFR.y(x,d))+.3;s.y=surf(s.x,s.d);s.v=s.v2=v;s.vx=0;s.safe=0;s.air=false;s.fall=null;o.wend=0;mode='play'};
const c0=crash;crash=function(t){window.TX=t;return c0(t)};
const zu=(z,v=5)=>{window.TX='';start(0);S.count=0;setz(z[0][0],z[0][1],Math.atan2(z[1][0]-z[0][0],z[1][1]-z[0][1]),v);let i=1,n=0,tief=99;while(i<z.length&&n<9000){const dx=z[i][0]-OFFEN.px,dd=z[i][1]-OFFEN.pd;if(Math.hypot(dx,dd)<2.2){i++;continue}let e=Math.atan2(dx,dd)-OFFEN.th;e-=Math.round(e/6.283185)*6.283185;keyTilt=klem(e*2.2,-1,1);if(Math.abs(e)>1.2)S.v=Math.min(S.v,2.2);else if(S.v<v)S.v=v;upd(1/60);n++;if(S.fall||mode!=='play')break;tief=Math.min(tief,S.y-UFR.wl(OFFEN.px,OFFEN.pd))}keyTilt=0;return[i===z.length,i+'/'+z.length,Math.round(n/60)+' s','über Wasser mindestens',tief.toFixed(1),OFFEN.px.toFixed(0),OFFEN.pd.toFixed(0),TX]};
weltStart('oufer');const g=(a,b,r0,r1,n)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]),L=[];for(let i=0;i<=n;i++){const u=r0+(l+r1-r0)*i/n;L.push([a[0]+(b[0]-a[0])*u/l,a[1]+(b[1]-a[1])*u/l])}return L};
const W=[['Aareschulhaus',g([-155.2,885],[-240.7,789.2],-6,5,12)],['Badi West',g([-1010,207.3],[-1016,207.1],-5,5,4)],['Badi Nord',g([-999.6,235],[-1002.8,244.3],-.5,.6,4)],...UFS.B.map(q=>[q.t,g([q.x,q.d],[q.x+q.ux*q.l,q.d+q.ud*q.l],q.art?-5:4,q.art?5:8,10)])];
for(const [n,p] of W)for(const r of [0,1]){const e=zu(r?[...p].reverse():p);ok(e[0],n,r?'zurück':'hin',e.slice(1).join(' '))}
for(const q of UFS.B)for(const s of [-1,1]){start(0);S.count=0;const u=q.l*.5,th=Math.atan2(q.ux,q.ud)+s*.9;setz(q.x+q.ux*u,q.d+q.ud*u,th,5);let m=0;for(let i=0;i<150;i++){upd(1/60);const [a,v]=UFS.lok(q,OFFEN.px,OFFEN.pd);if(a>5&&a<q.l-5)m=Math.max(m,Math.abs(v))}ok(m<q.w+.3,'Geländer hält',q.t,m.toFixed(2),'von',q.w)}
{let n=0,f='';for(let i=0;i<20000;i++){const x=-1100+Math.random()*980,d=180+Math.random()*760;if(OFFEN.W.innen(x,d)&&UFR.y(x,d)<UFR.wl(x,d)-1&&UFR.nass(x,d)>.5&&!UFS.deck(x,d)){n++;f=x.toFixed(0)+' '+d.toFixed(0)}}ok(n<60,'kein Fahren im Wasser',n,f)}
for(let i=0;i<5;i++){start(i);S.count=0;let st='';for(let k=0;k<480;k++){upd(1/60);if(S.fall&&!st)st=TX}ok(!st,'Start',PARKS.oufer.ev[i].name,st,OFFEN.px.toFixed(0),OFFEN.pd.toFixed(0))}
// Türen in beide Richtungen
for(const [w,t] of [['oaarau',2],['oaarau',3],['oufer',0],['oufer',1]]){weltStart(w);start(0);S.count=0;const q=OW[w].tueren[t],s=S,o=OFFEN;o.px=q.x;o.pd=q.d;s.v=0;const n=TUER.nah();if(!n){ok(false,'Tür',w,t);continue}TUER.rein(n[0]);ok(WE===q.w&&EVENTS[S.ev].id===q.ev&&mode==='play'&&!S.fall,'Tür',n[1],'->',WE,EVENTS[S.ev]&&EVENTS[S.ev].id,OFFEN.px.toFixed(0),OFFEN.pd.toFixed(0));for(let k=0;k<60;k++)upd(1/60);ok(!S.fall,'  steht')}
return O}"""
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page(viewport={'width':844,'height':390});g.set_default_timeout(250000);g.on('pageerror',lambda m:E.append(str(m)[:300]))
  g.goto('http://localhost:8895/kantenfuchs11/');g.wait_for_function('window.R3&&R3.ok&&window.STAND',polling=300);g.wait_for_timeout(500)
  for o,t in g.evaluate(JS):ok(o,t)
  ok(not E,'keine Fehler',E[:3]);b.close()
finally:srv.terminate()
print('alles gut' if not F else 'FEHLER: %d'%len(F))

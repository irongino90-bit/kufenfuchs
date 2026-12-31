# Variante 11, Runde 37: Aarau am Stück. Aufruf: python3 aarau_t.py <Ordner des Repos>
import subprocess,time,sys
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8886'],cwd=sys.argv[1],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7);F=[]
JS=r"""async()=>{window.TEST=1;const O=[];let f=0;const ok=(b,...t)=>{if(!b)f++;O.push((b?'ok ':'FEHLER')+' '+t.join(' '))},setz=(x,d,t,v)=>{const s=S,o=OFFEN,th=t*Math.PI/180;o.setz(th,x-(s.x*Math.cos(th)+s.d*Math.sin(th)),d-(-s.x*Math.sin(th)+s.d*Math.cos(th)));o.px=x;o.pd=d;o.lp=[x,d];o.ly=undefined;o.um=null;s.y=surf(s.x,s.d);s.v=s.v2=v;s.safe=0;s.air=false;s.fall=null;mode='play'};
S=null;CFG.hand=2;let t0=performance.now();weltStart('oaarau');ok(AAR.P.length>700,'Häuser',AAR.P.length,'Welt in',(performance.now()-t0).toFixed(0),'ms, Dinge',OBJ.length,'Möbel',OFFEN.W.moebel.length,'Treppengeländer',OFFEN.W.treppen);
for(const [i,e] of PARKS.oaarau.ev.entries()){start(i);S.count=0;ok(!AAR.haus(OFFEN.px,OFFEN.pd,1.5,1)&&AAR.kl(OFFEN.px,OFFEN.pd)!==4,'Start frei:',e.name,'Boden',AAR.kl(OFFEN.px,OFFEN.pd));let st=0;for(let k=0;k<240;k++){upd(1/60);if(S.fall)st=1}ok(!st,'vier Sekunden ohne Eingabe kein Sturz',OFFEN.px.toFixed(0),OFFEN.pd.toFixed(0))}
let sch=0;for(const o of OBJ)if(/baum|lampe|leute|rail/.test(o.t)&&AAR.haus(o.x,o.d,.2,1)){sch++;O.push('drin '+o.t+' '+o.x+' '+o.d)}for(const o of OFFEN.W.moebel)if(AAR.haus(o.x,o.d,.2,1))sch++;ok(!sch,'nichts steht in einem Haus',sch);
{let auf=0;for(const o of OBJ)if(/baum|lampe/.test(o.t))for(const s of AAR.st)if(s.r)for(let i=1;i<s.p.length;i++){const a=s.p[i-1],b=s.p[i],ex=b[0]-a[0],ed=b[1]-a[1],t=klem(((o.x-a[0])*ex+(o.d-a[1])*ed)/(ex*ex+ed*ed||1),0,1);if(Math.hypot(o.x-a[0]-t*ex,o.d-a[1]-t*ed)<s.b/2-.2){auf++;break}}ok(auf<12,'Bäume und Lampen auf der Fahrbahn',auf)}
// Wand fest, Obertor offen
const q=AAR.P.find(h=>h.h>8&&h.b[0]>-300&&h.b[1]<200&&!h.alt),c=[(q.b[0]+q.b[1])/2,(q.b[2]+q.b[3])/2];start(0);S.count=0;let w=0;setz(q.b[0]-9,c[1],90,7);for(let k=0;k<400&&!w;k++){S.v=Math.max(S.v,6);upd(1/60);if(S.fall||mode==='fall')w=1}ok(w||AAR.haus(OFFEN.px,OFFEN.pd,2),'Wand hält');
{const t=AAR.T.reduce((m,t)=>Math.hypot(t.x+305,t.d-190)<Math.hypot(m.x+305,m.d-190)?t:m);let zu=0;for(let u=0;u<=t.l;u+=.5)if(OFFEN.W.mauer(t.x+t.ux*u,t.d+t.ud*u))zu++;ok(!zu,'Durchgang am Obertor offen',t.l.toFixed(1),'m')}
ok(Math.abs(AAR.P[AARI.turm].h-62)<.1,'Oberer Turm 62 m');
// Zusammenhang: auf befahrbarem Boden von der Altstadt bis zur Betonoase (Füllung im 2-m-Raster)
{const G=AARI.G,N=(G[1]-G[0])/2,M=(G[3]-G[2])/2,V=new Uint8Array(N*M),fr=(i,j)=>{const x=G[0]+i*2+1,d=G[2]+j*2+1;return x>G[0]+3&&x<G[1]-3&&d>G[2]+3&&d<G[3]-3&&AAR.kl(x,d)!==4&&!OFFEN.W.mauer(x,d)},I=(x,d)=>[Math.floor((x-G[0])/2),Math.floor((d-G[2])/2)],a=I(PARKS.oaarau.ev[0].x,PARKS.oaarau.ev[0].a),z=I(OFFEN.W.tueren[0].x,OFFEN.W.tueren[0].d),L=[a];V[a[1]*N+a[0]]=1;let n=0;while(L.length){const [i,j]=L.pop();n++;for(const [x,y] of [[i+1,j],[i-1,j],[i,j+1],[i,j-1]])if(x>=0&&y>=0&&x<N&&y<M&&!V[y*N+x]&&fr(x,y)){V[y*N+x]=1;L.push([x,y])}}ok(V[z[1]*N+z[0]],'Altstadt und Betonoase hängen zusammen,',(n*4/1e4).toFixed(0),'Hektaren begehbar')}
// Tür zur Betonoase und zurück
start(2);S.count=0;const T=OFFEN.W.tueren[0];setz(T.x-3,T.d,90,1);const n=TUER.nah();ok(n&&n[0]==='obeton','Knopf',n&&n[1]);TUER.rein('obeton');ok(WE==='obeton','in der Betonoase');mode='pause';await new Promise(r=>setTimeout(r,500));const zb=document.getElementById('zurlaax');ok(zb.style.display!=='none'&&/Aarau/.test(zb.textContent),zb.textContent);TUER.raus();ok(WE==='oaarau'&&Math.hypot(OFFEN.px-T.x,OFFEN.pd-T.d)<8,'zurück am Tor');
let st=0,g=0;for(let x=-580;x<1050;x+=6)for(let d=26;d<604;d+=6)if(AAR.kl(x,d)===1){g++;const y=OFFEN.W.Y(x,d);if(Math.abs(OFFEN.W.Y(x+1,d)-y)>.35||Math.abs(OFFEN.W.Y(x,d+1)-y)>.35)st++}ok(st/g<.02,'steiler Belag',(100*st/g).toFixed(1)+' %');
O.push(f?f+' Fehler':'alles gut');return O.join('\n')}"""
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page(viewport={'width':844,'height':390});g.set_default_timeout(100000);g.on('pageerror',lambda m:print('FEHLER',str(m)[:300],(m.stack or '')[:300]))
  g.goto('http://localhost:8886/kantenfuchs11/');g.wait_for_function('window.R3&&R3.ok&&window.TIT',polling=300);print(g.evaluate(JS));b.close()
finally:srv.terminate()

# Variante 11, Runde 47: Sauerländertunnel und Neoprenschuhe. Aufruf: python3 tunnel_t.py <Ordner des Repos>
import subprocess,time,sys
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8874'],cwd=sys.argv[1],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7)
JS=r"""async()=>{window.TEST=1;const O=[];let f=0;const ok=(b,...t)=>{if(!b)f++;O.push((b?'ok ':'FEHLER')+' '+t.join(' '))};S=null;CFG.hand=2;CFG.bleute=2;
const setz=(x,d,t,v,y)=>{const s=S,o=OFFEN,th=t*Math.PI/180;o.setz(th,x-(s.x*Math.cos(th)+s.d*Math.sin(th)),d-(-s.x*Math.sin(th)+s.d*Math.cos(th)));o.px=x;o.pd=d;o.lp=[x,d];o.ly=undefined;o.um=null;UNT.war=0;s.y=y===undefined?AAR.y(x,d)+PER.lift(x,d)+.3:y;s.y=surf(s.x,s.d);s.v=s.v2=v;s.vx=0;s.safe=0;s.air=false;s.fall=null;o.wend=0;mode='play'};
const zu=(z,max,v)=>{// fährt den Punkten nach, lenkt mit den Pfeiltasten
 let i=0,st=0,n=0,hoch=0,tief=9;while(i<z.length&&n<max){const dx=z[i][0]-OFFEN.px,dd=z[i][1]-OFFEN.pd;if(Math.hypot(dx,dd)<2.4){i++;continue}let e=Math.atan2(dx,dd)-OFFEN.th;e-=Math.round(e/6.283185)*6.283185;keyTilt=klem(e*2.2,-1,1);if(Math.abs(e)>1.2)S.v=Math.min(S.v,2.2);else if(S.v<v)S.v=v;upd(1/60);n++;if(S.fall||mode!=='play'){st=1;break}tief=Math.min(tief,S.y-AAR.y(OFFEN.px,OFFEN.pd));hoch=Math.max(hoch,S.y-AAR.y(OFFEN.px,OFFEN.pd))}keyTilt=0;return{i,st,n,hoch,tief,wo:OFFEN.px.toFixed(0)+' '+OFFEN.pd.toFixed(0)+(st?' '+(S.fall&&S.fall.kind||'')+' '+(window.TX||''):'')}};
const c0=crash;crash=function(t){window.TX=t;return c0(t)};
weltStart('oaarau');start(7);S.count=0;const o=OFFEN,th=(a,b)=>Math.atan2(b[0]-a[0],b[1]-a[1])*180/Math.PI,Z=UNT.TU,Q=UNT.R.filter(r=>r.a),aus=r=>[r.x+r.ux*(r.l+5),r.d+r.ud*(r.l+5)];
ok(Q.length===2&&OFFEN.W.wegen<60,'zwei Portale, Dinge weggenommen',OFFEN.W.wegen);
{let st=0;for(let k=0;k<200;k++){upd(1/60);if(S.fall)st=1}ok(!st,'Start',o.px.toFixed(0),o.pd.toFixed(0),st?window.TX:'')}
// Überdeckung: überall liegt genug Boden über der Decke
{let m=9,w='';for(let i=1;i<Z.length;i++)for(let t=0;t<1;t+=.1){const x=Z[i-1][0]+(Z[i][0]-Z[i-1][0])*t,d=Z[i-1][1]+(Z[i][1]-Z[i-1][1])*t;for(const v of [-4,0,4]){const l=Math.hypot(Z[i][0]-Z[i-1][0],Z[i][1]-Z[i-1][1]),X=x-(Z[i][1]-Z[i-1][1])/l*v,D=d+(Z[i][0]-Z[i-1][0])/l*v,h=AAR.y(X,D)-UNT.boden(X,D)-4.6;if(h<m){m=h;w=X.toFixed(0)+' '+D.toFixed(0)}}}ok(m>.1,'Erde über der Decke mindestens',m.toFixed(2),w)}
for(const h of [0,1]){start(0);S.count=0;const p=[aus(Q[0]),...Z,aus(Q[1])];if(h)p.reverse();setz(p[0][0],p[0][1],th(p[0],p[1]),6);const e=zu(p.slice(1),9000,7);ok(e.i===p.length-1&&!e.st&&e.tief<-12,'durch den Tunnel',h?'hinauf':'hinunter',e.i+'/'+(p.length-1),(e.n/60).toFixed(0)+' s','tiefster Punkt',e.tief.toFixed(1),e.wo);ok(Math.abs(S.y-AAR.y(o.px,o.pd))<.7,'  wieder draussen')}
for(const [x,d,t] of [[236,435,20],[236,435,200],[190,485.4,60],[170,512.4,250]]){start(0);S.count=0;let m=-9,st=0;setz(x,d,t,8,UNT.boden(x,d)+.1);for(let k=0;k<240;k++){upd(1/60);if(S.fall)st=1;m=Math.max(m,UNT.sd(o.px,o.pd))}ok(!st&&m<.1&&S.y<AAR.y(o.px,o.pd)-1,'Wand hält',x,d,t,m.toFixed(2),st?window.TX:'')}
{setz(202,469.1,140,6,UNT.boden(202,469.1)+.1);hebAb('jump',8);let h=0;for(let k=0;k<130;k++){upd(1/60);h=Math.max(h,S.y-UNT.boden(o.px,o.pd))}ok(h>1.5&&h<2.9,'Sprung unter der Decke',h.toFixed(2))}
// oben merkt man nichts: quer über den Tunnel
for(const [a,b] of [[[262,452],[252,410]],[[225,455],[200,440]]]){start(0);S.count=0;setz(a[0],a[1],th(a,b),6);let mi=9;const e=zu([b],900,6);ok(e.tief>-.6,'oben bleibt oben',e.tief.toFixed(2),e.wo)}
// Neoprenschuhe nur im Winter-Schnitt
{const n=R3.pruefMensch?1:0;ok(KLEID.N[2].includes('Schuhen'),'Schnitt 2 mit Schuhen',n)}
O.push(f?f+' Fehler':'alles gut');return O.join('\n')}"""
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page(viewport={'width':844,'height':390});g.set_default_timeout(200000);g.on('pageerror',lambda m:print('FEHLER',str(m)[:300],(m.stack or '')[:300]))
  g.goto('http://localhost:8874/kantenfuchs11/');g.wait_for_function('window.R3&&R3.ok&&window.TIT',polling=300);print(g.evaluate(JS));b.close()
finally:srv.terminate()

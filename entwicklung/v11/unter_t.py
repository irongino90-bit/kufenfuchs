# Variante 11, Runde 40: Unterführungen und Brücken in Aarau. Aufruf: python3 unter_t.py <Ordner des Repos>
import subprocess,time,sys
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8872'],cwd=sys.argv[1],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7)
JS=r"""async()=>{window.TEST=1;const O=[];let f=0;const ok=(b,...t)=>{if(!b)f++;O.push((b?'ok ':'FEHLER')+' '+t.join(' '))};S=null;CFG.hand=2;CFG.bleute=2;
const setz=(x,d,t,v,y)=>{const s=S,o=OFFEN,th=t*Math.PI/180;o.setz(th,x-(s.x*Math.cos(th)+s.d*Math.sin(th)),d-(-s.x*Math.sin(th)+s.d*Math.cos(th)));o.px=x;o.pd=d;o.lp=[x,d];o.ly=undefined;o.um=null;UNT.war=0;s.y=y===undefined?AAR.y(x,d)+.5:y;s.y=surf(s.x,s.d);s.v=s.v2=v;s.vx=0;s.safe=0;s.air=false;s.fall=null;o.wend=0;mode='play'};
const zu=(z,max,v)=>{// fährt den Punkten nach, lenkt mit den Pfeiltasten
 let i=0,st=0,n=0,hoch=0,tief=9;while(i<z.length&&n<max){const dx=z[i][0]-OFFEN.px,dd=z[i][1]-OFFEN.pd;if(Math.hypot(dx,dd)<2.4){i++;continue}let e=Math.atan2(dx,dd)-OFFEN.th;e-=Math.round(e/6.283185)*6.283185;keyTilt=klem(e*2.2,-1,1);if(Math.abs(e)>1.2)S.v=Math.min(S.v,2.2);else if(S.v<v)S.v=v;upd(1/60);n++;if(S.fall||mode!=='play'){st=1;break}tief=Math.min(tief,S.y-AAR.y(OFFEN.px,OFFEN.pd));hoch=Math.max(hoch,S.y-AAR.y(OFFEN.px,OFFEN.pd))}keyTilt=0;return{i,st,n,hoch,tief,wo:OFFEN.px.toFixed(0)+' '+OFFEN.pd.toFixed(0)+(st?' '+(S.fall&&S.fall.kind||'')+' '+(window.TX||''):'')}};
const c0=crash;crash=function(t){window.TX=t;return c0(t)};
weltStart('oaarau');start(0);S.count=0;ok(OFFEN.W.wegen<30,'Dinge weggenommen',OFFEN.W.wegen);
const R=UNT.R,G=UNT.G,ob=r=>[r.x+r.ux*(r.l+3),r.d+r.ud*(r.l+3)],un=r=>[r.x,r.d];
const wege=[['Nordost nach Süd',[ob(R[0]),un(R[0]),[236,219],...G[0].p.slice(2,-1),un(R[2]),ob(R[2])]],['Nordwest zur Hauptröhre',[ob(R[1]),un(R[1]),[203,226],[229,236],un(R[0]),ob(R[0])]],['Bahnhof West nach Süd',[ob(R[4]),un(R[4]),[161.2,141],[171,119],[160,114],[165,107],[170,93],[176,77],[181,63],un(R[3]),ob(R[3])]],['Quer unter den Gleisen',[ob(R[4]),un(R[4]),[161.2,141],[171,119],[196,130],[203,139],[225,148],[233,146],[255.5,155],[261,146],[267,131],[278,101],[286,85],[285.6,71],un(R[2]),ob(R[2])]]];
{const fl=t=>[-482.1+t*.4653,511.2-t*.8851],hin=[fl(29),fl(25),fl(12),fl(4),fl(-5),fl(-7),[-479.4,519.2],[-470,522.5],[-460,525.5],[-448,528]];for(const r of [0,1]){const p=r?[...hin].reverse():hin;start(0);S.count=0;setz(p[0][0],p[0][1],Math.atan2(p[1][0]-p[0][0],p[1][1]-p[0][1])*180/Math.PI,4);const e=zu(p.slice(1),6000,3.4);ok(e.i===p.length-1&&!e.st&&e.tief<-2.6,'Flösserstrasse und unter dem Pont Neuf',r?'zurück':'hin',e.i+'/'+(p.length-1),'tiefster Punkt',e.tief.toFixed(1),e.wo,S.y.toFixed(1))}
 const x=fl(8);setz(x[0],x[1],62,6,-12);let m=-9,st=0;for(let k=0;k<200;k++){upd(1/60);if(S.fall)st=1;if(UNT.unter(OFFEN.px,OFFEN.pd,S.y))m=Math.max(m,UNT.sd(OFFEN.px,OFFEN.pd))}ok(!st&&m<.1,'Wand hält an der Flösserstrasse',m.toFixed(2));
 setz(-490,498.9,75,5);let t=0;for(let k=0;k<200;k++){upd(1/60);if(S.y<AAR.y(OFFEN.px,OFFEN.pd)-1.2)t=1}ok(!t,'auf der Strasse darüber bleibt oben',OFFEN.px.toFixed(0),OFFEN.pd.toFixed(0))}
for(const [n,w] of wege)for(const r of [0,1]){const p=r?[...w].reverse():w,a=p[0],b=p[1];start(0);S.count=0;setz(a[0],a[1],Math.atan2(b[0]-a[0],b[1]-a[1])*180/Math.PI,4);const e=zu(p.slice(1),9000,4);ok(e.i===p.length-1&&!e.st&&e.tief<-3,n,r?'zurück':'hin',e.i+'/'+(p.length-1),(e.n/60).toFixed(0)+' s','tiefster Punkt',e.tief.toFixed(1),e.wo);ok(Math.abs(S.y-AAR.y(OFFEN.px,OFFEN.pd))<.6||S.air,'  wieder oben')}
// Wände: schräg in die Wand, bleibt unten im Gang
start(0);S.count=0;for(const [x,d,t] of [[247,190,120],[247,190,240],[270,123,60],[173.3,84,100],[215,143,0]]){let m=-9,o=0,st=0;setz(x,d,t,7,-.6);for(let k=0;k<240;k++){upd(1/60);if(S.fall)st=1;m=Math.max(m,UNT.sd(OFFEN.px,OFFEN.pd));if(!UNT.rampe(OFFEN.px,OFFEN.pd)&&S.y>1.6)o=1}ok(!st&&!o&&m<.1,'Wand hält',x,d,'Kurs',t,'grösster Abstand',m.toFixed(2),st?window.TX:'')}
// Decke
{setz(247,190,163,6,-.6);let h=0;S.vy=0;hebAb('jump',7);for(let k=0;k<120;k++){upd(1/60);h=Math.max(h,S.y-UNT.boden(OFFEN.px,OFFEN.pd))}ok(h<1.1&&S.y<2,'Decke hält',h.toFixed(2))}
// Oben über den Gängen merkt man nichts, das Geländer hält
{setz(262,125,340,6);let mi=9;for(let k=0;k<90;k++){upd(1/60);mi=Math.min(mi,S.y-AAR.y(OFFEN.px,OFFEN.pd))}ok(mi>-.6,'oben über dem Gang bleibt oben',mi.toFixed(2))}
for(const r of R){const x=r.x+r.ux*4-r.ud*5,d=r.d+r.ud*4+r.ux*5;for(const s of [1,-1]){const w=r.w/2+2.4,X=r.x+r.ux*4-r.ud*w*s,D=r.d+r.ud*4+r.ux*w*s;if(AAR.haus(X,D,.5))continue;setz(X,D,Math.atan2(r.ud*s,-r.ux*s)*180/Math.PI,5);let t=0;for(let k=0;k<60;k++){upd(1/60);if(S.y<AAR.y(OFFEN.px,OFFEN.pd)-1)t=1}ok(!t,'Geländer hält',R.indexOf(r),s)}}
// Pont Neuf und Zollrain, hin und zurück; unten durch die Ringstrasse
for(const q of UNT.B){const P=u=>[q.x+q.ux*u,q.d+q.ud*u];for(const r of [0,1]){const p=[P(q.a-2),P(q.l*.3),P(q.l*.6),P(q.b+2)];if(r)p.reverse();start(0);S.count=0;setz(p[0][0],p[0][1],Math.atan2(p[1][0]-p[0][0],p[1][1]-p[0][1])*180/Math.PI,5);const e=zu(p.slice(1),5000,5);ok(e.i===3&&!e.st&&e.hoch>4.5,'Brücke',q.n,r?'zurück':'hin',e.i,'höchstens',e.hoch.toFixed(1),'m über dem Grund',e.wo)}
 start(0);S.count=0;const m=P(q.l*.45);setz(m[0],m[1],q.n==='pont'?70:60,8,-7);let w=0;for(let k=0;k<200;k++){upd(1/60);const b=UNT.deck(OFFEN.px,OFFEN.pd,2);if(!b||S.y<b.y-1)w=1}ok(!w,'Brüstung hält',q.n)}
{start(0);S.count=0;setz(-463,459,56,7);const y=S.y,e=zu([[-446,470],[-425,481]],1500,6);ok(e.i===2&&!e.st&&S.y<-10,'unter dem Zollrain durch',e.i,S.y.toFixed(1),y.toFixed(1),e.wo)}
for(const i of [4,5,8]){start(i);S.count=0;let st=0;for(let k=0;k<600;k++){upd(1/60);if(S.fall)st=1}ok(!st,'Start',PARKS.oaarau.ev[i].name,OFFEN.px.toFixed(0),OFFEN.pd.toFixed(0))}
// Autos auf der Brücke oben, auf der Ringstrasse unten
{const q=UNT.B[1],x=q.x+q.ux*30,d=q.d+q.ud*30,h=Math.atan2(q.ux,q.ud);ok(UNT.auto({h},x,d)-UNT.auto({h:h+1.57},x,d)>4,'Autos auf zwei Ebenen')}
{const g0=OFFEN.grob;let w=0;for(const w_ of ['laax','obeton']){weltStart(w_);start(0);S.count=0;for(let k=0;k<30;k++)upd(1/60);if(S.fall)w=1}ok(!w,'andere Welten laufen')}
O.push(f?f+' Fehler':'alles gut');return O.join('\n')}"""
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page(viewport={'width':844,'height':390});g.set_default_timeout(200000);g.on('pageerror',lambda m:print('FEHLER',str(m)[:300],(m.stack or '')[:300]))
  g.goto('http://localhost:8872/kantenfuchs11/');g.wait_for_function('window.R3&&R3.ok&&window.TIT',polling=300);print(g.evaluate(JS));b.close()
finally:srv.terminate()

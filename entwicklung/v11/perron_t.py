# Variante 11, Runde 46: Bahnhof Aarau. Aufruf: python3 perron_t.py <Ordner des Repos>
import subprocess,time,sys
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8873'],cwd=sys.argv[1],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7)
JS=r"""async()=>{window.TEST=1;const O=[];let f=0;const ok=(b,...t)=>{if(!b)f++;O.push((b?'ok ':'FEHLER')+' '+t.join(' '))};S=null;CFG.hand=2;CFG.bleute=2;
const setz=(x,d,t,v,y)=>{const s=S,o=OFFEN,th=t*Math.PI/180;o.setz(th,x-(s.x*Math.cos(th)+s.d*Math.sin(th)),d-(-s.x*Math.sin(th)+s.d*Math.cos(th)));o.px=x;o.pd=d;o.lp=[x,d];o.ly=undefined;o.um=null;UNT.war=0;s.y=y===undefined?AAR.y(x,d)+PER.lift(x,d)+.3:y;s.y=surf(s.x,s.d);s.v=s.v2=v;s.vx=0;s.safe=0;s.air=false;s.fall=null;o.wend=0;mode='play'};
const zu=(z,max,v)=>{// fährt den Punkten nach, lenkt mit den Pfeiltasten
 let i=0,st=0,n=0,hoch=0,tief=9;while(i<z.length&&n<max){const dx=z[i][0]-OFFEN.px,dd=z[i][1]-OFFEN.pd;if(Math.hypot(dx,dd)<2.4){i++;continue}let e=Math.atan2(dx,dd)-OFFEN.th;e-=Math.round(e/6.283185)*6.283185;keyTilt=klem(e*2.2,-1,1);if(Math.abs(e)>1.2)S.v=Math.min(S.v,2.2);else if(S.v<v)S.v=v;upd(1/60);n++;if(S.fall||mode!=='play'){st=1;break}tief=Math.min(tief,S.y-AAR.y(OFFEN.px,OFFEN.pd));hoch=Math.max(hoch,S.y-AAR.y(OFFEN.px,OFFEN.pd))}keyTilt=0;return{i,st,n,hoch,tief,wo:OFFEN.px.toFixed(0)+' '+OFFEN.pd.toFixed(0)+(st?' '+(S.fall&&S.fall.kind||'')+' '+(window.TX||''):'')}};
const c0=crash;crash=function(t){window.TX=t;return c0(t)};
weltStart('oaarau');start(6);S.count=0;const o=OFFEN,X=PER.xd,L=(x,d)=>PER.lift(x,d),gr=t=>t*180/Math.PI,th=(a,b)=>gr(Math.atan2(b[0]-a[0],b[1]-a[1])),R=UNT.R.filter(r=>r.p),top=()=>S.y-AAR.y(o.px,o.pd);
ok(R.length===11&&AAR.P.filter(h=>h.frei).length===23,'Aufgänge',R.length);
{let st=0,mi=9;for(let k=0;k<240;k++){upd(1/60);if(S.fall)st=1;mi=Math.min(mi,top())}ok(!st&&mi>.3,'Start auf dem Perron',mi.toFixed(2),o.px.toFixed(0),o.pd.toFixed(0),st?window.TX:'')}
// jeder Aufgang hinauf und hinunter. Achse des Gangs auf der Höhe des Aufgangs
R.forEach((r,i)=>{const un=[r.x-r.ux*1.9,r.d-r.ud*1.9],a=[r.x+r.ux*(r.l+3),r.d+r.ud*(r.l+3)];
 for(const h of [0,1]){start(0);S.count=0;const p=h?[a,[r.x+r.ux*r.l,r.d+r.ud*r.l],un]:[un,[r.x+r.ux*r.l,r.d+r.ud*r.l],a];setz(p[0][0],p[0][1],th(p[0],p[1]),4,h?undefined:UNT.boden(un[0],un[1])+.1);const y0=top(),e=zu(p.slice(1),1500,4),y1=top();ok(e.i===2&&!e.st&&(h?y0>.4&&y1<-3:y0<-3&&y1>.4),'Aufgang',i,h?'hinunter':'hinauf',e.i,y0.toFixed(1),y1.toFixed(1),e.wo)}});
// Kante: ohne Sprung hält sie, mit Sprung kommt man hinauf, hinunter geht immer
for(const [u,v,t] of [[27,9.4,-1],[27,-1.1,1],[27,-6.4,-1],[27,-17.6,1],[27,-23.4,-1],[27,15,1]]){const a=X(u,v),b=X(u,v+t*3);start(0);S.count=0;setz(a[0],a[1],th(a,b),4);let mx=-9,st=0;for(let k=0;k<70;k++){upd(1/60);if(S.fall)st=1;mx=Math.max(mx,top())}ok(!st&&mx<.35,'Kante hält',u,v,mx.toFixed(2),st?window.TX:'');
 const c=X(u,v-t*1.2);setz(c[0],c[1],th(a,b),6);hebAb('jump',4.6);st=0;for(let k=0;k<55;k++){upd(1/60);if(S.fall)st=1}ok(!st&&L(o.px,o.pd)>.5&&top()>.4,'mit Sprung hinauf',u,v,top().toFixed(2),st?window.TX:'')}
{const a=X(27,6.5),b=X(27,12);setz(a[0],a[1],th(a,b),5);let st=0;for(let k=0;k<70;k++){upd(1/60);if(S.fall)st=1}ok(!st&&top()<.3,'vom Perron hinunter',top().toFixed(2),st?window.TX:'')}
// schiefe Enden
for(const [u,v,z] of [[-78,4.3,1],[158,4.3,-1],[-78,-11.5,1],[-78,19.5,1]]){const a=X(u,v),b=X(u+z*17,v);start(0);S.count=0;setz(a[0],a[1],th(a,b),5);const e=zu([b],700,5);ok(!e.st&&e.i===1&&top()>.4,'schiefes Ende',u,v,top().toFixed(2),e.wo)}
// Unter den Dächern hindurch, auch beim Busbahnhof
for(const [a,b] of [[[160,175],[212,190]],[X(-60,6.8),X(-20,6.8)]]){start(0);S.count=0;setz(a[0],a[1],th(a,b),6);const e=zu([b],900,6);ok(!e.st&&e.i===1,'unter dem Dach durch',e.wo)}
// Züge: fahren durch den Bahnhof, halten am Perron, streifen ihn nicht
{let w=0,n=0;for(const z of PER.ZUG){for(let i=1;i<z.length;i++){const a=z[i-1],b=z[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]);for(let s=0;s<l;s+=3){const x=a[0]+(b[0]-a[0])*s/l,d=a[1]+(b[1]-a[1])*s/l;for(const q of [-1.43,1.43]){n++;if(L(x-(b[1]-a[1])/l*q,d+(b[0]-a[0])/l*q)>.1)w++}}}}ok(!w,'Lichtraum frei',w,'von',n)}
{const R0=async n=>{for(let k=0;k<n;k++){R3.render(S,fox3());await new Promise(r=>setTimeout(r,5))}};start(6);S.count=0;await R0(3);const Z=PER.z;ok(Z&&Z.length===2,'zwei Züge');for(const z of Z){z.s=z.ha-Math.sign(z.v)*60;z.war=0;z.pause=0;let t=0,h=0,sm=0;for(;t<90;t+=1/30){if(z.pause>0){z.pause-=1/30;h+=1/30;sm=Math.abs(z.s-z.ha);continue}z.s+=z.v*PER.tempo(z)/30;if(Math.abs(z.s-z.ha)>120)break}ok(h>15&&h<18&&sm<1&&t<60,'Zug hält',h.toFixed(0)+' s','daneben',sm.toFixed(1),'ganze Zeit',t.toFixed(0))}
 // stehender Zug schiebt weg, fahrender wirft um
 const w=Z[0].W.find(w=>w.visible);if(w){const c=Math.cos(w.rotation.y),n=Math.sin(w.rotation.y),p=[w.position.x+c*2.2,-w.position.z+n*2.2];Z[0].pause=9;setz(p[0],p[1],th(p,[w.position.x,-w.position.z]),4);let st=0,mi=9;for(let k=0;k<60;k++){upd(1/60);if(S.fall)st=1;mi=Math.min(mi,Math.abs((o.px-w.position.x)*c+(o.pd+w.position.z)*n))}ok(!st&&mi>1.3,'stehender Zug hält',mi.toFixed(2),st?window.TX:'');Z[0].pause=0;Z[0].s=Z[0].ha+300;S.air=false;setz(w.position.x,-w.position.z,0,1);upd(1/60);ok(S.fall&&/Zug/.test(window.TX),'fahrender Zug',window.TX)}}
{let w=0;for(const w_ of ['laax','obeton','osurf3']){weltStart(w_);start(0);S.count=0;for(let k=0;k<30;k++)upd(1/60);if(S.fall)w=1}ok(!w,'andere Welten laufen')}
O.push(f?f+' Fehler':'alles gut');return O.join('\n')}"""
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page(viewport={'width':844,'height':390});g.set_default_timeout(200000);g.on('pageerror',lambda m:print('FEHLER',str(m)[:300],(m.stack or '')[:300]))
  g.goto('http://localhost:8873/kantenfuchs11/');g.wait_for_function('window.R3&&R3.ok&&window.TIT',polling=300);print(g.evaluate(JS));b.close()
finally:srv.terminate()

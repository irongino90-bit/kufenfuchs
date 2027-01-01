# Variante 11, Runde 87: Strasse Erlinsbach–Aarau: ganze Strecke selber fahren, vorspulen, zurück zur Route, Verkehr, aussteigen. Aufruf: python3 strecke_t.py <Ordner des Repos>
import subprocess,time,sys
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8887'],cwd=sys.argv[1],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7)
JS=r"""async()=>{window.TEST=1;const O=[];let f=0;const ok=(b,...t)=>{if(!b)f++;O.push((b?'ok ':'FEHLER')+' '+t.join(' '))};S=null;CFG.hand=0;KB.an=0;pressDeg=()=>0;steerDeg=()=>0;CFG.bleute=2;keyTilt=0;const F=FAHR,o=OFFEN,L=STRA.W.l;
const fahr=(z,max)=>{let n=0,st=0,ab=0,ha=0;const w0=WE;for(;n<max&&WE===w0;n++){const w=STRA.weg(F.x,F.d),u=z>0?w.u:L-w.u,p=STRA.an(Math.min(L,u+4+F.v*.55),z,1.85);let e=Math.atan2(p[0]-F.x,p[1]-F.d)-F.h;e-=Math.round(e/6.283185)*6.283185;keyTilt=klem(e*1.7,-1,1);upd(1/60);if(WE!==w0)break;if(F.zu(F.x,F.d,F.h,F.y,1))st++;ab=Math.max(ab,w.r);if(F.v<.5)ha++;if(S.fall)break}keyTilt=0;return{n,st,ab,ha,fall:!!S.fall}};
weltStart('ostrecke');ok(EVENTS.length===3,'drei Starts');start(0);ok(F.an&&F.vs===0&&STRA.weg(F.x,F.d).u<60,'sitzt im Auto in Erlinsbach');
let r=fahr(1,20000);ok(WE==='oaarau'&&F.an&&r.st===0&&!r.fall&&r.ha<60,'selber nach Aarau gefahren',(r.n/60).toFixed(0)+' s','Abstand max '+r.ab.toFixed(1),'steht '+r.ha,WE,F.x.toFixed(0),F.d.toFixed(0));
ok(F.y-AAR.y(F.x,F.d)>4,'auf dem Pont Neuf');
weltStart('ostrecke');start(1);CFG.bleute=1;r=fahr(-1,24000);ok(WE==='oerli'&&F.an&&r.st===0&&!r.fall,'mit Verkehr zurück nach Erlinsbach',(r.n/60).toFixed(0)+' s','steht '+r.ha,WE);
// vorspulen
weltStart('ostrecke');start(0);for(let i=0;i<120;i++)upd(1/60);F.vorspulen();ok(F.vs===1,'vorspulen an');let n=0,sp=0,mx=0,hx=F.x,hd=F.d;for(;n<9000&&WE==='ostrecke';n++){upd(1/60);if(WE!=='ostrecke')break;sp=Math.max(sp,Math.hypot(F.x-hx,F.d-hd));hx=F.x;hd=F.d;mx=Math.max(mx,F.v);if(n===900){F.vorspulen();ok(!F.vs&&F.v<=13&&!F.zu(F.x,F.d,F.h,F.y),'mitten drin selber fahren');for(let i=0;i<60;i++)upd(1/60);ok(!S.fall&&F.an,'fährt weiter');F.vorspulen();hx=F.x;hd=F.d}}ok(WE==='oaarau'&&F.an&&sp<1.2,'vorgespult bis Aarau',(n/60).toFixed(0)+' s, Spitze '+mx.toFixed(0)+' m/s, grösster Schritt '+sp.toFixed(2));
// neben der Strasse: zurück zur Route
{const zz=(a=>()=>{a=(a*1664525+1013904223)%4294967296;return a/4294967296})(87);weltStart('ostrecke');start(0);let n=0,gut=0,tm=0,st=0;for(let t=0;t<30;t++){let x,d,h,k=0;do{const p=STRA.an(60+zz()*(L-120),1,(zz()<.5?-1:1)*(16+zz()*90));x=p[0];d=p[1];h=zz()*6.28;F.hx=1e9;F.sammle(x,d)}while(k++<300&&(!OFFEN.W.innen(x,d)||F.zu(x,d,h,F.gy(x,d))));if(k>300)continue;F.x=x;F.d=d;F.h=h;F.y=F.gy(x,d);F.v=0;F.k=0;F.an=1;F.hx=1e9;S.fall=null;mode='play';F.setz();F.zurueck();n++;let i=0;for(;i<2400&&F.rz;i++){upd(1/60);if(F.zu(F.x,F.d,F.h,F.y,1))st++}const w=STRA.weg(F.x,F.d);if(!F.rz&&w.r<4&&!S.fall){gut++;tm+=i/60}}ok(n>20&&gut===n&&!st,'zurück zur Route',gut+'/'+n,'im Mittel '+(tm/gut).toFixed(0)+' s',st)}
F.v=0;F.aus();for(let i=0;i<60&&F.an;i++)upd(1/60);ok(!F.an,'ausgestiegen');for(let i=0;i<120;i++)upd(1/60);ok(mode==='play'||S.fall,'zu Fuss oder mit dem Brett unterwegs');
start(2);S.count=0;ok(!F.an&&F.da&&Math.hypot(F.x-o.px,F.d-o.pd)<75,'freie Fahrt, Auto in der Nähe',Math.hypot(F.x-o.px,F.d-o.pd).toFixed(0)+' m');
{let t=1e9;for(let u=0;u<L;u+=5){const p=STRA.an(u,1,0);t=Math.min(t,STRA.y(p[0],p[1])-(p[0]>900?STRA.sp(p[0]):-99));if(STRA.haus(p[0],p[1],3.4))t=-99}ok(t>1,'Strasse überall frei und über dem Wasser',t.toFixed(1))}
O.push(f?f+' Fehler':'alles gut');return O.join('\n')}"""
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page(viewport={'width':844,'height':390});g.set_default_timeout(400000);g.on('pageerror',lambda m:print('FEHLER',str(m)[:300],(m.stack or '')[:300]))
  g.goto('http://localhost:8887/kantenfuchs11/');g.wait_for_function('window.R3&&R3.ok&&window.TIT',polling=300);print(g.evaluate(JS));b.close()
finally:srv.terminate()

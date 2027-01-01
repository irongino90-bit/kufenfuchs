# Variante 11, Runde 94: Homespot und Pont Neuf direkt verbunden: abbiegen, Dammweg, aussteigen, wieder einsteigen, zu Fuss. Aufruf: python3 homezu_t.py <Ordner des Repos>
import subprocess,time,sys
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8889'],cwd=sys.argv[1],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7)
JS=r"""async()=>{window.TEST=1;const O=[];let f=0;const ok=(b,...t)=>{if(!b)f++;O.push((b?'ok ':'FEHLER')+' '+t.join(' '))};S=null;CFG.hand=0;KB.an=0;pressDeg=()=>0;steerDeg=()=>0;CFG.bleute=2;keyTilt=0;const F=FAHR,o=OFFEN,L=STRA.W.l;
const fahr=(z,max)=>{let n=0,st=0,ab=0,ha=0;const w0=WE;for(;n<max&&WE===w0;n++){const w=STRA.weg(F.x,F.d),u=z>0?w.u:L-w.u,p=STRA.an(Math.min(L,u+4+F.v*.55),z,1.85);let e=Math.atan2(p[0]-F.x,p[1]-F.d)-F.h;e-=Math.round(e/6.283185)*6.283185;keyTilt=klem(e*1.7,-1,1);upd(1/60);if(WE!==w0)break;if(F.zu(F.x,F.d,F.h,F.y,1))st++;ab=Math.max(ab,w.r);if(F.v<.5)ha++;if(S.fall)break}keyTilt=0;return{n,st,ab,ha,fall:!!S.fall}};
const Z=STRA.Z,LZ=Z.l,zf=(z,max,wo)=>{let n=0,st=0,ab=0;const w0=WE;for(;n<max&&WE===w0;n++){const w=STRA.weg(F.x,F.d,Z),u=z>0?w.u:LZ-w.u;if(z<0&&u>LZ-14)break;const p=STRA.anZ(Math.min(LZ,u+4+F.v*.55),z,.9);let e=Math.atan2(p[0]-F.x,p[1]-F.d)-F.h;e-=Math.round(e/6.283185)*6.283185;keyTilt=klem(e*1.7,-1,1);upd(1/60);if(WE!==w0)break;if(F.zu(F.x,F.d,F.h,F.y,1))st++;ab=Math.max(ab,w.r);if(S.fall)break}keyTilt=0;return{n,st,ab,fall:!!S&&!!S.fall}};
// Dammweg: überall über dem Kanal, frei, nicht zu steil
{let t=1e9,h=0,k=0,y0=null,wo='';for(let u=0;u<LZ;u+=2){for(const q of [-1.9,0,1.9]){const p=STRA.anZ(u,1,q),y=STRA.y(p[0],p[1]);if(u>110)t=Math.min(t,y-STRA.CK);const hh=STRA.haus(p[0],p[1],.05),kk=STRA.kl(p[0],p[1])===5;if(hh||kk){h++;wo+=' '+u+'/'+q+(hh?'H'+hh.h:'W')}}const p=STRA.anZ(u,1,0),y=OFFEN.W?STRA.y(p[0],p[1]):0;if(y0!==null)k=Math.max(k,Math.abs(y-y0)/2);y0=y}ok(t>.25&&!h&&k<.14,'Dammweg trocken und frei',LZ.toFixed(0)+' m, tiefste Stelle '+t.toFixed(2)+' m über dem Kanal, Steigung '+(k*100).toFixed(0)+' %',h+wo)}
// aus beiden Richtungen abbiegen, das Auto findet die Einfahrt selber
const qx=Z.p[0],uq=STRA.weg(qx[0],qx[1]).u;CFG.bleute=1;for(const z of [1,-1]){weltStart('ostrecke');start(z>0?0:1);const a=STRA.an((z>0?uq:L-uq)-130,z,1.85);[F.x,F.d,F.h]=a;F.y=F.gy(a[0],a[1]);F.v=12;F.hx=1e9;F.setz();F.abbiegen();let n=0;for(;n<3000&&F.rz;n++)upd(1/60);const w=STRA.route(F.x,F.d);ok(!F.rz&&w.k===Z&&w.r<2.5&&!S.fall&&w.u<80,'abgebogen von '+(z>0?'Erlinsbach':'Aarau'),(n/60).toFixed(0)+' s',w.u.toFixed(0),w.r.toFixed(1))}
// selber bis zum Homespot
let r=zf(1,14000);ok(WE==='aare'&&r.st===0&&!r.fall,'selber auf dem Damm zum Homespot',(r.n/60).toFixed(0)+' s','Abstand max '+r.ab.toFixed(1));
ok(!F.an&&PARKT.hier()&&S.sw&&S.sw.frei&&Math.abs(S.d-2879)<2,'ausgestiegen, Auto steht neben der Brücke',S.x.toFixed(0),S.d.toFixed(0));const T1=WST.wahl().map(q=>q[0]);ok(T1.includes('Seil ausziehen und starten')&&T1.includes('Gleich losfahren'),'Wahl am Kanal',T1.join(', '));
S.x=PARKT.hier()[0]-4;S.d=PARKT.hier()[1]-5;ok(WST.wahl().some(q=>q[0]==='Ins Auto'),'beim Auto: einsteigen');const art=PARKT.m.a;WST.wahl().find(q=>q[0]==='Ins Auto')[1]();ok(WE==='ostrecke'&&F.an&&STRA.route(F.x,F.d).k===Z&&F.art()===art&&!F.zu(F.x,F.d,F.h,F.y),'wieder auf dem Damm im gleichen Auto');
r=zf(-1,14000);ok(r.n>3000&&!r.st&&!r.fall&&STRA.route(F.x,F.d).r<9&&STRA.weg(F.x,F.d).r<26,'zurück bis zur Hauptstrasse',(r.n/60).toFixed(0)+' s',STRA.weg(F.x,F.d).r.toFixed(0));
// vorspulen auf dem Damm, beide Richtungen
start(3);ok(F.an&&STRA.route(F.x,F.d).k===Z&&F.rich(STRA.route(F.x,F.d))===1,'Start «Fahrt zum Homespot»');F.vorspulen();let n=0,sp=0,hx=F.x,hd=F.d;for(;n<6000&&WE==='ostrecke';n++){upd(1/60);if(WE!=='ostrecke')break;sp=Math.max(sp,Math.hypot(F.x-hx,F.d-hd));hx=F.x;hd=F.d}ok(WE==='aare'&&sp<1.2,'vorgespult zum Homespot',(n/60).toFixed(0)+' s, grösster Schritt '+sp.toFixed(2));
HOMEZU.weg();F.vorspulen();for(n=0;n<6000&&F.vs;n++)upd(1/60);ok(WE==='ostrecke'&&F.an&&!F.vs&&STRA.weg(F.x,F.d).r<40&&!F.zu(F.x,F.d,F.h,F.y),'vorgespult bis vor die Hauptstrasse',(n/60).toFixed(0)+' s');
// Winde: normaler Ablauf geht weiter
HOMEZU.hin();WST.wahl()[0][1]();ok(S.sw&&S.sw.p==='bereit'&&S.d<2000,'Seil ausgezogen, bereit',S.d.toFixed(0));WST.wahl()[0][1]();for(let i=0;i<240;i++)upd(1/60);ok(!S.sw&&S.v>3||S.fall,'Winde zieht',S.v.toFixed(1));
// zu Fuss: Dammweg, Homespot, zurück, Pont Neuf, Aarau
weltStart('ostrecke');start(2);S.count=0;{const q=OFFEN.W.tueren[0];TUER.ort(q.x,q.d);F.da=0;const t=TUER.nah();ok(t&&t[0]==='aare'&&t[1]==='Zum Homespot','Tür am Ende des Dammwegs',t&&t[1]);TUER.rein('aare');ok(WE==='aare'&&S.sw&&S.sw.frei&&S.d>2860,'zu Fuss am Homespot');const u=TUER.nah();ok(u&&u[0]==='ostrecke','Tür zurück',u&&u[1]);TUER.rein('ostrecke');ok(WE==='ostrecke'&&!F.an&&Math.hypot(OFFEN.px-q.x,OFFEN.pd-q.d)<30,'wieder auf dem Dammweg')}
weltStart('aare');start(EVENTS.findIndex(e=>e.id==='bneuf'));S.count=0;WST.los('lauf',{frei:1,sd:1,th:0,cam:0});S.d=724;S.x=WST.ufer(724,1);{const t=TUER.nah();ok(t&&t[0]==='oaarau','vom Pont Neuf nach Aarau',t&&t[1]);TUER.rein('oaarau');ok(WE==='oaarau'&&Math.hypot(OFFEN.px+369,OFFEN.pd-544)<3&&!S.fall,'steht in Aarau am Ufer');for(let i=0;i<60;i++)upd(1/60);ok(mode==='play','läuft weiter');const t2=TUER.nah();ok(t2&&t2[0]==='aare','und wieder hinunter');TUER.rein('aare');ok(WE==='aare'&&TUER.vw==='oaarau','hin');TUER.raus();ok(WE==='oaarau','und zurück')}
// ohne Auto am Homespot kein Einsteigen
PARKT.m=null;weltStart('aare');start(0);ok(!HOMEZU.auto(),'ohne Auto kein «Ins Auto»');
O.push(f?f+' Fehler':'alles gut');return O.join('\n')}"""
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page(viewport={'width':844,'height':390});g.set_default_timeout(400000);g.on('pageerror',lambda m:print('FEHLER',str(m)[:300],(m.stack or '')[:300]))
  g.goto('http://localhost:8889/kantenfuchs11/');g.wait_for_function('window.R3&&R3.ok&&window.TIT',polling=300);print(g.evaluate(JS));b.close()
finally:srv.terminate()

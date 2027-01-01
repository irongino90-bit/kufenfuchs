# Variante 11, Runde 51: Auto in Erlinsbach, Fahrt nach Aarau und zurück. Aufruf: python3 autoe_t.py <Ordner des Repos>
import subprocess,time,sys
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8879'],cwd=sys.argv[1],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7)
JS=r"""async()=>{window.TEST=1;const O=[];let f=0;const ok=(b,...t)=>{if(!b)f++;O.push((b?'ok ':'FEHLER')+' '+t.join(' '))};S=null;CFG.hand=2;CFG.bleute=2;
const setz=(x,d,t,v,y)=>{const s=S,o=OFFEN,th=t*Math.PI/180;o.setz(th,x-(s.x*Math.cos(th)+s.d*Math.sin(th)),d-(-s.x*Math.sin(th)+s.d*Math.cos(th)));o.px=x;o.pd=d;o.lp=[x,d];o.ly=undefined;o.um=null;UNT.war=0;s.y=y===undefined?AAR.y(x,d)+PER.lift(x,d)+.3:y;s.y=surf(s.x,s.d);s.v=s.v2=v;s.vx=0;s.safe=0;s.air=false;s.fall=null;o.wend=0;mode='play'};
const zu=(z,max,v)=>{// fährt den Punkten nach, lenkt mit den Pfeiltasten
 let i=0,st=0,n=0,hoch=0,tief=9;while(i<z.length&&n<max){const dx=z[i][0]-OFFEN.px,dd=z[i][1]-OFFEN.pd;if(Math.hypot(dx,dd)<2.4){i++;continue}let e=Math.atan2(dx,dd)-OFFEN.th;e-=Math.round(e/6.283185)*6.283185;keyTilt=klem(e*2.2,-1,1);if(Math.abs(e)>1.2)S.v=Math.min(S.v,2.2);else if(S.v<v)S.v=v;upd(1/60);n++;if(S.fall||mode!=='play'){st=1;break}tief=Math.min(tief,S.y-AAR.y(OFFEN.px,OFFEN.pd));hoch=Math.max(hoch,S.y-AAR.y(OFFEN.px,OFFEN.pd))}keyTilt=0;return{i,st,n,hoch,tief,wo:OFFEN.px.toFixed(0)+' '+OFFEN.pd.toFixed(0)+(st?' '+(S.fall&&S.fall.kind||'')+' '+(window.TX||''):'')}};
const c0=crash;crash=function(t){window.TX=t;return c0(t)};
const F=FAHR,o=OFFEN;keyTilt=0;let druck=0;pressDeg=()=>druck;CFG.hand=0;KB.an=0;steerDeg=()=>0;CFG.bleute=2;
const rein=()=>{F.ort(F.x+Math.cos(F.h)*-1.9,F.d+Math.sin(F.h)*1.9,F.h);S.v=0;S.air=false;S.safe=0;return F.ein()};
const fahre=(Z,max)=>{const w0=WE;let i=0,n=0,st=0;for(;n<max&&i<Z.length&&WE===w0&&!REISE.an;n++){const z=Z[i],dx=z[0]-F.x,dd=z[1]-F.d;if(Math.hypot(dx,dd)<4.5){i++;continue}let e=Math.atan2(dx,dd)-F.h;e-=Math.round(e/6.283185)*6.283185;keyTilt=klem(e*1.7,-1,1);upd(1/60);if(F.zu(F.x,F.d,F.h,F.y,1))st++;if(S.fall)break}keyTilt=0;return{i,n,st,fall:!!S.fall}};
const art0=REISE.art;weltStart('oerli');EVENTS.forEach((e,i)=>{start(i);S.count=0;const r=Math.hypot(F.x-o.px,F.d-o.pd);ok(F.da&&r<60&&!F.zu(F.x,F.d,F.h,F.y),'bereit bei',e.name,r.toFixed(0)+' m')});
start(0);S.count=0;ok(rein(),'eingestiegen beim Shop',F.x.toFixed(0),F.d.toFixed(0));
// Dem Dorf nach Süden folgen: Hauptstrasse, rechte Spur
{const K=AWEG.oerli.K(),W=[];F.x=0;for(const d of [150,130,110,95,80,65,50,38,28,22]){let b=9e9,m=null;for(const e of K)if(e.b>7)for(let u=0;u<e.l;u++)for(const z of [1,-1]){const p=AVK.bei(e,u,z),q=Math.abs(p[1]-d);if(p[3]<-.5&&q<b&&Math.abs(p[0]-12)<14){b=q;m=p}}W.push([m[0]+m[3]*1.8,m[1]-m[2]*1.8])}
 F.x=W[0][0];F.d=W[0][1]+12;F.h=Math.PI;F.y=ERL.y(F.x,F.d);F.v=0;F.hx=1e9;const r=fahre(W,3000);ok(WE==='ostrecke'&&F.an&&STRA.zi===1&&!r.st&&!r.fall,'aus dem Dorf hinaus: auf der Strasse nach Aarau',r.i,F.x.toFixed(0)+' '+F.d.toFixed(0),(r.n/60).toFixed(0)+' s')}
F.reise('oaarau');ok(WE==='oaarau'&&F.an&&mode==='play'&&!F.zu(F.x,F.d,F.h,F.y)&&F.y-AAR.y(F.x,F.d)>4,'in Aarau auf dem Pont Neuf, weiter im Auto',F.x.toFixed(0),F.d.toFixed(0),'Höhe',(F.y-AAR.y(F.x,F.d)).toFixed(1));ok(REISE.art===art0&&REISE.hier==='aarau','Wahl der Hinfahrt unverändert',REISE.art);
{const q=UNT.B[0],P=(u,v)=>[q.x+q.ux*u-q.ud*v,q.d+q.ud*u+q.ux*v];let r=fahre([P(70,2.2),P(40,2.2),P(10,2),P(-6,1.5)],3000);ok(r.i===4&&!r.st&&!r.fall&&WE==='oaarau','über die Brücke in die Stadt',r.i,F.x.toFixed(0)+' '+F.d.toFixed(0));
 F.x=P(-3,-2)[0];F.d=P(-3,-2)[1];F.h=Math.atan2(q.ux,q.ud);F.y=OFFEN.W.Y(F.x,F.d);S.y=F.y;F.v=0;F.hx=1e9;r=fahre([P(20,-2.2),P(60,-2.2),P(100,-2.2),P(q.l,-1.5),[-525,630]],4000);ok(WE==='ostrecke'&&STRA.zi===-1&&!r.st,'zurück über die Brücke: Strasse nach Erlinsbach',r.i,F.x.toFixed(0)+' '+F.d.toFixed(0))}
F.reise('oerli');ok(WE==='oerli'&&F.an&&!F.zu(F.x,F.d,F.h,F.y)&&Math.cos(F.h)>.8,'in Erlinsbach, Blick ins Dorf',F.x.toFixed(0),F.d.toFixed(0));for(let k=0;k<200;k++)upd(1/60);ok(WE==='oerli'&&!REISE.an&&F.d>50,'fährt ins Dorf, kein Zurückspringen',F.d.toFixed(0));
F.aus();for(let k=0;k<120&&F.an;k++)upd(1/60);ok(!F.an&&!ERL.haus(o.px,o.pd,.2),'ausgestiegen in Erlinsbach');
// Autobahn: am Ostrand von Aarau öffnet sich die Karte
{weltStart('oaarau');start(0);S.count=0;const T=AWEG.oaarau.tore[1],hin=()=>{const p=aSpur(AVK.K,1000,347,1,0,2.2);F.x=p[0];F.d=p[1];F.h=p[2];F.y=AAR.y(F.x,F.d);F.v=0;F.hx=1e9;F.da=1;if(!F.an)rein();F.torT=0;return fahre([[1022,351],[T.x,T.d-2],[T.x+8,T.d]],1500)};
 let r=hin();const on=()=>document.getElementById('spotm').classList.contains('on');ok(on()&&mode==='pause'&&F.fern===T&&!r.st,'Karte offen an der Autobahn',F.x.toFixed(0)+' '+F.d.toFixed(0));
 document.querySelector('#spotm .zur').click();ok(!on()&&mode==='play'&&F.an&&!F.fern&&Math.sin(F.h)<-.5&&!F.zu(F.x,F.d,F.h,F.y),'Zurück: gewendet, weiter im Auto',F.x.toFixed(0)+' '+F.d.toFixed(0));for(let k=0;k<240;k++)upd(1/60);ok(mode==='play'&&F.an,'fährt in die Stadt',F.x.toFixed(0));
 r=hin();document.querySelector('.pin[data-id=zh]').dispatchEvent(new KeyboardEvent('keydown',{key:'Enter'}));document.querySelector('#spotm .lv button').click();ok(REISE.an&&REISE.b==='zh'&&REISE.art===F.art(),'Fahrt nach Zürich mit dem eigenen Auto',REISE.art);REISE.ende();await new Promise(r=>setTimeout(r,1500));ok(WE==='osurf3'&&mode==='play'&&!!S&&!F.an&&!F.fern&&REISE.art===art0,'in Zürich angekommen, Wahl unverändert',WE,mode)}
// Betonoase: vor dem Tor aussteigen, hinein, wieder heraus, das Auto steht noch da
{weltStart('oaarau');start(2);S.count=0;let g=null;for(let r=6;r<16&&!g;r+=1)for(let w=0;w<6.28&&!g;w+=.3){const x=1006+Math.cos(w)*r,d=262+Math.sin(w)*r;F.hx=1e9;F.sammle(x,d);if(!F.zu(x,d,1,AAR.y(x,d)))g=[x,d]}F.x=g[0];F.d=g[1];F.h=1;F.y=AAR.y(...g);F.hx=1e9;ok(rein(),'vor dem Tor im Auto');TUER.rein('obeton');for(let k=0;k<20;k++)upd(1/60);ok(WE==='obeton'&&!F.an&&!F.da,'zu Fuss in der Betonoase');TUER.raus();ok(WE==='oaarau'&&F.da&&!F.an&&Math.hypot(F.x-g[0],F.d-g[1])<.01&&Math.hypot(o.px-F.x,o.pd-F.d)>1.4,'das Auto steht noch da',Math.hypot(o.px-F.x,o.pd-F.d).toFixed(1)+' m');for(let k=0;k<30;k++)upd(1/60);ok(!S.fall,'daneben, kein Sturz')}
// kreuz und quer durchs Dorf
{let st=0,n=0,fa=0;const zz=(a=>()=>{a=(a*1664525+1013904223)%4294967296;return a/4294967296})(51);for(let t=0;t<25;t++){start(1);S.count=0;let x,d,k=0;do{x=-150+zz()*260;d=40+zz()*210;F.hx=1e9;F.h=zz()*6.28;F.y=ERL.y(x,d);F.sammle(x,d)}while(F.zu(x,d,F.h,F.y)&&k++<400);F.x=x;F.d=d;F.v=0;if(!rein()||F.zu(F.x,F.d,F.h,F.y))continue;n++;druck=12;for(let q=0;q<360&&WE==='oerli'&&F.an;q++){keyTilt=Math.sin(q*.011+t)*.35;upd(1/60);if(F.zu(F.x,F.d,F.h,F.y,1))st++;if(S.fall)fa++}if(WE!=='oerli'){weltStart('oerli')}druck=0}keyTilt=0;ok(n>15&&!st&&!fa,'Vollgas durchs Dorf: nie in etwas',n,st,fa)}
{let w=0;for(const w_ of ['laax','obeton']){weltStart(w_);start(0);S.count=0;for(let k=0;k<30;k++)upd(1/60);if(S.fall||F.da)w=1}ok(!w,'andere Welten ohne Auto')}
O.push(f?f+' Fehler':'alles gut');return O.join('\n')}"""
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page(viewport={'width':844,'height':390});g.set_default_timeout(200000);g.on('pageerror',lambda m:print('FEHLER',str(m)[:300],(m.stack or '')[:300]))
  g.goto('http://localhost:8879/kantenfuchs11/');g.wait_for_function('window.R3&&R3.ok&&window.TIT',polling=300);r=g.evaluate(JS);print(r);b.close()
finally:srv.terminate()

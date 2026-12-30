# Variante 11, Runde 32: BMX. Aufruf: python3 bmx_t.py <Ordner mit kantenfuchs11> [Bild vom Rail]. Prüft: Fahrt mit BMX und Skateboard Schritt für Schritt gleich, Namen, Trickliste, Umschalten
import subprocess,time,sys,json
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8899'],cwd=sys.argv[1],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7)
F=r"""bmx=>{window.TEST=1;let T0=1000;performance.now=()=>T0*1000;tiltSm=0;keyTilt=0;RIDER.d.bmx=bmx;let r=7;Math.random=()=>(r=(r*16807)%2147483647)/2147483647;CFG.hand=2;S=null;weltStart('ostadt');start(0);S.count=0;const L=[],N=[],t0=toast;toast=function(t){N.push(String(t));return t0.apply(this,arguments)};
for(let i=0;i<2400;i++){HAND.jx=Math.sin(i/47)*.5;HAND.jy=Math.sin(i/90)*.4;if(i%150===20)FUSS.push(3);if(i%210===120)whip(9);if(i%210===126&&S.air)brettFlip(['Kickflip','360 Flip','Heelflip'][(i/210|0)%3],.35);T0+=1/60;upd(1/60);if(i%40===0)L.push([S.x,S.d,S.y,S.v,S.score].map(q=>q.toFixed(4)).join())}toast=t0;return{L:L.join('|'),p:S.score,n:[...new Set(N)],pl:(S.pl||[]).map(q=>q[0])}}"""
J=r"""D=>{const O=[];let f=0;const ok=(b,...t)=>{if(!b)f++;O.push((b?'ok    ':'FALSCH')+' '+t.join(' '))},[a,c,b]=D,N=t=>BMX.name(t);ok(a.L===c.L,'zweimal Skateboard ist gleich (Kontrolle)',a.p,c.p);ok(a.L===b.L&&a.p===b.p,'gleiche Fahrt, gleiche Punkte',a.p,b.p);O.push('      Skateboard: '+a.n.slice(0,9).join(' / '));O.push('      BMX:        '+b.n.slice(0,9).join(' / '));
ok(!/Kickflip|Heelflip|360 Flip|\bOllie/.test(b.n.join()),'keine Skate-Namen in den Meldungen');ok(JSON.stringify(a.pl)===JSON.stringify(b.pl),'Aufgaben und Titel zählen gleich');
for(const [x,y] of [['Kickflip','Barspin'],['Double Kickflip','Double Barspin'],['Frontside 180 360 Flip','Frontside 180 Tailwhip'],['Boardslide','Crank Slide'],['50-50 am Coping','Double Peg am Coping'],['Whip-Ollie Indy','Bunnyhop Tabletop'],['Manual','Manual'],['Aufs Brett steigen','Aufs Rad steigen'],['Lande drei Boardflips','Lande drei Radtricks'],['Mute','X-Up']])ok(N(x)===y,x,'→',N(x));
RIDER.d.bmx=1;weltStart('obeton');start(0);ok(BMX.an()&&TRL.sport()==='BMX','Betonoase mit BMX');const L=TRL.liste.BMX.map(g=>g[0]+': '+g[1].map(q=>q[0]).join(', '));ok(L.length>5&&!/Kickflip|Ollie|Boardslide/.test(L.join()),'Trickliste\n        '+L.join('\n        '));
const v=TRL.zahl('BMX','Barspin');toast('Kickflip +50');ok(TRL.zahl('BMX','Barspin')===v+1,'Barspin gezählt, einmal');for(const w of ['laax','osee','obipp','osurf3'])ok((weltStart(w),!BMX.an()),'kein BMX in',w);weltStart('oerli');ok(BMX.an(),'BMX in Erlinsbach');RIDER.d.bmx=0;ok(!BMX.an()&&TRL.sport()==='Skateboard','ausgeschaltet');O.push(f?f+' Fehler':'alles gut');return O.join('\n')}"""
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page(viewport={'width':844,'height':390});g.set_default_timeout(150000);g.on('pageerror',lambda m:print('FALSCH',str(m)[:300]));D=[]
  def neu():g.goto('http://localhost:8899/kantenfuchs11/');g.evaluate('localStorage.clear()');g.reload();g.wait_for_function('window.R3&&R3.ok&&R3.skel',polling=300)
  for q in (0,0,1):neu();D.append(g.evaluate(F,q))
  neu();print(g.evaluate(J,D))
  if len(sys.argv)>2:
    neu();g.add_style_tag(content='button,#hud,canvas~div{visibility:hidden!important}')
    print(g.evaluate("""async()=>{RIDER.d.bmx=1;RIDER.merk();window.TEST=1;CFG.zeit=1;CFG.hand=2;show('');weltStart('oerli');start(1);S.count=0;const O=OFFEN,s=S,th=Math.PI/2,x=30,d=151;O.setz(th,x-(s.x*Math.cos(th)+s.d*Math.sin(th)),d-(-s.x*Math.sin(th)+s.d*Math.cos(th)));O.px=x;O.pd=d;O.lp=[x,d];O.ly=undefined;O.um=null;s.y=surf(s.x,s.d);s.v=s.v2=6;let z=0;for(let i=0;i<120&&!S.grind;i++){if(OFFEN.px>31.5&&!z){z=1;hebAb('jump',3)}upd(1/60)}for(let i=0;i<18;i++)upd(1/60);for(let i=0;i<20;i++){window.FOTOK={a:1.15,e:.2,r:3.4};R3.render(S,fox3());await new Promise(r=>setTimeout(r,30))}return['Rail',S.grind?1:0,OFFEN.px,OFFEN.pd]}"""));g.screenshot(path=sys.argv[2])
    g.evaluate("window.FOTOK=null;show('menu');document.querySelectorAll('#menu button').forEach(b=>{if(/Mein Rider/.test(b.textContent))b.click()})");g.add_style_tag(content='button,canvas~div{visibility:visible!important}');g.wait_for_timeout(1500);g.evaluate("document.querySelectorAll('#riderm .reit button')[2].click()");g.wait_for_timeout(3500);g.screenshot(path=sys.argv[2].replace('.png','_menu.png'))
  b.close()
finally:srv.terminate()

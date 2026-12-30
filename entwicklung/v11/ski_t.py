# Variante 11, Runde 27: Ski. Aufruf: python3 ski_t.py <Ordner mit kantenfuchs11>. Prüft im Browser: Fahrt mit Ski und Snowboard Schritt für Schritt gleich, Namen, Trickliste
import subprocess,time,sys
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8888'],cwd=sys.argv[1],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7)
JS=r"""(()=>{window.TEST=1;const O=[],aus=(...t)=>{O.push(t.join(' '));return O.join('\n')};let f=0,T0=0;const ok=(b,...t)=>{if(!b)f++;aus(b?'ok    ':'FALSCH',...t)},MR=Math.random;
const PN=performance.now.bind(performance);performance.now=()=>T0*1000;const fahrt=ski=>{T0=1000;tiltSm=0;keyTilt=0;RIDER.d.ski=ski;let r=7;Math.random=()=>(r=(r*16807)%2147483647)/2147483647;CFG.hand=2;S=null;weltStart('oshred');start(0);S.count=0;const L=[],n=[];for(let i=0;i<1500;i++){HAND.jx=Math.sin(i/60)*.7;HAND.jy=0;if(i%170===100)whip(9);if(i%170===108&&S.air)grabStart();T0+=1/60;upd(1/60);if(i%50===0)L.push([S.x,S.d,S.y,S.v].map(v=>v.toFixed(4)).join());if(S.trickN&&n[n.length-1]!==S.trickN)n.push(S.trickN)}HAND.jx=0;return{L:L.join('|'),n,p:S.score}};
const q=fahrt(NUR);if(NUR<2&&!window.ZWEI)return JSON.stringify(q);const[z,a,b]=window.ZWEI;ok(z.L===a.L,'zweimal Snowboard ist gleich (Kontrolle)',z.p,a.p);ok(a.L===b.L&&a.p===b.p,'gleiche Fahrt, gleiche Punkte',a.p,b.p);aus('      Snowboard:',a.n.join(', '),'\n      Ski:      ',b.n.join(', '));
ok(!/Indy|Melon|Method|Frontside|Backside|Ollie|Boardslide/.test(b.n.join()),'keine Snowboard-Namen mit Ski');
const N=t=>SKI.name(t);ok(N('Switch Frontside 360 Indy')===(CFG.foot===1?'Switch Links 360 Safety':'Switch Rechts 360 Safety'),N('Switch Frontside 360 Indy'));ok(N('Boardslide')==='Rail Slide'&&N('50-50')==='Längs Slide',N('Boardslide'),N('50-50'));
const L=TRL.liste.Ski.map(g=>g[1].map(q=>[q[0],String(q[1])])).flat();ok(L.length>15,'Trickliste Ski',L.map(q=>q[0]).join(', '));for(const [n,p] of [['Backside 360 Method','Blunt'],['Whip-Ollie Backflip','Backflip'],['Boardslide','Rail Slide'],['50-50','Längs Slide'],['Backside 180','180'],['Whip-Ollie Indy','Safety']]){const t=N(n),tr=TRL.liste.Ski.map(g=>g[1]).flat().filter(q=>q[1].test(t)).map(q=>q[0]);ok(tr.includes(p)||tr.includes(p.replace('Rechts','Links')),n,'->',t,'zählt für',tr.join(', '))}
weltStart('ostadt');ok(SKI.an()===false,'in der Stadt keine Ski');weltStart('laax');ok(SKI.an()===true,'in Laax Ski');RIDER.d.ski=0;ok(N('Backside 180 Indy')==='Backside 180 Indy','ohne Ski alles wie bisher');return aus(f?f+' Fehler':'alles gut');
})()"""
with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page(viewport={'width':300,'height':150});g.set_default_timeout(150000);g.on('pageerror',lambda m:print('FALSCH',str(m)[:300]))
  import json;D=[]
  for ski in (0,0,1):
    g.goto('http://localhost:8888/kantenfuchs11/');g.evaluate('localStorage.clear()');g.reload();g.wait_for_function('window.R3&&R3.ok&&R3.skel',polling=300);D.append(json.loads(g.evaluate('window.NUR=%d;'%ski+JS)))
  g.evaluate('d=>{window.ZWEI=d;window.NUR=1}',D);print(g.evaluate(JS));b.close()
srv.terminate()

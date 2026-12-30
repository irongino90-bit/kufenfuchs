# Test Runde 35: eigenes Design und Ton fürs BMX. Aufruf: python3 bmxd_t.py <Ordner des Repos> [Bildordner]
import subprocess,time,sys
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8889'],cwd=sys.argv[1],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7);F=[];BO=sys.argv[2] if len(sys.argv)>2 else None
A=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--autoplay-policy=no-user-gesture-required']
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=A);g=b.new_page(viewport={'width':844,'height':390});g.set_default_timeout(150000);g.on('pageerror',lambda m:F.append(str(m)[:300]+(m.stack or '')[:400]))
  g.goto('http://localhost:8889/kantenfuchs11/');g.wait_for_function('window.R3&&R3.ok&&window.EIG',polling=300);g.wait_for_timeout(700)
  g.evaluate("RIDER.d.bmx=1;RIDER.merk();weltStart('obeton');document.querySelectorAll('#menu button').forEach(b=>{if(/Mein Rider/.test(b.textContent))b.click()})");g.wait_for_timeout(1200);g.evaluate("document.querySelectorAll('#riderm .reit button')[2].click()");g.wait_for_timeout(500)
  g.evaluate("document.querySelector('.eigz .haupt').click()");g.wait_for_timeout(500);r=g.evaluate("()=>[!!RIDER.d.eig.bx,EIG.ed.cv.width,[...document.querySelectorAll('#riderm .eig .rei button')].slice(0,4).map(b=>b.textContent).join('|')]");print(r);r[0] and r[1]==1536 and 'Rahmen' in r[2] or F.append('Editor')
  g.evaluate("()=>{const P=EIG.ed.s.p;P[0].t='KANTENFUCHS';P[0].m='verlauf';P[0].tg=.6;EIG.ed.neu()}");g.wait_for_timeout(3000)
  if BO:g.screenshot(path=BO+'/bd0.png')
  g.evaluate("EIG.ed.wechsel(1)");g.wait_for_timeout(3000)
  if BO:g.screenshot(path=BO+'/bd1.png')
  g.evaluate("document.querySelector('#riderm .eig .haupt').click()")
  T="""()=>{const O=[];let f=0;const ok=(b,...t)=>{O.push((b?'ok ':'FEHLER ')+t.join(' '));if(!b)f++};window.TEST=1;CFG.zeit=1;CFG.hand=2;show('');AC=AC||new AudioContext();if(!SN)sndInit();CFG.snd=1;weltStart('obeton');start(0);S.count=0;const G={},gz=(k,n)=>{const o=n.gain.setTargetAtTime.bind(n.gain);n.gain.setTargetAtTime=(v,...a)=>{G[k]=v;o(v,...a)}};soundTick();gz('r',SN.bmx.r.g);gz('k',SN.bmx.k);gz('p',SN.bmx.p1.g);
const h=(o)=>{const s=S,a={air:s.air,grind:s.grind,v2:s.v2,puT:s.puT,puP:s.puP};Object.assign(s,{air:false,grind:null,puT:0,puP:undefined},o);soundTick();Object.assign(s,a);return Object.assign({},G)};
let q=h({v2:6});ok(q.r>.1&&q.k>.02&&!q.p,'rollt: Reifen und Freilauf',JSON.stringify(q));q=h({v2:6,puT:1});ok(q.k<.01,'treten: Freilauf still');q=h({v2:6,air:true});ok(!q.r&&q.k>.04,'Luft: nur Freilauf');q=h({v2:6,grind:{o:{}}});ok(q.p>.1&&!q.r,'Pegs klingen');RIDER.d.bmx=0;soundTick();ok(!G.r&&!G.k&&!G.p,'Skateboard: BMX still');RIDER.d.bmx=1;for(const k of['pop','kick','land','jump','trick'])sfx(k);
let n=0;ok(EIG.q('bx',RIDER.BMX[0]).eig===1,'Design an');RIDER.d.eig.bx.an=0;ok(EIG.q('bx',RIDER.BMX[0])===RIDER.BMX[0],'Design aus: Rad wie bisher');RIDER.d.eig.bx.an=1;O.push(f?f+' Fehler':'gut');return O.join('\\n')}"""
  r=g.evaluate(T);print(r);r.endswith('gut') or F.append('Ton')
  for i,(a,e) in enumerate(((1.35,.12),(-1.35,.12),(2.75,.12))):
   n=g.evaluate("""async a=>{start(0);S.count=0;S.v=S.v2=5;for(let i=0;i<30;i++)upd(1/60);for(let i=0;i<14;i++){window.FOTOK={a:a[0],e:a[1],r:2.3};R3.render(S,fox3());await new Promise(r=>setTimeout(r,60))}window.FOTOK=null;let o=R3.figur(),n=0;while(o.parent)o=o.parent;const c=EIG.st[RIDER.d.eig.bx.id].c.map(q=>q&&q.c);o.traverse(m=>{if(m.isMesh&&m.material&&m.material.map&&c.includes(m.material.map.image))n++});return n}""",[a,e]);n>=3 or F.append('nicht im Spiel')
   if BO:g.add_style_tag(content='button,#hud,.k,canvas~div{visibility:hidden!important}');g.screenshot(path=f'{BO}/bd{i+2}.png')
  print(F or '','alles gut' if not F else 'Fehler');b.close()
finally:srv.terminate()

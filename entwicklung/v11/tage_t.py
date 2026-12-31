# Variante 11, Runde 43: Tagebuch. Aufruf: python3 tage_t.py <Ordner des Repos>
import subprocess,time,sys,os,tempfile
from playwright.sync_api import sync_playwright
from PIL import Image,ImageDraw
srv=subprocess.Popen(['python3','-m','http.server','8875'],cwd=sys.argv[1],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7);F=[];E=[];T=tempfile.mkdtemp()
i=Image.new('RGB',(2400,1500),'#4f9fd0');d=ImageDraw.Draw(i);d.polygon([(0,1500),(700,500),(1300,1100),(1800,400),(2400,1500)],fill='#5f7a52');i.save(T+'/a.png')
def ok(b,*t):
 print('ok ' if b else 'FEHLER',*t);b or F.append(1)
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page(viewport={'width':844,'height':390},accept_downloads=True);g.set_default_timeout(60000);g.on('pageerror',lambda m:E.append(str(m)[:300]))
  g.goto('http://localhost:8875/kantenfuchs11/');W=lambda:g.wait_for_function('window.R3&&R3.ok&&window.TAGE',polling=300);W()
  r=g.evaluate("""()=>{window.TEST=1;S=null;weltStart('laax');start(0);S.count=0;mode='play';for(let i=0;i<60*31;i++){S.fall=null;mode='play';TAGE.tick(1/60)}const a=JSON.stringify(TAGE.spiel('laax'));start(0);S.count=0;mode='play';for(let i=0;i<60*31;i++)TAGE.tick(1/60);return[a,TAGE.spiel('laax'),TAGE.spiel('zh').n]}""");ok('"n":1' in r[0] and r[1]['n']==1 and 55<=r[1]['z']<=65 and r[2]==0,'Besuch einmal je Tag, Zeit zählt',r)
  g.evaluate('menu()');g.click('#totage');ok(g.locator('#tagem .ort').count()==9,'neun Orte')
  g.locator('#tagem .ort button').nth(6).click();g.wait_for_timeout(300);ok(g.locator('#tagem .plan').count()==1,'Ich geh heute hin');g.click('#tagem .plan button >> nth=0');g.fill('#tagem textarea','Schön, <b>kalt</b> & "gut"\nzweite Zeile');g.locator('#tagem select').nth(1).select_option('Flusssurfen');g.fill('#tagem input[type=number]','95');g.set_input_files('#tagem input[type=file]',T+'/a.png');g.wait_for_selector('#tagem .form img[src^=data]');g.click('#tagem .form .kn button >> nth=0');g.wait_for_timeout(500)
  e=g.evaluate('TAGE.d.e');ok(len(e)==1 and e[0]['p']==0 and e[0]['f']==1 and e[0]['m']==95,'Plan wird zum Eintrag',e);ok(g.locator('#tagem .blatt3 b').count()==1 and '<b>kalt</b>' in g.inner_text('#tagem .blatt3'),'Text bleibt Text')
  ok(g.evaluate("TAGE.foto('get',TAGE.d.e[0].id).then(b=>{const i=new Image();i.src=b;return i.decode().then(()=>[i.width,i.height])})")==[1280,800],'Foto verkleinert')
  g.click('#tneu');g.locator('#tagem select').nth(0).select_option('');g.click('#tagem input[maxlength="40"]');g.keyboard.type('Bad Weq 1h Fr');ok(g.input_value('#tagem input[maxlength="40"]')=='Bad Weq 1h Fr','tippen stört das Spiel nicht',g.input_value('#tagem input[maxlength="40"]'));g.fill('#tagem input[maxlength="40"]','Davos');g.click('#tagem .form .kn button >> nth=0');g.wait_for_timeout(300);ok('Davos' in g.inner_text('#tagem'),'anderer Ort')
  g.evaluate("document.querySelector('#tagem .tl').scrollTop=0");g.wait_for_timeout(200);g.screenshot(path='/tmp/s/tage.png');g.evaluate("document.querySelector('#tagem .ta').scrollIntoView()");g.screenshot(path='/tmp/s/tage2.png')
  with g.expect_download() as dl:g.click('#tsich')
  dl.value.save_as(T+'/t.html');t=open(T+'/t.html').read();ok('&lt;b&gt;kalt' in t and '<b>kalt' not in t and 'data:image/jpeg' in t,'Datei sicher und mit Foto',len(t))
  g.reload();W();ok(g.evaluate('TAGE.d.e.length')==2,'bleibt nach Neuladen')
  g.click('#totage');
  for k in range(2):
   g.locator('#tagem .blatt3 button',has_text='Löschen').first.click();g.wait_for_timeout(200);ok(g.evaluate('TAGE.d.e.length')==2,'erst nachfragen');g.click('#tagem >> text=Wirklich löschen');g.wait_for_timeout(300);
   if k==0:
    g.evaluate("TAGE.d.e.push({id:'xxxx1',t:'2026-01-01',o:'laax',on:'',sp:'',m:0,x:'',p:0,f:0})")
  g.evaluate("TAGE.d.e=[];TAGE.d.s={};TAGE.merk()");n=g.evaluate("t=>TAGE.lies(t)",t);ok(n==2 and g.evaluate("TAGE.spiel('laax').z")>50,'aus Datei zurück',n);ok(g.evaluate("t=>TAGE.lies(t)",t)==0,'zweimal laden verdoppelt nichts');ok(g.evaluate("TAGE.lies('<p>nichts</p>')")==-1,'fremde Datei abgelehnt')
  ok(g.evaluate("TAGE.lies('<script id=\"kf11tage\" type=\"application/json\">'+JSON.stringify({d:{e:[{t:'2026-02-02',x:5,o:'quatsch',id:'<x>',m:'9e9'},{t:'gestern'}],s:{laax:null,boese:{z:9}}}})+'<\\/script>')")==1 and g.evaluate("!TAGE.d.s.boese&&/^[a-z0-9]+$/.test(TAGE.d.e.at(-1).id)"),'kaputte Einträge bereinigt')
  ok(not E,'keine Fehler',E[:2]);b.close()
finally:srv.terminate()
print('alles gut' if not F else str(len(F))+' Fehler')

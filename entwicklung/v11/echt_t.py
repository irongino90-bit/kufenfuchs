# Variante 11, Runde 29: echtes Wetter mit gestellten Antworten. Aufruf: python3 echt_t.py <Ordner mit kantenfuchs11> [Bildordner]
import subprocess,time,sys,json
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8893'],cwd=sys.argv[1],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7)
anf=[];art={'netz':True,'bafu':True}
def ort(T,p,c,b,v,g,s,n=0):return{'current':{'time':'2026-12-30T14:15','interval':900,'temperature_2m':T,'precipitation':p,'weather_code':c,'cloud_cover':b,'wind_speed_10m':v,'wind_gusts_10m':g,'wind_direction_10m':236,'visibility':s},'hourly':{'snowfall':[n/24]*25},'daily':{'sunrise':['2026-12-30T08:08'],'sunset':['2026-12-30T16:43']}}
A=[ort(-7.4,.5,75,100,22,48,700,24),ort(4.1,.9,63,100,9,20,9000),ort(1.2,0,45,100,2,5,150),ort(5,0,0,0,30,62,30000),ort(3,0,3,100,5,9,20000),ort(5,0,2,40,8,12,30000),ort('<b>x</b>',None,0,0,1,1,1)]
def wetter(r):
    anf.append(r.request.url)
    r.fulfill(status=200,headers={'Access-Control-Allow-Origin':'*'},content_type='application/json',body=json.dumps(A)) if art['netz'] else r.abort()
def bafu(r):
    H={'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'*'}
    if r.request.method=='OPTIONS':return r.fulfill(status=204,headers=H)
    anf.append(r.request.url);t=time.strftime('%Y-%m-%dT%H:%M:00Z',time.gmtime(time.time()-900))
    r.fulfill(status=200,headers=H,content_type='application/json',body=json.dumps({'data':{'water':{'observations':{'data_live':[{'stationNo':n,'parameterName':q,'timestamp':t,'value':v} for n,q,v in (('2063','Q',157.0),('2016','Q',166.5),('2016','WT',7.6),('2018','Q',68.5),('2018','WT',7.57))]}}}})) if art['bafu'] else r.fulfill(status=500)
JS=r"""async()=>{window.TEST=1;const O=[];let f=0;const ok=(b,...t)=>{if(!b)f++;O.push((b?'ok    ':'FALSCH')+' '+t.join(' '))},W=WETTER,lauf=(w,n=900)=>{S=null;weltStart(w);start(0);S.count=0;for(let i=0;i<n;i++)WETTER.tick(1/60)},st=ECHT.stunde;
lauf('laax');ok(!W.w.n&&!W.w.b&&!W.tag()&&W.uhr()===9.5&&W.wg===.6,'aus: alles wie bisher');
CFG.jetzt=1;ECHT.sorge();ok(!!ECHT.laeuft,'fragt nach dem Einschalten');ok(await ECHT.hol(),'Antwort da');ECHT.sorge();ok(!ECHT.laeuft,'fragt nicht gleich wieder');
ECHT.stunde=()=>14.25;lauf('laax');ok(W.w.n>.9&&!W.regen()&&W.neuschnee()>.4,'Laax: Schneefall',W.w.n.toFixed(2),'Wind',W.w.w.toFixed(2));ok(W.uhr()>13&&W.uhr()<18,'Uhr',W.uhr().toFixed(2));
lauf('aare');ok(W.w.n>.5&&W.regen()&&W.nass>.3,'Aarau: Regen',W.w.n.toFixed(2),'nass',W.nass.toFixed(2));lauf('osurf1');ok(W.w.f>.7&&!W.w.n,'Bremgarten: Nebel',W.w.f.toFixed(2));
lauf('osurf3');ok(!W.w.b&&!W.w.f&&W.w.w>.5&&W.wg===0,'Zürich: klar mit Wind, Himmel bleibt blau',W.w.w.toFixed(2));lauf('obipp');ok(W.w.b===1&&!W.w.n&&!W.w.f,'Niederbipp: bedeckt');
lauf('osurf2');ok(!ECHT.akt()&&!W.w.w,'München: kaputte Antwort, gewähltes Wetter bleibt');lauf('oshred');CFG.wett=2;lauf('oshred');ok(!ECHT.akt()&&W.w.f>.9,'erfundene Welt: gewähltes Wetter bleibt');CFG.wett=0;
const q=ECHT.d.o.laax;ok(Math.abs(ECHT.uhr(q,q.auf)-7.7)<.01&&Math.abs(ECHT.uhr(q,q.ab)-18.1)<.01&&ECHT.uhr(q,0)===0&&ECHT.uhr(q,23.9)<24,'Auf- und Untergang');let mo=1;for(let h=.1,v=0;h<24;h+=.1){const u=ECHT.uhr(q,h);if(u<=v)mo=0;v=u}ok(mo,'Uhr läuft immer vorwärts');
ok(q.n===24,'Neuschnee',q.n);const h=ECHT.stunde=st;ok(ECHT.stunde()>=0&&ECHT.stunde()<24,'Schweizer Zeit',ECHT.hhmm(ECHT.stunde()));
const z=ECHT.zeilen('aarau');ok(z.M.length===3&&/157 m³/.test(z.M[0][1]),'Abfluss',z.M.map(m=>m.join(': ')).join(' | '));ok(/−7 °C/.test(ECHT.zeilen('laax').L[0][1]),ECHT.zeilen('laax').L.map(l=>l.join(': ')).join(' | '));
const t=ECHT.d.t;ECHT.d.t=Date.now()-3*36e5;ok(!ECHT.akt()&&!ECHT.zeilen('laax'),'nach zwei Stunden zu alt');ECHT.d.t=t;CFG.jetzt=0;O.push(f?f+' Fehler':'alles gut');return O.join('\n')}"""
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'])
  def seite():
    g=b.new_page(viewport={'width':844,'height':390});g.set_default_timeout(150000);g.on('pageerror',lambda m:print('FALSCH',str(m)[:300]));g.route('https://api.open-meteo.com/**',wetter);g.route('https://data.bafu.admin.ch/**',bafu)
    g.goto('http://localhost:8893/kantenfuchs11/');g.wait_for_function('window.R3&&R3.ok&&typeof ECHT!=="undefined"',polling=300);return g
  g=seite();g.wait_for_timeout(5000);print('ok    ausgeschaltet geht nichts ins Netz' if not anf else 'FALSCH Anfrage ohne Zustimmung');print(g.evaluate(JS))
  print('ok    zwei Anfragen, nur feste Orte' if len(anf)==2 and 'latitude=46.836,47.39,' in anf[0] else 'FALSCH Anfragen '+str(anf))
  art['netz']=False;print('ok    ohne Netz still' if g.evaluate("async()=>{ECHT.d={t:0,o:{},w:{}};CFG.jetzt=1;const r=await ECHT.hol();const s=!r&&!ECHT.akt()&&!WETTER.tag();ECHT.sorge();return s&&!ECHT.laeuft}") else 'FALSCH ohne Netz')
  art['netz']=True;art['bafu']=False;print('ok    Wetter auch ohne Abfluss' if g.evaluate("async()=>await ECHT.hol()&&!!ECHT.d.o.aarau&&!ECHT.zeilen('aarau').M.length") else 'FALSCH ohne Bafu');art['bafu']=True
  if len(sys.argv)>2:
    D=sys.argv[2];g.evaluate("async()=>{CFG.jetzt=0;ECHT.d.t=0;document.getElementById('spotb').click();document.querySelector('.pin[data-id=aarau]').dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true}))}");g.wait_for_timeout(300);g.screenshot(path=D+'/e_karte0.png')
    g.evaluate("document.querySelector('.bericht button').click()");g.wait_for_timeout(900);g.screenshot(path=D+'/e_karte1.png')
    g.evaluate("document.querySelector('.pin[data-id=laax]').dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',bubbles:true}))");g.wait_for_timeout(300);g.screenshot(path=D+'/e_karte2.png')
    for n,w,h,ev in (('schnee','laax',14.25,2),('regen','aare',14.25,0),('nebel','osurf1',11,1),('klar','osurf3',12.5,1),('abend','laax',16.7,2),('nacht','aare',19,0),('bedeckt','obipp',13,0)):
      g.evaluate("""async a=>{window.TEST=1;CFG.jetzt=1;CFG.hand=2;CFG.wstart=0;if(a[0]==='abend')Object.assign(ECHT.d.o.laax,{c:1,b:10,p:0,s:3e4,v:3,g:5});ECHT.stunde=()=>a[2];show('');weltStart(a[1]);start(a[3]);S.count=0;for(let i=0;i<900;i++)WETTER.tick(1/60);for(let i=0;i<150;i++)upd(1/60);for(let i=0;i<8;i++){R3.render(S,fox3());await new Promise(r=>setTimeout(r,120))}}""",[n,w,h,ev]);g.wait_for_timeout(500);g.evaluate("R3.render(S,fox3())");g.screenshot(path=f'{D}/e_{n}.png')
  b.close()
finally:srv.terminate()

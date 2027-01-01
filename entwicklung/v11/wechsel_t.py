import subprocess,time,sys
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8883'],cwd=sys.argv[1],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7)
F=[]
with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page(viewport={'width':500,'height':260});g.set_default_timeout(150000)
  g.on('pageerror',lambda m:F.append(str(m)[:200]));g.on('console',lambda m:F.append(m.text[:300]) if m.type=='error' else 0)
  g.goto('http://localhost:8883/kantenfuchs11/');g.wait_for_function('window.R3&&R3.ok&&R3.skel',polling=300)
  for w in ['aare','laax','schnee','obeton','osurf1','aare','oshred','osurf3','laax','oesta','olaaxf','obipp','obeton','osurf2','aare','oerli','orunca','onever','onagens','osberg','laax','osberg','oufer','aare','oufer','oaarau','osegnes','oaarau','aare','laax','ostadt']:
   try:
    for i in (0,1):
     g.evaluate("([w,i])=>{window.TEST=1;if(!i){weltStart(w);start(0)}for(let k=0;k<5;k++)upd(1/60);R3.render(S,fox3());R3.render(S,fox3())}",[w,i]);g.wait_for_timeout(900)
    print(w,'ok',g.evaluate("[FERN&&0,0].length") if 0 else '')
   except Exception as x:F.append(w+': '+str(x).split('\n')[0][:200]);print(w,'FEHLER')
  b.close()
srv.terminate();print(F)

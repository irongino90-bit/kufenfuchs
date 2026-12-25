import subprocess,time,base64,io
from playwright.sync_api import sync_playwright
from PIL import Image
srv=subprocess.Popen(['python3','-m','http.server','8769'],cwd='/home/claude/kufenfuchs',stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.6);im=[]
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream']);cx=b.new_context(viewport={'width':844,'height':390});pg=cx.new_page();pg.set_default_timeout(120000);pg.on('pageerror',lambda e:print('ERR',str(e)[:300]));pg.on('console',lambda m:print('LOG',m.type,m.text[:300]) if m.type in('error','warning') and 'GPU stall' not in m.text and 'willRead' not in m.text else None)
    pg.add_init_script("window.TEST=1")
    def shot():
        im.append(Image.open(io.BytesIO(pg.screenshot(timeout=120000))).convert('RGB'))
    pg.goto('http://localhost:8769/kantenfuchs91/');pg.wait_for_function('window.R3&&R3.ok&&R3.skel')
    pg.evaluate("R3.menu(12)");shot()
    pg.evaluate("$('weltb').click()");pg.evaluate("R3.menu(75)");shot();print(pg.evaluate("[$('unter').textContent,EVENTS.length,$('stats').children.length,mode]"))
    print(pg.evaluate("()=>{R3.leer=true;start(0,1);const s=S;let n=0;while(mode==='play'&&n++<3000){haveYaw=true;if((s.ramp||s.nah)&&!s.pop){lastClap=-1e9;clap()}if(s.air&&s.from==='m'&&s.airT>.3&&!s.bf){lastClap=-1e9;clap()}upd(1/60);filmen();if(n%4==0)R3.render(S,fox3())}R3.leer=false;return [mode,s.film&&s.film.length,document.getElementById('et').textContent,document.getElementById('em').textContent]}"))
    for t in (1.0,.5,.5):
        pg.evaluate("t=>{R3.leer=true;for(let i=0;i<t*60;i++)draw(1/60);R3.leer=false;draw(1/60)}",t);shot()
    # Stufen der Bildqualität und Sparmodus
    print('Stufen',pg.evaluate("()=>{const r=[];for(let l=0;l<5;l++){R3.ql.lv=l;R3.schaerfe();R3.render(S,fox3());r.push([l,R3.ql.pr,R3.info().calls,R3.info().triangles])}R3.ql.lv=0;R3.graf=2;R3.schaerfe();R3.render(S,fox3());return r}"));shot()
    # Welt hin und her, Fuchs, Abfahrt ganz
    print('Wechsel',pg.evaluate("()=>{R3.graf=2;R3.schaerfe();const r=[];for(let i=0;i<4;i++){mode='menu';$('weltb').click();start(2);for(let k=0;k<200;k++)upd(1/60);CFG.fig=i%2;R3.render(S,fox3());r.push([WELT,SPOTS.length,S.d|0,R3.info().calls])}return r}"))
    pg.evaluate("()=>{mode='menu';if(WELT!=='stadt')$('weltb').click()}");pg.reload();pg.wait_for_function('window.R3&&R3.ok');print('gemerkt',pg.evaluate("[WELT,SK,BERG.len]"))
    b.close()
srv.terminate();S=Image.new('RGB',(1688,1170))
for i,m in enumerate(im[:6]):S.paste(m,(i%2*844,i//2*390))
S.save('/tmp/f91.png')

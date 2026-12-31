# Test Runde 56: Oberteil mit Motiv. Aufruf: python3 ober_t.py <Ordner des Repos>
import subprocess,time,sys
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python3','-m','http.server','8884'],cwd=sys.argv[1],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(.7);f=0
def ok(b,*t):
    global f
    print('ok ' if b else 'FEHLER',*t);f+=not b
try:
 with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']);g=b.new_page(viewport={'width':844,'height':390});g.set_default_timeout(150000);F=[];g.on('pageerror',lambda m:F.append(str(m)[:300]))
  lade=lambda:(g.goto('http://localhost:8884/kantenfuchs11/'),g.wait_for_function('window.R3&&R3.ok&&R3.skel&&window.OBER',polling=300),g.evaluate("()=>{window.TEST=1}"))
  J=g.evaluate
  lade();ok(J("()=>OBER.an()===null&&KLEID.vor(1,0)===0&&KLEID.spiel(1)===0"),'ohne Wahl wie bisher')
  auf=lambda:(J("()=>{document.getElementById('riderb').click();[...document.querySelectorAll('#riderm .reit button')].find(b=>b.textContent==='Kleider').click()}"),time.sleep(.8))
  auf();n=J("()=>[...document.querySelectorAll('#riderm .kach')][0].children.length");ok(n==7,'Kacheln: ohne Motiv und sechs Entwürfe',n)
  J("()=>[...document.querySelectorAll('#riderm .kach button')].find(b=>b.textContent.includes('Bergluft')).click()");ok(J("()=>OBER.an()[0]")=='m_berg','Entwurf angezogen')
  J("()=>[...document.querySelectorAll('#riderm .wahlr button')].find(b=>b.textContent==='T-Shirt').click()");ok(J("()=>RIDER.d.ob===2&&KLEID.vor(1,0)===3&&KLEID.vor(0,0)===0&&KLEID.vor(2,0)===0"),'T-Shirt nur auf der Strasse')
  J("()=>[...document.querySelectorAll('#riderm .eigz button')].find(b=>/Selber gestalten/.test(b.textContent)).click()");time.sleep(.5)
  J("()=>{Object.assign(EIG.ed.s.p[1],{t:'Crew',m:'wellen'});EIG.ed.neu()}");time.sleep(1);own=J("()=>OBER.e().own");ok(own and own!='m_berg' and J("()=>EIG.st.m_berg.p[1].m==='berge'"),'eigenes Motiv angelegt, Entwurf unverändert')
  c=J("()=>{const c=document.querySelector('#riderm .eig canvas').getBoundingClientRect();return[c.width,c.height]}");ok(c[1]<230,'Malfläche passt aufs Handy quer',c)
  J("()=>[...document.querySelectorAll('#riderm button')].find(b=>/Fertig/.test(b.textContent)).click()");time.sleep(.8);n=J("()=>[...document.querySelectorAll('#riderm .kach')][0].children.length");ok(n==8,'eigenes Motiv als Kachel',n)
  J("()=>[...document.querySelectorAll('#riderm .kach button')].find(b=>b.textContent.includes('Betonkaro')).click()");ok(J("()=>OBER.an()[0]==='m_karo'&&!!OBER.e().own"),'anderer Entwurf, das eigene bleibt')
  lade();time.sleep(2);ok(J("()=>OBER.an()&&OBER.an()[0]==='m_karo'&&RIDER.d.ob===2"),'nach dem Neuladen noch an');ok(J("()=>{const s=EIG.st[OBER.e().own];return !!s&&s.p[1].t==='Crew'&&s.p[1].m==='wellen'}"),'eigenes Motiv wieder da')
  auf();J("()=>[...document.querySelectorAll('#riderm .eigz button')].find(b=>/bearbeiten/.test(b.textContent)).click()");time.sleep(.5);ok(J("()=>OBER.an()[0]===OBER.e().own&&EIG.ed.s.p[1].t==='Crew'"),'bearbeiten nimmt das eigene')
  a=J("()=>{const c=EIG.flaeche('sh',OBER.e().own,0),d=c.getContext('2d').getImageData(5,5,1,1).data[3];return d}");ok(a==0,'einfarbig bleibt durchsichtig',a)
  r=J("""async()=>{show('');const O=[];for(const w of ['oerli','obeton','laax','oaarau']){weltStart(w);start(0);S.count=0;for(let i=0;i<30;i++)upd(1/60);for(let i=0;i<4;i++){R3.render(S,fox3());await new Promise(r=>setTimeout(r,60))}O.push(w+':'+R3.info().calls)}return O.join(' ')}""");ok(not F,'Welten gezeichnet',r,F)
  J("()=>{document.getElementById('riderb').click();[...document.querySelectorAll('#riderm .reit button')].find(b=>b.textContent==='Kleider').click();[...document.querySelectorAll('#riderm .kach button')].find(b=>b.textContent.includes('Ohne Motiv')).click()}");ok(J("()=>OBER.an()===null&&!!OBER.e().own"),'ohne Motiv, das eigene bleibt gespeichert')
  print(f'{f} Fehler' if f else 'alles gut');b.close()
finally:srv.terminate()

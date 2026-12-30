# Baut Variante 11 aus der fertigen Variante 10. Aufruf: python3 entwicklung/v11/patch11.py "<Tag Zeit Name>"
# Variante 10 bleibt unberührt. Die Speicherplätze im Browser sind dieselben: Rider, Einstellungen und Bestzeiten kommen mit
import shutil,os,sys,re,json
from urllib.parse import quote
R='/home/claude/kufenfuchs/';Q=R+'kantenfuchs10/';P=R+'kantenfuchs11/';E=R+'entwicklung/v11/'
if os.path.exists(P):shutil.rmtree(P)
shutil.copytree(Q,P)
def N(n,L):
    s=open(P+n).read()
    for a,b,*c in L:
        k=s.count(a);m=c[0] if c else 1;assert k==m,(n,k,a[:90]);s=s.replace(a,b)
    open(P+n,'w').write(s)
STAND='V11 · '+(sys.argv[1] if len(sys.argv)>1 else 'Bau')
D=lambda n:open(E+n).read()
ALT=re.search(r'window\.STAND="([^"]+)"',open(P+'index.html').read()).group(1)
# ---- Runde 1: Rückmeldung
N('index.html',[('Kantenfuchs 10','Kantenfuchs 11',2),('window.STAND="'+ALT+'"','window.STAND="'+STAND+'"'),
 ("  const ac=AC||new (window.AudioContext||window.webkitAudioContext)();AC=ac;await ac.resume();","  window.MIKST=st;const ac=AC||new (window.AudioContext||window.webkitAudioContext)();AC=ac;await ac.resume();")])
Z="""<script>document.write('<script src="skate10.js?v='+encodeURIComponent(STAND)+'"><\\/script>')</script>\n"""
N('index.html',[(Z,Z+Z.replace('skate10','rueck11'))]);shutil.copy(E+'rueck11.js',P)
# ---- Runde 2: Winden, Gas, Nacht an der Aare
open(P+'offen.js','a').write(D('winde11.js'))
N('index.html',[(" wstart:{l:'Start an der Winde'"," wart:{l:'Winde',v:[['Benzin, laut, jemand bedient',0],['Elektro, leise, niemand daneben',1]]},wgas:{l:'Gas an der Winde',v:[['kommt von allein',0],['selber geben',1]]},nlicht:{l:'Licht in der Nacht an der Aare',v:[['Stirnlampe und Scheinwerfer',0],['aus',1]]},\n wstart:{l:'Start an der Winde'"),
 ("'winch','wstart'","'winch','wart','wgas','nlicht','wstart'"),
 ("const DESC={","const DESC={wart:'Gilt für Homespot, Kraftwerk und Pont Neuf.',wgas:'Selber geben: nach vorn drücken oder den Stick nach vorn zieht stärker, zurück lässt nach.',nlicht:'Leuchtet, sobald es an der Aare dunkel ist. Die Nacht wählst du bei der Tageszeit.',")])
N('menu10.js',[("'winch','wstart'","'winch','wart','wgas','nlicht','wstart'")])
N('r3.js',[("const api={ok:false,",D('r3home11.js')+"const api={ok:false,"),(" for(const [x,d] of WINDEN){const W=new Bau()"," homeBau();for(const [x,d] of []){const W=new Bau()"),("\n if(!api.leer)zeig()}","\n homeBild(R,Math.min(.1,dtR||0));if(!api.leer)zeig()}")])
# ---- Runde 3: Freestyle Academy, Clubkeller
open(P+'offen.js','a').write(D('halle11.js'))
N('parks.js',[("'obeton','opool',","'obeton','oacad','opool',")])
N('spots10.js',[("w:['laax'],t:'Crap Sogn Gion, Vorab, La Siala'","w:['laax','oacad'],t:'Der Berg und die Freestyle Academy'")])
N('offen.js',[("RP.tuer=[x+Math.cos(ro)*f,d-Math.sin(ro)*f]}}","RP.tuer=[x+Math.cos(ro)*f,d-Math.sin(ro)*f]}else if(i===2||i===5){const f=g[1]/2,c1=i===5;O({t:'tuer11',x:x+Math.cos(ro)*f,d:d-Math.sin(ro)*f,ro,club:c1?1:0,w:1});RP[c1?'club':'acad']=[x+Math.cos(ro)*(f+3),d-Math.sin(ro)*(f+3)]}}"),
 ("const poolHoch=()=>typeof S!=='undefined'&&S&&OFFEN.an&&OFFEN.W.pool&&S.air&&S.ra&&S.ra.pin&&S.ra.vy0>3.3?1:0;","const poolHoch=()=>typeof S!=='undefined'&&S&&OFFEN.an&&OFFEN.W.pool&&S.air&&(S.traF||S.ra&&S.ra.pin&&S.ra.vy0>3.3)?1:0;"),
 ("hier(){return OFFEN.an&&WE!=='osurf4'","hier(){return OFFEN.an&&!OFFEN.W.halle&&WE!=='osurf4'")])
N('r3.js',[("function zusatzBau(o){if(o.leer)return new T.Group();","function zusatzBau(o){if(o.leer)return new T.Group();if(INNEN11[o.t])return INNEN11[o.t](o);"),("  {const i=p.id==='niere'?16:60,","  if(p.leiter!==0){const i=p.id==='niere'?16:60,"),("const api={ok:false,",D('r3halle11.js')+"const api={ok:false,")])
# ---- Runde 4: Laax aus der Luft, Foto mit kleinem Bild
N('offen.js',[("if(Math.abs(P[0])>LX-30||P[1]<15||P[1]>LEN-30){const w=Math.atan2(W.mitte[0]","if(P[0]<W.grenze[0]+30||P[0]>W.grenze[1]-30||P[1]<W.grenze[2]+15||P[1]>W.grenze[3]-30){const w=Math.atan2(W.mitte[0]"),
 ("auf+=klem(gx*5.5,0,3.2)*klem(1-hg/110,0,1)}","auf+=klem(gx*5.5*Math.sign(W.WINDX||1),0,3.2)*klem(1-hg/110,0,1);if(W.HANG){const gd=(W.Y(P[0],P[1]-12)-W.Y(P[0],P[1]+12))/24;auf+=klem(gd*3.4,0,2)*klem(1-hg/110,0,1)}}"),
 ("OFFEN.W.mx||OFFEN.W.flieg||OFFEN.W.surf))},\n art()","OFFEN.W.mx||OFFEN.W.flieg&&SK||OFFEN.W.surf))},\n art()")])
open(P+'offen.js','a').write(D('flug11.js')+D('foto11.js'))
N('parks.js',[("Gleitschirm:['oflug']","Gleitschirm:['oflug','olaaxf']")])
N('spots10.js',[("w:['laax','oacad'],t:'Der Berg und die Freestyle Academy'","w:['laax','oacad','olaaxf'],t:'Der Berg, die Freestyle Academy und Gleitschirm'")])
# ---- Runde 5: Stadtwelle Zürich nach Karte und Fotos
open(P+'offen.js','a').write(D('zuerichosm11.js')+D('city11.js'))
N('r3.js',[("const api={ok:false,",D('r3city11.js')+"const api={ok:false,"),("\n homeBild(R,Math.min(.1,dtR||0));","\n zuerichBild(Math.min(.1,dtR||0));homeBild(R,Math.min(.1,dtR||0));")])
N('r3.js',[("sA:{value:0}}};","sA:{value:0},sB:{value:0}}};"),("uniform sampler2D sT;uniform float sA;","uniform sampler2D sT;uniform float sA,sB;"),("smoothstep(.45,.75,a)*.55+.22*cv);'","smoothstep(.45,.75,a)*.55+.22*cv);if(sB>.5){diffuseColor.rgb=mix(vec3(.015,.27,.5),vec3(.07,.55,.66),smoothstep(.3,.75,a)*.7+.3*cv);o_s=max(o_s*.8,smoothstep(-37.4,-34.6,vQ.y)*clamp(1.5*D.a+.7*C.a-.32,0.,.86));}'")])
N('spots10.js',[("t:'Stadtwelle, frei erfunden'","t:'Die Stadtwelle bei der Hardbrücke'")])
#ENDE
# ---- Stand in allen Dateien, dann die Liste für ohne Netz
a,b=[quote(x,safe="!'()*-._~").replace("'","%27") for x in (ALT,STAND)]
for n in os.listdir(P):
    if n.endswith('.js') and n!='three.module.min.js':
        s=open(P+n).read();t=s.replace(ALT,STAND).replace(a,b)
        if t!=s:open(P+n,'w').write(t)
L=sorted(os.path.relpath(os.path.join(d,f),P) for d,_,F in os.walk(P) for f in F if f!='sw.js')
s=open(R+'entwicklung/v10/sw10.js').read().replace("/*STAND*/''",json.dumps(STAND,ensure_ascii=False)).replace('/*DATEIEN*/[]',json.dumps(L)).replace("'kf10-","'kf11-");open(P+'sw.js','w').write(s)
assert ALT not in open(P+'index.html').read()
print('V11 gebaut:',STAND)

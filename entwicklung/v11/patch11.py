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
# ---- Runde 6: Parks in Laax mit Linien, Leute und Fahrer am Berg
N('offen.js',[("{const D=LAAXDEM,MS=2,EM=2736000,NT=1195000,HB=995,LX=2750,LEN=4250;",D('park11.js')+"{const D=LAAXDEM,MS=2,EM=2736000,NT=1195000,HB=995,LX=2750,LEN=4250;"),
 (" const ST={vorab:[2732857,"," PARK11.init(roh);const ST={vorab:[2732857,"),
 (" const praepL=(x,d)=>{if(RPAD&&"," const praepL=(x,d)=>Math.max(praepA(x,d),PARK11.praep(x,d)),praepA=(x,d)=>{if(RPAD&&"),
 ("  if(RPAD){const q=Math.hypot(x-RPAD[0],d-RPAD[1]);if(q<78)y+=","  y=PARK11.y(x,d,y,HB,MS);if(RPAD){const q=Math.hypot(x-RPAD[0],d-RPAD[1]);if(q<78)y+="),
 ("for(const [nm,pipe,L] of OS.parks){if(pipe)continue;","PARK11.bau(H,PFK);for(const b of PARK11.B)for(let u=0;u<b.len;u+=20){const q=PARK11.ort(b,u);belegt.push([q.x,q.d,b.hw+4])}for(const [nm,pipe,L] of []){if(pipe)continue;"),
 ("startOrt(e){const q=P(e.ab),fr=fallL","startOrt(e){if(e.park)return PARK11.start(e.park,2);const q=P(e.ab),fr=fallL"),
 ("start(s){const o=this.startOrt(s.E),q=P(s.E.ab);s.x=o[0];s.d=o[1];s.y=surf(s.x,s.d);s.E.th=","start(s){const o=this.startOrt(s.E),q=P(s.E.ab);s.x=o[0];s.d=o[1];s.y=surf(s.x,s.d);s.E.th=s.E.park?o[2]*180/Math.PI:"),
 ("{const fr=(x,d)=>!WELTEN.laax.pipes.some(","PARK11.warten(H,OW.laax.lifte);{const fr=(x,d)=>!PARK11.in(x,d,-1)&&!WELTEN.laax.pipes.some(")])
open(P+'offen.js','a').write("""
for(const b of PARK11.B){const p=PARK11.ort(b,30),m=PARK11.ort(b,b.len/2);for(const q of [p,m])WELTEN.laax.zonen.push({id:'l'+b.id,name:{p60:'Park Curnius',plauns:'Park Ils Plauns',anfang:'Erste Tricks'}[b.id],a:Math.round(q.h/10)*10,sub:'Snowpark',p:[q.x,q.d]})}
PARKS.laax.ev.push({id:'lx5',name:'Park Curnius',sub:'Zuerst Jibs und mittlere Kicker, nach der Kurve links die Rails und rechts vier grosse Kicker. Mit dem Lift ab Curnius wieder hoch.',a:3346,x:193,ab:'csg',park:'p60',nach:'curnius',med:[2000,6000,12000]},{id:'lx6',name:'Park Ils Plauns',sub:'Mittel: vier Kicker und eine Linie Rails und Boxen. Der Schlepplift steht daneben.',a:3036,x:498,ab:'falera',park:'plauns',nach:'csg',med:[1200,3500,7000]},{id:'lx7',name:'Erste Tricks',sub:'Leicht: fünf niedrige Boxen und zwei kleine Kicker.',a:3180,x:284,ab:'csg',park:'anfang',nach:'csg',med:[500,1500,3500]});
""")
N('r3.js',[("const api={ok:false,",D('r3park11.js')+"const api={ok:false,"),("\n zuerichBild(","\n fahrerBild(R,Math.min(.1,dtR||0));zuerichBild(")])
N('index.html',[(" wart:{l:'Winde',v:"," bleute:{l:'Leute am Berg in Laax',v:[['einige',0],['viele',1],['keine',2]]},\n wart:{l:'Winde',v:"),("'winch','wart'","'bleute','winch','wart'"),("const DESC={","const DESC={bleute:'Andere Fahrer auf den Pisten und in den Parks, Gruppen bei den Liften. Sie weichen dir aus.',")])
N('r3.js',[("float sR=vSt>.86?0.:smoothstep(","float sR=vSt>.86?0.:(1.-smoothstep(.5,.8,vG))*smoothstep(")])
N('berg.js',[("(GRAV===6.6?'':'g'+GRAV);if(key===BAU)return;","(GRAV===6.6?'':'g'+GRAV)+(CFG.bleute?'l'+CFG.bleute:'');if(key===BAU)return;")])
N('menu10.js',[("'winch','wart'","'bleute','winch','wart'")])
# ---- Runde 7: Kabelpark Estavayer-le-Lac nach Luftbild
open(P+'offen.js','a').write(D('esta11.js'))
N('r3.js',[("const api={ok:false,",D('r3esta11.js')+"const api={ok:false,"),("uv.push(WE==='aare'?X:x*.82,","uv.push(WE==='aare'||WE==='oesta'?X:x*.82,")])
N('parks.js',[("Wakeboard:['osee',","Wakeboard:['osee','oesta',")])
N('spots10.js',[("{id:'ebi',","{id:'esta',o:[6.845,46.856],n:'Estavayer',w:['oesta'],t:'Seilbahn auf dem Neuenburgersee'},{id:'ebi',")])
# ---- Runde 8: Motocross Niederbipp nach Luftbild und Höhenmodell
open(P+'offen.js','a').write(D('bippdaten11.js')+D('mx11.js'))
N('offen.js',[("if(!gas)s.v=Math.max(3,s.v-2.2*dt)}","if(!gas)s.v=Math.max(3,s.v-2.2*dt);if(W.tempo&&W.mx&&!s.air){const z=W.tempo(O.px,O.pd,O.th);if(s.v>z)s.v=Math.max(z,s.v-11*dt)}}")])
N('r3.js',[("const api={ok:false,",D('r3mx11.js')+"const api={ok:false,"),("\n fahrerBild(R,","\n bippBild(Math.min(.1,dtR||0));fahrerBild(R,")])
N('r3.js',[("ag.push(.6);","ag.push(1);"),("/^(obeton|laax|osurf\\d|gracht)$/.test(WE)?1:0","/^(obeton|laax|osurf\\d|gracht|omx2?|obipp)$/.test(WE)?1:0")])
N('optik.js',[("h+=b.w*(-.005*smoothstep(","h+=b.w*(-.005*step(uE,.5)*smoothstep("),("be*=1.-.45*cr;","be*=1.-.45*cr*step(uE,.5);"),("be*=1.+(h-.5)*.16*mi;","be*=1.+(h-.5)*.16*mi*step(uE,.5);")])
N('parks.js',[("{x:152,a:3222,b:3402,R:11,flach:4.4,tief:6.6}","{x:152,a:3222,b:3442,R:11,flach:4.4,tief:7}")])
N('stadtbild.js',[("if(WA()||OFFEN.an&&OFFEN.W.oase)return","if(WA()||OFFEN.an&&(OFFEN.W.oase||OFFEN.W.mx))return")])
N('parks.js',[("Motocross:['omx',","Motocross:['obipp','omx',")])
N('spots10.js',[("{id:'esta',","{id:'bipp',o:[7.715,47.273],n:'Niederbipp',w:['obipp'],t:'Motocross in der alten Grube',a:'end'},{id:'esta',")])
# ---- Runde 9: Bremgarten nach Luftbild und Höhen, Fussgängerbrücken am Kanal auf echte Höhe
open(P+'offen.js','a').write(D('bremdaten11.js')+D('reuss11.js'))
N('r3.js',[("const api={ok:false,",D('r3reuss11.js')+"const api={ok:false,"),("const u=uferX(d,x),X=x/33*(u+1);","const u=uferX(d,x),X=OFFEN.an&&OFFEN.W.wx?OFFEN.W.wx(x):x/33*(u+1);"),("uv.push(WE==='aare'||WE==='oesta'?X","uv.push(WE==='aare'||WE==='oesta'||WE==='osurf1'?X"),("let r=0;for(let d=-60;d<=BERG.len+(WE","let r=0;for(let d=OFFEN.an&&OFFEN.W.wd0||-60;d<=BERG.len+(WE"),
 ("SPW.u.sB.value=WE==='osurf3'||WE==='osurf4'?1:0;","SPW.u.sB.value=WE==='osurf3'||WE==='osurf4'?1:WE==='osurf1'?.4:0;"),
 ("if(sB>.5){diffuseColor.rgb=mix(vec3(.015,.27,.5)","if(sB>.2&&sB<.5){float sw=smoothstep(-37.4,-33.5,vQ.y)*(1.-.9*smoothstep(-30.,34.,vQ.y))*mix(.3,1.,smoothstep(-24.,-17.,vQ.x));diffuseColor.rgb=mix(vec3(.035,.13,.1),vec3(.12,.27,.2),smoothstep(.3,.75,a)*.6+.3*cv);o_s=max(o_s*.35,sw*clamp(2.3*D.a+1.5*C.a-1.95+.6*S.a,0.,.8));}if(sB>.5){diffuseColor.rgb=mix(vec3(.015,.27,.5)")])
# ---- Runde 10: Gelände am Homespot-Kanal nach Höhenprofilen, Brücken tiefer
N('aare.js',[("STEGH=5.2,","STEGH=2.6,"),("function aareY(x,d){",D('kanaldaten11.js')+D('kanal11.js')+"function aareY(x,d){"),
 (" return t0+y}\nconst aareBoden"," if(e<1712){const g=1-glatt((e-1650)/60),k=KAN.y(e,xe,a,o,b&&bandOben(e,xe)?b:null);return t0+y*(1-g)+(ob+k)*g}\n return t0+y}\nconst aareBoden")])
N('r3.js',[("B.add(box(L,.26,3.2),beton,c,y+H-.13,-e);for(const q of [-1,1])B.add(box(L,.8,.3),m,c,y+H-.66,-e+q*1.15)","B.add(box(L,.26,2.6),beton,c,y+H-.13,-e);for(const q of [-1,1])B.add(box(L,.6,.26),m,c,y+H-.56,-e+q*.95)"),
 ("B.add(box(.2,.5,2.2),m,x,y+H-.6,-e)","B.add(box(.2,.4,1.9),m,x,y+H-.5,-e)"),
 ("B.add(box(L,.08,.08),m,c,y+H+1.1,-e+q*1.5);B.add(box(L,.05,.05),m,c,y+H+.55,-e+q*1.5);for(let x=x0;x<=x1;x+=2)B.add(box(.06,1.1,.06),m,x,y+H+.55,-e+q*1.5)","B.add(box(L,.08,.08),m,c,y+H+1.1,-e+q*1.24);B.add(box(L,.05,.05),m,c,y+H+.55,-e+q*1.24);for(let x=x0;x<=x1;x+=2)B.add(box(.06,1.1,.06),m,x,y+H+.55,-e+q*1.24)"),
 ("B.add(box(1.1,H+2,3.6),beton,0,y+(H-4)/2,-e);for(const q of [-1,1])B.add(zyl(.55,.55,H+2,12),beton,0,y+(H-4)/2,-e+q*1.8);B.add(box(1.7,.4,4.6),beton,0,y+H-1.2,-e);","B.add(box(1.1,H+2,4.8),beton,0,y+(H-4)/2,-e);for(const q of [-1,1])B.add(zyl(.55,.55,H+2,12),beton,0,y+(H-4)/2,-e+q*2.4);B.add(box(1.5,.35,5.8),beton,0,y+H-1.03,-e);"),
 (" steg(E(HSTEG),-24,54,23.5);"," {const L=[],q=[];for(let e=410;e<=1212;e+=20){const a=KAN.aa(e);if(a)q.push([a[0]-2,a[1]+2,e])}for(let i=1;i<q.length;i++){const a=q[i-1],b=q[i];if(b[2]-a[2]>21)continue;L.push(a[0],-6.35,-a[2],a[1],-6.35,-a[2],b[0],-6.35,-b[2],b[0],-6.35,-b[2],a[1],-6.35,-a[2],b[1],-6.35,-b[2])}if(L.length){const g=new T.BufferGeometry(),uv=[];for(let i=0;i<L.length;i+=3){L[i+1]+=G(-L[i+2]);uv.push(L[i],-L[i+2])}g.setAttribute('position',new T.Float32BufferAttribute(L,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.computeVertexNormals();const w=new T.Mesh(g,P.wasM);w.frustumCulled=false;AG.add(w)}}steg(E(HSTEG),-24,54,23.5);")])
# ---- Runde 11: Eisbach nach Karte, Luftbild und Fotos
open(P+'offen.js','a').write(D('eisdaten11.js')+D('eis11.js'))
N('r3.js',[("const api={ok:false,",D('r3eis11.js')+"const api={ok:false,"),("WE==='oesta'||WE==='osurf1'?X","WE==='oesta'||WE==='osurf1'||WE==='osurf2'?X"),("WE==='osurf4'?1:WE==='osurf1'?.4:0;","WE==='osurf4'?1:WE==='osurf1'?.4:WE==='osurf2'?.3:0;"),
 ("mix(.3,1.,smoothstep(-24.,-17.,vQ.x));diffuseColor.rgb=mix(vec3(.035,.13,.1),vec3(.12,.27,.2),smoothstep(.3,.75,a)*.6+.3*cv);","(sB<.35?1.:mix(.3,1.,smoothstep(-24.,-17.,vQ.x)));diffuseColor.rgb=mix(sB<.35?vec3(.03,.085,.06):vec3(.035,.13,.1),sB<.35?vec3(.13,.24,.16):vec3(.12,.27,.2),smoothstep(.3,.75,a)*.6+.3*cv);"),
 ("clamp(2.3*D.a+1.5*C.a-1.95+.6*S.a,0.,.8)","(sB<.35?1.-smoothstep(-26.,4.,vQ.y):1.)*clamp(2.3*D.a+1.5*C.a-(sB<.35?1.6:1.95)+.6*S.a,0.,.85)"),
 ("[kette(2000,fix?430:","[kette(2000,WE==='osurf2'?75:fix?430:"),("kette(1450,fix?210:","kette(1450,WE==='osurf2'?42:fix?210:")])
# ---- Runde 12: Wiederholung mit freier Kamera
open(P+'offen.js','a').write(D('wied11.js'))
N('r3.js',[("cam.lookAt(f.x,f.y+1,f.z)}","if(F.steh){const q=OFFEN.an?OFFEN.r2v(F.steh[0],F.steh[1]):F.steh;cam.position.set(q[0],F.steh[2],-q[1]);cam.fov=klem(2*Math.atan(F.r*.42/Math.max(1,cam.position.distanceTo(f)))*57.3,9,70);cam.updateProjectionMatrix()}cam.lookAt(f.x,f.y+1,f.z)}"),
 ("spur:()=>P.tr};","spur:()=>P.tr,kam:()=>{const p=cam.position,q=OFFEN.an?OFFEN.v2r(p.x,-p.z):[p.x,-p.z];return[q[0],q[1],p.y]}};")])
# ---- Runde 13: Contest mit Jury
open(P+'offen.js','a').write(D('contest11.js'))
N('offen.js',[("startOrt(e){if(e.park)return PARK11.start(e.park,2);","startOrt(e){if(e.con)return[e.x,e.a,0];if(e.park)return PARK11.start(e.park,2);"),("s.E.th=s.E.park?o[2]","s.E.th=s.E.park||s.E.con?o[2]"),("if(!this.an()||!CFG.wstart)return;","if(!this.an()||!CFG.wstart||s.E.con)return;")])
N('spiel.js',[("*(PIPE.tief>8?1.22:1)","*(PIPE.tief>8?1.22:PIPE.tief===7&&PIPE.R===11?1.35:1)")])
N('r3.js',[("const api={ok:false,",D('r3con11.js')+"const api={ok:false,"),("\n bippBild(","\n conBild();bippBild(")])
# ---- Runde 14: Ton in der Wiederholung, Saison
open(P+'offen.js','a').write(D('ton11.js')+D('saison11.js'))
# ---- Runde 15: selber sprayen
open(P+'offen.js','a').write(D('spray11.js'))
N('r3.js',[("let SPM=null;function sprayZeig(){",D('r3wand11.js')+"let SPM=null;function sprayZeig(){"),("sprayBau(g,{x:0,d:0},0);world.add(g)})","wandNeu();sprayBau(g,{x:0,d:0},0);world.add(g);if(typeof SPRAY!=='undefined')SPRAY.laden()})"),
 ("const tx=-nd,td=nx,V=[[-w/2,0]","wandMerk(x,d,y,w,h,nx,nd);const tx=-nd,td=nx,V=[[-w/2,0]"),("spur:()=>P.tr,","spur:()=>P.tr,wand:wandNah,wandBild,")])
# ---- Runde 16: weniger Zeichenaufrufe
N('r3.js',[("const api={ok:false,",D('r3bund11.js')+"const api={ok:false,dinge:()=>P.dinge,"),(" if(o.t==='bau')return hausBau(o);"," if(o.t==='bau')return buendeln(hausBau(o));"),
 ("if(!m){m=o.ro?OFFEN.lokal(o,()=>dingBau(o)):dingBau(o);","if(!m){m=o.ro?OFFEN.lokal(o,()=>dingBau(o)):dingBau(o);if(BUNDT.has(o.t))m=buendeln(m);"),
 (" for(const [o,m] of P.dinge)if(!seen.has(o)&&!o.tor){"," muenzSerie();for(const [o,m] of P.dinge)if(!seen.has(o)&&!o.tor){")])
# Eingänge der Lifte: nur die Dinge in der Nähe prüfen (vorher jeder Baum für jeden der 72 Plätze). Ergebnis gleich, Laax lädt schneller
N('offen.js',[("let best=null,bw=1e9;\n  const h=(a,b)=>W.Y(a,b,1);","let best=null,bw=1e9;const NAH=OBJ.filter(o=>o.t!=='baum'&&o.t!=='fels'&&Math.abs(o.x-L.a[0])<=101&&Math.abs(o.d-L.a[1])<=101);\n  const h=(a,b)=>W.Y(a,b,1);"),
 ("for(const o of OBJ){const X=o.x-x,D=o.d-d;if(Math.abs(X)>70||Math.abs(D)>70||o.t==='baum'","for(const o of NAH){const X=o.x-x,D=o.d-d;if(Math.abs(X)>70||Math.abs(D)>70||o.t==='baum'")])
# Bergkette rundum statt nur 225 Grad: beim Umdrehen brach sie senkrecht ab. Vorne steht genau dieselbe Kette, hinten läuft sie in ein Tal aus
N('r3.js',[("const nx=560,ny=46","const nx=720,ny=46"),("a=(i/nx-.5)*Math.PI*1.25,t=j/ny,b=Math.max(0,1-Math.pow(Math.abs(t*2-1),1.35))","a=(i/nx-.5)*Math.PI*2,t=j/ny,b=Math.max(0,1-Math.pow(Math.abs(t*2-1),1.35))*(.02+.98*glatt(Math.min(i,nx-i)/nx/.07))")])
# ---- Runde 17: echtes Panorama von Laax
open(P+'offen.js','a').write(D('ferndaten11.js'))
N('r3.js',[("const api={ok:false,",D('r3fern11.js')+"const api={ok:false,"),("P.rg.visible=!SK&&WE!=='grotte';","P.rg.visible=!SK&&WE!=='grotte';fernLaax();"),("function fernBau(){const xs=[],ds=[];","function fernBau(){if(OFFEN.an&&(WE==='laax'||WE==='olaaxf'))return new T.Group();const xs=[],ds=[];")])
# ---- Runde 18: Jurahöhen rund um Aarau
N('r3.js',[("P.rgS.visible=SK;","P.rgS.visible=SK&&!FERN.an;"),("for(let d=-120;d<=9200;d+=24)ds.push(d);","for(let d=-120;d<=(!OFFEN.an&&WE==='aare'?AL+FERNZ+12:OFFEN.an&&WE==='obeton'?336:9200);d+=24)ds.push(d);if(FERNR()){xs.unshift(xs[0]-50);xs.push(xs[xs.length-1]+50);ds.unshift(ds[0]-50);ds.push(ds[ds.length-1]+50)}"),("for(let x=-960;x<=960;x+=30)xs.push(x);","{const X=WE==='aare'?FERNX+15:960;for(let x=-X;x<=X;x+=30)xs.push(x)}"),("pos.push(x,yf-(in_?(OFFEN.an?1.6:14):.5),-d)}","if(FERNR()&&(!r||!i||r===ds.length-1||i===xs.length-1))yf-=60;pos.push(x,yf-(in_?(OFFEN.an?1.6:14):.5),-d)}")])
# ---- Runde 19: echte Umgebung der Betonoase
open(P+'offen.js','a').write(D('torfosm11.js')+D('torf11.js'))
N('r3.js',[("const api={ok:false,",D('r3torf11.js')+"const api={ok:false,"),("(WE==='laax'||WE==='olaaxf'))return new T.Group()","fernLeer())return new T.Group()"),
 ("function aarauHaeuser(AG,bY){","function aarauHaeuser(AG,bY,LISTE){"),(" AKH.forEach((h,n)=>{let P=[]"," (LISTE||AKH).forEach((h,n)=>{let P=[]"),
 ("art=alt?0:!sch&&(fl>260","WO=h[1]&4,art=alt||WO?0:!sch&&(fl>260"),("w=art===3?BT[n%3]:","w=WO?WF[h[1]&8?0:1+n%6]:art===3?BT[n%3]:"),("BK=C(['#9a5238','#8a4530']);","BK=C(['#9a5238','#8a4530']),WF=C(['#7d4f38','#e4ddcd','#c7b08e','#a9b3ac','#b9704f','#efe9dc','#8a6a50']);"),
 ("if(WE!=='osurf3'||!ZUR.z.length)return;","if(WE!=='osurf3'&&WE!=='obeton'||!ZUR.z.length)return;"),("w.position.set((a[0]+b[0])/2,z.y,-(a[1]+b[1])/2)","w.position.set((a[0]+b[0])/2,z.yF?z.yF([(a[0]+b[0])/2,(a[1]+b[1])/2]):z.y,-(a[1]+b[1])/2)")])
N('parks.js',[("dazu die Miniramp bei den Gleisen und die grosse Spineramp.'","dazu die Miniramp bei den Gleisen und die grosse Spineramp. Umgebung: © OpenStreetMap-Mitwirkende, Höhen © swisstopo.'")])
# ---- Runde 20: Ladebild mit Tipps, Quellen
import shutil as _sh
_sh.copytree(os.path.dirname(os.path.abspath(__file__))+'/lade',P+'lade',dirs_exist_ok=True)
open(P+'offen.js','a').write(D('lade11.js'))
N('index.html',[("if(S&&mode!=='menu')draw(dt);else if(window.R3&&R3.ok&&mode==='menu')","if(window.LADE&&LADE.halt());else if(S&&mode!=='menu')draw(dt);else if(window.R3&&R3.ok&&mode==='menu')")])
# ---- Runde 21: echtes Umland in Bremgarten, Zürich, Estavayer, Niederbipp
_sh.copytree(os.path.dirname(os.path.abspath(__file__))+'/fern',P+'fern',dirs_exist_ok=True)
N('r3.js',[("new T.CircleGeometry(1400,48)","new T.CircleGeometry(330,48)"),("if(WE!=='aare')P.fest.add(see)}","if(WE!=='aare'&&!fernLeer())P.fest.add(see)}"),("see.position.set(0,y,-3690-1300);P.fest.add(see)}","see.position.set(0,y,-3690-1300);if(!fernLeer())P.fest.add(see)}")])
# ---- Runde 22: echte Alpen am Horizont der erfundenen Schneewelten
N('r3.js',[("function bergeNeu(){","function bergeNeu(){if(alpen())return;"),
 ("scene.fog.far=WE==='grotte'?230:SK?2300:1500;","scene.fog.far=WE==='grotte'?230:SK?2300:FERN.an?3600:1500;"),
 ("far=Math.min(q.n>.01?w(1500,380):1500,q.f>.01?1500*Math.pow(78/1500,q.f):1500,q.w>.01&&q.n>.01?1500*Math.pow(150/1500,q.w*q.n):1500)","F0=scene.fog.far,far=Math.min(q.n>.01?w(F0,380):F0,q.f>.01?F0*Math.pow(78/F0,q.f):F0,q.w>.01&&q.n>.01?F0*Math.pow(150/F0,q.w*q.n):F0)")])
# ---- Runde 23: echtes Umland an der Aare (Häuser, Strassen, Wald)
N('r3.js',[("const api={ok:false,",D('r3umland11.js')+"const api={ok:false,"),("pos.push(x,yf-(in_?(OFFEN.an?1.6:14):.5),-d)","pos.push(x,yf-(in_?(OFFEN.an?1.6:FERNR()&&Math.abs(x)>BERG.rand+92?2.5:14):.5),-d)"),("stadtM=stadtMat();","stadtM=umNah(stadtMat());"),("P.fernM=oberfl(new T.MeshStandardMaterial({vertexColors:true,roughness:1}),SK?'wald':'schneewald')","P.fernM=umNah(oberfl(new T.MeshStandardMaterial({vertexColors:true,roughness:1}),SK?'wald':'schneewald'))")])
# ---- Runde 24: echtes Tal rund um Laax (Wald, Strassen, Häuser)
open(P+'offen.js','a').write(D('laaxum11.js'))
N('r3.js',[("const api={ok:false,",D('r3laaxum11.js')+"const api={ok:false,"),("snowM=snowMat();","snowM=ulNah(snowMat());")])
N('offen.js',[(" const waldD=(x,d)=>{const h=roh(x,d);if(h>2020||praepL(x,d)>.03)return 0;",""" // Wald nach OpenStreetMap (Runde 24): Maske im Raster von 10 Einheiten
 let UW=null;const umWald=(x,d)=>{if(!UW)UW=atob(LAAXUM.w);const i=Math.round((x+LX)/10),j=Math.round(d/10);if(i<0||j<0||i>=LAAXUM.nx||j>=LAAXUM.nd)return 0;const n=j*LAAXUM.nx+i;return UW.charCodeAt(n>>3)&(128>>(n&7))?1:0};
 // echte Häuser im befahrbaren Gebiet, ohne die an Pisten, Liften, Pipes und dort, wo schon gebaute Stationen stehen: [x, d, Drehung, Länge, Breite, Höhe]
 let UH=null;const umHaus=()=>{if(UH)return UH;const b=atob(LAAXUM.h),z=i=>{const v=b.charCodeAt(2*i)|b.charCodeAt(2*i+1)<<8;return v>32767?v-65536:v},L=[];for(let i=0;i<b.length/2;i+=6)L.push([z(i)/2,z(i+1)/2,z(i+2)/100,z(i+3)/10,z(i+4)/10,z(i+5)/10]);
  const S=Object.keys(ST).map(P),LI=OS.lifte.map(l=>l[1]);return UH=L.filter(([x,d,ro,A,B])=>{const m=A*.31+3;if(Math.abs(x)>LX-12||d<15||d>LEN-15||PARK11.in(x,d,6))return false;for(const [u,v] of [[0,0],[m,0],[-m,0],[0,m],[0,-m]])if(praepL(x+u,d+v)>.05)return false;if(S.some(q=>Math.hypot(q[0]-x,q[1]-d)<85+m))return false;if([[2738547,1187490],[2736926,1189912],[2740555,1188855]].some(q=>{const p=g(q[0],q[1]);return Math.hypot(p[0]-x,p[1]-d)<50+m}))return false; // Landeplätze der Gleitschirme
   if(WELTEN.laax.pipes.some(p=>Math.abs(x-p.x)<p.R+20&&d>p.a-30&&d<p.b+40))return false;
   return LI.every(([a,c])=>{const ex=c[0]-a[0],ed=c[1]-a[1],t=klem(((x-a[0])*ex+(d-a[1])*ed)/(ex*ex+ed*ed||1),0,1),q=Math.hypot(x-a[0]-t*ex,d-a[1]-t*ed);return q>(t<=0||t>=1?40:9)+m})})};
 const waldD=(x,d)=>{const h=roh(x,d);if(!umWald(x,d)||praepL(x,d)>.03)return 0;"""),
 ("return glatt((2020-h)/160)*(.3+.7*glatt((vnoise(x/95+11,d/120+4)-.4)*4))*(1-glatt((Math.hypot(sx,sd)-.75)*4))};\n WELTEN.laax.zonen","return(.62+.38*glatt((vnoise(x/95+11,d/120+4)-.4)*4))*(1-glatt((Math.hypot(sx,sd)-.95)*4))};\n WELTEN.laax.zonen"),
 ("OW.laax={Y:Y,","OW.laax={umHaus:umHaus,Y:Y,"),
 ("d=300+r()*(LEN-420),h=roh(x,d);if(h>2060||","d=300+r()*(LEN-420),h=roh(x,d);if(h>2060||umHaus().some(q=>Math.hypot(q[0]-x,q[1]-d)<40)||"),
 ("    OW.laax.hut=hut}\n   for(let d=20;","    OW.laax.hut=hut}\n   const UZ=new Set();for(const [x,d,ro,A,B,h] of umHaus()){O({t:'bau',x,d,b:A*.62,tf:B*.62,h:h*.62,k:1,ro:Math.atan2(Math.cos(ro),Math.sin(ro)),leer:1,w:1});const R=A*.31+3;for(let u=-R;u<=R;u+=4)for(let v=-R;v<=R;v+=4)UZ.add(Math.round((x+u)/8)*2000+Math.round((d+v)/8))}\n   for(let d=20;"),
 ("if(r()<waldD(X,Dd)*.66&&","if(r()<waldD(X,Dd)*.66&&!UZ.has(Math.round(X/8)*2000+Math.round(Dd/8))&&")])
# ---- Runde 26: Netze einer verlassenen Welt aus der Grafikkarte nehmen
N('r3.js',[("for(const m of P.dinge.values())world.remove(m);P.dinge.clear();\n if(P.fest)world.remove(P.fest);","for(const m of P.dinge.values()){world.remove(m);weltFrei(m)}P.dinge.clear();\n if(P.fest){world.remove(P.fest);weltFrei(P.fest)}"),
 ("function weltNeu(){","function weltFrei(g){g.traverse(o=>{if(o.isInstancedMesh)o.dispose();if(o.geometry)o.geometry.dispose()})}\nfunction weltNeu(){")])
# ---- Runde 27: Ski
open(P+'rueck11.js','a').write(D('ski11.js')) # lädt als Letztes: braucht RIDER, TRL und die fertigen Funktionen
N('mensch.js',[("m=gelenk(a,b,V(1,.3,.3*z),.9);leg(a,m,b,V(0,.12*z,1).normalize());bt.position","m=gelenk(a,b,V(1,.3,(o.knie===undefined?.3:o.knie)*z),.9);leg(a,m,b,V(0,.12*z,1).normalize());bt.position"),("kopf.quaternion.setFromEuler(E.set(0,tw*.5,-.1-.18*su,'YXZ'))","kopf.quaternion.setFromEuler(o.blick===undefined?E.set(0,tw*.5,-.1-.18*su,'YXZ'):E.set(0,o.blick,-(o.nick||0)*.15,'YXZ'))")])
N('r3.js',[("const api={ok:false,",D('r3ski11.js')+"const api={ok:false,"),("if(mm)P.mensch.pose({fed:","SKB.st=st;SKB.S=S;SKB.yaw=yaw;SKB.cr=crouch;SKB.f=f;if(mm)P.mensch.pose({fed:"),
 ("sport=S_&&(FUSS.sport()||!!S_.sw)","sport=S_&&(FUSS.sport()||!!S_.sw)&&!(SKI.an()&&!S_.zuFuss&&!(S_.be&&/^(anschn|abschn|absprung|auf)$/.test(S_.be.n)))"),
 ("{const pu=!li&&S&&!FUSS.sport()","{const pu=!li&&!SKI.an()&&S&&!FUSS.sport()"),
 ("window.brettKachel=(art,q)=>{","window.brettKachel=(art,q)=>{if(art==='ski')return skiKachel(q);")])
N('offen.js',[("s&&s.fuss&&s.v>=FUSS.vGeh()?'Anschnallen':'Gehen'","s&&s.fuss&&s.v>=FUSS.vGeh()&&!(typeof SKI!=='undefined'&&SKI.an())?'Anschnallen':'Gehen'")])
N('menu10.js',[("const auf=()=>{show('riderm');","const auf=()=>{bArt=D().ski?4:bArt===4?0:bArt;show('riderm');"),("['Surfbrett','surf',RIDER.SURFS,'bu',2,1]]","['Surfbrett','surf',RIDER.SURFS,'bu',2,1],['Ski','ski',RIDER.SKI||[],'bk',0,0]]"),("kl=[0,1,2,2][bArt]","kl=[0,1,2,2,0][bArt]"),("VS.surf=bArt===3?1:0;VS.kleid=kl","VS.surf=bArt===3?1:0;VS.ski=bArt===4?1:0;VS.kleid=kl"),("return[w,b,E('p',{},'Alle Bretter","return[bArt===0||bArt===4?E('div',{class:'wahlr',role:'group','aria-label':'Auf dem Schnee'},E('b',{},'Auf dem Schnee fahre ich'),...[['Snowboard',0],['Ski',1]].map(([n,k])=>E('button',{'aria-pressed':String(!!D().ski===!!k),onclick:()=>{SKI.setz(k);bArt=k?4:0;zeigB();mal()}},n))):'',w,b,E('p',{},'Alle Bretter"),
 ("onclick:()=>{D()[a[3]]=i;RIDER.merk();mal()}});if(typeof brettKachel","onclick:()=>{D()[a[3]]=i;if(a[1]==='ski')D().ski=1;else if(a[1]==='snow')D().ski=0;RIDER.merk();mal()}});if(typeof brettKachel")])
N('r3.js',[("const k=api2.kleid,ks=k+(api2.surf?9:0);if(ks!==kl){kl=ks;","const k=api2.kleid,ks=k+(api2.surf?9:0)+(api2.ski?20:0);skiSchau(M_,api2.zeig&&api2.ski,bz);if(ks!==kl){kl=ks;"),("M_.brett.visible=k===0;M_.wake.visible=k===2&&!api2.surf;","M_.brett.visible=k===0&&!api2.ski;M_.wake.visible=k===2&&!api2.surf;")])
s_=open(P+'r3.js').read();assert s_.count('motoBild()')==2;i=s_.rindex('motoBild()');s_=s_[:i]+'motoBild();skiBild()'+s_[i+len('motoBild()'):];open(P+'r3.js','w').write(s_)
# ---- Runde 28: Titel, Vitrine, Aufgabe der Woche; Ski in der Trickliste
open(P+'rueck11.js','a').write(D('titel11.js'))
N('tricks10.js',[("const N=Object.keys(SPORTW).filter(n=>TRL.liste[n])","const N=Object.keys(SPORTW).flatMap(n=>n==='Snowboard'?[n,'Ski']:[n]).filter(n=>TRL.liste[n])"),("if(sport==='Snowboard'||sport==='Skateboard')K.push","if(sport==='Snowboard'||sport==='Ski'||sport==='Skateboard')K.push")])
# ---- Runde 29: Wetter und Tageszeit wie jetzt am Ort, Spot-Bericht
open(P+'rueck11.js','a').write(D('echt11.js'))
N('index.html',[(" aufg:{l:'Aufgaben beim Fahren'"," jetzt:{l:'Wetter wie jetzt am Ort',v:[['aus',0],['an, fragt im Netz nach',1]]},\n aufg:{l:'Aufgaben beim Fahren'"),("wett:'Gilt in den","jetzt:'An den echten Spots schneit, regnet und dunkelt es wie gerade dort. Fragt alle 30 Minuten Open-Meteo.com (Modell, CC BY 4.0) und das BAFU ab, nur nach den Spots, nie nach deinem Standort. Ohne Netz gilt das gewählte Wetter.',wett:'Gilt in den")])
N('menu10.js',[("'zeit','wett',","'zeit','wett','jetzt',"),("BILD.wett=v=>","BILD.jetzt=v=>v?BILD.wett(1):BILD.zeit(1);BILD.wett=v=>")])
N('spots10.js',[("a:'end',dy:21","a:'end',dy:46"),("E('p',{},o.t),","E('p',{},o.t),typeof ECHT!=='undefined'?ECHT.bericht(o.id):'',")])
N('offen.js',[("z=an?this.ZIEL[this.art()]:this.ZIEL[0]","ec=an?this.echt():null,z=ec||(an?this.ZIEL[this.art()]:this.ZIEL[0])"),("['n','f','w','e'].forEach((q,i)=>{this.w[q]+=(z[i]-this.w[q])*k;if(Math.abs(this.w[q]-z[i])<.002)this.w[q]=z[i]})","this.wg=.6;if(ec)this.wg=.6*(ec[4]||0);['n','f','w','e','b'].forEach((q,i)=>{const y=z[i]||0;this.w[q]+=(y-this.w[q])*k;if(Math.abs(this.w[q]-y)<.002)this.w[q]=y})"),
 ("var WETTER={w:{n:0,f:0,w:0,e:0},","var WETTER={w:{n:0,f:0,w:0,e:0,b:0},wg:.6,echt(){return null},tag(){return false},"),
 ("hier(){return OFFEN.an&&!OFFEN.W.halle&&","hier(){return (OFFEN.an&&!OFFEN.W.halle||WE==='aare')&&"),("if(!SN||!OFFEN.an)return;const t=AC","if(!SN||!OFFEN.an&&!WETTER.hier())return;const t=AC")])
N('r3.js',[("CFG.zeit>3","(CFG.zeit>3||WETTER.tag())",2),("q.w*.6","q.w*WETTER.wg",3),(" if(g<.01)return;WTG.setRGB"," const gs=g;g=Math.max(g,q.b*.72);if(g<.01)return;WTG.setRGB"),("function wetterBild(nt){sprayZeig();const q=WETTER.w,g=Math.max(q.f*.95,q.n*.8,q.w*WETTER.wg),","function wetterBild(nt){sprayZeig();let g=0;const q=WETTER.w,"),(" BU.uW.value=WETTER.nass||0;"," g=Math.max(q.f*.95,q.n*.8,q.w*WETTER.wg);BU.uW.value=WETTER.nass||0;"),
 ("const w=(a,b)=>a+(b-a)*g,F0=scene.fog.far,","const w=(a,b)=>a+(b-a)*gs,F0=scene.fog.far,"),("scene.fog.near=Math.min(scene.fog.near,far*.05)}","if(gs>.01)scene.fog.near=Math.min(scene.fog.near,far*.05)}"),("Math.round(2*Math.max(WETTER.w.n,WETTER.w.f))","Math.round(2*Math.max(WETTER.w.n,WETTER.w.f,WETTER.w.b))")])
# ---- Runde 30: Bretter selber gestalten
open(P+'rueck11.js','a').write(D('eigen11.js'))
N('r3.js',[("function skiBildchen(q,unten){","function skiBildchen(q,unten){const eb=EIG.bild(q.bild,unten);if(eb){const t=new T.CanvasTexture(eb);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t}"),("function brettKunst(art,w,h,unten){","function brettKunst(art,w,h,unten){const eb=EIG.bild(art,unten);if(eb)return eb;"),("const brettBild=(art,unten)=>{","const brettBild=(art,unten)=>{const eb=EIG.bild(art,unten);if(eb){const t=new T.CanvasTexture(eb);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t}"),
 ("const KUNST={};function kunstTex(art,w,h,u){const k=art+w+h+u;","const KUNST={};function kunstTex(art,w,h,u){const k=art+w+h+u;if(art.startsWith('eigen:')){const v=art.split(':')[1];for(const a in KUNST)if(a!==k&&a.startsWith('eigen:'+v+':')&&a.endsWith(w+''+h+u)){KUNST[a].dispose();delete KUNST[a]}}"),
 ("W=(L,k)=>L[D[k]||0]||L[0];","W=(L,k)=>EIG.q(k,L[D[k]||0]||L[0]);"),("brettNeu(M_,RIDER.BRETTER[D.b]||RIDER.BRETTER[0])","brettNeu(M_,EIG.q('b',RIDER.BRETTER[D.b]||RIDER.BRETTER[0]))"),
 ("const skiWahl=()=>RIDER.SKI[(RIDER.d&&RIDER.d.bk)||0]||RIDER.SKI[0];","const skiWahl=()=>EIG.q('bk',RIDER.SKI[(RIDER.d&&RIDER.d.bk)||0]||RIDER.SKI[0]);"),
 ("q.rotation.z=1.78*bz;q.rotation.x=0","q.rotation.z=(api2.oben?-1.36:1.78)*bz;q.rotation.x=api2.oben?Math.PI*bz:0"),("D.b,D.bs,D.bw,D.bo,","D.b,D.bs,D.bw,D.bo,D.eig&&JSON.stringify(D.eig)+EIG.v,")])
N('menu10.js',[("n))):'',w,b,E('p',{},'Alle Bretter","n))):'',w,EIG.zeile(a[3],VS,B,mal),b,E('p',{},'Alle Bretter")])
# ---- Runde 31: Erlinsbach mit dem LABOR9-Shop
open(P+'offen.js','a').write(D('erliosm11.js')+D('erli11.js'))
N('r3.js',[("const api={ok:false,",D('r3erli11.js')+"const api={ok:false,"),("gracht|omx2?|obipp)$/.test(WE)?1:0","gracht|omx2?|obipp|oerli)$/.test(WE)?1:0")])
N('parks.js',[("'obeton','oacad','opool',","'obeton','oerli','oacad','opool',")])
N('spots10.js',[("w:['obeton','aare'],t:'Betonoase und die zwei Spots an der Aare'","w:['obeton','aare','oerli'],t:'Betonoase, zwei Spots an der Aare und der Shop in Erlinsbach'")])
N('offen.js',[(" if(O.um&&!(s.safe>0)&&!W.surf)for(const o of O.um){if(o.t==='zelt'"," if(W.mauer&&!(s.safe>0)){const h=W.mauer(P[0],P[1]);if(h&&s.y<h){crash('In die Hauswand');return}}\n if(O.um&&!(s.safe>0)&&!W.surf)for(const o of O.um){if(o.t==='zelt'")])
# ---- Runde 32: BMX in den Skate-Welten
open(P+'rueck11.js','a').write(D('bmx11.js'))
s_=open(P+'r3.js').read();i=s_.rindex('motoBild();skiBild()');s_=s_[:i]+'motoBild();skiBild();bmxBild()'+s_[i+len('motoBild();skiBild()'):];open(P+'r3.js','w').write(s_)
N('r3.js',[("const api={ok:false,",D('r3bmx11.js')+"const api={ok:false,"),("&&!(SKI.an()&&!S_.zuFuss&&","&&!((SKI.an()||BMX.an())&&!S_.zuFuss&&"),("if(art==='ski')return skiKachel(q);","if(art==='ski')return skiKachel(q);if(art==='bmx')return bmxKachel(q);"),
 ("(api2.ski?20:0);skiSchau(M_,api2.zeig&&api2.ski,bz);","(api2.ski?20:0)+(api2.bmx?40:0);skiSchau(M_,api2.zeig&&api2.ski,bz);bmxSchau(M_,api2.zeig&&api2.bmx);"),("R_.g.visible=k===1;v=-1}if(v!==RIDER.v)","R_.g.visible=k===1&&!api2.bmx;v=-1}if(v!==RIDER.v)")])
N('menu10.js',[("['Ski','ski',RIDER.SKI||[],'bk',0,0]]","['Ski','ski',RIDER.SKI||[],'bk',0,0],['BMX','bmx',RIDER.BMX||[],'bx',1,0]]"),("kl=[0,1,2,2,0][bArt]","kl=[0,1,2,2,0,1][bArt]"),("VS.ski=bArt===4?1:0;","VS.ski=bArt===4?1:0;VS.bmx=bArt===5?1:0;"),
 ("else if(a[1]==='snow')D().ski=0;","else if(a[1]==='snow')D().ski=0;else if(a[1]==='bmx')D().bmx=1;else if(a[1]==='skate')D().bmx=0;"),("n))):'',w,EIG.zeile(","n))):bArt===1||bArt===5?E('div',{class:'wahlr',role:'group','aria-label':'Auf der Strasse'},E('b',{},'Auf der Strasse fahre ich'),...[['Skateboard',0],['BMX',1]].map(([n,k])=>E('button',{'aria-pressed':String(!!D().bmx===!!k),onclick:()=>{BMX.setz(k);bArt=k?5:1;zeigB();mal()}},n))):'',w,bArt===5?'':EIG.zeile("),
 ("bArt=D().ski?4:bArt===4?0:bArt;","bArt=OFFEN&&SPORTVON[WELT]==='Skateboard'?(D().bmx?5:1):D().ski?4:bArt>3?0:bArt;")])
N('offen.js',[("SK?'Aufs Brett':'Anschnallen'","SK?typeof BMX!=='undefined'&&BMX.an()?'Aufs Rad':'Aufs Brett':'Anschnallen'")])
N('tricks10.js',[("n==='Snowboard'?[n,'Ski']:[n]","n==='Snowboard'?[n,'Ski']:n==='Skateboard'?[n,'BMX']:[n]")])
# ---- Runde 33: Mountainbike auf dem Runca-Trail in Flims
open(P+'offen.js','a').write(D('runcadaten11.js')+D('neverenddaten11.js')+D('nagensdaten11.js')+D('segnesdaten11.js')+D('mtb11.js'))
N('offen.js',[("mxTon(s&&mode==='play'&&MX()?s:null)","mxTon(s&&mode==='play'&&MX()&&!OFFEN.W.mtb?s:null)")])
N('index.html',[(" jetzt:{l:'Wetter wie jetzt am Ort'"," spurh:{l:'Spurhilfe beim Mountainbike',v:[['normal',1],['schwach',.5],['aus',0]]},\n jetzt:{l:'Wetter wie jetzt am Ort'"),("jetzt:'An den echten","spurh:'Der Runca-Trail ist schmal. Die Hilfe zieht dich sanft auf den Weg, solange du nicht selber stark lenkst. Vor engen Kurven bremst er immer von selbst.',jetzt:'An den echten")])
N('menu10.js',[("'mxan','mxgas','vario'","'mxan','mxgas','spurh','vario'")])
N('parks.js',[("Motocross:['obipp','omx','omx2'],","Motocross:['obipp','omx','omx2'],Mountainbike:['orunca'],")])
N('spots10.js',[("Motocross:'#ff7f66',","Motocross:'#ff7f66',Mountainbike:'#9ad24f',"),("w:['laax','oacad','olaaxf'],t:'Der Berg, die Freestyle Academy und Gleitschirm'","w:['laax','oacad','olaaxf','orunca'],t:'Der Berg, die Freestyle Academy, Gleitschirm und der Runca-Trail in Flims'")])
N('tricks10.js',[(" Gleitschirm:[['Akro',"," get Mountainbike(){return this.Motocross},\n Gleitschirm:[['Akro',")])
N('r3.js',[("const api={ok:false,",D('r3mtb11.js')+"const api={ok:false,"),("obipp|oerli)$/.test(WE)?1:0","obipp|oerli|orunca)$/.test(WE)?1:0"),("function toeffBild(){","function toeffBild(){if(OFFEN.an&&OFFEN.W.mtb){if(P.moto)P.moto.visible=false;mtbBild();return}if(MTR.g)MTR.g.G.visible=false;"),
 ("if(SK)d4.scale.setScalar(o.s*1.15);else","if(SK&&nadel&&q<2)d4.scale.set(o.s*1.35,o.s*(2.1+.6*((o.i*37%10)/10)),o.s*1.35);else if(SK)d4.scale.setScalar(o.s*1.15*(nadel?1.35:1));else"),
 ("nah=new T.Group(),fern=new T.Group(),R=BERG.rand+4;","nah=new T.Group(),fern=new T.Group(),R=BERG.rand+4,nadel=SK&&OFFEN.an&&!!OFFEN.W.nadel;"),
 ("  if(SK){const t=teile(),b=t.laub()","  if(nadel&&q<2){if(!stammG)stammG=(()=>{const c=new T.CylinderGeometry(.012,.19,5.2,8).toNonIndexed();c.translate(0,2.4,0);c.deleteAttribute('uv');return c})();if(!treeG[q])treeG[q]=tanneGeo(q+1);const fb=sommerWald();mk(treeG[q],SFM,l,nah,true);mk(stammG,stammM,l,nah,false);mk(fb,fernS,l,fern,false);return}\n  if(SK){const t=teile(),b=t.laub()")])
# ---- Runde 34: Drohne in der Wiederholung
open(P+'offen.js','a').write(D('drohne11.js'))
N('offen.js',[("this.tk=e=>{if(!this.an)return;","this.tk=e=>{if(!this.an||DRO.taste(e))return;"),
 ("this.ton={s:s,m:a.m};if(OFFEN.an){","this.ton={s:s,m:a.m};if(DRO.an){let q=b.h-a.h;q-=Math.round(q/6.283185)*6.283185;const o=OFFEN.an;DRO.tick(o?mx(a.X[0],b.X[0]):s.x,o?mx(a.X[1],b.X[1]):s.d,s.y,o?a.h+q*u:0,this.lauf&&!this.zieht?dt*this.v:dt,this.lauf&&!this.zieht)}if(OFFEN.an){")])
N('r3.js',[("cam.updateProjectionMatrix()}cam.lookAt(f.x,f.y+1,f.z)}","cam.updateProjectionMatrix()}if(F.dr){const R=F.dr,w=(x,d)=>OFFEN.an?OFFEN.r2v(x,d):[x,d],a=w(R.x,R.d),h=Math.cos(R.pi)*10,b=w(R.x+Math.sin(R.a)*h,R.d+Math.cos(R.a)*h);cam.position.set(a[0],R.y,-a[1]);cam.fov=52;cam.updateProjectionMatrix();cam.lookAt(b[0],R.y+Math.sin(R.pi)*10,-b[1]);cam.rotateZ(R.ro)}else cam.lookAt(f.x,f.y+1,f.z)}")])
# ---- Runde 35: BMX mit eigenem Ton und eigenem Design
open(P+'rueck11.js','a').write(D('bmxton11.js'))
N('menu10.js',[("bArt===5?'':EIG.zeile(","EIG.zeile(")])
# ---- Runde 36: Clip machen
open(P+'offen.js','a').write(D('clip11.js'))
N('offen.js',[("zeig(r0,z){const L=this.R,","zeig(r0,z){CLIP.vor();const L=this.R,"),("pressDeg=p0;this.leiste()}}","pressDeg=p0;this.leiste();CLIP.bild()}}"),
 ("this.tk=e=>{if(!this.an||DRO.taste(e))return;","this.tk=e=>{if(!this.an||/INPUT/.test((e.target||{}).tagName)||DRO.taste(e))return;"),
 ("const gl=[...document.querySelectorAll('canvas')].find(c=>c.id!=='c'&&c.width>200&&!c.dataset.pip),b=document.getElementById('wclip');","const gl=this.quelle||[...document.querySelectorAll('canvas')].find(c=>c.id!=='c'&&c.width>200&&!c.dataset.pip),b=CLIP.an?null:document.getElementById('wclip');"),
 ("const q=document.getElementById('wclip');if(q)q.textContent='Clip speichern'","const q=document.getElementById('wclip');if(q)q.textContent='Clip machen'"),
 ("this.text();if(b)b.textContent='Aufnahme beenden'}","this.text();if(b)b.textContent='Aufnahme beenden';return true}"),
 ("fertig(bl,n){const d=FOTO.d;","fertig(bl,n){if(CLIP.an){CLIP.da(bl,n);return}const d=FOTO.d;"),
 ("SN.out.connect(g);g.connect(k)","SN.out.connect(g);const mu=window.CLIPM&&MU?MU.v:null;if(mu)mu.connect(k);g.connect(k)"),("SN.out.disconnect(g)}catch(e){}","SN.out.disconnect(g);if(mu)mu.disconnect(k)}catch(e){}")])
N('index.html',[("const an=CFG.mus&&CFG.jump===0&&(mode==='play'||mode==='fall');","const an=window.CLIPM?!!(CLIP.an&&WIED.lauf):CFG.mus&&CFG.jump===0&&(mode==='play'||mode==='fall');")])
# ---- Runde 37: Aarau am Stück
open(P+'offen.js','a').write(D('aaraudaten11.js')+D('aarau11.js'))
N('offen.js',[("const TUER={von:null,rein(w){const O=OFFEN;this.von=[O.px,O.pd,S.ev];","const TUER={von:null,vw:'laax',rein(w){const O=OFFEN;this.von=[O.px,O.pd,S.ev];this.vw=WE;"),("S=null;weltStart('laax');start(v?v[2]:0);","S=null;weltStart(this.vw);start(v?v[2]:0);"),
 ("r=OW.laax.resort,th=r&&r.c?","r=OW[this.vw].resort||{c:OW[this.vw].tuerBlick},th=r&&r.c?"),(" nah(){const r=WE==='laax'"," nah(){if(OFFEN.an&&OFFEN.W.tueren&&S&&mode==='play'&&!S.air&&S.v<7)for(const q of OFFEN.W.tueren)if(Math.hypot(OFFEN.px-q.x,OFFEN.pd-q.d)<q.r)return[q.w,q.t];const r=WE==='laax'"),
 ("z.style.display=TUER.von&&(WE==='oacad'||WE==='oclub')?'':'none'","z.textContent=TUER.vw==='oaarau'?'Zurück nach Aarau':'Zurück nach Laax';z.style.display=TUER.von&&(TUER.vw==='oaarau'?WE==='obeton':WE==='oacad'||WE==='oclub')?'':'none'")])
N('r3.js',[("OFFEN.sichtBau(x0d===undefined?0:x0d,d).forEach(f);","{OFFEN.sichtBau(x0d===undefined?0:x0d,d).forEach(f);if(OFFEN.W.immer)OFFEN.W.immer.forEach(f)}"),("const api={ok:false,",D('r3aarau11.js')+"const api={ok:false,"),("oerli|orunca)$/.test(WE)?1:0","oerli|orunca|oaarau)$/.test(WE)?1:0")])
N('r3.js',[("if(WE!=='osurf3'&&WE!=='obeton'||!ZUR.z.length)return;","if(WE!=='osurf3'&&WE!=='obeton'&&WE!=='oaarau'||!ZUR.z.length)return;")])
N('parks.js',[("'obeton','oerli',","'obeton','oaarau','oerli',")])
N('spots10.js',[("w:['obeton','aare','oerli'],t:'Betonoase, zwei Spots an der Aare und der Shop in Erlinsbach'","w:['obeton','oaarau','aare','oerli'],t:'Die Stadt am Stück, Betonoase, zwei Spots an der Aare und der Shop in Erlinsbach'")])
# ---- Runde 38: Verkehr, Läden und Tür zum Pont Neuf in Aarau
N('index.html',[("bleute:'Andere Fahrer auf den Pisten und in den Parks, Gruppen bei den Liften.","bleute:'Andere Fahrer auf den Pisten und in den Parks, Gruppen bei den Liften, Autos in Aarau.")])
open(P+'offen.js','a').write(D('verkehr11.js'))
N('offen.js',[("const t=performance.now();S=null;weltStart(w);start(0);S.count=0;this.ms","const t=performance.now(),tq=OFFEN.an&&OFFEN.W.tueren&&OFFEN.W.tueren.find(q=>q.w===w);S=null;weltStart(w);start(tq&&tq.ev?Math.max(0,EVENTS.findIndex(e=>e.id===tq.ev)):0);S.count=0;this.ms"),
 ("TUER.vw==='oaarau'?WE==='obeton':","TUER.vw==='oaarau'?WE==='obeton'||WE==='aare':")])
N('r3.js',[("const api={ok:false,",D('r3verkehr11.js')+"const api={ok:false,"),("fahrerBild(R,Math.min(.1,dtR||0));zuerichBild(","stadtLeben();fahrerBild(R,Math.min(.1,dtR||0));zuerichBild("),("zuegeBau(A,Z,p=>Y(p[0],p[1])+.12)}","zuegeBau(A,Z,p=>Y(p[0],p[1])+.12)}\n ladenBau(A,Y);")])
# ---- Runde 39: schneller erster Start (alles Grosse gleichzeitig holen) und Menü per Stimme
open(P+'rueck11.js','a').write(D('stimme11.js'))
N('index.html',[("document.write(['berg.js',","document.write(['three.module.min.js','r3.js'].map((f,i)=>'<link rel=\"modulepreload\" href=\"'+(i?f+'?v='+encodeURIComponent(STAND):'./'+f)+'\">').join('')+['body.glb','fox.glb'].map(f=>'<link rel=\"preload\" as=\"fetch\" fetchpriority=\"low\" crossorigin href=\"'+f+'?v='+encodeURIComponent(STAND)+'\">').join(''));document.write(['berg.js',"),
 (" jetzt:{l:'Wetter wie jetzt am Ort'"," stim:{l:'Menü per Stimme',v:[['aus',0],['an',1]]},\n jetzt:{l:'Wetter wie jetzt am Ort'"),
 ("jetzt:'An den echten","stim:'Im Menü und in der Pause sagst du, was du willst: «Laax», «Betonoase», «Weiter», «Nochmal», «Nacht» oder was auf einem Knopf steht. Dein Browser schickt deine Stimme dafür an Apple oder Google. Beim Fahren hört die Spracherkennung nicht zu.',jetzt:'An den echten")])
N('menu10.js',[("['spin','comp','dir','ruf']","['spin','comp','dir','ruf','stim']")])
# ---- Runde 40: Unterführungen und Brücken in Aarau
open(P+'offen.js','a').write(D('perron11.js'));open(P+'offen.js','a').write(D('unter11.js'))
N('offen.js',[("&&Math.abs(q)<1.05&&s.y<bergY(s.x,s.d)+ho)","&&Math.abs(q)<1.05&&s.y<bergY(s.x,s.d)+ho&&Math.abs(s.y-UNT.auto(c,c.x,c.d))<3)")])
N('r3.js',[("const api={ok:false,",D('r3unter11.js')+"const api={ok:false,"),("OFFEN.grob=W.ramp?1:0;","OFFEN.grob=W.ramp||W.unten?1:0;"),("for(let i=0;i<nx-1;i++){const a=r*nx+i,b=a+1,c=a+nx,e=c+1;idx.push(","for(let i=0;i<nx-1;i++){const a=r*nx+i,b=a+1,c=a+nx,e=c+1;if(OFFEN.an&&OFFEN.W.unten&&UNT.rampe((pos[a*3]+pos[e*3])/2,-(pos[a*3+2]+pos[e*3+2])/2,1.2))continue;idx.push("),
 ("Y=(x,d)=>W.Y(x,d);const A=new T.Group(),G=AARI.G;","Y=(x,d)=>W.Y(x,d,4);const A=new T.Group(),G=AARI.G;"),("ladenBau(A,Y);","ladenBau(A,Y);unterBau(A,Y);"),("}else ST_(0,l,y0);","}else ST_(0,l,UNT.fuss(a,b,y0));"),("function pontNeuf(AG,e,y0){","function pontNeuf(AG,e,y0,frei){"),(" for(const s of [-1,1])B.add(box(9,11.4,17.6),m,s*(L+4.4),y0+5.4,-e);"," for(const s of [-1,1])B.add(frei?box(.8,9.2,17):box(9,11.4,17.6),m,s*(frei?L+.3:L+4.4),frei?y0+5.2:y0+5.4,-e);"),
 ("for(let i=0;i<Q.length-1;i++){if(!drin(Q[i]))continue;feld(","for(let i=0;i<Q.length-1;i++){if(!drin(Q[i])||UNT.loch(Q[i],Q[i+1]))continue;feld("),
 ("y1=AAR.y(o.x+hx*1.3,o.d+hd*1.3),y2=AAR.y(o.x-hx*1.3,o.d-hd*1.3)","y1=UNT.auto(o,o.x+hx*1.3,o.d+hd*1.3),y2=UNT.auto(o,o.x-hx*1.3,o.d-hd*1.3)"),
 ("const cx=R.x-Math.sin(w)*di,cd=","{const q=typeof UNT!=='undefined'&&UNT.kam(R,w,di,ho,C.g+(R.y-C.g)*.62);if(q){di=q[0];ho=q[1];if(cam.near>.1){UNT.na=cam.near;cam.near=.1}}else if(typeof UNT!=='undefined'&&UNT.na){cam.near=UNT.na;UNT.na=0}}const cx=R.x-Math.sin(w)*di,cd="),("cd)+1.25);\n const zd=","cd)+1.25);if(typeof UNT!=='undefined')UNT.tief=0;\n const zd=")])
# ---- Runde 41: Jahreszeiten
open(P+'offen.js','a').write(D('jahr11.js'))
N('index.html',[(" jetzt:{l:'Wetter wie jetzt am Ort'"," jahr:{l:'Jahreszeit',v:[['Sommer',0],['Frühling',1],['Herbst',2],['Winter',3],['nach dem Kalender',4]]},\n jetzt:{l:'Wetter wie jetzt am Ort'"),
 ("stim:'Im Menü und in der Pause","jahr:'Gilt an den echten Orten im Unterland, von Aarau bis Estavayer und München. Laax bleibt im Winter, der Runca-Trail im Sommer. Im Winter liegt Schnee auf Dächern und Wiesen, Strassen und Park sind geräumt. Das Fahren bleibt gleich.',stim:'Im Menü und in der Pause")])
N('menu10.js',[("'zeit','wett','jetzt'","'zeit','jahr','wett','jetzt'")])
N('offen.js',[("b=K('zeitb','zeit');new MutationObserver(()=>{a();b();","b=K('zeitb','zeit'),c=K('jahrb','jahr');new MutationObserver(()=>{a();b();c();document.getElementById('jahrb').style.display=JAHR.gilt()?'':'none';")])
N('rueck11.js',[("  if(hat(/ (schneit|schneefall","  if(kurz&&hat(/ (winter|herbst|fruehling|sommer) /))return this.stell('jahr',new RegExp(' '+n.match(/winter|herbst|fruehling|sommer/)[0]+' '));\n  if(hat(/ (schneit|schneefall")])
N('r3.js',[("const api={ok:false,",D('r3jahr11.js')+"const api={jahrT,ok:false,"),("stadtLeben();fahrerBild(","stadtLeben();jahrBild();fahrerBild("),
 ("an:()=>SK,s:(x,d,r)=>{const b=sk(x,d);return b[0]>.7&&","an:()=>SK&&JAHR.j()!==3,s:(x,d,r)=>{const b=sk(x,d);return b[0]>.7&&"),
 ("return b[1]+b[2]+b[3]>.6&&r>.55&&","return b[1]+b[2]+b[3]>.6&&r>(JAHR.j()===2?.12:JAHR.j()?.97:.55)&&"),
 ("a.m=new T.InstancedMesh(a.geo(),streuM(M*a.c*.5,a.wind||0),n);","a.m=new T.InstancedMesh(a.geo(),streuM(M*a.c*.5,a.wind||0),n);if(a.n==='gras'||a.n==='schilf')a.m.material.userData.jahr='halm';"),
 ("m=[0,1,2,3].map(i=>new T.MeshStandardMaterial({map:t,vertexColors:true,roughness:.92,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2-2.5*i,polygonOffsetUnits:-8-60*i}))","m=[0,1,2,3].map(i=>jt(new T.MeshStandardMaterial({map:t,vertexColors:true,roughness:.92,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2-2.5*i,polygonOffsetUnits:-8-60*i}),'boden'))"),
 ("color:'#f3e6d0',roughness:.93,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),F=new Map();","color:'#f3e6d0',roughness:.93,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),F=new Map();jt(m,'boden');"),
 ("new T.MeshStandardMaterial({map:t,vertexColors:true,roughness:.92,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2})","jt(new T.MeshStandardMaterial({map:t,vertexColors:true,roughness:.92,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),'boden')"),
 ("const m=new T.Mesh(G,new T.MeshStandardMaterial({map:t,vertexColors:true,roughness:1}));","const m=new T.Mesh(G,jt(new T.MeshStandardMaterial({map:t,vertexColors:true,roughness:1}),'boden'));"),
 ("const m=bandNetz(L,new T.MeshStandardMaterial({vertexColors:true,roughness:.95}));m.geometry","const m=bandNetz(L,jt(new T.MeshStandardMaterial({vertexColors:true,roughness:.95}),'boden'));m.geometry"),
 ("function umStoff(baum){const m=new T.MeshStandardMaterial({vertexColors:!baum,roughness:.92,color:'#ffffff'});","function umStoff(baum){const m=jt(new T.MeshStandardMaterial({vertexColors:!baum,roughness:.92,color:'#ffffff'}),baum?'fernbaum':'fern');"),
 ("function ulStoff(){const m=new T.MeshStandardMaterial({vertexColors:true,roughness:.9});","function ulStoff(){const m=jt(new T.MeshStandardMaterial({vertexColors:true,roughness:.9}),'fern');"),
 (" const m=new T.MeshStandardMaterial({color:'#ffffff',roughness:1,transparent:true,side:T.DoubleSide});m.onBeforeCompile=q=>{Object.assign(q.uniforms,FERN.u);"," const m=jt(new T.MeshStandardMaterial({color:'#ffffff',roughness:1,transparent:true,side:T.DoubleSide}),'fern');m.onBeforeCompile=q=>{Object.assign(q.uniforms,FERN.u);")])
# ---- Runde 42: Hinfahrt von Spot zu Spot
open(P+'rueck11.js','a').write(D('europa11.js')+D('reisedaten11.js')+D('reise11.js'))
N('spots10.js',[("const los=(w,i)=>{","const los=(w,i)=>{if(typeof REISE==='undefined'||!REISE.vor(w,()=>los2(w,i)))los2(w,i)},los2=(w,i)=>{"),("typeof ECHT!=='undefined'?ECHT.bericht(o.id):'',","typeof REISE!=='undefined'?REISE.knopf(o,mal):'',typeof ECHT!=='undefined'?ECHT.bericht(o.id):'',")])
# ---- Runde 43: Tagebuch
open(P+'rueck11.js','a').write(D('tage11.js'))
# Bei langsamem Laden liefen zwei Zeitgeber los, bevor das Hauptskript da war
N('offen.js',[("setInterval(()=>{if(mode!=='play'||!kamGilt()&&!TVK.an()){","setInterval(()=>{if(document.readyState==='loading')return;if(mode!=='play'||!kamGilt()&&!TVK.an()){")])
N('parks.js',[("setInterval(()=>{const k=SPORTVON[typeof WELT","setInterval(()=>{if(document.readyState==='loading')return;const k=SPORTVON[typeof WELT")])
# ---- Runde 45: Kleider nach Sport und Jahreszeit
open(P+'rueck11.js','a').write(D('kleid11.js'))
N('mensch.js',[(" const kleider=[],stilF=[];"," const kleider=[],stilF=[],ANZ={art:0,warm(){return this.art===2||this.art===4}};"),
 ("stilF.push(()=>{for(const q of [0,1,2])for(let i=0;i<=N;i++)","let schn=0;stilF.push(()=>{if(schn!==ANZ.art){schn=ANZ.art;for(const q of [1,2])for(let i=0,c=0;i<=N;i++)for(let k=0;k<=K;k++,c+=2){const t=i/N,w=k/K*6.2832,p=r(t,q,w),rand=Math.min(1,Math.min(t,1-t)*8),f=1+falten*(Math.sin(t*31+Math.cos(w*2)*2.2)*.55+Math.sin(w*5+t*17)*.3+Math.sin(t*63+w*3)*.22)*rand;RK[q][c]=Math.cos(w)*p[0]*f;RK[q][c+1]=Math.sin(w)*p[1]*f}}for(const q of [0,1,2])for(let i=0;i<=N;i++)"),
 ("const q=k?PP(t):PR(t),f=k?1:1+.026*(steppe(t,9)-.6)*Math.min(1,(1-t)*5);","const wj=k===1&&ANZ.art===4,q=k?PP(t):PR(t),f=wj?1.05+.05*(steppe(t,9)-.6)*Math.min(1,(1-t)*5):k?1:1+.026*(steppe(t,9)-.6)*Math.min(1,(1-t)*5);"),
 ("if(k)return t<.05?PC:t>.52&&t<.6?PB:","if(k&&ANZ.art===4)return t<.05?PC:Math.abs(w-6.2832)<.08||w<.08?PC:t>.7&&t<.73?PB:Math.abs(Math.sin(t*9*Math.PI))<.16&&t<.9?PC:PA;if(k)return t<.05?PC:t>.52&&t<.6?PB:"),
 (":Math.sin(t*34+w*2)>.72?C('#f0a03c'):WS):HA):k?(t>.96?SO",":ANZ.art?NE2:Math.sin(t*34+w*2)>.72?C('#f0a03c'):WS):ANZ.art?(Math.abs(w-1.57)<.2&&t<.93?NE2:NE):HA):k?(t>.96?SO"),
 ("if(k===2){if(t<.13)return WS;","if(k===2){if(t<.13)return ANZ.art?NE:WS;"),
 ("const q=k===2?A2(t):k?A1(t):A0(t),f=k?1:1+.034*","const q=k===2?A2(t):k?(ANZ.art===3&&t>.33?A2(t).map(v=>v*1.04):A1(t)):A0(t),f=k===1&&ANZ.art===4?1.06+.04*(steppe(t,8)-.6)*Math.min(1,Math.min(t,1-t)*7):k?1:1+.034*"),
 ("k===2?(t<.28?(t>.24?WV:NE):HA):k?(t>.86?PC:","k===2?(t<.28?(t>.24?WV:NE):ANZ.art?(t>.9?NE2:NE):HA):k&&ANZ.art===3?(t>.33?HA:t>.29?PB:PA):k&&ANZ.art===4?(t>.86?PC:Math.abs(Math.sin(t*8*Math.PI))<.16?PC:PA):k?(t>.86?PC:"),
 ("(t,k)=>k===2?B2(t):k?B1(t)","(t,k)=>k===2?(ANZ.art&&t<.515?B2(t).map(v=>Math.min(v,.158-.13*t)):B2(t)):k?B1(t)"),
 ("for(const q of fi)q.visible=!!k;a.scale.set(k?.62:1,k?.95:1.25,k?.86:.8)","const o=!!k&&!ANZ.warm();for(const q of fi)q.visible=o;a.scale.set(o?.62:k===2?.8:1,o?.95:1.25,o?.86:.8)"),
 ("for(const o of handM)o.material=k?haut:schwarz;","for(const o of handM)o.material=k&&!ANZ.warm()?haut:schwarz;"),
 ("return{g:g,pose:pose,poseMoto,","const anzug=a=>{if(a===ANZ.art)return;ANZ.art=a;for(const q of stilF)q();const k=an_;an_=-1;kleid(k)};return{anzug,schnitt:()=>ANZ.art,g:g,pose:pose,poseMoto,")])
N('r3.js',[("P.mensch.kleid(OFFEN.an&&OFFEN.W.mx?0:gWA?2:gSK?1:0);","{const k=OFFEN.an&&OFFEN.W.mx?0:gWA?2:gSK?1:0;P.mensch.kleid(k);P.mensch.anzug(KLEID.spiel(k))}"),
 ("if(v!==RIDER.v){v=RIDER.v;riderAn(M_);bretterAn(null,R_)}","if(v!==RIDER.v){v=RIDER.v;riderAn(M_);bretterAn(null,R_)}M_.anzug(KLEID.vor(k,!!api2.surf));"),
 ("RIDER.d=Object.assign({},alt,o.d);try{M_.kleid(o.k);","RIDER.d=Object.assign({},alt,o.d);try{M_.kleid(o.k);M_.anzug(0);")])
N('r3.js',[(" const nach=k=>{if(f){s.muetze.color.set(f.m);s.beckM.color.set(f.h)}"," const nach=k=>{if(f){s.muetze.color.set(f.m);s.beckM.color.set(f.h)}if(k===2&&M_.schnitt())s.beckM.color.set('#191d24');")])
N('menu10.js',[("return[E('h4',{},'Outfit wählen'),g,","return[gr('Kleider passen sich an',[['aus',0],['an',1]],()=>D().an?1:0,q=>{D().an=q}),E('p',{},'Am Wasser Neopren, wenn es kalt ist, im Winter mit Handschuhen und Schuhen. Auf der Strasse im Sommer T-Shirt, im Winter Jacke und Handschuhe. Deine Farben bleiben.'),E('h4',{},'Outfit wählen'),g,")])
# ---- Runde 46: Bahnhof Aarau (perron11.js liegt vor unter11.js, siehe Runde 40)
N('offen.js',[("const haus=(x,d,r)=>{const l=F.get(","const haus=(x,d,r,o)=>{const l=F.get("),("if(l)for(const q of l)if(x>q.b[0]-r&&","if(l)for(const q of l)if(!(o&&q.frei)&&x>q.b[0]-r&&"),("g.fillStyle=h.n===AARI.turm?'#13a698':'rgba(120,84,66,.8)'","g.fillStyle=h.n===AARI.turm?'#13a698':h.frei?'rgba(90,140,180,.45)':'rgba(120,84,66,.8)'")])
N('r3.js',[("const api={jahrT,ok:false,",D('r3perron11.js')+"const api={jahrT,ok:false,"),("AAR.P.filter(h=>h.n!==AARI.turm)","AAR.P.filter(h=>h.n!==AARI.turm&&!h.frei)"),("unterBau(A,Y);","unterBau(A,Y);perronBau(A,Y);"),
 ("{const Z=GL.filter(p=>{let l=0;for(let i=1;i<p.length;i++)l+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);return l>420}).slice(0,2);","{const Z=PER.ZUG;"),
 ("if(Z.length)zuegeBau(A,Z,p=>Y(p[0],p[1])+.12)}","zuegeBau(A,Z,p=>Y(p[0],p[1])+.12);for(const z of ZUR.z){z.ha=PER.halt(z);z.s=z.ha-Math.sign(z.v)*90}PER.z=ZUR.z}"),
 ("z.s+=z.v*dt;if(z.s>E+80","z.s+=z.v*dt*(z.ha===undefined?1:PER.tempo(z));if(z.s>E+80")])
# ---- Runde 47: Neoprenschuhe im Winter (Schnitt 2). Der Sauerländertunnel steckt in unter11.js und r3unter11.js
N('mensch.js',[("t.position.set(.135-.012*i*i*.35,.022,(i-2)*.024*(z<0?1:1));b.add(t)}for(const o of b.children)o.castShadow=true}}","t.position.set(.135-.012*i*i*.35,.022,(i-2)*.024*(z<0?1:1));b.add(t)}for(const o of b.children)o.castShadow=true;const fk=b.children.slice(),so=new T.Mesh(new T.BoxGeometry(.25,.014,.098),schw);so.position.set(.028,.008,0);b.add(so);const ri=new T.Mesh(new T.TorusGeometry(.053,.008,8,20),ANZ.ns);ri.rotation.x=Math.PI/2;ri.position.set(-.05,.225,0);b.add(ri);const ku=new T.Mesh(new T.SphereGeometry(.05,14,10),ANZ.ns);ku.scale.set(.9,.62,1.02);ku.position.set(.105,.034,0);b.add(ku);kleider.push(k=>{const an=k===2&&ANZ.art===2;so.visible=ri.visible=ku.visible=an;fk.forEach((o,i)=>{if(i>1)o.visible=!an;else o.material=an?ANZ.ns:haut});fk[0].scale.set(an?.86:.75,1,an?1.24:1.1);fk[1].scale.set(an?1.16:1,1,an?1.16:1)})}}"),
 ("ANZ={art:0,","ANZ={ns:new T.MeshStandardMaterial({color:'#22272d',roughness:.8}),art:0,")])
N('r3.js',[("const kreis=(p,R,h,f)=>{if(!drin(p))return;","const kreis=(p,R,h,f)=>{if(!drin(p)||UNT.loch(p))return;")])
# ---- Runde 48: Sets je Spot (Tasche auf dem Auto steckt in reise11.js)
open(P+'rueck11.js','a').write(D('set11.js'))
N('spots10.js',[("typeof REISE!=='undefined'?REISE.knopf(o,mal):'',","typeof REISE!=='undefined'?REISE.knopf(o,mal):'',typeof SETS!=='undefined'?SETS.karte(o,()=>{const t=L.scrollTop;liste();L.scrollTop=t}):'',")])
N('menu10.js',[(" S.forEach((s,n)=>re.append(E('button',{role:'tab',onclick:()=>{tab=n;"," S.push(['Sets',()=>SETS.seite(mal)]);S.forEach((s,n)=>re.append(E('button',{role:'tab',onclick:()=>{tab=n;")])
# ---- Runde 49: vom Pont Neuf zuschauen (Fahrten fern/zuschau.json aus zuschau11.py)
open(P+'rueck11.js','a').write(D('zus11.js'))
N('r3.js',[("const api={jahrT,ok:false,",D('r3zus11.js')+"const api={zus:zusLeute,jahrT,ok:false,"),("cam.position.set(a[0],R.y,-a[1]);cam.fov=52;","cam.position.set(a[0],R.y,-a[1]);cam.fov=R.fov||52;")])
# ---- Runde 50: Auto selber fahren in Aarau
open(P+'rueck11.js','a').write(D('auto11.js'))
N('r3.js',[("const api={zus:zusLeute,",D('r3auto11.js')+"const api={zus:zusLeute,"),("stadtLeben();","autoBild();stadtLeben();"),("{const q=typeof UNT!=='undefined'&&UNT.kam(R,w,di,ho,","if(typeof FAHR!=='undefined'&&FAHR.an){di=9.4+Math.min(2.4,FAHR.v*.12);ho=3.5}{const q=typeof UNT!=='undefined'&&UNT.kam(R,w,di,ho,")])
N('offen.js',[("Math.max(0,v-5.4)","Math.max(0,v-(FA?FAHR.vo(c):5.4))"),("Math.max(0,w-5.4)","Math.max(0,w-(FA?FAHR.vo(c):5.4))"),("q<2.3+(v<8?.5:0)","q<(FA?FAHR.qu(c):2.3)+(v<8?.5:0)"),("b[1]-b[2]*sb-fd)<2.3)","b[1]-b[2]*sb-fd)<(FA?FAHR.qu(c):2.3))"),("const fx=O.px,fd=O.pd,fv=s.v2||0;","const fx=O.px,fd=O.pd,fv=s.v2||0,FA=typeof FAHR!=='undefined'&&FAHR.an;")])
# ---- Runde 53: Sommerberg Laax, Never End Trail mit dem Mountainbike (Daten neverenddaten11.js, Welt in mtb11.js)
N('parks.js',[("Mountainbike:['orunca']","Mountainbike:['onever','orunca']")])
N('spots10.js',[("'olaaxf','orunca'],t:'Der Berg, die Freestyle Academy, Gleitschirm und der Runca-Trail in Flims'","'olaaxf','onever','orunca'],t:'Der Berg, die Freestyle Academy und Gleitschirm. Im Sommer mit dem Bike: Never End Trail und Runca-Trail in Flims'")])
N('index.html',[("Der Runca-Trail ist schmal.","Die Trails in Laax und Flims sind schmal."),("Laax bleibt im Winter, der Runca-Trail im Sommer.","Laax bleibt im Winter, die Bike-Trails in Laax und Flims im Sommer.")])
N('r3.js',[("oerli|orunca|oaarau)$/","oerli|orunca|onever|oaarau)$/")])
# ---- Runde 54: Bahnen im Sommerberg Laax
open(P+'rueck11.js','a').write(D('sbahn11.js'))
N('r3.js',[("LI=W&&W.lifte&&W.lifte[0]&&W.lifte[0].seil?W.lifte:null","LI=W&&W.lifte&&W.lifte[0]&&W.lifte[0].seil?W.lifte:W&&W.bahnen||null"),("BP.t=t;for(const [L,u0] of nahL){","BP.t=t;for(const [L,u0] of nahL){if(L.still)continue;"),
 ("function toeffBild(){if(OFFEN.an&&OFFEN.W.mtb){","function toeffBild(){if(OFFEN.an&&OFFEN.W.mtb&&S&&S.lift){if(P.moto)P.moto.visible=false;if(MTR.g)MTR.g.G.visible=false;return}if(OFFEN.an&&OFFEN.W.mtb){")])
# ---- Runde 55: Nagens Trail (Daten nagensdaten11.js, Welt in mtb11.js, Gondel und Übergang in sbahn11.js)
N('parks.js',[("Mountainbike:['onever','orunca']","Mountainbike:['onever','onagens','orunca']")])
N('spots10.js',[("'onever','orunca'],t:","'onever','onagens','orunca'],t:"),("Never End Trail und Runca-Trail in Flims","Never End Trail, Nagens Trail und Runca-Trail bis Flims")])
N('r3.js',[("oerli|orunca|onever|oaarau)$/","oerli|orunca|onever|onagens|oaarau)$/")])
# ---- Runde 56: Oberteil mit Motiv (ober11.js), keine Ski an den Sommergondeln
open(P+'rueck11.js','a').write(D('ober11.js'))
N('rueck11.js',[("this.st[e.id]=k==='bx'?this.neuRad():this.neu()","this.st[e.id]=k==='bx'?this.neuRad():k==='sh'?this.neuShirt():this.neu()"),
 ("let i=k==='bs'?1:0,teil=0","let i=k==='bs'||k==='sh'?1:0,teil=0"),
 ("(k==='bx'?'Dein BMX':'Dein '+A[1]+' von '+(i?'unten':'oben'))","(k==='bx'?'Dein BMX':k==='sh'?'Dein Oberteil':'Dein '+A[1]+' von '+(i?'unten':'oben'))"),
 ("seite=()=>{if(VS){","seite=()=>{if(k==='sh'){if(VS){VS.oben=0;VS.zeig=0;VS.dreh=i?Math.PI-.35:-.35}return}if(VS){"),
 ("rei(fa('a','Grund'),","rei(!(k==='sh'&&P().m==='uni')&&fa('a','Grund'),"),
 ("s.foto[i]=c;Object.assign(P(),{bg:1,","s.foto[i]=c;Object.assign(P(),{bg:k==='sh'?.45:1,"),
 ("let g=H*(.25+.75*p.tg)","let g=H*(k==='sh'?.07+.42*p.tg:.25+.75*p.tg)"),("W*p.tx)),H*.53)","W*p.tx)),H*(k==='sh'?i?.46:.34:.53))"),("cursor:crosshair;height:'+(k==='bk'?'58px':'auto')","cursor:crosshair;'+(k==='sh'?'width:min(100%,270px);margin:0 auto;':'')+'height:'+(k==='bk'?'58px':'auto')"),
 ("kn(k==='bx'?'Rahmen':'Oben'","kn(k==='bx'?'Rahmen':k==='sh'?'Vorne':'Oben'"),("kn(k==='bx'?'Tafel am Lenker':'Unten'","kn(k==='bx'?'Tafel am Lenker':k==='sh'?'Hinten':'Unten'"),
 ("Am Rahmen liegt sie um das Ober- und das Unterrohr.':'Mal direkt auf das Brett.'","Am Rahmen liegt sie um das Ober- und das Unterrohr.':k==='sh'?'Mal direkt auf das Oberteil. Bei «Einfarbig» bleibt die Farbe deines Outfits.':'Mal direkt auf das Brett.'")])
N('menu10.js',[("return[gr('Kleider passen sich an',[['aus',0],['an',1]]","return[...OBER.seite(E,gr,VS,B,mal),gr('Kleider passen sich an',[['aus',0],['an',1]]")])
N('mensch.js',[("const m=new T.Mesh(geo,stoff);m.castShadow=m.receiveShadow=true;m.frustumCulled=false;g.add(m);const p=V(),p2=V()","const m=new T.Mesh(geo,stoff);SCHL.push(m);m.castShadow=m.receiveShadow=true;m.frustumCulled=false;g.add(m);const p=V(),p2=V()"),
 (" const kleider=[],stilF=[],"," const SCHL=[],kleider=[],stilF=[],"),
 ("if(k)return t<.05?PC:t>.52&&t<.6?PB:","if(k&&ANZ.mo)return t<.05?PC:PA;if(k)return t<.05?PC:t>.52&&t<.6?PB:"),
 ("kleider.push(k=>{a.visible=b.visible=!!k;c.visible=d.visible=!k;","kleider.push(k=>{a.visible=b.visible=!!k;c.visible=d.visible=!k;ANZ.k=k;ANZ.zeig=()=>{const an=!!ANZ.mo&&ANZ.k===1&&(!ANZ.art||ANZ.art===3);SCHL[0].material=an?motivStoff():stoff;a.visible=b.visible=!!ANZ.k&&!an};ANZ.zeig();"),
 (" const rumpf=schlauch("," // Runde 56: Rumpf mit Motiv. Eigener Stoff, nur solange eines getragen wird. Winkel und Höhe am Rumpf kommen aus den UV, vorne ist w = π\n let MST=null;const MU={uMV:{value:null},uMR:{value:null}},motivStoff=()=>{if(MST)return MST;MST=oberfl(new T.MeshPhysicalMaterial({color:'#ffffff',vertexColors:true,side:T.DoubleSide,roughness:.86,sheen:.5,sheenRoughness:.55,sheenColor:new T.Color('#cfd6e2')}),'',true);fill(MST);const v=MST.onBeforeCompile,ck=MST.customProgramCacheKey();MST.onBeforeCompile=(q,r)=>{v.call(MST,q,r);q.uniforms.uMV=MU.uMV;q.uniforms.uMR=MU.uMR;q.vertexShader=q.vertexShader.replace('#include <common>','#include <common>\\nvarying vec2 vMot;').replace('#include <begin_vertex>','#include <begin_vertex>\\nvMot=uv;');q.fragmentShader=q.fragmentShader.replace('#include <common>','#include <common>\\nvarying vec2 vMot;uniform sampler2D uMV,uMR;').replace('#include <color_fragment>','#include <color_fragment>\\n{float w=vMot.x/.9*6.283185,y=(vMot.y-.05)/.85;if(y>0.&&y<1.){bool h=w>1.570796&&w<4.712389;float u=h?(w-1.570796)/3.141593:mod(w+1.570796,6.283185)/3.141593;vec4 m=h?texture2D(uMV,vec2(u,y)):texture2D(uMR,vec2(u,y));diffuseColor.rgb=mix(diffuseColor.rgb,m.rgb,m.a);}}')};MST.customProgramCacheKey=()=>'motiv'+ck;return MST};\n const rumpf=schlauch("),
 ("return{anzug,schnitt:()=>ANZ.art,","return{motiv:(k,f)=>{if(ANZ.mk!==k){ANZ.mk=k;for(const n of ['uMV','uMR'])if(MU[n].value){MU[n].value.dispose();MU[n].value=null}if(k)f().forEach((c,i)=>{const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;MU[i?'uMR':'uMV'].value=t})}ANZ.mo=!!k},anzug,schnitt:()=>ANZ.art,"),
 ("const anzug=a=>{if(a===ANZ.art)return;ANZ.art=a;","stilF.push(()=>ANZ.zeig());const anzug=a=>{if(a===ANZ.art)return;ANZ.art=a;")])
N('r3.js',[("art==='gondel'||art==='bahn'","/^gondel|^bahn$/.test(art)",2),("if(art==='gondel'){ // Zehner","if(art==='gondel'||art==='gondels'){ // Zehner"),("t.add(new T.BoxGeometry(.13,.5,.62),SDK,1.15,-3.55,s*.78);for(let i=0;i<3;i++)","if(art==='gondel')t.add(new T.BoxGeometry(.13,.5,.62),SDK,1.15,-3.55,s*.78);for(let i=0;i<(art==='gondel'?3:0);i++)")])
N('r3.js',[("function riderAn(M_){kopfNeu(M_);","function riderAn(M_){if(M_.motiv){const q=OBER.an();M_.motiv(q&&q.join('|'),()=>[0,1].map(i=>EIG.flaeche('sh',q[0],i)))}kopfNeu(M_);")])
# ---- Runde 57: Was ist neu, Hinweis auf eine neuere Fassung
open(P+'rueck11.js','a').write(D('neu11.js'))
# ---- Runde 58: Segnes Trail (Daten segnesdaten11.js, Welt in mtb11.js, Gondel und Übergang in sbahn11.js)
N('parks.js',[("Mountainbike:['onever','onagens','orunca']","Mountainbike:['onever','onagens','osegnes','orunca']")])
N('spots10.js',[("'onagens','orunca'],t:","'onagens','osegnes','orunca'],t:"),("Never End Trail, Nagens Trail und Runca-Trail bis Flims","Never End, Nagens, Segnes und Runca-Trail bis Flims")])
N('r3.js',[("orunca|onever|onagens|oaarau)$/","orunca|onever|onagens|osegnes|oaarau)$/")])
# ---- Runde 59: Auto selber beladen (braucht REISE, SETS und FAHR)
open(P+'rueck11.js','a').write(D('laden11.js'))
# ---- Runde 60: Menü mit der Hand vor der Kamera (braucht STIM.sicht und kamT)
open(P+'rueck11.js','a').write(D('geste11.js'))
N('index.html',[(" stim:{l:'Menü per Stimme'"," gest:{l:'Menü per Hand',v:[['aus',0],['an',1]]},\n stim:{l:'Menü per Stimme'"),("stim:'Im Menü und in der Pause","gest:'Im Menü und in der Pause zeigst du der Frontkamera die offene Hand: Sie führt den Zeiger, eine Faust drückt. Am oberen und unteren Rand rollt die Liste. Das Bild bleibt auf deinem Gerät. Beim Fahren ist diese Erkennung aus.',stim:'Im Menü und in der Pause")])
N('menu10.js',[("'ruf','stim'","'ruf','stim','gest'")])
# ---- Runde 61: Auto steht am Spot, Ladung am Auto (braucht FAHR, REISE, PACK)
open(P+'rueck11.js','a').write(D('parkt11.js'))
# ---- Runde 63: Rangliste auf dem Gerät, Hinweis vor dem Brett (lädt zuletzt, umschliesst start)
open(P+'rueck11.js','a').write(D('rang11.js'))
# ---- Runde 64: Flüssigkeit messen, Bildqualität je Welt
open(P+'rueck11.js','a').write(D('fluss11.js'))
N('r3.js',[("if(a<20.5||QL.lv>3)return;QL.lv++;\n if(QL.lv===3){sun.shadow.mapSize.set(1024,1024);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}P.fall.visible=false}else if(QL.lv===4)sun.castShadow=false;schaerfe()}","if(a<20.5||QL.lv>3||typeof FLU!=='undefined'&&!FLU.darf())return;stufe(QL.lv+1);if(typeof FLU!=='undefined')FLU.runter(QL.lv)}\n// Stufe in beide Richtungen setzen\nfunction stufe(lv){const v=QL.lv;QL.lv=Math.max(0,Math.min(4,lv));QL.n=QL.sum=0;if(!sun)return;const mp=QL.lv>2||api.graf===2?1024:2048;if(sun.shadow.mapSize.x!==mp){sun.shadow.mapSize.set(mp,mp);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}}sun.castShadow=QL.lv<4;if(v!==QL.lv)schaerfe()}"),("info:()=>api.zahl||rn.info.render,schaerfe,","info:()=>api.zahl||rn.info.render,schaerfe,stufe,")])
# ---- Runde 65: Lenkgefühl (LENK steht in spiel.js, weil der Motor es braucht), Einstellung lenkg
open(P+'spiel.js','a').write(D('lenk11.js'))
N('spiel.js',[("if(Math.abs(raw)<.04)raw=0;tiltSm+=(raw-tiltSm)*Math.min(1,dt*CFG.lag*(CFG.gef||.7));\n const tilt","if(Math.abs(raw)<.04)raw=0;if(LENK.an()&&CFG.hand!==2)tiltSm=LENK.lies(dt);else tiltSm+=(raw-tiltSm)*Math.min(1,dt*CFG.lag*(CFG.gef||.7));\n const tilt"),
 ("(auf?FR().auf:FR().ab)","(auf?FR().auf*LENK.auf():FR().ab)")])
N('offen.js',[("if(Math.abs(raw)<.04)raw=0;tiltSm+=(raw-tiltSm)*Math.min(1,dt*CFG.lag*(CFG.gef||.7))}","if(Math.abs(raw)<.04)raw=0;if(LENK.an()&&CFG.hand!==2)tiltSm=LENK.lies(dt);else tiltSm+=(raw-tiltSm)*Math.min(1,dt*CFG.lag*(CFG.gef||.7))}"),
 ("const q=(SK?11:3.8+2.6*pr)*dt,","const q=(SK?11:3.8+2.6*pr)*LENK.wechsel()*dt,"),
 ("m(){return CFG.ausg===2?1:.7}","m(){return CFG.ausg===2?1:LENK.an()?.4:.7}"),
 ("if(Math.abs(q)<3.2)this.c+=(q-this.c)*Math.min(1,dt*.35);","if(LENK.an()){if(Math.abs(q)<2.4)this.c+=(q-this.c)*Math.min(1,dt*.05)}else if(Math.abs(q)<3.2)this.c+=(q-this.c)*Math.min(1,dt*.35);")])
N('index.html',[(" lag:{l:'Reaktion'"," lenkg:{l:'Lenkgefühl',v:[['neu: fein und direkt',1],['wie bisher',0]]},\n lag:{l:'Reaktion'"),("const DESC={","const DESC={lenkg:'Neu: kleines Kippen wirkt sofort und gleichmässig, ohne dass er danach zu stark einlenkt. Gilt auf dem Brett und beim Kippen in der Hand.',"),("['Steuerung',['tv',","['Steuerung',['lenkg','tv',")])
N('menu10.js',[("['Lenken',['fine',","['Lenken',['lenkg','fine',")])
# Mitteldamm begehbar, Weg frei, Gang zum Ausprobieren (WST.p 'lauf' mit frei:1)
N('aare.js',[("O({t:'baum',x:xe,d:e,s:s||.85+r()*.9,k:Math.floor(r()*3)})}","{const m=e<1660&&xe>0&&typeof KAN!=='undefined'?KAN.mitte(e):0;O({t:'baum',x:m&&xe<m+3?m+2.1:xe,d:e,s:s||.85+r()*.9,k:Math.floor(r()*3)})}}"),
 ("O({t:'plakat',x:s*(uferE(e,s)+5),d:e,w:s,k:i})","O({t:'plakat',x:s>0&&e<1660&&KAN.mitte(e)?KAN.mitte(e)+2:s*(uferE(e,s)+5),d:e,w:s,k:i})")])
N('r3.js',[("const x=homUfer(d,sd,3.4);homMann(","const x=homUfer(d,sd,sd<0?1.9:3.4);homMann("),
 ("for(const q of [-1,1]){B.add(box(L,.08,.08),m,c,y+H+1.1,-e+q*1.24);B.add(box(L,.05,.05),m,c,y+H+.55,-e+q*1.24);for(let x=x0;x<=x1;x+=2)B.add(box(.06,1.1,.06),m,x,y+H+.55,-e+q*1.24)}",
  "const D0=KAN.mitte(e)-1.5,D1=D0+3;for(const q of [-1,1]){for(const [a,b] of [[x0,D0],[D1,x1]]){B.add(box(b-a,.08,.08),m,(a+b)/2,y+H+1.1,-e+q*1.24);B.add(box(b-a,.05,.05),m,(a+b)/2,y+H+.55,-e+q*1.24)}for(let x=x0;x<=x1;x+=2)if(x<D0||x>D1)B.add(box(.06,1.1,.06),m,x,y+H+.55,-e+q*1.24);for(const x of [D0,D1])B.add(box(.08,1.14,.08),m,x,y+H+.57,-e+q*1.24)}")])
N('offen.js',[(" // Mitteldamm: links im Bild,"," damm(d,sd){const e=AL-d,m=sd<0&&e<1660&&typeof KAN!=='undefined'?KAN.mitte(e):0;return m?-m:this.ufer(d,sd)},\n // Frei auf dem Damm gehen: kippen dreht, nach vorn lehnen rennt, zurücklehnen bleibt stehen. Links und rechts ist beim Wasser Schluss\n geh(s,q,dt,lenk,vor){q.v+=((vor>.3?5.2:vor<-.3?0:1.7)-q.v)*Math.min(1,dt*3);q.w=(q.w||0)+(lenk*1.9-(q.w||0))*Math.min(1,dt*7);q.th+=q.w*dt;q.cam=q.th;s.v=q.v;s.gehPh=(s.gehPh||0)+q.v*1.55*dt;s.x+=Math.sin(q.th)*q.v*dt;s.d+=Math.cos(q.th)*q.v*dt;s.d=s.d>1290?klem(s.d,1300,AL-5):klem(s.d,30,1240);const e=AL-s.d,g=q.sd,m=g<0&&e<1660?KAN.mitte(e):0,a=aareUfer(s.d,g)+1.1,b=m?2*m-a:a+16;s.x=g*klem(g*s.x,a,b)},\n // Mitteldamm: links im Bild,"),
 ("s.d=w[1]-16;s.x=this.ufer(s.d,this.sd(s.d));","s.d=w[1]-(w[0]===0?1:16);s.x=this.damm(s.d,this.sd(s.d));"),
 ("['Ins Wasser',()=>this.wasser()],['Überspringen',()=>this.weiter()]],anlauf:[],","['Ins Wasser',()=>this.wasser()],['Überspringen',()=>this.weiter()],['Zu Fuss',()=>{q.p='lauf';q.t=0;q.frei=1;q.th=q.cam=Math.PI*.999}]],anlauf:[],"),
 ("return{lauf:[hier,['Ganz ausziehen'","return{lauf:q.frei?[hier,['Überspringen',()=>this.weiter()]]:[hier,['Ganz ausziehen'"),
 ("if(q.p==='lauf'){ //","if(q.p==='lauf'&&q.frei)this.geh(s,q,dt,lenk,vor);\n  else if(q.p==='lauf'){ //"),
 ("const x=this.ufer(s.d,q.sd);s.x+=(x-s.x)*Math.min(1,dt*3);if(s.d<=q.ziel)","const x=this.damm(s.d,q.sd);s.x+=(x-s.x)*Math.min(1,dt*3);if(s.d<=q.ziel)")])
# Bewegung des Körpers im Bild: schneller sichtbar, sonst wirkt auch eine rasche Lenkung träge
N('spiel.js',[("s.lean+=(tilt-s.lean)*Math.min(1,dt*8*(CFG.gef||.7));","s.lean+=(tilt-s.lean)*Math.min(1,dt*(LENK.an()?13:8)*(CFG.gef||.7));")])
# Shop-Link (Nero 31.12.: «LABOR9.ch»)
N('rueck11.js',[("Die Motive sind Entwürfe fürs Spiel, bestellen kannst du sie noch nicht.","Die Motive sind Entwürfe fürs Spiel. Was es wirklich gibt, steht im Shop."),
 ("bei Pulli und T-Shirt.')]","bei Pulli und T-Shirt.'),E('p',{},E('a',{href:'https://www.labor9.ch',target:'_blank',rel:'noopener',style:'display:inline-flex;align-items:center;min-height:44px;color:inherit;font-weight:700'},'Zum LABOR9-Shop ↗'))]"),
 ("aarau:[['Webcams","aarau:[['LABOR9-Shop','https://www.labor9.ch'],['Webcams"),
 ("const NEU={L:[","const NEU={L:[[66,'Snowboards mit echter Form','Fünf Shapes mit Masse, Taillierung, Vorspannung und Stahlkante. In «Mein Rider» unter Brett.','rider','Brett'],\n [65,'Lenken fühlt sich neu an','Kleines Kippen wirkt sofort, starkes nicht mehr zu heftig. In den Einstellungen unter «Lenkgefühl» gibt es auch «wie bisher».'],\n [65,'Mitteldamm am Homespot','Der Damm ist frei und geht eben über den Steg. Am Ufer auf «Zu Fuss» tippen.','aare','bhome'],\n ")])
# Drohne (Nero 31.12.: «vorerst nimmst du DJI Neo oder DJI Mavic»): klein und gross nach den Datenblättern, im Spiel ohne Markennamen
N('offen.js',[("NAME:['Mitfliegen','Frei','Von selbst'],","NAME:['Mitfliegen','Frei','Von selbst'],\n // Tempo, Steigen, Sinken, Zug, Trägheit: klein nach Neo (Sport 8, 3, 2 m/s), gross nach Mavic 3 (Sport 21, 8, 6 m/s)\n TYP:[['Klein',8,3,2,6.5,4.2],['Gross',21,8,6,10,3]],ty:0,"),
 ("const f=kurv(I[3])*(m?14:9),e=kurv(I[2])*(m?14:9);","const Y=this.TYP[this.ty],vt=m?Y[1]:Math.min(9,Y[1]),f=kurv(I[3])*vt,e=kurv(I[2])*vt;"),
 ("zy=kurv(I[1])*(I[1]<0?4.5:6)}","zy=kurv(I[1])*(I[1]<0?Y[3]:Y[2])}"),
 ("vm=m===1?16:24;","vm=m===1?this.TYP[this.ty][1]:24;"),("am=(m===1?9:16)*dt,","am=(m===1?this.TYP[this.ty][4]:16)*dt,"),
 ("kn('wdrm','',()=>{this.m=(this.m+1)%3;this.text()});","kn('wdrm','',()=>{this.m=(this.m+1)%3;this.text()});kn('wdrt','',()=>{this.ty=1-this.ty;try{localStorage.setItem('kf11_dro',this.ty)}catch(e){}this.text()});try{this.ty=+localStorage.getItem('kf11_dro')?1:0}catch(e){}"),
 ("if(b)b.textContent=this.film?'Neu fliegen':'Flug ansehen';","if(b)b.textContent=this.film?'Neu fliegen':'Flug ansehen';{const t=document.getElementById('wdrt');if(t){t.textContent='Drohne: '+this.TYP[this.ty][0]+' · '+Math.round(this.TYP[this.ty][1]*3.6)+' km/h';t.style.display=this.film||this.m===2?'none':''}}")])
# ---- Runde 66: Snowboards nach echten Massen, Form und Grafik getrennt (form11.js steht in rider10.js)
open(P+'rider10.js','a').write(D('form11.js'))
_t=open(P+'r3.js').read();_a=_t.index("function brettNeu(M_,q){");_b=_t.index("const OVAL=[",_a);_t=_t[:_a]+D('r3form11.js')+_t[_b:];open(P+'r3.js','w').write(_t)
N('r3.js',[("cx=260,cy=74,sp=art==='snow'&&q.x[0]||0,P=[];","cx=260,cy=74,sp=0,P=[];if(art==='snow')return snowKachel(q,c,x);")])
N('menu10.js',[("q.t&&typeof q.t==='string'?q.t:q.l+' cm, Taille '+q.w+' mm'","q.t&&typeof q.t==='string'?q.t:SHAPE.zeile(q)")])
N('rueck11.js',[(" umriss(x,W,H,k,i){if(k==='bx')"," umriss(x,W,H,k,i){if(k==='b'){const f=SHAPE.f(RIDER.BRETTER[RIDER.d&&RIDER.d.b||0]),m=SHAPE.max(f)*2;x.beginPath();SHAPE.rand(f,60).forEach((p,j)=>{const a=p[0]/f.l*W,b=H*(.5+p[1]/m*(i?-1:1));j?x.lineTo(a,b):x.moveTo(a,b)});x.closePath();return}if(k==='bx')")])
# Deck des Skateboards: Nose länger und eckiger als das Tail, wie bei einem üblichen Deck (8,25 × 32 Zoll)
N('mensch.js',[("const LZ=.64,hw=z=>{const a=Math.abs(z);return a<.44?.158:.158*Math.sqrt(Math.max(0,1-((a-.44)/(LZ-.44))**2.3))}","const LZ=.64,hw=z=>{const a=Math.abs(z),e=z<0?.4:.43,n=z<0?2.75:2.35;return a<e?.158-(z>0?.003*(a/e)**2:0):(z<0?.158:.155)*Math.pow(Math.max(0,1-((a-e)/(LZ-e))**n),1/2.05)}")])
# ---- Runde 67: Handy beim Fernseher je Brett und ohne Brett, Arme mit Stil, eigenes Bild in Wiederholung und Clip, «Womit spielst du?»
open(P+'offen.js','a').write(D('fern_tv11.js'));open(P+'rueck11.js','a').write(D('modus11.js'))
N('offen.js',[("Math.min(dv,dh)<.2||tu<.17","Math.min(dv,dh)<(S&&S.air?.27:.2)||tu<(S&&S.air?.24:.17)"),
 ("else if(n==='grab'){if(s.air||s.sf||s.fl){kamGrab(e[1]);","else if(n==='grab'){if(!s.zuFuss&&!s.grind){kamGrab(e[1]);"),
 ("if(L){for(const [a,b] of [[11,12],[11,13]","if(L&&CFG.skel!==0){for(const [a,b] of [[11,12],[11,13]"),
 (":CFG.hand?112:150,W=",":CFG.hand?112:TVK.an()?Math.min(230,innerHeight*.5):150,W="),
 ("function kamKlapp(){KAM.zu=KAM.zu?0:1;","function kamKlapp(){if(TVK.an()&&!KAM.zu&&CFG.skel!==0){MODUS.stell('skel',0);if(KAM.v)kamFenster(KAM.L||null);return}KAM.zu=KAM.zu?0:1;if(TVK.an())MODUS.stell('skel',1);"),
 ("if(this.da){this.figur(t);this.tu(ev,t)}kamFenster(l)}","if(this.da){this.figur(t);this.tu(ev,t)}kamFenster(l);BIB.nimm(V,l)}"),
 ("ms=Math.max(W/vw,H/vh),bw=vw*ms,bh=vh*ms,ox=(W-bw)/2,oy=(H-bh)/2;","HF=TVK.an()?H-F:H,ms=Math.max(W/vw,HF/vh),bw=vw*ms,bh=vh*ms,ox=(W-bw)/2,oy=(HF-bh)/2;"),
 ("async function kamStart(){if(KAM.an||","async function kamStart(){if(typeof MODUS!=='undefined'&&MODUS.still())return;if(KAM.an||")])
N('spiel.js',[("if(!fl&&!dn&&s.auto&&s.spinMax>24&&off<30)","if(!fl&&!dn&&(s.auto||!CFG.hand&&!KB.an)&&s.spinMax>24&&off<30)")])
N('mensch.js',[("  const KA=(z,b)=>{const K=typeof KAM","  if(!f&&!gk&&!o.seil&&!S.grind&&!S.sf&&!S.fl&&!S.zuFuss&&!S.sw&&!S.lift&&window.ARMST)ARMST.mix(zF,zB,an,S,1-ka*1.5-qs-wo*3-(o.jubel?1:0)-(st.sq>.25?.6:0));\n  const KA=(z,b)=>{const K=typeof KAM")])
N('index.html',[("$('menu').addEventListener('click',()=>perms());","$('menu').addEventListener('click',e=>{if(!(e.target.closest&&e.target.closest('#modb')))perms()});"),
 ("async function perms(){\n if(ready)return;ready=true;koAn();\n try{AC=new","async function perms(){\n if(ready)return;ready=true;koAn();\n if(window.MODUS&&MODUS.still()){try{if(!AC){AC=new (window.AudioContext||window.webkitAudioContext)();AC.resume();window.SNDDA=1;sndInit()}}catch(e){}return}\n try{if(!AC)AC=new"),
 ("AC.resume();sndInit()}catch(e){}\n try{if(window.DeviceOrientationEvent&&","AC.resume();if(!window.SNDDA){window.SNDDA=1;sndInit()}}catch(e){}\n try{if(window.DeviceOrientationEvent&&"),
 (" tv:{l:'Handy steht'"," brt:{l:'Dein Brett',v:[['Vew-Do mit Rolle',0],['Vew-Do ohne Rolle',1],['Skateboard',2],['ohne Brett',3]]},skel:{l:'Skelett im Kamerabild',v:[['an',1],['aus',0]]},bib:{l:'Mein Bild in der Wiederholung',v:[['an',1],['aus',0]]},\n tv:{l:'Handy steht'"),
 ("const DESC={","const DESC={skel:'Das erkannte Skelett über deinem Bild. Antippen des Kamerafensters schaltet auch um.',bib:'Steht das Handy beim Fernseher, läuft dein Bild in der Wiederholung und im Clip mit. Es bleibt im Arbeitsspeicher und ist weg, sobald du das Spiel schliesst.',")])
N('menu10.js',[("rest=Object.keys(OPT).filter(k=>!drin.has(k))","rest=Object.keys(OPT).filter(k=>!drin.has(k)&&!['hand','tv','brt'].includes(k))"),("['Lenken',['lenkg','tv',","['Lenken',['lenkg',",0),("['In der Hand',['hand','wisch',","['In der Hand',['wisch',"),("['Kamera',['kam','kamb',","['Kamera',['skel','bib','kam','kamb',")])
N('rueck11.js',[("const NEU={L:[[66,","const NEU={L:[[67,'Womit spielst du?','Vew-Do mit oder ohne Rolle, Skateboard, ganz ohne Brett, Handy in der Hand oder Computer. Eine Wahl stellt alles ein.','modus'],\n [67,'Handy beim Fernseher','Liest das Kippen an deinen Füssen, dazu Gehen, Grabs und Arme. In der Wiederholung läuft dein eigenes Bild mit.','modus'],\n [66,")])
# ---- Runde 68: Karten zoomen und hinbeamen, Startmenü in Gruppen, Greifen mit der Faust, Handzeichen beim Fahren
open(P+'rueck11.js','a').write(D('kart11.js'))
N('karte.js',[("const q=Math.min(2,window.devicePixelRatio||1,2600/Math.max(br,ho));","const q=Math.min(window.KARTQ||2,window.KARTQ||window.devicePixelRatio||1,2600/Math.max(br,ho));")])
N('index.html',[("const L=o.querySelectorAll('button');","const L=o.querySelectorAll('button:not(.kz)');",open(P+'index.html').read().count("const L=o.querySelectorAll('button');")),("const b=o.querySelectorAll('button')[wahlI]","const b=o.querySelectorAll('button:not(.kz)')[wahlI]")])
N('spots10.js',[(" for(const p of ps)p.onkeydown=","if(window.KART)KART.ch(sv);\n for(const p of ps)p.onkeydown=")])
N('index.html',[('<h2>Anleitung</h2>\n','<h2>Anleitung</h2>\n<div class="grp"><h3>Gesten mit der Hand</h3><p><b>Im Menü und in der Pause:</b> Zeig der Kamera die offene Hand, sie führt den Zeiger. Faust drückt den Knopf darunter.</p><p><b>Ziehen:</b> Faust auf einer Karte oder einer Liste hält fest. Hand bewegen schiebt, Hand öffnen lässt los. Faust ohne Bewegen heisst antippen.</p><p><b>Zoomen:</b> Zwei Fäuste über der Karte. Auseinander wird grösser, zusammen kleiner.</p><p><b>Malen:</b> Beim Sprayen und beim eigenen Brett malt die Faust, offene Hand malt nicht.</p><p><b>Beim Fahren, Handy beim Fernseher:</b> Fährst du langsam, erscheint oben ein Knopf. Eine Hand über den Kopf halten, bis der Ring voll ist: absteigen oder aufsteigen. Beide Hände hoch: Pause.</p></div>\n<div class="grp"><h3>Karten</h3><p><b>Schieben und zoomen:</b> Ein Finger schiebt, zwei Finger oder das Mausrad zoomen. Die Knöpfe plus und minus gehen auch.</p><p><b>Hinbeamen:</b> Tippe auf eine Stelle, dann fragt das Spiel nach. Doppelt antippen geht direkt.</p></div>\n')])
N('rueck11.js',[("const NEU={L:[[67,","const NEU={L:[[68,'Karten zoomen und hinbeamen','Zwei Finger zoomen, antippen, «Hinbeamen». Mit der Hand: Faust zieht, zwei Fäuste zoomen.','karte'],\n [68,'Hand hoch heisst zu Fuss','Handy beim Fernseher: Fährst du langsam, erscheint ein Knopf. Hand über den Kopf, und du steigst ab oder auf.','modus'],\n [68,'Malen mit der Faust','Beim Sprayen und beim eigenen Brett: Faust malt, offene Hand nicht. Alle Gesten stehen in der Anleitung.'],\n [67,")])
# ---- Runde 69: Fahrwerk (Lenken über die Achsen), Neigung und Drift kommen im Bild an, Auto lenkt direkter, Velo und Töff halten an
open(P+'offen.js','a').write(D('physik11.js'))
N('offen.js',[("else{dth=Math.atan2(s.vx,Math.max(s.v2,3))*(W.dreh||1.5)*dt;","else{const fwL=FW.sk()&&!s.ra&&!s.bt;if(!fwL)s.fwK=0;dth=fwL?FW.lenk(s,dt):Math.atan2(s.vx,Math.max(s.v2,3))*(W.dreh||1.5)*dt;"),
 ("O.rot(dth,s);if(frei)s.vx-=s.v2*Math.sin(dth)*.85}","O.rot(dth,s);if(frei&&!(FW.sk()&&!s.ra))s.vx-=s.v2*Math.sin(dth)*.85}"),
 ("if(b&&!s.zuFuss)dth+=klem(b.rel,-3.2*dt,3.2*dt)*","if(b&&!s.zuFuss)dth+=(fwL?klem(b.rel*4*dt,-1.5*dt,1.5*dt)*Math.max(0,1-1.7*Math.abs(FW.kipp())):klem(b.rel,-3.2*dt,3.2*dt))*"),
 ("if(W.schub&&FUSS.roll()&&s.v<W.schub&&","if(W.schub&&!s.mxH&&FUSS.roll()&&s.v<W.schub&&"),
 ("if(!gas)s.v=Math.max(3,s.v-2.2*dt)","if(!gas&&!s.mxH)s.v=Math.max(3,s.v-2.2*dt)"),
 ("if(S&&BRETT()&&dt>0){const w=S._th","if(S&&(BRETT()||FW.an()&&OFFEN.W.mx)&&dt>0){const w=S._th")])
N('berg.js',[("if(s&&(s.halt||s.zuFuss||s.be))return 0;","if(s&&(s.halt||s.zuFuss||s.be||s.mxH))return 0;")])
N('spiel.js',[("const lat=FR().lat*Math.min(","const lat=(FW.sk()&&!s.ra?.12:1)*FR().lat*Math.min(")])
N('index.html',[(" lenkg:{l:'Lenkgefühl'"," fahrw:{l:'Fahrphysik',v:[['neu',1],['wie bisher',0]]},\n lenkg:{l:'Lenkgefühl'"),("['Steuerung',['lenkg',","['Steuerung',['fahrw','lenkg',"),("lenkg:'Neu: kleines","fahrw:'Neu: Skateboard und BMX lenken über die Achsen, Vorder- und Hinterrad folgen dem Boden einzeln, und der Fahrer liegt so weit in der Kurve, wie es Tempo und Bogen brauchen.',lenkg:'Neu: kleines")])
N('menu10.js',[("['Lenken',['lenkg',","['Lenken',['fahrw','lenkg',")])
N('r3.js',[("imPipe:R.pipe?R.pipe.s:0,L:R.L};st.KD=KICK;","imPipe:R.pipe?R.pipe.s:0,L:R.L};if(CFG.fahrw!==0)for(const k of ['gq','dw','df','kl','ra','halt','v2','wob','sf','fl','zuFuss','sw','lift'])S[k]=R[k];st.KD=KICK;"),
 ("(S.gq!==undefined&&BRETT()&&!S.ramp&&!S.ra?Math.atan(S.gq*1.02)*(SK?.8:1)","(S.gq!==undefined&&(BRETT()||OFFEN.an&&OFFEN.W.mx)&&!S.ramp&&!S.ra?Math.atan(klem(S.gq,-1.15,1.15)*1.02)*(SK&&!BMX.an()?.8:1)"),
 ("last.gr+hv+(SK?.05:","last.gr+hv+(SK?CFG.fahrw!==0&&!R.hover?.016:.05:"),("last.sk*(SK?.05:","last.sk*(SK?CFG.fahrw!==0&&!R.hover?0:.05:"),
 ("const gp=f?0:spr('gp',S.imPipe?.12:gy,130,16);","let gp=f?0:spr('gp',S.imPipe?.12:gy,130,16);if(!f&&R.fwP!==undefined&&CFG.fahrw!==0){gp=R.fwP;const o=last.sp.gp;o.x=gp;o.v=0}"),
 ("f||R.sw?0:spr('gq',cl(qx,-1.2,1.2),110,15));","f||R.sw?0:spr('gq',cl(R.fwR!==undefined&&CFG.fahrw!==0?R.fwR:qx,-1.2,1.2),110,15));last.rol=roll;"),
 ("P.rollen.setz({st,S,R,uhr,edge:S.air||S.grind?0:(st.edge||0),mm});","{P.rollen.setz({st,S,R,uhr,edge:S.air||S.grind?0:(st.edge||0),mm,achs:CFG.fahrw!==0});const z=CFG.fahrw!==0&&!S.air&&!S.grind&&!S.ramp&&!f&&!R.hover&&!BMX.an()?1:0;last.gz=(last.gz||0)+(z-(last.gz||0))*Math.min(1,dtR*14);const w=-(last.rol||0)*st.foot*last.gz,q=P.rollen.g;q.rotation.z=w;q.position.set(.15*Math.sin(w),.15*(1-Math.cos(w)),0)}")])
N('mensch.js',[(" else B.rotation.z=-edge*(hov?.3:.16)*Math.cos(st.th);"," else if(o.achs&&!hov){const e2=edge*Math.cos(st.th)*st.foot,w=skate.userData;for(const m of w.deck)m.rotation.z=-e2*.19;w.achs[0].rotation.y=-e2*.3;w.achs[1].rotation.y=e2*.3}else B.rotation.z=-edge*(hov?.3:.16)*Math.cos(st.th);\n if(bf||!o.achs){const w=skate.userData;for(const m of w.deck)m.rotation.z=0;w.achs[0].rotation.y=w.achs[1].rotation.y=0}"),
 ("deck(LZ,hw,hy,.016,.018,grip,holz,M('#b9874c'),skate);","deck(LZ,hw,hy,.016,.018,grip,holz,M('#b9874c'),skate);skate.userData.deck=skate.children.slice();for(const m of skate.userData.deck){m.geometry.translate(0,-.1,0);m.position.y=.1}skate.userData.achs=[];"),
 ("const a=new T.Group();a.position.z=z;skate.add(a);","const a=new T.Group();a.position.z=z;skate.add(a);skate.userData.achs.push(a);")])
# Auto: schneller am Lenkrad, fein in der Mitte, bei Tempo nach der Seitenkraft begrenzt
N('rueck11.js',[("const gross=.62/(1+this.v*this.v/95);this.k+=(klem(l,-1,1)*gross-this.k)*Math.min(1,dt*7);const kr=Math.tan(this.k)/2.75;","if(CFG.fahrw===0){const gross=.62/(1+this.v*this.v/95);this.k+=(klem(l,-1,1)*gross-this.k)*Math.min(1,dt*7)}else{let z=klem(l,-1,1);if(KB.an){const g=z?(z*(this.lt||0)<0?7:3.6):6.5;z=this.lt=(this.lt||0)+klem(z-(this.lt||0),-g*dt,g*dt)}else this.lt=z;const m=Math.min(.6,Math.atan(2.75*5.6/Math.max(1,this.v*this.v)));z=Math.sign(z)*(.6*Math.abs(z)+.4*z*z)*m;this.k+=(z-this.k)*(1-Math.exp(-dt*15))}const kr=Math.tan(this.k)/2.75;"),
 ("keyTilt||steerDeg()*CFG.inv/14,-1,1)","keyTilt||(CFG.fahrw===0?steerDeg()*CFG.inv/14:tiltSm*CFG.inv*1.15),-1,1)")])
N('rueck11.js',[("const NEU={L:[[68,'Karten","const NEU={L:[[69,'Neue Fahrphysik','Skateboard und BMX lenken über die Achsen: langsam eng, schnell weit. Der Fahrer liegt so weit im Bogen, wie es Tempo und Radius brauchen.','modus'],\n [69,'Velo und Töff halten an','Bremse halten, bis er steht. Nach vorn heisst weiterfahren.'],\n [69,'Auto lenkt direkter','Es reagiert doppelt so schnell und zieht bei Tempo nicht mehr zu stark hinein.'],\n [68,'Karten")])
# ---- Runde 70: von Velo und Töff absteigen, Gleitschirm mit Pendel, landen und weiterfahren
open(P+'offen.js','a').write(D('steig11.js'))
N('offen.js',[("F.b=(F.b||0)+(t-(F.b||0))*Math.min(1,dt*2.6);const b=F.b;","FLUG.bank(F,t,dt);const b=F.b,vF=F.v;"),
 ("F.vy+=((auf-sink)-F.vy)*Math.min(1,dt*1.6);s.y+=F.vy*dt;","if(F.hoch>0)F.hoch-=dt;F.vy+=((auf-sink)-F.vy)*Math.min(1,dt*(F.hoch>0?.5:1.6));s.y+=(F.vy+(F.ak?0:FLUG.tausch(F,vF,dt)))*dt;"),
 ("O.rot((b*.82+(F.kl?F.kl.r*.9:0))*dt,s)","O.rot((FLUG.kurve(F)+(F.kl?F.kl.r*.9:0))*dt,s)"),
 ("}else toast('Hart aufgesetzt');\n   return fertig()}","}else toast('Hart aufgesetzt');\n   if(!baum&&W.schirm&&!s.E.zeitO){const hart=F.vy<=-3.2;FLUG.land(s,F);if(hart){s.safe=0;crash('Hart aufgesetzt')}return}return fertig()}"),
 ("(CFG.hand>0||KB.an||s.zuFuss||s.v<(kamGilt()?6:3.4))&&FUSS.sport()","(CFG.hand>0||KB.an||s.zuFuss||s.v<(kamGilt()?6:3.4))&&(FUSS.sport()||RADL.steht())"),
 ("ge=an&&(s.zuFuss?!(s.be&&s.be.n!=='absprung')&&(SK||!s.air):","ge=an&&(RADL.steht()?1:s.zuFuss&&FLUG.boden()&&FLUG.ohne()?0:s.zuFuss?!(s.be&&s.be.n!=='absprung')&&(SK||!s.air):"),
 ("const tx=s&&s.zuFuss?(SK?","const tx=RADL.steht()?'Absteigen':s&&s.zuFuss&&RADL.an()?'Aufsteigen':s&&s.zuFuss?(SK?"),
 ("if(!gas&&!s.mxH)s.v=","if(!gas&&!s.mxH&&!s.zuFuss)s.v="),
 (" if(W.mx&&(pressDeg()<-6||"," if(W.mx&&!s.zuFuss&&(pressDeg()<-6||"),
 ("q.g.gain.setTargetAtTime(an?(e?.035:.075):0,t,.12)","q.g.gain.setTargetAtTime(an&&!(s&&s.zuFuss)?(e?.035:.075):0,t,.12)"),
 ("||!OFFEN.W.mx||s.air||s.grind||s.lift||s.count>0){s.mxH=0;return}","||!OFFEN.W.mx||s.air||s.grind||s.lift||s.zuFuss||s.count>0){s.mxH=s.mxS=0;return}")])
N('index.html',[(" fahrw:{l:'Fahrphysik'"," gbrd:{l:'Gleitschirm: Board',v:[['dabei',1],['zu Fuss landen',0]]},\n fahrw:{l:'Fahrphysik'"),("fahrw:'Neu: Skate","gbrd:'Mit dem Board landest du im Schnee und fährst gleich weiter. Ohne landest du zu Fuss. Am Hang hebst du mit dem Knopf wieder ab.',fahrw:'Neu: Skate")])
N('r3.js',[("const lf=!!(S&&S.lift&&S.lift.L.art!=='schlepp'),an=OFFEN.an&&(OFFEN.W.mx||","const lf=!!(S&&S.lift&&S.lift.L.art!=='schlepp'),an=OFFEN.an&&!(S&&S.zuFuss)&&(OFFEN.W.mx||"),
 ("function motoBild(){","function motoBild(){if(P.flB&&!(OFFEN.an&&OFFEN.W.flieg))flugPose();if(S&&S.zuFuss&&OFFEN.an&&OFFEN.W.mx&&P.mgr0!==undefined&&P.mensch&&!BB.an){P.mensch.g.rotation.y=P.mgr0;P.mensch.g.position.y=0;P.mgr0=undefined}"),
 ("function toeffBild(){","function toeffBild(){const pk=S&&S.zuFuss&&OFFEN.an&&OFFEN.W.mx?S.mxP:null;radPark(pk);if(S&&S.zuFuss&&OFFEN.an&&OFFEN.W.mx){if(P.mensch)P.mensch.brett.visible=false;return}"),
 ("foxT.rotation.x+=v[0];foxT.rotation.y=v[1];foxT.rotation.z+=v[2]}","foxT.rotation.x+=v[0];foxT.rotation.y=v[1];foxT.rotation.z+=v[2]}else if(S&&S.fl&&CFG.fahrw!==0){const q=S.fl;foxT.rotation.set(q.nk||0,0,-(q.b||0)*FLUG.T);cam.rotateZ(-(q.b||0)*.2)}flugPose()"),
 ("let gp=f?0:spr('gp',S.imPipe?.12:gy,130,16);","let gp=f?0:spr('gp',OFFEN.an&&OFFEN.W.flieg?0:S.imPipe?.12:gy,130,16);")])
open(P+'r3.js','a').write(D('r3steig11.js'))
N('rueck11.js',[("const NEU={L:[[69,'Neue","const NEU={L:[[70,'Absteigen von Bike und Töff','Bremsen, bis er steht, dann «Absteigen». Das Rad bleibt stehen, du läufst zu Fuss weiter und holst es später.'],\n [70,'Landen und weiterfahren','Mit dem Gleitschirm am Laaxer Berg landen und auf dem Board weiterfahren. Am Hang hebst du mit «Abheben» wieder ab.'],\n [69,'Neue")])
# ---- Runde 71: Betonoase nach Luftbild (swisstopo), Fotos (terrain-sud.ch) und Video (MBommeli) richtig gedreht. Die Fahrseite jeder Quarterpipe schaut in den Park
N('offen.js',[("LIP(-9.6,84,-6.4,79.25,1.15,2.2,{dk:.8,e0:2.1,e1:2.6,bild:1}),        // lange bemalte Quarter im Osten","LIP(-6.4,79.25,-9.6,84,1.15,2.2,{dk:.8,e0:2.6,e1:2.1,bild:2}),        // das «Schiff» im Osten: die bemalte Seite schaut nach Westen zu den Fichten"),
 ("LIP(2,81,5.9,83.6,.95,1.9,{dk:0,e1:1.9,rohr:1})","LIP(2,81,5.9,83.6,.95,1.9,{dk:0,e0:1.3,e1:1.9,rohr:1,r0:1})"),
 ("LIP(-1.6,82.4,2,81,.95,1.9,{dk:.5,e0:1.2,rohr:1}),                       // Tasche daneben","LIP(-1.6,82.4,2,81,.95,1.9,{dk:0,e0:1.2,e1:1.3,rohr:1,r1:1}),LIP(2,81,-1.6,82.4,.95,1.9,{dk:0,e1:1.2,rohr:1}), // zweiter Schenkel: der Grat macht einen Bogen und ist auf beiden Seiten befahrbar"),
 ("LIP(7.9,75.9,12.75,77.9,.9,1.9,{dk:.6,e0:1.4,e1:1.2,bild:2})","LIP(12.75,77.9,7.9,75.9,.9,1.9,{dk:.6,e0:1.2,e1:1.4,bild:1})"),
 ("LIP(2.9,68.6,5.1,69.5,1,2,{dk:.7})","LIP(5.1,69.5,2.9,68.6,1,2,{dk:.7})"),
 ("LIP(14.2,82.6,13.4,85,1.4,2,{dk:.25,bank:2.7,blech:1})","LIP(13.4,85,14.2,82.6,1.4,2,{dk:.25,bank:2.7,blech:1})"),
 ("LIP(-14.6,92.6,-14.4,91.2,.85,1.6,{dk:.12}),LIP(-14.4,91,-14.2,89.6,.85,1.6,{dk:.12})","LIP(-14.4,91.2,-14.6,92.6,.85,1.6,{dk:.12}),LIP(-14.2,89.6,-14.4,91,.85,1.6,{dk:.12})"),
 ("LIP(-3,95.4,-.75,92.6,.75,1.7,{dk:.9,rohr:1})","LIP(-4.3,93.3,-1.5,95.5,.75,1.7,{dk:1.6,rohr:1})")])
N('r3.js',[("a0=L.rohr?-L.e0*.85:0,a1=L.rohr?L.l+L.e1*.85:L.l;","a0=L.rohr&&!L.r0?-L.e0*.85:0,a1=L.rohr&&!L.r1?L.l+L.e1*.85:L.l;"),("fl(-3.2,91.6,1.7,3,-.7,'#3aa79c')","fl(-5.1,97.2,1.9,3.2,-.7,'#3aa79c')"),
 ("for(const f of OASE.fichten)g.add(fichte85(f[0]-o.x,gy(f[0],f[1])-oy,-(f[1]-o.d),f[2]));","for(const f of OASE.fichten){const y=gy(f[0],f[1])-oy;g.add(fichte85(f[0]-o.x,y+2.7,-(f[1]-o.d),f[2]-2.7));t.add(new T.CylinderGeometry(.2,.27,4.2,10),'#6b5442',f[0]-o.x,y+2.1,-(f[1]-o.d))}"),
 ("L.bild===1?oaseMat('wal',.8):oaseMat('beton',.85),N=","L.bild===1?oaseMat('wal',.8):L.bild===2?oaseMat('lila',.8):oaseMat('beton',.85),N="),("oaseMat('beton',.85),L.bild===1?'bild':0)","oaseMat('beton',.85),L.bild?'bild':0)"),
 ("W=c.width=n==='wal'?1024:512","W=c.width=n==='wal'||n==='lila'?1024:512"),("if(n==='beton'||n==='wal'){g.fillStyle","if(n==='beton'||n==='wal'||n==='lila'){g.fillStyle"),
 ("  if(n==='wal'){// eigenes Bild","  if(n==='lila'){// eigenes Bild: violettes Wellenband mit rosa Verlauf\n   const q=g.createLinearGradient(120,0,960,0);q.addColorStop(0,'#6d63d8');q.addColorStop(.55,'#a79bee');q.addColorStop(1,'#f0c3cf');g.fillStyle=q;g.strokeStyle='#23222e';g.lineWidth=9;g.beginPath();g.moveTo(110,250);g.bezierCurveTo(180,120,300,130,380,190);g.bezierCurveTo(470,110,600,90,960,110);g.bezierCurveTo(930,260,820,360,640,350);g.bezierCurveTo(520,345,470,300,400,330);g.bezierCurveTo(330,400,190,390,110,250);g.fill();g.stroke();g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=6;for(let i=0;i<4;i++){g.beginPath();g.moveTo(420+i*110,300-i*22);g.quadraticCurveTo(480+i*110,250-i*22,540+i*100,280-i*22);g.stroke()}korn(6000,.1);fl(14,.3,()=>'#a9a69e')}\n  if(n==='wal'){// eigenes Bild")])
N('rueck11.js',[("const NEU={L:[[70,'Absteigen","const NEU={L:[[71,'Betonoase richtig herum','Schiff, Wal und die Quarterpipes schauen jetzt in den Park. Der Grat bei den Fichten macht einen Bogen und geht auf beiden Seiten.','obeton',0],\n [70,'Absteigen")])
# ---- Runde 72: Surfen im Meer, Hossegor (La Gravière)
open(P+'offen.js','a').write(D('meer11.js')+D('meerspiel11.js'))
open(P+'r3.js','a').write(D('r3meer11.js'))
N('parks.js',[(",Foilsurfen:['ofoil']}",",Surfen:['ohoss'],Foilsurfen:['ofoil']}")])
N('r3.js',[("if(WA()){wakeFest();","if(WA()&&!(OFFEN.an&&OFFEN.W.meer)){wakeFest();"),("skiBild();bmxBild();sonne(","skiBild();bmxBild();meerBild(Math.min(.1,dtR||0));sonne(")])
N('mensch.js',[("if(k===2){if(t<.13)return ANZ.art?NE:WS;","if(k===2&&ANZ.art===5){const s=Math.sin(w);return t>.95?HA:t>.9?NE2:t>.66&&t<.7?WV:t>.7?NE2:Math.abs(s)>.9?NE2:NE}if(k===2){if(t<.13)return ANZ.art?NE:WS;"),
 ("(t,k)=>{if(k===2){const q=PW(t),","(t,k)=>{if(k===2&&ANZ.art===5){const q=PW(t),z=t>.1&&t<.86?.76:.95;return[q[0]*z,q[1]*z*1.06]}if(k===2){const q=PW(t),"),
 ("(t>.24?WV:NE):ANZ.art?","(t>.24&&ANZ.art!==5?WV:NE):ANZ.art?"),
 ("for(const o of helm)o.visible=k===2;","for(const o of helm)o.visible=k===2&&ANZ.art!==5;schopf.visible=k===2&&ANZ.art===5;"),
 ("helm.push(a,r,st,s2);","helm.push(a,r,st,s2);const schopf=add(new T.SphereGeometry(.15,22,14,0,6.3,0,1.45),haar,-.018,.03,0);schopf.scale.set(1.06,1.08,1);schopf.visible=false;"),
 ("o.visible=h;mz.visible","o.visible=h&&ANZ.art!==5;mz.visible")])
N('rueck11.js',[("spiel(k){if(!RIDER.d","spiel(k){if(k===2&&OFFEN.an&&OFFEN.W.meer)return 5;if(!RIDER.d")])
N('spots10.js',[("t:'Eisbach, ausserhalb der Schweiz',a:'end',raus:1}]","t:'Eisbach, ausserhalb der Schweiz',a:'end',raus:1},{id:'hoss',xy:[46,418],n:'Hossegor',w:['ohoss'],t:'Surfen im Atlantik an der französischen Küste',raus:1}]"),("Flusssurfen:'#6f9bff',","Flusssurfen:'#6f9bff',Surfen:'#2fb8c9',")])
N('rueck11.js',[("muc:[48.1435,11.5878,510,'München',['osurf2']]}","muc:[48.1435,11.5878,510,'München',['osurf2']],hoss:[43.673,-1.443,0,'Hossegor',['ohoss']]}"),("['Pont Neuf','aare','bneuf'],","['Hossegor','ohoss'],['Pont Neuf','aare','bneuf'],")])
N('offen.js',[("  if(Math.abs(b.f.th-a.f.th)<1.5)f.th=mx(a.f.th,b.f.th);","  if(a.s.me&&b.s.me&&a.s.mw&&b.s.mw)MEER.misch(a.s,b.s,sp,s);if(Math.abs(b.f.th-a.f.th)<1.5)f.th=mx(a.f.th,b.f.th);")])
N('rueck11.js',[("const NEU={L:[[71,'Beton","const NEU={L:[[72,'Surfen in Hossegor','Der erste Spot im Meer. Die Welle bricht dort, wo die Sandbank es will, und läuft links und rechts. Mit Tube, Airs und vom Strand hinauspaddeln.','ohoss',0],\n [71,'Beton")])
N('offen.js',[("  Flusssurfen:[['','Gerade stehen","  Surfen:[['','Nach hinten lehnen bremst: So holt dich die Tube ein.'],['','Wer nichts macht, bleibt von selbst knapp vor dem Weisswasser.'],['','Unter dem Weisswasser tauchst du durch: Sprung oder nach vorn drücken, kurz bevor es kommt.'],['','Bei Ebbe bricht die Welle weiter draussen als bei Flut.']],\n  Flusssurfen:[['','Gerade stehen")])
N('rueck11.js',[("mit('surf','Welle',hat('Flusssurfen')","mit('surf','Welle',hat('Flusssurfen','Surfen')"),("if(a.includes('Flusssurfen'))L.push(e('bu'","if(a.includes('Flusssurfen')||a.includes('Surfen'))L.push(e('bu'"),("'Wakeboard','Flusssurfen','Foilsurfen'","'Wakeboard','Flusssurfen','Surfen','Foilsurfen'")])
N('tricks10.js',[(" Flusssurfen:[['B"," Surfen:[['Bögen',[s('Bottom Turn',/Bottom Turn/,'Unten an der Welle hinauf lenken.','','w',0),s('Cutback',/Cutback/,'Mit Tempo zurück zum Weisswasser drehen.','','w',1),s('Roundhouse',/Roundhouse/,'Nach dem Cutback gleich wieder in die Fahrtrichtung.','','w',1),s('Off the Lip',/Off the Lip/,'Hoch an die Lippe fahren und dort umkehren.','','w',2),s('Snap',/\\bSnap/,'Wie Off the Lip, aber ruckartig.','','w',2)]],['Tube',[s('Tube',/^Tube/,'Nach hinten lehnen, bis die Lippe über dich fällt, dann geradeaus und wieder hinaus.','','w',1)]],['Luft',[s('Air',/^Air/,'An der Lippe klatschen.','An der Lippe Knopf Sprung.','p',2),s('Air 180',/Air 180/,'In der Luft kippen.','Knopf Dreh.','p',2),s('Air 360',/Air 360/,'In der Luft lange kippen.','Knopf Flip.','p',2),s('Air mit Grab',/Air.* mit Grab/,'An der Lippe zweimal klatschen.','An der Lippe Sprung, dann Grab.','g',2)]]],\n Flusssurfen:[['B")])
# ---- Runde 73: Hossegor zweiter Teil, Snowboard im Schritttempo
open(P+'rueck11.js','a').write(D('meerheute11.js'))
N('index.html',[(" fahrw:{l:'Fahrphysik'"," wellen:{l:'Wellen in Hossegor',v:[['gute Grösse',0],['wie heute dort, fragt im Netz nach',1]]},\n hilfeM:{l:'Surfen: Linie halten',v:[['hilft mit',1],['aus',0]]},\n fahrw:{l:'Fahrphysik'"),(",['Steuerung',['fahrw',",",['Steuerung',['fahrw','hilfeM','wellen',"),
 ("gbrd:'Mit dem","wellen:'Höhe, Abstand und Tide der Wellen wie gerade in Hossegor, höchstens 4,5 Meter. Bei Flut oder kleinen Wellen bricht es erst am Strand. Modellwerte von Open-Meteo.com.',hilfeM:'Ohne Kippen bleibt das Brett von selbst knapp vor dem Weisswasser. Aus: alles selber.',gbrd:'Mit dem")])
N('offen.js',[("Math.sign(tl)*(gx>0?-1:1))*3.4*dt}","Math.sign(tl)*(gx>0?-1:1))*(SK?3.4:1.9)*dt}"),("const e=Math.atan2(-h[0],-h[1]),q=klem(e,-1.9*dt,1.9*dt);if(Math.abs(e)>.12)OFFEN.rot(q,s);else this.r=0;","const e=Math.atan2(-h[0],-h[1]);this.w=(this.w||0)+(klem(e*2.4,-1.5,1.5)-(this.w||0))*Math.min(1,dt*5);const q=this.w*dt;if(Math.abs(e)>.12)OFFEN.rot(Math.abs(q)>Math.abs(e)?e:q,s);else{this.r=0;this.w=0}"),
 ("||s.bt||Math.abs(offDeg())>42&&!(this.r>0)){this.t=0;return}","||s.bt||Math.abs(offDeg())>42&&!(this.r>0)){this.t=0;this.w=0;return}")])
N('rueck11.js',[("const NEU={L:[[72,'Surf","const NEU={L:[[73,'Hossegor wie heute','In den Einstellungen «Wellen in Hossegor»: Höhe und Tide wie gerade dort. Neu sind auch andere Surfer, der Ton der Brandung und dein Bus hinter der Düne.','ohoss',1],\n [72,'Surf")])
# ---- Runde 74: Stürze mit Gliederpuppe (Rapier)
_sh.copytree(os.path.dirname(os.path.abspath(__file__))+'/rap',P+'rap',dirs_exist_ok=True)
open(P+'rueck11.js','a').write(D('rag11.js'))
open(P+'r3.js','a').write(D('r3rag11.js'))
N('r3.js',[("meerBild(Math.min(.1,dtR||0));sonne(","meerBild(Math.min(.1,dtR||0));ragBild();sonne(")])
N('index.html',[(" fahrw:{l:'Fahrphysik'"," sturz:{l:'Stürze',v:[['Gliederpuppe',1],['wie bisher',0]]},\n fahrw:{l:'Fahrphysik'"),(",['Steuerung',['fahrw',",",['Steuerung',['fahrw','sturz',"),("gbrd:'Mit dem","sturz:'Der Körper fällt frei, das Brett oder Velo fliegt weg. Lädt beim ersten Mal rund 1,5 Megabyte nach.',gbrd:'Mit dem")])
N('mensch.js',[("leg(a,m,b,V(0,.12*z,1).normalize())}\n  // Arme locker","const tz=V(0,.12*z,1).normalize();leg(a,m,b,tz);J_.B.push([a,m,b,tz])}\n  // Arme locker"),
 ("function pose(o){const {f,","function pose(o){const J_={A:[],B:[]};const {f,"),
 ("arm(a,m,b,V(.3,1,0).normalize());h.position.copy(b);h.quaternion.setFromUnitVectors(V(0,-1,0),b.clone().sub(m).normalize())}\n  kopf.position","arm(a,m,b,V(.3,1,0).normalize());J_.A.push([a,m,b]);h.position.copy(b);h.quaternion.setFromUnitVectors(V(0,-1,0),b.clone().sub(m).normalize())}J_.H=H;J_.N=hals;J_.Z=quer;J_.kq=kopf.quaternion;J_.K=kopf.position.clone();g.userData.J=J_;\n  kopf.position"),
 ("function poseMoto(o){const st=","function poseMoto(o){const J_={A:[],B:[]};const st="),
 ("leg(a,m,b,V(0,.12*z,1).normalize());bt.position","const tz=V(0,.12*z,1).normalize();leg(a,m,b,tz);J_.B.push([a,m,b,tz]);bt.position"),
 ("arm(a,m,b,V(.3,1,0).normalize());h.position.copy(b);h.quaternion.setFromUnitVectors(V(0,-1,0),b.clone().sub(m).normalize())}\n  griff.visible=false;kopf","arm(a,m,b,V(.3,1,0).normalize());J_.A.push([a,m,b]);h.position.copy(b);h.quaternion.setFromUnitVectors(V(0,-1,0),b.clone().sub(m).normalize())}J_.H=H;J_.N=an(.015,.6,0);J_.Z=quer;J_.kq=kopf.quaternion;J_.K=an(.045,.738,0);g.userData.J=J_;\n  griff.visible=false;kopf"),
 ("return{motiv:(k,f)=>","return{poseFrei,motiv:(k,f)=>"),
 (" let an_=-1;const kleid=k=>"," // Runde 74: freie Haltung aus Gelenkpunkten (Sturz)\n function poseFrei(o){LUFT.k=.2;const y=o.N.clone().sub(o.H).normalize(),z=o.Z.clone().addScaledVector(y,-y.dot(o.Z)).normalize(),x=new T.Vector3().crossVectors(y,z),q=new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,z)),H=o.H,an=(a,b,c)=>V(a,b,c).applyQuaternion(q).add(H);rumpf(an(0,-.1,0),an(-.035,.26,0),an(.015,.6,0),z);becken.position.copy(H);becken.quaternion.copy(q);ruecken.position.copy(H);ruecken.quaternion.copy(q);\n  [bF,bB].forEach((leg,i)=>{const b=o.B[i];leg(b[0],b[1],b[2],b[3]);if(stiefel[i].visible){stiefel[i].position.copy(b[2]);stiefel[i].quaternion.setFromUnitVectors(V(0,1,0),b[1].clone().sub(b[2]).normalize())}});[aF,aB].forEach((arm,i)=>{const b=o.A[i],h=i?hB:hF;arm(b[0],b[1],b[2],V(.3,1,0).normalize());h.position.copy(b[2]);h.quaternion.setFromUnitVectors(V(0,-1,0),b[2].clone().sub(b[1]).normalize())});griff.visible=false;kopf.position.copy(o.K);const kx=o.kx,kz=new T.Vector3().crossVectors(kx,o.ky).normalize(),ky=new T.Vector3().crossVectors(kz,kx).normalize();kopf.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(kx,ky,kz))}\n let an_=-1;const kleid=k=>")])
N('rueck11.js',[("const NEU={L:[[73,'Hoss","const NEU={L:[[74,'Echte Stürze','Der Körper fällt frei, Skateboard, Velo oder Töff fliegt einzeln weg. Am Snowboard halten die Bindungen. In den Einstellungen unter «Stürze».'],\n [73,'Hoss")])
# ---- Runde 75: Fahrer: Proportionen, Hände, Falten; Aufstehen nach dem Sturz
N('mensch.js',[("[[0,.2,.245],[.05,.235,.28],[.12,.245,.29],[.4,.215,.265],[.7,.2,.265],[.85,.16,.23],[.94,.11,.14],[1,.09,.1]]","[[0,.158,.2],[.05,.182,.226],[.12,.188,.232],[.4,.166,.222],[.7,.162,.24],[.85,.138,.216],[.94,.1,.134],[1,.084,.094]]"),
 ("[[0,.225,.27],[.06,.24,.285],[.35,.215,.265],[.66,.198,.268],[.8,.182,.272],[.88,.158,.232],[.95,.115,.145],[1,.09,.095]]","[[0,.18,.226],[.06,.192,.238],[.35,.174,.226],[.66,.168,.244],[.8,.16,.254],[.88,.14,.222],[.95,.108,.14],[1,.088,.094]]"),
 ("B0=prof([[0,.165,.165],[.25,.155,.15],[.5,.135,.13],[.8,.135,.135],[.94,.15,.15],[1,.135,.14]]),B1=prof([[0,.165,.165],[.25,.15,.148],[.5,.128,.125],[.8,.125,.128],[.9,.138,.142],[.96,.128,.13],","B0=prof([[0,.14,.14],[.25,.13,.126],[.5,.11,.106],[.8,.112,.112],[.94,.128,.128],[1,.118,.122]]),B1=prof([[0,.14,.14],[.25,.127,.124],[.5,.106,.103],[.8,.106,.108],[.9,.119,.122],[.96,.113,.115],"),
 ("A0=prof([[0,.1,.105],[.1,.118,.118],[.25,.106,.106],[.45,.094,.094],[.55,.095,.095],[.86,.082,.082],[.95,.088,.088],[1,.05,.05]]),A1=prof([[0,.09,.09],[.1,.112,.112],[.45,.1,.1],[.55,.1,.1],[.84,.088,.088],[.9,.062,.062],[.95,.058,.058],[1,.04,.04]])","A0=prof([[0,.085,.09],[.1,.1,.1],[.25,.089,.089],[.45,.078,.078],[.55,.08,.08],[.86,.068,.068],[.95,.072,.072],[1,.042,.042]]),A1=prof([[0,.078,.078],[.1,.094,.094],[.45,.081,.081],[.55,.082,.082],[.84,.073,.073],[.9,.052,.052],[.95,.048,.048],[1,.036,.036]])"),
 ("becken=kug(.2,beckM,1,.8,1.12)","becken=kug(.165,beckM,1,.8,1.14)"),
 (" const C=c=>new T.Color(c),JA=",D('falten11.js')+" const C=c=>new T.Color(c),JA="),
 ("const ruecken=new T.Group();g.add(ruecken);","const ruecken=new T.Group();g.add(ruecken);ruecken.scale.set(.83,1,.91);"),
 ("hF=hand(),hB=hand();","hF=hand(1),hB=hand(-1);"),("hand=()=>{const h=new T.Group(),","hand=sz=>handN(sz)||(()=>{const h=new T.Group(),"),("g.add(h);return h},hF","g.add(h);return h})(),hF"),
 (" const handM=[],"," const handM=[];"+D('hand11.js')+" const ")])
N('r3.js',[("seil:WA()&&!f&&","seil:WA()&&!f&&!(OFFEN.an&&OFFEN.W.surf)&&")])
N('rueck11.js',[("const NEU={L:[[74,'Ech","const NEU={L:[[75,'Fahrer neu gebaut','Schlankere Figur, Falten im Stoff und richtige Hände. Nach dem Sturz steht er auf, statt zurückzuspringen.','rider'],\n [74,'Ech")])
# ---- Runde 76: Bäume, Schatten in Ecken, Blattwerk
N('optik.js',[("g1=mix(g1,vec3(.24,.2,.11),","g1*=mix(vec3(1.),vec3(1.22,1.2,1.12),smoothstep(.35,.7,o_f(p*.045+17.)))*(1.+.16*(1.-na)+.22*na*(o_n(vec2(p.x*5.,p.y*9.))-.35));g1=mix(g1,g1*vec3(1.35,1.12,.7),smoothstep(.5,.75,o_n(p*.37+8.))*.6);g1=mix(g1,vec3(.24,.2,.11),"),
 ("export const laubTex=()",D('zweig11.js')+"export const laubTex=()"),
 (" gang(m,z){",D('ao11.js')+" gang(m,z){"),
 ("this.A=new T.WebGLRenderTarget(w,h,Object.assign({samples:sm},o));","this.A=new T.WebGLRenderTarget(w,h,Object.assign({samples:sm},o));if(this.ao){this.A.depthTexture=new T.DepthTexture(w,h,T.UnsignedIntType);for(const k of ['D','E']){if(this[k])this[k].dispose();this[k]=new T.WebGLRenderTarget(w>>1||1,h>>1||1,Object.assign({depthBuffer:false},o))}}"),
 ("const r=this.rn;r.setRenderTarget(this.A);r.render(sc,cam);","const r=this.rn;let g0=null;if(this.ao&&!this.aoP){g0=r.getContext();for(let i=0;i<9&&g0.getError();i++);}r.setRenderTarget(this.A);r.render(sc,cam);"),
 ("r.shadowMap.autoUpdate=false;\n","r.shadowMap.autoUpdate=false;if(this.ao){this.aoBild(cam);if(g0){this.aoP=1;const f=g0.getError();if(f){console.warn('Eckenschatten aus',f);this.aoK=f;this.aoAn(false);r.setRenderTarget(this.A);r.render(sc,cam)}}}this.aus.uniforms.ao.value=this.ao?this.D.texture:null;this.aus.uniforms.aa.value=this.ao?1:0;\n"),
 ("uniform sampler2D a,b;uniform vec2 px;","uniform sampler2D a,b,ao;uniform float aa;uniform vec2 px;"),
 ("\nc+=texture2D(b,v).rgb*.62;","\nif(aa>.5){float k=texture2D(ao,v).r;c*=mix(vec3(1.),vec3(k*.94,k*.96,k),1.-.45*smoothstep(.5,1.6,dot(c,vec3(.33))));}c+=texture2D(b,v).rgb*.62;"),
 ("{a:{value:null},b:{value:null},px:","{a:{value:null},b:{value:null},ao:{value:null},aa:{value:0},px:")])
N('stadtbild.js',[("laubTex,oberfl}","laubTex,zweigTex,WU,oberfl}"),(" function laub(){if(LG)",D('baum11.js')+" function laubAlt(){if(LG)"),(" function laubFern(){if(FG)"," function laubFernAlt(){if(FG)")])
N('r3.js',[("if(lm.map!==t)lm.map=t}","if(lm.map!==t)lm.map=t;if(lm.userData.bK)lm.userData.bK.value=j===3?1:0}"),("const rockG=[];",D('baumfern11.js')+"const rockG=[];"),("aareUfer(o.d,o.x)+13:","aareUfer(o.d,o.x)+20:"),("const t=teile(),b=t.laub(),bei","const t=teile(),b=t.laub(q),bei"),("mk(t.laubFern(),","mk(t.laubFern(q),",3),
 ("P.kino&&QL.lv<4&&api.graf!==2){","P.kino&&QL.lv<4&&api.graf!==2){P.kino.aoAn(QL.lv<2&&!window.OHNEAO);")])
N('rueck11.js',[("const NEU={L:[[75,'Fah","const NEU={L:[[76,'Bäume und Schatten','Laubbäume mit Ästen und Blattwerk, das im Wind geht und im Gegenlicht leuchtet. Ecken und Kanten haben jetzt weiche Schatten.','aare','bhome'],\n [75,'Fah")])
# ---- Runde 77: Ladenfront nach Fotos (r3erli11.js), Fassaden mit mehr Tiefe; Testkamera mit festem Ort
N('r3.js',[("if(api.test){const q=api.test;","if(api.test&&api.test.p){const q=api.test;cam.position.set(...q.p);cam.lookAt(...q.z);cam.fov=q.f||50;cam.updateProjectionMatrix()}else if(api.test){const q=api.test;")])
N('r3.js',[("c=mix(c,lf*(.75+.35*","c*=1.-.38*(1.-la)*max(hr(r-vec2(.045,-.05),vec2(a.x-.55,a.y),vec2(a.x-.03,b.y),w+.012),hr(r-vec2(.045,-.05),vec2(b.x+.03,a.y),vec2(b.x+.55,b.y),w+.012));c=mix(c,lf*(.75+.35*"),
 ("c=mix(c,mix(re,fe,in_),lb);","c=mix(c,mix(re,fe,in_),lb);{float sl=lb*(1.-hN);c*=1.-.5*sl*(1.-smoothstep(.02,.2,b.y-r.y))-.3*sl*(1.-smoothstep(.02,.13,r.x-a.x));float fb=hr(r,a-.07,b+.07,w)-lb;if(hA<.5)c=mix(c,c*1.16+.02,clamp(fb,0.,1.));}")])
N('rueck11.js',[("const NEU={L:[[76,'Bäu","const NEU={L:[[77,'Der echte Laden','Ladenfront in Erlinsbach nach Fotos, mit Blick hinein: Bretter, Kleider, Helme und zwei Elektrotöffs.','oerli','oerf'],\n [76,'Bäu")])
# ---- Runde 78: derselbe Laden in Laax, hineingehen, Kasse, Umkleide
N('offen.js',[("RP.tuer=[x+Math.cos(ro)*f,d-Math.sin(ro)*f]}else if(i===2","RP.tuer=[x+Math.cos(ro)*(f-2),d-Math.sin(ro)*(f-2)];RP.haus=[x,d,ro,g[1]/2]}else if(i===2"),("shop:shop?1:0,w:1}","shop:shop?1:0,geh:shop?1:0,w:1}"),("||o.hohl)continue;","||o.hohl||o.geh)continue;")])
open(P+'offen.js','a').write(D('ladn11.js'))
N('hand10.js',[("if(mode!=='play')return;pause();window.RIDERVON","if(mode!=='play'||LADN.rein())return;pause();window.RIDERVON"),("b.textContent='In den Shop'","b.textContent='In den Laden'"),("s&&mode==='play'&&!s.air&&!s.lift&&s.v<4","s&&mode==='play'&&!LADN.drin()&&!s.air&&!s.lift&&s.v<4")])
N('r3.js',[("W(o.b,o.tf/2,0,Math.PI/2);W(o.b,-o.tf/2","if(o.shop){const m=hausLoch(o.b,h,u,f,art,h,SHX.B/2+.06,SHX.H+.06);m.position.set(o.tf/2,(h-u)/2,0);m.rotation.y=Math.PI/2;m.receiveShadow=m.castShadow=true;g.add(m)}else W(o.b,o.tf/2,0,Math.PI/2);W(o.b,-o.tf/2"),
 ("if(o.shop)shopBau(g,o);","if(o.shop)shopBau11(g,o);"),
 (",s=a.s(x,d,r);if(s>0)",",s=LADN.zu(x,d)?0:a.s(x,d,r);if(s>0)"),("P.fall.visible=!SK&&","P.fall.visible=!LADI&&!SK&&",2),
 ("// Aufhellung, damit der Fuchs","let LADI=false;// Aufhellung, damit der Fuchs"),
 (" if(api.test&&api.test.p){",""" {const an=OFFEN.an&&LADN.drin();if(an!==LADI){LADI=an;C.la=null;if(api.shopF)for(const m of api.shopF.userData.weg)m.visible=!an}if(an){const z=LADN.kam(R);if(z){const y=LADN.Q.y,a=C.la||(C.la=[z[0],z[1]]),k=1-Math.exp(-dtR*7);if(Math.hypot(z[0]-a[0],z[1]-a[1])>3)a[0]=z[0],a[1]=z[1];a[0]+=(z[0]-a[0])*k;a[1]+=(z[1]-a[1])*k;cam.position.set(a[0],y+2.35,-a[1]);cam.up.set(0,1,0);cam.lookAt(R.x,y+1.45,-(R.d+1.4));cam.fov=cam.aspect>1?68:82;cam.updateProjectionMatrix()}}}
 if(api.test&&api.test.p){""")])
N('rueck11.js',[("const NEU={L:[[77,'Der","const NEU={L:[[78,'In den Laden gehen','In Erlinsbach und neu auch in Laax: hineingehen, Brett aussuchen, Umkleide und Kasse.','oerli','oerf'],\n [77,'Der")])
# ---- Runde 79: Schuhe, Bindung, Haare, Hals, Neopren, Eckenschatten in der Nähe schwächer
def _zw(t,a,b):
    i=t.index(a);j=t.index(b,i);return t[i:j]
_m=open(P+'mensch.js').read()
N('mensch.js',[(_zw(_m,"   add(new T.BoxGeometry(.36,.03,.15),bin,.01,.012,0);const fu=","(brett.userData.sh=brett.userData.sh||[])"),D('boot11.js')+"   "),
 ("  const schuh=M('#8a5f38'),sohle=M('#e4dccb'),",D('schuh11.js')+"  const nah_=M('#4b3322',{roughness:.9}),schn_=M('#1f8f83',{roughness:.4,metalness:.3}),schuh=M('#8f6238',{roughness:.82}),sohle=M('#d8cdb6'),"),
 ("schopf.visible=k===2&&ANZ.art===5;","schopf.visible=!g.userData.ko.neu&&k===2&&ANZ.art===5;"),
 ("const q=PW(t),z=t>.1&&t<.86?.76:.95;","const q=PW(t),z=t<.1?.7:t<.86?.76:.95;"),
 ("k===2?(ANZ.art&&t<.515?B2(t).map(v=>Math.min(v,.158-.13*t)):B2(t))","k===2?(ANZ.art===5&&t<.56?[.124-.06*t,.124-.064*t]:ANZ.art&&t<.515?B2(t).map(v=>Math.min(v,.158-.13*t)):B2(t))"),
 ("k===2?(t<.51?(Math.abs(w-1.57)<.2?WV2","k===2?(t<.51&&ANZ.art===5?(Math.abs(w-1.57)<.24?WV:NE):t<.51?(Math.abs(w-1.57)<.2?WV2")])
N('r3.js',[(" // Runde 83: Haarformen und Vollbart",D('haar11.js')+" // Runde 83: Haarformen und Vollbart"),
 ("y=-.085-.17*v,r=.057+.012*v*v+.006*(1-v);return[-.022-.006*v+","y=-.085-.088*v,r=.054+.002*v*v+.006*(1-v);return[-.022-.014*v+"),
 ("const lo=lid(0,1.2,-.02),lu=lid(2.02,1.12,.04)","const lo=lid(0,1.33,-.03),lu=lid(1.95,1.19,.04)"),
 ("lb.position.set(.1475,0,0)","lb.position.set(.1535,0,0)"),
 ("o.hm.color.copy(M_.stil.haar.color);","o.hm.color.copy(M_.stil.haar.color);o.sm_.color.copy(M_.stil.haar.color);"),
 ("o.haareN.visible=!da;","o.haareN.visible=!da;o.str2N.visible=!da;o.strN.visible=!da&&helm&&M_.schnitt&&M_.schnitt()===5;")])
N('rueck11.js',[("const NEU={L:[[78,'In ","const NEU={L:[[79,'Haare, Schuhe, Bindungen','Fransen unter der Mütze, geschnürte Snowboardschuhe mit Riemen, schlanker Neopren beim Surfen.','rider'],\n [78,'In ")])
# ---- Runde 80: Fahrt nach Hossegor (europa11.js, reisedaten11.js, reise11.js oben)
N('rueck11.js',[("const NEU={L:[[79,'Haa","const NEU={L:[[80,'Mit dem Bus ans Meer','Hossegor auf der Karte antippen und die Hinfahrt wählen: 1107 Kilometer ab Erlinsbach, im Zeitraffer bis zur Düne.','karte'],\n [79,'Haa")])
# ---- Runde 81: Schnee mit Verwehungen und Rinnen bis in die Ferne, Felsbänder mit Schnee, mehr Glitzern
N('r3.js',[("// Runde 53. spur: zwei","""// Runde 81: Rauschen mit Ableitung (x = Wert, yz = Gefälle). gros: Verwehungen von 7, 19 und 52 m, quer zum Wind gestreckt, jede nur solange sie grösser ist als ein Bildpunkt
vec3 vd(vec2 p){vec2 i=floor(p),f=fract(p),u=f*f*(3.-2.*f),d=6.*f*(1.-f);float a=h21(i),b=h21(i+vec2(1,0)),c=h21(i+vec2(0,1)),e=h21(i+vec2(1,1));return vec3(mix(mix(a,b,u.x),mix(c,e,u.x),u.y),d.x*mix(b-a,e-c,u.y),d.y*mix(c-a,e-b,u.x));}
vec3 gros(vec2 p,float fw){vec3 s=vec3(0.);float w=1.,g=1.;mat2 M=mat2(.94,.34,-.34,.94);vec2 q=p;for(int i=0;i<3;i++){float L=i==0?52.:i==1?19.:7.;vec2 S=vec2(1./L,1.7/L),u=q*S;vec3 n=vd(u+float(i)*7.3);float t=n.x*2.-1.,r=1.-abs(t),k=(1.-smoothstep(.12,.5,fw/L))*g;vec2 d=-2.*sign(t)*n.yz*S*2.*r;s.x+=r*r*w*k;s.yz+=d*w*L*.1*k;g*=.35+.65*clamp(r*1.5,0.,1.);w*=.62;q+=d*L*.35;}return s;}
// Runde 53. spur: zwei"""),
 ("vec3(.9,.935,.985),(1.-sG)*smoothstep(.45,.75,ri)*(1.-smoothstep(30.,120.,sD))*.8);}","vec3(.9,.935,.985),(1.-sG)*smoothstep(.45,.75,ri)*(1.-smoothstep(30.,120.,sD))*.8);}\nfloat fwS=max(length(dFdx(vSn)),length(dFdy(vSn)));vec3 gS=sG<.98?gros(vSn,fwS)*(1.-sG)*mix(.55,1.,smoothstep(.995,.9,vSt)):vec3(0.);diffuseColor.rgb*=mix(vec3(1.),vec3(.86,.915,1.),clamp(.62-gS.x*.9,0.,.55)*(1.-sG));"),
 ("vec3 rk=mix(vec3(.2,.195,.21)","sR*=1.-.85*smoothstep(.52,.72,vn(vec2(vSn.x*.42+rA*5.,vSt*58.+rC)))*(.45+.55*smoothstep(.5,.72,vSt));sR*=1.-.8*smoothstep(.6,.78,vn(vec2(vSn.x*.17+vn(vSn*.05)*3.,vSn.y*.021)));vec3 rk=mix(vec3(.2,.195,.21)"),
 (",.735-vSt+(rA-.55)*.42",",.765-vSt+(rA-.55)*.42"),
 ("if(uS>.5){float nk=1.-smoothstep(18.,60.,sD);","gx-=gS.y*.62;gz-=gS.z*.62;\nif(uS>.5){float nk=1.-smoothstep(18.,60.,sD);"),
 (_zw(open(P+'r3.js').read(),"{vec2 c=floor(vSn*17.);","`)};\n return m}"),"""float gli=0.;{vec2 c=floor(vSn*26.);float h=h21(c),t=fract(h*61.+dot(normalize(vViewPosition),vec3(5.,9.,4.))*1.7);gli=step(.955,h)*smoothstep(.9,1.,t)*(1.-smoothstep(.12,.38,length(fract(vSn*26.)-.5)))*smoothstep(1.,3.,sD)*(1.-smoothstep(9.,30.,sD))*1.9;
if(sD>6.&&uS>.5){vec2 c2=floor(vSn*4.6);float h2=h21(c2+9.),t2=fract(h2*47.+dot(normalize(vViewPosition),vec3(4.,7.,5.))*1.3);gli+=step(.95,h2)*smoothstep(.92,1.,t2)*(1.-smoothstep(.03,.16,length(fract(vSn*4.6)-.5)))*smoothstep(8.,18.,sD)*(1.-smoothstep(50.,110.,sD))*2.;}gli*=1.-sR;}`)
   .replace('#include <opaque_fragment>',`outgoingLight+=uGl*gli*smoothstep(.25,.75,reflectedLight.directDiffuse.g);
#include <opaque_fragment>""")])
N('optik.js',[("c=max(c+(c-n)*.32*(1.-smoothstep(1.2,3.,max(c.r,c.g))),0.);","c=max(c+max(c-n,-.22*c)*.32*(1.-smoothstep(1.2,3.,max(c.r,c.g))),0.);")])
N('rueck11.js',[("const NEU={L:[[80,'Mit","const NEU={L:[[81,'Schnee mit Struktur','Verwehungen und Rinnen bis in die Ferne, Felsbänder mit Schnee darin und feines Glitzern in der Sonne.','laax',2],\n [80,'Mit")])
# ---- Runde 82: Wald
N('r3.js',[("function tannenTex(","function tannenTexA("),("function tanneGeo(","function tanneGeoA("),("function fernBild(){","function fernBildA(){"),("// Der ganze Wald in die Ferne: alle Tannen",D('tanne11.js')+"// Der ganze Wald in die Ferne: alle Tannen")])
N('r3.js',[("im.castShadow=sh;im.receiveShadow=sh;im.computeBoundingSphere();gr.add(im)};\n  if(nadel","im.castShadow=sh===true;im.receiveShadow=!!sh;im.computeBoundingSphere();gr.add(im)};\n  if(nadel"),
 ("mk(treeG[q],astM,nl,nah,true);","mk(treeG[q],astM,nl,nah,2);mk(tanneSchatten(),schatM,nl,nah,true);"),
 ("TON.setRGB(.86+.2*v,.88+.18*w,.9+.16*v)","TON.setRGB(.8+.24*v+.04*w,.82+.24*v,.84+.24*v-.03*w)",2)])
N('r3.js',[("const n=a<=1&&b<=1&&QL.lv<4;","const n=a<=1&&b<=1&&QL.lv<4&&(SK||Math.hypot(Math.max(g.userData.kj*CL-x,x-(g.userData.kj+1)*CL,0),Math.max(g.userData.ki*CL-d,d-(g.userData.ki+1)*CL,0))<56);")])
# Dichter im Inneren: eigene Zufallszahlen, damit alles andere am Platz bleibt. Waldrand und Pisten bleiben frei
N('offen.js',[("O({t:'baum',x:X,d:Dd,s:.8+r()*.9,k:Math.floor(r()*3)})}}};}","O({t:'baum',x:X,d:Dd,s:.8+r()*.9,k:Math.floor(r()*3)})}\n   {let z=77123;const q=()=>{z=z*16807%2147483647;return z/2147483647},zu=OW.laax.hut;for(let d=30;d<LEN-20;d+=9)for(let x=-LX+30;x<=LX-30;x+=9){const X=x+(q()-.5)*8,Dd=d+(q()-.5)*8,g=q(),s=.9+q()*1.1,k=Math.floor(q()*2);if(!umWald(X,Dd)||waldD(X,Dd)*.9<g||UZ.has(Math.round(X/8)*2000+Math.round(Dd/8)))continue;let n=0;for(const [a,b] of [[26,0],[-26,0],[0,26],[0,-26]])if(waldD(X+a,Dd+b)>.3)n++;if(n<4||!zu.every(h=>Math.hypot(h[0]-X,h[1]-Dd)>14))continue;O({t:'baum',x:X,d:Dd,s,k})}}}};}")])
# Wald am Talhang: Kronen statt glatter Beulen
N('r3.js',[("float fW=0.,fE=1.;","float fW=0.,fE=1.,fWd=0.;vec2 fKr=vec2(0.);"),
 ("c=mix(c,vec3(.045,.07,.055)*(.55+.7*n2+.9*n4),wa*(.95-.18*n4));",
  "if(${O.so?'false&&':''}wa>.05&&D<2600.){vec2 kp=fP.xz/5.2,ki=floor(kp),kf=fract(kp);float kd=9.,kz=0.;vec2 kv=vec2(0.);for(int a=-1;a<=1;a++)for(int b=-1;b<=1;b++){vec2 o=vec2(float(a),float(b));float z=fh(ki+o+.5);vec2 e=o+.15+.7*vec2(z,fract(z*57.3))-kf;float l=length(e)*(1.25-.5*fract(z*13.));if(l<kd){kd=l;kv=e;kz=z;}}float ka=1.-smoothstep(900.,2600.,D);fKr=-kv*ka;fWd=wa;float kf2=fn(fP.xz*1.9)*.3;vec3 kc=mix(vec3(.46,.52,.6),vec3(.026,.045,.04),smoothstep(.02,.5,kd+(kz-.5)*.3+kf2-.06));c=mix(c,mix(vec3(.075,.1,.095)*(.55+.7*n2+.9*n4),kc*(.72+.5*fract(kz*31.)),ka),wa*(.95-.12*n4));}else c=mix(c,vec3(.075,.1,.095)*(.55+.7*n2+.9*n4),wa*(.95-.18*n4));"),
 ("k=24.*(1.-.86*fS)*(1.-smoothstep(3000.,14000.,D)*.6)","k=24.*(1.-.86*fS)*(1.-.9*fWd)*(1.-smoothstep(3000.,14000.,D)*.6)"),
 ("+(fr(q+vec2(0.,e*.011))-h0)*normalize(fZ))*k/e);}","+(fr(q+vec2(0.,e*.011))-h0)*normalize(fZ))*k/e);normal=normalize(normal+(fKr.x*normalize(fX)+fKr.y*normalize(fZ))*fWd*.9);}")])
N('r3.js',[("if(a.w!==BAU){a.w=BAU;a.id.fill('');a.da.fill(0)}if(a.m.parent","if(a.n==='stein'&&a.sk!==SK){if(a.sk!==undefined){a.m.geometry.dispose();a.m.geometry=a.geo()}a.sk=SK}if(a.w!==BAU){a.w=BAU;a.id.fill('');a.da.fill(0)}if(a.m.parent")])
N('rueck11.js',[("const NEU={L:[[81,'Schnee","const NEU={L:[[82,'Richtiger Wald in Laax','Tannen mit Schneepolstern auf den Ästen, im Inneren dichter, und auch am Talhang gegenüber stehen jetzt Bäume statt grauer Flächen.','laax',0],\n [81,'Schnee")])
import re
# ---- Runde 83: Asphalt und Beton der Skate-Orte, Wiese ruhiger
_ok=open(P+'optik.js').read()
_as=re.search(r" \{float r=abs\(o_f\(p\*\.42\+3\.\)-\.5\);as\*=[^\n]*\n",_ok).group(0)
_bc="float r=abs(o_f(p*.31+13.)-.5);float cr=(1.-smoothstep(0.,.0045,r))*na*smoothstep(.68,.78,o_n(p*.09+2.));be*=1.-.45*cr*step(uE,.5);"
N('optik.js',[("float hoch(vec2 p,vec4 b,float na){",D('belag11.glsl')+"float hoch(vec2 p,vec4 b,float na){"),
 (_as,""" float fp=(fwidth(p.x)+fwidth(p.y))*.5,nr=1.-smoothstep(.012,.05,fp),fleck=0.;
 if(b.y>.02){as*=mix(vec3(1.5,1.46,1.4),vec3(.92,.95,1.),smoothstep(.3,.68,o_f(p*.047+61.)));
  // Splitt: helle und dunkle Körner, nur ganz nah
  float ko=1.-smoothstep(.003,.012,fp);if(ko>0.){float z=o_h(floor(p*92.)),z2=o_h(floor(p*41.)+3.);as*=1.+ko*(.5*step(.9,z)-.28*step(z,.2)+.3*step(.93,z2));}
  // Risse: grosse mit Teer vergossen, kleine offen und nur an müden Stellen
  float tg=smoothstep(.5,.56,o_n(p*.05+31.))*(1.-smoothstep(.06,.2,fp)),te=0.;if(tg>0.)te=(1.-smoothstep(.022,.03+fp,riss(p,5.2,3.)+.018*o_n(p*3.)))*tg;as=mix(as,vec3(.028,.029,.033),te*.85);fleck+=te*.9;
  float mu=smoothstep(.6,.72,o_n(p*.085+77.))*nr;if(mu>0.){float r2=riss(p,.62,11.);as*=1.-mu*.62*(1.-smoothstep(.003,.006+fp,r2));}
  // Ölflecken
  {vec2 zc=floor(p/5.5),zf=(fract(p/5.5)-.3-.4*vec2(o_h(zc+2.),o_h(zc+8.)))*5.5;float oe=step(.72,o_h(zc+19.))*(1.-smoothstep(.1,.42+.25*o_h(zc),length(zf)+.35*(o_n(p*4.)-.5)));as*=1.-.5*oe;fleck+=oe*.7;}
  // Belag geflickt: Rechteck mit Teernaht
  {vec2 q=p/vec2(11.3,7.9),zc=floor(q),f=abs(fract(q)-.5)*vec2(11.3,7.9),H=vec2(1.4+2.6*o_h(zc+4.),.7+1.6*o_h(zc+6.));float an=step(.8,o_h(zc+33.)),k=max(f.x-H.x,f.y-H.y);as=mix(as,as*vec3(.66,.68,.72),an*smoothstep(fp+.01,-fp,k)*mi);as*=1.-.55*an*(1.-smoothstep(.02,.035+fp,abs(k)))*mi;}}
"""),
 (_bc,"""if(b.w>.02&&uE<.5){float g=smoothstep(.58,.66,o_n(p*.06+2.))*(1.-smoothstep(.02,.09,fp));if(g>0.)be*=1.-.6*g*(1.-smoothstep(.0025,.005+fp,riss(p,4.3,23.)));
  // Schmutz an den Fugen, Poren, schwarze Rollenspuren, Rostfahnen
  vec2 f=abs(fract(p/3.6)-.5);be*=1.-.16*smoothstep(.44,.5,max(f.x,f.y))*smoothstep(.3,.6,o_n(p*1.3+5.))*mi;
  float ko=1.-smoothstep(.003,.011,fp);if(ko>0.)be*=1.-ko*(.3*step(.965,o_h(floor(p*46.)))-.1*step(.9,o_h(floor(p*83.))));
  float s1=o_n(vec2(dot(p,vec2(.94,.34))*7.,dot(p,vec2(-.34,.94))*.22)+3.),s2=o_n(vec2(dot(p,vec2(.5,-.866))*8.,dot(p,vec2(.866,.5))*.26)+41.),sm=max(smoothstep(.8,.87,s1),smoothstep(.82,.89,s2))*smoothstep(.42,.62,o_n(p*.14+15.))*(1.-smoothstep(.04,.16,fp));be*=1.-.34*sm;
  be=mix(be,be*vec3(1.14,.9,.7),.5*smoothstep(.72,.84,o_n(vec2(p.x*.9,p.y*.16)+71.)));}"""),
 ("o_r=-.12*b.w-.1*b.y*smoothstep(.55,.75,o_f(p*.15));","o_r=-.12*b.w-b.y*(.1*smoothstep(.55,.75,o_f(p*.15))+.19*min(1.,fleck));"),
 ("h+=b.x*fg*(o_n(p*7.)*.09+o_n(p*21.)*.05);","h+=b.x*fg*(o_n(p*7.)*.035+o_n(p*21.)*.04);")])
N('rueck11.js',[("const NEU={L:[[82,'Richtiger","const NEU={L:[[83,'Asphalt und Beton wie draussen','Risse mit Teer, geflickte Stellen, Ölflecken und Rollenspuren an den Skate-Orten. Die Wiese neben den Bike-Trails ist ruhiger.','ogross',0],\n [82,'Richtiger")])
# ---- Runde 84: Wasser: laufende Wellen mit Kämmen, Schaumnetz, feine Riffel nahe, Sonnenstrasse in der Ferne
_ow=open(P+'optik.js').read();_wa=_ow[_ow.index("// Wellen und Schaum einmal vorgerechnet"):_ow.index("export function wasserMat")]
N('optik.js',[(_wa,D('well11.js')),
 ("vec4 A=texture2D(wt,p*vec2(.11,.04)-vec2(0.,fract(t*.29))),C=texture2D(wt,p*vec2(.29,.1)+vec2(.37-fract(t*.03),-fract(t*.51)))","vec4 A=texture2D(wt,p*vec2(.071,.046)-vec2(0.,fract(t*.27))),C=texture2D(wt,mat2(.96,.28,-.28,.96)*p*vec2(.19,.15)+vec2(.37-fract(t*.03),-fract(t*.61)))"),
 ("vec2 gr=((A.rg-.5)*.62+(C.rg-.5)*.5)*vec2(1.,.5)*na;","float wd=length(vViewPosition),wn=1.-smoothstep(7.,30.,wd);vec2 gr=((A.rg-.5)*.78+(C.rg-.5)*.6)*vec2(.9,.72)*na;if(wn>0.)gr+=(texture2D(wt,mat2(.8,-.6,.6,.8)*p*.62+vec2(fract(t*.21),-fract(t*.83))).rg-.5)*.34*wn;"),
 ("roughnessFactor=mix(roughnessFactor,.8,o_s);","roughnessFactor=mix(roughnessFactor+.16*smoothstep(25.,220.,length(vViewPosition)),.8,o_s);")])
# Uferkante an der Aare ohne Zacken: je Zeile rückt ein Punkt genau auf die Kante und einer knapp davor ins Wasser; die Diagonale folgt der Kante
N('r3.js',[("for(let r=-1;r<=nr;r++){const d=k*CL+r*st;for(let i=0;i<nx;i++)h[(r+1)*nx+i]=H(COLX[i],d)}",
 "const UK=WE==='aare'&&!OFFEN.an,XR=[];for(let r=-1;r<=nr;r++){const d=k*CL+r*st,X=UK?COLX.slice():COLX;if(UK)for(const s of [-1,1]){const u=aareUfer(d,s);let b=-1,m=1e9;for(let i=3;i<nx-3;i++){const q=Math.abs(COLX[i]-s*u);if(q<m){m=q;b=i}}if(m<3){X[b]=s*(u+.06);X[b-s]=s*(u-.3)}}XR.push(X);for(let i=0;i<nx;i++)h[(r+1)*nx+i]=H(X[i],d)}"),
 ("for(let r=0;r<nr;r++){const d=k*CL+r*st;for(let i=0;i<nx;i++){const o=r*nx+i,x=COLX[i],","for(let r=0;r<nr;r++){const d=k*CL+r*st,CX=XR[r+1];for(let i=0;i<nx;i++){const o=r*nx+i,x=CX[i],"),
 ("/(COLX[b]-COLX[a]),gd=","/(CX[b]-CX[a]),gd="),
 ("idx.push(a,b,c,b,e,c)}","if(UK&&Math.abs(pos[a*3+1]-pos[e*3+1])<Math.abs(pos[b*3+1]-pos[c*3+1]))idx.push(a,b,e,a,e,c);else idx.push(a,b,c,b,e,c)}")])
N('rueck11.js',[("const NEU={L:[[83,'Asphalt","const NEU={L:[[84,'Wasser mit echten Wellen','Kleine Wellen mit Kämmen, Schaum als Netz und ein sauberes Ufer ohne Zacken an der Aare.','aare','bhome'],\n [83,'Asphalt")])
# ---- Runde 85: Gesicht, Turnschuhe
from gesicht11 import machen as _ge
_r=open(P+'r3.js').read();open(P+'r3.js','w').write(_ge(_r))
_m=open(P+'mensch.js').read();N('mensch.js',[(_zw(_m," const schuhe=[];{const ob=M(","\n let w=0;\n"),D('turn11.js').rstrip('\n'))])
# Gischt auf dem Wasser: Tropfen statt Rauch, zwei Fächer neben dem Brett, deutlichere Kielspur
N('r3.js',[("wo:{value:wo||0}}","wo:{value:wo||0},wa:{value:0}}"),("varying float vA,vR;uniform vec3 c;uniform float wo;float hh(","varying float vA,vR;uniform vec3 c;uniform float wo,wa;float hh("),
 ("float a=vA*(1.-.36*wo)*(1.-smoothstep(.2,1.,r+(n-.4)*wo));","float a=vA*(1.-.36*wo)*(1.-smoothstep(.2,1.,r+(n-.4)*wo));if(wa>.5){float m=0.;for(int k=0;k<3;k++){float z=3.5+3.1*float(k);vec2 w=gl_PointCoord*z+vR*vec2(31.,17.)*float(k+1),j=floor(w),g=fract(w)-.5;float h=hh(j+3.1),h2=hh(j+9.7),ra=.1+.24*h*h;g-=(vec2(h2,hh(j+5.3))-.5)*.5;m=max(m,smoothstep(ra,ra*.55,length(g*vec2(1.15,.85)))*step(.42,h2));}a=vA*(1.-smoothstep(.45,1.,r))*(1.35*m+.2*n);}"),
 ("const NSP=620,SP=[];let spI=0;","const NSP=620,SP=[];let spI=0,NASS=0;"),
 ("q.vy-=(q.k?.9:6)*dt;","q.vy-=(q.k?.9:NASS?9:6)*dt;"),("a.s[i]=q.s*(q.k?.7+2.6*Math.sqrt(t):.6+2.1*t);","a.s[i]=q.s*(q.k?.7+2.6*Math.sqrt(t):NASS?.75+1.5*t:.6+2.1*t);"),
 ("else if(nassJ)cS.setRGB(.8,.92,.97);","else if(nassJ)cS.setRGB(.86,.95,1).multiplyScalar(1-.45*P.nacht);"),(" const cS=P.sprayP.material.uniforms.c.value;"," P.sprayP.material.uniforms.wa.value=NASS=nassJ?1:0;const cS=P.sprayP.material.uniforms.c.value;"),
 ("(nassJ?(WA()?.38:R.hover?.1:.4)","(nassJ?(WA()?.62:R.hover?.1:.4)"),
 (" if(!SK&&!S.air&&!S.grind&&!f&&QL.lv<3){const wa=",""" if(nassJ&&!S.air&&!S.grind&&!f&&!R.hover&&(R.v2||0)>3.5&&QL.lv<4&&!(OFFEN.an&&OFFEN.W.surf)){const k=Math.min(1,(R.v2-3.5)/9),r=Math.random;last.kg=(last.kg||0)+(34+70*k)*dtR;while(last.kg>1){last.kg--;const s=r()<.5+.28*dir?1:-1,l=r();spray(fx+s*(.14+.16*l),R.y+.04,R.d+.35-.9*l,s*(1.1+2.1*r())*(.4+k)+R.vx*.3,(.9+1.7*r())*(.35+k),R.v2*(.5+.25*r()),.16+.3*r(),.32+.34*r())}}
 if(!SK&&!S.air&&!S.grind&&!f&&QL.lv<3){const wa=""")])
N('rueck11.js',[("const NEU={L:[[84,'Wasser","const NEU={L:[[85,'Gesicht, Schuhe, Gischt','Neue Gesichter mit Augen, Mund und Haut, richtige Turnschuhe und Wassertropfen hinter dem Brett.','rider'],\n [84,'Wasser")])
# ---- Runde 86: Daheim
open(P+'offen.js','a').write(D('heim11.js'))
N('r3.js',[("const api={",D('r3heim11.js')+"const api={"),("seilBild(R,f,mm);handleBild(mode!=='end');","seilBild(R,f,mm);handleBild(mode!=='end');heimBild();"),("P.kino.aoAn(QL.lv<2&&!window.OHNEAO)","P.kino.aoAn(QL.lv<2&&!window.OHNEAO&&!HEIM.an())")])
N('rueck11.js',[("const NEU={L:[[85,'Gesicht","const NEU={L:[[86,'Daheim','Deine Wohnung mit allen Brettern und Bikes. Möbel verschieben, Farben wählen, vorn beim Tor losfahren. Zuoberst auf der Karte.','karte'],\n [85,'Gesicht")])
# ---- Runde 87: die Strasse von Erlinsbach nach Aarau, selber fahren oder vorspulen
open(P+'offen.js','a').write(D('strecke11d.js')+D('strecke11.js'));open(P+'rueck11.js','a').write(D('strfahrt11.js'))
N('offen.js',[("osurf[123]|obipp|oesta)$/,gilt()","osurf[123]|obipp|oesta|ostrecke)$/,gilt()"),("osegnes:A,oaarau:A,","osegnes:A,oaarau:A,ostrecke:A,")])
N('spots10.js',[("w:['obeton','oaarau','aare','oerli']","w:['obeton','oaarau','aare','oerli','ostrecke']")])
N('rueck11.js',[("const NEU={L:[[86,'Daheim","const NEU={L:[[87,'Selber nach Aarau fahren','Die echte Strasse ab Erlinsbach, mit Aare und Jura. Jederzeit selber fahren oder vorspulen, dazu die Karte mit dem kleinen Auto.','ostrecke','osta'],\n [86,'Daheim")])
N('r3.js',[("const api={",D('r3strecke11.js')+"const api={"),("onagens|osegnes|oaarau)$/.test(WE)?1:0","onagens|osegnes|oaarau|ostrecke)$/.test(WE)?1:0"),("oaarau:'aaraustadt'}","oaarau:'aaraustadt',ostrecke:'strecke'}"),("segnes:[2735940,1189720,3800,3800],","segnes:[2735940,1189720,3800,3800],strecke:[2642550,1247950,3500,3500],"),
 (" erlinsbach:{E0:2643000,"," strecke:{E0:2644300,N0:1249700,MS:1,H0:365,E1:2643000,N1:1249800,x1:0,d1:0,ux:[1,0],g:[80,250],V:[[2643000,1249900,900],[2645700,1249150,900],[2648300,1248800,900],[2645700,1251800,700],[2641000,1248300,600],[2642600,1246900,800],[2646300,1245300,900],[2648700,1250700,700],[2638500,1246500,600],[2650300,1252000,500],[2636500,1245000,1200],[2644500,1253500,400]]},\n erlinsbach:{E0:2643000,"),
 ("const G_=[];if(LI)for(const q of AAR.T)","const G_=[];if(LI&&WE==='oaarau')for(const q of AAR.T)"),("T_.z?(REISE.weg(REISE.ort(WE),REISE.ort(T_.z))||{km:6}).km+' km'","T_.km?T_.km:T_.z?(REISE.weg(REISE.ort(WE),REISE.ort(T_.z))||{km:6}).km+' km'")])
# ---- Runde 88: Unterführung an der Aare (unter11.js), Uferweg unter dem Pont Neuf durch (aarau11.js), Auto vor dem Tor daheim (r3heim11.js)
N('rueck11.js',[("const NEU={L:[[87,'Selber","const NEU={L:[[88,'Unterführung an der Aare','In Aarau vom Parkplatz unter der Flösserstrasse durch ans Ufer und unter dem Pont Neuf weiter. Daheim steht das Tor offen, davor dein Auto.','oaarau','oaaf'],\n [87,'Selber")])
# ---- Runde 89: Bremgarten nach Fotos: Mauer, Blöcke, Tafeln, Turm, Fachwerkhaus (reuss11.js, r3reuss11.js), Wasser flaschengrün
N('r3.js',[("diffuseColor.rgb=mix(sB<.35?vec3(.03,.085,.06):vec3(.035,.13,.1),sB<.35?vec3(.13,.24,.16):vec3(.12,.27,.2),smoothstep(.3,.75,a)*.6+.3*cv);o_s=max(o_s*.35,","float ob=1.-smoothstep(-46.,-37.,vQ.y);if(sB>.35){o_w*=1.-.45*ob;o_g*=1.-.45*ob;}diffuseColor.rgb=mix(sB<.35?vec3(.03,.085,.06):vec3(.024,.062,.02),sB<.35?vec3(.13,.24,.16):vec3(.082,.165,.058),smoothstep(.3,.75,a)*(sB<.35?.6:.42)+.3*cv);o_s=max(o_s*(sB<.35?.35:.3-.24*ob),")])
N('rueck11.js',[("const NEU={L:[[88,'Unterf","const NEU={L:[[89,'Bremgarten nach Fotos','Betonmauer mit Steinblöcken, Tafeln, Turm und Fachwerkhaus, zugewachsenes Waldufer und flaschengrünes Wasser.','osurf1',0],\n [88,'Unterf")])
# ---- Runde 90: Leute am Rand neu (leute11.js), Gesicht blinzelt und bewegt den Mund
_r=open(P+'r3.js').read();_pa=_zw(_r," person:v=>{const t=new Teile()"," // Fangnetz am Pistenrand");_gr=_zw(_r,"function gruppe(o){const g=new T.Group()","const EG={};function eigenG(")
N('r3.js',[(_pa," person:v=>menschG(v>7?24+v:v),mensch:v=>menschG(v),menschL:v=>menschG(v,1),\n"),(_gr,D('leute11.js')),
 ("aug.push(e,lo,lu,wi,br)}o.augN=aug;","aug.push(e,lo,lu,wi,br);(o.lid||(o.lid=[])).push({lo,lu,wi})}o.augN=aug;mundStoff(gm);"),("autoBild();stadtLeben();","autoBild();gesBild(Math.min(.1,dtR||0));stadtLeben();")])
N('rueck11.js',[("const NEU={L:[[89,'Bremgarten","const NEU={L:[[90,'Leute am Rand','Zuschauer mit richtigem Körperbau, Kleidern und Bewegung, am Surfspot im Neopren mit Brett. Der Fahrer blinzelt, lächelt und macht beim Sturz den Mund auf.','osurf1',0],\n [89,'Bremgarten")])
# Runde 91: andere Fahrer in Laax
N('rueck11.js',[("const NEU={L:[[90,'Leute am Rand","const NEU={L:[[91,'Fahrer am Berg in Laax','Die anderen Fahrer haben richtigen Körperbau, Helme und Brillen. Ein Drittel fährt Ski mit Stöcken. Sie gehen in die Knie, legen sich in den Bogen und wirbeln Schnee auf. Es sind auch mehr unterwegs.','laax',0],[90,'Leute am Rand")])
# Runde 92: Hauswände: Laibung mit vier Seiten, Läden, Einfassung und Sprossen je Haus statt je Fenster, Haustüren, Gesims, Putz ohne Streifen
N('r3.js',[
 ("float hn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}\nfloat hr(","float hq(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}\nfloat hn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hq(i),hq(i+vec2(1,0)),f.x),mix(hq(i+vec2(0,1)),hq(i+vec2(1,1)),f.x),f.y);}\nfloat hr("),
 ("float gr=hn(p*.35)*.6+hn(p*1.7)*.4;\n // Wand\n","float gr=hn(p*.35)*.6+hn(p*1.7)*.4,ha1=hq(vec2(hH*13.,1.)),ha2=hq(vec2(hH*17.,5.)),ha3=hq(vec2(hH*19.,9.));/*HVT*/\n // Wand\n"),
 (" float so=1.-smoothstep(.55-w.y,.55+w.y,p.y);"," vec3 cw=c;\n float so=1.-smoothstep(.55-w.y,.55+w.y,p.y);"),
 (" if(hB<.5){vec2 Z=vec2(hA>3.5?"," if(hB<.5&&hA<.5){float ge=ha1>.45?hr(p,vec2(-99.,2.94),vec2(999.,3.06),w):0.,gt=hr(p,vec2(-99.,hH-.24),vec2(999.,hH+1.),w);if(hH>5.5){c*=1.-.3*(1.-ge)*step(.45,ha1)*smoothstep(2.72,2.94,p.y)*(1.-step(2.95,p.y));c=mix(c,mix(cw,vec3(.78,.76,.7),.6),ge);}c=mix(c,mix(cw,vec3(.8,.78,.73),.65)*.8,gt*step(.3,ha2));c*=1.-.16*smoothstep(.52,.8,hn(vec2(p.x*2.3,p.y*.16)))*smoothstep(3.2,0.,hH-p.y);}\n if(hB<.5){vec2 Z=vec2(hA>3.5?"),
 ("float z0=hh(i+vec2(hH,3.)),dach=","float z0=hA<2.5?hq(vec2(i.x*3.+2.,hH*7.)):hh(i+vec2(hH,3.)),tu=0.,dach="),
 ("if(hh(i+vec2(41.,hH))<.17)dach=1.;}\n","if(hh(i+vec2(41.,hH))<.17)dach=1.;}/*HVD*/\n"),
 ("if(hA<3.5)c=mix(c,vec3(.74,.73,.7),si);","if(hA<.5){float gb=ha2<.45?.13:ha2<.7?.09:0.;float gw=hr(r,a-vec2(gb,tu>.5?0.:gb*.4),b+vec2(gb,gb*1.25),w)*step(.01,gb);c*=1.-.22*(1.-gw)*hr(r,a+vec2(-gb+.03,-gb-.03),b+vec2(gb+.04,0.),w+.02)*step(.01,gb);c=mix(c,(ha2<.45?vec3(.66,.61,.5):vec3(.6,.61,.6))*(.86+.24*hn(p*6.)),gw);}if(hA<3.5&&tu<.5)c=mix(c,vec3(.74,.73,.7),si);"),
 ("if(hA<1.5&&hh(i+9.)>.45&&z0<.72&&hA<.5){","if(hA<.5&&ha3>.42&&z0<.72&&tu<.5){"),
 ("float in_=hr(g,a,b,w);vec3 re=c*.62;","float in_=hr(g,a,b,w);vec3 re=mix(cw,vec3(.78,.76,.71),.35)*(g.y>b.y?.44:g.y<a.y?1.02:g.x<a.x?.62:.8);"),
 ("gl*=1.-sp;\n","if(hA<1.5&&ha1>.35){float sb=b.y-a.y;sp=max(sp,1.-smoothstep(.016-w.y,.016+w.y,min(abs(g.y-a.y-sb*.36),abs(g.y-a.y-sb*.69))));}gl*=1.-sp;if(tu>.5)gl=hr(g,vec2(a.x+.2,1.35),vec2(b.x-.2,1.95),w);\n"),
 ("vec3 fe=mix(fr,ra,gl);","vec3 fe=mix(fr,ra,gl);if(tu>.5){vec3 tf=ha3<.3?vec3(.24,.13,.07):ha3<.55?vec3(.09,.17,.13):ha3<.8?vec3(.1,.14,.2):vec3(.3,.07,.06);float ka=max(hr(g,vec2(a.x+.16,.22),vec2(b.x-.16,1.16),w)-hr(g,vec2(a.x+.2,.26),vec2(b.x-.2,1.12),w),0.);tf*=(.8+.35*hn(vec2(p.x*30.,p.y*1.6)))*(1.-.45*ka);tf=mix(tf,vec3(.6,.6,.58),hr(g,vec2(b.x-.15,.98),vec2(b.x-.1,1.16),w));fe=mix(tf,ra,gl);}"),
 (".replace('hU=uv;','hU=uv;hA=aX.x;hB=aX.y;hH=aX.z;');",".replace('hU=uv;','hU=uv;hA=aX.x;hB=aX.y;hH=aX.z;');q.fragmentShader=q.fragmentShader.replace('/*HVT*/','if(hA<.5&&hB<1.5){float s=hq(vec2(hH*23.,3.));c*=s<.34?vec3(1.):s<.5?vec3(1.04,.9,.62):s<.63?vec3(1.03,.83,.74):s<.73?vec3(.82,.91,1.):s<.84?vec3(.86,.96,.8):vec3(1.07,1.06,1.05);}').replace('/*HVD*/','if(hA<2.5&&i.y>-.5&&i.y<.5&&hH>4.&&hq(vec2(i.x*5.+1.,hH*29.))>.8){tu=1.;dach=0.;a=vec2(.95,-.05);b=vec2(2.05,2.2);}');"),
 ("attribute vec3 aT;attribute vec3 aX;varying float hA,hB,hH;","attribute vec3 aT;attribute vec3 aX;flat varying float hA,hB,hH;"),
 (".replace('uniform float hA,hB,hH,hN;','varying float hA,hB,hH;uniform float hN;')",".replace('uniform float hA,hB,hH,hN;','flat varying float hA,hB,hH;uniform float hN;')"),
 (".35*smoothstep(.62,.85,hn(p*.8+9.))",".34*smoothstep(.52,.78,hn(p*.7+9.)*.45+hn(p*2.9)*.33+hn(p*11.)*.22)"),
])
# Uferlinie zwischen den vermessenen Punkten weich statt eckig: geht genau durch jeden Messpunkt und schwingt nie darüber hinaus
N('aare.js',[("const akI=(a,e,st)=>{const q=klem(e/st,0,a.length-1),i=Math.min(a.length-2,Math.floor(q)),f=q-i;return a[i]+(a[i+1]-a[i])*f};",
"const akT=a=>a.tg||(a.tg=a.map((v,i)=>{if(!i||i===a.length-1)return 0;const l=v-a[i-1],r=a[i+1]-v;return l*r<=0?0:2*l*r/(l+r)})),akI=(a,e,st)=>{const q=klem(e/st,0,a.length-1),i=Math.min(a.length-2,Math.floor(q)),f=q-i,A=a[i],B=a[i+1];if(A===B)return A;const t=akT(a),g=f*f,h=g*f;return A+(B-A)*(3*g-2*h)+t[i]*(h-2*g+f)+t[i+1]*(h-g)};")])
# Das Netz läuft mit dem Ufer mit: immer dieselben zwei Spalten liegen auf der Uferkante, die Spalten daneben verteilen sich weich. Vorher sprang die nächste Spalte und machte Zacken
N('r3.js',[("const u=aareUfer(d,s);let b=-1,m=1e9;for(let i=3;i<nx-3;i++){const q=Math.abs(COLX[i]-s*u);if(q<m){m=q;b=i}}if(m<3){X[b]=s*(u+.06);X[b-s]=s*(u-.3)}}",
"const u=aareUfer(d,s);let b=-1,m=1e9;for(let i=3;i<nx-3;i++){const q=Math.abs(COLX[i]-s*45.5);if(q<m){m=q;b=i}}const c=Math.abs(COLX[b]),ci=Math.abs(COLX[b-s]),Ra=Math.max(150,u+30);for(let i=b;i>=0&&i<nx&&Math.abs(COLX[i])<Ra;i+=s)X[i]=s*(u+.06+(Math.abs(COLX[i])-c)*(Ra-u-.06)/(Ra-c));for(let i=b-s;s*COLX[i]>15;i-=s)X[i]=s*(15+(s*COLX[i]-15)*(u-15.3)/(ci-15))}")])
N('rueck11.js',[("const NEU={L:[[91,'Fahrer am Berg","const NEU={L:[[92,'Hauswände und Aareufer','Häuser haben Türen, Läden, Sprossen und Einfassungen, jedes Haus in seinem Stil, die Altstadt von Aarau ist farbiger. Das Ufer der Aare und die Inselspitzen sind rund statt zackig.','oaarau',0],[91,'Fahrer am Berg")])
# Runde 93: Hilfe (hilfe11.js). Der alte Text zu «Motocross: Gas» beschrieb die Richtung verkehrt
N('index.html',[("nach vorn lehnen bremst. Nach hinten lehnen: Gas gibt es nur, solange du dich nach hinten lehnst","nach hinten lehnen bremst. Nach vorn lehnen: Gas gibt es nur, solange du dich nach vorn lehnst")])
N('menu10.js',[("// ---- Blättern: Kopf mit Zurück","window.ZEILE=zeile;\n// ---- Blättern: Kopf mit Zurück")])
open(P+'rueck11.js','a').write(D('hilfe11.js'))
N('rueck11.js',[("const NEU={L:[[92,'Hauswände","const NEU={L:[[93,'Hilfe neu','Zeigt mit Bild, wie du mit deiner Spielart und deiner Sportart fährst. Prüft, ob Bewegung und Mikrofon ankommen, und hat zu jedem Problem gleich den passenden Regler.','modus'],[92,'Hauswände")])
# Runde 94: Homespot und Pont Neuf direkt mit Strasse und Stadt verbunden (Abzweig in strecke11*, strfahrt11.js)
open(P+'rueck11.js','a').write(D('homezu11.js'))
N('rueck11.js',[("z.textContent=TUER.vw==='oaarau'?'Zurück nach Aarau':","z.textContent=TUER.vw==='ostrecke'?'Zurück auf den Dammweg':TUER.vw==='oaarau'?'Zurück nach Aarau':")],) if "z.textContent=TUER.vw==='oaarau'" in open(P+'rueck11.js').read() else N('offen.js',[("z.textContent=TUER.vw==='oaarau'?'Zurück nach Aarau':","z.textContent=TUER.vw==='ostrecke'?'Zurück auf den Dammweg':TUER.vw==='oaarau'?'Zurück nach Aarau':"),("TUER.von&&(TUER.vw==='oaarau'?","TUER.von&&(TUER.vw==='ostrecke'?WE==='aare':TUER.vw==='oaarau'?")])
N('rueck11.js',[("const NEU={L:[[93,'Hilfe neu","const NEU={L:[[94,'Direkt zum Homespot fahren','Von der Strasse nach Aarau zweigt der Dammweg ab, 1,2 km dem Kanal entlang bis zur Brücke. Aussteigen, surfen, wieder einsteigen. Vom Pont Neuf geht es zu Fuss nach Aarau.','ostrecke','osth'],[93,'Hilfe neu"),
 ("'Lenken wie mit dem Brett, nach vorn schneller,","'Zwischen Erlinsbach und Aarau zweigt der Dammweg zum Homespot ab. Der Knopf «Zum Homespot» biegt für dich ab.','Lenken wie mit dem Brett, nach vorn schneller,")])
# Runde 95: Laax im Sommer und im Winter am gleichen Ort
open(P+'rueck11.js','a').write(D('berg11.js'))
N('rueck11.js',[("const NEU={L:[[94,'Direkt zum","const NEU={L:[[95,'Laax im Sommer und im Winter','In der Pause wechselst du am gleichen Ort die Jahreszeit: vom Schnee auf den Bike-Trail und zurück. Dazu eine Bergkarte für beides, antippen und hinbeamen.','onagens',0],[94,'Direkt zum"),
 ("['Auto fahren',","['Laax: Sommer und Winter','In der Pause steht «Hier im Winter» oder «Im Sommer» mit dem nächsten Trail. Du landest an derselben Stelle des Bergs.','Auf der Karte von Laax öffnet «Sommer und Winter» die Bergkarte. Im Sommer tippst du auf einen Trail, im Winter auf jede Stelle.'],\n  ['Auto fahren',")])
# Runde 96: der ganze Berg in Laax im Sommer, frei mit dem Mountainbike
N('rueck11.js',[("zuEN(w,x,d){const q=this.T[w];return q?[q.E0-x/q.M,q.N0-(d-q.D0)/q.M]:w==='laax'?","zuEN(w,x,d){const q=this.T[w];return q?[q.E0-x/q.M,q.N0-(d-q.D0)/q.M]:w==='laax'||w==='osberg'?"),
 (" winter(E,N){const W=OW.laax;"," winter(E,N,wo='laax'){const W=OW[wo];"),("S=null;weltStart('laax');start(Math.max(0,EVENTS.findIndex(e=>!e.con&&!e.park&&!e.zeitO)))","S=null;weltStart(wo);start(Math.max(0,EVENTS.findIndex(e=>!e.con&&!e.park&&!e.zeitO)))"),
 ("toast('Winter: '+((W.zone(x,d)","toast((wo==='laax'?'Winter: ':'Sommer: ')+((W.zone(x,d)"),
 ("if(WE==='laax'){const t=this.trail(e[0],e[1]);this.sommer(t)}else this.winter(e[0],e[1])}","if(WE==='laax')this.winter(e[0],e[1],'osberg');else this.winter(e[0],e[1])}"),
 ("if(so)for(const w in this.T){const P=OW[w].P.filter","if(so)for(const q of SOMO.W)if(!q.w)L(q.P.map(wp),q.a>1?'rgba(70,74,80,.75)':q.a?'rgba(150,112,62,.55)':'rgba(224,196,140,.9)',q.a===3?3:q.a===1?1.1:1.8);\n  if(so)for(const w in this.T){const P=OW[w].P.filter"),
 ("t=this.trail(E,N);if(t.r>450)aus='Hier führt kein Trail durch';else{","t=this.trail(E,N);if(t.r>110){t=null;if(!OW.osberg.innen(x,d))aus='Ausserhalb des Gebiets';else this.txt='Freie Fahrt: '+((W.zone(x,d)||{}).name||'Laax')+' · '+W.planM(x,d)+' m'}else{"),
 ("this.jz?()=>this.sommer(t):()=>this.winter(E,N)","this.jz?t?()=>this.sommer(t):()=>this.winter(E,N,'osberg'):()=>this.winter(E,N)"),
 ("// Antippen: im Sommer der nächste Trail, im Winter jede Stelle","// Antippen: im Sommer ein Trail oder jede Stelle des Bergs, im Winter jede Stelle"),
 ("const t=this.trail(e[0],e[1]);this.bt=t.r<700?'Im Sommer: '+this.NAME[t.w]:'Nächster Sommertrail: '+this.NAME[t.w]","this.bt='Hier im Sommer'"),
 ("WE==='laax'||BERGJ.T[WE]){const b=E('button','','Sommer und Winter'","WE==='laax'||BERGJ.T[WE]||WELT==='osberg'||WE==='osberg'){const b=E('button','','Sommer und Winter'"),
 ("In der Pause steht «Hier im Winter» oder «Im Sommer» mit dem nächsten Trail. Du landest an derselben Stelle des Bergs.","In der Pause steht «Hier im Winter» oder «Hier im Sommer». Du landest an derselben Stelle des Bergs."),
 ("Im Sommer tippst du auf einen Trail, im Winter auf jede Stelle.'","Du kannst jede Stelle antippen, im Sommer auch einen der vier Trails.','Im Sommer fährst du mit dem Bike frei über den ganzen Berg, auf Alpwegen, Bergwegen oder quer über die Wiese. Kommst du langsam an einen Trail, steht unten ein Knopf, der dich hineinbringt. Mit den Gondeln geht es wieder hinauf.'"),
 ("const NEU={L:[[95,'Laax im","const NEU={L:[[96,'Ganz Laax im Sommer','Mit dem Bike frei über den ganzen Berg: Alpwege, Bergwege, Wald und Wiesen nach der Karte. Die vier Trails münden ein, Gondeln bringen dich hinauf.','osberg','osbc'],[95,'Laax im")])
open(P+'rueck11.js','a').write(D('sommerdaten11.js')+D('sommer11.js'))
N('parks.js',[("Mountainbike:['onever',","Mountainbike:['osberg','onever',")])
N('spots10.js',[("'onever','onagens','osegnes','orunca'],t:","'osberg','onever','onagens','osegnes','orunca'],t:")])
N('offen.js',[("osegnes:A,oaarau:A","osegnes:A,osberg:A,oaarau:A")])
N('rueck11.js',[("['laax','olaaxf','onever','onagens']","['laax','olaaxf','osberg','onever','onagens']")])
N('r3.js',[("const api={",D('r3sommer11.js')+"const api={"),("onagens|osegnes|oaarau|ostrecke)$/.test(WE)?1:0","onagens|osegnes|osberg|oaarau|ostrecke)$/.test(WE)?1:0"),("ostrecke:'strecke'}","ostrecke:'strecke',osberg:'laaxs'}"),
 ("vz=ort==='laax'?-1:1","vz=/^laaxs?$/.test(ort)?-1:1"),("R=ort==='laax'&&!grob?","R=/^laaxs?$/.test(ort)&&!grob?"),("for(const g of ort==='laax'?FERND:FERNA)","for(const g of /^laaxs?$/.test(ort)?FERND:FERNA)"),
 ("${ort==='laax'&&!grob?`vec3 um","${/^laaxs?$/.test(ort)&&!grob?`vec3 um"),("${O.so?FERNS:''}","${ort==='laaxs'?FERNSL:O.so?FERNS:''}"),("if(ort==='laax'){lage(0,0,0,0)","if(/^laaxs?$/.test(ort)){lage(0,0,0,0)"),
 ("if(ort!=='laax'){ULX.lauf=0;","{ULX.lauf=0;"),("umTex('laax-karte','laax',0","umTex('laax-karte',fernOrt(),0"),
 ("SN=C(['#eef3fa','#e6edf6'])[0];","SO=WE==='osberg',SNL=C(SO?['#6f4a3c','#5f5c5a','#7d5a46','#54504d']:['#eef3fa']);"),("E=[P(-a,-b),P(a,-b),P(a,b),P(-a,b)];let lo","E=[P(-a,-b),P(a,-b),P(a,b),P(-a,b)],SN=SNL[n%SNL.length];let lo"),("drin?OW.laax.Y(p[0],p[1],1)","drin?OW[SO?'osberg':'laax'].Y(p[0],p[1],1)"),
 ("dk=M('#2b3036',{roughness:.7}),sn=M('#f4f7fa',{roughness:.95}),ad=(bx","dk=M('#2b3036',{roughness:.7}),sn=M(o.so?'#7c8084':'#f4f7fa',{roughness:.95}),ad=(bx")])
N('r3.js',[("LX_BT='#a5a9ab',LX_SN='#f3f7fb',","LX_BT='#a5a9ab',"),("const LX_WS='#eceef0'","let LX_SN='#f3f7fb';const LX_WS='#eceef0'"),("return o.art==='csg'?csgHaus():nagensHaus()","{LX_SN=o.so?'#9a958c':'#f3f7fb';return o.art==='csg'?csgHaus():nagensHaus()}"),("sn=M('#f6f9fc',{roughness:.95})","sn=M(o.so?'#7f7a73':'#f6f9fc',{roughness:.95})",2)])
N('offen.js',[("W.surf||W.mx||typeof OBJ==='undefined')return;const L","W.surf||W.mx&&!W.frei||typeof OBJ==='undefined')return;const L"),("else if(o.t==='bergst'&&LHAUS[o.art]){const ro","else if(o.t==='bergst'&&LHAUS[o.art]){if(o.so)continue;const ro"),("   if(o.g>=2){const p=v(-22,2)","   if(o.so);else if(o.g>=2){const p=v(-22,2)")])
N('r3.js',[("const [n,ak]=key.split('|'),q=SERIE[key]={g:null};","const [n,ak0]=key.split('|'),ohneS=!!ak0&&/^s#/.test(ak0),ak=ohneS?ak0.slice(1):ak0,q=SERIE[key]={g:null};"),(":o.material.color,N=g.attributes.position.count,a=new Float32Array(N*3);for(let i=0;i<N;i++){a[i*3]=c.r;a[i*3+1]=c.g;a[i*3+2]=c.b}g.setAttribute('color',new T.BufferAttribute(a,3));if(/^Glas/",":ohneS&&/^Schnee/.test(o.material.name)?new T.Color('#57534e'):o.material.color,N=g.attributes.position.count,a=new Float32Array(N*3);for(let i=0;i<N;i++){a[i*3]=c.r;a[i*3+1]=c.g;a[i*3+2]=c.b}g.setAttribute('color',new T.BufferAttribute(a,3));if(/^Glas/"),("?10:STOFF(o.material.name)","?10:ohneS&&/^Schnee/.test(o.material.name)?3:STOFF(o.material.name)")])
N('offen.js',[("ro:-ro,f:g==='rundhaus'||g==='holzhaus'?'#ffffff':","ro:-ro,f:(o.so?'s':'')+(g==='rundhaus'||g==='holzhaus'?'#ffffff':"),("'#1d6fd6':'#2560a8'})[o.f||'#d8321e']||o.f,s:1});","'#1d6fd6':'#2560a8'})[o.f||'#d8321e']||o.f),s:1});")])
N('r3.js',[("o.schnee?'|schnee':o.v!==undefined?'|'+o.v:'')","o.schnee?'|schnee':/^s#/.test(o.f)?'|'+o.f:o.v!==undefined?'|'+o.v:'')"),("new T.Color(AKZ[na]?'#ffffff':o.f||'#ffffff')","new T.Color(AKZ[na]||/^s#/.test(o.f)?'#ffffff':o.f||'#ffffff')")])
# Runde 97: Ufer der Aare in Aarau (Schachen, Kraftwerk, Nordufer, Aareschulhaus). Bauplan von Aarau kopiert und umbenannt, damit Aarau selbst gleich bleibt
def um97(s):
    for a,b in (('AARI','UFRI'),('AAR.','UFR.'),('const AAR=','const UFR='),('oaarau','oufer'),('aarau11','ufer11')):
        assert a in s or a=='oaarau' or a=='aarau11' or a=='const AAR=',a;s=s.replace(a,b)
    return s
u=D('aarau11.js')
for a,b in (("const y=(x,d)=>{const r=yr(x,d);if(d<482","// Wasserspiegel nach dem Höhenmodell: ob dem Wehr 370,1 m, darunter 365,0 auf 364,4 m. Uferlinie weich: Anteil Wasser im Umkreis von 5 m (WF), ab der Hälfte liegt der Boden unter dem Spiegel\n const wl=(x,d)=>x<-968&&d>447?-9.78:-14.98-.6*klem((x+950)/850,0,1);let WF=null;const nass=(x,d)=>{if(!WF){if(!K)hol();let a=new Float32Array(NX*ND);for(let i=0;i<a.length;i++)a[i]=K[i]===4?1:0;for(let n=0;n<2;n++)for(const [st,N,sp] of [[1,NX,NX],[NX,ND,1]]){const b=new Float32Array(a.length),M=a.length/N;for(let l=0;l<M;l++){const o=sp===1?l:l*NX;for(let i=0;i<N;i++){let s=0;for(let k=-2;k<=2;k++)s+=a[o+st*klem(i+k,0,N-1)];b[o+st*i]=s/5}}a=b}WF=a}const u=klem((x-G[0])/2-.5,0,NX-1.001),v=klem((d-G[2])/2-.5,0,ND-1.001),i=Math.floor(u),j=Math.floor(v),p=u-i,q=v-j,o=j*NX+i;return(WF[o]*(1-p)+WF[o+1]*p)*(1-q)+(WF[o+NX]*(1-p)+WF[o+NX+1]*p)*q};\n // Durchgang unter dem Aareschulhaus: ebener Boden, an beiden Enden 9 m Übergang ins Gelände (geschätzt)\n const eben=(x,d,r)=>{const X=x+155.2,D=d-885,u=-X*.6659-D*.7461,v=X*.7461-D*.6659;if(u<-9||u>137.5||Math.abs(v)>5)return r;const t=glatt(Math.min((u+9)/9,(137.5-u)/9,1))*(1-glatt((Math.abs(v)-2.4)/2.6));return r+(-13.3-r)*t};\n const y=(x,d)=>{const r=eben(x,d,yr(x,d));if(x<1e4){const f=nass(x,d);if(f<.02||d<330&&x>-900)return r;const w=wl(x,d),t=glatt((f-.22)/.56);return Math.max(r,w+.5)*(1-t)+(w-1.5)*t}if(d<482"),("return{y,kl,P,","return{y,wl,nass,kl,P,")):
    assert u.count(a)==1,a;u=u.replace(a,b)
i=u.index('const AAR=');u=um97(u[i:])
open(P+'offen.js','a').write(D('uferdaten11.js')+'// ---- Bauplan von Aarau (aarau11.js), umbenannt für das Ufer der Aare\n'+u+D('ufer11.js'))
q=D('r3aarau11.js');i=q.index('// Pflaster der Altstadt');q=q[i:];i=q.index(' // Tor zur Betonoase');j=q.index(' const m=new T.Mesh(t.fertig(),BKUN)',i);q=q[:i]+q[j:]
for a,b in (('function pflaster(','function uferPflaster('),(' pflaster(A,Y,[-562,-128,140,470])',' uferPflaster(A,Y,[-1110,-128,170,950]);stegBau(A,Y)'),('function obererTurm(','function uferTurm('),('obererTurm(A,Y);','uferTurm(A,Y);'),('function aarauStadt(','function uferStadt('),('INNEN11.aarau11=aarauStadt','INNEN11.ufer11=uferStadt'),("const fl=x<-150&&d>420,y=fl?-15.35:","const fl=d>330||x<-900,y=fl?UFR.wl(x+2,d+2):"),("if(AAR.kl(x+a,d+b)===4)k++;if(!k)continue;","if(AAR.kl(x+a,d+b)===4||AAR.nass(x+a,d+b)>.06)k++;if(!k)continue;"),("h.n!==AARI.turm)","h.n!==AARI.turm&&!h.kw)"),('Y=(x,d)=>W.Y(x,d);const A','Y=(x,d)=>W.Y(x,d,4);const A')):
    assert q.count(a)==1,a;q=q.replace(a,b)
i=q.index(' {const Z=GL.filter');j=q.index('\n',i);q=um97(q[:i]+q[j+1:])
N('r3.js',[("const api={",D('r3ufer11.js')+q+"const api={"),("OFFEN.grob=W.ramp||W.unten?1:0;","OFFEN.grob=W.ramp||W.unten||W.stege11?1:0;"),("if(LI&&WE==='oaarau')for(const q of AAR.T)","if(LI&&(WE==='oaarau'||WE==='oufer'))for(const q of WE==='oufer'?UFR.T:AAR.T)"),("||UNT.loch(Q[i],Q[i+1]))continue;feld(","||(WE==='oufer'?UFS.deck(Q[i][0],Q[i][1],-.2):UNT.loch(Q[i],Q[i+1])))continue;feld("),("|osegnes|osberg|oaarau|ostrecke)$/.test(WE)?1:0","|osegnes|osberg|oaarau|oufer|ostrecke)$/.test(WE)?1:0"),("osberg:'laaxs'}","osberg:'laaxs',oufer:'aaraustadt'}")])
N('parks.js',[("'obeton','oaarau','oerli',","'obeton','oaarau','oufer','oerli',")])
N('spots10.js',[("w:['obeton','oaarau','aare',","w:['obeton','oaarau','oufer','aare',")])
N('offen.js',[("osberg:A,oaarau:A","osberg:A,oaarau:A,oufer:A"),("WE==='obeton'||WE==='aare':","WE==='obeton'||WE==='aare'||WE==='oufer':")])
N('rueck11.js',[("['aare','obeton','oaarau','oerli']","['aare','obeton','oaarau','oufer','oerli']"),("const NEU={L:[[96,'Ganz Laax","const NEU={L:[[97,'Beide Ufer der Aare','Vom Schachen über Insel und Kraftwerk ans Nordufer, durch den 128 Meter langen Durchgang unter dem Aareschulhaus und über den Pont Neuf in die Altstadt.','oufer','oufk'],[96,'Ganz Laax")])
N('offen.js',[("OFFEN.W.tueren.find(q=>q.w===w);","OFFEN.W.tueren.filter(q=>q.w===w).sort((a,b)=>Math.hypot(a.x-O.px,a.d-O.pd)-Math.hypot(b.x-O.px,b.d-O.pd))[0];")])
# Runde 98: Menschengrösse (Nero 01.01.2027, 13:12). Der Fahrer stand 1,25-mal zu gross in der Welt (2,27 m mit Mütze), dazu waren Bretter bis 1,27-mal zu lang. Jetzt 1,8 m mit Mütze, Snowboard 1,56 m, Skateboard 0,92 m, Wakeboard 1,43 m. Der Fuchs bleibt, wie er war
N('r3.js',[(" foxG.scale.setScalar(1.25);"," foxG.scale.setScalar(1);"),("g.scale.set(q.b,1,q.l);","{const z=g.userData.gr||[1,1,1];g.scale.set(q.b*z[0],z[1],q.l*z[2])}"),("-S.y)/1.25,-q.x/1.25)","-S.y)/foxG.scale.x,-q.x/foxG.scale.x)"),
 ("const mm=!st.fig;P.mensch.g.visible=mm;","const mm=!st.fig;{const z=mm?1:1.25;if(foxG.scale.x!==z)foxG.scale.setScalar(z)}P.mensch.g.visible=mm;"),
 ("foxG.position.set(0,last.gr+hv+(SK?","foxG.position.set(0,last.gr+hv-(SK&&!WA()&&bt===1&&!st.fig&&!(typeof BMX!=='undefined'&&BMX.an())&&!(OFFEN.an&&OFFEN.W.mx)&&!S.zuFuss&&!S.lift?.053:0)+(SK?"),
 ("{let e=0;inDerNaehe(R.d-6,o=>{if(o.t==='baum'","if(di>0&&!st.fig){di*=.87;ho*=.9}\n {let e=0;inDerNaehe(R.d-6,o=>{if(o.t==='baum'")])
N('mensch.js',[("const STAND_=st=>st.brett?[.27,.31]:an_===2?(surf.visible?[.24,.38]:[.35,.35]):[.34,.34];","const STAND_=st=>st.brett?[.27,.31]:an_===2?(surf.visible?[.24,.38]:[.29,.29]):[.269,.269];\n // Masse in echt: Länge, Breite. Schuhe und Bindungen bleiben so gross wie die Füsse\n for(const [b,x,z,f] of [[brett,.82,.79,.9],[wake,.75,.83,.94],[surf,.88,1,1]]){b.userData.gr=[x,1,z];b.scale.set(x,1,z);for(const c of b.children)if(c.isGroup)c.scale.set(f/x,f<1?.95:1,f/z)}"),
 ("Indy:[zB,.27,.08],Stalefish:[zB,-.27,.1],Mute:[zF,.27,-.08],Melon:[zF,-.27,-.08],Method:[zF,-.28,.02],Nosegrab:[zF,.03,-.93],Tailgrab:[zB,.03,.93]}[G]||[zB,.27,.08]","Indy:[zB,.22,.07],Stalefish:[zB,-.22,.09],Mute:[zF,.22,-.07],Melon:[zF,-.22,-.07],Method:[zF,-.23,.02],Nosegrab:[zF,.03,st.brett?-.5:-.73],Tailgrab:[zB,.03,st.brett?.5:.73]}[G]||[zB,.22,.07]"),("Math.abs(w[2])>.5?","Math.abs(w[2])>.45?"),
 ("skate.userData.rad.push(r,l)}}}","skate.userData.rad.push(r,l)}}skate.userData.gr=[.72,.72,.72];skate.scale.setScalar(.72);skate.position.y=.0392}"),("B.position.set(0,bf?-.03-.06*lift:0,0)","B.position.set(0,(hov?0:.0392)+(bf?-.03-.06*lift:0),0)")])
N('rueck11.js',[("const NEU={L:[[97,'Beide Ufer","const NEU={L:[[98,'Fahrer in echter Grösse','Der Fahrer war einen Viertel zu gross. Jetzt ist er so gross wie die Leute neben ihm, und Snowboard, Skateboard und Wakeboard haben echte Längen.','obeton',0],[97,'Beide Ufer")])
# Runde 99: leichter fürs Handy. Gemessen: das ferne Land wurde doppelt gezeichnet (durchsichtig und zweiseitig), ferne Bodenstücke in voller Feinheit, Stadtteile in vielen kleinen Netzen
N('r3.js',[("const api={",D('r3leicht11.js')+"const api={leicht:leichtInfo,"),("roughness:1,transparent:true,side:T.DoubleSide}),'fern');","roughness:1,transparent:true,side:T.DoubleSide,forceSinglePass:true}),'fern');"),
 ("function zeig(){if(SLB.m)","function zeig(){try{leichtBoden();leichtSchatten()}catch(e){if(!LEICHT.f){LEICHT.f=1;console.error('Leicht',e)}}if(SLB.m)"),
 ("if(INNEN11[o.t])return INNEN11[o.t](o);","if(INNEN11[o.t]){const g=INNEN11[o.t](o),L=[];if(g&&g.traverse&&LEICHT.an)g.traverse(c=>{if(c.children.length>60)L.push(c)});for(const c of L)grobBund(c);return g}")])
N('rueck11.js',[("const NEU={L:[[98,'Fahrer","const NEU={L:[[99,'Leichter fürs Handy','Fernes Land und Strassenzüge brauchen weniger Rechenarbeit, am meisten in Laax. Das Bild bleibt gleich.','oufer','oufk'],[98,'Fahrer")])
# Runde 100: Fahrer aus weniger Einzelteilen. Schuhe, Achsen, Bindungen und Locken je Stoff in einem Netz; der Stoff bleibt derselbe, Farbwechsel wirken weiter
N('mensch.js',[("export function menschBau(T,fill){",D('teil11.js')+"export function menschBau(T,fill){"),
 ("st,-.108,.112,0,.06)}}","st,-.108,.112,0,.06);teilBund(T,b)}}"),
 ("skate.userData.rad.push(r,l)}}skate.userData.gr","skate.userData.rad.push(r,l)}teilBund(T,a,skate.userData.rad)}skate.userData.gr"),
 ("   (brett.userData.sh=brett.userData.sh||[]).push(b.children","   teilBund(T,b);(brett.userData.sh=brett.userData.sh||[]).push(b.children"),
 ("  for(let i=0;i<8;i++){const w=2.0+i*.33;const h=add(","  {const vor=new Set();for(let i=0;i<8;i++){const w=2.0+i*.33;const h=add("),
 ("h.rotation.set(-.2*Math.sin(w),0,.2*Math.cos(w))}","h.rotation.set(-.2*Math.sin(w),0,.2*Math.cos(w));vor.add(h)}const el=[...vor][0].parent;teilBund(T,el,el.children.filter(c=>!vor.has(c)))}")])
N('rueck11.js',[("const NEU={L:[[99,'Leichter","const NEU={L:[[100,'Das Brett liegt auf dem Schnee','Seit der neuen Grösse steckten Snowboard und Ski fast ganz im Schnee, das ist behoben. Dazu braucht das Spiel nochmals weniger Rechenarbeit, am meisten am Pont Neuf.','laax',0],[99,'Leichter")])
# Seit Runde 98 lag das Snowboard zu tief: Der Fahrer wurde kleiner, die Einsinktiefe blieb. Jetzt liegt der Belag knapp im Schnee, im Tiefschnee etwas mehr
N('r3.js',[(";last.tief=(last.tief||0)+(ti-(last.tief||0))","-(SK||S.air||S.grind||S.ramp||st.fig||S.zuFuss||S.lift||S.fall?0:.05+.4*(.03*dr+pu*.06));last.tief=(last.tief||0)+(ti-(last.tief||0))"),("P.tief=last.tief}","P.tief=Math.max(.02,last.tief+(last.tief<.03?.05:0))}")])
#ENDE
# ---- Stand in allen Dateien, dann die Liste für ohne Netz
a,b=[quote(x,safe="!'()*-._~").replace("'","%27") for x in (ALT,STAND)]
for n in os.listdir(P):
    if n.endswith('.js') and n!='three.module.min.js':
        s=open(P+n).read();t=s.replace(ALT,STAND).replace(a,b)
        if t!=s:open(P+n,'w').write(t)
open(P+'fassung.json','w').write(json.dumps({'s':STAND},ensure_ascii=False)+'\n')
L=sorted(os.path.relpath(os.path.join(d,f),P) for d,_,F in os.walk(P) for f in F if f not in('sw.js','fassung.json') and os.path.basename(d)!='rap')
s=open(R+'entwicklung/v10/sw10.js').read().replace("/*STAND*/''",json.dumps(STAND,ensure_ascii=False)).replace('/*DATEIEN*/[]',json.dumps(L)).replace("'kf10-","'kf11-");open(P+'sw.js','w').write(s)
assert ALT not in open(P+'index.html').read()
print('V11 gebaut:',STAND)

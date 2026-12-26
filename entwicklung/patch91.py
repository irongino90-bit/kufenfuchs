import re,shutil
Q='/home/claude/kufenfuchs/kantenfuchs9/';P='/home/claude/kufenfuchs/kantenfuchs91/'
def F(n,L):
    s=open(Q+n).read()
    for a,b,*c in L:
        k=s.count(a);m=c[0] if c else 1;assert (k==m if m else k>0),(n,k,a[:90]);s=s.replace(a,b)
    open(P+n,'w').write(s)
F('berg.js',[
 ("const PIPE={x:-104,a:3070,b:3430,R:11,flach:4.4,tief:6.2};","// Halfpipes: die grosse beginnt direkt unter der Mittelstation (Wunsch Nero: gleicher Ort wie im Skigebiet) und seit V9.1 eine weiter oben auf dem Firn. PIPE ist immer die, bei der man gerade ist\nlet PIPES=[{x:-76,a:2962,b:3322,R:11,flach:4.4,tief:7},{x:70,a:1010,b:1330,R:11,flach:4.4,tief:6}],PIPE=PIPES[0];\nconst pipeBei=d=>{let q=PIPES[0],m=1e9;for(const p of PIPES){const w=Math.max(p.a-d,d-p.b,0);if(w<m){m=w;q=p}}return q};"),
 ("function pipeY(x,d){const u=Math.abs(x-PIPE.x);if(d<PIPE.a||d>PIPE.b||u>=PIPE.R)return 0;const e","function pipeY(x,d){let PIPE=null;for(const p of PIPES)if(d>=p.a&&d<=p.b&&Math.abs(x-p.x)<p.R)PIPE=p;if(!PIPE)return 0;const u=Math.abs(x-PIPE.x),e"),
 ("tisch('m',-104,3490,7.5);tisch('m',-104,3490+70+VNOM*6.6,7.5);for(let i=0;i<4;i++)welle(-104,","tisch('m',-86,3490,7.5);tisch('m',-86,3490+70+VNOM*6.6,7.5);for(let i=0;i<4;i++)welle(-86,"),
 ("O({t:'kanone',x:i%2?112:-80,","O({t:'kanone',x:i%2?112:-104,"),("O({t:'fahne',x:i%2?108:-72,","O({t:'fahne',x:i%2?108:-97,"),
 ("sub:'Halfpipe unter der Mittelstation,","sub:'Halfpipe direkt unter der Mittelstation,"),
 (" spalte(-72,700,34);"," frei.push([70,985,1350,17]);\n spalte(-72,700,34);"),
])
F('stadt.js',[("pipe:Object.assign({},PIPE)}","pipes:PIPES}"),("pipe:{x:-43,a:1500,b:1800,R:11,flach:4.4,tief:4.6}}","pipes:[{x:-43,a:1500,b:1800,R:11,flach:4.4,tief:4.6}]}"),("Object.assign(PIPE,W.pipe);","PIPES=W.pipes;PIPE=PIPES[0];")])
F('spiel.js',[
 ("// Kantenfuchs 9:","// Kantenfuchs 9.1:"),
 ("'Hardflip':{r:1","'Hardflip':{r:1",0) if 0 else ("Hardflip:{r:1,s:-.5,p:130},","Hardflip:{r:1,s:-.5,p:130},'Pop Shove-it':{r:0,s:.5,p:70},'360 Shove-it':{r:0,s:1,p:125},"),
 ("function brettFlip(){const s=S,p=whipDeg(),l=s.lean,n=p>9","function brettFlip(nn,D){const s=S,p=whipDeg(),l=s.lean,n=nn?nn:p>9"),
 ("s.bf={n:n,t:0,D:.5,m:1}","s.bf={n:n,t:0,D:D||.5,m:1}"),
 ("localStorage.getItem('kf9_save')||","localStorage.getItem('kf91_save')||localStorage.getItem('kf9_save')||"),("setItem('kf9_save'","setItem('kf91_save'"),
 ("Math.abs(s.x-PIPE.x)<PIPE.R+1&&s.d>PIPE.a+10","Math.abs(s.x-(PIPE=pipeBei(s.d)).x)<PIPE.R+1&&s.d>PIPE.a+10"),
 ("function upd(dt){const s=S;","function upd(dt){const s=S;PIPE=pipeBei(s.d);"),
 (" {id:'s3',name:'Butterwellen'"," {id:'s16',name:'Firnpipe',t:'Zwei Sprünge über die Kante, hoch oben',a:965,b:1345,x:70,ok:s=>s.log.filter(l=>l.from==='pipe').length>=2},\n {id:'s3',name:'Butterwellen'"),
 # Whip auf dem Skateboard in beide Richtungen
 ("a:3030,b:3445,x:-104","a:2946,b:3338,x:-76",2),
 ("function whip(st){const s=S;","function whip(st,vor){const s=S;"),
 ("s.sprung='Whip-Ollie';s.whCd=.8;sfx('boost')","s.sprung=SK?(vor?'Nollie':'Ollie'):'Whip-Ollie';s.whCd=.8;sfx(SK?'pop':'boost')"),
 ("if(CFG.whip&&!CFG.press&&kk&&!s.pop&&!s.air){const q=whipDeg();","if(CFG.whip&&!CFG.press&&kk&&!s.pop&&!s.air){const q=SK?-Math.abs(whipDeg()):whipDeg();"),
 ("&&(s.wh||whipDeg()<-9)&&","&&(s.wh||(SK?-Math.abs(whipDeg()):whipDeg())<-(SK?7.5:9))&&"),
 ("{const q=whipDeg();if(!s.wh)s.wh={t:0,p:0};","{const w0=whipDeg(),q=SK?-Math.abs(w0):w0;if(!s.wh)s.wh={t:0,p:0,v:w0>0};"),
 ("if(s.wh.p<-11)whip(-s.wh.p);","if(s.wh.p<-(SK?9:11))whip(-s.wh.p,s.wh.v);"),
 ("hebAb('jump',4*FR().pop);\n  s.sprung=pd>8","hebAb('jump',(SK?4.5:4)*FR().pop);if(SK)sfx('pop');\n  s.sprung=pd>8"),
 ("if(!name.length&&T>1.1){","if(!name.length&&SK&&s.from==='jump'){name.push(s.sprung||'Ollie');p+=s.echt?60:15}\n if(!name.length&&T>1.1){"),
 ("s.sprung='';s.dreh=0;s.abD=s.d;","s.sprung='';s.echt=false;s.dreh=0;s.abD=s.d;"),
])
F('index.html',[
 ("Kantenfuchs 9","Kantenfuchs 9.1",2),
 ("kf9_","kf91_",0),
 ("localStorage.getItem('kf91_'+k)||","localStorage.getItem('kf91_'+k)||localStorage.getItem('kf9_'+k)||"),
 ("localStorage.getItem('kf91_welt')==='stadt'","(localStorage.getItem('kf91_welt')||localStorage.getItem('kf9_welt'))==='stadt'"),
 ('V9 · 26.12. 08:30','V9.1 · 26.12. 12:30'),
 ("['berg.js','stadt.js','spiel.js']","['berg.js','stadt.js','spiel.js','ruf.js','sinn.js','karte.js']"),
 (" ruf:{l:'Ausrichten auf Zuruf'"," // Echte Bewegungen: 0 aus, 1 Flick in der Luft und wirklich fliegendes Brett, 2 zusätzlich ein Schlag aufs Tail\n echt:{l:'Echte Ollies und Flips',v:[['an',1],['an, auch Schlag aufs Tail',2],['aus',0]]},\n ruf:{l:'Ausrichten auf Zuruf'"),
 # Karte
 ("schrift(s.zone.name,W/2,H*.17,30*k,'#fff','center');schrift(hoeheM(s.zone.a)+' m ü. M.',W/2,H*.17+26*k","schrift(s.zone.name,W/2,H*.27,30*k,'#fff','center');schrift(hoeheM(s.zone.a)+' m ü. M.',W/2,H*.27+26*k"),
 ("<button class=\"sec\" id=\"tohelp\">","<button class=\"sec\" id=\"tokarte\">Karte</button><button class=\"sec\" id=\"tohelp\">"),
 ("<button class=\"sec\" id=\"recal\">","<button class=\"sec\" id=\"tokarte2\">Karte</button><button class=\"sec\" id=\"recal\">"),
 ("<div class=\"ov\" id=\"help\">","<div class=\"ov\" id=\"kartem\"><h2>Karte</h2><canvas id=\"kc\" style=\"border-radius:12px;flex:none\"></canvas><p>Tippe auf eine Stelle, dann startest du dort.</p><div class=\"row\" id=\"kpipes\"></div></div>\n<div class=\"ov\" id=\"help\">"),
 ("'help','stat','spot'])","'help','stat','spot','kartem'])"),("spot:'spotback'}","spot:'spotback',kartem:'kback'}"),
 ("$('tohelp').onclick=","$('tokarte').onclick=()=>karteAuf('menu');$('tokarte2').onclick=()=>karteAuf('pausem');$('kc').onclick=e=>startBei(e.offsetX/KARTEN.w*BERG.len,(e.offsetY/KARTEN.h*2-1)*BERG.rand);$('tohelp').onclick="),
 ("  if(s.E.med)schrift(String(s.score),18*k,26*k,24*k)}","  if(s.E.med)schrift(String(s.score),18*k,(CFG.kart?58:26)*k,24*k);if(CFG.kart&&typeof miniKarte==='function'){karteDaten();bergBand(k);miniKarte(k)}if(typeof kompass==='function')kompass(k)}"),
 (" // Rail: Faktor auf Reichweite"," kart:{l:'Karte beim Fahren',v:[['an',1],['aus',0]]},\n ziel:{l:'Kompass',v:[['Halfpipe','pipe'],['Kicker','kick'],['Rails','rail'],['aus, einfach Freeride',0]]},\n // Rail: Faktor auf Reichweite"),
 ("'graf','snd','mus']","'graf','kart','ziel','snd','mus']"),("DESC={graf:","DESC={kart:'Oben der ganze Berg mit deinem Platz, links die Umgebung. Nur im Freeride und auf der langen Line.',ziel:'Der Pfeil oben zeigt, wo das Ziel liegt und wie weit es noch ist.',graf:"),
 ("<b>Halfpipe:</b> links im Terrassenpark.","<b>Halfpipe:</b> die grosse beginnt links unter der Mittelstation, die Firnpipe liegt oben rechts am Berg. Der Kompass oben zeigt den Weg, das Ziel wählst du auf der Karte."),
 (" const b=document.createElement('button');b.className='sec';\n const lab"," const b=document.createElement('button');b.className='sec';b.id='opt_'+k;\n const lab"),
 ("['jump','sens','jolt']","['echt','jump','sens','jolt']"),
 ("ruf:'Einen Vokal lang ziehen, zum Beispiel Ausriiichten. So, wie das Brett dann steht, ist geradeaus.'","echt:'In der Luft kurz und schnell zur Seite rucken gibt einen Kick- oder Heelflip, kurz drehen einen Shove-it. Hebt das Brett wirklich ab, springt er mit. Schlag aufs Tail nur ohne Rolle.',ruf:'Einfach Ausrichten sagen, normal gesprochen. Klappt es bei dir nicht, unten dreimal vorsprechen.'"),
 # Klatschen: ein Zischlaut hält an, ein Klatschen ist sofort vorbei
 ("if(pendClap&&t-pendClap>=110){if(","pendE=Math.max(pendE,pendClap?e:0);if(!pendClap)pendE=0;if(pendClap&&t-pendClap>=110){if(e>pendE-.07&&e>micThr||RUF.an&&RUF.U.filter(u=>u.lo>.05&&u.lo>u.hi).length>4||"),
 ("rufPk=0;const rufY","rufPk=0,pendE=0,rufB=0;const rufY"),
 ("if(CFG.ruf&&rufT>500&&t-rufZ>1800&&mode==='play'){rufZ=t;rufT=0;calibrate();sfx('star')}}","const wo=(CFG.ruf||RUF.lern)&&rufHoer(fbuf,dtR,AC.sampleRate);if(RUF.meld){rufText(RUF.meld);RUF.meld=''}\n    if(CFG.ruf&&(rufT>420||wo)&&t-rufZ>1500&&mode==='play'){rufZ=t;rufT=0;calibrate();sfx('star')}}"),
 (" prevAlpha=e.alpha;haveYaw=true;"," if(prevAlpha!==null){let q=e.alpha-prevAlpha;q-=Math.round(q/360)*360;sinnOri(q,performance.now())}prevAlpha=e.alpha;haveYaw=true;") if 0 else ("yaw+=dA}","yaw+=dA;sinnOri(dA,performance.now())}"),
 ("function onMot(e){\n","function onMot(e){\n sinnMot(e,performance.now());\n"),
 (" else if(k==='kick'){"," else if(k==='pop'){thump(2400,.05,.5);thump(500,.09,.4)}\n else if(k==='kick'){"),
 ("rs();\nfunction psi()","{const b=document.createElement('button'),r=document.createElement('div'),z=document.createElement('span');b.className='sec';r.className='opt';b.textContent='Ruf vorsprechen';z.id='ruft';z.textContent=RUF.V.length?'Dein Ruf ist gelernt. Antippen, um ihn neu zu lernen.':'Antippen, dann dreimal Ausrichten sagen, jedes Mal mit kurzer Pause.';b.onclick=async()=>{await perms();RUF.lern=[];rufText(analyser?'Jetzt sagen: Ausrichten. Dreimal, mit kurzer Pause.':'Kein Mikrofon. Bitte in Safari erlauben.')};r.appendChild(b);r.appendChild(z);GEL.ruf.appendChild(r)}\nfunction rufText(t){$('ruft').textContent=t}\nrs();\nfunction psi()"),
 ("$('setback').onclick=()=>show(setFrom)","$('setback').onclick=()=>{RUF.lern=null;show(setFrom)}"),
 ("<b>Ausrichten:</b> Brett gerade stellen und lang rufen, zum Beispiel «Ausriiichten». Der gelbe Ring unten rechts füllt sich, dann ist diese Richtung geradeaus.","<b>Ausrichten:</b> Brett gerade stellen und «Ausrichten» sagen. Diese Richtung ist dann geradeaus. Klappt es bei dir nicht, unter Einstellungen, Brett-Drehung den Ruf dreimal vorsprechen."),
 ("<p><b>Danach:</b> Grab, dann Backflip","<p><b>Ohne Klatschen, mit dem Brett:</b> am Boden kurz kippen und zurück gibt einen Ollie. In der Luft ein schneller Ruck zur Seite einen Kickflip oder Heelflip, ein kurzer Dreh einen Shove-it, beides zusammen einen Varial Flip. Je schneller der Ruck, desto schneller dreht das Brett.</p>\n<p><b>Danach:</b> Grab, dann Backflip"),
 ("return {th:th,bf:","return {th:th,oll:s.air&&s.from==='jump'?s.airT:-1,vor:s.sprung==='Nollie',bf:"),
])
F('mensch.js',[
 ("import {oberfl} from './optik.js';","import {oberfl} from './optik.js';\nimport {wort,zeichen,HOCH,MINT,DUNKEL,PETROL} from './logo.js';"),
 ("x.fillText(unten?'NORD':'NORD',512,134);","const B=unten?640:335;wort(x,512-B/2,128-B*HOCH/2,B,unten?DUNKEL:'#ffffff',unten?PETROL:MINT);"),
 ("x.font='900 72px system-ui,sans-serif';x.textAlign='center';x.fillText('KANTE',512,236);","wort(x,512-215,150,430,'#ffffff',MINT);"),
 ("x.fillStyle='#c98a1e';x.fillRect(500,0,7,256);","x.fillStyle='#c98a1e';x.fillRect(420,0,6,256);wort(x,455,128-120*HOCH/2,120,'rgba(255,255,255,.85)',MINT);"),
 ("x.fillText('STROMER',512,192)","x.fillText('STROMER',512,180);wort(x,512-62,216,124,'#f0e1c8',MINT)"),
 (" const brett=new T.Group();g.add(brett);{"," // LABOR9 auf Rücken, Brust, Rucksack und Mütze\n const druck=(W,f,s)=>{const c=document.createElement('canvas');c.width=512;c.height=96;wort(c.getContext('2d'),6,1,500,f,s);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return new T.MeshStandardMaterial({map:t,transparent:true,roughness:.8,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3,side:T.DoubleSide})};\n {const hell=druck(0,'#ffffff',MINT),dunkel=druck(0,DUNKEL,PETROL),bogen=(m,rx,rz,y,B,mitte)=>{const w=B/((rx+rz)/2),o=new T.Mesh(new T.CylinderGeometry(1,1,B*96/512,20,1,true,mitte-w/2,w),m);o.scale.set(rx,1,rz);o.position.set(-.02,y,0);ruecken.add(o);return o};\n  const a=bogen(hell,.226,.286,.36,.34,Math.PI*1.5),b=bogen(hell,.232,.29,.235,.15,Math.PI*.5+.55),c=bogen(dunkel,.222,.285,.4,.15,Math.PI*.5+.5),d=new T.Mesh(new T.PlaneGeometry(.17,.17*96/512),hell);d.position.set(-.318,.24,0);d.rotation.y=-Math.PI/2;ruecken.add(d);kleider.push(k=>{a.visible=b.visible=!!k;c.visible=d.visible=!k});\n  const z=document.createElement('canvas');z.width=128;z.height=138;zeichen(z.getContext('2d'),0,0,138,DUNKEL,'#ffffff',MINT);const t=new T.CanvasTexture(z);t.colorSpace=T.SRGBColorSpace;const e=new T.Mesh(new T.PlaneGeometry(.05,.054),new T.MeshStandardMaterial({map:t,roughness:.8}));e.position.set(.146,.068,0);e.rotation.set(0,Math.PI/2,0);kopf.add(e)}\n const brett=new T.Group();g.add(brett);{"),
 ("b=V(-.04,.29+(st.hebe||0),","b=V(-.04,.29+(st.hebe||0)+((z<0?st.hebeV:st.hebeH)||0),"),
 ("else B.rotation.z=-edge*(hov?.3:.16)*Math.cos(st.th);","else B.rotation.z=-edge*(hov?.3:.16)*Math.cos(st.th);\n  // Ollie: das Tail knallt, die Nase steigt, der vordere Fuss zieht das Brett gerade. Beim Nollie umgekehrt\n  st.hebeV=st.hebeH=0;if(!hov&&S.air&&st.oll>=0&&st.oll<.5){const q=st.oll/.5,k=Math.sin(Math.PI*Math.pow(q,.55)),rv=(Math.cos(st.th)<0?-1:1)*(st.vor?-1:1);B.rotation.x+=rv*.62*k;B.position.y+=.05*k;const vo=.2*k,hi=.02*k;st.hebeV=rv>0?vo:hi;st.hebeH=rv>0?hi:vo}"),
 (".148+st.hebe+(hov?-.012:0),z*.35)",".148+st.hebe+(z<0?st.hebeV:st.hebeH)+(hov?-.012:0),z*.35)"),
 ("b.rotation.set(0,z<0?.32:-.06,-lift*.25)","b.rotation.set(0,z<0?.32:-.06,-lift*.25-(z<0?st.hebeV:st.hebeH)*1.2)"),
])
F('stadtbild.js',[
 ("import {mergeGeometries}","import {schildGeo,schildMat,wort,HOCH,MINT,DUNKEL,PETROL} from './logo.js';\nimport {mergeGeometries}"),
 (" const PUTZ="," // Schild an einer Wand; sd = Seite der Strasse, auf der das Haus steht\n const tafel=(B,k,x,y,d,sd,b,h)=>{B.add(box(.12,h+.16,b+.16),dunkel,x+sd*.04,y,-d);B.add(schildGeo(k,b,h),schildMat(),x-sd*.04,y,-d,0,-sd*Math.PI/2,0)};\n const PUTZ="),
 ("B.add(box(.3,.16,.8),LS,x0-sd*.4,bergY(x0,d)+4.75,-d)}return}","B.add(box(.3,.16,.8),LS,x0-sd*.4,bergY(x0,d)+4.75,-d)}tafel(B,o.k,x0-sd*.12,yo-1.1,o.d,sd,Math.min(o.b*.8,9),1.5);return}"),
 ("   if(r()<.5){const y=yv+4.3;B.add(box(1.3,.08,.08),dunkel,x0-sd*.7,y+.5,-(o.d+1));B.add(zyl(.5,.5,.12,20),MM.farbe[o.k%4],x0-sd*.9,y-.1,-(o.d+1),Math.PI/2)}}","   {const y=yv+4.6,d=o.d+o.b*.3;B.add(box(2.9,.1,.1),dunkel,x0-sd*1.4,y+.5,-d);B.add(box(2.7,.74,.1),dunkel,x0-sd*1.45,y,-d);for(const q of [1,-1])B.add(schildGeo(o.k+1,2.6,.64),schildMat(),x0-sd*1.45,y,-d+q*.06,0,q>0?0:Math.PI,0)}}"),
 ("  if(o.z===1){// Erdgeschoss","  {const yb=yv+(o.z===1?4.05:o.z===0?3.4:o.h-.7),b=Math.min(o.b*.62,o.z===4?9:o.z===1?4.6:5.2);tafel(B,o.k,x0-sd*.1,yb,o.d+(o.z===0?o.b*.12:0),sd,b,b/(o.z===4?5:6))}\n  if(o.z===1){// Erdgeschoss"),
 ("'Winter ab Station 1','#5f8fc4','#ffffff','#174a92']][k%6]","'Winter ab Station 1','#5f8fc4','#ffffff','#174a92'],['LABOR9','labor9.ch',DUNKEL,'#ffffff',MINT],['LABOR9','labor9.ch',MINT,DUNKEL,PETROL]][k%8]"),
 ("const plM=k=>PL[k%6]||(PL[k%6]=","const plM=k0=>{const k=k0%3===0?6+k0/3%2:k0%6;return PL[k]||(PL[k]="),
 ("m.userData.uv=1;return m})());\n function plakat","m.userData.uv=1;return m})())};\n function plakat"),
 ("x.fillText(D[0],54,200);","if(D[0]==='LABOR9')wort(x,58,120,560,D[3],D[4]===MINT?MINT:PETROL);else x.fillText(D[0],54,200);"),
 ("if(k%3===0){x.beginPath();x.moveTo(420,512)","if(k>5){x.globalAlpha=.16;wort(x,330,60,1500,D[3],D[4]);x.globalAlpha=1}else if(k%3===0){x.beginPath();x.moveTo(420,512)"),
 ("B.add(box(.18,2.6,.18),MM.stahl,o.x+dr+s*1.2,y,-o.d+e*(L/2-.06))}}","B.add(box(.18,2.6,.18),MM.stahl,o.x+dr+s*1.2,y,-o.d+e*(L/2-.06));if(j%2===0)tafel(B,o.k+j,o.x+dr-Math.sign(o.x)*1.36,y+.35,o.d,Math.sign(o.x),5.4,.9)}}"),
])
F('optik.js',[
 ("groesse(w,h){w=","groesse(w,h,sm=4){w="),("if(this.w===w&&this.h===h)return;","if(this.w===w&&this.h===h&&this.sm===sm)return;this.sm=sm;"),("Object.assign({samples:4},o)","Object.assign({samples:sm},o)"),
])
F('r3.js',[
 ("// Kantenfuchs 9:","// Kantenfuchs 9.1:"),
 ("import {stadtTeile} from './stadtbild.js';","import {stadtTeile} from './stadtbild.js';\nimport {schild,wort,HOCH,MINT,DUNKEL,PETROL} from './logo.js';"),
 # Halfpipes
 ("const u=Math.abs(x-PIPE.x);if(u<PIPE.R+1.2&&d>PIPE.a-1&&d<PIPE.b+1)y-=9;return y","for(const p of PIPES)if(Math.abs(x-p.x)<p.R+1.2&&d>p.a-1&&d<p.b+1)y-=9;return y"),
 ("function pipeBau(){","function pipeBau(PIPE){"),
 ("P.fest.add(fernBau(),pipeBau());","P.fest.add(fernBau(),...PIPES.map(pipeBau));aufwaermen();"),
 # Schilder im Schnee
 ("const g=B.fertig();g.scale.setScalar(o.s);g.rotation.y=o.w*.5+(o.k%3)*.3;return g}","const g=B.fertig();if(!t){const q=schild(o.k,4.2,.62);q.position.set(0,4.25,7.4/2+.95);g.add(q);const r=schild(o.k+2,4.2,.62);r.position.set(0,3.55,-7.4/2-.12);r.rotation.y=Math.PI;g.add(r)}g.scale.setScalar(o.s);g.rotation.y=o.w*.5+(o.k%3)*.3;return g}"),
 ("q.rotation.y=r;g.add(q)}return g}","q.rotation.y=r;g.add(q)}for(const [z,r] of [[8.3,0],[-8.3,Math.PI]]){const q=schild(o.k*2,9,1.5);q.position.set(0,3.1,z*1.03);q.rotation.y=r;g.add(q)}return g}"),
 ("if(!fT){const c","const fi=o.k%2;fT=fT||[];if(!fT[fi]){const c"),
 ("x.fillText('NORD',0,0);x.restore();","if(fi)x.fillText('NORD',0,0);else wort(x,-125,-23,250,'#ffffff',MINT);x.restore();"),
 ("fT=new T.MeshStandardMaterial({map:t,side","fT[fi]=new T.MeshStandardMaterial({map:t,side"),
 ("mesh(new T.PlaneGeometry(1,4),fT,","mesh(new T.PlaneGeometry(1,4),fT[fi],"),
 # Scheunen und Dachgaps: Schild auf beiden Seiten und an der Stirnwand
 (" return B.fertig()}\nfunction treppeBau"," const G=B.fertig();if(o.art==='scheune'||o.art==='dach'){const k=Math.round(o.d/10),m=o.len*.5,ob=Yt(m)-(o.art==='dach'?3.5:1.35),ho=o.art==='dach'?.55:.75;for(const e of [-1,1]){const q=schild(k*2+(e>0?1:0),ho*6,ho);q.position.set(e*(o.hw+.02),ob,-m);q.rotation.set(0,e*Math.PI/2,0);G.add(q)}const f=schild(k*2,Math.min(4.6,o.hw*1.7),.7);f.position.set(0,Yt(0)-1.5,o.art==='dach'?-.12:-.42);G.add(f)}\n return G}\nfunction treppeBau"),
 # Fuchs: Schriftzug auf dem Brett
 ("P.board.clear();P.board.add(B);","P.board.clear();P.board.add(B);{const c=document.createElement('canvas');c.width=512;c.height=96;wort(c.getContext('2d'),6,1,500,'#ffffff',MINT);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;const d=new T.Mesh(new T.PlaneGeometry(.36,.36*96/512*.72),new T.MeshStandardMaterial({map:t,transparent:true,roughness:.5,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));d.rotation.set(-Math.PI/2,0,Math.PI/2);d.position.set(0,.095,0);P.board.add(d)}"),
 # Bildschärfe vorsichtiger, reagiert schneller
 ("api.graf===1?3:2.4,","api.graf===1?3:2,"),
 ("P.kino.groesse(QL.w*f,QL.h*f)","P.kino.groesse(QL.w*f,QL.h*f,QL.lv>1?0:QL.lv?2:4)"),
 ("if(QL.n<110)return;","if(QL.n<(QL.alt?100:45))return;QL.alt=1;"),
 ("if(a<22||QL.lv>3)return;","if(a<20.5||QL.lv>3)return;"),
 # Einsinken
 ("+hv+.05-(!SK&&praep(R.x,R.d)<.5&&!S.air&&!S.grind&&!S.ramp?.03:0),0);","+hv+(SK?.05:S.grind||S.ramp?.03:0),0);\n // Im Schnee liegt das Brett im Schnee: auf der Piste ganz wenig, im Pulver tief, je nach Druck auf der Kante, Landung und Tempo\n {const pu=1-praep(R.x,R.d),dr=Math.abs(st.edge||0),ti=SK||S.air||S.grind||S.ramp?0:.03+.03*dr+pu*(.09+.07*dr+.1*(st.sq||0)+.05*Math.abs(st.press||0)+.07*(1-klem((R.v2||0)/20,0,1)));last.tief=(last.tief||0)+(ti-(last.tief||0))*Math.min(1,dtR*(ti>(last.tief||0)?14:8));foxG.position.y-=last.tief;P.tief=last.tief}"),
 ("foxG.position.y+=last.sk*.13}","foxG.position.y+=last.sk*(SK?.05:.055)}"),
 # Spur mit Rand
 ("P.trPos=new Float32Array(n*12);P.trCol=new Float32Array(n*16);","P.trPos=new Float32Array(n*18);P.trCol=new Float32Array(n*24);P.trNor=new Float32Array(n*18);geo.setAttribute('normal',new T.BufferAttribute(P.trNor,3));"),
 ("for(let k=0;k<3;k++){const a=i*4+k;ix.push(a,a+1,a+4,a+1,a+5,a+4)}geo.setIndex(ix);P.trail=new T.Mesh(geo,new T.MeshBasicMaterial(","for(let k=0;k<5;k++){const a=i*6+k;ix.push(a,a+1,a+6,a+1,a+7,a+6)}geo.setIndex(ix);P.trS=new T.MeshStandardMaterial({vertexColors:true,roughness:.85,transparent:true,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});P.trail=new T.Mesh(geo,P.trB=new T.MeshBasicMaterial("),
 ("P.trail.renderOrder=1;","P.trail.renderOrder=1;P.trail.receiveShadow=true;"),
 # Kamera am Kicker: geht vorher höher, damit Kante und Landung zu sehen sind, und zoomt im Flug weniger
 ("(S.air?4:0))-C.f)*kd;","(S.air?1.5:0))-C.f)*kd;{let j=0;if(!S.air&&!S.grind)for(const o of KICKS)if(o.d+14>R.d&&o.d-R.d<34&&Math.abs(o.x-R.x)<o.hw+3)j=1;if(S.air&&R.from!=='pipe'&&R.from!=='rail')j=Math.max(j,.8);C.j=(C.j||0)+(j-(C.j||0))*(1-Math.exp(-dtR*2.4))}"),
 ("ho=2.35+C.k*.3;","ho=2.35+C.k*.3+C.j*1.5;di+=C.j*.9;"),
])
s=open(P+'r3.js').read()
a=s.index("const al=zu?0:SK?");b=s.index(" P.trail.geometry.attributes.position.needsUpdate=P.trail.geometry.attributes.color")
s=s[:a]+'''const al=zu?0:SK?(nassJ?(R.hover?.1:.4):R.hover?0:Math.min(.55,driftJ*.8)+.35*bodenAn(R.x,R.d)[0]):1,pu=SK?0:1-praep(R.x,R.d),h=SK?0:.012+.22*(P.tief||0)+.015*pu,o=w*(SK?1.7:1.28),oo=SK?o:w*1.75,q=(x,z)=>surf(x,R.d)+z;P.tr.unshift({d:R.d,x:R.x,w,o,oo,al,c:nassJ?1:0,h,y:[q(R.x-oo,SK?.045:-.03),q(R.x-o,.045+h),q(R.x-w,.03),q(R.x+w,.03),q(R.x+o,.045+h),q(R.x+oo,SK?.045:-.03)]});if(P.tr.length>NTR)P.tr.pop()}
 P.trail.material=SK?P.trB:P.trS;
 for(let i=0;i<NTR;i++){const q=P.tr[Math.min(i,P.tr.length-1)],k=i*18,al=i<P.tr.length?q.al*Math.min(1,(NTR-i)/40)*(SK?1:klem((i-1)/3,0,1)):0,z=-q.d,A=P.trPos,C=P.trCol,N=P.trNor,X=[-q.oo,-q.o,-q.w,q.w,q.o,q.oo];for(let j=0;j<6;j++){const e=k+j*3,c=i*24+j*4;A[e]=q.x+X[j];A[e+1]=q.y[j];A[e+2]=z;
   if(SK){const w=q.c;C[c]=w?.85:.03;C[c+1]=w?.95:.03;C[c+2]=w?1:.035;C[c+3]=j<2||j>3?0:al;N[e]=0;N[e+1]=1}
   else{const f=j===2||j===3;C[c]=f?.86:1.12;C[c+1]=f?.93:1.13;C[c+2]=f?1.06:1.16;C[c+3]=j===0||j===5?0:al;const st=q.h/Math.max(.05,q.o-q.w)*.9,nx=j===0?-st*.7:j===2?st:j===3?-st:j===5?st*.7:0,l=1/Math.hypot(nx,1);N[e]=nx*l;N[e+1]=l;N[e+2]=0}}}
 P.trail.geometry.attributes.normal.needsUpdate=true;
'''+s[b:]
# Vorwärmen: alle Materialien einmal zeichnen, bevor es losgeht
s=s.replace("function weltNeu(){","""// Alle Oberflächen einmal vorweg zeichnen, damit unterwegs nichts stockt
function aufwaermen(){const G=new T.Group(),geo=new T.PlaneGeometry(.01,.01).toNonIndexed(),fa=new Float32Array(18).fill(1);geo.setAttribute('color',new T.BufferAttribute(fa,3));const L=new Set();for(const o of [mat,MM])for(const k in o)for(const m of [].concat(o[k]))if(m&&m.isMaterial)L.add(m);for(const m of [...CF,BET,BET2,KH,KB,KS,GLAS,EIS,LS,felsM,treeM])L.add(m);for(const m of L){const q=new T.Mesh(geo,m);q.frustumCulled=false;q.castShadow=m!==LK;q.receiveShadow=true;G.add(q)}
 for(const m of [treeM,stammM]){const q=new T.InstancedMesh(geo,m,1);q.frustumCulled=false;q.castShadow=q.receiveShadow=true;G.add(q)}G.position.y=-1e4;P.fest.add(G);P.warm={G,n:3}}
function weltNeu(){""",1)
s=s.replace("function zeig(){","function zeig(){if(P.warm&&P.warm.n--<=0){P.fest.remove(P.warm.G);P.warm=null}",1)
s=s.replace("root.insertBefore(cv,root.firstChild);","root.insertBefore(cv,root.firstChild);cv.addEventListener('webglcontextlost',e=>{e.preventDefault();try{localStorage.setItem('kf91_graf','2')}catch(q){}setTimeout(()=>location.reload(),400)});",1)
open(P+'r3.js','w').write(s)
# ---- Nachträge auf das fertige 9.1 ----
def N(n,L):
    s=open(P+n).read()
    for a,b in L:
        assert s.count(a)==1,(n,s.count(a),a[:80]);s=s.replace(a,b)
    open(P+n,'w').write(s)
N('spiel.js',[
 # Whip neu (Nero 25.12.2026: löst zu schlecht aus): misst gegen die eigene Grundhaltung statt gegen genau waagrecht und springt, sobald das Brett zurückkommt
 ("function whip(st,vor){","""const WHIP={0:[11,70],1:[6.5,42],2:[4.5,28],3:[3.2,18]}; // je Stufe: nötiger Ausschlag in Grad und nötiges Tempo in Grad pro Sekunde
function whipSpur(s,dt){const q=whipDeg(),W=WHIP[CFG.whs===undefined?1:CFG.whs],e=s.wp||(s.wp={b:klem(q,-10,10),l:q,v:0,k:null});if(dt<=0)return 0;
 e.v+=((q-e.l)/dt-e.v)*.6;e.l=q;let x=q-e.b;if(Math.abs(x)<5||Math.abs(e.v)<8)e.b=klem(e.b+(q-e.b)*Math.min(1,dt/(Math.abs(x)<5?.9:2.5)),-12,12);x=q-e.b;
 const r=x<0?-1:1;if(!e.k){if(Math.abs(x)>W[0]*.45&&e.v*r>W[1]*.5&&(SK||r<0))e.k={t:0,r:r,p:0,v:0};else return 0}
 const k=e.k,y=x*k.r;k.t+=dt;k.p=Math.max(k.p,y);k.v=Math.max(k.v,e.v*k.r);
 if(k.t>.6||y<W[0]*.2&&k.p<W[0]){e.k=null;return 0}
 if(k.p>=W[0]&&k.v>=W[1]&&y<k.p*.72&&e.v*k.r<-W[1]*.35){e.k=null;return k.p*k.r}
 return 0}
function whip(st,vor){"""),
 ("klem((st-11)/14,0,1)*1.5","klem((st-6)/14,0,1)*1.6"),
 (" {const can=!s.air&&!kk,ac="," const wj=CFG.whip&&!CFG.press?whipSpur(s,dt):0;\n {const can=!s.air&&!kk,ac="),
])
s=open(P+'spiel.js').read()
i=s.index("{const q=SK?-Math.abs(whipDeg()):whipDeg();if(q<-9)s.whK=s.t;");j=s.index("\n",i)
s=s[:i]+"{if(wj){s.pop=true;s.popG=1;s.popP=false;sfx('boost')}}"+s[j:]
i=s.index("  else if(CFG.whip&&can&&!ac&&!(s.imp>0)&&(s.wh||");j=s.index("s.wh=null;s.impCd=.6;s.whCd=.4}}",i)+len("s.wh=null;s.impCd=.6;s.whCd=.4}}")

s=s[:i]+"""  else if(CFG.whip&&can&&!ac&&wj&&s.t-(s.landT===undefined?-9:s.landT)>.25&&!(s.whCd>0)){whip(Math.abs(wj),wj>0);s.wh=null}
  else if(CFG.whip&&can&&!ac&&!(s.imp>0)&&(s.wh||(SK?-Math.abs(whipDeg()):whipDeg())<-9)&&s.t-(s.landT===undefined?-9:s.landT)>.25&&!(s.whCd>0)){const q=SK?-Math.abs(whipDeg()):whipDeg();if(!s.wh)s.wh={t:0};s.wh.t+=dt;
   if(s.wh.t<.5){tg=sg*.35;if(q>-5)s.wh=null}
   else if(q<-7)tg=sg;else{s.wh=null;s.impCd=.6;s.whCd=.4}}"""+s[j:]
open(P+'spiel.js','w').write(s)
N('index.html',[(" // Echte Bewegungen: 0 aus"," whs:{l:'Whip-Empfindlichkeit',v:[['normal',1],['empfindlich',2],['sehr empfindlich',3],['unempfindlich',0]]},\n // Echte Bewegungen: 0 aus"),
 ("'press','whip',","'press','whip','whs',"),("DESC={kart:","DESC={whs:'Wie klein und langsam der Kick nach hinten sein darf. Empfindlicher, falls der Ollie nicht kommt, unempfindlicher, falls er von selbst springt.',kart:"),
 ("26.12. 12:30","26.12. 13:00")])
# ---- Hinterland, Kristallgrotte, Geheimtunnel (wild.js) ----
N('berg.js',[
 ("const parkMix=d=>Math","const parkMix=d=>WE!=='schnee'&&!SK?WELTEN[WE].park(d):Math"),
 ("const pisteW=d=>d<5000","const pisteW=d=>WE!=='schnee'&&!SK?WELTEN[WE].pisteW(d):d<5000"),
 ("if(SK)return stadtPraep(x,d);const g=Math.max(","if(SK)return stadtPraep(x,d);const g=WE!=='schnee'?WELTEN[WE].praep(d):Math.max("),
 ("function bergY(x,d,ohne){if(SK)return stadtY(x,d,ohne);","function bergY(x,d,ohne){if(SK)return stadtY(x,d,ohne);if(WE==='grotte')return grotteY(x,d);"),
 ("const key=vnom+(SK?'s':'')","const key=vnom+(SK?'s':WE==='schnee'?'':WE)"),
 ("if(SK)stadtBau({kick,rail,welle,tisch,platt,jib,O,F,frei,r});else{","const HB={kick,rail,welle,tisch,platt,jib,O,F,frei,r,wechte,klippe,band,grat,feld,kissen,spalte};if(SK){stadtBau(HB);tunnelBau(HB)}else if(WE==='wild')wildBau(HB);else if(WE==='grotte')grotteBau(HB);else{tunnelBau(HB);"),
])
N('stadt.js',[("function weltWahl(w){","let weltWahl=function(w){"),("PIPE=PIPES[0];BT=btBau(W.gef);BAU='';}","PIPE=PIPES[0];BT=btBau(W.gef);BAU='';};")])
N('spiel.js',[
 ("EVENTS=SK?EV_STADT:EV_SCHNEE;SPOTS=SK?SP_STADT:SP_SCHNEE;","EVENTS=SK?EV_STADT:WE==='wild'?EV_WILD:WE==='grotte'?EV_GROTTE:EV_SCHNEE;SPOTS=SK?SP_STADT:WE==='wild'?SP_WILD:WE==='grotte'?SP_GROTTE:SP_SCHNEE;"),
 (" stoesse(dv);if(mode!=='play')return;"," stoesse(dv);if(mode!=='play')return;tunnelTick(dt);if(S!==s)return;"),
 ("const gross=o.t==='nuss'?2.6:1.9;","const gross=o.t==='nuss'?2.6:o.kr?2.5:1.9;"),
 ("else{s.score+=10;s.flow=Math.min(1,s.flow+.02)}","else{s.score+=10;s.kr=(s.kr||0)+1;sfx('star');s.flow=Math.min(1,s.flow+.02)}"),
])
N('index.html',[
 ("['berg.js','stadt.js',","['berg.js','stadt.js','wild.js',"),
 ("$('unter').textContent=(st?","$('unter').textContent=(WELT==='wild'?'Hinterland, 2760 Meter. Grat, Leerdorf, Sturmholz, Altes Werk und Nachtpark.':st?"),
 ("+' Handy aufs Brett, Brett längs zum Fernseher, antippen.';","+geheimText();"),
 ("st?'Welt: Stadt, Skateboard':'Welt: Schnee, Snowboard';","st?'Welt: Stadt, Skateboard':WELT==='wild'?'Welt: Hinterland, Snowboard':'Welt: Piz Kante, Snowboard';"),
 ("==='stadt')WELT='stadt'}","==='stadt')WELT='stadt';else if(localStorage.getItem('kf91_welt')==='wild')WELT='wild'}"),
 ("weltStart(WELT==='stadt'?'schnee':'stadt')","weltStart({schnee:'wild',wild:'stadt',stadt:'schnee'}[WELT])"),
 ("function menu(){mode='menu';","function menu(){mode='menu';RUECK=TUN=null;if(WE!==WELT){S=null;weltSetzen(WELT);bergBauen(V0*(CFG.diff||1))}weltTexte();"),
 ("if(H>W&&CFG.fmt<0)","if(WE==='grotte')schrift('Kristalle '+(s.kr||0)+' von '+KRISTALLE,W/2,(CFG.kart?58:26)*k,18*k,'#9fe8ff','center',750);\n if(TUN){const a=TUN.t<.32?TUN.t/.3:1-(TUN.t-.32)/.55;g.globalAlpha=klem(a,0,1);g.fillStyle='#04101e';g.fillRect(0,0,W,H);g.globalAlpha=1}\n if(H>W&&CFG.fmt<0)"),
 ("if(CFG.kart&&typeof miniKarte==='function'){","if(CFG.kart&&WE!=='grotte'&&typeof miniKarte==='function'){"),
 ("if(typeof kompass==='function')kompass(k)","if(WE!=='grotte'&&typeof kompass==='function')kompass(k)"),
 ("<div class=\"grp\"><h3>Session und Stil</h3>","<div class=\"grp\"><h3>Geheimgänge</h3>\n<p>In jeder Welt sind Tunnel versteckt, meist weit aussen. Drei blaue Kristalle zeigen, dass du nahe bist. Im Freeride oder auf der langen Line hineinfahren, dann kommst du in die Kristallgrotte und weiter unten wieder heraus.</p></div>\n<div class=\"grp\"><h3>Session und Stil</h3>"),
 ("im Menü auf «Welt» tippen","im Menü auf «Welt» tippen (Piz Kante, Hinterland, Stadt)"),
 ("26.12. 13:00","26.12. 14:30"),
])
N('r3.js',[
 ("P.fest.add(fernBau(),...PIPES.map(pipeBau))","if(WE!=='grotte')P.fest.add(fernBau(),...PIPES.map(pipeBau))"),
 ("if(SK){stadtFest();world.add(P.fest);return}","if(SK){stadtFest();world.add(P.fest);return}if(WE==='grotte'){grotteFest();world.add(P.fest);return}if(WE==='wild'){world.add(P.fest);return}"),
 ("else{const e=spalteAn(x,d);","else if(WE==='grotte'){const v=vnoise(x/3,d/4),u=Math.min(1,Math.abs(x)/14);col.set([.42-.25*u+.1*v,.68-.2*u+.12*v,.95],o*3)}else{const e=spalteAn(x,d);"),
 ("const LICHT=SK?LICHT_ST:LICHTS;","const LICHT=SK?LICHT_ST:WE==='wild'?LICHT_WI:WE==='grotte'?LICHT_GR:LICHTS;"),
 ("P.rg.visible=!SK;","P.rg.visible=!SK&&WE!=='grotte';P.himmel.visible=WE!=='grotte';"),
 ("scene.fog.near=SK?90:90;scene.fog.far=SK?2300:1500;","scene.fog.near=WE==='grotte'?25:90;scene.fog.far=WE==='grotte'?230:SK?2300:1500;"),
 ("const k=(SK?'s':'b')+Math","const k=WE+Math"),
 ("const lf={};\n","""const lichtListe=L=>L.map(q=>{for(const k of ['o','m','h','f','hs','hg','s'])q[k]=new T.Color(q[k]);q.p=new T.Vector3(...q.p).normalize();return q});
// Hinterland: kühler Morgen am Grat, Nebel im Dorf, Abend im Werk, Nacht im Park
const LICHT_WI=lichtListe([
 {d:0,o:'#1c3f78',m:'#7aa0cc',h:'#ffdcc0',f:'#dcdde4',hs:'#a8c0e6',hg:'#eceaf0',hi:.95,s:'#ffdcb8',si:4.8,p:[-.66,.34,-.66],n:0},
 {d:1000,o:'#3a5f90',m:'#94b0cc',h:'#e4e8ec',f:'#d6dee6',hs:'#b0c4de',hg:'#e8ecf0',hi:1.05,s:'#fff0dc',si:3.8,p:[-.6,.44,-.66],n:0},
 {d:2100,o:'#24549a',m:'#74a2d6',h:'#eaf0f4',f:'#d4e0ea',hs:'#a6c4ee',hg:'#ecf0f4',hi:.95,s:'#fff2de',si:4.6,p:[-.55,.52,-.65],n:0},
 {d:3100,o:'#34488a',m:'#9c8ab8',h:'#ffbe90',f:'#dcc0b4',hs:'#a0a0dc',hg:'#ccb8c8',hi:1,s:'#ffb070',si:4.8,p:[-.72,.22,-.65],n:.05},
 {d:4050,o:'#161e4c',m:'#4a4a90',h:'#e88f6c',f:'#80779c',hs:'#8088d4',hg:'#948ebc',hi:1.1,s:'#ff9c66',si:2.6,p:[-.72,.15,-.67],n:.55},
 {d:4450,o:'#0c1638',m:'#26386e',h:'#5f6ea0',f:'#46547e',hs:'#8296e0',hg:'#8a94c0',hi:1.35,s:'#c4d4ff',si:2.4,p:[.45,.55,-.7],n:.8},
 {d:5240,o:'#0c1638',m:'#26386e',h:'#5f6ea0',f:'#46547e',hs:'#8296e0',hg:'#8a94c0',hi:1.35,s:'#c4d4ff',si:2.4,p:[.45,.55,-.7],n:.8}]);
const GR0={o:'#061428',m:'#0a2038',h:'#123a5c',f:'#0d2c4a',hs:'#5fb4f0',hg:'#2f5fa8',hi:1.7,s:'#9fe0ff',si:1.6,p:[.15,.9,-.4],n:.35};const LICHT_GR=lichtListe([{d:0,...GR0},{d:760,...GR0},{d:940,...GR0,f:'#9fd4f0',hs:'#c8ecff',hi:2.4,n:.1}]);
const lf={};
"""),
 ("// Stadt: Wasser im Überlauf und der See am Ende\n","""// Kristallgrotte: Gewölbe, leuchtende Kristalle an den Wänden, Licht am Ende
const KRM=[['#59d8ff','#1fa8ff'],['#c08bff','#8a3cff'],['#7dffd8','#18c99a']].map(q=>M(q[0],{roughness:.15,metalness:.05,emissive:q[1],emissiveIntensity:1.9})),KRG=(()=>{const g=new T.CylinderGeometry(.0,.34,1.5,6,1);g.translate(0,1.05,0);const h=new T.CylinderGeometry(.34,.18,.35,6,1);h.translate(0,.13,0);const m=mergeGeometries([g.toNonIndexed(),h.toNonIndexed()]);m.computeVertexNormals();return m})();
function grotteFest(){const L=BERG.len+40,nx=22,p=[],c=[],ix=[];let r=0;for(let d=-40;d<=L;d+=6,r++)for(let i=0;i<=nx;i++){const a=Math.PI*i/nx,x=-19*Math.cos(a),n=vnoise(i*.9+3,d/7)-.5,y=grundY(d)+3.2+13.5*Math.sin(a)+n*3.4;p.push(x*(1+n*.12),y,-d);const v=.5+.6*vnoise(i*.7,d/11);c.push(.16*v,.34*v,.6*v);if(r&&i){const o=r*(nx+1)+i;ix.push(o-nx-2,o-1,o-nx-1,o-nx-1,o-1,o)}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.setIndex(ix);const q=g.toNonIndexed();q.computeVertexNormals();const m=new T.Mesh(q,new T.MeshStandardMaterial({vertexColors:true,roughness:.35,metalness:.1,side:T.DoubleSide,flatShading:true}));m.frustumCulled=false;P.fest.add(m);
 const o=new T.Object3D();KRM.forEach((mt,k)=>{const N=150,im=new T.InstancedMesh(KRG,mt,N);im.frustumCulled=false;for(let i=0;i<N;i++){const s=(i%2?1:-1),d=10+rnd(i*7+k*991)*(L-60),w=rnd(i*13+k*77),oben=w>.72;if(oben){const a=.5+rnd(i+k*31)*2.1;o.position.set(-17.6*Math.cos(a),grundY(d)+3+12.4*Math.sin(a),-d);o.rotation.set(0,0,Math.PI+(a-Math.PI/2)*-1)}else{const x=s*(12.6+w*5);o.position.set(x,bergY(Math.sign(x)*Math.min(Math.abs(x),15.5),d)-.2,-d);o.rotation.set((rnd(i+9)-.5)*.5,w*6,s*(.35+.4*w))}o.scale.setScalar(.7+rnd(i*3+k)*1.9);o.updateMatrix();im.setMatrixAt(i,o.matrix)}P.fest.add(im)});
 const e=new T.Mesh(new T.CircleGeometry(21,32),new T.MeshBasicMaterial({color:new T.Color(1.6,2.1,2.4),fog:false}));e.position.set(0,grundY(L-8)+4,-(L-8));P.fest.add(e)}
// Eingang zum Geheimgang: Felsbogen im Schnee, innen dunkel mit blauem Schimmer
const TUD=new T.MeshBasicMaterial({color:'#030a14'}),TUG=new T.MeshBasicMaterial({color:new T.Color(.25,.9,1.6),transparent:true,opacity:.85});
function tunnelBild(o){const g=new T.Group(),y0=bergY(o.x,o.d);for(let i=0;i<11;i++){const a=Math.PI*i/10,r=rockMesh(i*5+o.i0,1.5+.35*rnd(i+3));r.position.set(-4.3*Math.cos(a),-.3+4.3*Math.sin(a),-.6);r.rotation.y=i*1.3;g.add(r)}
 const d=new T.Mesh(new T.CircleGeometry(4,24,0,Math.PI),TUD);d.position.set(0,-.5,-.9);g.add(d);const e=new T.Mesh(new T.RingGeometry(3,3.35,28,1,0,Math.PI),TUG);e.position.set(0,-.4,-.8);g.add(e);const h=new T.Mesh(new T.SphereGeometry(6.4,16,8,0,6.3,0,1.5),SK?BET2:mat.snow);h.position.set(0,-1.6,-7.4);h.castShadow=true;g.add(h);
 for(const s of [-1,1]){const k=new T.Mesh(KRG,KRM[0]);k.position.set(s*5.4,-.1,1);k.rotation.z=-s*.3;k.scale.setScalar(1.1);g.add(k)}return g}
// Stadt: Wasser im Überlauf und der See am Ende
"""),
 ("function dingBau(o){","function dingBau(o){if(o.t==='tunnel')return tunnelBild(o);if(o.kr){const m=new T.Mesh(KRG,KRM[0]);m.userData.dreh=1;m.scale.setScalar(.72);const g=new T.Group();g.add(m);g.userData.dreh=1;return g}"),
 ("for(const m of [...CF,BET","for(const m of [...KRM,...CF,BET"),
])
# ---- Flip-Richtung, Schwebebrett, Kommentator, Wasser nur fürs Schwebebrett ----
N('spiel.js',[
 ("n=nn?nn:p>9?'Hardflip':p<-9?'360 Flip':l<-.3?'Heelflip':l>.3?'Varial Flip':'Kickflip'","q=l*(Math.cos(psi()*Math.PI/180)<0?-1:1)*CFG.foot,n=nn?nn:p>9?(q<-.3?'Varial Flip':'Hardflip'):p<-9?'360 Flip':q>.3?'Heelflip':'Kickflip'"),
 ("{auf:f.auf*.62,ab:f.ab*.42,lat:f.lat*1.08,","{"),
 ("// Auf dem Schwebebrett: kein Rollwiderstand, weiter Bogen, langes Nachgleiten","// Auf dem Schwebebrett: lenkt genau wie das Skateboard (Nero 25.12.2026), kein Rollwiderstand, längere Flüge"),
 ("S={ev:ev,E:E,at:at,hover:E.hover?1:0,","S={ev:ev,E:E,at:at,hover:E.hover||SK&&a>=2880?1:0,"),
 ("ende:E.b||BERG.len-25,","ende:E.b||(SK&&!E.hover&&a<2880?2925:BERG.len-25),"),
 ("const pA=plattAn(s.x,s.d,y0),kante=","const pA=plattAn(s.x,s.d,y0);if(pA&&s.d>pA.o.d)(s.daecher=s.daecher||new Set()).add(pA.o.d);const kante="),
 ("sub:'Von der Höhenstrasse bis zum Überlauf. Jeder Trick zählt.'","sub:'Von der Höhenstrasse bis ans Hafenende. Jeder Trick zählt.'"),
])
N('stadt.js',[("sub:'Der alte Wasserkanal. Hier schwebt das Brett'","sub:'Der alte Wasserkanal. Hier fährst du das Schwebebrett'")])
N('index.html',[
 ("'sinn.js','karte.js'","'sinn.js','karte.js','kommentar.js'"),
 (" whs:{l:'Whip"," komm:{l:'Kommentator',v:[['Stimme und Text',1],['nur Text',2],['aus',0]]},\n whs:{l:'Whip"),
 ("'ziel','snd',","'ziel','snd','komm',"),
 ("DESC={whs:","DESC={komm:'Spricht über deine Tricks, mit der Stimme deines Handys.',whs:"),
 ("if(mode==='play'){upd(dt);filmen()}","if(mode==='play'){upd(dt);filmen()}\n  kommTick();"),
 ("ready=true;","ready=true;koAn();"),
 ("if(CFG.ruf&&(rufT>420||wo)","if(CFG.ruf&&!koRedet()&&(rufT>420||wo)"),
 (" if(H>W&&CFG.fmt<0)"," if(typeof kommBild==='function')kommBild(k);\n if(H>W&&CFG.fmt<0)"),
 ("Gerade = Kickflip, nach links gekippt Heelflip, nach rechts Varial Flip, nach vorn Hardflip, nach hinten 360 Flip.","Gerade oder zur Fersenseite gekippt = Kickflip, zur Zehenseite Heelflip, nach vorn Hardflip, nach vorn und zur Ferse Varial Flip, nach hinten 360 Flip."),
 ("ein schneller Ruck zur Seite einen Kickflip oder Heelflip","ein schneller Ruck zur Fersenseite einen Kickflip, zur Zehenseite einen Heelflip"),
 ("dreht weicher und fliegt länger","lenkt gleich und fliegt länger"),
 ("26.12. 14:30","26.12. 15:00"),
])
# ---- Wakepark (wake.js) ----
N('berg.js',[
 ("if(WE==='grotte')return grotteY(x,d);","if(WE==='grotte')return grotteY(x,d);"),
 ("{if(SK)return stadtY(x,d,ohne);","{if(SK)return WE==='wake'?wakeY(x,d):stadtY(x,d,ohne);"),
 ("if(SK){stadtBau(HB);tunnelBau(HB)}","if(WE==='wake'){wakeBau(HB);wakeSpots()}else if(SK){stadtBau(HB);tunnelBau(HB)}"),
 ("(SK?'s':WE==='schnee'","(WE==='stadt'?'s':WE==='schnee'"),
])
N('stadt.js',[
 ("SK=w==='stadt';","SK=w==='stadt'||w==='wake';"),
 ("function bodenAn(x,d){","function bodenAn(x,d){if(WE==='wake')return wakeBoden(x,d);"),
 ("const wasserY=(x,d)=>SK&&","const wasserY=(x,d)=>WE==='wake'?(Math.abs(x)<uferX(d)?wakeY(x,d)+.05:-1e9):SK&&"),
])
N('wild.js',[("+(SK?0:Math.sin(k*1.4)*1.2)","+(SK?0:Math.sin(k*1.4)*1.2)")])
s=open(P+'spiel.js').read()
for a,b,n in [
 ("EVENTS=SK?EV_STADT","EVENTS=WE==='wake'?EV_WAKE:SK?EV_STADT",1),("SPOTS=SK?SP_STADT","SPOTS=WE==='wake'?SP_WAKE:SK?SP_STADT",1),
 ("if(SK&&n)for","if(SB()&&n)for",1),("SK&&!s.trickGrab){const rz","SB()&&!s.trickGrab){const rz",1),
 ("(SK||r<0))e.k","(SB()||r<0))e.k",1),("SK?(vor?'Nollie'","SB()?(vor?'Nollie'",1),("SK?-Math.abs(whipDeg())","SB()?-Math.abs(whipDeg())",2),
 ("if(!name.length&&SK&&","if(!name.length&&SB()&&",1),("hover:E.hover||SK&&a>=2880?1:0","hover:WE==='wake'||E.hover||SK&&a>=2880?1:0",1),
 ("(SK&&!E.hover&&a<2880?2925","(WE==='stadt'&&!E.hover&&a<2880?2925",1),
 ("g0=-(bergY(s.x,s.d+2.5,1)-bergY(s.x,s.d-2.5,1))/5;","g0=(WE==='wake'?.185:0)-(bergY(s.x,s.d+2.5,1)-bergY(s.x,s.d-2.5,1))/5;",1)]:
    assert s.count(a)==n,(a,s.count(a));s=s.replace(a,b)
open(P+'spiel.js','w').write(s)

N('index.html',[
 ("'wild.js',","'wild.js','wake.js',"),
 ("(WELT==='wild'?'Hinterland, 2760","(WELT==='wake'?'Wakepark am Bergsee. Das Seil zieht, du springst.':WELT==='wild'?'Hinterland, 2760"),
 (":WELT==='wild'?'Welt: Hinterland, Snowboard'",":WELT==='wake'?'Welt: Wakepark, Wakeboard':WELT==='wild'?'Welt: Hinterland, Snowboard'"),
 ("else if(localStorage.getItem('kf91_welt')==='wild')WELT='wild'}","else{const w=localStorage.getItem('kf91_welt');if(w==='wild'||w==='wake')WELT=w}}"),
 ("{schnee:'wild',wild:'stadt',stadt:'schnee'}","{schnee:'wild',wild:'stadt',stadt:'wake',wake:'schnee'}"),
 ("(Piz Kante, Hinterland, Stadt)","(Piz Kante, Hinterland, Stadt, Wakepark)"),
 ("26.12. 15:00","26.12. 16:15"),
])
N('r3.js',[
 ("if(SK){stadtFest();","if(WE==='wake'){wakeFest();world.add(P.fest);return}if(SK){stadtFest();"),
 ("const LICHT=SK?LICHT_ST","const LICHT=WE==='wake'?LICHT_WA:SK?LICHT_ST"),
 ("BU.uN.value=SK&&d>1900","BU.uN.value=WE==='stadt'&&d>1900"),
 ("const GR0={","const LICHT_WA=lichtListe([\n {d:0,o:'#1f63b8',m:'#7fb4e6',h:'#e6f1f6',f:'#cfe0e6',hs:'#a9cdf2',hg:'#8fae8c',hi:.85,s:'#fff2d8',si:5,p:[.55,.6,-.58],n:0},\n {d:1400,o:'#2867b4',m:'#8bb6de',h:'#f6e8cc',f:'#d6dcd6',hs:'#a9c6ea',hg:'#9aa884',hi:.85,s:'#ffe6b8',si:5,p:[.62,.42,-.66],n:0},\n {d:2050,o:'#33508f',m:'#a893ba',h:'#ffb884',f:'#d6b6a4',hs:'#a6a8da',hg:'#98909a',hi:.95,s:'#ffb06a',si:4.6,p:[.6,.2,-.77],n:.2},\n {d:2640,o:'#1c2a5e',m:'#6a5f9c',h:'#ff9f74',f:'#957f98',hs:'#8f9adc',hg:'#7a7894',hi:1.05,s:'#ff9a5c',si:3,p:[.5,.13,-.85],n:.5}]);\nconst GR0={"),
 ("// Kristallgrotte: Gewölbe","""// Wakepark: Wasserfläche mit Wellen, Seilbahn mit Masten, See am Ende
function wakeFest(){const us=[];for(let x=-33;x<=33;x+=2.2)us.push(x);const n=us.length,p=[],uv=[],ix=[];let r=0;for(let d=-60;d<=BERG.len+60;d+=2.6,r++)us.forEach((x,i)=>{const u=uferX(d),X=x/33*(u+1);p.push(X,wakeY(Math.max(-u,Math.min(u,X)),d)+.05,-d);uv.push(x*.82,d);if(r&&i){const o=r*n+i;ix.push(o-n-1,o-n,o-1,o-n,o,o-1)}});
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();const w=new T.Mesh(g,P.wasM);w.receiveShadow=true;w.frustumCulled=false;P.fest.add(w);
 const B=new Bau();for(let d=20;d<BERG.len-20;d+=80)for(const s of [-1,1]){const u=uferX(d)+1.2,y=bergY(s*u,d);B.add(zyl(.16,.24,12,8),MM.stahl,s*u,y+5.5,-d);B.add(box(u,.22,.22),MM.stahl,s*u/2,grundY(d)+11.3,-d)}
 for(let d=20;d<BERG.len-100;d+=80)for(const x of [-2,2]){const y1=grundY(d)+11,y2=grundY(d+80)+11,l=Math.hypot(80,y2-y1);B.add(zyl(.04,.04,l,4),mat.gog,x,(y1+y2)/2,-(d+40),Math.PI/2+Math.atan2(y2-y1,80))}
 for(let d=30;d<BERG.len;d+=24)for(const s of [-1,1]){const b=new T.SphereGeometry(.34,10,8);B.add(b,s>0?MM.farbe[1]:MM.farbe[0],s*(uferX(d)-2.2),grundY(d)+.12,-d)}P.fest.add(B.fertig());
 const y=grundY(BERG.len)+.02,e=new T.PlaneGeometry(3000,2600,1,1).rotateX(-Math.PI/2),see=new T.Mesh(e,M('#2f6072',{roughness:.1,metalness:.1,envMapIntensity:1.8}));see.position.set(0,y-.1,-BERG.len-55-1300);P.fest.add(see)}
// Das Zugseil: von den Händen schräg nach vorn hinauf zur Seilbahn
let seilM=null;function seilBild(R,f){const an=WE==='wake'&&!f&&R.d<BERG.len;if(!seilM){if(!an)return;seilM=new T.Mesh(new T.CylinderGeometry(.022,.022,1,5).rotateX(Math.PI/2),M('#f4efe2',{roughness:.6}));seilM.frustumCulled=false;scene.add(seilM)}seilM.visible=an;if(!an)return;const a=new T.Vector3(R.x+.15,R.y+1.15,-R.d-.45),b=new T.Vector3(R.x*.25,grundY(R.d+17)+10.8,-R.d-17);seilM.position.lerpVectors(a,b,.5);seilM.scale.z=a.distanceTo(b);seilM.lookAt(b)}
// Kristallgrotte: Gewölbe"""),
 (" const bt=!SK?0:R.hover?2:1,"," seilBild(R,mode==='fall');const bt=!SK||WE==='wake'?0:R.hover?2:1,"),
 ("P.mensch.brett.visible=mm&&!SK;","P.mensch.brett.visible=mm&&!SB();"),("P.board.visible=!mm&&!SK;","P.board.visible=!mm&&!SB();"),
 ("P.rollen.g.visible=SK;if(SK)P.r","P.rollen.g.visible=SB();if(SB())P.r"),
 ("(nassJ?(R.hover?.1:.4)","(nassJ?(WE==='wake'?.38:R.hover?.1:.4)"),
 ("w=SK?(nassJ?.5:.16)","w=SK?(nassJ?(WE==='wake'?.42:.5):.16)"),
 ("const pw=SK?(nassJ?.12:0)","const pw=SK?(nassJ?(WE==='wake'?.3:.12):0)"),
])
# ---- Sterne und Münzen (fortschritt.js), Kontakt auf dem Rail ----
N('berg.js',[(" OB=[];OBJ.forEach("," if(typeof muenzenBau==='function')muenzenBau(o=>OBJ.push(o));\n OB=[];OBJ.forEach(")])
N('spiel.js',[
 ("s.score+=Math.round(p*(k===1?1:k===2?.5:.25)/5)*5}","p=Math.round(p*(k===1?1:k===2?.5:.25)/5)*5;s.score+=p;xpPlus(p)}"),
 ("function hebAb(from,vrel,keep){const s=S;","function hebAb(from,vrel,keep){const s=S;if(from!=='roll'&&from!=='rail')vrel*=popStern();"),
 ("s.flipP+dt/1.05)","s.flipP+dt/flipDauer())"),
 ("const dreh=1.05,rest=","if(s.flips>=maxFlips()){toast(maxFlips()>3?'Mehr geht nicht':'Mehr Flips mit dem nächsten Stern');return}\n const dreh=flipDauer(),rest="),
 ("name.push((fl>1?(fl>2?'Triple ':'Double '):'')","name.push((fl>1?(fl>3?'Quad ':fl>2?'Triple ':'Double '):'')"),
 ("name.push((fl>2?'Triple ':","name.push((fl>3?'Quad ':fl>2?'Triple ':"),
 ("[0,180,480,900][Math.min(3,fl)]","[0,180,480,900,1500][Math.min(4,fl)]"),
 ("else{s.score+=10;s.kr=(s.kr||0)+1;sfx('star');","else if(o.mz){s.mz=(s.mz||0)+1;xpPlus(10);sfx('coin')}\n    else{s.score+=10;s.kr=(s.kr||0)+1;sfx('coin');"),
 ("const halt=gr?klem(s.grabT","if(gr&&wasGrab&&s.grabT>.95&&sterne()>2){name[name.length-1]+=' Tweak';p+=40}\n const halt=gr?klem(s.grabT"),
 # Auf dem Rail: sanft aufsetzen statt springen
 ("s.y=bergY(o.x,s.d)+rhAt(o,u)*klem((u+2.2)/2.2,0,1);","s.y=bergY(o.x,s.d)+rhAt(o,u)*klem((u+2.2)/2.2,0,1);if(s.grind.of===undefined)s.grind.of=klem(y0-s.y,-.25,1);s.grind.of*=Math.exp(-dt*13);s.y+=s.grind.of;"),
 ("sichern();s.med=m;","sichern();s.med=m;if(!alleFrei())txt+=' · '+sternText();"),
])
N('index.html',[
 ("'wake.js',","'wake.js','fortschritt.js',"),
 (" komm:{l:'Kommentator'"," stern:{l:'Fortschritt',v:[['Sterne sammeln',1],['alles frei',0]]},\n komm:{l:'Kommentator'"),
 ("[['Fahrer und Bild',['fig','diff',","[['Fahrer und Bild',['fig','diff','stern',"),
 ("DESC={komm:","DESC={stern:'Tricks und Münzen füllen den Balken. Mit jedem Stern springt er höher, dreht schneller und kann mehr Flips.',komm:"),
 (" sfxMute=performance.now()+("," if(k==='coin'){tone(988,988,.07,.12,'sine');tone(1319,1319,.12,.12,'sine',.06);return} // stumm geschaltet wird hier nicht, sonst ginge ein Klatschen verloren\n sfxMute=performance.now()+("),
 (" if(typeof kommBild==='function')"," if(typeof sternBild==='function')sternBild(k);\n if(typeof kommBild==='function')"),
 ("+geheimText();","+geheimText()+(alleFrei()?'':' '+sternText());"),
 ("function menu(){mode='menu';","function menu(){sichern();mode='menu';"),
 ("<div class=\"grp\"><h3>Geheimgänge</h3>","<div class=\"grp\"><h3>Sterne und Münzen</h3>\n<p>Jeder Trick und jede Münze füllt den Balken rechts oben. Mit jedem Stern springt der Fahrer höher und dreht schneller. Ab dem zweiten Stern sind doppelte Flips frei, ab dem dritten Tweaks beim langen Grab, ab dem vierten dreifache und ab dem fünften vierfache Flips. Unter Einstellungen kannst du auch alles sofort freigeben.</p></div>\n<div class=\"grp\"><h3>Geheimgänge</h3>"),
 ("26.12. 16:15","26.12. 17:00"),
])
N('r3.js',[
 ("last.gr=(last.gr||0)+((S.grind?.06:0)-(last.gr||0))*.3;","{const q=Math.abs(Math.sin(st.th)),z=!S.grind?0:SB()?-.105-.1*q:SK?-.035+.03*q:-.015+.03*q;last.gr=(last.gr||0)+(z-(last.gr||0))*Math.min(1,dtR*16)}"),
 ("foxG.position.y+=Math.abs(prs)*.28}","foxG.position.y+=Math.abs(prs)*(S.grind?.18:.28)}"),
 ("Math.atan((surf(G0.x,G0.d+.9)-surf(G0.x,G0.d-.9))/1.8),qx=","S.grind?Math.atan((Hr(G0,.7)-Hr(G0,-.7))/1.4):Math.atan((surf(G0.x,G0.d+.9)-surf(G0.x,G0.d-.9))/1.8),qx="),
 ("function render(R,st,film){","const Hr=(q,e)=>{const o=q.grind.o,u=q.d+e;return bergY(o.x,u)+rhAt(o,u-o.d)*klem((u-o.d+2.2)/2.2,0,1)};\nfunction render(R,st,film){"),
 ("function dingBau(o){","const MZM=[M('#ffc62e',{roughness:.25,metalness:.75,emissive:'#b87400',emissiveIntensity:.6}),(()=>{const a=new T.CylinderGeometry(.36,.36,.08,20).toNonIndexed(),b=new T.TorusGeometry(.33,.055,6,20).rotateX(Math.PI/2).toNonIndexed();const m=mergeGeometries([a,b]);m.rotateX(Math.PI/2);return m})()];\nfunction dingBau(o){if(o.mz){const m=new T.Mesh(MZM[1],MZM[0]);m.userData.dreh=1;return m}"),
 ("a>(o.t==='taler'||o.t==='snack'?130:330)","a>(o.mz?95:o.t==='taler'||o.t==='snack'?130:330)"),
])
# ---- Wakeboarder (Nero 25.12.2026): eigene Kleidung, Helm, Weste, Wakeboard, Griff am Seil ----
N('mensch.js',[
 ("F=[new Float32Array(n*3),new Float32Array(n*3)],ix=[],R=[],RK=[[],[]]","F=[0,1,2].map(()=>new Float32Array(n*3)),ix=[],R=[],RK=[[],[],[]]"),
 ("for(const kl of [0,1])for(let i=0;i<=N;i++)","for(const kl of [0,1,2])for(let i=0;i<=N;i++)"),
 (" const rumpf=schlauch(56,32,(t,k)=>{const q="," // Wakeboard: Prallschutzweste über Neopren, Badeshorts, nackte Unterarme und Waden\n const WV=C('#0f8f8a'),WV2=C('#f2efe6'),WS=C('#e2572b'),NE=C('#191d24'),NE2=C('#2b3038'),HA=C('#d39a76');\n const PW=prof([[0,.185,.225],[.1,.2,.245],[.14,.225,.27],[.4,.222,.272],[.7,.215,.268],[.8,.175,.235],[.86,.125,.165],[.94,.082,.098],[1,.07,.076]]),B2=prof([[0,.165,.17],[.2,.162,.162],[.44,.155,.15],[.5,.15,.146],[.515,.092,.09],[.62,.088,.086],[.78,.092,.09],[.9,.066,.064],[1,.06,.06]]),A2=prof([[0,.088,.088],[.1,.104,.104],[.27,.09,.09],[.3,.078,.078],[.5,.066,.066],[.62,.07,.07],[.86,.05,.05],[1,.04,.04]]);\n const rumpf=schlauch(56,32,(t,k)=>{if(k===2){const q=PW(t),f=t>.14&&t<.78?1+.05*(steppe(t,8)-.6):1;return[q[0]*f,q[1]*f]}const q="),
 (",(t,w,k)=>{if(k)return t<.05?PC",",(t,w,k)=>{if(k===2){if(t<.13)return WS;if(t>.8)return t>.93?HA:NE;const s=Math.abs(Math.sin(w));return s>.86?NE:t<.17||t>.77?NE2:t>.44&&t<.5?WV2:t>.5&&t<.54?WS:Math.abs(Math.sin(t*8*Math.PI))<.14?NE2:WV}if(k)return t<.05?PC"),
 ("(t,k)=>k?B1(t):B0(t),(t,w,k)=>k?(t>.96","(t,k)=>k===2?B2(t):k?B1(t):B0(t),(t,w,k)=>k===2?(t<.51?(Math.abs(w-1.57)<.2?WV2:t>.44?NE:Math.sin(t*34+w*2)>.72?C('#f0a03c'):WS):HA):k?(t>.96"),
 ("schlauch(40,18,(t,k)=>{const q=k?A1(t):A0(t)","schlauch(40,18,(t,k)=>{const q=k===2?A2(t):k?A1(t):A0(t)"),
 ("(t,w,k)=>k?(t>.86?PC","(t,w,k)=>k===2?(t<.28?(t>.24?WV:NE):HA):k?(t>.86?PC"),
 (" kleider.push(k=>{for(const o of schnee)o.visible=!k;for(const o of strasse)o.visible=!!k});",""" {// Helm mit Ohrschutz und Riemen
   const hs=M('#f2efe6',{roughness:.28}),hd=M('#0f8f8a',{roughness:.35}),pf=M('#191d24',{roughness:.6}),helm=[];const a=add(new T.SphereGeometry(.164,26,16,0,6.3,0,1.62),hs,-.012,.035,0);a.scale.set(1.08,1.04,1.02);const r=add(new T.TorusGeometry(.163,.011,8,30),pf,-.012,.03,0,Math.PI/2);r.scale.set(1.08,1.02,1.4);
   for(const z of [-1,1]){const o=add(new T.SphereGeometry(.062,14,10),pf,-.01,-.015,z*.137);o.scale.set(.95,1.25,.42);const s=add(new T.CapsuleGeometry(.006,.13,3,6),pf,.03,-.09,z*.1,z*.45,0,.5);helm.push(o,s)}const st=add(new T.SphereGeometry(.1665,20,14,1.25,.62,.05,1.45),hd,-.012,.035,0);st.scale.set(1.08,1.04,1.02);const s2=add(new T.SphereGeometry(.1665,20,14,1.25+Math.PI,.62,.05,1.45),hd,-.012,.035,0);s2.scale.set(1.08,1.04,1.02);
   helm.push(a,r,st,s2);kleider.push(k=>{for(const o of helm)o.visible=k===2;mz.visible=um.visible=lb.visible=k!==2})}
  kleider.push(k=>{for(const o of schnee)o.visible=!k;for(const o of strasse)o.visible=!!k});"""),
 ("for(const o of kr)o.visible=!q});","for(const o of kr)o.visible=!q;k.visible=q!==2});"),
 ("a.visible=b.visible=!!k;c.visible=d.visible=!k});","a.visible=b.visible=!!k;c.visible=d.visible=!k;WZ&&(WZ.visible=k!==2)});let WZ=null;"),
 ("e.position.set(.146,.068,0);","WZ=e;e.position.set(.146,.068,0);"),
 (" const E=new T.Euler(),q=new T.Quaternion(),X1=",""" // Wakeboard: breiter und kürzer, an beiden Enden gleich hochgezogen, Finnen unten, hohe Bindungsschuhe
 const wake=new T.Group();wake.visible=false;g.add(wake);{
  const LZ=.86,hw=z=>{const a=Math.abs(z);return a<.62?.3-.035*(a/.62)**2:.265*Math.pow(Math.max(0,1-((a-.62)/(LZ-.62))**3),.5)},hy=z=>{const a=Math.abs(z);return .035+.17*a*a+(a>.55?.35*(a-.55)**2:0)},dk=z=>.045*Math.pow(Math.max(0,1-(Math.abs(z)/LZ)**4),.5)+.008;
  const bild=unten=>{const c=document.createElement('canvas');c.width=1024;c.height=384;const x=c.getContext('2d');x.fillStyle=unten?'#e2572b':'#0f8f8a';x.fillRect(0,0,1024,384);const W=(y,f,h)=>{x.fillStyle=f;x.beginPath();x.moveTo(0,384);for(let i=0;i<=1024;i+=8)x.lineTo(i,y+Math.sin(i/1024*Math.PI*4+h)*46+Math.sin(i/1024*Math.PI*9+h*2)*14);x.lineTo(1024,384);x.fill()};W(170,unten?'#f0a03c':'#0b6f78',.4);W(240,unten?'#f2efe6':'#f0a03c',1.3);W(300,unten?'#0f8f8a':'#f2efe6',2.4);const B=unten?620:300;x.fillStyle='rgba(18,24,34,.82)';x.fillRect(512-B/2-26,192-B*HOCH/2-20,B+52,B*HOCH+40);wort(x,512-B/2,192-B*HOCH/2,B,'#ffffff',MINT);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t};
  const nz=60,nx=8;for(const oben of [true,false]){const p=[],uv=[],ix=[];for(let i=0;i<=nz;i++){const z=-LZ+2*LZ*i/nz,w=hw(z);for(let k=0;k<=nx;k++){const u=-1+2*k/nx;p.push(u*w,hy(z)+(oben?dk(z)*(1-.35*u**4):.018*Math.abs(u)**6),z);uv.push(i/nz,.5+.5*u*w/.3);if(i<nz&&k<nx){const a=i*(nx+1)+k,b=a+nx+1;oben?ix.push(a,b,a+1,a+1,b,b+1):ix.push(a,a+1,b,a+1,b+1,b)}}}const e=new T.BufferGeometry();e.setAttribute('position',new T.Float32BufferAttribute(p,3));e.setAttribute('uv',new T.Float32BufferAttribute(uv,2));e.setIndex(ix);e.computeVertexNormals();const m=new T.Mesh(e,M('#ffffff',{map:bild(!oben),roughness:.22}));m.castShadow=m.receiveShadow=true;wake.add(m)}
  {const p=[],ix=[];for(const s of [-1,1])for(let i=0;i<=nz;i++){const z=-LZ+2*LZ*i/nz,w=hw(z)*s,b=p.length/3;p.push(w,hy(z)+.018,z,w,hy(z)+dk(z)*.65,z);if(i<nz)ix.push(b,b+1,b+2,b+1,b+3,b+2)}const e=new T.BufferGeometry();e.setAttribute('position',new T.Float32BufferAttribute(p,3));e.setIndex(ix);e.computeVertexNormals();wake.add(new T.Mesh(e,M('#191d24',{roughness:.4,side:T.DoubleSide})))}
  const schw=M('#191d24',{roughness:.55}),weiss=M('#f2efe6',{roughness:.5}),kor=M('#e2572b',{roughness:.5});
  for(const z of [-.74,.74])for(const x of [-.13,.13]){const f=new T.Mesh(new T.BoxGeometry(.012,.055,.13),schw);f.position.set(x,hy(z)-.022,z);wake.add(f)}
  for(const z of [-.44,.44]){const b=new T.Group();b.name='bindung';b.position.set(0,hy(z)+dk(z),z);b.rotation.y=z<0?.2:-.2;wake.add(b);const add=(geo,m,x,y,q,rz)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,q);o.rotation.z=rz||0;o.castShadow=true;b.add(o);return o};
   add(new T.BoxGeometry(.37,.022,.17),schw,.0,.008,0);const f=add(new T.CapsuleGeometry(.076,.15,6,14),schw,.03,.08,0,Math.PI/2);f.scale.set(1,1,1.06);const s=add(new T.CylinderGeometry(.087,.1,.25,16,1,false),schw,-.05,.19,0,-.12);s.scale.z=.98;const ra=add(new T.TorusGeometry(.083,.016,8,20),weiss,-.066,.313,0);ra.rotation.set(Math.PI/2,-.12,0);for(const [x,y,sc,m] of [[.075,.095,1,kor],[-.045,.17,1.13,kor],[-.055,.25,1.06,weiss]]){const g1=add(new T.TorusGeometry(.083*sc,.014,6,20),m,x,y,0);if(x>0){g1.rotation.y=Math.PI/2;g1.scale.set(1.08,1,1.8)}else{g1.rotation.set(Math.PI/2,-.12,0);g1.scale.set(1.12,1,1.9)}}}}
 // Griff des Zugseils
 const griff=new T.Mesh(new T.CylinderGeometry(.018,.018,.42,10),M('#191d24',{roughness:.7}));griff.visible=false;griff.castShadow=true;g.add(griff);
 const E=new T.Euler(),q=new T.Quaternion(),X1="""),
 ("  if(gk){const w={Indy","""  // Am Seil: beide Hände am Griff, der Zug kommt immer von vorn, egal wie das Brett steht
  griff.visible=!!o.seil;if(o.seil){const sx=Math.sin(o.yaw||0)*foot,cz=-Math.cos(o.yaw||0),b=Math.hypot(.14+Math.max(0,sx)*.5,1),P0=an(.2+.42*Math.max(-.35,sx),.2+.04*sw*8,.56*cz),qu=V(cz,0,-sx).multiplyScalar(.1);if(Math.abs(cz)>.8)qu.set(.09,.02,.03);zF.copy(P0).add(qu.clone().multiplyScalar(cz<0?1:-1));zB.copy(P0).add(qu.clone().multiplyScalar(cz<0?-1:1));griff.position.copy(P0);griff.quaternion.setFromUnitVectors(V(0,1,0),qu.clone().normalize())}
  if(gk){const w={Indy"""),
 ("if(w[0]===zB)zF.lerp","if(o.seil);else if(w[0]===zB)zF.lerp"),
 ("beckM.color.set(k?'#8a7a5e':'#2c2f36')","beckM.color.set(k===2?'#e2572b':k?'#8a7a5e':'#2c2f36')"),
 ("return{g:g,pose:pose,brett:brett,kleid}}","return{g:g,pose:pose,brett:brett,wake,griff,kleid}}"),
])
N('r3.js',[
 ("P.mensch.brett.visible=mm&&!SB();P.mensch.brett.rotation.z=P.board.rotation.z;","{const wk=WE==='wake';P.mensch.brett.visible=mm&&!SK;P.mensch.wake.visible=mm&&wk;P.mensch.brett.rotation.z=P.mensch.wake.rotation.z=P.board.rotation.z;if(wk&&!mm&&!P.wakeF){P.wakeF=P.mensch.wake.clone();P.wakeF.scale.set(.95,1,.95);foxT.add(P.wakeF)}if(P.wakeF){P.wakeF.visible=wk&&!mm;P.wakeF.rotation.z=P.board.rotation.z}if(wk)P.board.visible=false}"),
 ("P.mensch.kleid(SK?1:0);","P.mensch.kleid(WE==='wake'?2:SK?1:0);"),
 ("P.mensch.pose({edge:","P.mensch.pose({seil:WE==='wake'&&!f,edge:"),
 (" seilBild(R,mode==='fall');"," "),
 ("else if(P.sk)poseSkel({f,roll,prs,crouch,ux,uy,uz,vxn,spinR,aUp,aTl,aOut,sw,G,k,cl,spr,airK,S,st,wedel:S.t});","else if(P.sk)poseSkel({f,roll,prs,crouch,ux,uy,uz,vxn,spinR,aUp,aTl,aOut,sw,G,k,cl,spr,airK,S,st,wedel:S.t});\n seilBild(R,f,mm);"),
 ("function seilBild(R,f){","function seilBild(R,f,mm){"),
 ("const a=new T.Vector3(R.x+.15,R.y+1.15,-R.d-.45),b","const a=new T.Vector3(R.x+.15,R.y+1.15,-R.d-.45);if(mm){foxP.updateMatrixWorld(true);P.mensch.griff.getWorldPosition(a)}const b"),
])
N('index.html',[("26.12. 17:00","26.12. 17:30")])
# ---- Aare bei Aarau (aare.js): alles, was fürs Wakeboard gilt, gilt auch hier ----
for f in ['berg.js','stadt.js','spiel.js','r3.js','index.html']:
    s=open(P+f).read().replace("WE==='wake'","WA()").replace("SK=w==='stadt'||w==='wake'","SK=w==='stadt'||w==='wake'||w==='aare'")
    open(P+f,'w').write(s)
N('berg.js',[("if(WA()){wakeBau(HB);wakeSpots()}","if(WE==='aare')aareBau(HB);else if(WA()){wakeBau(HB);wakeSpots()}")])
N('spiel.js',[("EVENTS=WA()?EV_WAKE","EVENTS=WE==='aare'?EV_AARE:WA()?EV_WAKE"),("SPOTS=WA()?SP_WAKE","SPOTS=WE==='aare'?SP_AARE:WA()?SP_WAKE"),
 ("if(Math.abs(s.x)>BERG.rand){s.x=Math.sign(s.x)*BERG.rand;","{const R=randAn(s.d,s.x);if(Math.abs(s.x)>R){s.x=Math.sign(s.x)*R;"),("if(s.vx*s.x>0)s.vx=0}","if(s.vx*s.x>0)s.vx=0}}")])
N('stadtbild.js',[("const st=Math.max(a,-60)","if(WA())return B.fertig();\n  const st=Math.max(a,-60)")])
N('mensch.js',[("pf,-.01,-.015,z*.137);o.scale.set(.95,1.25,.42)","pf,-.045,-.02,z*.132);o.scale.set(.75,1.05,.4)")])
N('index.html',[("'wake.js',","'aare.js','wake.js',"),
 ("(WELT==='wake'?'Wakepark am","(WELT==='aare'?'Aare bei Aarau. Kanal, Pont Neuf, Telli, Rohrer Schachen, Biberstein. Die Winde zieht.':WELT==='wake'?'Wakepark am"),
 ("WELT==='wake'?'Welt: Wakepark","WELT==='aare'?'Welt: Aare, Wakeboard':WELT==='wake'?'Welt: Wakepark"),
 ("w==='wild'||w==='wake'","w==='wild'||w==='wake'||w==='aare'"),("wake:'schnee'}","wake:'aare',aare:'schnee'}"),
 ("Stadt, Wakepark)","Stadt, Wakepark, Aare)"),("26.12. 17:30","26.12. 18:30")])
N('r3.js',[
 ("const LICHT=WA()?LICHT_WA","const LICHT=WE==='aare'?LICHT_AA:WA()?LICHT_WA"),
 ("const GR0={","const LICHT_AA=LICHT_WA.map((q,i)=>({...q,d:[0,800,1700,2340][i]}));\nconst GR0={"),
 (" const B=new Bau();for(let d=20;d<BERG.len-20;d+=80)"," if(WE==='aare'){aareFest();}else{\n const B=new Bau();for(let d=20;d<BERG.len-20;d+=80)"),
 ("grundY(d)+.12,-d)}P.fest.add(B.fertig());","grundY(d)+.12,-d)}P.fest.add(B.fertig())}"),
 ("b=new T.Vector3(R.x*.25,grundY(R.d+17)+10.8,-R.d-17);","w=WE==='aare'?windeBei(R.d):null;if(WE==='aare'&&!w){seilM.visible=false;return}if(!mm&&P.pawF)P.pawF.getWorldPosition(a);const b=w?new T.Vector3(w[0],grundY(w[1])+1.7,-w[1]):new T.Vector3(R.x*.25,grundY(R.d+17)+10.8,-R.d-17);"),
 ("// Das Zugseil: von den Händen","""// Aare: Kanalbrücke, Kraftwerk, Pont Neuf, Stadtkirche und Obertorturm, Vogelinseli, Schloss Biberstein, Seilwinden. Alles vereinfacht
// Pont Neuf Aarau: fugenloser Betonkörper aus einem Guss. Unterseite = drei grosse und zwei kleine Bögen, längs durchstossen von einer Ellipse; so entstehen die Ausschnitte in den Pfeilern und die Doppelbögen
function pontNeuf(AG,e,y0){const B=new Bau(),m=O_('holz','#cdb98f',{roughness:.92}),m2=O_('beton','#bba97f',{roughness:.95,side:T.DoubleSide}),asph=M('#4a4c50',{roughness:.95}),geh=M('#a99f8c',{roughness:.95});
 const L=59.5,PF=[-51,-22,22,51],BO=[[-59.5,-52.1,5.2],[-49.9,-23.4,7.2],[-20.6,20.6,8.5],[23.4,49.9,7.2],[52.1,59.5,5.2]],deck=x=>10+1.1*(1-(x/L)**2),breit=y=>7.5+1.3*Math.max(0,Math.min(1,y/11));
 const bogen=x=>{for(const [a,b,h] of BO)if(x>a&&x<b){const t=(x-a)/(b-a)*2-1;return .4+(h-.4)*Math.pow(1-Math.pow(Math.abs(t),2.5),.6)}return -3},ell=z=>Math.abs(z)<5?4.6+3.6*Math.sqrt(1-(z/5)**2):-9,unten=(x,z)=>Math.min(deck(x)-.9,Math.max(bogen(x),ell(z)));
 const xs=[];for(let x=-L;x<=L+.01;x+=.7)xs.push(x);for(const [a,b] of BO)for(const q of [a-.02,a+.02,a+.12,b-.12,b-.02,b+.02])if(q>-L&&q<L)xs.push(q);xs.sort((a,b)=>a-b);
 const zs=[-1,-.86,-.72,-.6,-.575,-.565,-.52,-.42,-.28,-.14,0,.14,.28,.42,.52,.565,.575,.6,.72,.86,1];
 const netz=(us,vs,f,dreh)=>{const p=[],ix=[],n=vs.length;us.forEach((u,r)=>vs.forEach((v,i)=>{p.push(...f(u,v));if(r&&i){const o=r*n+i;dreh?ix.push(o-n-1,o-1,o-n,o-n,o-1,o):ix.push(o-n-1,o-n,o-1,o-n,o,o-1)}}));const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);const h=g.toNonIndexed();h.computeVertexNormals();return h};
 B.add(netz(xs,zs,(x,v)=>{const y=unten(x,v*8.7);return[x,y,v*Math.min(8.75,breit(y))]}),m2,0,y0,-e);
 for(const s of [-1,1]){B.add(netz(xs,[0,.25,.5,.75,1],(x,v)=>{const u=unten(x,s*8.7),o=deck(x)+1.1,y=u+(o-u)*v;return[x,y,s*breit(y)]},s<0),m,0,y0,-e);
  B.add(netz(xs,[0,1],(x,v)=>{const o=deck(x)+1.1;return[x,o,s*(breit(o)-.42*(s>0?1-v:v))]}),m,0,y0,-e);B.add(netz(xs,[0,1],(x,v)=>[x,deck(x)+1.1*(s>0?v:1-v),s*(breit(11)-.42)]),m,0,y0,-e);
  B.add(netz(xs,[0,1],(x,v)=>[x,deck(x)+.12,s>0?8.3-3.8*v:-4.5-3.8*v]),geh,0,y0,-e)}
 B.add(netz(xs,[0,1],(x,v)=>[x,deck(x),4.5-9*v]),asph,0,y0,-e);
 // Fuss der Pfeiler unter der Ellipse und breite Sockel im Wasser
 for(const x of PF){B.add(box(2.4,4.2,16),m,x,y0-1.1,-e);if(Math.abs(x)<40){const g=new T.CylinderGeometry(1.9,2.3,3.4,20);g.scale(1,1,4.6);B.add(g,m2,x,y0-1.2,-e)}}
 for(let x=-50;x<=50;x+=20)for(const s of [-1,1]){B.add(zyl(.06,.09,6,7),mat.gog,x,y0+deck(x)+3,-e+s*4.7);B.add(box(.24,.12,.8),LS,x,y0+deck(x)+6,-e+s*4.3)}
 // Widerlager mit Böschungsmauer
 for(const s of [-1,1])B.add(box(9,11.4,17.6),m,s*(L+4.4),y0+5.4,-e);
 AG.add(B.fertig())}
function aareFest(){const G=e=>grundY(AL-e),aareUfer=uferE,bergY=bergE,AG=new T.Group();AG.rotation.y=Math.PI;AG.position.z=-AL;P.fest.add(AG);const F=(c,o)=>M(c,Object.assign({roughness:.85},o||{})),stein=F('#c9bfa9'),putz=F('#efe8d8'),dach=F('#8a4a34'),sand=F('#c8b48e'),beton=O_('beton','#cdbfa6',{roughness:.85}),gras=F('#5d7a3c'),kies=F('#b8ae9b',{roughness:1}),fen=F('#2b3440',{roughness:.3}),B=new Bau();
 const giebel=(w,h,l,m,x,y,z,ry)=>{const s=new T.Shape();s.moveTo(-w/2,0);s.lineTo(w/2,0);s.lineTo(0,h);s.closePath();const g=new T.ExtrudeGeometry(s,{depth:l,bevelEnabled:false});g.translate(0,0,-l/2);B.add(g,m,x,y,z,0,ry||0,0)};
 // Bogenbrücke: Seitenansicht als Fläche mit Bogenöffnungen, quer über den Fluss
 const bruecke=(d,breit,X0,X1,oben,dick,boegen,m)=>{const y=G(d),s=new T.Shape();s.moveTo(X0,-3);s.lineTo(X1,-3);s.lineTo(X1,oben);s.lineTo(X0,oben);s.closePath();for(const [a,b,h] of boegen){const p=new T.Path();p.moveTo(a,-3);p.lineTo(a,.6);const n=18;for(let i=1;i<n;i++){const t=i/n;p.lineTo(a+(b-a)*t,.6+(h-.6)*Math.pow(Math.sin(Math.PI*t),.62))}p.lineTo(b,.6);p.lineTo(b,-3);p.closePath();s.holes.push(p)}const g=new T.ExtrudeGeometry(s,{depth:breit,bevelEnabled:false,curveSegments:4});g.translate(0,0,-breit/2);B.add(g,m,0,y,-d);for(const q of [-1,1]){B.add(box(X1-X0,1,.35),m,(X0+X1)/2,y+oben+.5,-d+q*(breit/2-.2));for(let x=X0+8;x<X1;x+=16){B.add(zyl(.06,.08,5,6),mat.gog,x,y+oben+3,-d+q*(breit/2-.6));B.add(box(.7,.12,.24),LS,x,y+oben+5.4,-d+q*(breit/2-.9))}}};
 for(const q of KANALBR){const h=q===40;bruecke(q,h?7:5.5,-48,48,8,1.2,[[-23,-1,6.7],[1,23,6.7]],beton);for(const e of h?[1,-1]:[]){const s=schild(0,7,1.1);s.position.set(0,G(q)+7.55,-q+e*3.62);if(e<0)s.rotation.y=Math.PI;AG.add(s)}}
 pontNeuf(AG,PONT,G(PONT));
 // Kraftwerk: Maschinenhaus quer über den Fluss, daneben die Wehrpfeiler
 {const d=1092,y=G(d);B.add(box(44,12,17),putz,-12,y+5,-d);giebel(19,5,46,dach,-12,y+11,-d,Math.PI/2);for(const q of [-1,1])for(let i=0;i<8;i++){B.add(box(2.6,6,.3),fen,-30+i*5.2,y+6,-d+q*8.55)}const w=schild(0,15,2.2);w.position.set(-12,y+9.9,-d-8.9);w.rotation.y=Math.PI;AG.add(w);const w2=schild(0,15,2.2);w2.position.set(-12,y+9.9,-d+8.9);AG.add(w2);for(let i=0;i<6;i++)B.add(box(2,9,12),beton,13+i*7.5,y+2.5,-d);B.add(box(46,1.2,5),beton,32,y+7.4,-d);B.add(box(44,5,1.2),beton,32,y+.6,-d);B.add(zyl(.9,1.2,22,14),stein,-30,y+13,-d)}
 // Stadtkirche: Schiff und hoher Turm mit spitzem Helm, gleich am Rand des Felsens
 {const d=1400,x=aareUfer(d)+50,y=bergY(x,d);B.add(box(13,14,32),putz,x,y+5,-d);giebel(15,9,33,dach,x,y+12,-d);for(let i=0;i<5;i++)B.add(box(.3,6.5,1.5),fen,x-6.6,y+7,-d-12+i*6);B.add(box(8,30,8),putz,x-1,y+14,-d+20);for(const s of [-1,1])for(const e of [-1.6,1.6])B.add(box(.2,3.6,1.3),fen,x-1+s*4.02,y+24,-d+20+e);B.add(box(.2,2.6,2.6),MM.weiss,x-5.1,y+19.5,-d+20);giebel(8.6,5,8.4,dach,x-1,y+29,-d+20);B.add(new T.ConeGeometry(3.4,15,4),dach,x-1,y+38,-d+20,0,Math.PI/4);B.add(zyl(.07,.07,3,5),mat.gold,x-1,y+46.5,-d+20)}
 // Obertorturm: schlanker Torturm mit steilem Dach
 {const d=1615,x=aareUfer(d)+88,y=bergY(x,d);B.add(box(9.5,44,9.5),stein,x,y+20,-d);for(let i=0;i<5;i++)B.add(box(.2,2,1),fen,x-4.8,y+10+i*7,-d);B.add(box(.2,4.6,4.6),MM.weiss,x-4.85,y+36,-d);B.add(new T.ConeGeometry(7.6,13,4),dach,x,y+48.5,-d,0,Math.PI/4);B.add(box(1.6,3.4,1.6),putz,x,y+55.5,-d);B.add(new T.ConeGeometry(1.4,3.6,4),dach,x,y+59,-d,0,Math.PI/4)}
 // Uferweg mit Mauer vor der Altstadt
 for(let d=1300;d<1780;d+=10){if(Math.abs(d+5-PONT)<14)continue;const x=aareUfer(d+5)+1.2;B.add(box(1.2,2.4,10.1),stein,x,G(d+5)+.4,-(d+5))}
 // Vogelinseli: Kiesbank mit Gras, Büschen und Vögeln
 {const x=-INSELI.x,d=AL-INSELI.d,y=G(d),e=(r,h,m,dy,sx,sz)=>{const g=new T.SphereGeometry(r,22,10,0,6.3,0,1.5);g.scale(sx,h/r,sz);B.add(g,m,x,y+dy,-d-4)};e(6,1,kies,-.35,1,2.6);e(4.6,1.5,gras,-.3,1,2.5);const st=[[-1.5,-13],[1.2,-9],[-2,8],[.5,12],[-2.4,2]];for(const [a,b] of st){B.add(zyl(.1,.16,1.8,5),MM.balken2,x+a,y+1.6,-d-4+b);const g=new T.IcosahedronGeometry(1.5,1);g.scale(1,.85,1);B.add(g,gras,x+a,y+3,-d-4+b)}for(let i=0;i<7;i++){const a=x+3.4*Math.cos(i*2.1),b=-d-4+9*Math.sin(i*1.7),g=new T.SphereGeometry(.2,8,6);g.scale(.8,.8,1.5);B.add(g,MM.weiss,a,y+1+.05*i,b);const h=new T.SphereGeometry(.1,6,5);B.add(h,MM.weiss,a,y+1.22+.05*i,b-.26)}}
 // Verzweigung: Landspitze zwischen den beiden Armen
 {const e=GABEL+34,x=-(aareUfer(e)+10);for(let i=0;i<5;i++){const g=new T.SphereGeometry(7-i*.9,16,8,0,6.3,0,1.5);g.scale(1,.24,2.4);B.add(g,i%2?gras:kies,x+i*3,G(e)-.2,-e+i*7)}}
 AG.add(B.fertig());
 // Seilwinden: Rahmen, Motor und Trommel
 for(const [x,d] of WINDEN){const W=new Bau(),e=AL-d,y=G(e)+(x===INSELI.x?.95:8.1);W.add(box(1.5,.12,2.2),mat.gog,0,.1,0);for(const s of [-.6,.6]){W.add(box(.1,1.5,.1),MM.farbe[1],s,.8,.7);W.add(box(.1,.1,1.7),MM.farbe[1],s,1.45,0)}W.add(zyl(.5,.5,.12,22),MM.stahl,-.42,1.25,.3,0,0,Math.PI/2);W.add(zyl(.5,.5,.12,22),MM.stahl,.42,1.25,.3,0,0,Math.PI/2);W.add(zyl(.36,.36,.8,18),MM.weiss,0,1.25,.3,0,0,Math.PI/2);W.add(box(.8,.7,.8),MM.farbe[0],0,.6,-.6);W.add(zyl(.09,.09,.6,8),MM.stahl,.5,1,-.8);const g=W.fertig();g.scale.setScalar(1.25);g.position.set(x,y,-d);P.fest.add(g)}}
// Das Zugseil: von den Händen"""),
])

# ---- Winchsurfen: Surfbrett und nackte Füsse, Seil loslassen ----
N('spiel.js',[("g0=(WA()?.185:0)","g0=(WA()?(WE==='aare'&&!windeBei(s.d)?.06:.185):0)")])
N('index.html',[("Kanal, Pont Neuf, Telli, Rohrer Schachen, Biberstein. Die Winde zieht.","Zwei Spots, je eine Winde, ein Kilometer Seil: Homespot im Kanal und Pont Neuf."),("'Welt: Aare, Wakeboard'","'Welt: Aare, Winchsurfen'"),
 ("<div class=\"grp\"><h3>Sterne und Münzen</h3>","<div class=\"grp\"><h3>Wakepark und Aare</h3>\n<p><b>Wakepark:</b> Die Seilbahn zieht dich über den See. Lenken, Springen und Tricks sind wie auf dem Snowboard.</p>\n<p><b>Aare, Winchsurfen:</b> Eine Winde zieht dich gegen die Strömung. Am Homespot steht sie auf der mittleren Kanalbrücke, bei der Pont Neuf auf dem Vogelinseli. Dort ist die Fahrt fertig.</p></div>\n<div class=\"grp\"><h3>Sterne und Münzen</h3>")])
N('mensch.js',[(" // Griff des Zugseils\n",""" // Surfbrett: kurz und breit mit Schwalbenschwanz, ohne Bindung. Darauf stehen nackte Füsse
 const surf=new T.Group();surf.visible=false;g.add(surf);{
  const Zv=-.98,Zh=.86,hw=z=>{const t=(z-Zv)/(Zh-Zv);return .29*Math.pow(Math.sin(Math.PI*Math.min(1,.02+t*.86)),.62)*(t>.97?.93:1)},hy=z=>.035+(z<-.2?.24*(z+.2)**2:.05*(z+.2)**2),dk=.052;
  const bild=unten=>{const c=document.createElement('canvas');c.width=1024;c.height=384;const x=c.getContext('2d');x.fillStyle=unten?'#0f8f8a':'#f6f2e8';x.fillRect(0,0,1024,384);x.fillStyle=unten?'#f0a03c':'#0f8f8a';x.beginPath();x.moveTo(0,0);x.bezierCurveTo(260,60,210,330,0,384);x.fill();x.fillStyle='#e2572b';x.beginPath();x.moveTo(1024,0);x.lineTo(830,0);x.bezierCurveTo(700,130,700,250,830,384);x.lineTo(1024,384);x.fill();x.fillStyle='#8a6a4a';x.fillRect(0,190,1024,4);const B=unten?470:330;wort(x,350,192-B*HOCH/2-(unten?0:64),B,unten?'#ffffff':DUNKEL,unten?MINT:PETROL);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t};
  const nz=56,nx=8;for(const oben of [true,false]){const p=[],uv=[],ix=[];for(let i=0;i<=nz;i++){const t=i/nz,z=Zv+(Zh-Zv)*t,w=hw(z);for(let k=0;k<=nx;k++){const u=-1+2*k/nx,kerbe=t>.86?(t-.86)/.14*.17*(1-Math.abs(u)):0;p.push(u*w,hy(z)+(oben?dk*(1-.55*u**4):.012*Math.abs(u)**4),z-kerbe);uv.push(t,.5+.5*u*w/.29);if(i<nz&&k<nx){const a=i*(nx+1)+k,b=a+nx+1;oben?ix.push(a,b,a+1,a+1,b,b+1):ix.push(a,a+1,b,a+1,b+1,b)}}}const e=new T.BufferGeometry();e.setAttribute('position',new T.Float32BufferAttribute(p,3));e.setAttribute('uv',new T.Float32BufferAttribute(uv,2));e.setIndex(ix);e.computeVertexNormals();const m=new T.Mesh(e,M('#ffffff',{map:bild(!oben),roughness:.16}));m.castShadow=m.receiveShadow=true;surf.add(m)}
  {const p=[],ix=[];for(const s of [-1,1])for(let i=0;i<=nz;i++){const z=Zv+(Zh-Zv)*i/nz,w=hw(z)*s,b=p.length/3;p.push(w,hy(z)+.012,z,w*1.02,hy(z)+.02,z,w,hy(z)+dk*.45,z);if(i<nz)for(const k of [0,1])ix.push(b+k,b+k+1,b+k+3,b+k+1,b+k+4,b+k+3)}const e=new T.BufferGeometry();e.setAttribute('position',new T.Float32BufferAttribute(p,3));e.setIndex(ix);e.computeVertexNormals();surf.add(new T.Mesh(e,M('#efe9da',{roughness:.2,side:T.DoubleSide})))}
  const schw=M('#191d24',{roughness:.75});for(const x of [-.17,.17]){const f=new T.Mesh(new T.BoxGeometry(.012,.11,.12),schw);f.position.set(x,hy(.62)-.05,.62);f.rotation.x=-.3;surf.add(f)}
  const pad=new T.Mesh(new T.BoxGeometry(.34,.012,.3),schw);pad.position.set(0,hy(.5)+dk+.004,.5);surf.add(pad);
  for(const z of [-.44,.44]){const b=new T.Group();b.name='bindung';b.position.set(.01,hy(z)+dk,z);b.rotation.y=z<0?.42:-.08;surf.add(b);const f=new T.Mesh(new T.CapsuleGeometry(.047,.15,6,14),haut);f.rotation.z=Math.PI/2;f.scale.set(.75,1,1.1);f.position.set(.02,.036,0);b.add(f);const h=new T.Mesh(new T.CapsuleGeometry(.046,.17,6,12),haut);h.position.set(-.055,.13,0);h.rotation.z=.06;b.add(h);for(let i=0;i<5;i++){const t=new T.Mesh(new T.SphereGeometry(.0165-.0015*i,8,6),haut);t.position.set(.135-.012*i*i*.35,.022,(i-2)*.024*(z<0?1:1));b.add(t)}for(const o of b.children)o.castShadow=true}}
 // Griff des Zugseils
"""),
 ("return{g:g,pose:pose,brett:brett,wake,griff,kleid}}","return{g:g,pose:pose,brett:brett,wake,surf,griff,kleid}}"),
 # ---- Bewegungen weicher und mit mehr Stil (Nero 25.12.2026) ----
 ("(gk?.17*gk:0)-(first?.12:0),150,15),.02,.5);","(gk?.17*gk:0)-(first?.12:0)+(o.hang||0)*.3,118,14.5),.02,.52);"),
 ("const H=V(-c*.42+(f?0:roll*.12),1.0-c,-prs*.3);","const H=V(-c*.42+(f?0:roll*.12)+(o.kante||0)*.1,1.0-c,-prs*.3);"),
 ("+(1-S.brk)*.08,90,12);","+(1-S.brk)*.08,90,14);"),
 ("E.set(0,spr('mh',want,100,14),","E.set(-(o.kante||0)*.32*foot*0,spr('mh',want,70,14),"),
 ("  if(gk){const w={Indy","""  // Stil: die Arme schwingen dem Bogen nach, und nach einem starken Trick reisst er die Arme hoch
  if(!f){const b=spr('sb',vxn,34,8.5);zF.x+=b*.1*foot;zF.y+=Math.abs(b)*.1;zB.y+=Math.abs(b)*.16;zB.z+=Math.abs(b)*.06}
  {const j=spr('ju',o.jubel?1:0,60,11);if(j>.02&&!gk){const w=Math.sin(t*9)*.05*j;if(!o.seil)zF.lerp(an(.18,1.02+w,-.42),Math.min(1,j));zB.lerp(an(.1,1.05-w,.46),Math.min(1,j)*(o.seil?.9:1))}}
  if(gk){const w={Indy"""),
])
N('r3.js',[
 ("P.mensch.wake.visible=mm&&wk;","P.mensch.wake.visible=mm&&WE==='wake';P.mensch.surf.visible=mm&&WE==='aare';P.mensch.surf.rotation.z=P.board.rotation.z;"),
 ("P.mensch.pose({seil:WA()&&!f,","P.mensch.pose({seil:WA()&&!f&&(WE!=='aare'||!!windeBei(R.d)),hang:last.hang||0,kante:last.kan||0,jubel:!S.air&&!S.grind&&!f&&R.trickS>=84&&R.trickT>.9,"),
 ("roll=spr('rl',roll+(S.grind?Math.sin(S.t*9)*.06:0),150,15);","roll=spr('rl',roll+(S.grind?Math.sin(S.t*9)*.06:0),88,16.5);"),
 ("last.cv=(last.cv||0)+(carve-(last.cv||0))*.2;","last.cv=(last.cv||0)+(carve-(last.cv||0))*(1-Math.exp(-dtR*9));"),
 (" let yaw=-st.th-last.cv,pitch=0,drop=0;",""" // In der Luft zieht er die Knie an und streckt sie vor der Landung
 {const h=S.air&&!f&&st.flip===null?Math.max(0,1-Math.abs(R.vy)/3.6)*Math.min(1,S.airT*3):0;last.hang=(last.hang||0)+(h-(last.hang||0))*(1-Math.exp(-dtR*7));last.kan=(last.kan||0)+((S.air||S.grind?0:klem((S.vx||0)*.3,-1,1))-(last.kan||0))*(1-Math.exp(-dtR*6))}
 let yaw=-st.th-last.cv,pitch=0,drop=0;"""),
])
N('index.html',[("26.12. 18:30","26.12. 19:00")])
# ---- Schräglage (form.js): neue Formen, krumme Rails, Hüften, Reifen, Trampoline ----
N('berg.js',[
 ("  else if(f.t==='rinne'){","  else if(f.t==='vulkan'){const q2=Math.hypot(x-f.x,d-f.c);if(q2<f.R)y+=f.h*(1-glatt((q2-f.kr)/(f.R-f.kr)))-(q2<f.kr?f.h*.34*(1-(q2/f.kr)**2):0)}\n  else if(f.t==='rinne'){"),
 ("if(Math.abs(x-o.x)<o.hw)return","if(Math.abs(x-kickX(o,u/K.dep))<o.hw)return"),
 ("h:K.top*KV(u/K.dep)}","h:K.top*KV(u/K.dep)*(o.q?1-.16*Math.sign(o.q)*klem((x-kickX(o,u/K.dep))/o.hw,-1,1)*u/K.dep:1)}"),
 ("rinne'){const e=","rinne'){const e="),
 ("const HB={kick,","const HB={nach:[],kick,"),
 ("else if(WE==='wild')wildBau(HB);","else if(WE==='wild')wildBau(HB);else if(WE==='form')formBau(HB);"),
 (" if(typeof muenzenBau==='function')"," HB.nach.forEach(f=>f());\n if(typeof muenzenBau==='function')"),
])
s=open(P+'spiel.js').read()
for a,b,n in [
 ("EVENTS=WE==='aare'?EV_AARE","EVENTS=WE==='form'?EV_FORM:WE==='aare'?EV_AARE",1),("SPOTS=WE==='aare'?SP_AARE","SPOTS=WE==='form'?SP_FORM:WE==='aare'?SP_AARE",1),
 ("if(s.grind){const o=s.grind.o;s.x+=(o.x-s.x)*Math.min(1,dt*14);s.vx=0;const u=s.d-o.d;s.y=bergY(o.x,s.d)","if(s.grind){const o=s.grind.o,rx=railX(o,s.d);s.x+=(rx-s.x)*Math.min(1,dt*(o.kr?30:14));s.vx=0;const u=s.d-o.d;s.y=bergY(rx,s.d)",1),
 ("const dx=Math.abs(o.x-s.x),dd=o.d-s.d,durch=o.d>d0&&o.d<=s.d;","const X=o.t==='rail'?railX(o,s.d):o.x,dx=Math.abs(X-s.x),dd=o.d-s.d,durch=o.d>d0&&o.d<=s.d;if(spezial(o,s,dx,dd,durch,hoch))return;",1),
 ("s.x+=(o.x-s.x)*Math.min(1,dtR3*F*(u>-2?5:2.4))","s.x+=(X-s.x)*Math.min(1,dtR3*F*(u>-2?5:2.4))",1),
 ("s.x+=(o.x-s.x)*Math.min(1,dtR3*6*(F-1))","s.x+=(X-s.x)*Math.min(1,dtR3*6*(F-1))",1),
 ("dx<1){s.x=o.x+(s.x<o.x?-1:1)*1;s.vx*=.3}","dx<1){s.x=X+(s.x<X?-1:1)*1;s.vx*=.3}",1),
 ("s.y=bergY(s.x,o.d+K.dep)+K.top;","s.y=bergY(s.x,o.d+K.dep)+K.top;if(o.q)s.vx=s.vx*.4+o.q;",1),
 ("else if(kk){s.x=klem(s.x,kk.o.x-kk.o.hw*.95,kk.o.x+kk.o.hw*.95);","else if(kk){const X=kickX(kk.o,(s.d-kk.o.d)/KICK[kk.o.kind].dep);if(kk.o.sk)s.x+=X-kickX(kk.o,Math.max(0,(s.d-dz-kk.o.d)/KICK[kk.o.kind].dep));s.x=klem(s.x,X-kk.o.hw*.95,X+kk.o.hw*.95);",1),
 ("s.gv=Math.min(s.gv,sl+4.6)}","s.gv=Math.min(s.gv,sl+(WE==='form'?6.4:4.6))}",1),
 ("vh=klem(Math.abs(s.vx)*.3,2.5,5.6)","vh=klem(Math.abs(s.vx)*.3,2.5,5.6)*(PIPE.tief>8?1.22:1)",1)]:
    assert s.count(a)==n,(a,s.count(a));s=s.replace(a,b)
open(P+'spiel.js','w').write(s)
N('index.html',[("'wild.js',","'wild.js','form.js',"),
 ("(WELT==='aare'?'Aare bei","(WELT==='form'?'Schräglage. Ein Park mit Hüften, Vulkanen, krummen Rails, Trampolinen und Reifen.':WELT==='aare'?'Aare bei"),
 ("WELT==='aare'?'Welt: Aare","WELT==='form'?'Welt: Schräglage, Snowboard':WELT==='aare'?'Welt: Aare"),
 ("||w==='aare')WELT=w","||w==='aare'||w==='form')WELT=w"),("{schnee:'wild',wild:'stadt'","{schnee:'form',form:'wild',wild:'stadt'"),
 ("(Piz Kante, Hinterland,","(Piz Kante, Schräglage, Hinterland,"),("26.12. 19:00","26.12. 21:00")])
N('r3.js',[
 ("if(WE==='wild'){world.add(P.fest);return}","if(WE==='wild'||WE==='form'){world.add(P.fest);return}"),
 ("WE==='wild'?LICHT_WI:","WE==='wild'?LICHT_WI:WE==='form'?LICHT_FO:"),
 ("const GR0={","const LICHT_FO=lichtListe([\n {d:0,o:'#1650a4',m:'#66a2e4',h:'#e8f1f8',f:'#d6e4f0',hs:'#a4c6f4',hg:'#ecf0f6',hi:.95,s:'#fff0da',si:4.7,p:[.5,.55,-.67],n:0},\n {d:1400,o:'#2a5ca6',m:'#86b0de',h:'#f6e6cc',f:'#dedfe0',hs:'#aac2e8',hg:'#eee8e4',hi:.95,s:'#ffe2b4',si:4.8,p:[.6,.38,-.7],n:0},\n {d:2300,o:'#35408c',m:'#a07fc0',h:'#ffb07a',f:'#dcb6b0',hs:'#a496e0',hg:'#ccb0c8',hi:1.02,s:'#ffa860',si:4.8,p:[.66,.2,-.72],n:.06},\n {d:3000,o:'#1c1c56',m:'#6a3f98',h:'#ff7f6a',f:'#94709c',hs:'#9484dc',hg:'#a288bc',hi:1.1,s:'#ff8a5c',si:3,p:[.68,.14,-.72],n:.45},\n {d:3780,o:'#100e38',m:'#3c2a74',h:'#d0587c',f:'#5e4c80',hs:'#8c8ce4',hg:'#9088c0',hi:1.25,s:'#d8c0ff',si:2.4,p:[.5,.4,-.76],n:.7}]);\nconst GR0={"),
 ("const FK={s:'#2f9e58',m:'#2f7fc4',xl:'#d1343f'}","const FK={s:'#2f9e58',m:'#2f7fc4',xl:'#d1343f',steil:'#f08a24',lang:'#7a3fd0',mega:'#e0247a'}"),
 ("const x=o.x+u*(w+(out?fl*(.2+t):0)),d=o.d+L*t;return[x-o.x,(out?bergY(x,d)-.4:bergY(x,d)+K.top*KV(t))-y0","const x=kickX(o,t)+u*(w+(out?fl*(.2+t):0)),d=o.d+L*t;return[x-o.x,(out?bergY(x,d)-.4:bergY(x,d)+K.top*KV(t)*(o.q?1-.16*Math.sign(o.q)*u*t:1))-y0"),
 ("const bk=u=>{const x=o.x+u*","const bk=u=>{const x=kickX(o,1)+u*"),
 # krumme Rails: feinere Stücke, seitlich versetzt und gedreht
 ("n=Math.max(4,Math.round(o.len/2.4))","n=Math.max(4,Math.round(o.len/(o.kr?1.2:2.4)))"),
 ("Y=d=>bergY(o.x,d)+rhAt(o,d-o.d)-y0;\n const teil=(d1,d2,h1,h2)=>{","Y=d=>bergY(railX(o,d),d)+rhAt(o,d-o.d)-y0;\n const teil=(d1,d2,h1,h2)=>{const x1=railX(o,d1)-o.x,x2=railX(o,d2)-o.x,mx=(x1+x2)/2,gi=o.kr?-Math.atan2(x2-x1,d2-d1):0;"),
 ("B.add(zyl(.36,.36,ln,10),m,0,my-.36,mz,Math.PI/2+a);B.add(box(.44,.09,ln),mat.snow,0,my-.03,mz,a)","B.add(zyl(.36,.36,ln,10),m,mx,my-.36,mz,Math.PI/2+a,0,-gi);B.add(box(.44,.09,ln),mat.snow,mx,my-.03,mz,a,gi)"),
 ("B.add(box(1.15,.14,ln),MM.belag,0,my-.07,mz,a);{const H=rhAt(o,(d1+d2)/2-o.d);B.add(box(1.05,H*.8,ln*.99),m,0,my-.1-H*.4,mz,a)}","B.add(box(1.15,.14,ln*(o.kr?1.06:1)),MM.belag,mx,my-.07,mz,a,gi);{const H=rhAt(o,(d1+d2)/2-o.d);B.add(box(1.05,H*.8,ln*(o.kr?1.05:.99)),m,mx,my-.1-H*.4,mz,a,gi)}"),
 ("B.add(zyl(.09,.09,ln,8),MM.stahl,-.13,my-.09,mz,Math.PI/2+a);B.add(zyl(.09,.09,ln,8),MM.stahl,.13,my-.09,mz,Math.PI/2+a)","B.add(zyl(.09,.09,ln,8),MM.stahl,mx-.13,my-.09,mz,Math.PI/2+a,0,-gi);B.add(zyl(.09,.09,ln,8),MM.stahl,mx+.13,my-.09,mz,Math.PI/2+a,0,-gi)"),
 ("if(!o.box&&i%2===0){","if(!o.box&&i%(o.kr?4:2)===0){"),
 ("o.holz?MM.balken2:o.dorf?mat.gog:m,0,Y(a)-H/2-.1,-(a-o.d))","o.holz?MM.balken2:o.dorf?mat.gog:m,railX(o,a)-o.x,Y(a)-H/2-.1,-(a-o.d))"),
 ("return bergY(o.x,u)+rhAt(o,u-o.d)","return bergY(railX(o,u),u)+rhAt(o,u-o.d)"),
 # Pipes in anderer Grösse
 ("10,10.9,14],pos=[],uv=[],col=[],ag=[],ab=[],idx=[];","10,10.9,14].map(v=>v*PIPE.R/11),sc=PIPE.R/11,pos=[],uv=[],col=[],ag=[],ab=[],idx=[];"),
 ("(Math.abs(u)>12?-.5:.06)","(Math.abs(u)>12*sc?-.5:.06)"),("Math.abs(u)>10.5?1:.86+.14*Math.min(1,Math.abs(u)/10)","Math.abs(u)>10.5*sc?1:.86+.14*Math.min(1,Math.abs(u)/10/sc)"),
 ("for(const u of [9.75,10.25])","for(const u of [9.75*sc,10.25*sc])"),
 ("function dingBau(o){","""function reifenBau(o){const g=new T.Group(),B=new Bau(),m=[MM.farbe[1],MM.weiss],n=20,y=o.h;for(let i=0;i<n;i++){const a=(i+.5)/n*6.2832,s=new T.TorusGeometry(o.r0+.2,.2,8,5,6.2832/n*1.02);s.rotateZ(a-3.1416/n);B.add(s,m[i%2],0,y,0)}for(const s of [-1,1])B.add(zyl(.09,.12,y+1,7),mat.gog,s*(o.r0+.45),y/2-.5,0);g.add(B.fertig());return g}
function bonkBau(o){const B=new Bau();const m=MM.farbe[o.k%4];B.add(zyl(.42,.42,1.5,18),m,0,.75,0);for(const y of [.25,.75,1.25])B.add(zyl(.45,.45,.07,18),MM.weiss,0,y,0);B.add(zyl(.36,.36,.05,18),mat.gog,0,1.52,0);return B.fertig()}
function trampBau(){const B=new Bau();const r=new T.TorusGeometry(2.3,.16,8,26);r.rotateX(Math.PI/2);B.add(r,MM.farbe[1],0,.42,0);B.add(zyl(2.2,2.2,.05,26),mat.gog,0,.4,0);const q=new T.TorusGeometry(1.1,.05,6,22);q.rotateX(Math.PI/2);B.add(q,MM.weiss,0,.44,0);for(let i=0;i<8;i++)B.add(zyl(.05,.05,.8,5),MM.stahl,2.3*Math.cos(i*.785),0,2.3*Math.sin(i*.785));return B.fertig()}
function dingBau(o){if(o.t==='reifen')return reifenBau(o);if(o.t==='bonk')return bonkBau(o);if(o.t==='tramp')return trampBau();"""),
])

# ---- Aare: zwei Spots, Wasser aus einer fertigen Textur (das Ruckeln kam vom Wasser) ----
N('spiel.js',[("const a=P?P.a:at===undefined?E.a:at,","const a=(typeof aareStart==='function'?aareStart:q=>q)(P?P.a:at===undefined?E.a:at),"),("ende:E.b||(","ende:E.b||(WE==='aare'?aareEnde(a):"),
 ("  else if(o.t==='stamm'){","  else if(o.t==='pfeiler'){if(Math.abs(dd)<8.6&&dx<o.r&&hoch<9){s.x=o.x+(s.x<o.x?-1:1)*(o.r+.05);s.vx*=.3}}\n  else if(o.t==='stamm'){")])
N('r3.js',[("uv.push(x*.82,d);if(r&&i){const o=r*n+i;","uv.push(WE==='aare'?X:x*.82,WE==='aare'?-d:d);if(r&&i){const o=r*n+i;"),
 ("function dingBau(o){","function dingBau(o){if(o.t==='pfeiler')return new T.Group();"),
 ("if(SK){for(let x=0;x<=R+4;x+=1.7)a.push(x)}","if(SK){for(let x=0;x<=R+4;x+=x<30?1.7:3.4)a.push(x)}" ),
 ("new T.Vector3(w[0],grundY(w[1])+1.7,-w[1])","new T.Vector3(w[0],grundY(w[1])+(w[0]?2.4:9.6),-w[1])"),
 ("QL.pr=f;","QL.pr=f;if(api.graf===2&&sun.shadow.mapSize.x>1024){sun.shadow.mapSize.set(1024,1024);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}}")])
o=open(P+'optik.js').read()
i=o.index("export function wasserMat()");j=o.index("// ---- Nachbearbeitung")
o=o[:i]+"""// Wellen und Schaum einmal vorgerechnet: rot und grün = Neigung, blau = Höhe, alpha = Schaummuster. Im Bild sind es nur noch drei Textur-Zugriffe
let WT=null;function wellTex(){if(WT)return WT;const N=256,H=new Float32Array(N*N),A=new Float32Array(N*N),D=new Uint8Array(N*N*4);const ok=(Z,f,g,s)=>{const w=new Float32Array(f*f);for(let i=0;i<f*f;i++){const q=Math.sin(i*12.9898+s*78.233)*43758.5453;w[i]=q-Math.floor(q)}for(let y=0;y<N;y++)for(let x=0;x<N;x++){const u=x/N*f,v=y/N*f,i=Math.floor(u),j=Math.floor(v);let a=u-i,b=v-j;a=a*a*(3-2*a);b=b*b*(3-2*b);const k=(p,q)=>w[(q%f)*f+p%f];Z[y*N+x]+=g*((k(i,j)*(1-a)+k(i+1,j)*a)*(1-b)+(k(i,j+1)*(1-a)+k(i+1,j+1)*a)*b)}};
 ok(H,8,.55,1);ok(H,18,.28,2);ok(H,40,.17,3);ok(A,14,.6,4);ok(A,34,.4,5);const c=v=>Math.max(0,Math.min(255,Math.round(v*255)));
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const k=y*N+x,dx=H[y*N+(x+1)%N]-H[y*N+(x+N-1)%N],dy=H[((y+1)%N)*N+x]-H[((y+N-1)%N)*N+x];D[k*4]=c(.5+dx*4);D[k*4+1]=c(.5+dy*4);D[k*4+2]=c(H[k]);D[k*4+3]=c(A[k])}
 WT=new T.DataTexture(D,N,N,T.RGBAFormat);WT.wrapS=WT.wrapT=T.RepeatWrapping;WT.minFilter=T.LinearMipmapLinearFilter;WT.magFilter=T.LinearFilter;WT.generateMipmaps=true;WT.anisotropy=2;WT.needsUpdate=true;return WT}
export function wasserMat(){const m=new T.MeshStandardMaterial({color:'#16505a',roughness:.09,metalness:.05,envMapIntensity:1.9});m.onBeforeCompile=q=>{q.uniforms.t=WU.t;q.uniforms.wt={value:wellTex()};
 q.vertexShader=q.vertexShader.replace('#include <common>','#include <common>\\nvarying vec2 vQ;').replace('#include <begin_vertex>','#include <begin_vertex>\\nvQ=uv;');
 q.fragmentShader=q.fragmentShader.replace('#include <common>','#include <common>\\nvarying vec2 vQ;uniform float t;uniform sampler2D wt;vec3 o_g=vec3(0.);float o_s=0.;')
  .replace('#include <color_fragment>',`#include <color_fragment>
{vec2 p=vQ;vec4 A=texture2D(wt,p*vec2(.11,.04)-vec2(0.,fract(t*.29))),C=texture2D(wt,p*vec2(.29,.1)+vec2(.37-fract(t*.03),-fract(t*.51))),S=texture2D(wt,p*vec2(.12,.018)-vec2(0.,fract(t*.16)));
float a=A.b*.6+C.b*.4,na=1.-smoothstep(40.,160.,length(vViewPosition))*.75;vec2 gr=((A.rg-.5)*.62+(C.rg-.5)*.5)*vec2(1.,.5)*na;o_g=(viewMatrix*vec4(gr.x,0.,-gr.y,0.)).xyz;
o_s=clamp(smoothstep(.6,.76,S.a)*smoothstep(.42,.66,C.a)*.6,0.,1.);diffuseColor.rgb=mix(diffuseColor.rgb*(.7+.6*a),vec3(.8,.88,.9),o_s);}`)
  .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\\nroughnessFactor=mix(roughnessFactor,.8,o_s);').replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\\nnormal=normalize(normal-o_g);')};return m}
"""+o[j:]
open(P+'optik.js','w').write(o)
# ---- Laubbäume: Schatten kommt von einfachen Körpern statt von jedem Blatt ----
N('r3.js',[
 ("const t=teile(),b=t.laub(),nl=l.filter(o=>Math.abs(o.x)<R+22);mk(b.g,b.lm,nl,nah,true);mk(b.s,b.sm,nl,nah,true);mk(t.laubFern(),treeM,l.filter(o=>Math.abs(o.x)>=R+22),nah,false);",
  "const t=teile(),b=t.laub(),bei=o=>Math.abs(o.x)<(WE==='aare'?aareUfer(o.d)+13:R+22),nl=l.filter(bei);mk(b.g,b.lm,nl,nah,false);mk(b.s,b.sm,nl,nah,false);mk(t.laubFern(),schatM,nl,nah,true);mk(t.laubFern(),treeM,l.filter(o=>!bei(o)),nah,false);"),
 ("const treeG=[],","const schatM=new T.MeshBasicMaterial({colorWrite:false,depthWrite:false});\nconst treeG=[],")])
# Rand der Pipes überdeckt die abgesenkten Geländepunkte ganz
N('r3.js',[("14].map(v=>v*PIPE.R/11),sc=PIPE.R/11,","14].map(v=>Math.abs(v)===14?Math.sign(v)*(PIPE.R+4.6):v*PIPE.R/11),sc=PIPE.R/11,"),("(Math.abs(u)>12*sc?-.5:.06)","(Math.abs(u)>PIPE.R+4?-.5:.06)")])

# ---- App: Platz für die Kamera-Insel ----
N('index.html',[("padding-left:max(24px,env(safe-area-inset-left))","padding-left:max(24px,env(safe-area-inset-left),var(--rl,0px))"),("schrift(String(s.score),18*k,","schrift(String(s.score),Math.max(18*k,window.RANDL||0),"),("26.12. 21:00","26.12. 22:00")])

# ---- Aare nach echten Kartendaten (25.12.2026): Ufer links und rechts verschieden, Wasser hinter den Landstreifen, Bauwerke am echten Ort ----
N('r3.js',[
 ("for(let d=-60;d<=BERG.len+60;d+=2.6,r++)us.forEach((x,i)=>{const u=uferX(d),X=x/33*(u+1);p.push(X,wakeY(Math.max(-u,Math.min(u,X)),d)+.05,-d);",
  "for(let d=-60;d<=BERG.len+(WE==='aare'?330:60);d+=2.6,r++)us.forEach((x,i)=>{const u=uferX(d,x),X=x/33*(u+1);p.push(X,wakeY(Math.sign(x)*Math.min(u,Math.abs(X)),d)+.05,-d);"),
 ("see.position.set(0,y-.1,-BERG.len-55-1300);P.fest.add(see)}","see.position.set(0,y-.1,-BERG.len-55-1300);if(WE!=='aare')P.fest.add(see)}"),
 ("bei=o=>Math.abs(o.x)<(WE==='aare'?aareUfer(o.d)+13:R+22)","bei=o=>Math.abs(o.x)<(WE==='aare'?aareUfer(o.d,o.x)+13:R+22)"),
 (" AG.add(B.fertig())}\nfunction aareFest(){"," const g=B.fertig(),Pv=new T.Group();Pv.position.set(0,0,-e);g.position.z=e;Pv.rotation.y=Math.atan(PSCHIEF);Pv.add(g);AG.add(Pv)}\nfunction aareFest(){")])
s=open(P+'r3.js').read()
i=s.index("function aareFest(){");j=s.index("g.position.set(x,y,-d);P.fest.add(g)}}",i)+len("g.position.set(x,y,-d);P.fest.add(g)}}")
s=s[:i]+r'''function aareFest(){const E=d=>AL-d,G=e=>grundY(AL-e),TY=e=>tiefY(AL-e),bY=(xe,e)=>bergY(-xe,AL-e),AG=new T.Group();AG.rotation.y=Math.PI;AG.position.z=-AL;P.fest.add(AG);const F=(c,o)=>M(c,Object.assign({roughness:.85},o||{})),stein=F('#c9bfa9'),putz=F('#efe8d8'),dach=F('#8a4a34'),beton=O_('beton','#cdbfa6',{roughness:.85}),fen=F('#2b3440',{roughness:.3}),gitter=F('#5d6b5a',{roughness:.6}),B=new Bau();
 const giebel=(w,h,l,m,x,y,z,ry)=>{const s=new T.Shape();s.moveTo(-w/2,0);s.lineTo(w/2,0);s.lineTo(0,h);s.closePath();const g=new T.ExtrudeGeometry(s,{depth:l,bevelEnabled:false});g.translate(0,0,-l/2);B.add(g,m,x,y,z,0,ry||0,0)};
 // Bogenbrücke: Seitenansicht als Fläche mit Bogenöffnungen, quer über den Fluss
 const bruecke=(d,breit,X0,X1,oben,dick,boegen,m)=>{const y=G(d),s=new T.Shape();s.moveTo(X0,-3);s.lineTo(X1,-3);s.lineTo(X1,oben);s.lineTo(X0,oben);s.closePath();for(const [a,b,h] of boegen){const p=new T.Path();p.moveTo(a,-3);p.lineTo(a,.6);const n=18;for(let i=1;i<n;i++){const t=i/n;p.lineTo(a+(b-a)*t,.6+(h-.6)*Math.pow(Math.sin(Math.PI*t),.62))}p.lineTo(b,.6);p.lineTo(b,-3);p.closePath();s.holes.push(p)}const g=new T.ExtrudeGeometry(s,{depth:breit,bevelEnabled:false,curveSegments:4});g.translate(0,0,-breit/2);B.add(g,m,0,y,-d);for(const q of [-1,1]){B.add(box(X1-X0,1,.35),m,(X0+X1)/2,y+oben+.5,-d+q*(breit/2-.2));for(let x=X0+8;x<X1;x+=16){B.add(zyl(.06,.08,5,6),mat.gog,x,y+oben+3,-d+q*(breit/2-.6));B.add(box(.7,.12,.24),LS,x,y+oben+5.4,-d+q*(breit/2-.9))}}};
 // Kanalsteg: hier steht die Winde des Homespots
 // Flache Fussgängerbrücke nach Neros Beschreibung (26.12.2026): Gehplatte auf zwei Längsträgern, Geländer mit Stäben, ein Mittelpfeiler im Kanal
 const steg=(e,x0,x1,st)=>{const y=G(e),H=STEGH,L=x1-x0,c=(x0+x1)/2,m=F('#7d858c',{roughness:.5,metalness:.35});B.add(box(L,.26,3.2),beton,c,y+H-.13,-e);for(const q of [-1,1])B.add(box(L,.8,.3),m,c,y+H-.66,-e+q*1.15);for(let x=x0+1;x<x1;x+=4)B.add(box(.2,.5,2.2),m,x,y+H-.6,-e);
  for(const q of [-1,1]){B.add(box(L,.08,.08),m,c,y+H+1.1,-e+q*1.5);B.add(box(L,.05,.05),m,c,y+H+.55,-e+q*1.5);for(let x=x0;x<=x1;x+=2)B.add(box(.06,1.1,.06),m,x,y+H+.55,-e+q*1.5)}
  B.add(box(1.1,H+2,3.6),beton,0,y+(H-4)/2,-e);for(const q of [-1,1])B.add(zyl(.55,.55,H+2,12),beton,0,y+(H-4)/2,-e+q*1.8);B.add(box(1.7,.4,4.6),beton,0,y+H-1.2,-e);
  B.add(box(.9,H+1.5,2.8),beton,st,y+H/2-1.2,-e);for(const x of [x0-1.5,x1+1.5])B.add(box(3.4,H+2.5,4.6),beton,x,y+H/2-1.3,-e)};
 steg(E(HSTEG),-24,54,23.5);steg(E(STEG),-29,45,25);
 // Brücke beim Kraftwerk
 {const e=E(KWBR);bruecke(e,6,-52,62,7.4,1.2,[[-42,-15,6.1],[-13,14,6.1],[16,46,6.1]],beton)}
 // Kraftwerk Aarau: Maschinenhaus quer über den Kanal. Davor steht das Oberwasser, dahinter liegt die Aare fast sechs Meter tiefer
 {const e=E(KW),o=G(e-9),u=TY(e+9);B.add(box(104,o+13-u+2,18),putz,4,(o+13+u-2)/2,-e);giebel(20,5.5,106,dach,4,o+13,-e,Math.PI/2);for(const q of [-1,1])for(let i=0;i<14;i++)B.add(box(3,6.5,.3),fen,-41.5+i*7,o+6.5,-e+q*9.05);
  for(let i=0;i<6;i++){const g=new T.CylinderGeometry(3.1,3.1,.4,14,1,false,0,Math.PI);g.rotateX(Math.PI/2);B.add(g,fen,-36+i*14.5,u+.2,-e-9.1);B.add(box(6.2,1.2,.4),fen,-36+i*14.5,u-.35,-e-9.1)}
  for(const q of [-1,1]){const w=schild(0,15,2.2);w.position.set(4,o+10.2,-e+q*9.25);if(q<0)w.rotation.y=Math.PI;AG.add(w)}B.add(zyl(.9,1.2,24,14),stein,-38,o+14,-e+3);
  // Wehr zur alten Aare: Pfeiler mit Steg
  for(let i=0;i<5;i++)B.add(box(2.2,9,10),beton,66+i*13,u+3.5,-e);B.add(box(60,1,4),beton,92,u+8.4,-e)}
 pontNeuf(AG,E(PONT),G(E(PONT)));
 // Zurlindensteg: schlanker Fussgängersteg auf zwei Stützen
 {const e=E(ZURL),y=G(e),m=F('#8b9298',{roughness:.5,metalness:.4});B.add(box(122,.5,3.4),m,2,y+6.4,-e);for(const q of [-1,1]){B.add(box(122,.08,.08),m,2,y+7.75,-e+q*1.6);for(let x=-58;x<=62;x+=3)B.add(box(.06,1.1,.06),m,x,y+7.2,-e+q*1.6)}for(const x of [-26,26]){B.add(zyl(.8,.9,8.6,14),beton,x,y+2,-e);B.add(box(3,.7,3.2),beton,x,y+5.9,-e)}for(const x of [-60,64])B.add(box(5,8,5),beton,x,y+2.6,-e)}
 // Inseli: Voliere, ein achteckiges Vogelhaus aus Gitter
 {const e=E(1152),x=80,y=bY(x,e);B.add(zyl(5.2,5.2,4.2,8),gitter,x,y+2.1,-e);B.add(new T.ConeGeometry(6.2,2.6,8),dach,x,y+5.5,-e);B.add(box(7,3.4,5),putz,x+8,y+1.7,-e+1);giebel(6,1.8,7.6,dach,x+8,y+3.4,-e+1,Math.PI/2)}
 // Stadtkirche: Schiff und hoher Turm mit spitzem Helm
 {const e=2177,x=299,y=bY(x,e);B.add(box(13,14,32),putz,x,y+5,-e);giebel(15,9,33,dach,x,y+12,-e);for(let i=0;i<5;i++)B.add(box(.3,6.5,1.5),fen,x-6.6,y+7,-e-12+i*6);B.add(box(8,30,8),putz,x-1,y+14,-e+20);for(const s of [-1,1])for(const q of [-1.6,1.6])B.add(box(.2,3.6,1.3),fen,x-1+s*4.02,y+24,-e+20+q);B.add(box(.2,2.6,2.6),MM.weiss,x-5.1,y+19.5,-e+20);giebel(8.6,5,8.4,dach,x-1,y+29,-e+20);B.add(new T.ConeGeometry(3.4,15,4),dach,x-1,y+38,-e+20,0,Math.PI/4);B.add(zyl(.07,.07,3,5),mat.gold,x-1,y+46.5,-e+20)}
 // Oberer Turm: schlanker Torturm mit steilem Dach
 {const e=2321,x=418,y=bY(x,e);B.add(box(9.5,44,9.5),stein,x,y+20,-e);for(let i=0;i<5;i++)B.add(box(.2,2,1),fen,x-4.8,y+10+i*7,-e);B.add(box(.2,4.6,4.6),MM.weiss,x-4.85,y+36,-e);B.add(new T.ConeGeometry(7.6,13,4),dach,x,y+48.5,-e,0,Math.PI/4);B.add(box(1.6,3.4,1.6),putz,x,y+55.5,-e);B.add(new T.ConeGeometry(1.4,3.6,4),dach,x,y+59,-e,0,Math.PI/4)}
 // Schlössli: gedrungener Wohnturm über dem Ufer
 {const e=2425,x=165,y=bY(x,e);B.add(box(12,17,15),stein,x,y+7.5,-e);for(let i=0;i<3;i++)for(const q of [-4,0,4])B.add(box(.2,1.6,1.1),fen,x-6.05,y+5+i*4,-e+q);B.add(new T.ConeGeometry(11,9,4),dach,x,y+20.5,-e,0,Math.PI/4);B.add(box(9,6,8),putz,x+9,y+2.5,-e+2);giebel(8.6,3.4,9.6,dach,x+9,y+5.5,-e+2,Math.PI/2)}
 AG.add(B.fertig());
 // Echte Häuser von Aarau (aarekarte.js): Grundriss hochgezogen, Schrägdach als Walm zur Mitte, Flachdach eben. In Stücken von 200 m, damit nur gezeichnet wird, was im Bild ist
 if(typeof AKH!=='undefined'){const ST={},WAND=['#efe8d8','#e6dcc6','#d9cdb4','#f3efe6','#cfc4ae','#e9d9c0','#d2d6d8','#c8b79c'].map(c=>new T.Color(c)),ZIEGEL=['#8a4a34','#7a4030','#96553a','#6e3a2c'].map(c=>new T.Color(c)),GRAU=['#8d9296','#7c8286','#9a9c98'].map(c=>new T.Color(c)),hm=new T.MeshStandardMaterial({vertexColors:true,roughness:.9,side:T.DoubleSide});
  AKH.forEach((h,n)=>{const P=[];for(let i=2;i<h.length;i+=2)P.push([h[i]/2,h[i+1]/2]);let cx=0,ce=0,lo=1e9,hi=-1e9;for(const p of P){cx+=p[0]/P.length;ce+=p[1]/P.length;const y=bY(p[0],p[1]);lo=Math.min(lo,y);hi=Math.max(hi,y)}
   const k=Math.floor(ce/200),S=ST[k]||(ST[k]={p:[],c:[]}),schraeg=h[1]&1,alt=h[1]&2,w=WAND[(n*7+(alt?3:0))%WAND.length],dc=schraeg?ZIEGEL[n%ZIEGEL.length]:GRAU[n%GRAU.length],y0=lo-.6,dh=schraeg?Math.min(3.2,h[0]*.3):0,y1=hi+h[0]-dh,sock=w.clone().multiplyScalar(.78);
   const V=(x,y,e,c)=>{S.p.push(x,y,-e);S.c.push(c.r,c.g,c.b)};
   P.forEach((a,i)=>{const b=P[(i+1)%P.length];V(a[0],y0,a[1],sock);V(b[0],y0,b[1],sock);V(b[0],y1,b[1],w);V(a[0],y0,a[1],sock);V(b[0],y1,b[1],w);V(a[0],y1,a[1],w);if(schraeg){V(a[0],y1,a[1],dc);V(b[0],y1,b[1],dc);V(cx,y1+dh,ce,dc)}});
   if(!schraeg){const tr=T.ShapeUtils.triangulateShape(P.map(p=>new T.Vector2(p[0],p[1])),[]);for(const t of tr)for(const i of t)V(P[i][0],y1,P[i][1],dc)}});
  for(const k in ST){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(ST[k].p,3));g.setAttribute('color',new T.Float32BufferAttribute(ST[k].c,3));g.computeVertexNormals();g.computeBoundingSphere();const m=new T.Mesh(g,hm);m.receiveShadow=true;AG.add(m)}}
 // Wasser hinter den Landstreifen: alte Aare rechts, Kanalarm hinter der Zurlindeninsel links
 for(const sd of [-1,1]){const p=[],uv=[],ix=[];let n=0,vor=false;for(let e=-330;e<=AL+62;e+=6){const b=bandE(e,sd),d=AL-e;if(!b){vor=false;continue}const y=(bandOben(e,sd)?grundY(d):tiefY(d))+.04;for(const a of [b[0]-1.5,(b[0]+b[1])/2,b[1]+1.5]){p.push(-sd*a,y,-d);uv.push(-sd*a,-d)}if(vor){const o=n*3;for(const k of [0,1]){const A=o-3+k,C=o+k;sd>0?ix.push(A,A+1,C,A+1,C+1,C):ix.push(A,C,A+1,A+1,C,C+1)}}n++;vor=true}
  if(n>1){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();const w=new T.Mesh(g,P.wasM);w.receiveShadow=true;w.frustumCulled=false;P.fest.add(w)}}
 // Seilwinden: Rahmen, Motor und Trommel
 for(const [x,d] of WINDEN){const W=new Bau(),y=x?bergY(x,d)+.05:grundY(d)+STEGH+.02;W.add(box(1.5,.12,2.2),mat.gog,0,.1,0);for(const s of [-.6,.6]){W.add(box(.1,1.5,.1),MM.farbe[1],s,.8,.7);W.add(box(.1,.1,1.7),MM.farbe[1],s,1.45,0)}W.add(zyl(.5,.5,.12,22),MM.stahl,-.42,1.25,.3,0,0,Math.PI/2);W.add(zyl(.5,.5,.12,22),MM.stahl,.42,1.25,.3,0,0,Math.PI/2);W.add(zyl(.36,.36,.8,18),MM.weiss,0,1.25,.3,0,0,Math.PI/2);W.add(box(.8,.7,.8),MM.farbe[0],0,.6,-.6);W.add(zyl(.09,.09,.6,8),MM.stahl,.5,1,-.8);const g=W.fertig();g.scale.setScalar(1.25);g.position.set(x,y,-d);P.fest.add(g)}}'''+s[j:]
open(P+'r3.js','w').write(s)
N('index.html',[("Aare bei Aarau. Zwei Spots, je eine Winde, ein Kilometer Seil: Homespot im Kanal und Pont Neuf.","Aare in Aarau, nach der Karte gebaut. Zwei Spots, je eine Winde: Homespot im Kanal und Pont Neuf. Karte © OpenStreetMap-Mitwirkende, Höhen © swisstopo."),("26.12. 22:00","25.12. 22:45 Karte")])

# ---- Neue Welten, Fun-Levels, Tore und Geist (26.12.2026): parks.js ----
N('berg.js',[
 ("const GRAV=6.6;","let GRAV=6.6;"),
 ("const key=vnom+(WE==='stadt'?'s':WE==='schnee'?'':WE);","const key=vnom+(WE==='stadt'?'s':WE==='schnee'?'':WE)+(GRAV===6.6?'':'g'+GRAV);"),
 ("else if(WE==='form')formBau(HB);","else if(typeof PARKS!=='undefined'&&PARKS[WE])parkBau(HB);else if(WE==='form')formBau(HB);")])
N('spiel.js',[
 ("const E0=EVENTS[ev];bergBauen(V0*(CFG.diff||1));","const E0=EVENTS[ev];GRAV=6.6*(E0.grav||WELTEN[WE].grav||1);bergBauen(V0*(CFG.diff||1));"),
 ("S.v2=S.v;FILMRING.length=0;","S.v2=S.v;if(typeof funStart==='function')funStart(S);FILMRING.length=0;"),
 ("if(s.turbo>0)s.turbo-=dt;","if(s.E.turbo)s.turbo=1;if(s.turbo>0)s.turbo-=dt;"),
 ("function gegner(dt){const s=S;for(const o of s.opp){if(s.count>0)continue;","function gegner(dt){const s=S;if(typeof funTick==='function')funTick(s,dt);for(const o of s.opp){if(s.count>0)continue;if(o.geist){geistTick(o,s);continue}"),
 ("sichern();s.med=m;if(!alleFrei())txt+=","if(typeof funEnde==='function'){const q=funEnde(s,m,txt,titel);m=q[0];txt=q[1];titel=q[2]}sichern();s.med=m;if(!alleFrei())txt+="),
 ("EVENTS=WE==='form'?EV_FORM:","EVENTS=typeof PARKS!=='undefined'&&PARKS[WE]?PARKS[WE].ev:WE==='form'?EV_FORM:"),
 ("SPOTS=WE==='form'?SP_FORM:","SPOTS=typeof PARKS!=='undefined'&&PARKS[WE]?PARKS[WE].sp:WE==='form'?SP_FORM:")])
N('r3.js',[
 ("WE==='form'?LICHT_FO:","PARKS[WE]?(PARKS[WE].L||(PARKS[WE].L=lichtListe(PARKS[WE].licht))):WE==='form'?LICHT_FO:"),
 ("if(WE==='wild'||WE==='form'){world.add(P.fest);return}","if(WE==='wild'||WE==='form'||PARKS[WE]){world.add(P.fest);return}"),
 ("P.opp=R.opp.map(o=>{const m=gegnerBau(o.k);","P.opp=R.opp.map(o=>{const m=gegnerBau(o.k);if(o.geist)m.traverse(c=>{if(c.material&&!Array.isArray(c.material)){c.material=c.material.clone();c.material.transparent=true;c.material.opacity=.4;c.material.depthWrite=false;c.castShadow=false}});")])
N('index.html',[
 ("'fortschritt.js','spiel.js',","'fortschritt.js','spiel.js','parks.js',"),
 ("$('unter').textContent=(WELT==='form'?","$('unter').textContent=(PARKS[WELT]?PARKS[WELT].unter:WELT==='form'?"),
 ("$('weltb').textContent=st?'Welt: Stadt, Skateboard':","$('weltb').textContent=PARKS[WELT]?'Welt: '+PARKS[WELT].name+', Snowboard':st?'Welt: Stadt, Skateboard':"),
 ("if(w==='wild'||w==='wake'||w==='aare'||w==='form')WELT=w","if(w==='wild'||w==='wake'||w==='aare'||w==='form'||PARKS[w])WELT=w"),
 ("{schnee:'form',form:'wild',wild:'stadt',stadt:'wake',wake:'aare',aare:'schnee'}","{schnee:'linie',linie:'form',form:'mond',mond:'kurve',kurve:'zwerg',zwerg:'wild',wild:'stadt',stadt:'wake',wake:'aare',aare:'schnee'}"),
 ("25.12. 22:45 Karte","26.12. 02:30")])

# ---- Zweite Runde 26.12.2026: flacher Kanalsteg, Wasserwelten und weitere Schneewelten aus parks.js ----
N('r3.js',[("(w[0]?2.4:9.6)","(w[0]?2.4:STEGH+1.5)"),
 ("const LICHT=WE==='aare'?LICHT_AA:","const LICHT=PARKS[WE]?(PARKS[WE].L||(PARKS[WE].L=lichtListe(PARKS[WE].licht))):WE==='aare'?LICHT_AA:")])
N('berg.js',[("else if(WA()){wakeBau(HB);wakeSpots()}","else if(WA()&&typeof PARKS!=='undefined'&&PARKS[WE])parkBau(HB);else if(WA()){wakeBau(HB);wakeSpots()}")])
N('index.html',[("'Welt: '+PARKS[WELT].name+', Snowboard'","'Welt: '+PARKS[WELT].name+', '+(PARKS[WELT].sport||'Snowboard')"),
 ("{schnee:'linie',linie:'form',form:'mond',mond:'kurve',kurve:'zwerg',zwerg:'wild',wild:'stadt',stadt:'wake',wake:'aare',aare:'schnee'}","WELTNACH"),
 ("26.12. 02:30","26.12. 03:30")])

# ---- Spielen in der Hand (26.12.2026) ----
N('spiel.js',[("let raw=klem(steerDeg()/CFG.fine,-1,1);","let raw=CFG.hand===1?(q=>Math.sign(q)*Math.pow(Math.abs(q),1.25))(klem(HAND.deg/24,-1,1)):CFG.hand===2?0:klem(steerDeg()/CFG.fine,-1,1);")])
N('index.html',[("function onMot(e){\n sinnMot(e,performance.now());","function onMot(e){\n sinnMot(e,performance.now());if(typeof handMot==='function')handMot(e);"),
 ("const OPT={\n","const OPT={\n // Spielweise: auf dem Balanceboard oder mit dem Handy in der Hand\n hand:{l:'Spielweise',v:[['auf dem Brett',0],['in der Hand: kippen und Daumen',1],['in der Hand: nur Daumen',2]]},\n rutsch:{l:'Auf dem Rail',v:[['balancieren, kann abrutschen',1],['eingerastet',0]]},\n stick:{l:'Stick in der Hand',v:[['fester Platz',0],['wo der Daumen landet',1]]},\n wisch:{l:'Tricks in der Hand',v:[['Knöpfe',0],['Wischen: Richtung',1],['Wischen: Schnippen',2]]},\n"),
 ("['Steuerung',['fang',","['Steuerung',['hand','stick','wisch','fang','rutsch',"),
 ("DESC={stern:","DESC={wisch:'Nur beim Spielen in der Hand. Knöpfe: Sprung unten, Grab rechts, Flip links, Dreh oben. Wischen auf der rechten Hälfte, Richtung: tippen = Sprung, halten = Grab, in der Luft links oder rechts = ganze Drehung, hoch = Frontflip, runter = Backflip, am Boden seitlich = Brett quer. Schnippen: dazu vom Boden schräg nach oben schnippen = Sprung und gleich der Trick in diese Richtung.',stick:'Nur beim Spielen in der Hand. Fester Platz: unten links. Wo der Daumen landet: Der Stick erscheint dort, wo du links den Bildschirm berührst.',hand:'Auf dem Brett wie bisher. In der Hand: Handy quer vor dir halten, auch im Liegen, und wie ein Steuerrad drehen oder mit den Daumen lenken. So wie du es beim Start hältst, ist geradeaus; der Knopf «Mitte» stellt es neu ein. Links der Stick: am Boden lenken, in der Luft links oder rechts halten zum Drehen, auf dem Rail quer stellen für den Boardslide. Kippen und Daumen: Kippen lenkt, der Stick lenkt mit; nach vorn oder hinten neigen drückt Nose oder Tail zum Buttern. Rechts die Knöpfe Sprung, Grab, Flip und Dreh; die Richtung am Stick wählt den Griff oder den Flip.',stern:")])

# ---- Echte Häuser von Aarau (26.12.2026): aarekarte.js, erzeugt von karte_aarau.py ----
N('index.html',[("'aare.js','wake.js',","'aare.js','aarekarte.js','wake.js',"),("26.12. 03:30","26.12. 02:25 Häuser")])

# ---- Nacht mit Vollmond für einzelne Levels (26.12.2026) ----
N('r3.js',[("const LICHT=PARKS[WE]?(PARKS[WE].L||","const LICHT=CFG.zeit&&WE!=='grotte'?(ZEITL[CFG.zeit]||(ZEITL[CFG.zeit]=lichtListe(ZEITLICHT[CFG.zeit]))):PARKS[WE]?(PARKS[WE].L||")])
N('index.html',[("const OPT={\n","const OPT={\n // Tageszeit: wie die Welt sie vorgibt, oder fest Tag, Abend, Nacht\n zeit:{l:'Tageszeit',v:[['wie die Welt',0],['Tag',1],['Abend',2],['Nacht mit Vollmond',3]]},\n"),
 ("'graf','kart',","'graf','zeit','kart',"),("DESC={wisch:","DESC={zeit:'Gilt für alle Welten und Levels. «Wie die Welt» lässt jede Welt ihre eigene Stimmung.',wisch:")])
N('index.html',[("26.12. 02:25 Häuser","26.12. 02:40")])

# ---- Der Fuchs hält am Seil einen Griff mit beiden Pfoten (26.12.2026, Meldung Nero: beim Fuchs fehlte der Griff) ----
N('r3.js',[(" if(fl){tF.set(.4*Math.sin(u*17),1.35+.3*Math.sin(u*13),-.6);tB.set(.4*Math.cos(u*15),1.3+.3*Math.cos(u*12),.6)}\n tF.applyMatrix4(P.up.matrix);tB.applyMatrix4(P.up.matrix);\n",
 " if(fl){tF.set(.4*Math.sin(u*17),1.35+.3*Math.sin(u*13),-.6);tB.set(.4*Math.cos(u*15),1.3+.3*Math.cos(u*12),.6)}\n const amSeil=WA()&&!fl&&S.d<BERG.len&&(WE!=='aare'||!!windeBei(S.d));if(amSeil){const zug=.04*Math.sin(u*2.3);tF.set(.42,1.02+zug,-.62);tB.set(.04,1.0+zug,-.57)}\n tF.applyMatrix4(P.up.matrix);tB.applyMatrix4(P.up.matrix);\n if(!P.foxGriff){P.foxGriff=new T.Mesh(new T.CylinderGeometry(.024,.024,.56,10),new T.MeshStandardMaterial({color:'#191d24',roughness:.7}));P.foxGriff.castShadow=true;foxT.add(P.foxGriff)}P.foxGriff.visible=amSeil;if(amSeil){P.foxGriff.position.copy(tF).add(tB).multiplyScalar(.5);P.foxGriff.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),tF.clone().sub(tB).normalize())}\n"),
 ("if(!mm&&P.pawF)P.pawF.getWorldPosition(a);","if(!mm&&P.foxGriff&&P.foxGriff.visible){foxP.updateMatrixWorld(true);P.foxGriff.getWorldPosition(a)}else if(!mm&&P.pawF)P.pawF.getWorldPosition(a);")])

# Kippen in der Hand: «Kippen umkehren» gilt nur fürs Brett
N('spiel.js',[("const tilt=klem(tiltSm*CFG.inv+keyTilt,-1,1)","const tilt=klem(tiltSm*(CFG.hand?1:CFG.inv)+keyTilt,-1,1)")])
# In der Hand dreht der Stick die Figur, nicht der Kompass des Handys
N('index.html',[("yaw+=dA;sinnOri","if(!CFG.hand)yaw+=dA;sinnOri"),("26.12. 02:40","26.12. 02:45 Hand")])
# In der Hand zählt die Neigung des Handys nicht als Druck auf Nose oder Tail (Meldung Nero 26.12.: die Figur buttert dauernd; er will aber buttern können). Es zählt die Neigung ab der Haltung beim Start (HAND.pr) und der Stick: nach vorn Nose, nach hinten Tail. Der Whip-Ollie kommt in der Hand nur vom Stick, sonst springt er bei jedem Wackeln
N('index.html',[("function pressDeg(){\n","function pressDeg(){\n if(CFG.hand)return -HAND.jy*14+(CFG.hand===1?HAND.pr||0:0);\n")])
# Kompass: «alles» zeigt aufs nächste Ding (Wunsch Nero 26.12.)
N('index.html',[("ziel:{l:'Kompass',v:[['Halfpipe','pipe'],","ziel:{l:'Kompass',v:[['alles: das nächste Ding','alle'],['Kicker und Rails','kr'],['Kicker und Halfpipe','kp'],['Rails und Halfpipe','rp'],['Halfpipe','pipe'],"),("26.12. 02:45 Hand","26.12. 09:03 Rail")])
# Farben der neuen Kickerformen
N('r3.js',[("mega:'#e0247a'},kM={}","mega:'#e0247a',pop:'#ff6a2a',weit:'#18b6c8',seite:'#8ac926'},kM={}")])
# In der Hand: schnell nach hinten kippen (oder Stick schnell nach hinten) = Ollie, schnell nach vorn = Nollie, in allen Sportarten (Wunsch Nero 26.12., 03:22)
N('spiel.js',[("function whipDeg(){return pressDeg()*","function whipDeg(){if(CFG.hand)return -HAND.jy*14+(CFG.hand===1?HAND.bw||0:0);return pressDeg()*"),
 ("&&e.v*r>W[1]*.5&&(SB()||r<0))","&&e.v*r>W[1]*.5&&(SB()||CFG.hand||r<0))"),
 ("s.sprung=SB()?(vor?'Nollie':'Ollie'):'Whip-Ollie'","s.sprung=SB()||CFG.hand?(vor?'Nollie':'Ollie'):'Whip-Ollie'")])
# Gewundenes Couloir: Rinne mit steilen Felswänden, deren Mitte hin und her schwingt und die sich an Engstellen zusammenzieht (Wunsch Nero 26.12.: Gelände wie bei Shredders, mehr Couloirs)
N('berg.js',[("  else if(f.t==='rinne'){","  else if(f.t==='couloir'){const u=(d-f.a)/f.wl,e=glatt((d-f.a)/40)*glatt((f.b-d)/40),bw=f.bw*(1-.4*(f.eng||0)*Math.max(0,Math.sin(u*12.566)));y-=e*f.h*(1-glatt((Math.abs(x-f.x-f.amp*Math.sin(u*6.2832+f.ph))-bw)/f.wd))}\n  else if(f.t==='rinne'){")])
# Neue Skate- und Wasserwelten aus parks.js (Wunsch Nero 26.12.): Stadtboden, Kanal und Schweben gelten nur in der alten Stadt
N('stadt.js',[("function bodenAn(x,d){if(WA())return wakeBoden(x,d);","function bodenAn(x,d){if(WA())return wakeBoden(x,d);if(typeof SKW!=='undefined'&&SKW[WE])return SKW[WE](x,d);"),
 ("const kanalTief=(x,d)=>","const kanalTief=(x,d)=>typeof SKW!=='undefined'&&SKW[WE]?0:"),
 (":SK&&d>2948&&d<3565&&Math.abs(x)<27?",":SK&&WE==='stadt'&&d>2948&&d<3565&&Math.abs(x)<27?")])
N('berg.js',[("else if(SK){stadtBau(HB);tunnelBau(HB)}","else if(SK&&typeof PARKS!=='undefined'&&PARKS[WE])parkBau(HB);else if(SK){stadtBau(HB);tunnelBau(HB)}")])
N('spiel.js',[("hover:WA()||E.hover||SK&&a>=2880?1:0","hover:WA()||E.hover||WE==='stadt'&&a>=2880?1:0")])
N('r3.js',[("P.mensch.wake.visible=mm&&WE==='wake'","P.mensch.wake.visible=mm&&wk&&WE!=='aare'")])
# Nur beim Spielen in der Hand (Nero 04:02: auf dem Brett war die Steuerung vorher besser; nach vorn lehnen geht auf dem Vew-Do nur kurz). Auf dem Balanceboard bleibt das Tempo wie früher.
# Tempo (Wunsch Nero 26.12., 03:33): wer geradeaus fährt, wird nach und nach schneller und muss bremsen; leicht nach vorn lehnen (noch vor dem Butter) gibt etwas Schub
N('spiel.js',[("s.v2=s.v*s.brk*s.spd*(1+.28*s.mos+.35*s.tb+.12*s.flow)*(1-.2*s.bog)}","{const gr=!s.air&&!s.grind&&kb<.12&&Math.abs(offDeg())<20;s.ger=klem((s.ger||0)+dt*(gr?.28:s.air||s.grind?0:-1.2),0,1);const tf=!s.air&&!s.grind&&s.pf>2.5&&s.pf<9.5;s.tk=(s.tk||0)+((tf?1:0)-(s.tk||0))*Math.min(1,dt*3)}s.v2=s.v*s.brk*s.spd*(1+.28*s.mos+.35*s.tb+.12*s.flow)*(1-(.2+(CFG.hand||typeof PARKS!=='undefined'&&PARKS[WE]?.25:0)*klem((s.v/vT-1.08)/.4,0,1))*s.bog)*(1+(CFG.hand?.1*s.ger+.05*s.tk:0))}"),
 # Carven bei hohem Tempo (Meldung Nero 26.12., 04:01: auf dem steilen Hang «funktioniert das Carven nicht mehr»): wer schneller ist als das gewohnte Höchsttempo, lenkt entsprechend stärker ein und bremst im Bogen mehr. Bis zum gewohnten Tempo bleibt alles wie bisher
 ("const lat=FR().lat*Math.min(LAT*(1.2-.2*Math.max(pr,parkMix(s.d))),(s.v2||0)*1.15+2.5)","const lat=FR().lat*Math.min(LAT*(CFG.hand||typeof PARKS!=='undefined'&&PARKS[WE]?Math.max(1,(s.v2||0)/(V0*(CFG.diff||1)*1.12)):1)*(1.2-.2*Math.max(pr,parkMix(s.d))),(s.v2||0)*1.15+2.5)")])
# Winchsurfen: an der Winde lässt er das Seil los und fährt aus, bis zu 100 m, jeder Meter gibt Bonus (Wunsch Nero 26.12., 03:55)
N('spiel.js',[("if(s.d>=s.ende&&!s.air&&!s.grind)return fertig();","if(s.d>=s.ende&&WE==='aare'&&!s.E.session&&!s.aus){s.aus={d0:s.d};toast('Seil los: ausfahren!');sfx('boost')}if(s.aus){const m=s.d-s.aus.d0;if(!s.air&&!s.grind&&(m>=100||s.v2<8.2||s.d>BERG.len-8)){const b=Math.round(Math.min(100,m));punkte(b*4,'Ausfahren '+b+' m');return fertig()}}else if(s.d>=s.ende&&!s.air&&!s.grind)return fertig();"),
 ("(WA()?(WE==='aare'&&!windeBei(s.d)?.06:.185):0)","(WA()?(s.aus?0:WE==='aare'&&!windeBei(s.d)?.06:.185):0)")])
N('r3.js',[("const amSeil=WA()&&!fl&&S.d<BERG.len&&(WE!=='aare'||!!windeBei(S.d));","const amSeil=WA()&&!fl&&!S.aus&&S.d<BERG.len&&(WE!=='aare'||!!windeBei(S.d));")])
# Welten mit weniger als vier Zonen: hinter der letzten Zone gilt die letzte, sonst bleibt das Spiel bei einer Landung hinter dem Ziel stehen
N('spiel.js',[("const zoneAn=d=>BERG.zonen.find(z=>d<z.b)||BERG.zonen[3];","const zoneAn=d=>BERG.zonen.find(z=>d<z.b)||BERG.zonen[BERG.zonen.length-1];")])
# In der Hand zieht der Kompass die Brettrichtung nicht mehr zurück: wer fakie landet, fährt fakie weiter, in allen Sportarten (Nero 26.12., 08:57). Zurück geht es mit dem Dreh-Knopf
N('index.html',[("function compOk(){return CFG.comp&&","function compOk(){return !CFG.hand&&CFG.comp&&"),
 ("fang:'Wie fest dich ein Rail anzieht und hält. Stark hilft, wenn du quer aufs Rail willst, schwach ist für Könner.'","fang:'Wie fest dich ein Rail anzieht und hält. Stark hilft, wenn du quer aufs Rail willst und hält dich gut fest. Schwach ist für Könner: sauber anfahren und selber balancieren.',rutsch:'Auf dem Rail wandert das Brett leicht zur Seite. Zur Seite lehnen gleicht aus, wer zu weit draussen ist, rutscht ab. Eingerastet: er bleibt immer drauf.'")])

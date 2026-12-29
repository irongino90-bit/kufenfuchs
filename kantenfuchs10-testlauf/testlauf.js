// Testlauf für Nero (29.12.2026): private Fassung mit geführten Übungen. Nimmt Kamerabild, Sensoren und Spielwerte auf und lädt sie auf die eigene private Seite. Gehört NICHT in die öffentliche Fassung.
{
const SPORT={
 snow:{n:'Snowboard',w:'oshred',brett:1},skate:{n:'Skateboard',w:'ostadt',brett:1},surf:{n:'Surfen (Flusswelle)',w:'osurf1'},
 wake:{n:'Wakeboard',w:'osee'},winch:{n:'Winchsurfen',w:'oinsel'},moto:{n:'Motocross',w:'omx'},schirm:{n:'Gleitschirm',w:'oflug'}};
// [Kennung, Ansage, Sekunden, Signale]. Signale: so oft kommt ein Ton, bei jedem Ton einmal ausführen
const LENKEN=['Lenken',[['ruhe','Ruhig in deiner Fahrposition stehen',5],['links','Nach links kippen und halten',4],['rechts','Nach rechts kippen und halten',4],['leicht','Ganz leicht links und rechts, wie für eine sanfte Kurve',7],['wechsel','Kräftig hin und her, schnelle Kurven',7],['nose','Gewicht nach vorn, zum Fernseher',4],['tail','Gewicht nach hinten',4]]];
const DREHEN=['Drehen und springen',[['dreh90l','Brett ein Viertel nach links drehen und zurück',5],['dreh90r','Brett ein Viertel nach rechts drehen und zurück',5],['dreh180','Brett halb drehen und zurück',6],['ollie','Bei jedem Ton ein Ollie',11,4],['ollieklein','Bei jedem Ton ein kleiner, schneller Ollie',9,4]]];
const GREIFEN=['Greifen und pumpen',[['grabhz','Hintere Hand ans Brett, Zehenseite, und halten',4],['grabvf','Vordere Hand ans Brett, Fersenseite, und halten',4],['grabn','Vordere Hand ganz nach vorn an die Nose',4],['grabt','Hintere Hand ganz nach hinten ans Tail',4],['hocke','Tief in die Hocke, ohne zu greifen, und wieder hoch',5],['pumpen','Bei jedem Ton einmal tief und hoch',9,4]]];
const PUSHEN=['Pushen',[['pushh','Hinterer Fuss hinter dem Brett: bei jedem Ton ein Push',9,4],['pushv','Hinterer Fuss vor dem Brett: bei jedem Ton ein Push',9,4],['einfuss','Hinterer Fuss am Boden, mit dem vorderen das Brett links und rechts kippen',7]]];
const LAUFEN=['Absteigen und laufen',[['ab','Ganz absteigen, links neben das Brett, Blick zum Fernseher',5],['marsch','Auf der Stelle gehen',6],['renn','Auf der Stelle rennen',5],['marschl','Weitergehen und eine Viertel nach links drehen',6],['marschr','Weitergehen und eine Viertel nach rechts drehen',6],['rauf','Einen Fuss aufs Brett und mit dem anderen pushen',7],['zurueck','Ganz aufs Brett steigen und ruhig stehen',5]]];
const WELLE=['Auf der Welle',[['auf','Gewicht nach vorn und zurück, die Welle hinauf und hinunter',8],['pumpen','Bei jedem Ton einmal tief und hoch',9,4],['dreh180','Brett halb drehen und zurück',6],['dreh360','Brett ganz herum drehen, wenn es geht',7],['ollie','Bei jedem Ton ein Ollie',9,3]]];
const LUFT=['Lenken und bremsen',[['ruhe','Ruhig stehen',5],['links','Nach links lehnen und halten',5],['rechts','Nach rechts lehnen und halten',5],['bremse','Beide Hände zur Hüfte hinunter: bremsen',5],['bremsl','Nur die linke Hand hinunter',4],['bremsr','Nur die rechte Hand hinunter',4]]];
const FREI=s=>['Freie Fahrt',[['frei','Jetzt frei fahren und alles ausprobieren',s]]];
const PLAN={snow:[LENKEN,DREHEN,GREIFEN,PUSHEN,LAUFEN,FREI(40)],skate:[LENKEN,DREHEN,GREIFEN,PUSHEN,LAUFEN,FREI(40)],surf:[LENKEN,WELLE,FREI(35)],wake:[LENKEN,DREHEN,GREIFEN,FREI(35)],winch:[LENKEN,DREHEN,GREIFEN,FREI(35)],moto:[LENKEN,['Springen',[['ollie','Bei jedem Ton ein Sprung',11,4]]],FREI(40)],schirm:[LUFT,FREI(40)]};
const VOR=2.6; // Sekunden zum Lesen und Hören vor jeder Übung
const T={an:0,sport:'snow',rolle:1,foot:CFG.foot===1?1:0,ds:[],st:[],ev:[],lab:[],offen:[],fertig:{}};window.TESTLAUF=T;
const E=(t,a,...k)=>{const e=document.createElement(t);for(const q in a||{})q==='onclick'?e.onclick=a[q]:q==='class'?e.className=a[q]:e.setAttribute(q,a[q]);for(const c of k)e.append(c);return e};
const css=document.createElement('style');css.textContent=`#tl{position:fixed;inset:0;z-index:60;font-family:system-ui,-apple-system,sans-serif;color:#fff;pointer-events:none;user-select:none;-webkit-user-select:none}
#tl .blatt{position:absolute;inset:0;background:#12263a;overflow:auto;pointer-events:auto;touch-action:pan-y;padding:max(18px,env(safe-area-inset-top)) max(20px,env(safe-area-inset-right)) 24px max(20px,env(safe-area-inset-left));box-sizing:border-box}
#tl .in{max-width:680px;margin:0 auto;display:flex;flex-direction:column;gap:14px}
#tl h1{font-size:32px;line-height:1.1;margin:0}#tl h2{font-size:19px;margin:8px 0 0}#tl p{font-size:16px;line-height:1.45;margin:0;color:#dbe7f1;max-width:none}
#tl .w{display:flex;flex-wrap:wrap;gap:8px}#tl button{font:700 16px system-ui,sans-serif;min-height:46px;padding:10px 16px;border-radius:12px;border:2px solid #4b6579;background:none;color:#fff;pointer-events:auto;margin:0}
#tl button[aria-pressed=true]{background:#fff;color:#12263a;border-color:#fff}#tl button.los{background:#e8642c;border-color:#e8642c;font-size:19px;padding:13px 22px}#tl button:disabled{opacity:.45}
#tl button:focus-visible{outline:3px solid #ffd23e;outline-offset:2px}
#tl .oben{position:absolute;left:0;right:0;top:0;padding:max(12px,env(safe-area-inset-top)) 16px 14px;background:rgba(12,26,40,.86);text-align:center}
#tl .auftrag{font-size:clamp(20px,4.2vw,38px);font-weight:800;line-height:1.15;text-wrap:balance}#tl .klein{font-size:clamp(13px,1.8vw,17px);color:#dbe7f1;margin-bottom:4px}
#tl .bahn{height:9px;border-radius:5px;background:rgba(255,255,255,.2);margin:10px auto 0;max-width:620px;overflow:hidden}#tl .bahn i{display:block;height:100%;width:0;background:#ffd23e}
#tl .unten{position:absolute;left:0;right:0;bottom:max(12px,env(safe-area-inset-bottom));display:flex;gap:8px;justify-content:center}#tl .unten button{background:rgba(12,26,40,.8);font-size:14px;min-height:42px;padding:7px 13px}
#tl .rec{position:absolute;right:12px;bottom:64px;display:flex;align-items:center;gap:7px;font-size:13px;background:rgba(12,26,40,.8);padding:5px 9px;border-radius:9px}#tl .rec b{width:11px;height:11px;border-radius:50%;background:#ff3b30}
#tl video{position:absolute;left:12px;bottom:64px;width:150px;height:112px;object-fit:cover;border-radius:10px;transform:scaleX(-1);background:#0b1822}
#tl video.gross{position:static;width:100%;height:auto;transform:none;border-radius:12px;object-fit:contain}
#tl .ton{position:absolute;inset:0;border:16px solid #ffd23e;opacity:0;transition:opacity .25s}#tl textarea{font:16px system-ui;min-height:84px;border-radius:10px;border:2px solid #4b6579;background:#0c1a28;color:#fff;padding:10px;user-select:text;-webkit-user-select:text}
#tl .frage{display:flex;flex-direction:column;gap:6px}#tl .fehler{color:#ffd23e}`;document.head.append(css);
const U=E('div',{id:'tl'});document.body.append(U);
const rund=(v,n)=>v==null||isNaN(v)?0:+(+v).toFixed(n);const jetzt=()=>performance.now();
// ---- Aufzeichnen
addEventListener('deviceorientation',e=>{T.letzt=e.beta===null?T.letzt:jetzt();if(T.auf)T.ds.push(['o',rund(jetzt()-T.t0,0),rund(e.alpha,1),rund(e.beta,1),rund(e.gamma,1),rund(e.webkitCompassHeading,1)])});
addEventListener('devicemotion',e=>{const a=e.accelerationIncludingGravity,r=e.rotationRate;if(T.auf)T.ds.push(['m',rund(jetzt()-T.t0,0),rund(a&&a.x,2),rund(a&&a.y,2),rund(a&&a.z,2),rund(r&&r.alpha,1),rund(r&&r.beta,1),rund(r&&r.gamma,1)])});
const mk=(n,x)=>{if(T.auf)T.ev.push([rund(jetzt()-T.t0,0),n,x===undefined?'':String(x).slice(0,60)])};
for(const n of ['hebAb','toast','crash','trickTun','brettFlip']){try{const f=eval(n);if(typeof f!=='function')continue;const g=function(){mk(n,arguments[0]);return f.apply(this,arguments)};eval(n+'=g')}catch(e){}}
setInterval(()=>{const s=S;if(!T.auf||!s)return;let sp=0,pd=0,ps=0;try{sp=steerDeg();pd=pressDeg();ps=psi()}catch(e){}T.st.push([rund(jetzt()-T.t0,0),rund(sp,1),rund(pd,1),rund(ps,0),rund(tiltSm,2),rund(s.v,1),rund(s.x,1),rund(s.d,1),rund((OFFEN.th||0)*57.3,0),s.air?1:0,s.zuFuss?1:0,s.fuss?1:0])},80);
let AK=null;const ton=(f,d,l)=>{try{AK=AK||new (window.AudioContext||window.webkitAudioContext)();AK.resume();const o=AK.createOscillator(),g=AK.createGain();o.frequency.value=f;g.gain.setValueAtTime(l||.25,AK.currentTime);g.gain.exponentialRampToValueAtTime(.001,AK.currentTime+d);o.connect(g).connect(AK.destination);o.start();o.stop(AK.currentTime+d)}catch(e){}};
const sag=t=>{try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t.replace('Ollie','Olli'));u.lang='de-DE';u.rate=1.1;speechSynthesis.speak(u)}catch(e){}};
// ---- Hochladen
let assets=null,db=null;const cl=n=>window.claude&&window.claude.use?window.claude.use(n).catch(()=>null):Promise.resolve(null);
const bereit=Promise.all([cl('assets'),cl('db')]).then(r=>{assets=r[0];db=r[1];T.teil=!(assets&&db);T.bereit=!T.teil?'Hochladen ist bereit.':'Am Schluss öffnet sich das Teilen-Menü deines Handys. Wähle dort Claude und schick die Dateien in den Chat.';const e=document.getElementById('tlbereit');if(e){e.textContent=T.bereit;e.className=''}});
async function hoch(stueck){await bereit;if(T.teil){stueck.ok=1;T.fertig[stueck.name]={bytes:stueck.blob.size,typ:stueck.blob.type};return}if(!assets)throw new Error('Hochladen ist hier nicht möglich');const r=await assets.upload(stueck.blob);T.fertig[stueck.name]={id:r.id,bytes:stueck.blob.size,typ:stueck.blob.type};stueck.ok=1}
let kette=Promise.resolve();function gib(name,blob){const s={name,blob,ok:0};T.offen.push(s);kette=kette.then(()=>hoch(s)).catch(e=>{s.fehler=String(e&&e.message||e)}).then(stand)}
function stand(){const e=document.getElementById('tlhoch');if(!e)return;const n=T.offen.length,k=T.offen.filter(q=>q.ok).length,f=T.offen.filter(q=>q.fehler&&!q.ok);e.textContent=f.length?'Nicht hochgeladen: '+f.length+' von '+n+'. '+f[0].fehler:k===n?'Alles hochgeladen ('+n+' Dateien).':'Lädt hoch: '+k+' von '+n;e.className=f.length?'fehler':'';const b=document.getElementById('tlnoch');if(b)b.hidden=!f.length}
// ---- Kamera
async function kamera(){if(T.kam)return true;try{const st=await navigator.mediaDevices.getUserMedia({video:{facingMode:'user',width:{ideal:640},height:{ideal:480},frameRate:{ideal:20,max:24}},audio:false});T.kam=st;const v=E('video',{muted:'',playsinline:'',autoplay:''});v.muted=true;v.srcObject=st;T.video=v;await v.play().catch(()=>{});return true}catch(e){T.kamFehler=e&&e.name||String(e);return false}}
// Doppelbild: links die Kamera, rechts das Spiel, unten die Übung. Beides im selben Film, also auf die Hundertstel gleichzeitig
const DB=document.createElement('canvas');DB.width=800;DB.height=330;const dx=DB.getContext('2d');let dT=0;
function doppel(){const n=performance.now();if(!T.auf||n-dT<62)return;dT=n;dx.fillStyle='#0b1522';dx.fillRect(0,0,800,330);try{const v=T.video;if(v&&v.videoWidth){const q=Math.min(400/v.videoWidth,300/v.videoHeight),w=v.videoWidth*q,h=v.videoHeight*q;dx.drawImage(v,(400-w)/2,(300-h)/2,w,h)}}catch(e){}
 try{for(const c of T.leinw||(T.leinw=[...document.querySelectorAll('#root canvas')].filter(c=>c.width>200&&c.id!=='kc').sort((a,b)=>(a.id==='c')-(b.id==='c')))){const q=Math.min(400/c.width,300/c.height),w=c.width*q,h=c.height*q;dx.drawImage(c,400+(400-w)/2,(300-h)/2,w,h)}}catch(e){}
 dx.fillStyle='#fff';dx.font='600 15px system-ui,sans-serif';dx.fillText((T.jetzt?'● ':'')+(T.text||''),10,321,680);dx.textAlign='right';dx.fillText(((n-T.t0)/1000).toFixed(1)+' s',790,321);dx.textAlign='left'}
{const w=setInterval(()=>{if(!window.R3||!R3.ok)return;clearInterval(w);const r0=R3.render;R3.render=function(){const q=r0.apply(this,arguments);doppel();return q}},200)}
function recAn(){T.rec=null;T.stueck=[];T.leinw=null;if(!window.MediaRecorder||!T.kam&&!DB.captureStream)return;const typ=['video/mp4','video/webm;codecs=vp8','video/webm'].find(q=>MediaRecorder.isTypeSupported(q));try{const r=new MediaRecorder(DB.captureStream?DB.captureStream(15):T.kam,{mimeType:typ,videoBitsPerSecond:1100000});r.ondataavailable=e=>{if(e.data&&e.data.size)T.stueck.push(e.data)};r.start(1000);T.rec=r;T.recT=jetzt()}catch(e){T.kamFehler=String(e)}}
const recAus=()=>new Promise(f=>{const r=T.rec;if(!r||r.state==='inactive')return f(null);const zu=setTimeout(()=>f(null),4000);r.onstop=()=>{clearTimeout(zu);f(T.stueck.length?new Blob(T.stueck,{type:(r.mimeType||'video/mp4').split(';')[0]}):null)};r.stop()});
// ---- Bühne
const dauer=k=>Math.round(PLAN[k].reduce((a,g)=>a+g[1].reduce((b,q)=>b+q[2]+VOR,0)+3,0)/60*10)/10;
function anfang(hinweis){T.lauf=0;T.auf=0;U.textContent='';const w=(l,k,o)=>{const r=E('div',{class:'w'});for(const [n,v] of o)r.append(E('button',{'aria-pressed':String(T[k]===v),onclick:()=>{T[k]=v;anfang()}},n));return[E('h2',{},l),r]};
 const los=E('button',{class:'los',onclick:beginn},'Testlauf starten');
 U.append(E('div',{class:'blatt'},E('div',{class:'in'},E('h1',{},'Variante 10 Testlauf'),E('p',{},'Handy wie immer aufs Brett. Das Spiel sagt dir jede Übung an, mit Schrift und Stimme. Machst du etwas nicht, warte einfach auf die nächste. Dauer etwa '+String(dauer(T.sport)).replace('.',',')+' Minuten.'),...(hinweis?[E('p',{class:'fehler'},hinweis)]:[]),E('div',{class:'w'},los),
  ...w('Sportart','sport',Object.keys(SPORT).map(k=>[SPORT[k].n+(T.gemacht&&T.gemacht[k]?' ✓':''),k])),...w('Brett','rolle',[['mit Rolle',1],['ohne Rolle',0]]),...w('Stand','foot',[['Regular (links vorn)',CFGR],['Goofy (rechts vorn)',CFGG]]),
  E('p',{},'Aufgenommen werden Kamerabild (ohne Ton), Bewegungssensoren und Spielwerte. Die Daten gehen nur dorthin, wohin du sie am Schluss schickst.'),E('p',{id:'tlbereit'},T.bereit||'Hochladen wird geprüft …')))) }
const CFGR=0,CFGG=1;
let PM=null;const PZ={};async function freigaben(){if(!PM)return;for(const n of ['camera','motion'])try{PZ[n]=await PM.state(n)}catch(e){}}
cl('permissions').then(p=>{PM=p;return freigaben()});
async function beginn(){
 // Erste Freigabe von claude.ai: lädt die Seite danach neu, dann noch einmal tippen. Alles Weitere muss direkt im Tippen starten, sonst lehnt das iPhone ab
 const fehlt=['camera','motion'].filter(n=>PZ[n]&&PZ[n]!=='granted'&&PZ[n]!=='unavailable');if(PM&&fehlt.length){try{await PM.request(fehlt)}catch(e){}await freigaben()}
 const z=[];for(const D of [window.DeviceOrientationEvent,window.DeviceMotionEvent])try{if(D&&D.requestPermission)z.push(D.requestPermission().catch(()=>0))}catch(e){}
 const kam=kamera();await Promise.all(z);await kam;
 try{await perms()}catch(e){}ton(660,.08,.05);
 await kamera();T.letzt=0;await new Promise(r=>setTimeout(r,900));
 if(!T.letzt&&!T.ohne){T.ohne=1;anfang('Das Handy gibt keine Bewegungsdaten her. Öffne die Seite in Safari, nicht in der Claude-App, und tippe noch einmal auf «Testlauf starten». Beim zweiten Mal läuft es trotzdem los.');return}
 lauf()}
function spielStart(){try{CFG.hand=0;CFG.kam=0;CFG.kamb=0;CFG.foot=T.foot===1?FOOTG:FOOTR;if(WELT!==SPORT[T.sport].w){S=null;weltStart(SPORT[T.sport].w)}start(0)}catch(e){console.error(e)}}
const FV=OPT.foot?OPT.foot.v.map(q=>q[1]):[0,1],FOOTR=FV[(OPT.foot?OPT.foot.v.findIndex(q=>/regular/i.test(q[0])):0)],FOOTG=FV[(OPT.foot?OPT.foot.v.findIndex(q=>/goofy/i.test(q[0])):1)];
function buehne(){U.textContent='';const kl=E('div',{class:'klein'}),au=E('div',{class:'auftrag','aria-live':'polite'}),ba=E('i'),tn=E('div',{class:'ton'});
 U.append(tn,E('div',{class:'oben'},kl,au,E('div',{class:'bahn'},ba)));if(T.kam&&T.video){U.append(T.video,E('div',{class:'rec'},E('b'),'Aufnahme läuft'));T.video.play().catch(()=>{})}
 U.append(E('div',{class:'unten'},E('button',{onclick:()=>{T.nochmal=1}},'Übung wiederholen'),E('button',{onclick:()=>{T.halt=!T.halt}},'Pause'),E('button',{onclick:()=>{T.vor=1}},'Überspringen'),E('button',{onclick:()=>{T.ende=1}},'Beenden')));T.ui={kl,au,ba,tn}}
const wart=(sek,f)=>new Promise(r=>{let t=0,z=jetzt();const id=setInterval(()=>{const n=jetzt(),d=(n-z)/1000;z=n;if(T.halt){T.ui.kl.textContent='Pause. Noch einmal «Pause» tippen, dann geht es weiter';return}t+=Math.min(d,.5);if(f)f(t);if(t>=sek||T.vor||T.nochmal||T.ende){clearInterval(id);r()}},40)});
async function lauf(){const lid=T.lauf=Date.now(),plan=PLAN[T.sport];T.sess='t'+lid;T.filme=[];T.offen=[];T.fertig={};T.teile=[];T.ende=T.halt=0;buehne();
 for(let g=0;g<plan.length&&!T.ende;g++){const [gn,L]=plan[g];spielStart();T.ds=[];T.st=[];T.ev=[];T.lab=[];T.t0=jetzt();T.auf=1;recAn();const versatz=T.rec?rund(T.recT-T.t0,0):null;
  for(let i=0;i<L.length&&!T.ende;i++){const [id,tx,sek,sig]=L[i];T.nochmal=T.vor=0;if(mode==='end')spielStart();
   T.ui.kl.textContent=gn+' · Übung '+(i+1)+' von '+L.length+' · gleich';T.ui.au.textContent=tx;T.text=tx;T.jetzt=0;T.ui.ba.style.width='0';sag(tx);
   await wart(VOR+Math.max(0,(tx.length-45)*.035));if(T.nochmal){i--;continue}if(T.vor||T.ende)continue;
   const a=rund(jetzt()-T.t0,0),sz=[];ton(880,.12);T.jetzt=1;let naechst=sig?.8:1e9,ab=sig?(sek-1.4)/sig:0;
   await wart(sek,t=>{T.ui.kl.textContent=gn+' · Übung '+(i+1)+' von '+L.length+' · jetzt';T.ui.ba.style.width=Math.min(100,t/sek*100)+'%';if(sig&&t>=naechst&&sz.length<sig){naechst+=ab;sz.push(rund(jetzt()-T.t0,0));ton(1250,.16,.35);T.ui.tn.style.opacity=1;setTimeout(()=>{T.ui.tn.style.opacity=0},180)}
    if(mode==='end'||mode==='menu')spielStart();else if(mode==='pause'&&!T.halt){mode='play';show('');last=performance.now()}});
   T.lab.push({id,von:a,bis:rund(jetzt()-T.t0,0),signale:sz,verworfen:T.nochmal?1:0});if(T.nochmal)i--}
  T.auf=0;const film=await recAus(),nr=(g+1)+'-'+gn.toLowerCase().replace(/[^a-z]+/g,'-');T.teile.push({nr,name:gn,uebungen:T.lab,versatz,film:film?nr+'-film':null});if(film)(T.filme=T.filme||[]).push({name:gn,blob:film,ueb:T.lab,versatz});
  if(film)gib(nr+'-film',film);gib(nr+'-daten',new Blob([JSON.stringify({sport:T.sport,teil:gn,uebungen:T.lab,filmVersatz:versatz,felder:{o:'t alpha beta gamma kompass',m:'t ax ay az ra rb rg',spiel:'t steer press psi tilt v x d richtung luft zuFuss einFuss'},sensoren:T.ds,spiel:T.st,ereignisse:T.ev})],{type:'application/json'}))}
 try{speechSynthesis.cancel()}catch(e){}sag('Fertig. Noch ein paar kurze Fragen auf dem Handy.');mode='pause';fragen()}
const FR={snow:['Kippen und Lenken','Drehen mit dem Brett','Ollie','Nose und Tail'],skate:['Kippen und Lenken','Drehen mit dem Brett','Ollie','Nose und Tail'],surf:['Kippen und Lenken','Hinauf und hinunter','Pumpen','Drehen mit dem Brett'],wake:['Kippen und Lenken','Drehen mit dem Brett','Ollie'],winch:['Kippen und Lenken','Drehen mit dem Brett','Ollie'],moto:['Kippen und Lenken','Gas und Bremse','Springen'],schirm:['Lenken','Bremsen']};
function fragen(){kette.then(vorbereiten);U.textContent='';const A={},IN=E('div',{class:'in'}),tx=E('textarea',{id:'tltext',placeholder:'Zum Beispiel: Nach links ging schwerer als nach rechts','aria-label':'Was ist dir aufgefallen?'});IN.append(E('h1',{},'Wie hat es sich angefühlt?'));
 for(const f of FR[T.sport]){const r=E('div',{class:'w'});for(const o of ['gut','zu schwach','zu stark','zu spät','ging nicht']){const b=E('button',{'aria-pressed':'false',onclick:()=>{A[f]=o;for(const k of r.children)k.setAttribute('aria-pressed',String(k===b))}},o);r.append(b)}IN.append(E('div',{class:'frage'},E('h2',{},f),r))}
 IN.append(E('h2',{},'Was ist dir aufgefallen?'),tx,E('p',{id:'tlhoch'}),E('div',{class:'w'},...(T.filme.length?[E('button',{onclick:()=>ansehen(()=>{U.textContent='';U.append(blatt)})},'Vergleich ansehen')]:[]),E('button',{class:'los',id:'tlab',onclick:()=>ab(A,tx.value)},'Abschicken'),E('button',{id:'tlnoch',hidden:'',onclick:noch},'Noch einmal hochladen')));const blatt=E('div',{class:'blatt'},IN);U.append(blatt);stand()}
// Du und das Spiel nebeneinander, jede Übung einzeln anwählbar, auch halb so schnell
function ansehen(zu){U.textContent='';const v=E('video',{controls:'',playsinline:'',class:'gross'}),L=E('div',{class:'w'}),TT=E('div',{class:'w'});v.muted=true;let url=null;const nimm=i=>{const F=T.filme[i];if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(F.blob);v.src=url;[...TT.children].forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));L.textContent='';for(const u of F.ueb)L.append(E('button',{onclick:()=>{v.currentTime=Math.max(0,(u.von-(F.versatz||0))/1000-.4);v.play()}},u.id))};
 T.filme.forEach((F,i)=>TT.append(E('button',{'aria-pressed':'false',onclick:()=>nimm(i)},F.name)));let lg=0;const sp=E('button',{onclick:()=>{lg=!lg;v.playbackRate=lg?.5:1;sp.setAttribute('aria-pressed',String(!!lg))},'aria-pressed':'false'},'halb so schnell');
 U.append(E('div',{class:'blatt'},E('div',{class:'in'},E('div',{class:'w'},E('button',{onclick:()=>{if(url)URL.revokeObjectURL(url);zu()}},'‹ Zurück'),sp),TT,v,L)));nimm(0)}
function noch(){for(const s of T.offen)if(!s.ok){s.fehler=null;kette=kette.then(()=>hoch(s)).catch(e=>{s.fehler=String(e&&e.message||e)}).then(stand)}stand()}
async function vorbereiten(){T.daten=null;const d=[];for(const s of T.offen)if(/daten$/.test(s.name))d.push(JSON.parse(await s.blob.text()));T.daten=d}
async function teilen(kopf){const daten=T.daten||[];const n='testlauf-'+T.sport,F=[new File([JSON.stringify({kopf,daten})],n+'.json',{type:'application/json'}),...T.offen.filter(s=>/film$/.test(s.name)).map(s=>new File([s.blob],n+'-'+s.name+(/webm/.test(s.blob.type)?'.webm':'.mp4'),{type:s.blob.type}))];
 if(navigator.canShare&&navigator.canShare({files:F})){await navigator.share({files:F,title:'Variante 10 Testlauf'});return}for(const f of F){const a=E('a',{href:URL.createObjectURL(f),download:f.name});document.body.append(a);a.click();a.remove();await new Promise(r=>setTimeout(r,400))}}
async function ab(A,text){const b=document.getElementById('tlab');b.disabled=true;b.textContent='Wird abgeschickt …';if(!T.teil||!T.daten)await kette;stand();if(T.offen.some(q=>!q.ok)){b.disabled=false;b.textContent='Abschicken';return}
 const v=T.kam&&T.kam.getVideoTracks()[0],c={};for(const k in CFG)if(['number','string','boolean'].includes(typeof CFG[k]))c[k]=CFG[k];let or=null;try{or=screen.orientation?screen.orientation.angle:window.orientation}catch(e){}
 const kopf={sport:T.sport,rolle:T.rolle?'mit':'ohne',stand:T.foot?'goofy':'regular',zeit:new Date().toISOString(),stand_spiel:STAND,geraet:navigator.userAgent,bild:[innerWidth,innerHeight,devicePixelRatio],lage:or,altlage:typeof window.orientation==='number'?window.orientation:null,kamera:v?JSON.parse(JSON.stringify(v.getSettings())):null,kameraFehler:T.kamFehler||null,einstellungen:c,teile:T.teile,dateien:T.fertig,antworten:A,text};try{if(T.teil){await teilen(kopf);b.disabled=false;b.textContent='Noch einmal teilen'}else await db.doc('laeufe/'+T.sess).set(kopf);
  T.gemacht=T.gemacht||{};T.gemacht[T.sport]=1;U.textContent='';U.append(E('div',{class:'blatt'},E('div',{class:'in'},E('h1',{},'Ist angekommen'),E('p',{},SPORT[T.sport].n+(T.teil?' ist geteilt':' ist hochgeladen')+'. Schreib oder sag Claude im Chat «Testlauf ist da», dann wertet er ihn aus.'),E('div',{class:'w'},E('button',{class:'los',onclick:()=>anfang()},'Nächste Sportart')))))}
 catch(e){b.disabled=false;b.textContent='Abschicken';if(e&&e.name==='AbortError')return;const h=document.getElementById('tlhoch');h.textContent='Abschicken ging nicht: '+(e&&e.message||e);h.className='fehler'}}
T.foot=CFG.foot===FOOTG?1:0;anfang();
}

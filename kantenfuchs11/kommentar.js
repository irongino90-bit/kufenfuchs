// Kommentator (Wunsch Nero 25.12.2026): spricht mit der Stimme des Handys über die Fahrt und schreibt es klein ins Bild. Eigene Sprüche, trocken und gut gelaunt.
const KO={txt:'',t:-1e9,bis:0,n:0,mode:'',nah:0,rail:null,zone:null,letzt:[],stimme:null,kick:null};
const koTon=()=>CFG.komm===1&&'speechSynthesis'in window;
// iPhone spricht erst nach einer Berührung: beim ersten Antippen einmal leer sprechen
function koAn(){try{if(!koTon())return;const u=new SpeechSynthesisUtterance(' ');u.volume=0;speechSynthesis.speak(u)}catch(e){}}
function koStimme(){try{const L=speechSynthesis.getVoices().filter(v=>/^de/i.test(v.lang));return L.find(v=>/CH/.test(v.lang))||L.find(v=>/Siri|Premium|Enhanced|Erweitert/i.test(v.name))||L[0]||null}catch(e){return null}}
function sag(L,wichtig){if(!CFG.komm)return;const t=performance.now();if(!wichtig&&t<KO.bis)return;let W=L.filter(q=>!KO.letzt.includes(q));if(!W.length)W=L;const s=W[Math.floor(Math.random()*W.length)];KO.letzt.push(s);if(KO.letzt.length>14)KO.letzt.shift();KO.txt=s;KO.t=t;const d=700+s.length*62;KO.bis=t+d+900;
 if(koTon())try{if(wichtig)speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(s);u.lang='de-CH';KO.stimme=KO.stimme||koStimme();if(KO.stimme){u.voice=KO.stimme;u.lang=KO.stimme.lang}u.rate=1.18;u.pitch=.95;u.volume=1;KO.redet=t+d;u.onend=()=>{KO.redet=0};speechSynthesis.speak(u)}catch(e){}}
// Solange er spricht, hört das Spiel nicht auf «Ausrichten», sonst versteht es sich selbst
const koRedet=()=>performance.now()<(KO.redet||0);
const KOS={
 start:['So, er steht oben. Jetzt gilt es.','Brett ausgerichtet, Blick ins Tal, los geht es.','Er rollt an. Ganz ruhig.','Da ist er wieder. Mal sehen, was er heute zeigt.'],
 rueck:['Er fährt rückwärts an. Mutig.','Was macht er? Er kommt Switch!','Verkehrt herum auf den Kicker, kein Problem für ihn.'],
 kick:['Und was zieht er jetzt?','Da kommt der Kicker.','Er hält voll drauf.','Jetzt braucht er Tempo.'],
 xl:['Das ist der grosse. Oh oh.','Der ist riesig. Und er bremst nicht.'],
 fall:['Autsch. Das hat man bis ins Tal gehört.','Und weg ist er. Aufstehen, weiter.','Der Schnee hat gewonnen.','Nichts passiert. Glaube ich.','Das üben wir nochmals.'],
 fallS:['Autsch. Asphalt ist härter, als er aussieht.','Und weg ist er. Aufstehen, weiter.','Das Brett wollte nicht mit.','Das üben wir nochmals.'],
 fallW:['Platsch! Das war kalt.','Und weg ist er. Auftauchen, weiter.','Seil verloren, Würde auch.','Das Wasser hat gewonnen.'],
 geheim:['Moment, wo ist er hin? Ein Geheimgang!','Der kennt Wege, die kenne nicht einmal ich.'],
 pipe:['Hinauf an der Wand und wieder hinein. Schön.','Über die Kante, sauber.'],
 drop:['Er lässt sich einfach fallen. Schön gestanden.','Runter geht immer.'],
 gut:['Gestanden! Kein Problem.','Das sah leicht aus. War es nicht.','Weich wie Butter.','Riesig gestanden!'],
 knapp:['Knapp, aber er steht.','Mit etwas Glück. Zählt trotzdem.','Da hat es kurz gewackelt.'],
 ende:['Unten. Das war eine Ansage.','Fertig. Und gleich nochmals, oder?']};
const koName=n=>skn(n).replace(/50-50/g,'Fifty-Fifty').replace(/5-0/g,'Five-O').replace(/\b(180|360|540|720|900|1080)\b/g,m=>({180:'Hundertachtziger',360:'Dreisechziger',540:'Fünfvierziger',720:'Siebenzwanziger',900:'Neunhunderter',1080:'Tausendachtziger'}[m]));
function kommTick(){const s=S;if(!CFG.komm||!s)return;if(KO.gen!==s.gen){KO.gen=s.gen;KO.n=s.log.length;KO.kick=null;KO.rail=null;if(s.t<.1&&WE!=='grotte')sag(KOS.start)}
 if(mode!==KO.mode){const m=KO.mode;KO.mode=mode;if(mode==='fall')sag(WA()?KOS.fallW:SK?KOS.fallS:KOS.fall,true);else if(mode==='end'&&m==='play'&&!s.E.session)sag(KOS.ende,true)}
 if(mode!=='play')return;
 if(WE==='grotte'&&KO.zone!=='g'){KO.zone='g';sag(KOS.geheim,true)}else if(WE!=='grotte')KO.zone=null;
 // Gelandet: Name des Tricks und ein Urteil
 if(s.log.length>KO.n){const l=s.log[s.log.length-1];KO.n=s.log.length;if(l.n){const n=koName(l.n),st=l.stil||0;
   if(l.from==='grind'){if(l.m>9)sag([n+', '+Math.round(l.m)+' Meter. Kein Problem.','Schöner '+n+'. Ganz ruhig oben.',n+'! Er bleibt einfach drauf.'],l.m>18)}
   else if(l.fl||l.deg>=360||l.bf)sag(st>=80?[n+'! Riesig gestanden.',n+', perfekt gelandet. Unglaublich.','Hast du das gesehen? '+n+'!']:st>=58?[n+', und er steht. Kein Problem.','Ein '+n+'. Sauber.']:[n+'. Knapp, aber er steht.'],true);
   else if(l.gr||l.deg)sag([n+'. '+(st>=72?'Und die Landung, wunderbar.':'Und er steht.'),'Da ist der '+n+'. Kein Problem.']);
   else if(l.from==='pipe')sag(KOS.pipe);else if(l.from==='roll'){if(l.T>1.3)sag(KOS.drop)}else if(l.T>1.2)sag(st>=66?KOS.gut:KOS.knapp)}}
 if(WE==='aare'){const w=!!windeBei(s.d);if(KO.seil&&!w)sag(['Seil los, jetzt gleitet er.','Er lässt los. Ganz entspannt.']);KO.seil=w}
 // Anfahrt
 if(!s.air&&!s.grind&&performance.now()>KO.bis+1500)for(const o of KICKS)if(o!==KO.kick&&o.d-s.d>14&&o.d-s.d<45&&Math.abs(o.x-s.x)<o.hw){KO.kick=o;const r=CFG.spin&&haveYaw&&Math.cos(psi()*Math.PI/180)<-.6;if(r)sag(KOS.rueck);else if(o.kind==='xl')sag(KOS.xl);else if(Math.random()<.4)sag(KOS.kick);break}}
function kommBild(k){const a=klem((KO.bis-300-performance.now())/300,0,1);if(!CFG.komm||a<=0||!KO.txt)return;F(14*k,650);const w=Math.min(W*.62,g.measureText('«'+KO.txt+'»').width+24*k),y=H-16*k;g.globalAlpha=a*.95;g.fillStyle='rgba(10,20,36,.6)';g.beginPath();if(g.roundRect)g.roundRect(W/2-w/2,y-12*k,w,24*k,12*k);else g.rect(W/2-w/2,y-12*k,w,24*k);g.fill();g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.fillText('«'+KO.txt+'»',W/2,y,W*.6);g.globalAlpha=1}

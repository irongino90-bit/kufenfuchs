// Runde 95: Lawine. node lawi10.js
const G=require('./sim10.js'),O=G.OFFEN,A=G.LAWI;let f=0;const ok=(b,...t)=>{if(!b)f++;console.log(b?'ok    ':'FALSCH',...t)};
G.KB.an=0;G.CFG.hand=0;G.CFG.wett=0;G.CFG.lawi=1;G.weltSetzen('laax');
const Y=O.W.Y,P=O.W.praep,L=[];for(let x=-2400;x<2400;x+=30)for(let d=200;d<3900;d+=30){if(P(x,d)>.1)continue;let k=0;for(let i=0,a=x,b=d;i<8;i++){const gx=(Y(a+5,b,1)-Y(a-5,b,1))/10,gd=(Y(a,b+5,1)-Y(a,b-5,1))/10,m=Math.hypot(gx,gd);if(Math.atan(m)*57.3>33&&P(a,b)<.1)k++;a-=gx/m*18;b-=gd/m*18}if(k>=7)L.push([x,d])}
console.log('steile Hänge abseits:',L.length);let warn=0,los=0,aus={};const n=Math.min(40,L.length);
for(let i=0;i<n;i++){G.start(0);const s=G.S;s.count=0;O.liftT=1e9;const [x,d]=L[Math.floor(i*L.length/n)],h=A.hang(x,d),th=Math.atan2(h.x,h.d);O.setz(th,x-(s.x*Math.cos(th)+s.d*Math.sin(th)),d-(-s.x*Math.sin(th)+s.d*Math.cos(th)));O.px=x;O.pd=d;O.lp=[x,d];O.ly=undefined;O.um=null;s.y=G.surf(s.x,s.d);s.v=5;s.lwG=5;let w=0,l=0,e='';
 for(let t=0;t<60*30&&G.S===s;t++){if(!s.lw)s.safe=9;s.v=Math.min(s.v,l?(i%2?16:5):7);G.tick();G.upd(1/60);if(/gefahr/.test(s.toast))w=1;if(s.lw)l=1;if(l&&!s.lw){e=s.toast;break}if(G.mode!=='play')break}if(w)warn++;if(l)los++;aus[e]=(aus[e]||0)+1}
console.log(n,'Fahrten, Warnung',warn,'Lawine',los,aus);ok(warn>n*.5,'Warnung kommt vor der Lawine');ok(los>3,'Lawinen lösen sich');ok(Object.keys(aus).length>=2,'verschiedene Ausgänge');
G.CFG.lawi=0;G.start(0);{const s=G.S;s.lwG=99;for(let i=0;i<120;i++){G.tick();G.upd(1/60)}ok(!s.lw,'ausgeschaltet: nichts')}
G.CFG.lawi=1;G.start(0);{const s=G.S;s.count=0;O.liftT=1e9;let w=0;for(let i=0;i<60*60&&G.S===s;i++){s.safe=9;G.tick();G.upd(1/60);if(s.lw||/Lawin/.test(s.toast))w++}ok(!w,'eine Minute auf dem normalen Weg: keine Warnung')}
console.log(f?f+' Fehler':'alles gut');

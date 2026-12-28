// Trick-Plätze prüfen: Klatschen in der Luft mit belegten Plätzen, Rhythmus, Kombo-Bonus; und unbelegt bleibt alles wie bisher
const G=require('./sim10.js');G.yaw(0);
function lauf(name,cfg,klatsch){G.weltSetzen('schnee');for(const k of ['k1','k2','k3','kd','kt','kp'])G.CFG[k]=0;Object.assign(G.CFG,cfg);G.start(0);let k=0;while(G.S.count>0&&k++<900)G.upd(1/60);const s=G.S;let hoch=0,gr=[],fl=0;
 for(let n=0;n<60*8&&(G.mode==='play'||G.mode==='fall');n++){const t=n/60;if(t>1.5&&!hoch){hoch=1;s.y=G.surf(s.x,s.d)+16;s.air=true;s.airT=.6;s.vy=6;s.from='m';s.safe=0;s.claps=0;s.flips=0}
  if(hoch&&s.air)for(const q of klatsch)if(Math.abs(t-1.5-q)<.009){G.clr();G.clap()}G.tilt(0);G.ori(0,0);G.upd(1/60);if(s.trickGrab&&!gr.includes(s.trickGrab))gr.push(s.trickGrab);fl=Math.max(fl,s.flips||0)}
 console.log(name.padEnd(30),G.mode,'Grab',gr.join('/')||'-','Flips',fl,'Punkte',s.score,'Stürze',s.falls,'|',(s.pl||[]).map(p=>p[0]+' '+p[1]).join(', '))}
lauf('unbelegt, 2 Klatscher',{},[.3,.9]);
lauf('1.=Stalefish 2.=Backflip',{k1:5,k2:8},[.3,.9]);
lauf('1.=Method 2.=Cork rechts',{k1:4,k2:11},[.3,.9]);
lauf('Rhythmus: schnell=Frontflip',{k1:1,kd:9},[.3,.55]);
// Runde 44: Grundeinstellung der Rhythmen (kd Backflip, kt 360 rechts, kp Frontflip)
const GR={kd:8,kt:13,kp:9};
lauf('Grund: Klatsch-Klatsch',GR,[.3,.5]);
lauf('Grund: dreimal schnell',GR,[.3,.5,.7]);
lauf('Grund: Klatsch, Pause, Klatsch',GR,[.3,1.0]);

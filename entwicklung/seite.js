// Lernt das Spiel die Seite? Handy in allen Lagen, regular und goofy, vorwärts und rückwärts
const G=require('/home/claude/kf-test/sim91.js');const mot=(b,g)=>G.onMot({rotationRate:{alpha:0,beta:b,gamma:g},acceleration:{x:0,y:0,z:0},accelerationIncludingGravity:{x:0,y:0,z:9.8}});
for(const D of [60,1600,2010]){let ok=0,n=0;for(const foot of [1,-1])for(const rueck of [0,180])for(const vz of [1,-1])for(const seite of [-1,1]){G.weltSetzen('stadt');G.CFG.foot=foot;G.CFG.diff=1.2;G.SI.rk=0;G.SI.lk=undefined;G.yaw(0);G.start(1,D);G.yaw(rueck);
 // welche Neigung lenkt nach rechts? gamma prüfen
 let w=0,a=0,la=0,bf='';const steer=v=>{G.ori(0,v)};// beta-Achse lenkt bei quer liegendem Handy
 let vor=1;{G.ori(0,5);const s1=G.steer();vor=Math.sign(s1*G.CFG.inv)*(rueck?-1:1)}
 for(let i=0;i<420;i++){G.tick();const s=G.S;s.safe=9;a=i<300?9*Math.sin(i/14):i<330?0:i<338?seite*vor*22*Math.sin((i-330)/8*Math.PI/2):seite*vor*22*Math.max(0,1-(i-338)/14);const rate=(a-la)*60;la=a;steer(a);
  // Kreisel misst dieselbe Bewegung, Vorzeichen je nach Handy
  mot(0,vz*rate);if(i===318&&!G.S.air){G.clr();G.clap()}G.upd(1/60);if(s.bf&&!bf)bf=s.bf.n}
 const soll=seite*foot<0?'Kickflip':'Heelflip';n++;if(bf===soll)ok++;else console.log(G.mode,'air',G.S.air,G.S.log.map(l=>l.n).join('+'),'d',G.S.d|0,'foot',foot,'rück',rueck,'vz',vz,'seite',seite,'soll',soll,'ist',bf,'rk',G.SI.rk)}
console.log(ok+' von '+n+' richtig');
}

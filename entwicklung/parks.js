const {G,lauf}=require('/tmp/wild.js');G.SAVE.xp=700;
const L={linie:[['Mitte',()=>0],['blau',()=>-76],['schwarz',()=>78],['Rail links',()=>-38],['aussen',()=>120]],zwerg:[['Mitte',()=>0],['links',()=>-26]],mond:[['Mitte',()=>0],['links',()=>-50],['rechts',()=>52]],kurve:[]};
for(const w of (process.argv[3]||'linie,zwerg,mond,kurve').split(',')){G.weltSetzen(w);G.start(1);console.log('##',w,'Objekte',G.OBJ.length,'Kicker',G.KICKS.length,'grav',G.pf?'':'' );
 G.SPOTS.forEach((q,i)=>{G.weltSetzen(w);G.start(0,i);const X=G.S.x;const T=G.S.gates;lauf(w,0,i,q.id==='p9'?(d,s)=>-84+(Math.floor(s.t/1.9)%2?16:-16):T&&T.length?(d,s)=>{const g=s.gates.find(g=>g.d>s.d+2);return g?g.x:0}:()=>X,{clap:1,tr:1})});
 for(const [n,z] of L[w])for(const c of [0,1])lauf(w,2,undefined,z,{n1:n+c,clap:c,tr:c});
 if(w==='kurve'){for(const k of [0,1]){lauf(w,2,undefined,(d,s)=>{const g=s.gates.find(g=>g.d>s.d+2);return g?g.x:0},{n1:'Tore'+k});console.log('  Tore',G.S.gi,'verpasst',G.S.miss,'Zeit',G.S.rt.toFixed(1),'Geist',G.S.opp.length)}lauf(w,2,undefined,()=>0,{n1:'gerade'});console.log('  Tore',G.S.gi,'verpasst',G.S.miss,'Zeit',G.S.rt.toFixed(1))}}

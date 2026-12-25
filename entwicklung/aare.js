const {G,lauf}=require('/tmp/wild.js');const O={c3:{clap:1,tr:1},c5:{clap:1,tr:1},c6:{clap:1,tr:1}};G.SAVE.xp=0;G.weltSetzen('aare');
G.SPOTS.forEach((q,i)=>{G.weltSetzen('aare');G.start(0,i);const X=G.S.x;lauf('aare',0,i,()=>X,O[q.id]||{})});
for(const ev of [2,3])for(const [n,z] of [['Mitte',()=>0],['links',()=>-12],['rechts',()=>12],['weit',()=>-30],['Pfeiler',()=>22]])lauf('aare',ev,undefined,z,{n1:n,clap:1});
const t=G.TUNNEL.aare[0];lauf('aare',1,t.d-90,()=>t.x,{x:t.x,n1:'Tunnel',n:60*75});

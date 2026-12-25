const {G,lauf}=require('/tmp/wild.js');G.SAVE.xp=700;const O={f3:{},f4:{tr:1,clap:1},f5:{},f6:{clap:1,tr:1},f7:{clap:1,tr:1},f8:{pipe:1},f10:{clap:1,tr:1}};G.weltSetzen('form');console.log('Objekte',G.OBJ.length);
G.SPOTS.forEach((q,i)=>{G.weltSetzen('form');G.start(0,i);const X=G.S.x;lauf('form',0,i,O[q.id]&&O[q.id].pipe?(d,s)=>-62+(Math.floor(s.t/1.9)%2?18:-18):()=>X,O[q.id]||{})});
for(const [n,z] of [['Mitte',()=>0],['links',()=>-62],['ganz links',()=>-88],['rechts',()=>46],['ganz rechts',()=>84]])for(const c of [0,1])lauf('form',2,undefined,z,{n1:n+c,clap:c,tr:c});
G.TUNNEL.form.forEach((t,i)=>lauf('form',1,t.d-90,()=>t.x,{x:t.x,n1:'Tunnel'+i,n:60*75}));

const {G,lauf}=require('/tmp/wild.js');G.weltSetzen('wake');const O={a3:{clap:1,tr:1},a6:{clap:1,tr:1}};
G.SPOTS.forEach((q,i)=>{G.weltSetzen('wake');G.start(0,i);const X=G.S.x;lauf('wake',0,i,()=>X,O[q.id]||{})});
for(const [n,z] of [['Mitte',()=>0],['links',()=>-14],['rechts',()=>14]])lauf('wake',2,undefined,z,{n1:n,clap:1});
G.weltSetzen('wake');const t=G.TUNNEL.wake[0];lauf('wake',1,t.d-90,()=>t.x,{x:t.x,n1:'Tunnel',n:60*75});G.start(1,30);let v=[];for(let i=0;i<900;i++){G.tick();G.tilt(0);G.upd(1/60);if(i%150===0)v.push((G.S.v2*3.6)|0)}console.log('km/h',v.join(' '));

// Prüft das Anhalten (Brett quer) und das Gehen. Aufruf: node halt10.js welt x d richtungGrad tempo
const G=require('./sim10.js');G.yaw(0);const O=G.OFFEN,[w,X,D,R,V]=[process.argv[2],+process.argv[3],+process.argv[4],+process.argv[5]*Math.PI/180,+process.argv[6]];
G.weltSetzen(w);G.start(0);let k=0;while(G.S.count>0&&k++<900)G.upd(1/60);const s=G.S;
{const c=Math.cos(R),sn=Math.sin(R);O.setz(R,X-(s.x*c+s.d*sn),D-(-s.x*sn+s.d*c));s.vx=0;s.y=G.surf(s.x,s.d);O.lp=[X,D];O.ly=undefined;s.v=V}
const lauf=(sek,yaw,name)=>{const p0=[O.px,O.pd],t0=s.t;let stand=-1;for(let n=0;n<60*sek;n++){G.tilt(0);G.ori(0,0);G.yaw(yaw);G.upd(1/60);if(stand<0&&s.v===0)stand=s.t-t0}
 console.log(name.padEnd(28),'v',s.v.toFixed(1),'Weg',Math.hypot(O.px-p0[0],O.pd-p0[1]).toFixed(1),'m',stand>=0?'steht nach '+stand.toFixed(1)+' s':'','halt',s.halt||0,'zuFuss',s.zuFuss||0,G.mode)};
lauf(1,0,'gerade 1 s');lauf(5,90,'Brett quer 5 s');lauf(2,90,'weiter quer 2 s');lauf(3,0,'wieder gerade 3 s');
lauf(4,90,'quer bis Stand');console.log('absteigen:',G.FUSS.ab());lauf(3,0,'zu Fuss 3 s');G.FUSS.auf();lauf(2,0,'wieder auf dem Brett 2 s');

// Butter: Drehen unter und über dem Grenzwinkel, Druck, Wechsel, Pop, 180, 360. node butter10.js
const G=require('./sim10.js');G.CFG.hand=0;G.CFG.diff=1.2;const O=G.OFFEN;
const lauf=(w,name,plan,v0)=>{G.weltSetzen(w);G.start(0);let k=0;G.yaw(0);G.ori(0,0);while(G.S.count>0&&k++<900){G.tick();G.upd(1/60)}G.mitte();G.S.v=v0||11;for(let i=0;i<30;i++){G.tick();G.upd(1/60);G.S.v=Math.max(G.S.v,v0||11)}
 const s=G.S,th0=O.th,v1=s.v,x0=O.px,d0=O.pd,ev=[];let hm=0,mn=99,bt=0;let to=s.toast;const T=plan[plan.length-1][0];for(let t=0;t<T;t+=1/60){let y=0,p=0;for(let i=0;i<plan.length-1;i++){const a=plan[i],b=plan[i+1];if(t>=a[0]&&t<b[0]){const f=(t-a[0])/(b[0]-a[0]);y=a[1]+(b[1]-a[1])*f;p=a[2]+(b[2]-a[2])*f}}
  G.yaw(y);G.ori(...druck(p));G.tick();G.upd(1/60);if(G.S!==s){ev.push('STURZ');break}if(s.bt)bt+=1/60;if(s.toast!==to){to=s.toast;ev.push(t.toFixed(1)+' '+to)}if(s.air)hm=Math.max(hm,s.y-G.surf(s.x,s.d,s.y));mn=Math.min(mn,s.v)}
 console.log((w+' '+name).padEnd(44),'Kurve '+((O.th-th0)*57.3).toFixed(0).padStart(4)+'°','Tempo '+v1.toFixed(1)+'→'+s.v.toFixed(1),'Butter '+bt.toFixed(1)+'s','Höhe '+hm.toFixed(1)+'m',s.halt?'BREMST':'','|',ev.join(' · '))};
// Druck in Grad entlang des Bretts, unabhängig von der Drehung
const druck=p=>[0,0].map((_,i)=>i===ACH[0]?p*ACH[1]:0);let ACH=[0,1];{for(const i of [0,1])for(const g of [1,-1]){const v=[0,0];v[i]=10*g;G.weltSetzen('oshred');G.start(0);G.ori(...v);if(G.press()>8)ACH=[i,g]}}
for(const w of ['oshred','ostadt']){
 lauf(w,'lenken: 40° gedreht, 2 s',[[0,0,0],[.5,40,0],[2.5,40,0],[2.6,40,0]]);
 lauf(w,'langsam auf 90°, kein Druck: bremsen',[[0,0,0],[2.2,90,0],[4,90,0],[4.1,90,0]]);
 lauf(w,'Tail-Butter 90° und zurück',[[0,0,0],[.2,0,-12],[.6,85,-13],[1.6,88,-12],[2.0,0,-11],[2.6,0,-10],[2.7,0,-10]]);
 lauf(w,'Tail-Butter 90°, Pop',[[0,0,0],[.2,0,-12],[.6,85,-13],[1.5,88,-13],[1.6,88,0],[2,20,0],[3,0,0],[3.1,0,0]]);
 lauf(w,'Tail, Wechsel auf Nose, Pop',[[0,0,0],[.2,0,-12],[.6,85,-13],[1.2,88,-13],[1.4,88,13],[1.9,90,13],[2.0,90,0],[2.4,20,0],[3.2,0,0],[3.3,0,0]]);
 lauf(w,'Nose-Butter 180',[[0,0,0],[.2,0,12],[1.1,180,12],[1.6,180,2],[2.4,180,0],[2.5,180,0]]);
 lauf(w,'Butter 360',[[0,0,0],[.2,0,-12],[1.7,360,-12],[2.4,360,-2],[2.6,360,0]]);
}


// ===== Variante 11, Runde 7 (Nero 30.12.: Kabelpark, Vorbild Estavayer-le-Lac) =====
// Abgelesen im Luftbild (© swisstopo, 30.12.2026), 1:1, d zeigt nach Norden, Nullpunkt LV95 2554860 / 1189597: fünf Masten, Startplattform, Stege, Steindamm, Palisade, Uferlinie, zwei Slider und drei Kicker auf der Hinfahrt. Die Runde misst damit 848 m, laut Tourismusbüro sind es 800 m
// Geschätzt: alle Höhen, Form und Farbe der Bauten. Erfunden, weil im Luftbild auf der Rückfahrt nichts steht: ein Kicker und ein Rail (x unter -50)
{const ECK=[[-12,160],[82,459],[28,511],[-45,489],[-81,178]],
 UF=[[-1400,-500],[-300,-120],[-120,-30],[-61,25],[-43,59],[-18,76],[10,91],[33,108],[50,118],[68,108],[81,84],[112,81],[149,83],[179,95],[207,112],[229,124],[266,139],[290,170],[318,213],[358,257],[383,294],[470,350],[600,460],[1400,900]];
 // Abstand zum Ufer, plus = Land
 const ab=(x,d)=>{let m=1e18,s=1;for(let i=1;i<UF.length;i++){const a=UF[i-1],b=UF[i],ex=b[0]-a[0],ed=b[1]-a[1],px=x-a[0],pd=d-a[1],t=klem((px*ex+pd*ed)/(ex*ex+ed*ed),0,1),q=(px-t*ex)**2+(pd-t*ed)**2;if(q<m)m=q;if(x>=a[0]&&x<b[0])s=d<a[1]+ed*(x-a[0])/ex?1:-1}return s*Math.sqrt(m)};
 const bau1=(x,d)=>Math.hypot(x-12,d-152)<12||Math.hypot(x-20,d-177)<7.5||Math.abs(x-54.5)<4&&d<152||x>-29&&x<20&&d>120&&d<135+.25*(x+29);
 const sand=(x,d)=>glatt((x-72)/10)*(1-glatt((x-188)/14));
 OW.oesta={ECK,grund:()=>0,grenze:[-230,330,20,640],saum:260,kacheln:2,vmin:6,dreh:1.5,radar:130,sicht:420,mitte:[0,330],
  Y:(x,d)=>{const o=ab(x,d);return o>0?Math.min(o,8)*.11+Math.max(0,o-8)*.012+(vnoise(x/13,d/17)-.5)*.5*Math.min(1,o/14):formY(x,d)*(1-glatt((o+6)/6))},
  boden:(x,d)=>{const o=ab(x,d),g=glatt((o-(2+16*sand(x,d)))/2.5);return[g,0,0,1-g]},wasser:(x,d)=>ab(x,d)<0?.05:-1e9,ufer:d=>760,uferAb:ab,UF,
  innen:(x,d)=>x>-225&&x<325&&d<635&&ab(x,d)<-2.5&&!bau1(x,d),flug:t=>[60*Math.sin(t*.17),300+130*Math.sin(t*.11)],
  radarZ(G,f,k){G.strokeStyle='rgba(30,40,50,.75)';G.lineWidth=1.3*k;G.beginPath();ECK.forEach((p,i)=>{const q=f(p[0],p[1]);if(i)G.lineTo(q[0],q[1]);else G.moveTo(q[0],q[1])});G.closePath();G.stroke();G.strokeStyle='rgba(214,196,140,.95)';G.lineWidth=2.2*k;G.beginPath();UF.forEach((p,i)=>{const q=f(p[0],p[1]);if(i)G.lineTo(q[0],q[1]);else G.moveTo(q[0],q[1])});G.stroke()},
  bau(H){const {kick,rail,O,r}=H,g=Math.PI/180;ECK.forEach((A,i)=>{const B=ECK[(i+1)%5];O({t:'mast',x:A[0],d:A[1],w:1});O({t:'kabel',x:A[0],d:A[1],len:Math.hypot(B[0]-A[0],B[1]-A[1]),h:11.2,ro:Math.atan2(B[0]-A[0],B[1]-A[1])})});
   const K=(k,x,d,w,ro)=>{kick(k,x,d,w,0,-1).ro=ro*g},R=(x,d,l,ro,o)=>{rail(x,d,l,o).ro=ro*g};
   K('s',-3,218,2.6,5);K('m',9,204,2.8,25);R(15,274,17,20,{box:1,rh:.75,col:0});R(28,266,17,16,{box:1,rh:.9,col:2});K('m',50,345,3,20);
   K('m',-57,392,4,-173.4);R(-66,310,20,-173.4,{rh:.8,col:1});
   O({t:'esta11',x:12,d:152,w:1});
   // Strandbad: Restaurant mit roten Schirmen, langes Garderobengebäude, Hütten, Wohnwagen
   O({t:'bau',x:50,d:56,b:23,tf:17,h:4.2,k:2,ro:.45,f:'#d9d6cf',dach:'#8d9196'});O({t:'bau',x:139,d:41,b:62,tf:9,h:3.6,k:3,ro:66*g,f:'#e3ded2',dach:'#b9bdc0'});O({t:'bau',x:212,d:86,b:9,tf:6,h:3,k:5,ro:.9,f:'#8a5a40'});O({t:'bau',x:200,d:74,b:9,tf:6,h:3,k:7,ro:.9,f:'#8a5a40'});
   for(let i=0;i<5;i++)for(let j=0;j<7;j++){if(r()<.25)continue;const x=-52+i*13+j*4,d=-8+j*9-i*2;if(ab(x,d)>14&&d>-40)O({t:'bau',x,d,b:5.4,tf:2.3,h:1.9,k:i*7+j,ro:.5+(j%2)*1.57,f:['#f1efe8','#e6e8ea','#efe6d4'][(i+j)%3],dach:'#dfe2e4',blind:(i+j)%2})}
   for(const [x,d,n,k] of [[88,96,4,2],[104,92,3,5],[122,94,5,8],[143,95,4,11],[166,100,4,14],[36,88,3,17],[14,72,3,20],[60,92,2,23],[196,108,3,26]])if(ab(x,d)>1)O({t:'leute',x,d,n,k,ab:1.5,ro:r()*3});O({t:'leute',x:14,d:157,n:5,k:31,ab:1,hy:2.2,ro:1.2});O({t:'leute',x:20,d:176,n:3,k:36,ab:1.4,hy:1.05,ro:.3});
   // Bäume: am Kap, hinter dem Strand, Auenwald nach Osten
   for(const [x,d,s] of [[38,98,1.2],[46,104,1.4],[58,104,1.3],[64,96,1.2],[72,84,1.1],[126,72,1.2],[134,70,1.3],[-10,58,1],[-24,48,1.1],[4,66,1],[24,80,1.1]])O({t:'baum',x,d,s,k:1});
   for(let i=0;i<620;i++){const x=205+r()*330,d=20+r()*400,o=ab(x,d);if(o>6&&(o<46||r()<.35)&&vnoise(x/34,d/34)>.36)O({t:'baum',x,d,s:.8+r()*.9,k:Math.floor(r()*3)})}for(let i=0;i<260;i++){const x=-260+r()*440,d=-190+r()*180;if(ab(x,d)>18)O({t:'baum',x,d,s:.9+r()*.8,k:Math.floor(r()*3)})}}};
 PARKS.oesta={name:'Estavayer-le-Lac',sport:'Wakeboard',unter:'Estavayer-le-Lac. Die Seilbahn auf dem Neuenburgersee: fünf Masten, rund 800 Meter Runde. Masten, Plattform, Stege und die Hindernisse der Hinfahrt stehen nach dem Luftbild, Höhen geschätzt.',licht:SOMMER};WAW.oesta=1;TUNNEL.oesta=[];
 WELTEN.oesta={len:900,rand:770,ufer:760,oben:430,zonen:[{id:'oes',name:'Estavayer-le-Lac',a:0,b:1e9,sub:'Seilbahn auf dem Neuenburgersee'}],gef:[[-80,0],[9300,0]],pipes:[{x:0,a:-900,b:-880,R:1,flach:.5,tief:1}]};
 PARKS.oesta.ev=[{id:'oesf',name:'Freie Fahrt',sub:'Ohne Uhr und ohne Ziel. Aufhören über die Pause.',a:176,x:-6,th:16},{id:'oesj',name:'Session: 3 Minuten',sub:'Drei Minuten, alles zählt.',a:176,x:-6,th:16,zeitO:180,med:[1500,4000,8000]}];PARKS.oesta.sp=[]}

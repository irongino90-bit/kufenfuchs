// Test Meer: Brechlinie, Ablauf, Zeiten. node meer_n.js
const fs=require('fs');const g=globalThis;g.klem=(v,a,b)=>v<a?a:v>b?b:v;g.glatt=t=>{t=klem(t,0,1);return t*t*(3-2*t)};
g.ih=(i,j)=>{let h=Math.imul(i,374761393)+Math.imul(j,668265263)|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};g.vnoise=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),u=glatt(x-i),v=glatt(y-j);return (ih(i,j)*(1-u)+ih(i+1,j)*u)*(1-v)+(ih(i,j+1)*(1-u)+ih(i+1,j+1)*u)*v};
(0,eval)(fs.readFileSync(__dirname+'/meer11.js','utf8').replace('const MEER=','globalThis.MEER='));
for(const [H,ti] of [[1.2,0],[2,0],[2,-1.8],[2,1.8],[3.2,0]]){MEER.neu({H,tide:ti});const w=MEER.wn[0];w.H=H;w.L=MEER.linie(H);console.log('H',H,'Tide',ti,'Brechlinie x -120..120:',[-120,-90,-60,-40,-20,0,20,40,60,90,120].map(x=>MEER.db(w,x).toFixed(0)).join(' '));
 w.d=MEER.db(w,0);let t=0,o=[];const e={};while(t<30&&w.d>70){const m=[];for(const x of [20,40,60,80,100])if(!e[x]&&w.d<MEER.db(w,x)){e[x]=t}w.d-=MEER.c(w)*.02;t+=.02}console.log('  bricht bei x nach s:',Object.entries(e).map(q=>q[0]+':'+q[1].toFixed(1)).join('  '),' am Strand',t.toFixed(1))}

const G=require('/home/claude/kf-test/sim91.js');G.CFG.diff=1.2;G.yaw(0);
// Achse, bei der minus = Tail ist, automatisch suchen
function lauf(welt,f,n=300,d=300){G.weltSetzen(welt);G.start(1,d);let w=0,j=0,wa=false,lat=[];while(w<n){G.tick();const s=G.S;s.safe=9;if(s.count<=0)f(++w);else f(0);G.upd(1/60);if(s.air&&!wa&&s.from==='jump'){j++;lat.push(w)}wa=s.air}return [j,lat[0]]}
const set=v=>{G.ori(v,0);const a=G.whipDeg();if(a*v<0)G.ori(-v,0);const b=G.whipDeg();if(Math.abs(b-v)>.5){G.ori(0,v);if(G.whipDeg()*v<0)G.ori(0,-v)}};
const kick=(w,a,dauer,h)=>w>=a&&w<a+dauer?-h*Math.sin(Math.PI*(w-a)/dauer):0;
for(const whs of [0,1,2,3]){G.CFG.whs=whs;console.log('Stufe',whs);
 for(const o of [0,-5,5]){let z=[];for(const h of [4,6,8,10,14,20])for(const T of [12,20,30]){const r=lauf('schnee',w=>set(o+kick(w,90,T,h)),160);z.push(h+'°/'+Math.round(T*16.7)+'ms:'+(r[0]?'+'+Math.round((r[1]-90)*16.7):'–'))}console.log('  Haltung',o,z.join(' '))}
 // Fehlauslöser: Wackeln, langsames Verlagern, Rauschen
 let R=x=>{const s=Math.sin(x*12.9898)*43758.5453;return s-Math.floor(s)};
 console.log('  Wackeln 2°/1Hz',lauf('schnee',w=>set(2*Math.sin(w/9.5)),1200)[0],' 4°/0.7Hz',lauf('schnee',w=>set(4*Math.sin(w/13.6)),1200)[0],' 8° langsam',lauf('schnee',w=>set(8*Math.sin(w/48)),1200)[0],' Zittern 1.5°',lauf('schnee',w=>set(3*(R(w)-.5)),1200)[0],' halten 12°',lauf('schnee',w=>set(w>60&&w<200?-12*Math.min(1,(w-60)/15):0),260)[0]);}
G.CFG.whs=1;console.log('Stadt vor/zurück',lauf('stadt',w=>set(kick(w,90,18,9)),160),lauf('stadt',w=>set(-kick(w,90,18,9)),160));

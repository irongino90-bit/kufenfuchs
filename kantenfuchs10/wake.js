// Kantenfuchs 9.1: Wakepark (Wunsch Nero 25.12.2026). Eigene Welt auf dem Wasser: das Seil zieht, dazu Kicker, Slider und eine Brandung zum Surfen.
// Aussehen wie die Stadt (SK = true: Sommer, Laubbäume), Tricks wie auf dem Snowboard (SB() = false).
const SB=()=>SK&&!WA()&&!(OFFEN.an&&(OFFEN.W.mx||OFFEN.W.flieg));
WELTEN.wake={len:2640,rand:25,oben:420,zonen:[
  {id:'bucht',name:'Badebucht',a:0,b:560,sub:'Ruhiges Wasser, das Seil zieht dich los'},
  {id:'seil',name:'Seilpark',a:560,b:1380,sub:'Kicker, Slider und Boxen auf dem Wasser'},
  {id:'brand',name:'Brandung',a:1380,b:1980,sub:'Hohe Wellen zum Surfen und Pumpen'},
  {id:'lagune',name:'Lagune',a:1980,b:2640,sub:'Abendlicht, Lampen und der grosse Schlusssprung'}],
 gef:[[-80,.012],[0,.015],[2600,.015],[2700,.01],[9300,.005]],pipes:[{x:0,a:-900,b:-880,R:1,flach:.5,tief:1}]};
// Auf der Aare sind die Ufer links und rechts verschieden: uferX(d, x) nimmt die Seite von x
const uferX=(d,x)=>OFFEN.an&&OFFEN.W.ufer?OFFEN.W.ufer(d):WE==='aare'?aareUfer(d,x):(WELTEN[WE].ufer||28)+2.5*Math.sin(d/47)+1.5*Math.sin(d/19);
const wakeY=(x,d)=>{if(WE==='aare')return aareY(x,d);const ax=Math.abs(x),o=ax-uferX(d);let y=grundY(d);if(o>0)y+=Math.min(o,6)*.16+Math.max(0,o-6)*.05+Math.max(0,o-60)*.2*(.6+.8*vnoise(x/90,d/160))+(vnoise(x/13,d/17)-.5)*Math.min(1,o/8);else y+=formY(x,d)*(1-glatt((ax-uferX(d)+6)/6));return y};
const wakeBoden=(x,d)=>{if(WE==='aare')return aareBoden(x,d);const o=Math.abs(x)-uferX(d),g=glatt((o-4.5)/2.5);return[g,0,0,1-g]};
function wakeBau(H){const {kick,rail,welle,tisch,jib,O,frei,r}=H,V=VNOM;
 // ---- Badebucht ----
 kick('s',0,150,5,0,-1);kick('m',0,270,6.5,0,-1);rail(-10,200,26,{box:1,rh:.6,col:2});rail(11,330,30,{col:3,rh:.7});kick('m',-6,430,6,0,-1);for(let i=0;i<4;i++)welle(9,430+i*22,.8,6,8);
 // ---- Seilpark: drei Reihen, versetzt ----
 {const s=70+V*5;for(let d=610,i=0;d<1330;d+=s,i++){kick(i%3===2?'xl':'m',0,d,i%3===2?7:6,0,-1)}}
 {const s=60+V*3,A=[(x,d,c)=>rail(x,d,30,{box:1,rh:.7,col:c}),(x,d,c)=>rail(x,d,34,{col:c,rh:.8,rb:1.3}),(x,d,c)=>jib(x,d,30,{box:1,col:c,rh:1.1}),(x,d,c)=>rail(x,d,36,{col:c,pf:[[0,.7],[.3,.7],[.45,1.5],[.6,1.5],[.8,.8],[1,.8]]})];for(let d=590,n=0;d<1300;d+=s,n++){A[n%4](-14,d,n%4);A[(n+2)%4](14,d+30,(n+1)%4)}}
 // ---- Brandung: Wellen zum Pumpen, darin zwei Rampen ----
 for(let i=0;i<13;i++)welle(Math.sin(i*1.7)*5,1430+i*41,1.7+.7*Math.sin(i*1.1+1),9.2,13);kick('m',-13,1610,5.5,0,-1);kick('m',13,1780,5.5,0,-1);
 // ---- Lagune ----
 kick('m',0,2040,6.5,0,-1);rail(-13,2050,44,{box:1,rh:.7,col:0});rail(13,2090,40,{col:2,rb:1.4,rh:.7});kick('xl',0,2190,7.5,0,-1);jib(-13,2220,34,{col:3});rail(13,2260,50,{col:1,pf:[[0,.7],[.2,.7],[.35,1.6],[.6,1.6],[.8,.8],[1,.8]]});kick('m',0,2340,6.5,0,-1);kick('xl',0,2470,8.5,0,-1);
 tunnelBau(H);
 // ---- Ufer: Bäume, Lampen, Stände, Plakate ----
 for(let d=-30;d<BERG.len+300;d+=9)for(const sd of [-1,1]){const u=uferX(d);if(r()<.5)O({t:'baum',x:sd*(u+9+r()*16),d:d+r()*7,s:.8+r()*.8,k:Math.floor(r()*3)});if(r()<.75)O({t:'baum',x:sd*(u+27+r()*60),d:d+r()*7,s:1+r()*1.1,k:Math.floor(r()*3)})}
 for(let d=1990;d<2620;d+=34)for(const sd of [-1,1])O({t:'lampe',x:sd*(uferX(d)+3),d:d});for(let i=0;i<8;i++)O({t:'stand',x:(i%2?1:-1)*(uferX(40+i*62)+5.5),d:40+i*62,k:i,w:i%2?1:-1});for(let i=0;i<8;i++){const d=180+i*310;O({t:'plakat',x:(i%2?-1:1)*(uferX(d)+5),d:d,w:i%2?-1:1,k:i})}}
const EV_WAKE=[{id:'asession',name:'Session',sub:'Ein Spot, eine Aufgabe. Danach geht es von selbst weiter.',session:true},
 {id:'frei',name:'Freeride',sub:'Einmal quer über den See. Start wählen.',a:12,x:0},
 {id:'aline',name:'Die nasse Line',sub:'Von der Badebucht bis in die Lagune. Jeder Trick zählt.',a:12,x:0,med:[400,1000,2000]}];
const SP_WAKE=[
 {id:'a1',name:'Erste Welle',t:'Über die Rampe springen und stehen',a:185,b:345,x:0,ok:hat1(l=>l.T>.8)},
 {id:'a2',name:'Slider',t:'Achtzehn Meter auf der Box',a:130,b:260,x:-10,ok:hat1(l=>l.m>=18)},
 {id:'a3',name:'Seilsprung',t:'Einen Grab über die Rampe',a:530,b:690,x:0,ok:hat1(l=>l.gr)},
 {id:'a4',name:'Regenbogen',t:'Über den ganzen Bogen mit Press',a:0,b:0,x:0,rb:1,ok:hat1(l=>l.m>=15&&l.press)},
 {id:'a5',name:'Brandung',t:'Zweimal von den Wellen abheben',a:1400,b:1700,x:0,ok:s=>s.log.filter(l=>l.from==='roll'||l.from==='jump').length>=2},
 {id:'a6',name:'Schlusssprung',t:'Ein Flip über die letzte Rampe',a:2390,b:2580,x:0,ok:hat1(l=>l.fl>0&&l.from==='xl')}];
// Der Regenbogen liegt je nach Tempo woanders: Lage aus der Bauliste holen
function wakeSpots(){const q=SP_WAKE[3],o=OBJ.find(o=>o.t==='rail'&&o.rb&&o.d>560);if(o){q.a=o.d-45;q.b=o.d+o.len+45;q.x=o.x}}
TUNNEL.wake=[{x:-20,d:1905,rx:0,rd:2000}];

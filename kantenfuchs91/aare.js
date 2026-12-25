// Kantenfuchs 9.1: Winchsurfen auf der Aare bei Aarau und Erlinsbach (Wunsch Nero 25.12.2026, Neros Homespot). Eine Seilwinde am Ufer zieht den Surfer, bei der Winde lässt er das Seil los, gleitet und nimmt das nächste.
// Reihenfolge flussabwärts nach Neros Angaben und Karte: Kanal mit Brücke, Kraftwerk, Pont Neuf und Altstadt (rechts), Vogelinseli mit Winde, Telli (rechts), Rohrer Schachen, Schloss Biberstein (links). Gebäude vereinfacht gezeichnet.
const WA=()=>WE==='wake'||WE==='aare';
WELTEN.aare={len:3240,rand:25,oben:366,zonen:[
  {id:'kanal',name:'Kanal',a:0,b:900,sub:'Homespot bei Erlinsbach: drei Brücken, oberhalb vom Kraftwerk'},
  {id:'neuf',name:'Pont Neuf',a:900,b:1520,sub:'Mit der Winde vom Vogelinseli unter der Brücke durch, rechts die Altstadt'},
  {id:'telli',name:'Telli',a:1520,b:2080,sub:'Lange Rails vor den Hochhäusern'},
  {id:'rohr',name:'Rohrer Schachen',a:2080,b:2640,sub:'Auenwald, Kiesbänke und Wellen'},
  {id:'biber',name:'Biberstein',a:2640,b:3240,sub:'Abendlicht unter dem Schloss'}],
 gef:[[-80,.006],[0,.008],[3200,.008],[3300,.006],[9300,.004]],pipes:[{x:0,a:-900,b:-880,R:1,flach:.5,tief:1}]};
const PONT=1190,KANALBR=[235,430,700],INSELI={x:-15.5,d:1440};
// Winden: x, d. Das Seil geht immer zur nächsten, die noch vor dem Fahrer steht
const WINDEN=[[-13.2,456],[-13.2,868],[INSELI.x,INSELI.d],[27.5,2060],[-27.5,2620],[-25,3215]];
const aareUfer=d=>{const k=1-glatt((d-880)/110);return (28+2.2*Math.sin(d/61)+1.2*Math.sin(d/23))*(1-k)+14.5*k};
const randAn=(d,x)=>WE==='aare'?Math.min(25,aareUfer(d)-1.6,x<0?8.5+Math.max(0,Math.abs(d-INSELI.d-4)-15)*.8:99):BERG.rand;
// Rechtes Ufer: Altstadt auf dem Felssporn. Linkes Ufer: Biberstein am Hang, dahinter der Jura
const aareLand=(x,d,o)=>{const r=x>0,alt=r?glatt((d-1010)/90)*(1-glatt((d-1490)/70)):0,bib=r?0:glatt((d-2720)/90)*(1-glatt((d-3080)/90));return alt*(7*glatt((o-9)/13)+3*glatt((o-30)/20))+bib*(9*glatt((o-7)/14))+(r?0:Math.max(0,o-90)*.3*(.7+.6*vnoise(d/260,3)))};
function aareBau(H){const {kick,rail,welle,jib,O,r}=H,V=VNOM;
 // ---- Kanal ----
 kick('s',0,130,4.5,0,-1);rail(-7,190,30,{box:1,rh:.6,col:0});kick('m',4,270,5,0,-1);rail(7,330,34,{col:3,rh:.7});kick('m',0,520,5.5,0,-1);rail(-7,590,36,{box:1,rh:.7,col:2});rail(7,640,32,{col:1,rh:.7,rb:1.2});kick('m',0,740,5.5,0,-1);
 // ---- Pont Neuf: vor der Brücke Anlauf, dahinter die Rampe vor dem Vogelinseli ----
 kick('m',6,990,6,0,-1);rail(-10,1010,34,{col:3,rh:.7});kick('m',4,1285,6.5,0,-1);rail(15,1300,36,{box:1,rh:.7,col:0});
 // ---- Telli ----
 {const s=70+V*4;for(let d=1580,i=0;d<2030;d+=s,i++){rail(i%2?12:-12,d,44,[{col:0,rh:.8},{box:1,rh:.8,col:2},{col:3,rh:.8,rb:1.5},{col:1,pf:[[0,.8],[.2,.8],[.35,1.6],[.6,1.6],[.8,.8],[1,.8]]}][i%4]);kick(i%2?'xl':'m',0,d+22,i%2?7:6,0,-1)}}
 // ---- Rohrer Schachen ----
 for(let i=0;i<11;i++)welle(Math.sin(i*1.6)*5,2130+i*42,1.4+.6*Math.sin(i*1.3+1),9,13);kick('m',12,2310,5.5,0,-1);kick('m',-12,2470,5.5,0,-1);
 // ---- Biberstein ----
 kick('m',0,2700,6.5,0,-1);rail(12,2720,46,{box:1,rh:.7,col:1});jib(-12,2780,34,{col:3});kick('xl',0,2860,7.5,0,-1);rail(12,2920,46,{col:2,rb:1.4,rh:.7});kick('xl',0,3060,8.5,0,-1);
 tunnelBau(H);
 // ---- Ufer ----
 const stadt=d=>d>1010&&d<1500;
 for(let d=-30;d<BERG.len+300;d+=8)for(const sd of [-1,1]){const u=aareUfer(d),wald=d>2050&&d<2690,frei=Math.abs(d-PONT)<16||KANALBR.some(q=>Math.abs(d-q)<9)||(sd<0&&d>855&&d<950)||(sd>0&&stadt(d))||(sd<0&&d>2830&&d<2935);if(frei)continue;if(r()<(wald?.95:.5))O({t:'baum',x:sd*(u+(wald?4:8)+r()*(wald?10:14)),d:d+r()*7,s:.85+r()*(wald?1.1:.8),k:Math.floor(r()*3)});if(r()<(wald?.95:.55)&&!(sd>0&&d>1520&&d<2060))O({t:'baum',x:sd*(u+24+r()*60),d:d+r()*7,s:1+r()*1.1,k:Math.floor(r()*3)})}
 // Altstadt: drei Reihen Giebelhäuser, steigen den Felssporn hinauf
 for(const [x0,a,b] of [[21,1040,1480],[43,1050,1470],[66,1070,1450]]){let d=a;while(d<b){const w=8+r()*5;if(Math.abs(d+w/2-PONT)>13&&!(x0===43&&Math.abs(d+w/2-1130)<20))O({t:'haus',x:aareUfer(d)+x0,d:d+w/2,b:w,h:8+r()*5,k:Math.floor(r()*1e4),w:1,z:1});d+=w+.5}}
 for(let d=1050;d<1480;d+=26)O({t:'lampe',x:aareUfer(d)+5,d:d});
 // Telli: lange, hohe Wohnzeilen
 for(const [x,d,b,h] of [[52,1590,74,34],[80,1700,86,46],[54,1820,78,40],[82,1945,84,48]])for(let i=0;i<3;i++)O({t:'haus',x:x,d:d-b/3+i*b/3,b:b/3,h:h-(i===1?0:6),k:40+i,w:1,z:4});
 // Dorf Biberstein und einzelne Häuser am Kanal
 for(let d=2740,i=0;d<3080;d+=17,i++){if(Math.abs(d-2880)<48)continue;O({t:'haus',x:-(aareUfer(d)+18+(i%3)*9),d:d,b:9+r()*3,h:6+r()*3,k:Math.floor(r()*1e4),w:-1,z:0})}
 for(let i=0;i<9;i++)O({t:'plakat',x:(i%2?-1:1)*(aareUfer(160+i*330)+(i===3?4.5:5)),d:160+i*330,w:i%2?-1:1,k:i})}
const EV_AARE=[{id:'bsession',name:'Session',sub:'Ein Spot, eine Aufgabe. Danach geht es von selbst weiter.',session:true},
 {id:'frei',name:'Freeride',sub:'Die Aare gehört dir. Start wählen.',a:12,x:0},
 {id:'bline',name:'Aare abwärts',sub:'Vom Kanal bis unter das Schloss Biberstein. Jeder Trick zählt.',a:12,x:0,med:[500,1200,2400]}];
const SP_AARE=[
 {id:'b1',name:'Homespot',t:'Unter der mittleren Brücke durch, über die Rampe und stehen',a:385,b:620,x:0,ok:hat1(l=>l.T>.8)},
 {id:'b2',name:'Kanalslider',t:'Zwanzig Meter auf der Box',a:535,b:660,x:-7,ok:hat1(l=>l.m>=20)},
 {id:'b3',name:'Unter der Pont Neuf',t:'Unter der Brücke durch, dahinter ein Grab',a:1090,b:1365,x:4,ok:hat1(l=>l.gr)},
 {id:'b4',name:'Telli-Rail',t:'Dreissig Meter grinden',a:1540,b:1660,x:-12,ok:hat1(l=>l.m>=30)},
 {id:'b5',name:'Schachenwellen',t:'Zweimal von den Wellen abheben',a:2100,b:2420,x:0,ok:s=>s.log.filter(l=>l.from==='roll'||l.from==='jump').length>=2},
 {id:'b6',name:'Schlosssprung',t:'Ein Flip unter dem Schloss',a:2985,b:3180,x:0,ok:hat1(l=>l.fl>0&&l.from==='xl')}];
TUNNEL.aare=[{x:21,d:1395,rx:0,rd:1535}];
const windeBei=d=>{let v=null;for(const w of WINDEN){if(w[1]>d+7)return v&&d<v[1]+34?null:w;v=w}return null};

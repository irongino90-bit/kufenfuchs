// Kantenfuchs 9.1: Winchsurfen auf der Aare bei Aarau und Erlinsbach (Wunsch Nero 25.12.2026, Neros Homespot). Eine Seilwinde am Ufer zieht den Surfer, bei der Winde lässt er das Seil los, gleitet und nimmt das nächste.
// Zwei Spots nach Neros Angaben (25.12.2026), je eine Winde, immer gegen die Strömung:
//  Pont Neuf: Winde auf dem Vogelinseli, rund 500 m bis zur Verzweigung, weiter in den Arm hinein, zusammen 1 km.
//  Homespot: Winde auf der mittleren Kanalbrücke, 1 km Seil bis zur letzten Brücke beim Kraftwerk, im breiten Teil des Kanals.
// Masse der Pont Neuf: 119 m lang, 17.6 m breit, Bögen 29, 44 und 29 m, dazu zwei kleine über den Uferwegen, elliptische Ausschnitte in den Pfeilern. Umgebung vereinfacht.
const WA=()=>WE==='wake'||WE==='aare',AL=2340;
WELTEN.aare={len:AL,rand:50,oben:365,zonen:[
  {id:'neuf',name:'Pont Neuf',a:0,b:1170,sub:'Ein Kilometer Seil: aus der Verzweigung, unter der Brücke durch, bis zum Vogelinseli'},
  {id:'home',name:'Homespot',a:1170,b:AL,sub:'Ein Kilometer Seil: vom Kraftwerk den Kanal hinauf bis zur mittleren Brücke'}],
 gef:[[-80,-.004],[0,-.005],[AL,-.005],[9300,-.001]],pipes:[{x:0,a:-900,b:-880,R:1,flach:.5,tief:1}]};
// d = Fahrstrecke flussaufwärts; e = AL - d, flussabwärts gezählt. Blick flussaufwärts: rechtes Ufer mit der Altstadt liegt links im Bild
const PONT=1490,GABEL=1825,KANALBR=[-260,40,1040],INSELI={x:14,d:1015},WINDEN=[[INSELI.x,INSELI.d],[0,2300]];
const uferE=e=>{const k=1-glatt((e-1100)/70),g=glatt((e-GABEL+30)/110);return(22+.8*Math.sin(e/90))*k+(1-k)*(52-26*g+(1.5*Math.sin(e/61)+.8*Math.sin(e/23))*(1-Math.exp(-Math.pow((e-PONT)/60,2))))},aareUfer=d=>uferE(AL-d),bergE=(x,e)=>bergY(-x,AL-e);
const randAn=(d,x)=>WE==='aare'?Math.min(50,aareUfer(d)-1.6,x>0?7+Math.max(0,Math.abs(d-INSELI.d-4)-15)*.8:99):BERG.rand;
const aareStart=a=>WE!=='aare'?a:a>=950&&a<1306?1306:a>2100?2100:a,aareEnde=a=>a<1100?1006:2292;
// Altstadt auf dem Felssporn, dahinter der Jura. Gerechnet flussabwärts (x > 0 = rechtes Ufer)
const landE=(x,e,o)=>{const r=x>0,alt=r?glatt((e-1290)/90)*(1-glatt((e-1800)/70)):0;return alt*(7*glatt((o-9)/13)+3*glatt((o-30)/20))+(r?0:Math.max(0,o-90)*.3*(.7+.6*vnoise(e/260,3)))},aareLand=(x,d,o)=>landE(-x,AL-d,o);
function aareBau(H){const {kick,rail,welle,jib,r}=H,V=VNOM,O=o=>H.O(Object.assign(o,{x:-o.x,d:AL-o.d},o.w?{w:-o.w}:{})),aareUfer=uferE;
 // ---- Pont Neuf: unten im Arm, dann weit offen bis zur Brücke, dahinter das Inseli ----
 kick('m',0,110,6.5,0,-1);rail(-12,150,44,{box:1,rh:.7,col:1});jib(12,180,34,{col:3});kick('xl',0,260,7.5,0,-1);rail(12,300,46,{col:2,rb:1.4,rh:.7});kick('m',-10,390,6,0,-1);
 for(let i=0;i<8;i++)welle(Math.sin(i*1.6)*7,500+i*36,2+.7*Math.sin(i*1.3+1),14,12);rail(-28,520,48,{col:0,rh:.8});rail(26,560,44,{box:1,rh:.8,col:2});kick('m',-24,640,6,0,-1);kick('xl',22,650,7,0,-1);
 kick('m',0,745,6.5,0,-1);rail(-36,730,40,{col:3,rh:.7});kick('m',-8,885,6.5,0,-1);rail(-30,890,44,{box:1,rh:.7,col:0});
 for(const x of [-51,-22,22,51])H.O({t:'pfeiler',x:x,d:AL-PONT,r:2.2});
 // ---- Homespot: ein Kilometer gerader Kanal ----
 {const s=72+V*4;for(let d=1385,i=0;d<2235;d+=s,i++){kick(['m','m','xl'][i%3],0,d,i%3===2?7:6,0,-1);if(d<2180){rail(i%2?12:-12,d+16,42,[{box:1,rh:.7,col:0},{col:3,rh:.8},{box:1,rh:.7,col:2},{col:1,pf:[[0,.8],[.2,.8],[.35,1.6],[.6,1.6],[.8,.8],[1,.8]]}][i%4])}}}
 tunnelBau(H);
 // ---- Ufer, flussabwärts gezählt ----
 const stadt=d=>d>1290&&d<1800;
 for(let d=-300;d<AL+40;d+=8)for(const sd of [-1,1]){const u=aareUfer(d),kan=d<1080,frei=Math.abs(d-PONT)<18||KANALBR.some(q=>Math.abs(d-q)<9)||(d>1050&&d<1130)||(sd>0&&stadt(d));if(frei)continue;if(r()<(kan?.75:.55))O({t:'baum',x:sd*(u+(kan?5:8)+r()*12),d:d+r()*7,s:.85+r()*.9,k:Math.floor(r()*3)});if(r()<.5&&!(sd>0&&d>1830))O({t:'baum',x:sd*(u+24+r()*60),d:d+r()*7,s:1+r()*1.1,k:Math.floor(r()*3)})}
 // Altstadt: drei Reihen Giebelhäuser, steigen den Felssporn hinauf
 for(const [x0,a,b] of [[21,1310,1780],[43,1320,1770],[66,1340,1750]]){let d=a;while(d<b){const w=8+r()*5;if(Math.abs(d+w/2-PONT)>16&&!(x0===43&&Math.abs(d+w/2-1400)<20))O({t:'haus',x:aareUfer(d)+x0,d:d+w/2,b:w,h:8+r()*5,k:Math.floor(r()*1e4),w:1,z:1});d+=w+.5}}
 for(let d=1320;d<1780;d+=26)O({t:'lampe',x:aareUfer(d)+5,d:d});
 // Scheibenschachen am linken Ufer: niedrige Häuser zwischen Bäumen
 for(let d=1200,i=0;d<1790;d+=24,i++)if(Math.abs(d-PONT)>30)O({t:'haus',x:-(aareUfer(d)+22+(i%3)*11),d:d,b:9+r()*4,h:6+r()*3,k:Math.floor(r()*1e4),w:-1,z:0});
 // Telli: lange, hohe Wohnzeilen flussabwärts der Verzweigung
 for(const [o,d,b,h] of [[26,1900,74,34],[54,2010,86,46],[28,2130,78,40],[56,2255,84,48]])for(let i=0;i<3;i++)O({t:'haus',x:aareUfer(d)+o,d:d-b/3+i*b/3,b:b/3,h:h-(i===1?0:6),k:40+i,w:1,z:4});
 for(let i=0;i<7;i++){const d=[150,560,900,1250,1640,1960,2240][i];O({t:'plakat',x:(i%2?-1:1)*(aareUfer(d)+5),d:d,w:i%2?-1:1,k:i})}}
const EV_AARE=[{id:'bsession',name:'Session',sub:'Ein Spot, eine Aufgabe. Danach geht es von selbst weiter.',session:true},
 {id:'frei',name:'Freeride',sub:'Fahren ohne Aufgabe. Pont Neuf oder Homespot wählen.',a:12,x:0},
 {id:'bhome',name:'Homespot',sub:'Vom Kraftwerk den Kanal hinauf bis zur Winde auf der mittleren Brücke.',a:1306,b:2292,x:0,med:[400,1000,2000]},
 {id:'bneuf',name:'Pont Neuf',sub:'Aus der Verzweigung, unter der Brücke durch, bis zur Winde auf dem Vogelinseli.',a:12,b:1006,x:0,med:[400,1000,2000]}];
const SP_AARE=[
 {id:'c1',name:'Homespot: Start',t:'Über die erste Rampe und stehen',a:1312,b:1500,x:0,ok:hat1(l=>l.T>.8)},
 {id:'c2',name:'Homespot: Slider',t:'Zwanzig Meter grinden',a:1325,b:1470,x:-12,ok:hat1(l=>l.m>=20)},
 {id:'c3',name:'Homespot: Winde',t:'Kurz vor der mittleren Brücke noch ein Grab',a:2080,b:2290,x:0,ok:hat1(l=>l.gr)},
 {id:'c4',name:'Verzweigung',t:'Zweimal von den Wellen abheben',a:455,b:770,x:0,ok:s=>s.log.filter(l=>l.from==='roll'||l.from==='jump').length>=2},
 {id:'c5',name:'Pont Neuf',t:'Unter der Brücke durch, dahinter ein Grab',a:790,b:1000,x:-6,ok:hat1(l=>l.gr)},
 {id:'c6',name:'Telli-Sprung',t:'Ein Flip über die grosse Rampe',a:185,b:385,x:0,ok:hat1(l=>l.fl>0&&l.from==='xl')}];
TUNNEL.aare=[{x:-19,d:450,rx:0,rd:700}];
const windeBei=d=>WINDEN.find(w=>w[1]>d+5)||null;

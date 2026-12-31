// Kantenfuchs 9.1: Karte (Wunsch Nero 25.12.2026). Kleine Karte beim Fahren mit Wegweiser zur nächsten Pipe, grosse Karte im Menü und in der Pause.
// Beide Karten sind aus der Sicht des Fahrers gebaut und nicht gespiegelt. Klein: oben ist vorn. Gross: der Berg liegt quer, links ist oben am Berg.
const pipeName=p=>{if(WE==='oshred'||WE==='laax')return p.R>9?'Superpipe':'Minipipe';if(SK)return 'Betonpipe';if(WE==='wild')return 'Nachtpipe';if(typeof PARKS!=='undefined'&&PARKS[WE])return 'Naturpipe';if(WE==='form')return p.R>10?'Superpipe':'Minipipe';return p.a<2000?'Firnpipe':'Halfpipe'};
// Kompass (Wunsch Nero): Ziel wählen, der Pfeil zeigt den Weg zum nächsten, das noch erreichbar ist
function pipeZiel(d){return PIPES.filter(p=>p.b>d+40).sort((a,b)=>a.a-b.a)[0]||null}
let kompZ=null,kompT=-9,kompS=null,kompArt=null;
// Kompass «alles» (Wunsch Nero 26.12.2026): zeigt immer aufs nächste Ding, egal ob Kicker, Rail oder Halfpipe
function kompassZiel(s){if(OFFEN.an)return null;const w=CFG.ziel==='pipe'&&WA()?'kick':CFG.ziel;if(!w)return null;const SET={alle:'krp',kr:'kr',kp:'kp',rp:'rp'}[w]||'',alle=SET.includes('p'),multi=SET.length>1,W2=multi?['kick','rail'].filter(q=>SET.includes(q[0])):[w]; // mehrere Ziele zugleich (Nero: «nicht entweder oder»)if(w==='pipe'){const p=pipeZiel(s.d);return p&&{n:pipeName(p),x:p.x,a:p.a,b:p.b,R:p.R}}
 // Ziel festhalten, bis es vorbei oder nicht mehr zu erreichen ist, sonst springt der Pfeil hin und her
 const geht=z=>z.a>s.d+3&&Math.abs(z.x-s.x)<(z.a-s.d)*.6+z.R;if(kompZ&&kompS===s.gen&&kompArt===w+SK&&(geht(kompZ)||alle&&kompZ.b-kompZ.a>60&&s.d<kompZ.b-20&&s.d>kompZ.a-4&&Math.abs(kompZ.x-s.x)<kompZ.R+6))return kompZ;if(kompS===s.gen&&kompArt===w+SK&&Math.abs(s.t-kompT)<.4)return null;kompS=s.gen;kompArt=w+SK;kompT=s.t;
 let b=null;for(const w of W2)for(const o of w==='kick'?KICKS:OBJ){if(w==='rail'&&o.t!=='rail'||o.nat||o.d<s.d+35)continue;const z={n:w==='kick'?(o.q?(o.q>0?'Hüfte rechts':'Hüfte links'):o.kind==='mega'?'Megakicker':o.kind==='xxl'?'Big Air':o.kind==='pro'?'Profi-Tisch':o.kind==='xl'?'Grosser Kicker':'Kicker'):'Rail',x:o.x,a:o.d,b:o.d+8,R:w==='kick'?o.hw*.7:1.2};if(geht(z)&&(!b||z.a+Math.abs(z.x-s.x)<b.a+Math.abs(b.x-s.x)))b=z}
 if(alle){const p=pipeZiel(s.d);if(p&&p.a>0&&(p.a<=s.d+3?Math.abs(p.x-s.x)<p.R+6:Math.abs(p.x-s.x)<(p.a-s.d)*.6+p.R)&&(!b||p.a+Math.abs(p.x-s.x)<b.a+Math.abs(b.x-s.x)))return kompZ={n:pipeName(p),x:p.x,a:p.a,b:p.b,R:p.R}}
 return kompZ=b}
function kompass(k){if(OFFEN.an)return;const s=S,w=CFG.ziel==='pipe'&&(WA()||WELTEN[WE].pipes.every(p=>p.a<0))?'kick':CFG.ziel;if(!w)return;const z=kompassZiel(s);if(!z){if(w==='pipe')schrift('Halfpipe liegt hinter dir',W/2,(CFG.kart?58:24)*k,15*k,'#cfe2f2','center',700);return}
 const q=z.x-s.x,n=z.a-s.d,da=Math.abs(q)<z.R,drin=da&&n<=0,m=Math.round(Math.abs(q)/5)*5,t=z.n+': '+(drin?'du bist drin':(da?'geradeaus':Math.max(5,m)+' m '+(q>0?'rechts':'links'))+(n>0?', noch '+Math.max(10,Math.round(n/10)*10)+' m':'')),c=da?'#8ff0b0':'#ffd24a';
 F(17*k,750);const br=g.measureText(t).width+50*k,x=W/2-br/2,y=(CFG.kart?60:26)*k;g.fillStyle='rgba(10,20,36,.62)';g.beginPath();if(g.roundRect)g.roundRect(x,y-17*k,br,34*k,17*k);else g.rect(x,y-17*k,br,34*k);g.fill();
 g.save();g.translate(x+20*k,y);g.rotate(da?0:Math.atan2(q,klem(n,12,70)));const r=9*k;g.beginPath();g.moveTo(0,-r*1.2);g.lineTo(r,r);g.lineTo(0,r*.45);g.lineTo(-r,r);g.closePath();g.fillStyle=c;g.fill();g.restore();
 schrift(t,x+36*k,y,17*k,c,'left',750)}
// Ganzer Berg als Band oben im Bild, gleich gelesen wie die grosse Karte: links oben am Berg, rechts das Tal
const LIFTE=[[-150,40,2920],[150,2990,7110],[128,2960,4090],[-185,160,1400]];
function bergBand(k){if(OFFEN.an)return;const s=S,x0=18*k,w=W-104*k,y=17*k,L=BERG.len,X=d=>x0+klem(d/L,0,1)*w,z=zoneAn(s.d);g.fillStyle='rgba(10,20,36,.55)';g.beginPath();if(g.roundRect)g.roundRect(x0-10*k,4*k,w+20*k,34*k,10*k);else g.rect(x0-10*k,4*k,w+20*k,34*k);g.fill();
 for(const q of BERG.zonen){g.fillStyle=q===z?'#fff':'rgba(255,255,255,.42)';g.fillRect(X(q.a)+1*k,y-2.5*k,X(q.b)-X(q.a)-2*k,5*k);F((q===z?12:10)*k,q===z?800:600);g.textAlign='center';g.fillStyle=q===z?'#ffd24a':'rgba(255,255,255,.75)';g.fillText(q.name,(X(q.a)+X(q.b))/2,y+13*k)}
 g.fillStyle='#ffd24a';g.fillRect(x0,y-2.5*k,X(s.d)-x0,5*k);for(const p of PIPES)if(p.a>0){g.fillStyle='#39bcff';g.fillRect(X(p.a),y-4.5*k,Math.max(4*k,X(p.b)-X(p.a)),9*k)}
 const cx=X(s.d);ell(cx,y,8*k,8*k,'#14202e');ell(cx,y,6*k,6*k,'#ffd24a')}
// Umgebung: Schnee und Schatten aus dem echten Gelände, zeilenweise berechnet, sobald sie gebraucht wird
const ZM=4;
function gelaendeZeilen(da,db){const nx=Math.ceil(2*BERG.rand/ZM),ny=Math.ceil(BERG.len/ZM);if(!KARTEN.tex){const t=KARTEN.tex=document.createElement('canvas');t.width=nx;t.height=ny;KARTEN.tx=t.getContext('2d');KARTEN.fertig=new Uint8Array(ny)}
 const T=KARTEN.tx,B=BERG.rand;for(let j=Math.max(0,Math.floor(da/ZM));j<=Math.min(ny-1,Math.ceil(db/ZM));j++)if(!KARTEN.fertig[j]){KARTEN.fertig[j]=1;const I=T.createImageData(nx,1),d=j*ZM;let a=bergY(-B,d);
  for(let i=0;i<nx;i++){const x=-B+i*ZM,b=bergY(x+ZM,d),v=bergY(x,d+ZM),li=klem(.84-(b-a)/ZM*.6+((v-a)/ZM+.2)*.7,.42,1),p=i*4,F=WA()?((WE==='aare'?aareNass(x,d):Math.abs(x)<uferX(d))?[70,150,178]:[128,158,104]):SK?[168,172,176]:[238,245,252];I.data[p]=F[0]*li;I.data[p+1]=F[1]*(li*.94+.06);I.data[p+2]=F[2]*(li*.8+.2);I.data[p+3]=255;a=b}T.putImageData(I,0,ny-1-j)}}
function miniKarte(k){if(OFFEN.an)return offenRadar(k);const s=S,B=BERG.rand,w=150*k,h=Math.min(190*k,H-(s.E.med?84:52)*k-70*k),x0=Math.max(18*k,window.RANDL||0),y0=(s.E.med?78:46)*k,VOR=SK?210:330,HINT=SK?45:70,m=(window.RADAR=[x0,y0,w,performance.now()],h/(VOR+HINT)),halb=w/2/m,mx=klem(s.x,-B+halb,B-halb)*(halb<B?1:0),X=x=>x0+w/2+(x-mx)*m,Y=d=>y0+h-(d-s.d+HINT)*m,da=s.d-HINT,db=s.d+VOR,ny=Math.ceil(BERG.len/ZM);
 gelaendeZeilen(da-ZM,db+ZM);g.save();g.globalAlpha=.93;g.beginPath();if(g.roundRect)g.roundRect(x0,y0,w,h,10*k);else g.rect(x0,y0,w,h);g.fillStyle='#8fa3b8';g.fill();g.clip();g.imageSmoothingEnabled=true;g.drawImage(KARTEN.tex,X(-B),Y(ny*ZM),2*B*m,ny*ZM*m);
 for(const o of KARTEN.baeume)if(o.d>da&&o.d<db)ell(X(o.x),Y(o.d),1.9*k,1.9*k,'#2c6b52');
 const wort=(t,x,d,f)=>{F(11*k,800);const b=g.measureText(t).width/2+3*k;g.textAlign='center';g.lineJoin='round';g.lineWidth=3*k;g.strokeStyle='#fff';const u=klem(x,x0+b,x0+w-b),v=klem(d,y0+8*k,y0+h-8*k);g.strokeText(t,u,v);g.fillStyle=f;g.fillText(t,u,v)};
 if(WE==='schnee')for(const l of LIFTE)if(l[1]<db&&l[2]>da){g.setLineDash([5*k,3*k]);g.strokeStyle='#4a5568';g.lineWidth=1.5*k;g.beginPath();g.moveTo(X(l[0]),Y(Math.max(da-20,l[1])));g.lineTo(X(l[0]),Y(Math.min(db+20,l[2])));g.stroke();g.setLineDash([])}
 for(const p of PIPES)if(p.b>da&&p.a<db){g.fillStyle='#1d9ae8';g.fillRect(X(p.x-p.R),Y(p.b),2*p.R*m,(p.b-p.a)*m)}
 for(const o of KARTEN.dinge)if(o.d>da-20&&o.d<db+20){if(o.t==='rail'){g.strokeStyle='#c22f6b';g.lineWidth=2.6*k;g.beginPath();g.moveTo(X(o.x),Y(o.d));g.lineTo(X(o.x),Y(o.d+(o.len||o.l||12)));g.stroke()}else if(o.t==='kick'){const b=Math.max(4*k,o.hw*m),y=Y(o.d);g.fillStyle='#e8642c';g.beginPath();g.moveTo(X(o.x),y-7*k);g.lineTo(X(o.x)+b,y);g.lineTo(X(o.x)-b,y);g.closePath();g.fill()}else{g.fillStyle='#7a3f1d';g.fillRect(X(o.x)-5*k,Y(o.d)-4*k,10*k,8*k)}}
 // Geheimgang: erst aus der Nähe ein Fragezeichen, gefundene bleiben auf der grossen Karte
 (TUNNEL[WE]||[]).forEach(o=>{if(o.d>s.d-20&&o.d<s.d+150&&Math.abs(o.x-s.x)<110)wort('?',X(o.x),Y(o.d),'#7a2fd0')});
 // gefahrene Spur
 g.strokeStyle='#14202e';g.lineWidth=2*k;g.lineJoin='round';g.beginPath();KARTEN.spur.forEach((q,i)=>q[1]>da-20&&g[i?'lineTo':'moveTo'](X(q[0]),Y(q[1])));g.lineTo(X(s.x),Y(s.d));g.stroke();
 for(const p of PIPES)if(p.b>da&&p.a<db)wort(pipeName(p),X(p.x),(Y(Math.min(p.b,db))+Y(Math.max(p.a,da)))/2,'#0b5fa0');
 for(const o of KARTEN.dinge)if(o.n&&o.d>da&&o.d<db)wort(o.n,X(o.x),Y(o.d)-11*k,'#5a2c10');
 const r=9*k,a=klem((s.vx||0)/Math.max(6,s.v2||6),-1,1);g.globalAlpha=1;g.translate(X(s.x),Y(s.d));g.rotate(a);g.beginPath();g.moveTo(0,-r*1.35);g.lineTo(r*.9,r*.9);g.lineTo(0,r*.4);g.lineTo(-r*.9,r*.9);g.closePath();g.fillStyle='#ffd24a';g.fill();g.lineWidth=2.2*k;g.strokeStyle='#14202e';g.stroke();g.restore();
 schrift(zoneAn(s.d).name+' · '+hoeheM(s.d)+' m',x0,y0+h+13*k,13*k,'#fff','left',750)}
const KARTEN={baeume:[],dinge:[],spur:[],gen:0,bau:null,von:'menu',w:0,h:0,tex:null};
function karteDaten(){const k=WE+OBJ.length+'/'+BERG.len;if(KARTEN.bau!==k){KARTEN.bau=k;KARTEN.tex=null;KARTEN.baeume=OBJ.filter(o=>o.t==='baum'&&o.x>-BERG.rand&&o.x<BERG.rand);
  const N={station:o=>['Bergstation','Mittelstation','Talstation'][o.k]||'Station',scheune:()=>'Scheune'};KARTEN.dinge=OBJ.filter(o=>o.t==='rail'||o.t==='kick'&&!o.nat||N[o.t]).map(o=>Object.assign({},o,{n:N[o.t]&&N[o.t](o)}))}
 if(S&&mode==='play'){if(KARTEN.gen!==S.gen){KARTEN.gen=S.gen;KARTEN.spur=[]}const l=KARTEN.spur[KARTEN.spur.length-1];if(!l||S.d-l[1]>6)KARTEN.spur.push([S.x,S.d])}}
function karteZeichnen(){if(!OFFEN.an||OFFEN.re)return karteZeichnen0();const s=typeof S!=='undefined'&&S&&S.offen?S:null,x=s&&s.x,d=s&&s.d;if(s){s.x=OFFEN.px;s.d=OFFEN.pd}try{OFFEN.real(karteZeichnen0);offenKarteZu()}finally{if(s){s.x=x;s.d=d}}}
function karteZeichnen0(){karteDaten();const c=$('kc');let br=Math.min(1100,W-40),ho=Math.max(130,Math.min(260,H-190));KARTEN.gr=1;if(OFFEN.an){const v=2*BERG.rand/BERG.len,z=KARTEN.z||1;br=Math.min(W-24,(H-128)/v);ho=br*v;br*=z;ho*=z;KARTEN.gr=z}const q=Math.min(window.KARTQ||2,window.KARTQ||window.devicePixelRatio||1,2600/Math.max(br,ho));KARTEN.w=br;KARTEN.h=ho;c.width=br*q;c.height=ho*q;c.style.width=br+'px';c.style.height=ho+'px';
 const G=c.getContext('2d'),B=BERG.rand,L=BERG.len,X=d=>d/L*br,Y=x=>(x+B)/(2*B)*ho;
 // Gelände mit Schatten
 const nx=Math.round(br/2/KARTEN.gr),ny=Math.round(ho/2/KARTEN.gr),t=document.createElement('canvas');t.width=nx;t.height=ny;const T=t.getContext('2d'),I=T.createImageData(nx,ny),dd=L/nx,dx=2*B/ny;
 let vor=null;for(let i=0;i<nx;i++){const sp=[];for(let j=0;j<=ny;j++)sp.push(bergY(-B+j*dx,i*dd));if(vor)for(let j=0;j<ny;j++){const quer=(sp[j+1]-sp[j])/dx,laengs=(sp[j]-vor[j])/dd,li=klem(.86-quer*.5+(laengs+.22)*.6,.5,1),p=(j*nx+i)*4;const F=WA()?((WE==='aare'?aareNass(-B+j*dx,i*dd):Math.abs(-B+j*dx)<uferX(i*dd))?[70,150,178]:[128,158,104]):SK?[150,156,160]:[240,246,252];I.data[p]=F[0]*li;I.data[p+1]=F[1]*(li*.96+.04);I.data[p+2]=F[2]*(li*.86+.14);I.data[p+3]=255}vor=sp}
 for(let j=0;j<ny;j++){const p=j*nx*4;for(let u=0;u<4;u++)I.data[p+u]=I.data[p+4+u]}
 T.putImageData(I,0,0);G.setTransform(q,0,0,q,0,0);G.imageSmoothingEnabled=true;G.drawImage(t,0,0,br,ho);
 G.fillStyle='rgba(22,66,54,.8)';for(const o of KARTEN.baeume)G.fillRect(X(o.d)-.8,Y(o.x)-.8,1.6,1.6);
 G.fillStyle='#d9641e';for(const o of KICKS)if(!o.nat)G.fillRect(X(o.d)-1.5,Y(o.x)-4,3,8);
 const txt=(s,x,y,p,f,al)=>{G.font='750 '+p+'px system-ui,sans-serif';G.textAlign=al||'center';G.textBaseline='middle';G.lineJoin='round';G.lineWidth=p*.28;G.strokeStyle='rgba(10,22,40,.85)';G.strokeText(s,x,y);G.fillStyle=f;G.fillText(s,x,y)};
 if(WE==='schnee')for(const l of LIFTE){G.strokeStyle='#3b4658';G.lineWidth=1.6;G.beginPath();G.moveTo(X(l[1]),Y(l[0]));G.lineTo(X(l[2]),Y(l[0]));G.stroke()}
 const da=S&&KARTEN.von==='pausem',zz=da&&zoneAn(S.d);if(zz){G.fillStyle='rgba(255,210,74,.28)';G.fillRect(X(zz.a),0,X(zz.b)-X(zz.a),ho)}
 for(const o of KARTEN.dinge)if(o.n){G.fillStyle='#7a3f1d';G.fillRect(X(o.d)-4,Y(o.x)-4,8,8)}
 (TUNNEL[WE]||[]).forEach((o,i)=>{if((SAVE.geheim||{})[geheimNr(WE,i)]){G.beginPath();G.arc(X(o.d),Y(o.x),7,0,6.3);G.fillStyle='#7a2fd0';G.fill();txt('?',X(o.d),Y(o.x),11,'#fff')}});
 BERG.zonen.forEach((z,i)=>{if(i){G.fillStyle='rgba(16,34,60,.35)';G.fillRect(X(z.a),0,1,ho)}txt(z.name,(X(z.a)+X(z.b))/2,12,Math.min(13,br/75),'#fff')});
 for(const p of PIPES)if(p.a>0){const a=X(p.a),b=X(p.b),y1=Y(p.x-p.R),y2=Y(p.x+p.R),h=Math.max(9,y2-y1),m=(y1+y2)/2;G.fillStyle='#0b2a48';G.fillRect(a-2,m-h/2-2,b-a+4,h+4);G.fillStyle='#39bcff';G.fillRect(a,m-h/2,b-a,h);txt(pipeName(p),(a+b)/2,m+(p.x>0||m-h/2<44?1:-1)*(h/2+11),14,'#8fe0ff')}
 if(da){G.strokeStyle='#14202e';G.lineWidth=2;G.beginPath();KARTEN.spur.forEach((v,i)=>G[i?'lineTo':'moveTo'](X(v[1]),Y(v[0])));G.stroke();
  const x=X(S.d),y=Y(S.x),u=y>ho/2?-1:1;G.lineWidth=2.5;G.strokeStyle='rgba(255,210,74,.95)';G.beginPath();G.arc(x,y,16,0,6.3);G.stroke();G.beginPath();G.arc(x,y,8,0,6.3);G.fillStyle='#ffd24a';G.fill();G.strokeStyle='#14202e';G.stroke();txt('Du bist hier',klem(x,48,br-48),y+u*28,16,'#ffd24a')}
 txt('links am Hang',br-8,28,11,'#dfeaf6','right');txt('rechts am Hang',br-8,ho-11,11,'#dfeaf6','right');txt('oben',8,ho/2,12,'#ffd24a','left');txt('Tal',br-8,ho/2,12,'#ffd24a','right')}
// Start an einem Punkt der Karte: Freeride, seitlich so verschoben, dass kein Hindernis im Weg steht
function startBei(d,x){d=klem(d,12,BERG.len-200);const B=BERG.rand-12,frei=u=>!OBJ.some(o=>(o.t!=='kick'&&o.t!=='rail'&&Math.abs(o.x-u)<(o.r||1)+4&&o.d>d-(o.r||1)-3&&o.d<d+45));let b=klem(x,-B,B);for(let i=0;i<40;i++){const u=klem(x+(i%2?1:-1)*Math.ceil(i/2)*3,-B,B);if(frei(u)){b=u;break}}start(1,d);S.x=b;S.y=surf(b,d)}
function karteAuf(von){KARTEN.von=von;const R=$('kpipes');R.innerHTML='';const kb=document.createElement('button');kb.className='sec';kb.textContent=$('opt_ziel').textContent;kb.onclick=()=>{$('opt_ziel').click();kb.textContent=$('opt_ziel').textContent};R.appendChild(kb);for(const p of PIPES)if(p.a>0){const b=document.createElement('button');b.textContent='Zur '+pipeName(p);b.onclick=()=>{const h=SK?25:WE==='wild'||WE==='form'?16:p.a>2000?17:130;startBei(p.a-h,p.x)};R.appendChild(b)}
 const z=document.createElement('button');z.className='sec';z.id='kback';z.textContent='Zurück';z.onclick=()=>show(KARTEN.von);R.appendChild(z);const T=$('kartem').querySelector('p');T.textContent=S&&von==='pausem'?'Du bist im Gebiet '+zoneAn(S.d).name+', auf '+hoeheM(S.d)+' Metern. Tippe auf eine Stelle, dann startest du dort.':'Tippe auf eine Stelle, dann startest du dort.';show('kartem');karteZeichnen()}

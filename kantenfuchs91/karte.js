// Kantenfuchs 9.1: Karte (Wunsch Nero 25.12.2026). Kleine Karte beim Fahren mit Wegweiser zur nächsten Pipe, grosse Karte im Menü und in der Pause.
// Beide Karten sind aus der Sicht des Fahrers gebaut und nicht gespiegelt. Klein: oben ist vorn. Gross: der Berg liegt quer, links ist oben am Berg.
const pipeName=p=>{if(SK)return 'Betonpipe';return p.a<2000?'Firnpipe':'Halfpipe'};
// Kompass (Wunsch Nero): Ziel wählen, der Pfeil zeigt den Weg zum nächsten, das noch erreichbar ist
function pipeZiel(d){return PIPES.filter(p=>p.b>d+40).sort((a,b)=>a.a-b.a)[0]||null}
let kompZ=null,kompT=-9,kompS=null,kompArt=null;
function kompassZiel(s){const w=CFG.ziel;if(!w)return null;if(w==='pipe'){const p=pipeZiel(s.d);return p&&{n:pipeName(p),x:p.x,a:p.a,b:p.b,R:p.R}}
 // Ziel festhalten, bis es vorbei oder nicht mehr zu erreichen ist, sonst springt der Pfeil hin und her
 const geht=z=>z.a>s.d+3&&Math.abs(z.x-s.x)<(z.a-s.d)*.6+z.R;if(kompZ&&kompS===s.gen&&kompArt===w+SK&&geht(kompZ))return kompZ;if(kompS===s.gen&&kompArt===w+SK&&Math.abs(s.t-kompT)<.4)return null;kompS=s.gen;kompArt=w+SK;kompT=s.t;
 let b=null;for(const o of w==='kick'?KICKS:OBJ){if(w==='rail'&&o.t!=='rail'||o.nat||o.d<s.d+35)continue;const z={n:w==='kick'?(o.kind==='xl'?'Grosser Kicker':'Kicker'):'Rail',x:o.x,a:o.d,b:o.d+8,R:w==='kick'?o.hw*.7:1.2};if(geht(z)&&(!b||z.a+Math.abs(z.x-s.x)<b.a+Math.abs(b.x-s.x)))b=z}
 return kompZ=b}
function kompass(k){const s=S,w=CFG.ziel;if(!w)return;const z=kompassZiel(s);if(!z){if(w==='pipe')schrift(SK?'Betonpipe liegt hinter dir':'Halfpipe liegt hinter dir',W/2,24*k,15*k,'#cfe2f2','center',700);return}
 const q=z.x-s.x,n=z.a-s.d,da=Math.abs(q)<z.R,drin=da&&n<=0,m=Math.round(Math.abs(q)/5)*5,t=z.n+': '+(drin?'du bist drin':(da?'geradeaus':Math.max(5,m)+' m '+(q>0?'rechts':'links'))+(n>0?', noch '+Math.max(10,Math.round(n/10)*10)+' m':'')),c=da?'#8ff0b0':'#ffd24a';
 F(17*k,750);const br=g.measureText(t).width+50*k,x=W/2-br/2,y=26*k;g.fillStyle='rgba(10,20,36,.62)';g.beginPath();if(g.roundRect)g.roundRect(x,y-17*k,br,34*k,17*k);else g.rect(x,y-17*k,br,34*k);g.fill();
 g.save();g.translate(x+20*k,y);g.rotate(da?0:Math.atan2(q,klem(n,12,70)));const r=9*k;g.beginPath();g.moveTo(0,-r*1.2);g.lineTo(r,r);g.lineTo(0,r*.45);g.lineTo(-r,r);g.closePath();g.fillStyle=c;g.fill();g.restore();
 schrift(t,x+36*k,y,17*k,c,'left',750)}
function miniKarte(k){const s=S,B=BERG.rand,w=112*k,h=150*k,x0=18*k,y0=46*k,VOR=SK?420:860,HINT=SK?50:90,X=x=>x0+w/2+x/B*(w/2-3*k),Y=d=>y0+h-(d-s.d+HINT)/(VOR+HINT)*h,da=s.d-HINT,db=s.d+VOR;
 g.save();g.beginPath();if(g.roundRect)g.roundRect(x0,y0,w,h,9*k);else g.rect(x0,y0,w,h);g.fillStyle=SK?'rgba(24,34,48,.62)':'rgba(24,52,84,.62)';g.fill();g.clip();
 g.fillStyle='rgba(8,30,26,.75)';for(const o of KARTEN.baeume)if(o.d>da&&o.d<db)g.fillRect(X(o.x)-1*k,Y(o.d)-1*k,2*k,2*k);
 for(const p of PIPES)if(p.b>da&&p.a<db){const a=X(p.x-p.R),b=X(p.x+p.R);g.fillStyle='#55c8ff';g.fillRect(a-1.5*k,Y(p.b),b-a+3*k,Y(p.a)-Y(p.b))}
 g.fillStyle='#ff9d4d';for(const o of KICKS)if(!o.nat&&o.d>da&&o.d<db)g.fillRect(X(o.x)-3*k,Y(o.d)-1.2*k,6*k,2.4*k);
 // Fahrer: Pfeil zeigt die Fahrtrichtung
 const cx=X(s.x),cy=Y(s.d),r=6*k,a=klem((s.vx||0)/Math.max(6,s.v2||6),-1,1);g.translate(cx,cy);g.rotate(a);g.beginPath();g.moveTo(0,-r*1.3);g.lineTo(r*.85,r*.8);g.lineTo(-r*.85,r*.8);g.closePath();g.fillStyle='#ffd24a';g.fill();g.lineWidth=1.5*k;g.strokeStyle='#14202e';g.stroke();g.restore()}
const KARTEN={baeume:[],bau:null,von:'menu',w:0,h:0};
function karteDaten(){const k=(SK?'k':'s')+OBJ.length+'/'+BERG.len;if(KARTEN.bau===k)return;KARTEN.bau=k;KARTEN.baeume=OBJ.filter(o=>o.t==='baum'&&o.x>-BERG.rand&&o.x<BERG.rand)}
function karteZeichnen(){karteDaten();const c=$('kc'),br=Math.min(1100,W-40),ho=Math.max(130,Math.min(260,H-190)),q=Math.min(2,window.devicePixelRatio||1);KARTEN.w=br;KARTEN.h=ho;c.width=br*q;c.height=ho*q;c.style.width=br+'px';c.style.height=ho+'px';
 const G=c.getContext('2d'),B=BERG.rand,L=BERG.len,X=d=>d/L*br,Y=x=>(x+B)/(2*B)*ho;
 // Gelände mit Schatten
 const nx=Math.round(br/2),ny=Math.round(ho/2),t=document.createElement('canvas');t.width=nx;t.height=ny;const T=t.getContext('2d'),I=T.createImageData(nx,ny),dd=L/nx,dx=2*B/ny;
 let vor=null;for(let i=0;i<nx;i++){const sp=[];for(let j=0;j<=ny;j++)sp.push(bergY(-B+j*dx,i*dd));if(vor)for(let j=0;j<ny;j++){const quer=(sp[j+1]-sp[j])/dx,laengs=(sp[j]-vor[j])/dd,li=klem(.78-quer*.7+(laengs+.22)*.9,.35,1),p=(j*nx+i)*4;const F=SK?[150,156,160]:[226,238,250];I.data[p]=F[0]*li;I.data[p+1]=F[1]*(li*.96+.04);I.data[p+2]=F[2]*(li*.86+.14);I.data[p+3]=255}vor=sp}
 for(let j=0;j<ny;j++){const p=j*nx*4;for(let u=0;u<4;u++)I.data[p+u]=I.data[p+4+u]}
 T.putImageData(I,0,0);G.setTransform(q,0,0,q,0,0);G.imageSmoothingEnabled=true;G.drawImage(t,0,0,br,ho);
 G.fillStyle='rgba(22,66,54,.8)';for(const o of KARTEN.baeume)G.fillRect(X(o.d)-.8,Y(o.x)-.8,1.6,1.6);
 G.fillStyle='#d9641e';for(const o of KICKS)if(!o.nat)G.fillRect(X(o.d)-1.5,Y(o.x)-4,3,8);
 const txt=(s,x,y,p,f,al)=>{G.font='750 '+p+'px system-ui,sans-serif';G.textAlign=al||'center';G.textBaseline='middle';G.lineJoin='round';G.lineWidth=p*.28;G.strokeStyle='rgba(10,22,40,.85)';G.strokeText(s,x,y);G.fillStyle=f;G.fillText(s,x,y)};
 BERG.zonen.forEach((z,i)=>{if(i){G.fillStyle='rgba(16,34,60,.35)';G.fillRect(X(z.a),0,1,ho)}txt(z.name,(X(z.a)+X(z.b))/2,12,Math.min(13,br/75),'#fff')});
 for(const p of PIPES){const a=X(p.a),b=X(p.b),y1=Y(p.x-p.R),y2=Y(p.x+p.R),h=Math.max(9,y2-y1),m=(y1+y2)/2;G.fillStyle='#0b2a48';G.fillRect(a-2,m-h/2-2,b-a+4,h+4);G.fillStyle='#39bcff';G.fillRect(a,m-h/2,b-a,h);txt(pipeName(p),(a+b)/2,m+(p.x>0||m-h/2<44?1:-1)*(h/2+11),14,'#8fe0ff')}
 if(S&&KARTEN.von==='pausem'){const x=X(S.d),y=Y(S.x);G.beginPath();G.arc(x,y,7,0,6.3);G.fillStyle='#ffd24a';G.fill();G.lineWidth=2.5;G.strokeStyle='#14202e';G.stroke();txt('du',x,y+17,13,'#ffd24a')}
 txt('links am Hang',br-8,28,11,'#dfeaf6','right');txt('rechts am Hang',br-8,ho-11,11,'#dfeaf6','right');txt('oben',8,ho/2,12,'#ffd24a','left');txt('Tal',br-8,ho/2,12,'#ffd24a','right')}
// Start an einem Punkt der Karte: Freeride, seitlich so verschoben, dass kein Hindernis im Weg steht
function startBei(d,x){d=klem(d,12,BERG.len-200);const B=BERG.rand-12,frei=u=>!OBJ.some(o=>(o.t!=='kick'&&o.t!=='rail'&&Math.abs(o.x-u)<(o.r||1)+4&&o.d>d-(o.r||1)-3&&o.d<d+45));let b=klem(x,-B,B);for(let i=0;i<40;i++){const u=klem(x+(i%2?1:-1)*Math.ceil(i/2)*3,-B,B);if(frei(u)){b=u;break}}start(1,d);S.x=b;S.y=surf(b,d)}
function karteAuf(von){KARTEN.von=von;const R=$('kpipes');R.innerHTML='';const kb=document.createElement('button');kb.className='sec';kb.textContent=$('opt_ziel').textContent;kb.onclick=()=>{$('opt_ziel').click();kb.textContent=$('opt_ziel').textContent};R.appendChild(kb);for(const p of PIPES){const b=document.createElement('button');b.textContent='Zur '+pipeName(p);b.onclick=()=>{const h=SK?25:p.a>2000?17:130;startBei(p.a-h,p.x)};R.appendChild(b)}
 const z=document.createElement('button');z.className='sec';z.id='kback';z.textContent='Zurück';z.onclick=()=>show(KARTEN.von);R.appendChild(z);show('kartem');karteZeichnen()}


// ===== Variante 11, Runde 11 (Nero 30.12.: reale Spots): Eisbachwelle München am echten Ort =====
// Aus der Karte (© OpenStreetMap-Mitwirkende): Ufer, Breite 11,5 m an der Welle, Brücke mit Lage und Tiefe, Prinzregentenstrasse, Wege, Häuser, Haus der Kunst. Nach Luftbild (Bayerische Vermessungsverwaltung) und Fotos: Baumbestand, Kiesplatz am Westufer, Steinbrücke mit Bögen, Holzpodest, Laubhang
// Geschätzt: alle Höhen (Strasse 3,2 m über dem Unterwasser), Bogenform, Form der Welle, Möbel
{const DU=0,DC=38,WAS=EISOSM.W,X0=-90,D0=-120,NX=181,ND=241,STR=3.2;
 // Unter der Brücke läuft das Wasser 37 m weiter
 const i0=WAS.findIndex(p=>p[0]===-4.8&&p[1]===50.5),fl=WAS.slice(0,i0+1).concat([[4.2,87],[14,84]],WAS.slice(i0+2,-1));
 const innen=(P,x,d)=>{let r=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],b=P[j];if((a[1]>d)!==(b[1]>d)&&x<(b[0]-a[0])*(d-a[1])/(b[1]-a[1])+a[0])r=!r}return r},seg=(P,x,d,zu)=>{let m=1e18;for(let i=zu?0:1;i<P.length;i++){const a=P[i?i-1:P.length-1],b=P[i],ex=b[0]-a[0],ed=b[1]-a[1],t=klem(((x-a[0])*ex+(d-a[1])*ed)/(ex*ex+ed*ed||1),0,1),q=(x-a[0]-t*ex)**2+(d-a[1]-t*ed)**2;if(q<m)m=q}return Math.sqrt(m)};
 let G=null,GW=null,GS=null;const raster=()=>{G=new Float32Array(NX*ND);GW=new Float32Array(NX*ND);GS=new Float32Array(NX*ND);for(let j=0;j<ND;j++)for(let i=0;i<NX;i++){const x=X0+i,d=D0+j,o=j*NX+i;G[o]=seg(fl,x,d,1)*(innen(fl,x,d)?1:-1);let w=99,s=99;for(const P of EISOSM.WG)w=Math.min(w,seg(P,x,d));for(const [P,b] of EISOSM.ST)s=Math.min(s,seg(P,x,d)-b/2);GW[o]=w;GS[o]=s}};
 const lies=(n,x,d)=>{if(!G)raster();const F=n?n===1?GW:GS:G,u=klem(x-X0,0,NX-1.001),v=klem(d-D0,0,ND-1.001),i=Math.floor(u),j=Math.floor(v),a=u-i,b=v-j,o=j*NX+i;return(F[o]*(1-a)+F[o+1]*a)*(1-b)+(F[o+NX]*(1-a)+F[o+NX+1]*a)*b},ab=(x,d)=>lies(0,x,d);
 // Kante der Brücke zum Bach: 0 an der Brüstung, plus = Strassenseite
 const ST=(x,d)=>((x+8.8)*8.1+(d-51.8)*25.5)/26.76;
 surfWelt('osurf2',{B:11.5,H:1.1,L:4.4,mauer:.6,hang:.0001,sicht:380,saum:200,deko(H,B){const {O,r}=H,W=OW.osurf2;for(const [i,h] of EISOSM.H.entries()){const [x,d,b,tf,hh,ro,g]=h;if(d<49&&Math.hypot(x,d-40)<70)continue;O({t:'bau',x,d,b,tf,h:hh+STR,ro,k:i*3+1,giebel:hh<8&&b<26?1:0,f:['#d9cdb4','#cfc6b6','#d8c1a2','#c9c5bd','#e0d3bd'][i%5]})}
  O({t:'eis11',x:0,d:38,w:1});
  // Wartende Surfer am Podest und gegenüber, Zuschauer auf Brücke und Hang
  O({t:'leute',x:7,d:41.2,n:5,k:33,ab:.85,hy:.12,ro:.15});O({t:'leute',x:-7,d:42.8,n:3,k:5,ab:1.1,ro:-.1});
  for(const [x,d,n,k] of [[1.2,49.9,13,5],[-7.4,52.8,3,20],[11.2,46.7,6,28]])O({t:'leute',x,d,n,k,ab:.7,hy:STR+.05-W.Y(x,d),ro:Math.PI/2+.308});
  for(const [x,d,n,k,ro] of [[13.4,36,5,41,.1],[16.5,31,3,12,.3],[12.6,25,4,50,-.1],[10,14,3,8,.1],[-10.2,34,3,17,0],[-12,29,2,31,.2],[10.4,-8,4,61,0]])O({t:'leute',x,d,n,k,ab:1,ro});
  const nah=(x,d)=>EISOSM.H.some(p=>Math.hypot(p[0]-x,p[1]-d)<Math.max(p[2],p[3])*.6+3)||innen(EISOSM.HK,x,d)||seg(EISOSM.HK,x,d,1)<5;
  for(const [x,d,s] of [[-6.9,30.5,1.5],[9.8,33.4,1.7],[13.8,28.4,1.5],[-8.6,43.6,1.25],[-10.4,38,1.5],[17.5,37,1.4],[13.2,42.4,1.2]])O({t:'baum',x,d,s,k:Math.floor(r()*3)});
  let n=0;for(let i=0;i<2600&&n<330;i++){const x=-86+r()*172,d=-116+r()*166,a=ab(x,d);if(a>-1.9||ST(x,d)>-3||nah(x,d)||lies(1,x,d)<2||lies(2,x,d)<2.5)continue;if(x>7&&x<16.5&&d>-30&&d<19)continue;if(x>-13&&x<13&&d>23&&d<48)continue;if(x<-14&&d<-22&&d>-52&&x>-34)continue;n++;O({t:'baum',x,d,s:1.05+r()*.95,k:Math.floor(r()*3)})}
  for(const p of EISOSM.B)if(ab(p[0],p[1])<-1.5)O({t:'baum',x:p[0],d:p[1],s:.8+r()*.5,k:Math.floor(r()*3)})}});
 const W=OW.osurf2,H=W.surf.H,Bh=W.surf.B,m0=W.wasserM;W.ab=ab;W.ST=ST;W.STR=STR;
 const wx=(x,d)=>{const a=Math.abs(x),l=m0(0,d),g=glatt((a-Bh+.9)/1.3);let y=l>-.2?l*(1-g*.62):l;if(d<DC-2)y+=.2*glatt((DC-2-d)/3)*glatt((d-DC+48)/40)*(vnoise(x/2.1,d/2.6)-.5)*1.7;return y};
 W.grenze=[-70,70,-100,90];W.wd0=-130;W.wx=t=>t*.62;W.ufer=()=>40;W.wasserM=wx;W.wasser=(x,d)=>ab(x,d)>.1?wx(x,d):-1e9;W.flug=t=>[4*Math.sin(t*.2),27+10*Math.sin(t*.13)];
 W.land=(x,d)=>{const a=-ab(x,d),s=ST(x,d);if(s>-.6&&s<36&&a<2.6)return -1.1;if(s>.2)return STR;const w=x>0,kies=w?glatt((21-d)/4)*glatt((d+34)/6):0,p=w?(d>30.5?3.4:.9):1.3,ho=(w?.5+2.5*glatt((a-p)/(d>30?9:11)):.42+2.4*glatt((a-p)/9))*(1-kies)+(.85+2*glatt((a-11)/7))*kies,q=ho+.35*(vnoise(x/6,d/6)-.5)*glatt((a-p-1)/5)*(1-kies);
  // Damm der Strasse: zur Brücke hin steigt das Land an
  return q+(STR-q)*glatt((s+7)/6.5)*glatt((a-4.4)/3.4)};
 W.Y=(x,d)=>{const a=ab(x,d),b=Math.min(wx(x,d),.4)-.9-.5*glatt((a-1)/3);if(a>.7)return b;const t=glatt((.7-a)/.9);return b*(1-t)+W.land(x,d)*t+formY(x,d)};
 W.boden=(x,d)=>{const a=ab(x,d);if(a>.4)return[0,0,0,1];const s=ST(x,d);if(s>-.5||lies(2,x,d)<4)return[0,1,0,0];const w=glatt((2.6-lies(1,x,d))/.8),kies=x>0?glatt((17.5-x)/2)*glatt((21-d)/3)*glatt((d+34)/5):0,laub=glatt((d-8)/14)*.62*(.6+.8*vnoise(x/4,d/4)),k=klem(Math.max(w,kies,laub,glatt((a+1.6)/1)),0,1);return[1-k,0,0,k]};
 W.erde=1;W.moebel=[];{const F=['#c9ccd0','#2a2f36','#7f1d1d','#e9e9e6','#1f3a5f','#5b6168'];let i=0;for(const [x,s] of [[-46,14],[-31,22],[-13,15.5],[17,21],[33,13],[46,19.5],[62,14.5]]){W.moebel.push({m:'auto',x,d:51.8+(s*26.76/25.5)-(x+8.8)*8.1/25.5,ro:.308+(s>17?0:Math.PI),f:F[i++%6]})}}
 WELTEN.osurf2.len=100;PARKS.osurf2.unter='Eisbach in München, hinter der Brücke an der Prinzregentenstrasse. Ufer, Brücke und Häuser nach Karte und Fotos, Höhen und Wellenform geschätzt. Mauern links und rechts: früh umdrehen. Du bleibst auf der Welle stehen: links und rechts lehnen fährt Bögen, nach vorn rutschst du ins Tal, nach hinten hoch zur Lippe.'}

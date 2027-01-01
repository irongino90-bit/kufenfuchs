// ===== Variante 11, Runde 97 (Nachtliste «Unterführungen an der Aare»): Aareufer in Aarau. Schachen, Kraftwerk, Nordufer und Aareschulhaus, 1:1. Die Welt entsteht aus demselben Bauplan wie Aarau (aarau11.js, in patch11.py umbenannt auf UFR und oufer); Aarau selbst bleibt unverändert =====
// Nach Karte und Höhen (© OpenStreetMap-Mitwirkende, © swisstopo): Häuser, Wege, Insel, Kraftwerk, Lage und Länge der vier Übergänge, die Durchgänge unter dem Aareschulhaus (128 m) und in der Badi Schachen
// Geschätzt: Höhe und Bau der Stege, Breite und Höhe der Durchgänge, Haushöhen ohne Angabe. Ob man das Schulareal, die Badi und die Kraftwerksstege wirklich befahren darf, ist nicht geprüft
const UFS=(()=>{const A0=(x,d)=>UFR.y(x,d),br=(n,t,A,B,w,wo,art)=>{const l=Math.hypot(B[0]-A[0],B[1]-A[1]),ux=(B[0]-A[0])/l,ud=(B[1]-A[1])/l;return{n,t,x:A[0],d:A[1],ux,ud,l,w,wo,art,a:-7,b:l+7,h0:A0(A[0]-ux*7,A[1]-ud*7),h1:A0(B[0]+ux*7,B[1]+ud*7)}};let L=null;
 const B=()=>L||(L=[br('pont','Pont Neuf',[-469,519.4],[-520.7,620.7],8.2,1.05),br('wehr','Kraftwerksteg',[-940.9,441.3],[-960.4,569.3],1.5,.5,1),br('insel','Brücke zur Insel',[-1021.8,442],[-1030.3,541],2.1,.5,1),br('sueffel','Süffelsteg',[-976.2,387.5],[-958.6,335.5],1.3,.6,1)].map(q=>{if(q.art){// Stege liegen mindestens so hoch wie beide Ufer, und immer über dem Wasser
   const m=Math.max(UFR.wl(q.x+q.ux*q.l*.3,q.d+q.ud*q.l*.3),UFR.wl(q.x+q.ux*q.l*.7,q.d+q.ud*q.l*.7))+2.1;q.h0=Math.max(q.h0,Math.min(m,q.h0+1.5));q.h1=Math.max(q.h1,Math.min(m,q.h1+1.5))}return q}));
 const lok=(q,x,d)=>{const X=x-q.x,D=d-q.d;return[X*q.ux+D*q.ud,-X*q.ud+D*q.ux]},deck=(x,d,rand=0)=>{for(const q of B()){const [u,v]=lok(q,x,d);if(u<q.a||u>q.b||Math.abs(v)>q.w+rand)continue;const t=klem((u-q.a)/(q.b-q.a),0,1),k=klem(u/q.l,0,1),y=q.h0+(q.h1-q.h0)*t+q.wo*(1-(2*k-1)**2),e=Math.min(glatt((u-q.a)/7),glatt((q.b-u)/7));return{q,u,v,y:y*e+A0(x,d)*(1-e)}}return null};
 return{get B(){return B()},deck,lok,
  hoehe(x,d,y,Y0){const b=deck(x,d);return b&&(y===undefined||y>b.y-1.3)?b.y+(Y0-A0(x,d)):Y0},
  // Geländer: am Rand der Brücken und Stege hält es, wo der Boden darunter mehr als einen halben Meter tiefer liegt
  wand(s){if(WE!=='oufer'||mode!=='play'||s.grind||s.air)return;const O=OFFEN,[x,d]=O.v2r(s.x,s.d),b=deck(x,d,1);if(!b||s.y<b.y-1.3)return;const r=b.q.art?.35:.7;if(Math.abs(b.v)<b.q.w-r)return;const z=Math.sign(b.v),y=A0(x-b.q.ud*z*1.2,d+b.q.ux*z*1.2);if(b.y-y<.5&&UFR.kl(x-b.q.ud*z*1.2,d+b.q.ux*z*1.2)!==4)return;const k=Math.abs(b.v)-b.q.w+r,nx=-b.q.ud*z,nd=b.q.ux*z;UNT.schieb(s,x-nx*k,d-nd*k,nx,nd);s.y=surf(s.x,s.d)}}})();
window.UFS=UFS;
// Kraftwerk mit Wehr: eigenes Bild in r3ufer11.js, Höhe geschätzt
{const q=UFR.haus(-955,540,.5)||UFR.haus(-958,500,.5);if(q){q.kw=1;q.h=5;UFR.kw=q}
 // Badi Schachen: niedrige Garderobenbauten (Höhe geschätzt)
 for(const q of UFR.P)if(q.b[1]<-975&&q.b[3]<262)q.h=Math.min(q.h,4.7)}
{const W=OW.oufer,G=UFRI.G,Y0=W.Y,m0=W.mauer,b0=W.boden,P=PARKS.oufer,
  // Die Altstadt am Südufer gehört zu Aarau: hier nur zu sehen
  alt=(x,d)=>x>-562&&d<572&&x>-562-(480-d)*.05;
 W.stege11=1;W.Y=(x,d,o)=>{if(o===4)return Y0(x,d,4);if(OFFEN.grob)return Y0(x,d,1);return UFS.hoehe(x,d,S?S.y:undefined,Y0(x,d,o))};
 const auf=(x,d,r=0)=>{const b=UFS.deck(x,d,r);return b&&(!S||S.y>b.y-1.6)?b:null};
 W.mauer=(x,d)=>auf(x,d,.3)?0:m0(x,d);W.boden=(x,d)=>auf(x,d)?[0,1,0,0]:b0(x,d);
 W.innen=(x,d)=>{if(auf(x,d,.4))return true;return x>G[0]+6&&x<G[1]-6&&d>G[2]+6&&d<G[3]-6&&UFR.kl(x,d)!==4&&!alt(x,d)};
 W.mitte=[-600,600];W.flug=t=>[-620+300*Math.sin(t*.05),560+90*Math.sin(t*.08)];W.radar=90;W.muem=()=>Math.round(380+(S?S.y:0));
 W.tueren=[{x:-472,d:525.3,r:8,w:'oaarau',ev:'oaap',t:'In die Altstadt'},{x:-570,d:482,r:9,w:'oaarau',ev:'oaaf',t:'Weiter am Ufer in die Stadt'}];W.tuerBlick=[-700,500];
 {const bau0=W.bau;W.bau=function(H){const n=OBJ.length;bau0.call(this,H);const weg=o=>{const b=UFS.deck(o.x,o.d,.8);return b&&b.u>-8&&b.u<b.q.l+8||UFR.gang(o.x,o.d,2.4)};for(let i=OBJ.length-1;i>=n;i--)if(OBJ[i].t!=='ufer11'&&weg(OBJ[i]))OBJ.splice(i,1);this.moebel=this.moebel.filter(o=>!weg(o));this.immer=[OBJ.find(o=>o.t==='ufer11')]}}
 Object.assign(P,{name:'Aarau, Ufer der Aare',unter:'Beide Ufer der Aare in Aarau, 1 km im Massstab 1:1: Schachen mit der Badi, Insel und Kraftwerk mit seinen Stegen, das Nordufer und der lange Durchgang unter dem Aareschulhaus. Häuser, Wege und Gelände nach Karte und Höhenmodell. Bau der Stege, Masse der Durchgänge, Fassaden und viele Haushöhen geschätzt. Über den Pont Neuf geht es in die Altstadt.'});
 WELTEN.oufer.len=G[3];WELTEN.oufer.rand=1110;WELTEN.oufer.oben=470;WELTEN.oufer.zonen=[{id:'ouf',name:'Aareufer',a:0,b:1e9,sub:'Schachen, Kraftwerk, Nordufer'}];
 const w=(a,b)=>Math.atan2(b[0]-a[0],b[1]-a[1])*180/Math.PI;
 P.ev=[{id:'oufs',name:'Unter dem Aareschulhaus',sub:'Der lange Durchgang auf der Nordseite der Aare, 128 Meter.',x:-156.9,a:883.1,th:w([-155.2,885],[-240.7,789.2])},{id:'oufk',name:'Über das Kraftwerk',sub:'Von der Insel über den Steg am Wehr ans Nordufer.',x:-940.4,a:437,th:w([-943,441],[-962.5,569])},{id:'oufb',name:'Badi Schachen',sub:'Durch die kurzen Durchgänge zwischen den Gebäuden, dann über den Süffelsteg auf die Insel.',x:-1001,a:207.2,th:270},{id:'oufp',name:'Pont Neuf, Nordseite',sub:'Ans Ufer und zum Kraftwerk, oder über die Brücke in die Altstadt.',x:-533,a:645,th:210},{id:'oufj',name:'Session: 3 Minuten',sub:'Drei Minuten an beiden Ufern, alles zählt.',x:-533,a:645,th:210,zeitO:180,med:[800,2000,4000]}];P.sp=[];
 {const o0=offenNach;offenNach=function(s,dt){if(WE==='oufer')UFS.wand(s);return o0(s,dt)}}
 OW.oaarau.tueren.push({x:-525,d:630,r:8,w:'oufer',ev:'oufp',t:'Weiter ans Nordufer'},{x:-548,d:489,r:7,w:'oufer',ev:'oufk',t:'Zum Kraftwerk und in den Schachen'})}

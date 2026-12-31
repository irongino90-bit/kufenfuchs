// Variante 11, Runde 67: wie tv10.js, dazu Füsse mit Ferse und Spitze, vier Bretter, Marschieren. Vorher Runde 79: Kamera vor dem Fernseher. Ein gerechneter Körper bewegt sich vor einer gerechneten Kamera, mit Rauschen. node tv10.js
const G=require('./sim10.js'),T=G.TVK;const rad=g=>g*Math.PI/180;let r0=7;const zu=()=>(r0=(r0*16807)%2147483647)/2147483647-.5;
// Körper auf dem Brett: th = Drehung des Bretts (0 = Nose zum Fernseher, + gegen den Uhrzeiger), k = Neigung nach rechts, n = Nose hoch (m), h = Höhe über Boden, c = Hocke, g = Hand am Brett
function koerper(o,rausch){const vl=1,P={},c=Math.cos(rad(o.th||0)),s=-Math.sin(rad(o.th||0)),w=(a,q,y)=>{// a längs (vorn +), q quer (Zehenseite +), y hoch; vorn = zur Kamera (−z), Zehen bei regular = Bild links (−x)
  const x=-q,z=-a;return{x:x*c+z*s,y:-y,z:-x*s+z*c}};
 const le=1-(o.c||0),h=o.h||0,k=rad(o.k||0),nv=(o.n||0),nei=(p,y)=>{const X=p.x-Math.sin(k)*(y-h);return{x:X,y:p.y,z:p.z}};const pt=(a,q,y)=>nei(w(a,q,y+h),y+h);
 P[27]=pt(.27,0,.1+nv);P[28]=pt(-.27,0,.1);P[25]=pt(.2,.1,.5*le+nv*.6);P[26]=pt(-.2,.1,.5*le);P[23]=pt(.13,-.03,.95*le);P[24]=pt(-.13,-.03,.95*le);P[11]=pt(.18,0,1.42*le);P[12]=pt(-.18,0,1.42*le);P[13]=pt(.42,.02,1.25*le);P[14]=pt(-.42,.02,1.25*le);P[15]=pt(.62,.05,1.1*le);P[16]=pt(-.62,.05,1.1*le);P[0]=pt(.1,.08,1.6*le);
 {const bt=Math.tan(rad(o.bt||0)),L1=.13;for(const [k,z,a] of [[29,31,.27],[30,32,-.27]]){const y=(k===29?.1+nv:.1)-.05;P[k]=pt(a,-L1,y);P[z]=pt(a,L1,y);const r=q=>{const f=q.x-(P[k===29?27:28].x);q.y+=f*-bt*-1*-1};r(P[k]);r(P[z])}}
 if(o.sch!==undefined){const s1=Math.max(0,Math.sin(o.sch))*.14,s2=Math.max(0,-Math.sin(o.sch))*.14;for(const i of [27,29,31])P[i].y-=s1;for(const i of [28,30,32])P[i].y-=s2;P[25].y-=s1;P[26].y-=s2}
 if(o.kv){P[23].y+=o.kv*.35;P[24].y+=o.kv*.35;P[25]=pt(.2,.1+o.kv*1.1,.5);}
 if(o.g)P[16]=pt(-.1,.12,.16);
 const L=[],W=[],hm={x:(P[23].x+P[24].x)/2,y:(P[23].y+P[24].y)/2,z:(P[23].z+P[24].z)/2},f=1.25,cy=-.75,D=2.7;
 for(let i=0;i<33;i++){const p=P[i]||P[0],R=rausch||0;W[i]={x:p.x-hm.x+zu()*.02*R,y:p.y-hm.y+zu()*.02*R,z:(p.z-hm.z)*.55+zu()*.25*R,visibility:.9};const z=D+p.z;L[i]={x:.667+f*p.x/z+zu()*.004*R,y:.5+f*(p.y-cy)/z*1+zu()*.004*R,z:0,visibility:.9}}return[L,W]}
let schlecht=0;const pr=(n,ok,x)=>{if(!ok)schlecht++;console.log(ok?'ok    ':'FALSCH',n.padEnd(46),x)};
function lauf(f,dauer,rausch=1){G.CFG.hand=0;G.CFG.tv=1;G.KB.an=0;T.b=null;T.ph=undefined;T.lt=0;T.H=0;T.br=null;T.null(12);let t=1000;const R=[];const ev=[];for(let i=0;i<20;i++){t+=33;T.mess(...koerper({},rausch),t)}for(let i=0;i<dauer*30;i++){t+=33;const e=T.mess(...koerper(f(i/30),rausch),t);if(e)for(const q of e)ev.push((typeof q==='string'?q:q.join(' '))+'@'+(i/30).toFixed(1));R.push([T.k,T.p,T.ys])}return{R,ev}}
const am=(R,i)=>R.slice(-15).reduce((a,q)=>a+q[i],0)/15,sp=(R,i)=>Math.max(...R.slice(-40).map(q=>Math.abs(q[i])));
{const a=lauf(()=>({}),4);pr('ruhig stehen',sp(a.R,0)<1.2&&sp(a.R,1)<2&&sp(a.R,2)<3&&!a.ev.length,'Kippen '+sp(a.R,0).toFixed(1)+' Press '+sp(a.R,1).toFixed(1)+' Drehen '+sp(a.R,2).toFixed(1)+' '+a.ev)}
{const a=lauf(()=>({k:10}),3);pr('nach rechts lehnen',am(a.R,0)>8,am(a.R,0).toFixed(1))}{const a=lauf(()=>({k:-10}),3);pr('nach links lehnen',am(a.R,0)<-8,am(a.R,0).toFixed(1))}
{const a=lauf(t=>({k:1.5*Math.sin(t*6)}),4);pr('kleine Korrekturen',sp(a.R,0)<1.5,sp(a.R,0).toFixed(1))}
{const a=lauf(()=>({n:.1}),3);pr('Nose hoch = Tail Press',am(a.R,1)<-6,am(a.R,1).toFixed(1))}{const a=lauf(()=>({n:-.08}),3);pr('Nose hinunter = Nose Press',am(a.R,1)>5,am(a.R,1).toFixed(1))}
for(const w of [90,-90,180,360]){const a=lauf(t=>({th:w*Math.min(1,t/(Math.abs(w)>200?1.4:.9))}),3.5);pr('Brett drehen '+w,Math.abs(am(a.R,2)-w)<22,am(a.R,2).toFixed(0)+' Press dabei '+Math.max(...a.R.map(q=>Math.abs(q[1]))).toFixed(1))}
{const a=lauf(t=>({h:t>1&&t<1.4?.16*Math.sin((t-1)/.4*Math.PI):0}),3);pr('echter Hüpfer',a.ev.filter(e=>/^hopp/.test(e)).length===1&&a.ev.length<3,a.ev.join(' '))}
{const a=lauf(t=>({c:t>1&&t<2?.28*Math.sin((t-1)*Math.PI):0}),3);pr('Hocke',a.ev.filter(e=>/^tief/.test(e)).length===1&&!a.ev.some(e=>/hopp/.test(e)),a.ev.join(' '))}
{const a=lauf(t=>({c:t>1?.35:0,g:t>1.3}),3);pr('Hand am Brett',a.ev.some(e=>/^grab/.test(e)),a.ev.join(' '))}
{const a=lauf(t=>({k:9*Math.sin(t*2),c:.08+.05*Math.sin(t*3)}),12);pr('zwölf Sekunden Kurven, nichts Falsches',!a.ev.some(e=>/hopp|grab|push|flick/.test(e)),a.ev.join(' '))}
// ganze Kette im Spiel: lehnen lenkt, drehen dreht das Brett, Nose anheben löst den Ollie aus
{const s1=(f,sek)=>{G.CFG.tv=1;G.CFG.spin=1;G.CFG.hand=0;G.KB.an=0;G.yaw(0);G.weltSetzen('oshred');G.start(0);const s=G.S;s.count=0;G.OFFEN.liftT=1e9;T.b=null;T.ph=undefined;T.H=0;T.br=null;T.lt=0;T.null(12);G.KAM&&(G.KAM.ok=0);let t=5000;for(let i=0;i<20;i++){t+=33;T.mess(...koerper({},1),t)}const th0=G.OFFEN.th,A=[];let sprung=0;for(let i=0;i<sek*60;i++){if(i%2===0){t+=33;const e=T.mess(...koerper(f(i/60),1),t);T.tu(e,t)}s.safe=9;G.tick&&0;G.upd(1/60);if(s.air&&!A.l)sprung++;A.l=s.air}return{th:(G.OFFEN.th-th0)*57.3,psi:G.psi(),sprung,s}};
 const r=s1(()=>({k:9}),2.5),l=s1(()=>({k:-9}),2.5),g=s1(()=>({}),2.5);pr('im Spiel: rechts, links, gerade',Math.sign(r.th)===-Math.sign(l.th)&&Math.abs(r.th)>12&&Math.abs(g.th)<8,[r.th,l.th,g.th].map(v=>v.toFixed(0)).join(' / ')+' Grad');
 const d=s1(t=>({th:70*Math.min(1,t/.6)}),2);pr('im Spiel: Brett quer',Math.abs(Math.abs(d.psi)-70)<16,d.psi.toFixed(0));
 const o=s1(t=>({n:t>1&&t<1.45?.13*Math.sin((t-1)/.45*Math.PI):0}),2.2);pr('im Spiel: Nose kurz anheben = Ollie',o.sprung>0,o.s.sprung||'')}

// ---- Runde 67
const B=G.TVB;
for(const b of [0,1,2]){G.CFG.brt=b;const r=lauf(()=>({bt:9,k:3}),3),l=lauf(()=>({bt:-9,k:-3}),3),n=lauf(t=>({bt:1.5*Math.sin(t*7)}),4);pr('Brett '+b+': Kippen unter den Füssen',am(r.R,0)>5&&am(l.R,0)<-5&&Math.abs(am(r.R,0)+am(l.R,0))<3,am(r.R,0).toFixed(1)+' / '+am(l.R,0).toFixed(1));pr('Brett '+b+': Balancieren lenkt nicht',sp(n.R,0)<2.2,sp(n.R,0).toFixed(1))}
{G.CFG.brt=0;const a=lauf(t=>({n:.03*Math.sin(t*5)}),4);pr('Rolle: Wippen gibt keinen Press',sp(a.R,1)<5&&!a.ev.length,sp(a.R,1).toFixed(1)+' '+a.ev)}
{G.CFG.brt=3;const r=lauf(()=>({k:6}),3),l=lauf(()=>({k:-6}),3),v=lauf(()=>({kv:.2}),3),g=lauf(()=>({}),3);pr('ohne Brett: lehnen lenkt',am(r.R,0)>5&&am(l.R,0)<-5,am(r.R,0).toFixed(1)+' / '+am(l.R,0).toFixed(1));pr('ohne Brett: vorderes Knie = Nose',am(v.R,1)>5&&Math.abs(am(g.R,1))<2.5,am(v.R,1).toFixed(1)+' ruhig '+am(g.R,1).toFixed(1))}
// Gehen im Spiel: zum Fernseher drehen, marschieren, nach rechts drehen, wieder aufs Brett
for(const [welt,b] of [['ostadt',2],['ostadt',3],['oshred',0]]){G.CFG.tv=1;G.CFG.spin=1;G.CFG.hand=0;G.CFG.kams=1;G.CFG.brt=b;G.KB.an=0;G.yaw(0);G.weltSetzen(welt);G.start(0);const s=G.S;s.count=0;G.OFFEN.liftT=1e9;s.v=2;T.b=null;T.ph=undefined;T.H=0;T.br=null;T.lt=0;T.null(12);let t=9000;for(let i=0;i<20;i++){t+=33;T.mess(...koerper({},1),t)}let zu=-1,thA=0,thB=0,thC=0,auf=-1,vm=0,sprung=0;const N=q=>{const w=q-Math.round(q/6.2832)*6.2832;return w*57.3};
 for(let i=0;i<60*17;i++){const z=i/60;let o={};const zf=90;if(z>.5&&z<13){o.th=zf*Math.min(1,(z-.5)/.5);if(z>1)o.sch=z*9;if(z>7&&z<9)o.th=zf-30;if(z>9.5&&z<11.5)o.th=zf+30}if(z>=13)o.th=zf*Math.max(0,1-(z-13)/.5);if(i%2===0){t+=33;const e=T.mess(...koerper(o,1),t);T.tu(e,t)}s.safe=9;G.upd(1/60);if(s.zuFuss&&zu<0)zu=z;if(s.air&&s.zuFuss)sprung++;if(z<7)vm=Math.max(vm,s.zuFuss?s.v:0);if(Math.abs(z-7)<.009)thA=G.OFFEN.th;if(process.env.DB&&i%30===0&&z>5&&z<13)console.log(b,z,'th',o.th,'o',(B.o||0).toFixed(0),'geh',B.geh.toFixed(1),'k',T.k.toFixed(1),'ein',B.ein().map(q=>q.toFixed(2)).join(' '),(G.OFFEN.th*57.3).toFixed(0));if(Math.abs(z-9.2)<.009)thB=G.OFFEN.th;if(Math.abs(z-11.7)<.009)thC=G.OFFEN.th;if(zu>0&&!s.zuFuss&&auf<0)auf=z}
 const d1=N(thB-thA),d2=N(thC-thB);pr(welt+' '+b+': absteigen und marschieren',zu>0&&zu<5&&vm>1.2,'zu Fuss nach '+zu.toFixed(1)+' s, Tempo '+vm.toFixed(1));pr(welt+' '+b+': Richtung mit dem Körper',Math.sign(d1)===-Math.sign(d2)&&Math.abs(d1)>25&&Math.abs(d2)>25,d1.toFixed(0)+' / '+d2.toFixed(0)+' Grad');pr(welt+' '+b+': wieder aufs Brett',auf>13&&auf<16.5,auf.toFixed(1)+' s')}
G.CFG.brt=0;G.CFG.tv=0;console.log(schlecht?schlecht+' FALSCH':'alles gut');

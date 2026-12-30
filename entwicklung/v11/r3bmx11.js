// ===== Variante 11, Runde 32: BMX. Gezeichnet im Rahmen foxT (x rechts, y hoch, −z nach vorn). Der Lenker und der Rahmen drehen je um das Steuerrohr =====
const BXB={g:null,v:-1,an:0,w:{},rad:0,ku:0},BXM=new T.MeshStandardMaterial({vertexColors:true,roughness:.42,metalness:.35});
const BXS=-.34; // Lage des Steuerrohrs
// Eigenes Design: je Rohr zwei halbe Hüllen, damit Schrift links und rechts richtig herum steht; dazu die Tafel am Lenker
function bmxHuelle(a,b,r,m){const p=[],n=[],uv=[],ix=[],ty=b[1]-a[1],tz=b[2]-a[2],l=Math.hypot(ty,tz),uy=-tz/l*Math.sign(-tz),uz=ty/l*Math.sign(-tz),N=9;for(const s of [-1,1]){const o=p.length/3;for(let i=0;i<=N;i++){const f=i/N*Math.PI,c=Math.cos(f),q=Math.sin(f)*s;for(const e of [0,1]){p.push(q*r,a[1]+ty*e+c*uy*r,a[2]+tz*e+c*uz*r);n.push(q,c*uy,c*uz);uv.push(s<0?e:1-e,1-i/N)}if(i)ix.push(o+i*2-2,o+i*2-1,o+i*2,o+i*2-1,o+i*2+1,o+i*2)}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);const w=new T.Mesh(g,m);w.castShadow=true;return w}
function bmxDesign(G,q){const id=q.bild.split(':')[2],tx=i=>{const t=new T.CanvasTexture(EIG.flaeche('bx',id,i));t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t},A=tx(0),B=tx(1),Z=z=>z-BXS,m=new T.MeshStandardMaterial({map:A,roughness:.38,metalness:.1,side:T.DoubleSide});
 G.ra.add(bmxHuelle([0,.647,Z(-.31)],[0,.508,Z(.106)],.0205,m),bmxHuelle([0,.56,Z(-.334)],[0,.31,Z(.04)],.0245,m));
 const b=.2,h=.17,f=new T.Shape(),r=.03,X=b/2,Y=h/2;f.moveTo(-X+r,-Y);f.lineTo(X-r,-Y);f.quadraticCurveTo(X,-Y,X,-Y+r);f.lineTo(X,Y-r);f.quadraticCurveTo(X,Y,X-r,Y);f.lineTo(-X+r,Y);f.quadraticCurveTo(-X,Y,-X,Y-r);f.lineTo(-X,-Y+r);f.quadraticCurveTo(-X,-Y,-X+r,-Y);const g=new T.ShapeGeometry(f,4),u=g.attributes.uv,a=g.attributes.position;for(let i=0;i<u.count;i++)u.setXY(i,.5+a.getX(i)/b*(256*1.17/1536),.5+a.getY(i)/h*.97);
 const v=new T.Mesh(g,new T.MeshStandardMaterial({map:B,roughness:.5})),w=new T.Mesh(g,new T.MeshStandardMaterial({color:'#22262b',roughness:.7}));v.position.set(0,.845,Z(-.385));v.rotation.set(.12,Math.PI,0,'YXZ');w.position.set(0,.845,Z(-.383));w.rotation.x=-.12;v.castShadow=true;G.le.add(v,w);G.eig=[A,B,m,v.material,w.material]}
function bmxBau(q){const E=q.eig&&EIG.st[q.bild.split(':')[2]],[fr,re,gr]=E?[E.p[0].a,q.c[1],q.c[2]]:q.c,alle=new T.Group(),ra=new T.Group(),le=new T.Group(),mesh=(t,p)=>{const m=new T.Mesh(t.fertig(),BXM);m.castShadow=m.receiveShadow=true;p.add(m);return m},st='#b9c0c8',du='#22262b',r=.255,VA=-.47,HA=.47,BB_=.29;ra.position.z=le.position.z=BXS;alle.add(ra,le);
 const Z=z=>z-BXS,t=new Teile();
 // Rahmen: Steuerrohr, Ober- und Unterrohr, Sitzrohr, Streben, Sattel, Pegs hinten
 t.stab([0,.56,Z(-.365)],[0,.68,Z(-.33)],.027,fr,10).stab([0,.655,Z(-.335)],[0,.5,Z(.13)],.019,fr,9).stab([0,.575,Z(-.355)],[0,BB_,Z(.07)],.023,fr,9).stab([0,BB_,Z(.07)],[0,.54,Z(.14)],.018,fr,9);for(const s of [-1,1])t.stab([s*.022,BB_,Z(.08)],[s*.062,r,Z(HA)],.011,fr,7).stab([s*.018,.5,Z(.13)],[s*.062,r,Z(HA)],.009,fr,7);
 t.stab([0,.5,Z(.13)],[0,.6,Z(.155)],.014,st,8);const sa=new T.CapsuleGeometry(.045,.17,5,10);sa.scale(1,1,.42);sa.rotateX(Math.PI/2);t.add(sa,du,0,.625,Z(.15),.12);t.add(new T.CylinderGeometry(.034,.034,.09,12).rotateZ(Math.PI/2),st,0,BB_,Z(.07));for(const s of [-1,1])t.add(new T.CylinderGeometry(.019,.019,.1,10).rotateZ(Math.PI/2),st,s*.12,r,Z(HA));mesh(t,ra);
 // Kette und Kurbeln drehen beim Treten
 const ku=new T.Group();ku.position.set(0,BB_,Z(.07));ra.add(ku);t.add(new T.TorusGeometry(.055,.011,5,18).rotateY(Math.PI/2),re,.05,0,0);for(let i=0;i<4;i++){const a=i*1.571;t.stab([.05,0,0],[.05,Math.sin(a)*.05,Math.cos(a)*.05],.007,re,5)}for(const s of [-1,1])t.stab([s*.055,0,0],[s*.07,0,s*.165],.013,du,7);mesh(t,ku);
 const pe=[-1,1].map(s=>{const p=new T.Group();p.position.set(s*.125,0,s*.165);t.add(new T.BoxGeometry(.095,.02,.09),re,0,0,0).stab([-s*.055,0,0],[s*.045,0,0],.009,st,6);mesh(t,p);ku.add(p);return p});
 for(const y of [.052,-.052])t.stab([.05,BB_+y,Z(.07)],[.05,r+y*.42,Z(HA)],.005,du,4);mesh(t,ra);
 // Lenker: Gabel, Vorbau, hoher Bügel mit Querstrebe, Griffe, Pegs vorn
 for(const s of [-1,1])t.stab([s*.052,.53,Z(-.378)],[s*.058,r,Z(VA)],.013,fr,8);t.stab([-.052,.53,Z(-.378)],[.052,.53,Z(-.378)],.016,fr,8).stab([0,.52,Z(-.378)],[0,.72,Z(-.32)],.017,st,8);t.add(new T.BoxGeometry(.055,.05,.085),st,0,.72,Z(-.345));
 for(const s of [-1,1]){t.rohr([[0,.725,Z(-.37)],[s*.07,.728,Z(-.37)],[s*.15,.9,Z(-.352)],[s*.2,.945,Z(-.34)],[s*.35,.95,Z(-.3)]],.0115,q.c[0]==='#16181c'?du:st,7).stab([s*.25,.948,Z(-.327)],[s*.365,.951,Z(-.296)],.017,gr,9);t.add(new T.CylinderGeometry(.026,.026,.006,10).rotateZ(Math.PI/2),gr,s*.25,.948,Z(-.327));t.add(new T.CylinderGeometry(.019,.019,.1,10).rotateZ(Math.PI/2),st,s*.12,r,Z(VA))}t.stab([-.125,.86,Z(-.356)],[.125,.86,Z(-.356)],.009,st,6);mesh(t,le);
 // Räder mit Speichen
 const rad=(p,z)=>{const g=new T.Group();g.position.set(0,r,Z(z));t.add(new T.TorusGeometry(r-.026,.027,8,34).rotateY(Math.PI/2),q.c[1]==='#3cb9a0'?re:'#1b1d20',0,0,0);t.add(new T.TorusGeometry(r-.056,.011,6,30).rotateY(Math.PI/2),re,0,0,0);t.add(new T.CylinderGeometry(.022,.022,.1,10).rotateZ(Math.PI/2),st,0,0,0);for(let i=0;i<18;i++){const a=i/18*6.2832,s=i%2?1:-1;t.stab([s*.035,Math.sin(a)*.018,Math.cos(a)*.018],[0,Math.sin(a+s*.25)*(r-.058),Math.cos(a+s*.25)*(r-.058)],.0022,'#d5dade',3)}mesh(t,g);p.add(g);return g};
 const G={alle,ra,le,ku,pe,r:[rad(le,VA),rad(ra,HA)],q};if(E)bmxDesign(G,q);return G}
const bmxWahl=()=>EIG.q('bx',RIDER.BMX[(RIDER.d&&RIDER.d.bx)||0]||RIDER.BMX[0]);
function bmxFrei(g){g.alle.traverse(o=>{if(o.geometry)o.geometry.dispose()});for(const m of g.eig||[])m.dispose();if(g.alle.parent)g.alle.parent.remove(g.alle)}
const bmxGriff=(b,s)=>b.le.localToWorld(new T.Vector3(s*.3,.965,-.31-BXS));
function bmxBild(){const M_=P.mensch,s=S;if(!M_)return;const da=BMX.an()&&M_.g.visible&&!!s;
 if(!da){if(BXB.an){BXB.an=0;if(BXB.g)BXB.g.alle.visible=false;M_.g.rotation.y=BXB.r0;M_.g.position.set(0,0,0);P.mgr0=undefined}return}
 if(!BXB.g||BXB.q!==bmxWahl()){if(BXB.g)bmxFrei(BXB.g);BXB.q=bmxWahl();BXB.g=bmxBau(BXB.q);BXB.g.alle.scale.setScalar(1.12);foxT.add(BXB.g.alle)}
 const G=BXB.g,B=G.alle,sk=P.rollen&&P.rollen.g.children[0],sh=P.rollen&&P.rollen.schuhe;if(sk)sk.visible=false;
 if(!BXB.an){BXB.an=1;BXB.r0=M_.g.rotation.y;BXB.w={}}B.visible=true;
 const st=SKB.st||{},R_=SKB.S||{},f=SKB.f,luft=!!s.air,gr=!!s.grind,jetzt=performance.now()/1000,dt=Math.min(.06,Math.max(.001,jetzt-(BXB.t||jetzt)));BXB.t=jetzt;
 const w=(k,z,r)=>{const a=BXB.w[k];return BXB.w[k]=a===undefined?z:a+(z-a)*(1-Math.exp(-dt*(r||11)))};
 // zu Fuss: er schiebt das Rad neben sich, der Lenker liegt bei der Hand
 const lage=(o,pos,rot)=>{const W=foxP.matrixWorld.clone().multiply(new T.Matrix4().compose(foxG.position,new T.Quaternion(),new T.Vector3((CFG.foot===1?1:-1)*foxG.scale.x,foxG.scale.x,foxG.scale.x))),m=o.parent.matrixWorld.clone().invert().multiply(W).multiply(new T.Matrix4().compose(new T.Vector3(...pos),new T.Quaternion().setFromEuler(new T.Euler(...rot,'YXZ')),new T.Vector3(1,1,1))),c=new T.Vector3();m.decompose(o.position,o.quaternion,c)};
 G.ra.rotation.set(0,0,0);G.le.rotation.set(0,0,0);
 if(s.zuFuss||s.be&&/^(anschn|abschn|absprung|auf)$/.test(s.be.n)){foxP.updateMatrixWorld(true);const x=w('fx',s.zuFuss?.5:0,7);lage(B,[x,0,-.12],[0,0,s.zuFuss?-.06:0]);const d=(s.v||0)*dt/.32;G.r[0].rotation.x-=d;G.r[1].rotation.x-=d;return}
 B.quaternion.identity();
 const yaw=(()=>{let y=SKB.yaw||0;return y-6.28319*Math.round(y/6.28319)})(),fuss=st.foot||1,quer=Math.abs(Math.sin(yaw)),kante=luft||gr||f?0:w('ka',klem(st.edge||0,-1,1),14),bf=st.bf,p=bf?bf.p:0,e=p*p*(3-2*p),los=bf?Math.sin(Math.min(1,Math.max(0,p%1||(p>=1?1:0)))*Math.PI):0;
 const gk=luft&&!f&&last.gk>0?last.gk:0,g=gk?last.gl:'',cr=klem(SKB.cr||0,-.07,.42),prs=f?0:(st.press||0),hock=luft&&!f?1:0;
 // Bunnyhop: vorn hoch, dann zieht er das Hinterrad nach
 let hop=0;if(luft&&st.oll>=0&&st.oll<.5&&!(st.fig)){const q=st.oll/.5;hop=(Math.cos(st.th)<0?-1:1)*(st.vor?-1:1)*.62*Math.sin(Math.PI*Math.pow(q,.55))}
 const dreh=!!bf&&bf.r&&!bf.s,whip=!!bf&&bf.r&&Math.abs(bf.s)>.9,misch=!!bf&&bf.r&&Math.abs(bf.s)<.9&&bf.s>0,dek=!!bf&&bf.r&&bf.s<0,xup=!!bf&&!bf.r,n=bf?Math.max(1,bf.m||1):1;
 // Lenker und Rahmen: Barspin dreht den Lenker, Tailwhip den Rahmen, beides ganze Runden
 let lk=0,rk=0;if(dreh)lk=Math.sign(bf.r)*e*6.2832;else if(whip)rk=-Math.sign(bf.s)*e*6.2832;else if(misch)lk=e*6.2832;else if(dek)rk=e*6.2832;else if(xup)lk=2.5*Math.sin(Math.PI*Math.min(1,p));
 if(g==='Mute')lk+=2.4*gk;if(g==='Method')lk-=1.1*gk;const steu=luft||f?0:w('st',klem(-(st.edge||0)*.34*Math.min(1,3/(1+(s.v2||0)*.3)),-.4,.4),9);G.le.rotation.y=lk+(gr?0:steu)*fuss;G.ra.rotation.y=rk;
 const tab=(g==='Indy'?1.15:g==='Method'?-1.05:0)*gk,sup=g==='Nosegrab'?gk:0,nf=g==='Tailgrab'?gk:0,nh=g==='Melon'?gk:0,oh=g==='Stalefish'?gk:0;
 B.rotation.set(hop+.25*sup,-.35*tab,tab-(luft||gr?0:kante*.12));B.position.set(0,.55*Math.abs(Math.sin(tab))*.55+.09*hock*Math.min(1,cr*4)-(prs?Math.abs(prs)*(gr?.02:.11):0),0);
 // auf dem Rail: längs auf den Pegs daneben, quer auf der Kurbel
 if(gr){const q=quer>.6;B.position.y-=q?.19:.235;if(!q)B.position.x+=.125}
 const v=(s.v2||0)*dt/.32*(Math.cos(yaw)<0?-1:1);for(const r of G.r)r.rotation.x-=luft?.12:v;
 // Kurbeln: treten beim Anschieben, sonst waagrecht, vorderer Fuss vorn
 const tritt=!luft&&!gr&&(s.puP!==undefined||s.puT>0);BXB.ku=tritt?BXB.ku+dt*11:BXB.ku+(Math.round(BXB.ku/6.2832)*6.2832-BXB.ku)*Math.min(1,dt*8);G.ku.rotation.x=-BXB.ku;G.pe.forEach(q=>q.rotation.x=BXB.ku);
 M_.g.position.set(0,0,0);M_.g.rotation.y=BXB.r0+Math.PI/2;foxT.updateMatrixWorld(true);
 const L=q=>M_.g.worldToLocal(q),F=(x,y,z)=>foxT.localToWorld(new T.Vector3(x,y,z)),mix=(a,b,k)=>a.clone().lerp(b,k),C=w('c',(f?.1:.05+cr*.8+.04*Math.abs(kante)+(gr?.05:0)+(tritt?-.03:0)),13);
 // Hände: am Lenker, beim Barspin offen davor, beim No-Hander weit draussen. Der ruhige Griffpunkt gilt, solange der Lenker dreht
 const griff=[-1,1].map(i=>bmxGriff(G,i));if(Math.abs(lk)>1.2&&g!=='Mute'){const y=G.le.rotation.y;G.le.rotation.y=0;G.le.updateMatrixWorld(true);[-1,1].forEach((i,j)=>griff[j]=bmxGriff(G,i));G.le.rotation.y=y;G.le.updateMatrixWorld(true)}
 if(g==='Mute'&&gk>.3){griff.reverse()}
 const auf=(dreh||misch)?Math.min(1,los*1.6):0;[-1,1].forEach((i,j)=>{if(auf)griff[j]=mix(griff[j],F(i*.42,1.02,-.16),auf);if(nh)griff[j]=mix(griff[j],F(i*.78,1.25,.1),nh);if(oh&&j)griff[j]=mix(griff[j],F(.62,1.35,.25),oh);if(f)griff[j]=F(i*.5,1.1+.2*Math.sin(s.t*13+j),-.2)});
 // Füsse: auf den Pedalen, beim Tailwhip hoch, beim No-Footer seitlich weg, beim Superman nach hinten
 const fu=G.pe.map(q=>q.localToWorld(new T.Vector3(0,.012,0)));const hoch=(whip||dek)?Math.min(1,los*1.7):0;if(hoch){const y=G.ra.rotation.y;G.ra.rotation.y=0;G.ra.updateMatrixWorld(true);G.pe.forEach((q,j)=>fu[j]=q.localToWorld(new T.Vector3(0,.012,0)));G.ra.rotation.y=y;G.ra.updateMatrixWorld(true)}
 [-1,1].forEach((i,j)=>{if(hoch)fu[j]=mix(fu[j],F(i*.2,.62,.02+.1*i),hoch);if(nf)fu[j]=mix(fu[j],F(i*.62,.5,.1),nf);if(sup)fu[j]=mix(fu[j],F(i*.14,.9,1.12),sup)});
 const wip=tritt?.03*Math.sin(BXB.ku*2):0,sy=.7-C*.9+.06*hock+wip+.22*sup+(prs>0?-.06:.03)*Math.abs(prs),sz=.17+.2*C+.16*Math.max(0,hop)+.2*Math.max(0,prs)-.12*Math.max(0,-prs)+.32*sup,sx=(luft||gr?-.16*tab:-kante*.07)+(gr&&quer<=.6?.09:0);
 const N=w('n',.5+.5*C+(tritt?.16:0)-.2*Math.max(0,hop)+.55*sup-.25*nh,12);
 M_.poseMoto({t:s.t,gL:L(griff[0]),gR:L(griff[1]),pL:L(fu[0]),pR:L(fu[1]),sitz:L(F(sx,sy,sz)),heck:L(F(0,1,.7)),steh:1,sup:0,nac:0,whip:luft||gr?0:-kante*1.1,wind:Math.min(1,(s.v2||0)/14),lz:N,blick:w('bl',f?0:Math.abs(yaw)>1.95&&!luft?1.2*fuss:-klem(yaw,-1.1,1.1)*.4*fuss,9),nick:N*.7,knie:.28});
 for(const b of M_.stiefel)b.visible=false;if(sh)sh.forEach((b,j)=>{b.visible=true;const m=b.parent.matrixWorld.clone().invert(),q=new T.Quaternion(),c=new T.Vector3(),W=foxT.matrixWorld.clone(),o=new T.Matrix4().compose(foxT.worldToLocal(fu[j].clone()),new T.Quaternion().setFromEuler(new T.Euler(0,Math.PI/2+(j?-.08:.08),-.9*sup,'YXZ')),new T.Vector3(1,1,1));m.multiply(W).multiply(o).decompose(b.position,q,c);b.quaternion.copy(q)})}
// Bildchen fürs Menü: das Rad von der Seite
function bmxKachel(q){const c=document.createElement('canvas');c.width=520;c.height=250;const x=c.getContext('2d'),[a,b,d]=q.c,X=z=>260-z*225,Y=y=>232-y*218,l=(w,f,...P)=>{x.strokeStyle=f;x.lineWidth=w;x.beginPath();P.forEach((p,i)=>i?x.lineTo(X(-p[0]),Y(p[1])):x.moveTo(X(-p[0]),Y(p[1])));x.stroke()};x.lineCap=x.lineJoin='round';const st='#c3cad1';
 for(const z of [-.47,.47]){for(let i=0;i<18;i++){const w=i*.349;l(1.2,'rgba(220,226,232,.6)',[z,.255],[z+Math.cos(w)*.2,.255+Math.sin(w)*.2])}x.lineWidth=13;x.strokeStyle=q.c[1]==='#3cb9a0'?b:'#0e1013';x.beginPath();x.arc(X(-z),Y(.255),50,0,7);x.stroke();x.lineWidth=5;x.strokeStyle=b;x.beginPath();x.arc(X(-z),Y(.255),42,0,7);x.stroke()}
 l(9,a,[-.335,.655],[.13,.5]);l(11,a,[-.355,.575],[.07,.29]);l(9,a,[.07,.29],[.14,.54]);l(6,a,[.07,.29],[.47,.255],[.13,.5]);l(8,a,[-.36,.56],[-.47,.255]);l(12,a,[-.365,.56],[-.33,.68]);l(7,st,[-.32,.72],[-.37,.725],[-.352,.9],[-.34,.945]);l(6,st,[-.345,.94],[-.3,.95]);l(10,d,[-.325,.948],[-.285,.952]);l(7,st,[.14,.54],[.155,.6]);l(13,'#15171a',[.06,.615],[.25,.64]);l(6,'#15171a',[-.09,.29],[.235,.29]);l(9,b,[-.13,.29],[-.05,.29]);l(9,b,[.19,.29],[.275,.29]);x.fillStyle=b;x.beginPath();x.arc(X(-.07),Y(.29),12,0,7);x.fill();x.save();x.translate(X(.1),Y(.62));x.restore();return c}
// Vorschau in «Mein Rider»: das Rad steht neben ihm
function bmxSchau(M_,an){let g=M_.g.userData.bmx;const q=bmxWahl();if(g&&(!an||g.q!==q)){bmxFrei(g);M_.g.userData.bmx=g=null}if(!an)return;if(!g){g=bmxBau(q);M_.g.parent.add(g.alle);M_.g.userData.bmx=g;g.alle.scale.setScalar(1.12);g.alle.position.set(.62,0,.05);g.alle.rotation.y=.25;g.le.rotation.y=.35}for(const r of g.r)r.rotation.x-=.004}

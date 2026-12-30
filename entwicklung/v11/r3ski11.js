// ===== Runde 27: Ski, Stöcke, Haltung. Gezeichnet im Rahmen foxT (x rechts, y hoch, z nach hinten), die Figur schaut nach vorn =====
const SKB={g:null,v:-1,an:0,st:null,S:null,yaw:0,cr:0,w:{}};
// Bild eines Skis: eigene Muster, vier Arten
function skiBildchen(q,unten){const c=document.createElement('canvas');c.width=1024;c.height=128;const x=c.getContext('2d'),[a,b,d]=q.c,r=zz(311+q.m*17);x.fillStyle=unten?'#20252b':a;x.fillRect(0,0,1024,128);
 if(unten){x.fillStyle=d;x.font='900 74px system-ui,sans-serif';wort(x,330,36,340,'#ffffff',MINT)}
 else if(q.m===0){x.fillStyle=b;for(let i=0;i<9;i++){x.save();x.translate(60+i*28,0);x.transform(1,0,-.5,1,0,0);x.fillRect(0,0,12,128);x.restore();x.save();x.translate(760+i*28,0);x.transform(1,0,-.5,1,0,0);x.fillRect(0,0,12,128);x.restore()}x.fillStyle=d;x.fillRect(380,0,14,128);x.fillRect(640,0,14,128)}
 else if(q.m===1){x.fillStyle=b;x.beginPath();x.moveTo(0,128);x.lineTo(430,0);x.lineTo(560,0);x.lineTo(130,128);x.fill();x.fillStyle=d;x.beginPath();x.moveTo(600,128);x.lineTo(1024,0);x.lineTo(1024,128);x.fill()}
 else if(q.m===2){for(let k=0;k<5;k++){x.fillStyle=[b,d,b,a,b][k];x.globalAlpha=[.9,.9,.5,1,.35][k];x.beginPath();x.moveTo(0,128);for(let i=0;i<=1024;i+=16)x.lineTo(i,28+k*20+Math.sin(i/110+k*1.3)*16);x.lineTo(1024,128);x.fill()}x.globalAlpha=1}
 else{x.fillStyle=b;x.beginPath();x.moveTo(0,128);for(let i=0;i<=1024;i+=64)x.lineTo(i,(i/64)%2?26+r()*30:80+r()*24);x.lineTo(1024,128);x.fill();x.fillStyle=d;for(let i=0;i<26;i++){x.beginPath();x.arc(r()*1024,8+r()*36,2+r()*3,0,7);x.fill()}}
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t}
// Ein Ski: Spitze bei -z, tailliert, vorn und je nach Art auch hinten hochgezogen, mit Bindung und Schuh
function skiBau(q){const g=new T.Group(),L=q.l/171*.93,hinten=q.m===0?.13:q.m===2?.09:q.m===3?.05:.025,W=q.w/92*.056,hw=z=>{const t=z/L,a=Math.abs(t);return(W+.017*t*t*(t<0?1.25:1))*(a>.86?Math.sqrt(Math.max(0,1-((a-.86)/.14)**2))*.97+.03:1)},hy=z=>{const t=z/L,v=Math.max(0,-t-.74)/.26,h=Math.max(0,t-.8)/.2;return .012+.02*(1-t*t)*(q.m===2?0:1)+.17*v*v+hinten*h*h},M_=(f,o)=>new T.MeshStandardMaterial(Object.assign({color:f,roughness:.45},o||{}));
 for(const oben of [1,0]){const p=[],uv=[],ix=[],n=44;for(let i=0;i<=n;i++){const z=-L+2*L*i/n,w=hw(z);for(const u of [-1,1]){p.push(u*w,hy(z)+(oben?.02:0),z);uv.push(i/n,.5+u*.5*w/.085)}if(i<n){const a=i*2;oben?ix.push(a,a+2,a+1,a+1,a+2,a+3):ix.push(a,a+1,a+2,a+1,a+3,a+2)}}const e=new T.BufferGeometry();e.setAttribute('position',new T.Float32BufferAttribute(p,3));e.setAttribute('uv',new T.Float32BufferAttribute(uv,2));e.setIndex(ix);e.computeVertexNormals();const m=new T.Mesh(e,M_('#ffffff',{map:skiBildchen(q,!oben),roughness:.3}));m.castShadow=!!oben;g.add(m)}
 {const p=[],ix=[],n=44;for(const s of [-1,1])for(let i=0;i<=n;i++){const z=-L+2*L*i/n,w=hw(z)*s,b=p.length/3;p.push(w,hy(z),z,w,hy(z)+.02,z);if(i<n)ix.push(b,b+1,b+2,b+1,b+3,b+2)}const e=new T.BufferGeometry();e.setAttribute('position',new T.Float32BufferAttribute(p,3));e.setIndex(ix);e.computeVertexNormals();g.add(new T.Mesh(e,M_('#aab4c0',{metalness:.6,roughness:.35,side:T.DoubleSide})))}
 const du=M_('#23282f'),sch=M_(q.c[1],{roughness:.5}),sch2=M_('#2a2f36',{roughness:.5}),ak=M_(q.c[2],{roughness:.5}),ad=(geo,m,x,y,z,rx)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);if(rx)o.rotation.x=rx;o.castShadow=true;g.add(o);return o};
 ad(new T.BoxGeometry(.085,.035,.1),du,0,.058,-.17);ad(new T.BoxGeometry(.085,.05,.12),du,0,.066,.17);ad(new T.BoxGeometry(.05,.03,.05),ak,0,.09,-.19);ad(new T.BoxGeometry(.055,.04,.05),ak,0,.105,.2);
 const vor=g.children.length;
 // Schuh: Schale, Schaft leicht nach vorn, drei Schnallen
 ad(new T.BoxGeometry(.1,.025,.3),du,0,.082,0);const fu=ad(new T.CapsuleGeometry(.056,.17,6,12),sch,0,.135,-.03,Math.PI/2);fu.scale.set(1,1,.95);ad(new T.CylinderGeometry(.075,.068,.2,14),sch,0,.235,.055,-.2);ad(new T.CylinderGeometry(.079,.079,.045,14),sch2,0,.335,.034,-.2);for(const [y,z,b] of [[.165,-.075,.09],[.22,-.01,.13],[.28,-.022,.14]])ad(new T.BoxGeometry(b,.016,.02),ak,.012,y,z);
 g.userData.schuh=g.children.slice(vor);return g}
function stockBau(q){const g=new T.Group(),m=(f,o)=>new T.MeshStandardMaterial(Object.assign({color:f,roughness:.5},o||{})),s=new T.Mesh(new T.CylinderGeometry(.0105,.007,.98,8),m(q.c[2],{metalness:.35}));s.position.y=-.47;const gr=new T.Mesh(new T.CylinderGeometry(.018,.016,.13,8),m('#191d24'));gr.position.y=.03;const t=new T.Mesh(new T.CylinderGeometry(.042,.042,.01,12),m('#23282f'));t.position.y=-.9;g.add(s,gr,t);for(const o of g.children)o.castShadow=true;return g}
const skiWahl=()=>RIDER.SKI[(RIDER.d&&RIDER.d.bk)||0]||RIDER.SKI[0];
function skiSatz(){const q=skiWahl(),g={ski:[skiBau(q),skiBau(q)],st:[stockBau(q),stockBau(q)],alle:null};g.alle=new T.Group();g.alle.add(...g.ski,...g.st);return g}
function skiFrei(g){g.alle.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material){if(o.material.map)o.material.map.dispose();o.material.dispose()}});if(g.alle.parent)g.alle.parent.remove(g.alle)}
// Die Haltung eines Bilds. o: w Abstand der Ski, y Höhe, sitz, Vorlage, Hände, Drehung der Ski
const SQ=new T.Quaternion(),SV=(x,y,z)=>new T.Vector3(x,y,z);
function skiBild(){const M_=P.mensch,s=S;if(!M_)return;const da=SKI.an()&&M_.g.visible&&!!s;
 if(!da){if(SKB.an){SKB.an=0;if(SKB.g)SKB.g.alle.visible=false;M_.g.rotation.y=SKB.r0;M_.g.position.set(0,0,0);P.mgr0=undefined;for(const b of M_.stiefel)b.scale.setScalar(1)}return}
 if(!SKB.g||SKB.v!==RIDER.v){if(SKB.wahl!==skiWahl()||!SKB.g){if(SKB.g)skiFrei(SKB.g);SKB.g=skiSatz();SKB.wahl=skiWahl();foxT.add(SKB.g.alle)}SKB.v=RIDER.v}
 const G=SKB.g;if(!SKB.an){SKB.an=1;SKB.r0=M_.g.rotation.y;SKB.w={}}
 M_.brett.visible=false;G.alle.visible=true;G.alle.position.set(0,0,0);for(const q of [...G.ski,...G.st])q.visible=true;
 const lift=s.lift,art=lift?lift.L.art||'sechser':'',kab=art==='gondel'||art==='bahn',sessel=lift&&!kab&&art!=='schlepp',T_=performance.now()/1000,dt=Math.min(.06,Math.max(.001,T_-(SKB.t||T_)));SKB.t=T_;
 const w=(k,z,r)=>{const a=SKB.w[k];return SKB.w[k]=a===undefined?z:a+(z-a)*(1-Math.exp(-dt*(r||11)))};
 const schuhe=an=>{for(const k of G.ski)for(const m of k.userData.schuh)m.visible=an};
 // Zu Fuss und beim An- und Abschnallen: Ski Sohle an Sohle in der Hand oder am Boden, wo sonst das Brett liegt
 if(s.zuFuss||s.be&&(s.be.n==='anschn'||s.be.n==='abschn'||s.be.n==='absprung'||s.be.n==='auf')){foxT.updateMatrixWorld(true);const m=foxT.matrixWorld.clone().invert().multiply(M_.brett.matrixWorld),p=new T.Vector3(),q=new T.Quaternion(),c=new T.Vector3();m.decompose(p,q,c);G.ski.forEach((k,i)=>{k.position.copy(p).add(SV(0,i?.035:.03,0).applyQuaternion(q));k.quaternion.copy(q);if(!i)k.quaternion.multiply(SQ.setFromAxisAngle(SV(0,0,1),Math.PI))});schuhe(false);for(const b of M_.stiefel)for(const c of b.children)c.material.color.set(SKB.wahl.c[1]);for(const k of G.st)k.visible=false;return}
 schuhe(true);
 if(kab){for(const q of [...G.ski,...G.st])q.visible=false;return}
 const st=SKB.st||{},R_=SKB.S||{},f=SKB.f,luft=!!s.air,gr=!!s.grind,kante=luft||gr||f?0:w('ka',klem(st.edge||0,-1,1),14);
 let yaw=SKB.yaw||0;yaw-=6.28319*Math.round(yaw/6.28319);const fuss=st.foot||1,rueck=Math.abs(yaw)>1.95&&!luft;
 const roll=klem(foxT.rotation.z,-.75,.75),cr=klem(SKB.cr||0,-.07,.42),tief=typeof praep==='function'?1-praep(s.x,s.d):0,brk=1-(R_.brk===undefined?1:R_.brk),quer=Math.abs(Math.sin(yaw));
 // Pflug: langsam und gerade gebremst, die Spitzen zusammen, die Enden auseinander
 const pfl=w('pf',!luft&&!gr&&!f&&brk>.12&&quer<.35&&(s.v2||0)<9||s.halt&&quer<.35?1:0,6);
 const stoss=!luft&&!gr&&(s.puP!==undefined||s.fuss||s.puT>0),ph=s.puP!==undefined?s.puP:s.puT>0?1-klem(s.puT/.6,0,1):null;
 const G_=luft&&!f?(last.gk>0?last.gl:null):null,gk=G_?last.gk:0,hocke=luft&&!f?Math.max(last.hang||0,.0):0;
 const breit=w('br',sessel?.15:gr?(quer>.6?.23:.075):luft?(gk?.09:.1):f?.2:.105+.06*Math.abs(kante)-.035*tief+.05*Math.min(1,s.sq||0)+.13*pfl,9),heb=w('he',luft&&!f?.1*hocke+.3*gk:0,12);
 const kreuz=gk*(/Mute|Melon|Method/.test(G_||'')?.34:0),hoch=G_==='Tailgrab'?.62*gk:G_==='Nosegrab'||G_==='Stalefish'?-.5*gk:0;
 const tan=luft||gr||f?0:Math.tan(roll),F=[-1,1].map(i=>[i*breit,klem(-i*breit*tan,-.2,.24)+heb+(luft&&G_==='Tailgrab'?.1*gk:0),(luft||gr?0:-i*Math.sign(kante||1)*.06*Math.abs(kante))-.02]);
 if(sessel){F[0]=[-.17,0,-.3];F[1]=[.17,0,-.3]}
 const rock=(st.press||0)*(gr||!luft?.0:0);
 G.ski.forEach((k,i)=>{const d=i?1:-1;k.position.set(F[i][0],F[i][1]-(luft||gr||sessel?0:.0),F[i][2]);k.rotation.set(sessel?.28:hoch+rock,(i?-1:1)*0+(d*-kreuz)+d*.17*pfl,luft||gr||f?0:-kante*.3-d*.16*pfl,'YXZ')});
 // Oberkörper: bleibt zur Falllinie gedreht, während die Ski quer stehen; rückwärts schaut er über die Schulter
 const zur=w('zu',f||luft||sessel||rueck?0:klem(-yaw,-1.5,1.5)*.55,9),hk=Math.min(1,s.tuck||0)*klem(((s.v2||0)-12)/10,0,1);
 if(!sessel)M_.g.position.set(0,0,0);M_.g.rotation.y=SKB.r0+Math.PI/2+zur*fuss;foxT.updateMatrixWorld(true);
 const pt=(x,y,z)=>M_.g.worldToLocal(foxT.localToWorld(SV(x,y,z))),ko=(x,z)=>{const c=Math.cos(zur*fuss),n=Math.sin(zur*fuss);return[x*c+z*n,-x*n+z*c]};
 const C=w('cr',(f?.1:.07+cr*.95+.12*Math.abs(kante)*Math.abs(kante)+.05*brk+.1*pfl+(gr?.1:0)+.2*gk+.12*hocke+.16*hk),13);
 // Hände vor dem Körper, Stöcke zeigen nach hinten unten; im Bogen setzt die innere Hand tiefer an
 const wi=Math.min(1,Math.max(0,((s.v2||0)-3)/12)),H=[-1,1].map(i=>{const inn=Math.sign(kante)===i?Math.abs(kante):0;const [x,z]=ko(i*(.33+.05*(gr||luft?1.6:0)+.07*Math.abs(kante)),-.36+.1*(gr?1:0)+.1*hk*0);return[x,1.02-C*.72-.1*inn+.07*(Math.abs(kante)-inn)+(gr?.12:0)+(luft?.06:0)-.12*hk,z]});
 let N=.3+.75*C+.5*hk,Z=[-1,1].map(i=>[i*(.12+(luft||gr?.16:0)),-1,.42+.55*wi+.5*hk+(luft?.25:0)]),blick=f?0:rueck?(yaw>0?-1:1)*1.35*fuss:-(zur*fuss)*0-klem(yaw,-1.2,1.2)*.35*fuss*(luft?0:1);
 // Doppelstockschub im Flachen
 if(stoss&&ph!==null&&!lift){const v=bs(0,.28,ph)*(1-bs(.3,.72,ph)),z=bs(.28,.72,ph)*(1-bs(.8,1,ph));for(const i of [0,1]){const d=i?1:-1;H[i]=[d*(.3+.04*z),bm(.98,1.16,v)-.5*z*.62,bm(-.3,-.5,v)+.72*z];Z[i]=[d*.05,-1,bm(.1,-.02,v)+.75*z]}N=.3+.55*z+.1*v}
 if(lift&&art==='schlepp'){H[0]=[.02,1.2,-.24];Z[0]=[-.25,-1,.5];N=.05}
 if(sessel){H[0]=[-.24,1.05,-.34];H[1]=[.24,1.05,-.34];Z[0]=[-.05,-1,-.15];Z[1]=[.05,-1,-.15]}
 // Griffe: Safety gleiche Hand aussen neben der Bindung, Mute gegenüber vorn, Japan gegenüber hinter dem Bein, Tail und Nose an den Enden
 if(gk>.01){const L=SKB.wahl.l/171*.93,Q={Indy:[1,F[1][0]+.1,F[1][1]+.06,.06],Mute:[0,F[1][0]+.05,F[1][1]+.07,-.34],Melon:[0,F[1][0]-.06,F[1][1]+.06,.2],Method:[0,F[1][0]-.02,F[1][1]+.1,.44],Tailgrab:[1,F[1][0]+.03,F[1][1]+.46,.6],Nosegrab:[1,F[1][0]-.04,F[1][1]+.44,-.62],Stalefish:[1,F[1][0]-.04,F[1][1]+.44,-.62]}[G_]||[1,F[1][0]+.1,F[1][1]+.06,.06],h=Q[0];H[h]=b3(H[h],[Q[1],Q[2],Q[3]],gk);if(G_==='Stalefish')H[0]=b3(H[0],[F[0][0]+.04,F[0][1]+.44,-.62],gk);else H[1-h]=b3(H[1-h],[(h?-1:1)*.6,1.05,-.1],gk*.8);N+=.55*gk;Z[h]=[Z[h][0]*2,-1,Z[h][2]+.9*gk]}
 if(f){const k=f.wild===undefined?1:f.wild;H[0]=[-.5,1.1+.2*Math.sin(s.t*13)*k,-.2];H[1]=[.5,1.1+.2*Math.cos(s.t*12)*k,-.1]}
 if(!sessel){const seit=luft||gr?0:-roll*3.6,hx=luft||gr||f?0:-tan*.16*0+kante*0,sz=ko(hx,.1+C*.34+.1*hk-.05*(gr?1:0)),sy=.66-C*.92+(heb*.35);
  M_.poseMoto({t:s.t,gL:pt(...H[0]),gR:pt(...H[1]),pL:pt(F[0][0],F[0][1]+.05,F[0][2]+.03),pR:pt(F[1][0],F[1][1]+.05,F[1][2]+.03),sitz:pt(sz[0],sy,sz[1]),heck:pt(0,1,.7),steh:1,sup:0,nac:0,whip:seit,wind:wi,lz:N,blick:w('bl',blick,9),nick:N*.55,knie:pfl>.3?-.12:.03})}
 for(const b of M_.stiefel)b.visible=false;
 G.st.forEach((k,i)=>{const d=SV(-Z[i][0],-Z[i][1],-Z[i][2]).normalize();k.position.set(H[i][0],H[i][1]+.02,H[i][2]);k.quaternion.setFromUnitVectors(SV(0,1,0),d);k.visible=true})}
// Kachel fürs Menü: das Paar von oben
function skiKachel(q){const c=document.createElement('canvas');c.width=520;c.height=150;const x=c.getContext('2d'),im=skiBildchen(q,0).image,L=236*q.l/176,B=15*q.w/88;for(const s of [-1,1]){const y=75+s*30;x.save();x.beginPath();for(let k=0;k<=80;k++){const t=k/80,a=Math.abs(t*2-1),w=(B+4.5*(t*2-1)**2)*(a>.86?Math.sqrt(1-((a-.86)/.14)**2):1);x.lineTo(260-L+2*L*t,y-w)}for(let k=80;k>=0;k--){const t=k/80,a=Math.abs(t*2-1),w=(B+4.5*(t*2-1)**2)*(a>.86?Math.sqrt(1-((a-.86)/.14)**2):1);x.lineTo(260-L+2*L*t,y+w)}x.closePath();x.save();x.clip();x.drawImage(im,260-L,y-B-6,2*L,2*B+12);x.restore();x.strokeStyle='#9aa6b2';x.lineWidth=2;x.stroke();x.fillStyle='#23282f';x.fillRect(232,y-9,20,18);x.fillRect(276,y-9,22,18);x.restore()}return c}
// Vorschau in «Mein Rider»: das Paar steht schräg neben ihm
function skiSchau(M_,an,bz){let g=M_.g.userData.ski;const q=skiWahl();if(g&&(!an||g.q!==q)){skiFrei(g.s);M_.g.userData.ski=g=null}if(!an)return;if(!g){g={q,s:skiSatz()};M_.g.parent.add(g.s.alle);M_.g.userData.ski=g}const a=g.s;a.ski.forEach((k,i)=>{k.position.set(.75,.93,i?.13:-.13);k.rotation.set(Math.PI/2-.0,0,i?-.12:.12,'YXZ');k.rotation.set(1.5,Math.PI*.5+(i?.25:.25),0,'YXZ')});a.st.forEach((k,i)=>{k.position.set(.55,1.0,i?.42:-.42);k.rotation.set(i?.1:-.1,0,0)})}

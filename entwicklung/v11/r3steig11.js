
// ===== Variante 11, Runde 70: abgestelltes Rad und Haltung unter dem Schirm =====
// Das Rad hängt sonst an der Figur. Abgestellt kommt es in die Welt, auf den Ständer geneigt und dem Boden nach
function radPark(p){const G=OFFEN.an&&OFFEN.W.mtb?MTR.g&&MTR.g.G:P.moto;if(!p){if(P.radW){const g=P.radW;foxT.add(g);g.position.set(0,0,0);g.rotation.set(0,0,0);g.scale.set(1,1,1);P.radW=null}return}
 if(!G)return;if(P.radW!==G){P.radW=G;world.add(G);G.rotation.order='YXZ'}G.visible=true;const Y=OFFEN.W.Y,n=Math.sin(p.h),c=Math.cos(p.h),y=Y(p.x,p.d),q=Math.atan((Y(p.x+n*.6,p.d+c*.6)-Y(p.x-n*.6,p.d-c*.6))/1.2),k=foxG.scale.x;G.position.set(p.x,y+.03,-p.d);G.rotation.set(q,-p.h,.17);G.scale.setScalar(k);
 if(P.motoK&&G===P.moto)P.motoK.rotation.set(0,0,0)}
// Im Gurtzeug sitzen: Hände an den Bremsleinen, Füsse vorn, das Board quer an den Füssen
function flugPose(){const M_=P.mensch,s=S,da=OFFEN.an&&OFFEN.W.flieg&&s&&s.fl&&M_&&M_.g.visible&&M_.poseMoto&&CFG.fahrw!==0,b=M_&&M_.brett;if(!da){if(P.flB){P.flB=0;b.position.set(0,0,0);b.quaternion.identity()}return}
 if(BB.an)return;
 P.flB=1;
 const F=s.fl,br=klem(-(F.nk||0)*0+(F.v<10.5?(10.5-F.v)/3.5:0),0,1),bk=F.b||0,tief=F.hg!==undefined&&F.hg<9?1-F.hg/9:0;P.flT=(P.flT||0)+(tief-(P.flT||0))*.08;const u=P.flT;foxT.updateMatrixWorld(true);
 const pt=(x,y,z)=>M_.g.worldToLocal(foxT.localToWorld(new T.Vector3(x,y,z))),h=i=>1.72-.45*br-.3*Math.max(0,i*bk),fy=.42-.4*u,fz=-.62+.5*u;
 M_.poseMoto({t:s.t,gL:pt(-.4,h(-1),-.12),gR:pt(.4,h(1),-.12),pL:pt(-.2,fy,fz),pR:pt(.2,fy,fz),sitz:pt(0,.72+.12*u,.14-.1*u),heck:pt(0,1.15,.6),steh:u,sup:0,nac:0,whip:0,wind:.45,lz:-.12+.2*u});
 const mit=!SK&&CFG.gbrd!==0;b.visible=mit;if(mit){const m=b.parent.matrixWorld.clone().invert().multiply(foxT.matrixWorld).multiply(new T.Matrix4().compose(new T.Vector3(0,fy-.13,fz-.02),new T.Quaternion().setFromEuler(new T.Euler(.35*(1-u),Math.PI/2,0,'XYZ')),new T.Vector3(1,1,1))),c=new T.Vector3();m.decompose(b.position,b.quaternion,c)}
 if(P.rollen)P.rollen.g.visible=false}

# Baut Variante 10 (offene Welten) aus Variante 9.1. Aufruf: python3 entwicklung/v10/patch10.py
# 9.1 bleibt unberührt. Eigene Dateien von V10: entwicklung/v10/offen.js (Motor und Welten), entwicklung/v10/welten10.js (Weltdaten, kommt in parks.js)
import shutil,os,sys
R='/home/claude/kufenfuchs/';Q=R+'kantenfuchs91/';P=R+'kantenfuchs10/';E=R+'entwicklung/v10/'
if os.path.exists(P):shutil.rmtree(P)
shutil.copytree(Q,P)
def N(n,L):
    s=open(P+n).read()
    for a,b,*c in L:
        k=s.count(a);m=c[0] if c else 1;assert (k==m if m else k>0),(n,k,a[:90]);s=s.replace(a,b)
    open(P+n,'w').write(s)
STAND=sys.argv[1] if len(sys.argv)>1 else 'Bau'
KERN='''// Variante 10: offene Welten. Das Spiel rechnet weiter in seinem eigenen Rahmen (x quer, d voraus). Neu ist, dass dieser Rahmen in der Welt liegt und sich mit der Fahrtrichtung dreht:
// echter Ort = (ax,ad) + x*(c,-s) + d*(s,c). OFFEN.re = true heisst: gerade wird in echten Koordinaten gerechnet (Weltbau, Karte)
const OFFEN={re:false,th:0,c:1,s:0,ax:0,ad:0,nah:[],sicht:[],KR:null,PR:null,PIR:null,
 // im Press oder Butter rutscht er weiter, auch quer gestellt: dann gilt das alte Mindesttempo (Nero 28.12.: der seitliche Nose Press war in den offenen Welten weg, weil er fast stehen blieb)
 vmin(){const s=typeof S!=='undefined'&&S,w=this.W.vmin||1.5;if(s&&(s.halt||s.zuFuss||s.be))return 0;const fr=s&&!FUSS.roll();return s&&!this.W.mx&&(Math.abs(s.pr||0)>.35||s.bu||(typeof HAND!=='undefined'&&HAND.bu))?Math.max(5.5,w):fr?0:w},px:0,pd:0,
 get an(){return typeof OW!=='undefined'&&typeof WE!=='undefined'&&!!OW[WE]},get W(){return OW[WE]},
 setz(th,ax,ad){this.th=th;this.c=Math.cos(th);this.s=Math.sin(th);this.ax=ax;this.ad=ad},
 v2r(x,d){return[this.ax+x*this.c+d*this.s,this.ad-x*this.s+d*this.c]},
 r2v(X,D){const a=X-this.ax,b=D-this.ad;return[a*this.c-b*this.s,a*this.s+b*this.c]},
 real(f){const r=this.re,K=KICKS,L=PLATT,Q=PIPES;this.re=true;if(this.KR){KICKS=this.KR;PLATT=this.PR;PIPES=this.PIR}try{return f()}finally{this.re=r;KICKS=K;PLATT=L;PIPES=Q}},
 lokal(o,f){const m=[this.re,this.th,this.ax,this.ad],K=KICKS,L=PLATT,Q=PIPES;if(this.KR){KICKS=this.KR;PLATT=this.PR;PIPES=this.PIR}const ro=o.ro||0,c=Math.cos(ro),s=Math.sin(ro);this.re=false;this.setz(ro,o.x-(o.x*c+o.d*s),o.d-(-o.x*s+o.d*c));try{return f()}finally{this.re=m[0];this.setz(m[1],m[2],m[3]);KICKS=K;PLATT=L;PIPES=Q}},
 ident(){this.setz(0,0,0);this.re=false;if(this.KR){KICKS=this.KR;PLATT=this.PR;PIPES=this.PIR;PIPE=PIPES[0];this.KR=null;this.PR=null;this.PIR=null}this.nah=[];this.sicht=[];this.um=null}};
'''
T='if(OFFEN.an&&!OFFEN.re){const X_=OFFEN.ax+x*OFFEN.c+d*OFFEN.s,D_=OFFEN.ad-x*OFFEN.s+d*OFFEN.c;x=X_;d=D_}'
N('berg.js',[
 ("const grundY=d=>{const q=klem(d+100,0,9399)",KERN+"const grundY=d=>OFFEN.an?(OFFEN.re?(OFFEN.W.grund?OFFEN.W.grund(d):OFFEN.W.Y(0,d,1)):bergY(typeof S!=='undefined'&&S?S.x:0,d,1)):grundY0(d);\nconst grundY0=d=>{const q=klem(d+100,0,9399)"),
 ("function bergY(x,d,ohne){if(SK)return","function bergY(x,d,ohne){if(OFFEN.an){"+T+"return OFFEN.W.Y(x,d,ohne)}if(SK)return"),
 ("function praep(x,d){if(SK)return stadtPraep(x,d);","function praep(x,d){if(OFFEN.an){"+T+"if(OFFEN.W.praep)return OFFEN.W.praep(x,d);if(SK&&OFFEN.W.boden)return 1-OFFEN.W.boden(x,d)[0];if(SK&&typeof SKW!=='undefined'&&SKW[WE])return 1-SKW[WE](x,d)[0]}if(SK)return stadtPraep(x,d);"),
 ("const hoeheM=d=>Math.round(","const hoeheM=d=>OFFEN.an&&OFFEN.W.muem?OFFEN.W.muem(d):Math.round("),
 ("const parkMix=d=>WE!=='schnee'","const parkMix=d=>OFFEN.an?(OFFEN.W.mix||0):WE!=='schnee'"),
 ("const inDerNaehe=(d,f)=>{const k=","const inDerNaehe=(d,f)=>{if(OFFEN.an&&!OFFEN.re){for(const o of OFFEN.nah)f(o);return}const k="),
])
N('stadt.js',[
 ("function bodenAn(x,d){if(WA())return wakeBoden(x,d);","function bodenAn(x,d){if(OFFEN.an){"+T+"if(OFFEN.W.boden)return OFFEN.W.boden(x,d)}if(WA())return wakeBoden(x,d);"),
 ("const wasserY=(x,d)=>WA()?","const wasserY=(x,d)=>{if(OFFEN.an){"+T+"return OFFEN.W.wasser?OFFEN.W.wasser(x,d):-1e9}return wasserY0(x,d)};const wasserY0=(x,d)=>WA()?"),
])
N('aare.js',[("const randAn=(d,x)=>WE==='aare'?","const randAn=(d,x)=>OFFEN.an?1e9:WE==='aare'?")])
N('wake.js',[("const SB=()=>SK&&!WA();","const SB=()=>SK&&!WA()&&!(OFFEN.an&&(OFFEN.W.mx||OFFEN.W.flieg));"),("const uferX=(d,x)=>WE==='aare'?","const uferX=(d,x)=>OFFEN.an&&OFFEN.W.ufer?OFFEN.W.ufer(d):WE==='aare'?")])
N('spiel.js',[
 ("// Kantenfuchs 9.1:","// Kantenfuchs 10 (offene Welten):"),
 ("const zoneAn=d=>BERG.zonen.find(z=>d<z.b)","const zoneAn=d=>OFFEN.an?(OFFEN.W.zone?OFFEN.W.zone(OFFEN.px,OFFEN.pd):BERG.zonen.find(z=>OFFEN.pd<z.b)||BERG.zonen[BERG.zonen.length-1]):BERG.zonen.find(z=>d<z.b)"),
 ("function upd(dt){const s=S;PIPE=pipeBei(s.d);","function upd(dt){if(!OFFEN.an||!S||!S.offen)return upd0(dt);offenVor(S,dt);upd0(dt);if(S&&S.offen)offenNach(S,dt)}\nfunction upd0(dt){const s=S;PIPE=pipeBei(s.d);"),
 ("*(1+.1*ae*(1-pr)))*dt,5.5,vT*1.5);","*(1+.1*ae*(1-pr)))*dt,OFFEN.an?OFFEN.vmin():5.5,vT*1.5);"),
 ("s.v=Math.max(nass?6:7,s.v-dt*((1-pr)*3.2+(nass?7:0)))","s.v=Math.max(OFFEN.an?OFFEN.vmin():nass?6:7,s.v-dt*((1-pr)*3.2+(nass?7:0)))"),
 ("-BERG.rand,BERG.rand)","-(OFFEN.an?1e9:BERG.rand),OFFEN.an?1e9:BERG.rand)"),
 # Rail fängt feiner (Nero 28.12.: «es zieht einem immer noch zu krass drauf», aber fangbar bleiben): kleinerer Bereich, schwächerer Zug
 ("dx<2.6*F)s.x+=(X-s.x)*Math.min(1,dtR3*F*(u>-2?5:2.4));","dx<1.6*F)s.x+=(X-s.x)*Math.min(1,dtR3*F*(u>-2?2.2:1));"),
 ("u<0&&dx<2.6*F)s.x+=(X-s.x)*Math.min(1,dtR3*6*(F-1));","u<0&&dx<1.8*F)s.x+=(X-s.x)*Math.min(1,dtR3*3*(F-1));"),
 ("u<0&&dx<2.4*F){s.spin0=yaw","u<0&&dx<1.15*F){s.spin0=yaw"),
])
N('r3.js',[
 ("world=scene;","world=new T.Group();scene.add(world);"),
 ("function welt(d,x,t){if(WK!==BAU){WK=BAU;weltNeu()}",open(E+'r3zusatz.js').read()+'\n'+open(E+'r3bahn.js').read()+'\n'+open(E+'r3welt.js').read()+open(E+'r3berg.js').read()+open(E+'r3haus.js').read()+open(E+'r3wasser.js').read()+open(E+'r3wetter.js').read()+open(E+'r3winde.js').read()+open(E+'r3spray.js').read()+open(E+'r3kopf.js').read()+open(E+'r3rider.js').read()+open(E+'r3laax.js').read()+"\nfunction welt(d,x,t){if(WK!==BAU){WK=BAU;weltNeu()}if(OFFEN.an)return weltO(d,x,t);"),
 ("if(o.t==='baum'&&o.d>=k*CL&&o.d<(k+1)*CL)L[o.k].push(o);","if(o.t==='baum'&&o.d>=k*CL&&o.d<(k+1)*CL&&(TKX===null||o.x>=TKX*CL&&o.x<(TKX+1)*CL))L[o.k].push(o);"),
 ("if(SK){const t=teile().stueckTeile(k*CL,(k+1)*CL);G.add(t)}","if(SK&&(TKX===null||TKX===0)){const t=teile().stueckTeile(k*CL,(k+1)*CL);G.add(t)}"),
 ("for(let x=-960;x<=960;x+=30)xs.push(x);","if(OFFEN.an){const G=OFFEN.W.grenze,st=Math.max(30,(G[1]-G[0]+400)/64);for(let x=G[0]-200;x<=G[1]+200;x+=st)xs.push(x)}else for(let x=-960;x<=960;x+=30)xs.push(x);"),
 ("pos.push(x,bergY(x,d,1)-(in_?14:.5),-d);","{let yf=bergY(x,d,1);if(OFFEN.an&&in_){const sx=xs[1]-xs[0];for(const u of [-1,-.5,0,.5,1])for(const v of [-24,-12,0,12,24])yf=Math.min(yf,bergY(x+u*sx,d+v,1));yf-=1.5}pos.push(x,yf-(in_?(OFFEN.an?1.6:14):.5),-d)}"),
 ("const a=o.d-d;if(a<-22-(o.len||0)","const a=OFFEN.an?0:o.d-d;if(a<-22-(o.len||0)"),
 ("if(!m){m=dingBau(o);const y=bergY(o.x,o.d);","if(!m){m=o.ro?OFFEN.lokal(o,()=>dingBau(o)):dingBau(o);if(o.ro)m.rotation.y=-o.ro;const y=bergY(o.x,o.d);"),
 (" for(let k=Math.max(0,Math.floor((d-60)/FZ)+2);k<=Math.floor((d+330)/FZ)+2;k++)if(OB[k])OB[k].forEach(f);"," if(OFFEN.an)OFFEN.sichtBau(x0d===undefined?0:x0d,d).forEach(f);else for(let k=Math.max(0,Math.floor((d-60)/FZ)+2);k<=Math.floor((d+330)/FZ)+2;k++)if(OB[k])OB[k].forEach(f);"),
 ("q.copy(w).lerp(gr,SK?glatt(","q.copy(w).lerp(gr,OFFEN.an&&OFFEN.W.fernWald?.3*OFFEN.W.fernWald(x,d):SK?glatt("),
 ("function dinge(d,weg,t){","function dinge(d,weg,t,x0d){"),
 ("function dingBau(o){","function dingBau(o){{const z=zusatzBau(o);if(z)return z}if(o.t==='ring'){const g=new T.Group(),m=new T.Mesh(new T.TorusGeometry(10.5,.45,8,32),M('#ffb020',{emissive:'#a85a00',roughness:.5}));m.position.y=o.hy-bergY(o.x,o.d);g.add(m);return g}if(o.t==='thermik'){const g=new T.Group(),w=M('#ffffff',{transparent:true,opacity:.8,roughness:1}),h=520;for(let i=0;i<7;i++){const q=new T.Mesh(new T.SphereGeometry(16+((i*37)%14),8,6),w);q.position.set(((i*53)%60)-30,h+((i*17)%14),((i*29)%50)-25);q.scale.y=.45;g.add(q)}for(let i=0;i<10;i++){const q=new T.Mesh(new T.SphereGeometry(1.1,6,5),w),a=i*1.3;q.position.set(Math.cos(a)*o.R*.35,40+i*45,Math.sin(a)*o.R*.35);g.add(q)}return g}if(o.t==='kabel'){const g=new T.Group(),m=new T.Mesh(new T.BoxGeometry(.07,.07,o.len),MM.stahl);m.position.set(0,o.h,-o.len/2);g.add(m);return g}"),
 (" welt(R.d,R.x,uhr);dinge(R.d,R.weg,uhr);sonne(R.x,g,R.d);"," if(OFFEN.an){OFFEN.real(()=>{welt(OFFEN.pd,OFFEN.px,uhr);dinge(OFFEN.pd,R.weg,uhr,OFFEN.px)});P.himmel.position.set(R.x,cam.position.y,-R.d);P.rg.position.set(R.x,cam.position.y-150,-R.d);P.rgS.position.set(R.x,cam.position.y-60,-R.d);P.himmel.rotation.y=P.rg.rotation.y=P.rgS.rotation.y=OFFEN.th}else{welt(R.d,R.x,uhr);dinge(R.d,R.weg,uhr)}weltLage();motoBild();sonne(R.x,g,R.d);"),
 ("seilM.visible=an;","seilM.visible=an&&!(OFFEN.an&&OFFEN.W.ohneSeil);if(!seilM.visible)return;"),("P.mensch.wake.visible=mm&&wk&&WE!=='aare';P.mensch.surf.visible=mm&&WE==='aare';","P.mensch.wake.visible=mm&&wk&&WE!=='aare'&&!(OFFEN.an&&OFFEN.W.surf);P.mensch.surf.visible=mm&&(WE==='aare'||OFFEN.an&&!!OFFEN.W.surf);"),
 ("d<=BERG.len+(WE==='aare'?330:60);d+=2.6,r++)","d<=BERG.len+(WE==='aare'?330:60);d+=(OFFEN.an&&OFFEN.W.wstep||2.6),r++)"),("p.push(X,wakeY(Math.sign(x)*Math.min(u,Math.abs(X)),d)+.05,-d);","p.push(X,OFFEN.an&&OFFEN.W.wasserM?OFFEN.W.wasserM(X,d):wakeY(Math.sign(x)*Math.min(u,Math.abs(X)),d)+.05,-d);"),
 ("function sonne(x,y,d){const p=P.sp;","function sonne(x,y,d){const p=OFFEN.an&&OFFEN.th?{x:P.sp.x*OFFEN.c+P.sp.z*OFFEN.s,y:P.sp.y,z:-P.sp.x*OFFEN.s+P.sp.z*OFFEN.c}:P.sp;"),
 ("surf(klem(cx,-BERG.rand,BERG.rand),cd)","surf(OFFEN.an?cx:klem(cx,-BERG.rand,BERG.rand),cd)"),
 (" welt(d,x,t);dinge(d,null,t);P.fall.visible=!SK&&QL.lv<3;"," if(OFFEN.an){if(OFFEN.th||OFFEN.ax||OFFEN.ad)OFFEN.ident();P.himmel.rotation.y=P.rg.rotation.y=P.rgS.rotation.y=0}welt(d,x,t);dinge(d,null,t,x);weltLage();P.fall.visible=!SK&&QL.lv<3;"),
 ("function menu(t){if(!BAU)return;const d=120+(t*15)%(BERG.len-560),x=8*Math.sin(t*.13);","function menu(t){if(!BAU)return;const MF=OFFEN.an&&OFFEN.W.flug?OFFEN.W.flug(t):null,d=MF?MF[1]:120+(t*15)%(BERG.len-560),x=MF?MF[0]:8*Math.sin(t*.13);"),
 ("if(WE==='aare'){aareFest();}else{\n const B=new Bau();for(let d=20;d<BERG.len-20;d+=80)","if(WE==='aare'){aareFest();}else if(!OFFEN.an){\n const B=new Bau();for(let d=20;d<BERG.len-20;d+=80)"),
 ("A[e]=q.x+X[j];A[e+1]=q.y[j];A[e+2]=z;","A[e]=q.x+X[j]*(q.cs===undefined?1:q.cs);A[e+1]=q.y[j];A[e+2]=z+X[j]*(q.sn||0);"),
 ("init,resize,render,menu};","init,resize,render,menu,spur:()=>P.tr};"),
])
# Welten: Daten in parks.js (vor den abgeleiteten Listen), Bau über OW[WE].bau
W=open(E+'welten10.js').read()
N('parks.js',[
 ("for(const w of ['kar','arena','welle'])TUNNEL[w]=[];",W+"\nfor(const w of ['kar','arena','welle'])TUNNEL[w]=[];"),
 ("\n // ===== Arena: Slopestyle-Kurs =====","\n else if(typeof OW!=='undefined'&&OW[WE]){OW[WE].bau(H);if(typeof bergMoebel==='function')bergMoebel();if(typeof landFrei==='function'&&!OW[WE].mx)landFrei()}\n // ===== Arena: Slopestyle-Kurs ====="),
 ("Skateboard:['stadt',","Skateboard:['ogross','ostadt','obeton','opool','ohalle','stadt',"),("Winchsurfen:['aare'","Winchsurfen:['oinsel','aare'"),("Winchsurfen:['oinsel','aare']","Winchsurfen:['oinsel','aare'],Motocross:['omx','omx2'],Gleitschirm:['oflug'],Flusssurfen:['osurf1','osurf2','osurf3','osurf4'],Foilsurfen:['ofoil']"),("Wakeboard:['wake',","Wakeboard:['osee','wake',"),("Snowboard:['schnee',","Snowboard:['laax','okar','schnee',"),("Snowboard:['laax','okar',","Snowboard:['laax','oshred','okar',"),
])
# Runde 14 (28.12.): Schwerkraft einstellbar (Standard etwas mehr, kürzere Flüge; Mond-Welten bleiben), Punkteliste am Rand und im Endbild
N('spiel.js',[("GRAV=6.6*(E0.grav||WELTEN[WE].grav||1);","GRAV=6.6*(E0.grav||WELTEN[WE].grav||1)*((E0.grav||WELTEN[WE].grav||1)<1?1:(CFG.grav||1));"),
 ("s.score+=p;xpPlus(p)}","s.score+=p;xpPlus(p);if(p>0)(s.pl=s.pl||[]).push([n,p,s.t])}"),
 ("$('et').textContent=titel;$('em').textContent=txt;","$('et').textContent=titel;$('em').textContent=txt;{const e=$('epl'),L=s.pl||[],M=new Map();for(const q of L){const a=M.get(q[0])||[0,0];a[0]++;a[1]+=q[1];M.set(q[0],a)}const Z=[...M].sort((a,b)=>b[1][1]-a[1][1]),sum=L.reduce((a,q)=>a+q[1],0);e.textContent='';if(Z.length){for(const [nm,a] of Z.slice(0,7)){const z=document.createElement('div');z.textContent=(a[0]>1?a[0]+'× ':'')+skn(nm)+'  +'+a[1];e.appendChild(z)}const z=document.createElement('div');z.style.fontWeight='700';z.style.marginTop='4px';z.textContent=(Z.length>7?'und '+(Z.length-7)+' weitere · ':'')+'Tricks zusammen '+sum+' · Total '+s.score;e.appendChild(z)}}")])
N('index.html',[("<canvas id=\"kc\" style=\"border-radius:12px;flex:none\"></canvas>","<div id=\"kwrap\" style=\"max-width:100%;max-height:calc(100vh - 112px);overflow:auto;border-radius:12px;flex:none;-webkit-overflow-scrolling:touch\"><canvas id=\"kc\" style=\"display:block\"></canvas></div>"),("else if(s.toastT>0){g.globalAlpha=klem(s.toastT*3,0,1);schrift(skn(s.toast),W/2,H*.86,18*k,'#fff','center');g.globalAlpha=1}","else if(s.toastT>0){g.globalAlpha=klem(s.toastT*3,0,1);schrift(skn(s.toast),W/2,H*.86,18*k,'#fff','center');g.globalAlpha=1}\n if(s.pl&&s.pl.length){let n=0;for(let i=s.pl.length-1;i>=0&&n<4;i--,n++){const q=s.pl[i],al=s.t-q[2];if(al>5)break;g.globalAlpha=klem((5-al)*1.5,0,1)*(n?.75:1);schrift(skn(q[0])+'  +'+q[1],W-16*k,H*.36+n*19*k,(n?12:14)*k,n?'#dfe8f2':'#ffd76a','right',700)}g.globalAlpha=1}"),
 ("<p id=\"em\" style=\"font-size:18px\"></p>","<p id=\"em\" style=\"font-size:18px\"></p><div id=\"epl\" style=\"font-size:14px;line-height:1.45;opacity:.92;margin:-4px 0 10px\"></div>"),
 (" fang:{l:'Rail fängt',"," grav:{l:'Schwerkraft',v:[['normal: kürzere Flüge',1.18],['wie bisher: lange Flüge',1],['stark: kurze Flüge',1.4],['sehr stark',1.65],['leicht: sehr lange Flüge',.85]]},\n fang:{l:'Rail fängt',"),
 ("['Springen',['echt',","['Springen',['grav','echt',"),
 ("const DESC={","const DESC={grav:'Wie stark es dich nach einem Sprung wieder herunterzieht. Mehr Schwerkraft heisst kürzere Flüge und weniger Weite. Mond-Welten bleiben, wie sie sind.',")])
N('r3.js',[("pu*(.09+.07*dr+.1*(st.sq||0)+.05*Math.abs(st.press||0)+.07*(1-klem((R.v2||0)/20,0,1)))","pu*(.035+.03*dr+.04*(st.sq||0)+.02*Math.abs(st.press||0)+.025*(1-klem((R.v2||0)/20,0,1)))")])
# Kristallgrotte mit mehr Inhalt (Nero 28.12.): Sidehits an den Wänden, die zur Mitte werfen, Buckel hoch an der Wand zum Wallride, Rails an der Wand
N('wild.js',[("function grotteBau(H){const {kick,rail,welle,O}=H;","function grotteBau(H){const {kick,rail,welle,O}=H;for(const [x,d,k] of [[7,170,'s'],[-7,215,'s'],[7.5,330,'s'],[-7.5,430,'m'],[7,520,'s'],[-7,610,'s'],[7.5,720,'m'],[-7,835,'s']]){const o=kick(k,x,d,2.4,0,-1);o.q=-Math.sign(x)*4.2;o.sk=-Math.sign(x)*1.3}for(const [x,d] of [[11,150],[-11,290],[11,410],[-11,500],[11,590],[-11,700],[11,800]])welle(x,d,2.2,6,3.2);rail(9.2,250,26,{rh:1.5,col:1});rail(-9.2,655,28,{rh:1.5,col:2});rail(4,820,22,{box:1,rh:.6,col:0});")])
N('wild.js',[("RUECK={w:WE,","RUECK={sk:SK,wa:WA(),sb:SB(),w:WE,")])
N('r3.js',[("const mm=!st.fig;P.mensch.g.visible=mm;P.up.visible=!mm;P.board.visible=!mm&&!SB();{const wk=WA();P.mensch.brett.visible=mm&&!SK;P.mensch.wake.visible=mm&&wk&&WE!=='aare'&&!(OFFEN.an&&OFFEN.W.surf);P.mensch.surf.visible=mm&&(WE==='aare'||OFFEN.an&&!!OFFEN.W.surf);",
 "const gr=WE==='grotte'&&typeof RUECK!=='undefined'&&RUECK?RUECK:null,gSB=gr?!!gr.sb:SB(),gWA=gr?!!gr.wa:WA(),gSK=gr?!!gr.sk:SK,gAa=gr?gr.w==='aare':WE==='aare';const mm=!st.fig;P.mensch.g.visible=mm;P.up.visible=!mm;P.board.visible=!mm&&!gSB;{const wk=gWA;P.mensch.brett.visible=mm&&!gSK;P.mensch.wake.visible=mm&&wk&&!gAa&&!(OFFEN.an&&OFFEN.W.surf);P.mensch.surf.visible=mm&&(gAa||OFFEN.an&&!!OFFEN.W.surf);"),
 ("P.rollen.g.visible=SB();if(SB())P.rollen.setz({st,S,R,uhr,edge:S.air||S.grind?0:(st.edge||0),mm});P.mensch.kleid(WA()?2:SK?1:0);","P.rollen.g.visible=gSB;if(gSB)P.rollen.setz({st,S,R,uhr,edge:S.air||S.grind?0:(st.edge||0),mm});P.mensch.kleid(gWA?2:gSK?1:0);")])
N('spiel.js',[("{const vT=V0*(CFG.diff||1)*(1.09+.05*pr)*FR().ende,A=11*FR().zug,ae=Math.abs(s.edge),g0=(WA()?(s.aus?0:WE==='aare'&&!windeBei(s.d)?.06:.185):0)","{const WF=WE==='aare'||WE==='oinsel'?(CFG.winch||1)*.9:1,vT=V0*(CFG.diff||1)*(1.09+.05*pr)*FR().ende*WF,A=11*FR().zug,ae=Math.abs(s.edge),g0=(WA()?(s.aus?0:WE==='aare'&&!windeBei(s.d)?.06:.185*WF*WF):0)")])
N('index.html',[(" fang:{l:'Rail fängt',"," winch:{l:'Tempo der Winde',v:[['normal',1],['gemütlich',.88],['schnell',1.1],['sehr schnell',1.2],['sehr gemütlich',.76],['etwas schneller',1.05]]},\n fang:{l:'Rail fängt',"),("['Steuerung',['hand',","['Steuerung',['winch','hand',"),("const DESC={","const DESC={winch:'Nur beim Winchsurfen: wie schnell dich die Winde zieht. Lässt sich auch in der Pause während einer Fahrt umstellen.',")])
# Runde 26 (28.12.): Steuerung in der Hand. Dreh-Knopf stellt in Vierteldrehungen zurück zur Fahrtrichtung, Daumen am Anschlag dreht weiter (Anschlag einstellbar), auf dem Wasser bremst Querstellen fast bis zum Stillstand
N('parks.js',[("HAND.dh=1;if(Math.abs(HAND.jx)<=.6)handSpin(HAND.jx<-.3?-1:HAND.jx>.3?1:(HAND.zl||1))","HAND.dh=1;if(Math.abs(HAND.jx)<=.6){const zz=Math.round(HAND.zt/90)*90,mm=((zz%360)+360)%360,gr=typeof S!=='undefined'&&S&&!S.air&&!S.grind;handSpin(HAND.jx<-.3?-1:HAND.jx>.3?1:gr&&mm?(mm<=180?-1:1):(HAND.zl||1))}"),
 (" // Schnippen: der Trick, der beim Absprung mitgegeben wurde"," {const A=CFG.anschl===undefined?90:CFG.anschl,x=H.jx;if(A&&!s.air&&!s.grind&&!H.bu&&!H.dh&&Math.abs(x)>.95&&Math.abs(H.jy)<.45){H.mt=(H.mt||0)+dt;if(H.mt>.5){if(!H.mx){H.mx=1;H.mb=Math.round(H.zt/180)*180}H.zr=0;H.zl=Math.sign(x);H.zt=klem(H.zt+Math.sign(x)*150*dt,H.mb-A,H.mb+A)}}else{H.mt=0;if(H.mx){H.mx=0;if(!s.air&&!s.grind)H.zt=A<=90?H.mb:Math.round(H.zt/90)*90}}}\n // Schnippen: der Trick, der beim Absprung mitgegeben wurde")])
N('spiel.js',[("const tg=1-.68*klem((ae-20)/70,0,1);","const tg=WA()?1-.9*klem((ae-15)/55,0,1):1-.68*klem((ae-20)/70,0,1);")])
# Gleitschirm: Vario ein und aus
N('index.html',[(" fang:{l:'Rail fängt',"," vario:{l:'Gleitschirm: Vario-Ton',v:[['an',1],['aus',0]]},\n fang:{l:'Rail fängt',"),("['Steuerung',['winch','hand',","['Steuerung',['winch','hand','vario',"),("const DESC={","const DESC={vario:'Das Vario piepst, sobald du steigst: je stärker das Steigen, desto schneller und höher der Ton. So findest du den Kern der Thermik, ohne sie zu sehen.',")])
N('karte.js',[("const pipeName=p=>{if(SK)return 'Betonpipe';","const pipeName=p=>{if(WE==='oshred'||WE==='laax')return p.R>9?'Superpipe':'Minipipe';if(SK)return 'Betonpipe';")])
# Trick-Plätze: Einstellungen und Einhängen in Klatschen und Wischen
N('index.html',[("const OPT={","const TV=['wie bisher','Indy','Mute','Melon','Method','Stalefish','Nosegrab','Tailgrab','Backflip','Frontflip','Cork links','Cork rechts','360 links','360 rechts','Kickflip','Heelflip','360 Flip','Hardflip','Varial Flip'].map((n,i)=>[n,i]);\nconst OPT={"),
 (" fang:{l:'Rail fängt',"," k1:{l:'1. Klatschen in der Luft',v:TV},k2:{l:'2. Klatschen in der Luft',v:TV},k3:{l:'3. Klatschen in der Luft',v:TV},kd:{l:'Schnelles Doppelklatschen',v:[TV[8],TV[0]].concat(TV.filter((q,i)=>i!==8&&i!==0))},kt:{l:'Schnelles Dreifachklatschen',v:[TV[13],TV[0]].concat(TV.filter((q,i)=>i!==13&&i!==0))},kp:{l:'Klatsch, Pause, Klatsch',v:[TV[9],TV[0]].concat(TV.filter((q,i)=>i!==9&&i!==0))},\n wo:{l:'Wischen hoch',v:TV},wu:{l:'Wischen runter',v:TV},wl:{l:'Wischen links',v:TV},wr:{l:'Wischen rechts',v:TV},woo:{l:'Doppelt hoch',v:TV},wuu:{l:'Doppelt runter',v:TV},wll:{l:'Doppelt links',v:TV},wrr:{l:'Doppelt rechts',v:TV},\n fang:{l:'Rail fängt',"),
 (",['Springen',[",",['Trick-Plätze',['k1','k2','k3','kd','kt','kp','wo','wu','wl','wr','woo','wuu','wll','wrr']],['Springen',["),
 ("const DESC={","const DESC={kd:'Rhythmus: zwei Klatscher ganz dicht hintereinander in der Luft. Der zweite löst diesen Trick aus statt den nächsten Platz.',k1:'Trick-Plätze: leg fest, welcher Trick beim ersten, zweiten und dritten Klatschen in der Luft kommt. «wie bisher» lässt den Platz unverändert. Flip-Tricks mit dem Brett gibt es nur beim Skaten. Mehrere Platz-Tricks in einem Flug geben einen Kombo-Bonus.',wo:'In der Hand mit «Tricks in der Hand: Wischen»: welcher Trick beim Wischen in diese Richtung kommt.',woo:'Zweimal schnell in dieselbe Richtung gewischt. Steht hier «wie bisher», kommt der Trick vom einfachen Wischen noch einmal.',")])
N('spiel.js',[(" // Skate: zuerst dreht das Brett unter den Füssen, erst danach kommt der Griff"," if(typeof trickPlatz==='function'&&trickPlatz('k',s.claps))return;\n // Skate: zuerst dreht das Brett unter den Füssen, erst danach kommt der Griff")])
N('parks.js',[("   if(SB())handFlip(0,q?(dx>0?'Varial Flip':'Heelflip'):(dy<0?'Kickflip':'Hardflip'));else if(q)handSpin(dx>0?1:-1);else handFlip(dy<0?1:-1)};","   if(typeof trickWisch==='function'&&trickWisch(q?(dx>0?'r':'l'):(dy<0?'o':'u')))return;\n   if(SB())handFlip(0,q?(dx>0?'Varial Flip':'Heelflip'):(dy<0?'Kickflip':'Hardflip'));else if(q)handSpin(dx>0?1:-1);else handFlip(dy<0?1:-1)};")])
# Menü (Nero 28.12., 13:07): Sport und Welt oben, darunter die Levels, damit die Auswahl nicht mehr wandert
N('index.html',[('<div class="row" id="levels"></div>\n<div class="row"><button class="sec" id="weltb"></button><button class="sec" id="figb"></button>','<div class="row"><button class="sec" id="weltb"></button></div>\n<div class="row" id="levels"></div>\n<div class="row"><button class="sec" id="figb"></button>')])
# Butter immer in Kipprichtung (Nero 28.12., 13:11): steht das Brett verkehrt herum (Fakie), drückte die Figur aufs falsche Ende. Jetzt drückt sie dorthin, wohin gekippt wird
N('index.html',[("sq:s.sq,edge:s.edge,press:s.pr,","sq:s.sq,edge:s.edge,press:s.pr*(Math.cos(psi()*Math.PI/180)<0?-1:1),")])
# Ollie zu empfindlich (Nero 28.12., 13:13): echte Ollies brauchen länger freien Fall (Regler «Echte Ollies: Empfindlichkeit»), das Mikrofon hört nicht hin, solange der Kommentator redet, Rufen braucht länger
N('sinn.js',[("SI.frei>65","SI.frei>65*(CFG.oemp||1.25)",2),("SI.stoss>13)","SI.stoss>13*(CFG.oemp||1.25))")])
N('index.html',[("t>sfxMute","t>sfxMute&&!(typeof KO!=='undefined'&&KO.redet>0)",2),("vo>voiceFloor*2.2+.1*CFG.sens","vo>voiceFloor*2.5+.12*CFG.sens"),("if(voiceRun===8&&CFG.jump>0)","if(voiceRun===11&&CFG.jump>0)"),
 ("['sehr empfindlich',.35],['unempfindlich',1.6]]","['sehr empfindlich',.35],['unempfindlich',1.6],['sehr unempfindlich',2.4]]"),
 (" echt:{l:'Echte Ollies und Flips',"," oemp:{l:'Echte Ollies: Empfindlichkeit',v:[['normal',1.25],['fein (wie bisher)',1],['etwas feiner',1.2],['unempfindlich',2],['sehr unempfindlich',2.7]]},\n echt:{l:'Echte Ollies und Flips',"),
 ("['Springen',['grav',","['Springen',['grav','oemp',"),
 ("const DESC={","const DESC={oemp:'Wie deutlich das Brett wirklich abheben muss, damit ein echter Ollie zählt. Springt er von selbst, stell es unempfindlicher. Hört das Spiel beim Klatschen zu viel, hilft «Klatschen: unempfindlich».',")])
# Anzeige (Nero 28.12., 13:12): in den offenen Welten steht die Karte ganz oben links (in der Hand kleiner), Punkte und Infos darunter; die Sterne stehen oben neben der Pause statt darunter
N('index.html',[("if(s.E.med)schrift(String(s.score),Math.max(18*k,window.RANDL||0),(CFG.kart?58:26)*k,24*k);","if(s.E.med)schrift(String(s.score),Math.max(18*k,window.RANDL||0),(OFFEN.an&&CFG.kart?8+(CFG.hand?112:150)+18:CFG.kart?58:26)*k,24*k);")])
N('fortschritt.js',[("const w=104*k,x=W-18*k-w,y=84*k,","const w=104*k,x=W-86*k-w,y=30*k,")])
# Gleitschirm-Akro: Klatschen und die Knöpfe Grab, Flip, Dreh lösen beim Gleitschirm die Akro-Tricks aus. Sterne nur dort, wo sie etwas bedeuten
N('spiel.js',[(" if(mode!=='play'||!S||S.count>0)return;const now=performance.now();if(now-lastClap<190)return;lastClap=now;const s=S;"," if(mode!=='play'||!S||S.count>0)return;const now=performance.now();if(now-lastClap<190)return;lastClap=now;const s=S;if(typeof flAkro==='function'&&OFFEN.an&&OFFEN.W.flieg){flAkro('sprung');return}")])
N('parks.js',[("function handGrab(){","function handGrab(){if(typeof flAkro==='function'&&OFFEN.an&&OFFEN.W.flieg){flAkro('grab');return}"),("function handFlip(fd,bn){","function handFlip(fd,bn){if(typeof flAkro==='function'&&OFFEN.an&&OFFEN.W.flieg){flAkro('flip');return}"),("function handSpin(r){","function handSpin(r){if(typeof flAkro==='function'&&OFFEN.an&&OFFEN.W.flieg){flAkro('dreh',r);return}")])
N('fortschritt.js',[("function sternBild(k){if(alleFrei())return;","function sternBild(k){if(alleFrei()||OFFEN.an&&(OFFEN.W.flieg||OFFEN.W.surf||OFFEN.W.mx))return;")])
# Flusswelle und Winchsurfen: Knöpfe geben Skate-Tricks. Grundeinstellung Rhythmus: schnelles Doppelklatschen = Backflip (beim Skaten Kickflip)
N('parks.js',[("function handGrab(){","function handGrab(){if(typeof welleTrick==='function'&&OFFEN.an&&OFFEN.W.surf){welleTrick('grab');return}"),("function handFlip(fd,bn){","function handFlip(fd,bn){if(typeof welleTrick==='function'&&OFFEN.an&&OFFEN.W.surf){welleTrick('flip');return}"),("function handSpin(r){","function handSpin(r){if(typeof welleTrick==='function'&&OFFEN.an&&OFFEN.W.surf){welleTrick('dreh',r);return}"),
 (" if(SB()){const rz=restZeit();if(!s.bf){if(rz>.55)brettFlip("," if(SB()||WE==='aare'||WE==='oinsel'){const rz=restZeit();if(!s.bf){if(rz>.55)brettFlip(")])
# Erdboden für Motocross: der Beton-Anteil des Stadtbodens wird in Welten mit erde:1 braune Erde ohne Fugen
N('optik.js',[("export const BU={uN:{value:0},uW:{value:0}};","export const BU={uN:{value:0},uW:{value:0},uE:{value:0}};"),("uniform float uN;","uniform float uN;uniform float uE;"),("be*=1.-.22*smoothstep(.6,.75,o_n(vec2(p.x*1.4,p.y*.12)));}","be*=1.-.22*smoothstep(.6,.75,o_n(vec2(p.x*1.4,p.y*.12)));}if(uE>.5){be=vec3(.36,.255,.165)*(.7+.55*o_f(p*.23))*(.9+.2*o_n(p*11.));be*=1.-.28*smoothstep(.5,.7,o_n(vec2(p.x*.8,p.y*2.6)));}")])
N('r3.js',[("BU.uN.value=","BU.uE.value=OFFEN.an&&OFFEN.W.erde?1:0;BU.uN.value=")])
# Motocross (28.12.2026): Fahrer sitzt richtig auf dem Töff (Hände am Lenker, Füsse auf den Rasten), Helm, Stiefel; Einstellungen Antrieb und Gas
N('mensch.js',[(" let an_=-1;const kleid=k=>{",r""" const stiefel=[0,1].map(()=>{const b=new T.Group(),m=M('#20242a'),f=new T.Mesh(new T.CapsuleGeometry(.058,.17,6,10),m),sch=new T.Mesh(new T.CapsuleGeometry(.068,.2,6,10),m);f.rotation.z=Math.PI/2;f.position.set(.06,-.085,0);sch.position.set(-.02,.06,0);f.castShadow=sch.castShadow=true;b.add(f);b.add(sch);b.visible=false;g.add(b);return b});
 // Motocross: Hüfte über der Sitzbank (sitzend) oder darüber (stehend), Oberkörper nach vorn, Ellbogen hoch. Superman: Körper gestreckt hinter dem Lenker. Nac-Nac: ein Bein hinten über das Heck
 function poseMoto(o){const st=o.steh,su=o.sup,na=o.nac,w=o.whip||0;LUFT.k=o.wind||0;LUFT.t=o.t;const gm=o.gL.clone().add(o.gR).multiplyScalar(.5),H=o.sitz.clone().add(V(-.04+.13*st,.1+.2*st,0));
  if(su>0)H.lerp(gm.clone().add(V(-.86,.1,0)),su);if(na)H.add(V(.03*Math.abs(na),.12*Math.abs(na),.05*na));
  const gv=o.gR.clone().sub(o.gL),tw=Math.atan2(gv.x,gv.z)*.6,lean=o.lz!==undefined?-o.lz:-(.5+.2*st+.78*su);q.setFromEuler(E.set(-w*.12,tw,lean,'YXZ'));const an=(x,y,z)=>V(x,y,z).applyQuaternion(q).add(H),quer=Z1.clone().applyQuaternion(q);
  rumpf(an(0,-.1,0),an(-.035,.26,0),an(.015,.6,0),quer);becken.position.copy(H);becken.quaternion.setFromEuler(E.set(0,tw*.35,lean*.4));ruecken.position.copy(H);ruecken.quaternion.copy(q);
  for(const [leg,z,peg,bt] of [[bF,-1,o.pL,stiefel[0]],[bB,1,o.pR,stiefel[1]]]){const a=H.clone().add(V(0,-.03,.1*z)),b=peg.clone().add(V(-.03,.14,0));let fr=0;
   if(su>0){b.lerp(H.clone().add(V(-.84,-.04,.14*z)),su);fr=su}
   if(na&&Math.sign(na)===z){const k=Math.abs(na);b.lerp(o.heck.clone().add(V(-.12,.12,-z*.3)),k);fr=Math.max(fr,k)}
   const m=gelenk(a,b,V(1,.3,.3*z),.9);leg(a,m,b,V(0,.12*z,1).normalize());bt.position.copy(b);bt.rotation.set(0,0,-1.3*fr)}
  for(const [arm,h,z,b0] of [[aF,hF,-1,o.gL],[aB,hB,1,o.gR]]){const a=an(0,.47,.185*z),b=b0.clone().add(V(-.01,.03,0)),m=gelenk(a,b,V(-.25,.4,.9*z),.66);arm(a,m,b,V(.3,1,0).normalize());h.position.copy(b);h.quaternion.setFromUnitVectors(V(0,-1,0),b.clone().sub(m).normalize())}
  griff.visible=false;kopf.position.copy(an(.045,.775,0));kopf.quaternion.setFromEuler(E.set(0,tw*.5,-.1-.18*su,'YXZ'))}
 let an_=-1;const kleid=k=>{"""),(" return{g:g,pose:pose,brett:brett,wake,surf,griff,kleid}}"," return{g:g,pose:pose,poseMoto,stiefel,brett:brett,wake,surf,griff,kleid}}")])
N('r3.js',[("P.mensch.kleid(gWA?2:gSK?1:0)","P.mensch.kleid(OFFEN.an&&OFFEN.W.mx?0:gWA?2:gSK?1:0)")])
N('mensch.js',[("helm.push(a,r,st,s2);kleider.push(k=>{for(const o of helm)o.visible=k===2;mz.visible=um.visible=lb.visible=k!==2})}","helm.push(a,r,st,s2);kleider.push(k=>{for(const o of helm)o.visible=k===2;mz.visible=um.visible=lb.visible=k!==2});g.userData.helm=an=>{const h=an||an_===2;for(const o of helm)o.visible=h;mz.visible=um.visible=lb.visible=!h}}"),(" return{g:g,pose:pose,poseMoto,stiefel,"," return{g:g,pose:pose,poseMoto,stiefel,helmAuf:an=>g.userData.helm(an),")])
N('index.html',[(" fang:{l:'Rail fängt',"," mxan:{l:'Motocross: Antrieb',v:[['Benzin',0],['Elektro',1]]},\n mxgas:{l:'Motocross: Gas',v:[['von selbst',0],['nach hinten lehnen',1]]},\n fang:{l:'Rail fängt',"),("['Steuerung',['winch','hand',","['Steuerung',['winch','hand','mxan','mxgas',"),("const DESC={","const DESC={mxan:'Welcher Töff in der Kiesgrube und in der Waldrunde steht: der Zweitakter mit Auspuff oder der leise Elektro-Crosser. Fahren tun beide gleich, nur Bild und Ton sind anders.',mxgas:'Von selbst: die Maschine zieht immer, nach vorn lehnen bremst. Nach hinten lehnen: Gas gibt es nur, solange du dich nach hinten lehnst, sonst rollt der Töff aus.',")])
N('index.html',[(" fang:{l:'Rail fängt',"," anschl:{l:'Daumen am Anschlag dreht bis',v:[['quer: 90 Grad',90],['fein: 45 Grad',45],['halbe Drehung: 180 Grad',180],['ganze Drehung',360],['aus',0]]},\n fang:{l:'Rail fängt',"),("['Steuerung',['winch','hand',","['Steuerung',['winch','hand','anschl',"),("const DESC={","const DESC={anschl:'In der Hand: Wer den Stick eine halbe Sekunde ganz zur Seite hält, dreht das Brett weiter, bis zu diesem Winkel. Loslassen stellt es zurück. Quer gestellt bremst, auf dem Wasser fast bis zum Stillstand.',")])
N('karte.js',[("q=Math.min(2,window.devicePixelRatio||1);KARTEN.w=br;","q=Math.min(2,window.devicePixelRatio||1,2600/Math.max(br,ho));KARTEN.w=br;"),("nx=Math.round(br/2),ny=Math.round(ho/2)","nx=Math.round(br/2/KARTEN.gr),ny=Math.round(ho/2/KARTEN.gr)"),("const c=$('kc'),br=Math.min(1100,W-40),ho=Math.max(130,Math.min(260,H-190)),","const c=$('kc');let br=Math.min(1100,W-40),ho=Math.max(130,Math.min(260,H-190));KARTEN.gr=1;if(OFFEN.an){const v=2*BERG.rand/BERG.len,z=KARTEN.z||1;br=Math.min(W-24,(H-128)/v);ho=br*v;br*=z;ho*=z;KARTEN.gr=z}const "),("function miniKarte(k){","function miniKarte(k){if(OFFEN.an)return offenRadar(k);"),("function bergBand(k){","function bergBand(k){if(OFFEN.an)return;"),("function kompassZiel(s){","function kompassZiel(s){if(OFFEN.an)return null;"),("function kompass(k){","function kompass(k){if(OFFEN.an)return;"),
 ("function karteZeichnen(){","function karteZeichnen(){if(!OFFEN.an||OFFEN.re)return karteZeichnen0();const s=typeof S!=='undefined'&&S&&S.offen?S:null,x=s&&s.x,d=s&&s.d;if(s){s.x=OFFEN.px;s.d=OFFEN.pd}try{OFFEN.real(karteZeichnen0);offenKarteZu()}finally{if(s){s.x=x;s.d=d}}}\nfunction karteZeichnen0(){")])
# Runde 42: Regler mit mehr Stufen, Fahrgefühl, Einmitten nullt auch die Neigung
N('index.html',[
 ("['grob, viel kippen',22]]}","['grob, viel kippen',22],['etwas feiner',11.5],['etwas gröber',17],['sehr grob',30]]}"),
 ("['träge',5],['sehr träge',2.5]]}","['träge',5],['sehr träge',2.5],['etwas direkter',20],['etwas träger',8]]}"),
 ("['unempfindlich',1.6],['sehr unempfindlich',2.4]]","['unempfindlich',1.6],['sehr unempfindlich',2.4],['etwas empfindlicher',.8],['etwas unempfindlicher',1.25]]"),
 ("['stark',.8],['sehr stark',.45],['aus',1e9]]}","['stark',.8],['sehr stark',.45],['aus',1e9],['etwas stärker',1.1],['schwach',2.2]]}"),
 ("['sehr stark',1.65],['leicht: sehr lange Flüge',.85]]}","['sehr stark',1.65],['leicht: sehr lange Flüge',.85],['etwas stärker',1.28],['etwas leichter',1.08]]}"),
 ("['sportlich',1.2],['Vollgas',1.65],['gemütlich',.8]]}","['sportlich',1.2],['Vollgas',1.65],['gemütlich',.8],['ruhig',1],['zügig',1.4],['sehr gemütlich',.65]]}"),
 ("v:[['normal',1],['stark',1.6],['sehr stark',2.2],['schwach',.55]]}","v:[['normal',1],['stark',1.6],['sehr stark',2.2],['schwach',.55],['etwas stärker',1.3],['etwas schwächer',.8]]}"),
 (" fang:{l:'Rail fängt',"," gef:{l:'Fahrgefühl',v:[['weich',.7],['sehr weich',.5],['mittel',.85],['direkt (wie bisher)',1]]},\n fang:{l:'Rail fängt',"),
 ("['Steuerung',['winch','hand',","['Steuerung',['gef','winch','hand',"),
 ("const DESC={","const DESC={gef:'Wie weich der Fahrer auf dein Kippen antwortet. Weich glättet kleine Wackler und zieht die Bögen runder, direkt folgt jeder Bewegung sofort.',"),
 ("function onOri(e){\n bet=e.beta||0;gam=e.gamma||0;","let betR=0,gamR=0,NB=0,NG=0;\n// Einmitten nullt auch die Neigung: die Lage des Bretts in diesem Moment gilt als gerade (Nero 28.12.)\nfunction nullen(){if(!CFG.hand&&Math.abs(betR)<35&&Math.abs(gamR)<35){NB=betR;NG=gamR;bet=0;gam=0;tiltSm=0}}\nfunction onOri(e){\n betR=e.beta||0;gamR=e.gamma||0;bet=betR-NB;gam=gamR-NG;"),
 ("$('recal').onclick=()=>{calibrate();","$('recal').onclick=()=>{nullen();calibrate();"),
 ("id=\"recal\">Neu ausrichten</button>","id=\"recal\">Einmitten und nullen</button>")])
N('spiel.js',[("tiltSm+=(raw-tiltSm)*Math.min(1,dt*CFG.lag);","tiltSm+=(raw-tiltSm)*Math.min(1,dt*CFG.lag*(CFG.gef||.7));"),
 ("(auf?FR().auf:FR().ab)*(s.quer||1)));","(auf?FR().auf:FR().ab)*(s.quer||1)*(.4+.6*(CFG.gef||.7))));"),
 (" s.lean+=(tilt-s.lean)*Math.min(1,dt*8);"," s.lean+=(tilt-s.lean)*Math.min(1,dt*8*(CFG.gef||.7));")])
# Runde 43: Kamera-Erkennung als Einstellung
N('index.html',[(" fang:{l:'Rail fängt',"," grip:{l:'Grip',v:[['normal',1],['viel',1.3],['sehr viel',1.7],['wenig',.75],['ohne Grenze (wie bisher)',99]]},\n fang:{l:'Rail fängt',"),
 ("const DESC={","const DESC={grip:'Wie viel Seitenkraft Belag und Kante halten. Fährst du schneller in die Kurve, als der Grip hält, rutscht er: der Bogen wird weiter und er verliert Tempo. Auf Asphalt und präparierter Piste hält es besser als auf Pflaster oder im Tiefschnee.',"),
 ("['Steuerung',['gef',","['Steuerung',['gef','grip',")])
N('index.html',[(" fang:{l:'Rail fängt',"," kam:{l:'Kamera-Erkennung',v:[['aus',0],['an: Grabs, Pushen, Pumpen',1],['an, mit Anzeige',2]]},kame:{l:'Kamera: Empfindlichkeit',v:[['normal',1],['empfindlich',.85],['sehr empfindlich',.72],['unempfindlich',1.2]]},\n fang:{l:'Rail fängt',"),
 ("['Steuerung',['gef',","['Steuerung',['kam','kame','gef',"),
 ("const DESC={","const DESC={kam:'Versuch: Das Handy liegt auf dem Brett, die Frontkamera schaut dich an. Greifst du ans Brett, macht der Fahrer den Grab. Geht ein Fuss weit hinaus, pusht er. Gehst du tief, pumpt er. Beim Gleitschirm ziehen die Hände die Bremsen. Mit Anzeige steht unten, was die Kamera gerade erkennt. Das Bild bleibt auf dem Handy. Körperpunkte: MediaPipe (Google, Apache 2.0).',")])
# Runde 45: die Arme der Figur folgen der Kamera
N('r3.js',[('(onSnow?syw*(.1*Math.abs(syw)+.24*(1-S.brk)):0)','(onSnow?syw*(.1*Math.abs(syw)+.24*(1-S.brk)+.2*(window.QBL||0)):0)')]) # quer buttern: er lehnt sich hangwärts
N('mensch.js',[("for(const [arm,h,z,b] of [[aF,hF,-1,zF],[aB,hB,1,zB]]){","const KA=(z,b)=>{const K=typeof KAM!=='undefined'&&typeof CFG!=='undefined'&&CFG.kam&&kamArm(z<0?0:1);return K?b.clone().lerp(an(K[1],.47-K[2],.185*z+(z<0?-1:1)*0-K[0]*1),.95*K[3]):b};for(const [arm,h,z,b] of [[aF,hF,-1,KA(-1,zF)],[aB,hB,1,KA(1,zB)]]){")])
# Runde 46: Brettphysik in den offenen Welten (Schnee und Skate): Hangkraft g·sin, Gleit- bzw. Rollreibung, Luftwiderstand. Bergauf verliert er so viel Tempo, wie er bergab gewinnt (Energie stimmt)
N('spiel.js',[("if(!s.air&&!s.grind)s.v=klem(s.v+(A*klem(g0,-.25,.75)-A*(SK?s.hover?.17:.19:.28)*(s.v*s.v)/(vT*vT)*(1+.1*ae*(1-pr)))*dt,OFFEN.an?OFFEN.vmin():5.5,vT*1.5);",
 "if(!s.air&&!s.grind){if(OFFEN.an&&!WA()&&!OFFEN.W.mx&&CFG.phys!==0){const gg=klem(g0,-1.5,1.5),cs=1/Math.sqrt(1+gg*gg),m0=SK?.03:.05,mu=(m0+(SK?.05:.07)*(1-pr))*(1+1.5*ae),r0=SK?.19:.28,cd=9.81*(r0-m0)/Math.sqrt(1+r0*r0)/(vT*vT);s.v=klem(s.v+(9.81*gg*cs*FR().zug-mu*9.81*cs-cd*s.v*s.v)*dt,OFFEN.vmin(),vT*1.9)}\n  else s.v=klem(s.v+(A*klem(g0,-.25,.75)-A*(SK?s.hover?.17:.19:.28)*(s.v*s.v)/(vT*vT)*(1+.1*ae*(1-pr)))*dt,OFFEN.an?OFFEN.vmin():5.5,vT*1.5)}")])
N('index.html',[(" fang:{l:'Rail fängt',"," phys:{l:'Brettphysik',v:[['echt: Hangkraft und Reibung',1],['wie bisher',0]]},\n fang:{l:'Rail fängt',"),
 ("['Steuerung',['kam',","['Steuerung',['phys','kam',"),
 ("const DESC={","const DESC={phys:'Echt: Bergab zieht die Hangkraft, bergauf bremst sie gleich stark, dazu Gleitreibung auf Schnee, Rollreibung auf Asphalt und Luftwiderstand. Im Tiefschnee und auf Pflaster bremst es mehr, auf der Kante im Bogen auch. Gilt in den offenen Welten für Snowboard und Skateboard.',")])
# Runde 48: Gleitschirm-Einstellungen
N('index.html',[(" fang:{l:'Rail fängt',"," flh:{l:'Gleitschirm: Flughilfe',v:[['an',1],['aus',0]]},klap:{l:'Gleitschirm: Klapper',v:[['selten',1],['oft',3],['aus',0]]},fd:{l:'Gleitschirm: schnell doppelt klatschen',v:['Looping','SAT','Helikopter','Wingover','Misty Flip','Tumbling'].map(q=>[q,q])},ft:{l:'Gleitschirm: schnell dreifach klatschen',v:['Tumbling','Helikopter','SAT','Looping','Misty Flip','Wingover'].map(q=>[q,q])},\n fang:{l:'Rail fängt',"),
 ("['Springen',['grav',","['Gleitschirm',['flh','klap','fd','ft']],['Springen',['grav',"),
 ("const DESC={","const DESC={flh:'Zeigt unter der Karte, auf welcher Seite es besser steigt, wo die nächste Thermik steht und ob die Höhe bis zum Landeplatz reicht.',klap:'Am Rand starker Thermik klappt manchmal eine Seite des Schirms ein. Lehn dich dagegen, dann öffnet er schneller.',")])
# Runde 55: Push-Knopf der Hand-Steuerung gibt es in den offenen Welten nur noch, wenn er langsam genug ist (FUSS in offen.js)
N('parks.js',[("typeof SB==='function'&&SB()?'block':'none'","typeof SB==='function'&&SB()&&!FUSS.sport()?'block':'none'")])
N('index.html',[(" fang:{l:'Rail fängt',"," kdreh:{l:'Lenken durch Drehen',v:[['normal',1],['wenig',.6],['viel',1.5],['aus',0]]},blim:{l:'Butter ab Winkel',v:[['58 Grad',58],['45 Grad',45],['50 Grad',50],['65 Grad',65],['75 Grad',75]]},kams:{l:'Mit der Kamera absteigen',v:[['an',1],['aus',0]]},kamb:{l:'Kamerafenster',v:[['wie die Karte',1],['gross',2],['aus',0]]},\n roll:{l:'Von selbst rollen',v:[['nur ohne Push-Knopf',0],['immer',1],['nie',2]]},\n fang:{l:'Rail fängt',"),("'phys','kam',","'phys','roll','kdreh','blim','kam','kams','kamb',"),
 ("const DESC={","const DESC={kdreh:'Wie stark er abbiegt, wenn du das Brett drehst, ohne zu kippen. Gilt in den offenen Welten.',blim:'Bis zu diesem Winkel lenkt Drehen. Drehst du bei Tempo weiter, geht er in den Butter (Skateboard: Powerslide, Welle: Tail Slide).',kams:'Stehst du im Spiel still und steigst neben das Brett, steigt auch der Fahrer ab und läuft. Kippen und Drehen bleiben dabei immer aktiv. Braucht die Kamera-Erkennung. Absteigen geht auch über die Pause.',kamb:'Zeigt neben der Karte, was die Kamera sieht, mit dem erkannten Skelett. Antippen klappt es ein und aus. Voller Balken heisst: Bewegung erkannt.',roll:'Im Flachen (offene Welten, Skate und Snowboard). Mit Knopf, Tastatur oder Kamera pushst du selbst; auf dem Brett ohne Kamera rollt er von selbst an.',")])
N('mensch.js',[(" return{g,setz}}"," return{g,setz,schuhe}}"),("s2.rotation.y=Math.PI/2;s2.scale.set(1,1.03,1.4)}}","s2.rotation.y=Math.PI/2;s2.scale.set(1,1.03,1.4);(brett.userData.sh=brett.userData.sh||[]).push(b.children.filter(o=>o.material===schuh||o.material===sohle))}}")])
# Runde 56: mit einem Fuss am Boden kein Press und kein Whip
N('index.html',[("function pressDeg(){\n","function pressDeg(){\n if(EINF())return 0;\n")])
N('sinn.js',[("function sinnMot(e,t){","function sinnMot(e,t){brettMot(e,t);if(STILL()){SI.roll=SI.dreh=null;SI.frei=0;SI.tm=t;return}")])
N('spiel.js',[("if(ae>8)s.x-=s.side*Math.sin((ae-8)*.019)*CFG.dir*5.1*dt","if(ae>8&&!s.bt)s.x-=s.side*Math.sin((ae-8)*.019)*CFG.dir*5.1*(OFFEN.an&&!WA()&&!CFG.hand?.25:1)*dt")])
N('spiel.js',[("function whipDeg(){","function whipDeg(){if(EINF())return 0;")])
N('karte.js',[("m=h/(VOR+HINT),halb=w/2/m,","m=(window.RADAR=[x0,y0,w,performance.now()],h/(VOR+HINT)),halb=w/2/m,")])
# Runde 54: im Foto-Modus schliesst eine zweite, nach hinten gedrehte Bergkette den Kreis (beim Fahren schaut man immer nach vorn)
N('r3.js',[("P.rgS.visible=false;scene.add(P.rgS);","P.rgS.visible=false;scene.add(P.rgS);P.rgF=[P.rg,P.rgS].map(g=>{const h=new T.Group();for(const m of g.children){const c=m.clone();c.frustumCulled=false;h.add(c)}h.rotation.y=Math.PI;h.visible=false;g.add(h);return h});")])
N('r3.js',[("f.z+F.r*Math.cos(F.a)*ce);cam.lookAt(f.x,f.y+1,f.z)}","f.z+F.r*Math.cos(F.a)*ce);if(OFFEN.an)cam.position.y=Math.max(cam.position.y,bergY(cam.position.x,-cam.position.z)+.5);cam.lookAt(f.x,f.y+1,f.z)}")])
# Runde 53: Schneeoberfläche in den offenen Welten (uS), Licht der Strassenlampen
N('r3.js',[("SU={uGl:{value:snowGl},uN:{value:0}};","SU={uGl:{value:snowGl},uN:{value:0},uS:{value:0}};"),
 ("uniform vec3 uGl;uniform float uN;","uniform vec3 uGl;uniform float uN;uniform float uS;"),
 ("float pw(vec2 p){return vn(p*vec2(.55,.32))*.62+vn(p*vec2(1.7,.9)+7.)*.26;}`)","""float pw(vec2 p){return vn(p*vec2(.55,.32))*.62+vn(p*vec2(1.7,.9)+7.)*.26;}
// Runde 53. spur: zwei Skispuren je Bahn von w Metern, als Schlangenlinie. riff: vom Wind gefräste Rippen im Tiefschnee
float spur(vec2 p,float w,float s){float k=floor(p.x/w),r=h21(vec2(k,s)),a=(p.x/w-k-.5)*w-sin(p.y*(.16+.2*r)+r*40.)*w*.27;float an=smoothstep(.35,.6,vn(vec2(k*3.7+s,p.y*.013+r*9.)));float b=fwidth(p.x)+fwidth(p.y)*.3+.02;return an*(1.-smoothstep(.05,.05+b,abs(abs(a)-.16)));}
float riff(vec2 p){vec2 q=vec2(p.x*.42+p.y*.16,p.y*1.15-p.x*.3);q.y+=vn(q*vec2(.8,.35))*2.4;float a=abs(fract(q.y*.5+vn(q*.6)*.7)-.5)*2.;return a*a*vn(p*.21+5.);}`)"""),
 ("float sR=smoothstep(.74,.6,vSt","""if(uS>.5){float na=1.-smoothstep(25.,95.,sD),fe=1.-smoothstep(120.,420.,sD);vec3 c=diffuseColor.rgb;
 float gw=vn(vSn*.021)*.6+vn(vSn*.057+3.)*.4;c*=mix(vec3(.87,.915,.985),vec3(.985,.98,.965),smoothstep(.3,.7,gw));
 {float b=vSn.x/5.2,k=floor(b),f=fract(b);c*=1.-sG*fe*(.035*mod(k,2.)+.13*(1.-smoothstep(.01,.03+fwidth(vSn.x)*.3,min(f,1.-f)))*(1.-smoothstep(.2,.9,fwidth(vSn.x))));}
 if(na>.01)c*=1.-na*(.2*sG*max(spur(vSn,3.1,1.),spur(vSn.xy+vec2(1.3,0.),4.7,2.))+.24*(1.-sG)*spur(vSn,17.,3.));
 if(na>.01&&sG<.95)c*=mix(vec3(1.),vec3(.8,.87,.97),(1.-sG)*na*.55*smoothstep(.45,.9,riff(vSn)));diffuseColor.rgb=c;}
float sR=smoothstep(.74,.6,vSt"""),
 ("float sR=smoothstep(.74,.6,vSt+.1*(vn(vSn*vec2(.7,.25))-.5));vec3 rk=mix(vec3(.17,.19,.25),vec3(.34,.36,.43),vn(vSn*vec2(.9,.35))*.6+vn(vSn*vec2(3.1,1.3))*.4);",
  "float rA=vn(vSn*.09)*.5+vn(vSn*.31)*.3+vn(vSn*1.3)*.2,rB=abs(vn(vSn*.23+4.)*2.-1.),rC=vn(vSn*3.7),rD=vn(vSn*11.);float sR=vSt>.86?0.:smoothstep(-.015,.035,.735-vSt+(rA-.55)*.42-(1.-rB)*.05+(rC-.5)*.05);vec3 rk=mix(vec3(.2,.195,.21),vec3(.47,.43,.39),vn(vec2(vSn.x*.16+vSn.y*.09+rA*3.,vSt*46.))*.7+.3*rC)*(.58+.42*rB+.3*(rD-.5));"),
 ("normal=normalize(normal+ax*gx+az*gz);}`)","""if(uS>.5){float nk=1.-smoothstep(18.,60.,sD);if(nk>.02){float e3=.05;
 if(sG<.95){float r0=riff(vSn);gx-=(riff(vSn+vec2(e3,0.))-r0)/e3*.17*nk*(1.-sG);gz-=(riff(vSn+vec2(0.,e3))-r0)/e3*.17*nk*(1.-sG);}
 float t0=max(spur(vSn,3.1,1.),spur(vSn+vec2(1.3,0.),4.7,2.))*sG+spur(vSn,17.,3.)*(1.-sG)*1.6,t1=max(spur(vSn+vec2(.04,0.),3.1,1.),spur(vSn+vec2(1.34,0.),4.7,2.))*sG+spur(vSn+vec2(.04,0.),17.,3.)*(1.-sG)*1.6;gx+=clamp((t1-t0)*.5,-.4,.4)*nk;gx+=cos(vSn.x*15.)*.16*fa*sG;}}
normal=normalize(normal+ax*gx+az*gz);}`)""")])
# Runde 52: Tastatur. Die alten Tasten (nur Pfeile, Leertaste, P) übernimmt KB in offen.js
N('index.html',[("addEventListener('keydown',e=>{if(e.key==='ArrowLeft')keyTilt=-1;else if(e.key==='ArrowRight')keyTilt=1;else if(e.key===' ')clap();else if(e.key==='Escape'||e.key==='p')pause()});",""),
 ("addEventListener('keyup',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight')keyTilt=0});",""),
 ("$('helpback').onclick=$('statback').onclick=$('spotback').onclick=()=>show('menu');","$('statback').onclick=$('spotback').onclick=()=>show('menu');$('helpback').onclick=()=>show(mode==='pause'?'pausem':'menu');")])
N('parks.js',[("const an=typeof CFG!=='undefined'&&CFG.hand>0&&typeof mode","const an=typeof CFG!=='undefined'&&CFG.hand>0&&!KB.an&&typeof mode")])
for _m in ('wohnblock','ladenhaus','altbau','hochhaus','auto','lieferwagen','bank','kuebel','velos','haltestelle','saeule','bergstation','liftstation','rundhaus','holzhaus','liftmast','maiensaess','pistenfahrzeug','schneekanone','skistaender','schirmtisch'):shutil.copy(E+_m+'.glb',P+_m+'.glb')
# Feineres Pflaster nur in den offenen Welten (uP), die alten Welten bleiben genau gleich
N('optik.js',[("vec2 c=p/vec2(.42,.26);c.x+=step(1.,mod(c.y,2.))*.5;vec2 cf=","vec2 pz=uP>.5?vec2(.24,.15):vec2(.42,.26);vec2 c=p/pz;c.x+=step(1.,mod(c.y,2.))*.5;vec2 cf="),
 ("(1.-smoothstep(.15,.55,fwidth(c.x)+fwidth(p.y/.26)))","(1.-smoothstep(uP>.5?.08:.15,uP>.5?.36:.55,fwidth(c.x)+fwidth(p.y/pz.y)))"),
 ("pf*=1.-.55*fu*na;","pf*=1.-(uP>.5?.34:.55)*fu*na;if(uP>.5){pf=mix(pf,pf*vec3(.82,.84,.9),smoothstep(.52,.66,o_f(p*.09+3.))*.7);vec2 pl=abs(fract(p/6.)-.5);float ba=smoothstep(.462,.47,max(pl.x,pl.y));pf=mix(pf,vec3(.47,.46,.44)*(.85+.25*o_n(p*3.)),ba*.8*mi);}"),
 ("{vec2 c=p/vec2(.42,.26);c.x+=step(1.,mod(c.y,2.))*.5;vec2 f=abs(fract(c)-.5);h+=b.z*(.028*(1.-smoothstep(.36,.5,max(f.x,f.y)))+.01*o_h(floor(c)));}","{vec2 c=p/(uP>.5?vec2(.24,.15):vec2(.42,.26));c.x+=step(1.,mod(c.y,2.))*.5;vec2 f=abs(fract(c)-.5);h+=b.z*(uP>.5?.33:1.)*(.028*(1.-smoothstep(.36,.5,max(f.x,f.y)))+.01*o_h(floor(c)));}"),
 ("uE:{value:0}};","uE:{value:0},uP:{value:0}};"),("uniform float uE;","uniform float uE;uniform float uP;")])
# Relief von Pflaster und Gras nur dort, wo ein Bildpunkt kleiner ist als der Stein; sonst flimmern gepunktete Linien
N('optik.js',[("+`\nfloat hoch(vec2 p,vec4 b,float na){float h=0.;","+`\nfloat hoch(vec2 p,vec4 b,float na){float h=0.,fw=fwidth(vQ.x)+fwidth(vQ.y),fs=uP>.5?1.-smoothstep(.02,.07,fw):1.,fg=uP>.5?1.-smoothstep(.02,.09,fw):1.;"),
 ("h+=b.z*(uP>.5?.33:1.)*(.028","h+=b.z*fs*(uP>.5?.33:1.)*(.028"),
 ("h+=b.x*(o_n(p*7.)*.09+o_n(p*21.)*.05);","h+=b.x*fg*(o_n(p*7.)*.09+o_n(p*21.)*.05);")])
N('berg.js',[("return -PIPE.tief*e*(1-Math.pow(t,2.1))}","return -PIPE.tief*e*(1-(PIPE.vt?(1-Math.sqrt(1-.97*t*t))/.8268:Math.pow(t,2.1)))}")]) # vt: Wand wie ein Viertelkreis, oben fast senkrecht
N('r3.js',[("rn.toneMappingExposure=SK?1:.88;","rn.toneMappingExposure=SK?WA()?1:.9:.86;")])
# Runde 65: ferne Laubbäume mit unregelmässiger, breiter Krone statt Kugel am Stiel
N('stadtbild.js',[("for(const k of [[0,4.4,0,1.75],[.7,3.7,.4,1.2],[-.6,3.9,-.5,1.25]]){const s=new T.IcosahedronGeometry(k[3],1);s.translate(k[0],k[1],k[2]);s.deleteAttribute('uv');G.push(s)}const c=new T.CylinderGeometry(.14,.2,3,5)","for(const k of [[.1,4.7,0,1.7,1],[-.75,3.6,.35,1.35,1],[.95,3.5,-.4,1.15,0],[.2,3.1,.95,1.05,0],[-.3,5.7,-.5,.95,0],[.1,3,-1,1,0]]){const s=new T.IcosahedronGeometry(k[3],k[4]),po=s.attributes.position;for(let i=0;i<po.count;i++){const a=po.getX(i),b=po.getY(i),c=po.getZ(i),h=Math.sin(a*7.3+k[0]*9)*Math.cos(b*6.1+k[2]*5)*Math.sin(c*8.7+k[1]),f=1+.3*h;po.setXYZ(i,a*f*1.08,b*f*.88,c*f*1.08)}s.computeVertexNormals();s.translate(k[0],k[1],k[2]);s.deleteAttribute('uv');G.push(s)}const c=new T.CylinderGeometry(.12,.2,3,5)")])
# Runde 65: Einstellung «Ausgleich»
N('index.html',[(" kdreh:{l:'Lenken durch Drehen'"," ausg:{l:'Ausgleich für den Körper',v:[['normal',1],['stark',2],['aus',0]]},qst:{l:'Stand bei Gleitschirm und Motocross',v:[['quer zum Fernseher',1],['längs',0]]},kdreh:{l:'Lenken durch Drehen'"),("'phys','roll','kdreh'","'phys','ausg','qst','roll','kdreh'"),("const DESC={kdreh:","const DESC={qst:'Quer: Du schaust geradeaus auf den Bildschirm und wiegst dich nach links und rechts. Zehen ist vorn, Fersen ist hinten. Beim Motocross in der Töffhaltung: Knie gebeugt, Oberkörper vor, Arme wie am Lenker.',ausg:'Das Spiel stellt sich auf dich ein: Liegt das Brett in Ruhe auf der Nose oder dem Tail, zählt das nicht als Druck. Kippst du wenig, lenkt wenig schon voll. Bleibt das Brett nach dem Drehen schräg, wird das die neue Mitte.',kdreh:"),("mxgas:{l:'Motocross: Gas',v:[['von selbst',0],['nach hinten lehnen',1]]}","mxgas:{l:'Motocross: Gas',v:[['von selbst',0],['nach vorn lehnen',1]]}")])
# Runde 66: eigener Rider (Gesicht aus Selfie, Farben, Brettform)
N('mensch.js',[
 (" const kleider=[];"," const kleider=[],stilF=[];"),
 ("kleider.push(k=>{kl=k;ca.array.set(F[k]);ca.needsUpdate=true});","kleider.push(k=>{kl=k;ca.array.set(F[k]);ca.needsUpdate=true});stilF.push(()=>{for(const q of [0,1,2])for(let i=0;i<=N;i++)for(let k=0;k<=K;k++){const t=i/N,w=k/K*6.2832,e=col(t,w,q),o=(i*(K+1)+k)*3,sh=.92+.08*Math.sin(t*31+Math.cos(w*2)*2.2);F[q][o]=e.r*sh;F[q][o+1]=e.g*sh;F[q][o+2]=e.b*sh}ca.array.set(F[kl]);ca.needsUpdate=true});"),
 ("kleider.push(k=>{for(const o of schnee)o.visible=!k;for(const o of strasse)o.visible=!!k});","kleider.push(k=>{for(const o of schnee)o.visible=!k;for(const o of strasse)o.visible=!!k});g.userData.ko={kopf,sch,tuch,kr,bd,gl,ra,nase,nk,mz,um,lb,strasse,ohr:strasse.slice(-2)};"),
 ("muetze.color.set(k?'#c98a1e':'#a33a2a')};kleid(0);","muetze.color.set(k?'#c98a1e':'#a33a2a');if(g.userData.nachKleid)g.userData.nachKleid(k)};kleid(0);"),
 ("griff,kleid}}","griff,kleid,stil:{stilF,kleid:()=>an_,haut,haar,muetze,glas,beckM,hood:()=>ruecken.children[0],f:{JA,JB,JC,HO,HO2,PA,PB,PC,HJ,HJ2,NA,WV,WV2,WS,HA}}}}"),
])
# Runde 67 (Nero 29.12., 14:32 «zu breit … auf allen Boardsportarten einen natürlichen Stand»): Standbreite wie beim echten Fahren, rund 32 % der Körpergrösse; Knie zeigen über die Füsse statt nach aussen. Welle: vorderer Fuss vor der Mitte, hinterer über den Finnen
N('mensch.js',[
 ("for(const z of [-.44,.44]){const b=new T.Group();b.position.set(0,.075,z);b.rotation.y=z<0?.26:-.1;","for(const z of [-.34,.34]){const b=new T.Group();b.position.set(0,.075,z);b.rotation.y=z<0?.26:-.12;"),
 ("for(const z of [-.44,.44]){const b=new T.Group();b.name='bindung';b.position.set(0,","for(const z of [-.35,.35]){const b=new T.Group();b.name='bindung';b.position.set(0,"),
 ("for(const z of [-.44,.44]){const b=new T.Group();b.name='bindung';b.position.set(.01,","for(const z of [-.24,.38]){const b=new T.Group();b.name='bindung';b.position.set(.01,"),
 (" function pose(o){"," // Standbreite je Sport [vorn, hinten]\n const STAND_=st=>st.brett?[.27,.31]:an_===2?(surf.visible?[.24,.38]:[.35,.35]):[.34,.34];\n function pose(o){"),
 ("(st.brett?.35:.44)*z),m=gelenk(a,b,V(1,.12,.42*z),.9)","STAND_(st)[z<0?0:1]*z),m=gelenk(a,b,V(1,.12,.24*z),.9)"),
 ("-prs*.3);q.setFromEuler(E.set(sd,tw,lean,'YXZ'));","-prs*.3+(f?0:(STAND_(st)[1]-STAND_(st)[0])/2));q.setFromEuler(E.set(sd,tw,lean,'YXZ'));"),
 ("(hov?-.012:0),z*.35)","(hov?-.012:0),z<0?-.27:.31)"),
])
# Runde 65: Bäume in verschiedenen Tönen, eigene Bergkette je Welt, Wasserspur mit zwei Schaumrändern statt Band, Boden der Skate-Welten mit Bodenbildern, Rissen und Flicken
N('r3.js',[
 ("d4.updateMatrix();im.setMatrixAt(i,d4.matrix)});","d4.updateMatrix();im.setMatrixAt(i,d4.matrix);const v=ih(o.i*3+7,5),w=ih(o.i*5+1,9);im.setColorAt(i,SK?TON.setRGB(.8+.5*v,.84+.3*w,.7+.35*v*w):TON.setRGB(.86+.2*v,.88+.18*w,.9+.16*v))});"),
 ("const NTR=260","const TON=new T.Color();const NTR=260"),
 ("function weltNeu(){spalten();","function weltNeu(){spalten();bergeNeu();"),
 ("C[c+3]=j<2||j>3?0:al;","C[c+3]=w&&WA()?(j===0||j===5?0:j===1||j===4?Math.min(1,al*2.6):al*.75):j<2||j>3?0:al;"),
 ("X=[-q.oo,-q.o,-q.w,q.w,q.o,q.oo];","X=[-q.oo,-q.o,-q.w,q.w,q.o,q.oo];if(SK&&q.c&&WA()){const e=.55+Math.min(2.9,i*.034);X[0]=-q.w*2.6*e;X[5]=-X[0];X[1]=-q.w*1.7*e;X[4]=-X[1];X[2]=-q.w*1.05*e;X[3]=-X[2]}"),
 ("P.trail.frustumCulled=false;","P.trB.onBeforeCompile=q=>{q.uniforms.t=WU.t;q.vertexShader=q.vertexShader.replace('#include <common>','#include <common>\\nvarying vec3 vW;').replace('#include <begin_vertex>','#include <begin_vertex>\\nvW=position;');q.fragmentShader=q.fragmentShader.replace('#include <common>','#include <common>\\nvarying vec3 vW;uniform float t;'+RAUSCH).replace('#include <color_fragment>','#include <color_fragment>\\nif(vColor.b>.5){float n=o_f(vW.xz*vec2(2.6,1.7)+vec2(0.,t*.25));diffuseColor.a*=smoothstep(.62,.3,n+(1.-vColor.a)*.16)*(.75+.5*o_n(vW.xz*9.));}')};P.trail.frustumCulled=false;"),
])
N('optik.js',[
 ("uE:{value:0},uP:{value:0}};","uE:{value:0},uP:{value:0},uK:{value:0}};"),
 ("uniform float uP;","uniform float uP;uniform float uK;"),
 (" vec3 g1=mix(vec3(.055,.12,.028)",""" if(uE<.5){be*=mix(.72,1.02,smoothstep(.3,.72,o_f(p*.055+21.)))*mix(vec3(1.),vec3(1.03,.985,.93),smoothstep(.4,.7,o_n(p*.05)));be*=1.-.2*smoothstep(.56,.74,o_f(p*.4+40.));float rs=abs(fract(p.x/2.9+.35*o_n(vec2(p.x*.2,p.y*.02)))-.5);be*=1.-.1*(1.-smoothstep(.03,.12,rs))*smoothstep(.35,.6,o_n(vec2(floor(p.x/2.9),p.y*.03)));}
 {float r=abs(o_f(p*.31+13.)-.5);float cr=(1.-smoothstep(0.,.0045,r))*na*smoothstep(.68,.78,o_n(p*.09+2.));be*=1.-.45*cr;vec2 fl=floor(p/vec2(7.2,10.8)),ff=abs(fract(p/vec2(7.2,10.8))-.5);float h=o_h(fl+5.);be*=1.+(h-.5)*.16*mi;as*=1.-.3*step(.9,h)*step(max(ff.x,ff.y),.36)*mi;}
 if(uK>.5){vec2 zg=vec2(44.,62.),zi=floor(p/zg+.5),zf=p-zi*zg;float r=o_h(zi+3.7),r2=o_h(zi+9.1),aa=.02+(fwidth(p.x)+fwidth(p.y))*.7,m=0.,m2=0.;
  if(r>.42){if(r>.8){float l=length(zf);m=smoothstep(aa,-aa,abs(l-9.)-1.1);m2=smoothstep(aa,-aa,l-4.2);}
   else if(r>.61){float q=abs(fract((zf.x+zf.y)/5.)-.5)*5.;float bx=smoothstep(aa,-aa,max(abs(zf.x)-10.,abs(zf.y)-13.));m=smoothstep(aa,-aa,1.25-q)*bx;m2=smoothstep(aa,-aa,abs(max(abs(zf.x)-10.,abs(zf.y)-13.)+.5)-.22);}
   else{float a1=length(zf-vec2(-4.,5.))-7.,a2=length(zf-vec2(5.,-4.))-7.;m=smoothstep(aa,-aa,max(a1,-zf.x-zf.y*.4));m2=smoothstep(aa,-aa,max(a2,zf.x-5.));}
   vec3 k1=r2<.34?vec3(.045,.42,.31):r2<.67?vec3(.72,.2,.045):vec3(.62,.42,.07),k2=r2<.5?vec3(.6,.58,.5):vec3(.03,.075,.15);
   float ab=(.5+.42*smoothstep(.3,.62,o_f(p*.7+4.)))*(.8+.2*o_n(p*19.))*(1.-smoothstep(120.,330.,d));as=mix(mix(as,k1,m*ab),k2,m2*ab);be=mix(mix(be,k1*(.8+.3*o_f(p*.17)),m*ab),k2,m2*ab);}}
 vec3 g1=mix(vec3(.055,.12,.028)"""),
])
# Runde 64: Flip-Tempo nach Flugzeit; quer gestellt hält er auch in den Strecken-Welten ganz an
N('spiel.js',[("s.flipP+dt/flipDauer()","s.flipP+dt*(typeof flipTempo==='function'?flipTempo(s):1/flipDauer())"),("1-.68*klem((ae-20)/70,0,1);s.brk","1-Math.min(1,klem((ae-20)/70,0,1)*(OFFEN.an?.68:.68+.45*klem((ae-62)/16,0,1)));s.brk"),("\n }else s.brk=1;","\n }else s.brk=s.brk>.5?1:Math.min(1,s.brk+dt*.5);")])
# Runde 69: ein verlorenes Loslassen (Menü auf, Anruf, Wischen vom Rand) liess Stick und Lenkung bis zum Neuladen hängen
N('parks.js',[("  an(J,0);an(Z,1)}","  an(J,0);an(Z,1);const weg=()=>{if(id!==null)los({pointerId:id})};window.addEventListener('pointerdown',e=>{if(e.isPrimary)weg()},true);window.addEventListener('blur',weg);window.addEventListener('touchend',e=>{if(!e.touches.length)weg();if(!e.touches.length)HAND.dh=0},true);window.addEventListener('touchcancel',e=>{if(!e.touches.length){weg();HAND.dh=0}},true);document.addEventListener('visibilitychange',()=>{weg();HAND.dh=0})}"),
 ("if(id!==null)return;id=e.pointerId;x0=e.clientX","if(id!==null&&!e.isPrimary)return;clearTimeout(tm);id=e.pointerId;x0=e.clientX")])
# Runde 70 (Nero 29.12., 14:45: Movement und Schnee wie bei Shredders; Reel zu «Snowbody»): eingedrückte Spur mit Wall und Schattenkante, Körper arbeitet
N('r3.js',[
 ("P.trNor=new Float32Array(n*18);","P.trNor=new Float32Array(n*18);P.trQ=new Float32Array(n*24);P.trE=new Float32Array(n*24);geo.setAttribute('sq',new T.BufferAttribute(P.trQ,4));geo.setAttribute('se',new T.BufferAttribute(P.trE,4));"),
 ("P.trail=new T.Mesh(geo,P.trB=","spurMat(P.trS);P.trail=new T.Mesh(geo,P.trB="),
 ("P.tr.unshift({d:R.d,x:R.x,w,o,oo,al,","const kE=SK?0:klem((st.edge||0)*(S.halt?0:1),-1,1);if(!SK){const g=.13+.05*Math.abs(kE);o=w+g;oo=w+g*2.6+.1*pu}P.tr.unshift({e:kE,he:.055+.075*Math.abs(kE)+(P.tief||0)*1.3+.12*pu+(1-S.brk)*.05,a:((P.tr[0]&&P.tr[0].a)||0)+(P.tr[0]?Math.min(3,Math.hypot(R.d-P.tr[0].d,R.x-P.tr[0].x)):0),d:R.d,x:R.x,w,o,oo,al,"),
 ("h=SK?0:.012+.22*(P.tief||0)+.015*pu,o=w*(SK?1.7:1.28),oo=SK?o:w*1.75,q=(x,z)","h=SK?0:.012+.22*(P.tief||0)+.015*pu;let o=w*1.7,oo=o;const q=(x,z)"),
 ("[q(R.x-oo,SK?.045:-.03),","[q(R.x-oo,SK?.045:.012),"),(",q(R.x+oo,SK?.045:-.03)]",",q(R.x+oo,SK?.045:.012)]"),
 ("(SK?1:klem((i-1)/3,0,1)):0","(SK?1:klem((i-.4)/1.6,0,1)):0"),
 ("A[e+1]=q.y[j];","{const m=P.trQ,E=P.trE;m[c]=X[j];m[c+1]=q.w;m[c+2]=q.he||0;m[c+3]=q.a||0;E[c]=q.cs===undefined?1:q.cs;E[c+1]=q.sn||0;E[c+2]=q.e||0;E[c+3]=q.oo}A[e+1]=q.y[j];"),
 ("else{const f=j===2||j===3;C[c]=f?.86:1.12;C[c+1]=f?.93:1.13;C[c+2]=f?1.06:1.16;C[c+3]=j===0||j===5?0:al;","else{const f=j===2||j===3;C[c]=C[c+1]=C[c+2]=1;C[c+3]=al;"),
 ("N[e]=nx*l;N[e+1]=l;N[e+2]=0}}}","N[e]=0;N[e+1]=1;N[e+2]=0}}}SPU.so.value.copy(sun.position).sub(sun.target.position).normalize();P.trail.geometry.attributes.sq.needsUpdate=P.trail.geometry.attributes.se.needsUpdate=true;"),
 # Wasser fliesst dem Surfer entgegen (Nero 14:49: Flussrichtung verkehrt, Bremgarten, München, Zürich)
 # In der Kurve legt sich der ganze Fahrer stärker hinein, je schneller desto mehr; das Brett hebt sich dabei so, dass die Kante im Schnee bleibt
 ("Math.max(-.62,Math.min(.62,(S.vx||0)*.2))+S.lean*.14)","Math.max(-.62,Math.min(.62,(S.vx||0)*.2))*(SK||WA()||S.ramp?1:1+.42*klem(((R.v2||0)-5)/9,0,1))+S.lean*.14)"),
 ("last.sk*(SK?.05:.055)}","last.sk*(SK?.05:.055+.05*klem(((R.v2||0)-5)/9,0,1))}"),
 ("WE==='aare'?-d:d)","WE==='aare'||OFFEN.an&&OFFEN.W.surf?-d:d)"),
])
N('mensch.js',[
 ("const c=f?.25:cl(spr('mc',","const BR=!an_&&!f&&!st.brett,en=BR?spr('men',kan*(Math.cos(o.yaw||0)<0?-1:1)*foot,95,15):0,eT=Math.max(0,en),eH=Math.max(0,-en),fe=f||S.air?0:(o.fed||0),vo=BR?kan-spr('mvo',kan,26,9):0; // eT Zehenkante, eH Fersenkante, fe Gelände, vo Bogenwechsel: der Oberkörper geht voraus\n  const c=f?.25:cl(fe-.05*eT-.02*eH+spr('mc',"),
 ("const lean=f?-.3:spr('ml',-.16-c*1.0","const lean=f?-.3:spr('ml',-.16+.3*eT-.26*eH-c*1.0"),
 ("const tw=f?0:spr('mt',.42*fk","const tw=f?0:spr('mt',.42*fk+vo*.55*foot+.16*eT-.2*eH"),
 ("const H=V(-c*.42+","const H=V(.13*eT-.15*eH-c*.42+"),
 ("b=spr('sb',vxn,34,8.5);","b=spr('sb',vxn+vo*.8,34,8.5);if(BR){const a=eT+eH;zF.x+=.16*eH-.1*eT;zF.y-=.1*a;zF.z-=.12*a;zB.x-=.14*eT;zB.y+=.14*eT+.05*eH;zB.z+=.16*a}"),
])
N('r3.js',[("if(mm)P.mensch.pose({seil:","{const vy=dtR>0?(R.y-(last.fy===undefined?R.y:last.fy))/Math.max(dtR,.004):0;last.fy=R.y;const an=!S.air&&!S.grind&&Math.abs(vy)<14;last.fv=(last.fv===undefined?vy:last.fv)+(vy-(last.fv===undefined?vy:last.fv))*Math.min(1,dtR*4);last.fh=klem(((last.fh||0)+(an?(vy-last.fv)*dtR*1.15:0))*Math.max(0,1-dtR*4.5),-.1,.26)}if(mm)P.mensch.pose({fed:last.fh||0,seil:")])
# Runde 71 (Nero 29.12., 15:14): an natürlichen Wellen hebt er von selbst ab, sobald das Tempo reicht. Vorher erst, wenn er fast einen halben Meter hoch flog
N('spiel.js',[("s.v2>6&&g<y0+vyA*dt-GRAV*dt*dt&&(g<y0-.9||frei(.3)>.42&&frei(.55)>.6)","s.v2>(OFFEN.an?5:6)&&g<y0+vyA*dt-GRAV*dt*dt&&(g<y0-.9||(OFFEN.an?frei(.25)>.16&&frei(.45)>.26:frei(.3)>.42&&frei(.55)>.6))"),
 ("s.x=klem(s.x,X-kk.o.hw*.95,X+kk.o.hw*.95);s.y=surf(s.x,s.d)}","if(CFG.kfang>.3)s.x=klem(s.x,X-kk.o.hw*.95,X+kk.o.hw*.95);s.y=surf(s.x,s.d)}"),
 ("if(kk.o.sk)s.x+=X-kickX","if(kk.o.sk&&CFG.kfang>.3)s.x+=X-kickX")])
N('parks.js',[("if(!s.air&&!s.grind&&!H.dh&&Math.abs(pr)>9&&Math.abs(t)>.5){if(!H.bu)","if(typeof UEBER==='undefined'&&!s.air&&!s.grind&&!H.dh&&Math.abs(pr)>9&&Math.abs(t)>.5){if(!H.bu)")])
N('index.html',[(" ausg:{l:'Ausgleich für den Körper'"," bwb:{l:'Butter ab Kippwinkel',v:[['30 Grad',30],['20 Grad',20],['25 Grad',25],['35 Grad',35],['40 Grad',40]]},bwd:{l:'Weiterdrehen ab Kippwinkel',v:[['45 Grad',45],['35 Grad',35],['40 Grad',40],['55 Grad',55],['65 Grad',65]]},kfang:{l:'Kicker führt',v:[['aus',0],['ein wenig',.4],['stark',1]]},ausg:{l:'Ausgleich für den Körper'"),("'grav','oemp'","'kfang','grav','oemp'"),("'hand','anschl','mxan'","'hand','anschl','bwb','bwd','mxan'"),("const DESC={qst:","const DESC={bwb:'Handy in der Hand: So weit kippen, bis das Brett quer geht und auf dem Tail buttert. Neigst du das Handy dazu nach hinten oder vorn, kommt der Butter früher, auf Tail oder Nose.',bwd:'Ab diesem Winkel dreht er weiter: 180, 360 und so fort. Darunter hält er das Brett quer und kommt beim Zurückkippen wieder gerade.',kfang:'Aus: Er fährt über den Kicker, wie du ihn anfährst, und kann seitlich hinaus. An: Er wird vor dem Kicker gerade gezogen und bleibt darauf.',qst:")])
# Runde 72 (Nero 29.12., 15:33): Drift sichtbar, Fahrer arbeitet mit dem Kantendruck, Schneewand und Wolke, tieferes Licht im Schnee
N('r3.js',[
 ("let yaw=-st.th-last.cv,pitch=0,drop=0;","let yaw=-st.th-last.cv-(S.air||S.grind?0:(S.dw||0)*.01745),pitch=0,drop=0;"),
 ("const NSP=420,SP=[];let spI=0;","const NSP=620,SP=[];let spI=0;"),
 ("function spray(x,y,d,vx,vy,vd,s,l){const q=SP[spI=(spI+1)%NSP];","function spray(x,y,d,vx,vy,vd,s,l,k){const q=SP[spI=(spI+1)%NSP];q.k=k||0;"),
 ("q.vy-=6*dt;q.vx*=1-1.5*dt;q.vd*=1-1.2*dt;const t=1-q.l/q.L;","q.vy-=(q.k?.9:6)*dt;q.vx*=1-(q.k?2.6:1.5)*dt;q.vd*=1-(q.k?2.4:1.2)*dt;if(q.k)q.vy*=1-1.4*dt;const t=1-q.l/q.L;"),
 ("a.s[i]=q.s*(.6+2.1*t);a.o[i]=.6*(1-t)*Math.min(1,t*9)}","a.s[i]=q.s*(q.k?.7+2.6*Math.sqrt(t):.6+2.1*t);a.o[i]=(q.k?.2:.6)*(1-t)*Math.min(1,t*9)}"),
 ("(st.spd-1)*.45,.05+.42*pw)+sl)","(st.spd-1)*.45,.05+.42*pw)+sl+(SK?.5:1.5)*(S.df||0)+(SK?0:.5*(S.kl||0)))"),
 ("cS.setScalar(1).lerp(P.himmel.material.uniforms.s.value,.18)","cS.setScalar(1).lerp(P.himmel.material.uniforms.s.value,.5)"),
 (".multiplyScalar(1-.5*P.nacht);else if(nassJ)",".multiplyScalar((1-.5*P.nacht)*gegenLicht());else if(nassJ)"),
 (" if(last.wasAir&&!S.air&&!f){"," if(!SK&&!S.air&&!S.grind&&!f&&QL.lv<3){const wa=Math.max(S.df||0,(1-S.brk)*1.1,(S.kl||0)*.55)*Math.min(1,(R.v2||0)/11)*(1+.5*pw);last.wa=(last.wa||0)+(wa>.18?wa*95*dtR:0);const so=Math.abs(S.dw||0)>4?-Math.sign(S.dw):dir;while(last.wa>1){last.wa--;const r=Math.random,l=(r()-.5)*1.5,c=Math.cos(yaw),q=Math.sin(yaw);if(r()<.62)spray(fx-q*l+so*.2,R.y+.05,R.d+c*l-.2,so*(2.2+r()*3.4)*wa+R.vx*.35,vy0+(2.4+r()*4.2)*Math.sqrt(wa),sv*(.45+.3*r()),.26+.4*r(),.45+.5*r());else spray(fx+so*(.3+r()*.6),R.y+.3+r()*.5,R.d+c*l-.5,so*(1+r()*1.6)*wa+R.vx*.2,.5+r()*1.4*wa,sv*(.22+.25*r()),.7+.7*r(),1.1+.9*r(),1)}}\n if(last.wasAir&&!S.air&&!f){"),
 ("P.sp=u.p.value;","if(!SK&&!WA()&&WE!=='grotte')schneeLicht(A.n+(B.n-A.n)*t);P.sp=u.p.value;"),
])
N('mensch.js',[
 ("const c=f?.25:cl(fe-.05*eT-.02*eH+spr('mc',.1+","const lad=BR?(S.kl||0)*(ka>.2?1:.3):0,dri=BR?(S.df||0):0; // lad = Druck auf der Kante, dri = Drift\n  const c=f?.25:cl(fe-.05*eT-.02*eH+.1*lad+.07*dri-(BR?.055*Math.min(1,Math.abs(vo)*1.6)+.04*(1-ka):0)+spr('mc',.1+"),
 ("-.16+.3*eT-.26*eH-c*1.0","-.16+.3*eT-.26*eH-.1*dri-c*1.0"),
])
N('fortschritt.js',[("maxFlips=()=>[1,1,2,2,3,4][sterne()];","maxFlips=()=>typeof SK!=='undefined'&&SK&&!(typeof WA==='function'&&WA())&&!mondLicht()?(typeof poolHoch==='function'?poolHoch():0):typeof ZUG!=='undefined'&&ZUG.an()?Math.min(ZUG.flips(),[1,1,2,2,3,4][sterne()]):[1,1,2,2,3,4][sterne()],mondLicht=()=>((typeof S!=='undefined'&&S&&S.E&&S.E.grav)||(typeof WELTEN!=='undefined'&&WELTEN[WE]&&WELTEN[WE].grav)||1)<1;")])
N('parks.js',[("toast(maxFlips()>3?'Mehr geht nicht'","toast(!maxFlips()?(ZUG.an()?'Zu wenig Zug am Seil für einen Flip':'Front- und Backflips nur hoch aus dem Pool oder mit wenig Schwerkraft'):maxFlips()>3?'Mehr geht nicht'")])
N('spiel.js',[("toast(maxFlips()>3?'Mehr geht nicht'","toast(!maxFlips()?(ZUG.an()?'Zu wenig Zug am Seil für einen Flip':'Front- und Backflips nur hoch aus dem Pool oder mit wenig Schwerkraft'):maxFlips()>3?'Mehr geht nicht'")])
# Runde 73 (Nero 29.12., 15:38): Betonoase nach Luftbild und Video, Miniramp und Spineramp mit eigener Rampen-Physik
N('optik.js',[("as=mix(as,p.y>2260.?vec3(.62,.43,.08):vec3(.62,.62,.6),l*ab*mi","as=mix(as,p.y>2260.?vec3(.62,.43,.08):vec3(.62,.62,.6),l*ab*step(uP,1.5)*mi")])
N('r3.js',[("BU.uP.value=OFFEN.an||SK?1:0;","BU.uP.value=OFFEN.an&&OFFEN.W.oase?2:OFFEN.an||SK?1:0;"),("for(const o of OBJ)if(o.t==='baum'&&o.d>=k*CL","for(const o of OBJ)if(o.t==='baum'&&!o.leer&&o.d>=k*CL")])
N('stadtbild.js',[("  if(WA())return B.fertig();\n","  if(WA()||OFFEN.an&&OFFEN.W.oase)return B.fertig();\n")])
# Runde 74 (Nero 29.12., 15:41): Flusswelle mit Kräften, Gischt von der Kante; Wakeboard mit Zug am Seil
N('r3.js',[(" if(last.wasAir&&!S.air&&!f){"," if(OFFEN.an&&OFFEN.W.surf&&S.sf&&S.sf.sp>.12&&!S.air&&!f&&QL.lv<4){const F=S.sf,w=Math.min(1.4,F.sp),r=Math.random,h=F.th*.01745;last.gi=(last.gi||0)+w*w*190*dtR;while(last.gi>1){last.gi--;const a=(r()-.5)*.7,v=(2.2+3.4*r())*w,sd=-(F.spR||1);spray(fx-Math.sin(h)*.7+(r()-.5)*.3,R.y+.06,R.d-Math.cos(h)*.7,sd*Math.cos(h+a)*v*.75-Math.sin(h)*v*.5,(1.3+2.6*r())*w,-1.2-v*.55,.2+.34*r(),.4+.5*r())}} if(last.wasAir&&!S.air&&!f){")])
N('index.html',[("kfang:{l:'Kicker führt'","wecht:{l:'Wakeboard',v:[['echt: Zug am Seil',1],['wie bisher',0]]},kfang:{l:'Kicker führt'"),("'kfang','grav','oemp'","'kfang','wecht','grav','oemp'"),("const DESC={bwb:","const DESC={wecht:'Echt: Die Höhe kommt aus dem Seil. Leg die Kante früh und immer stärker, dann füllt sich der Balken. Für einen Flip brauchst du genug Zug. Lange quer oder schief landen heisst einhaken.',bwb:")])
N('parks.js',[("const d=klem(H.zt+(H.sh||0)-H.z,-R,R)","const dz=H.zt+(H.sh||0)-H.z,Rs=R*SCHWUNG.f(s,dz),d=OFFEN.an&&!s.air&&dt>0?drehWeich(H,dz,Rs,dt):(H.om=0,klem(dz,-Rs,Rs))")])
N('parks.js',[("if(SB()||WE==='aare'||WE==='oinsel'){const rz=restZeit()","if(SB()&&poolFlip())return;if(SB()||WE==='aare'||WE==='oinsel'){const rz=restZeit()")])
N('spiel.js',[("if(SB()&&!s.trickGrab){const rz=restZeit()","if(SB()&&!s.trickGrab&&poolFlip())return;\n if(SB()&&!s.trickGrab){const rz=restZeit()")])
# Runde 79: Kamera vor dem Fernseher
N('index.html',[(" kam:{l:'Kamera-Erkennung',"," tv:{l:'Handy steht',v:[['auf dem Brett',0],['vor dem Fernseher und filmt mich',1]]},verz:{l:'Kleine Korrekturen verzeihen',v:[['normal',1],['wenig, sehr direkt',.4],['viel',1.8],['sehr viel',2.6]]},\n kam:{l:'Kamera-Erkennung',"),
 ("const DESC={","const DESC={tv:'Vor dem Fernseher: Das Handy steht beim Fernseher und sieht dich ganz, auch die Füsse. Auf dem Brett liegt nichts. Kippen, Drehen, Ollie, Grab und Arme liest die Kamera. Geht mit und ohne Rolle, mit einem Skateboard auf dem Teppich oder ganz ohne Brett. Das Bild bleibt auf dem Handy. Körperpunkte: MediaPipe (Google).',verz:'Wie stark kleine Ausgleichsbewegungen weggelassen werden. Mehr heisst ruhiger, weniger heisst direkter. Normal ändert auf dem Brett nichts.',"),
 ("['Steuerung',['phys',","['Steuerung',['tv','verz','phys',"),
 ("['ohne Rolle: Nose und Tail Press',1]","['ohne Rolle oder Skateboard: Nose und Tail Press',1]"),
 ("function compOk(){return !CFG.hand&&","function compOk(){return !CFG.hand&&!CFG.tv&&")])
N('mensch.js',[("typeof CFG!=='undefined'&&CFG.kam&&kamArm(","typeof CFG!=='undefined'&&(CFG.kam||CFG.tv&&!CFG.hand)&&kamArm(")])
# Runde 81: Haltung nach echter Seitenkraft, Rail, Press, Sturz, Schnee je nach Verhältnis
N('r3.js',[("Math.max(-.62,Math.min(.62,(S.vx||0)*.2))*(SK||WA()||S.ramp?1:1+.42*klem(((R.v2||0)-5)/9,0,1))+S.lean*.14)","(S.gq!==undefined&&BRETT()&&!S.ramp&&!S.ra?Math.atan(S.gq*1.02)*(SK?.8:1)+S.lean*.1:Math.max(-.62,Math.min(.62,(S.vx||0)*.2))*(SK||WA()||S.ramp?1:1+.42*klem(((R.v2||0)-5)/9,0,1))+S.lean*.14))"),
 ("if(f){const t=f.t;if(f.kind==='splat')","if(f&&f.lieg!==undefined){yaw+=f.ry;roll=f.roll;pitch=0;foxG.position.y+=.2*f.lieg+Math.max(0,-Math.cos(f.roll))*1.35}else if(f){const t=f.t;if(f.kind==='splat')"),
 ("sp=f?(f.t<.7?1:0):","sp=f?(f.sp!==undefined?f.sp*1.3:f.t<.7?1:0):"),
 # Pressen: die Hüfte geht über das belastete Ende, das Brett biegt sich, der Oberkörper bleibt ruhig
 ("if(prs){pitch-=prs*.34;foxG.position.y+=Math.abs(prs)*(S.grind?.18:.28)}","if(prs){pitch-=prs*(S.grind?.26:.3);foxG.position.y+=Math.abs(prs)*(S.grind?.16:.25)}"),
 # feuchte Piste wirft Körner tief und kurz, Pulver staubt hoch und lange
 ("vy0+(1.2+r()*3.3)*(.4+sp)*q,sv*(.3+.35*r()),.32+.5*r(),.5+.55*r())}","vy0+(1.2+r()*3.3)*(.4+sp)*q*(SK?1:.72+.55*pw),sv*(.3+.35*r()),SK?.32+.5*r():.16+.26*r()+pw*(.35+.5*r()),SK?.5+.55*r():.34+.35*r()+pw*(.4+.5*r()))}"),
 ("if(r()<.62)spray(","if(r()<.86-.5*pw)spray(")])
N('mensch.js',[
 ("fk=Math.cos(st.th)<-.2?-1:1;\n","fk=Math.cos(st.th)<-.2?-1:1;\n  // Blick und Schultern gehen immer in Fahrtrichtung, egal wie das Brett steht: fakie, quer auf dem Rail, im Butter\n  const w0=Math.PI/2-(o.yaw||0)*foot,wr=w0-6.28319*Math.round(w0/6.28319),blk=f?.3:S.air?fk*1.36:cl(wr,-1.5,1.5)*.907,bk=f?0:S.air?fk:cl(blk/1.36,-1.05,1.05);\n"),
 ("const lad=BR?","const BR0=!an_||st.brett,qs=!f&&!S.air&&BR0?Math.min(1,Math.abs(Math.sin(o.yaw||0))*1.15):0,wo=S.wob||0;const lad=BR?"),
 ("spr('mt',.42*fk+vo*.55*foot","spr('mt',.42*bk+vo*.55*foot"),
 ("const want=f?.3:(fk<0?-1:1)*1.36-vxn*.3*foot","const want=blk-vxn*.3*foot"),
 ("spr('ms',-prs*.3+(S.grind?Math.sin(t*6)*.07:0)","spr('ms',prs*.16+(S.grind?Math.sin(t*2.6)*.035+Math.sin(t*6.1)*.02:0)+wo*.3*Math.sin(t*13)"),
 ("1.0-c,-prs*.3+(f?0:","1.0-c,-prs*.36+(f?0:"),
 ("+.2*ka*ka+crouch*1.35","+.13*ka*ka+crouch*1.35+.05*qs+.1*Math.abs(prs)+.09*wo"),("+(S.grind?.05:0)+(st.hebe","+(S.grind?.11:0)+(st.hebe"),
 # Zehenbogen: Hüfte über die Kante, hintere Hand hoch. Fersenbogen: er sitzt in den Bogen, die vordere Hand zeigt voraus
 ("zF.lerp(V(.5*sn,.2,-.62),w*(sn>0?.35:.9));zB.lerp(V(.46*sn,.16,.5),w*(sn>0?.9:.35))}","if(sn>0){zF.lerp(V(.46,.3,-.5),w*.75);zB.lerp(an(-.16,.62,.6),w*.7)}else{zF.lerp(an(.16,.5,-.74),w*.75);zB.lerp(V(-.52,.24,.4),w*.7)}}\n  // auf dem Rail und im Butter: Arme breit und locker auf Hüfthöhe, die vordere führt in Fahrtrichtung\n  if(!f&&!gk&&(S.grind||qs>.5&&!S.air)&&!o.seil){const j=S.grind?.75:.5*qs,b=Math.sin(t*2.6)*.07;zF.lerp(an(.22,.42+b,-.6),j);zB.lerp(an(-.06,.4-b,.62),j)}\n  if(wo>.02){zF.lerp(an(.1+.25*Math.sin(t*15),.7+.25*Math.cos(t*13),-.62),Math.min(1,wo*1.3));zB.lerp(an(.05+.25*Math.cos(t*14),.72+.25*Math.sin(t*12),.62),Math.min(1,wo*1.3))}"),
 ("if(f&&f.kind!=='splat'){zF.add(V(.2*Math.sin(t*15),.3+.2*Math.sin(t*12),-.1));zB.add(V(.2*Math.cos(t*14),.3+.2*Math.cos(t*11),.1))}","if(f&&f.kind!=='splat'){const w=f.wild===undefined?1:f.wild;zF.add(V(.2*Math.sin(t*15)*w,.3+.2*Math.sin(t*12)*w,-.1));zB.add(V(.2*Math.cos(t*14)*w,.3+.2*Math.cos(t*11)*w,.1))}")])
# Runde 82: Schultern gehen in den Rumpf über, Jacke glatter, Kopf sitzt tiefer
N('mensch.js',[("[.68,.2,.27],[.84,.165,.235],[.94,.11,.135],[1,.085,.09]]","[.66,.198,.268],[.8,.182,.272],[.88,.158,.232],[.95,.115,.145],[1,.09,.095]]"),
 ("f=k?1:1+.055*(steppe(t,9)-.6)*Math.min(1,(1-t)*5)","f=k?1:1+.026*(steppe(t,9)-.6)*Math.min(1,(1-t)*5)"),(":na?NA:JA):JC},.035,1,.05)" if False else "return Math.abs(w-6.2832)<.08","return Math.abs(w-6.2832)<.08"),
 ("const A0=prof([[0,.09,.09],[.1,.112,.112],[.45,.095,.095]","const A0=prof([[0,.1,.105],[.1,.118,.118],[.25,.106,.106],[.45,.094,.094]"),
 ("1+.07*(steppe(t,8)-.6)","1+.034*(steppe(t,8)-.6)"),
 ("const a=an(.0,.47,.185*z),m=gelenk(a,b,V(-.55,-.55,.6*z),.66+.1*gk)","const a=an(-.004,.468,.158*z),m=gelenk(a,b,V(-.55,-.55,.6*z),.68+.1*gk)"),
 ("kopf.position.copy(an(.045,.775,0));const want","kopf.position.copy(an(.045,.738,0));const want"),
 ("griff.visible=false;kopf.position.copy(an(.045,.775,0))","griff.visible=false;kopf.position.copy(an(.045,.738,0))"),
 ("const a=an(0,.47,.185*z),b=b0.clone()","const a=an(-.004,.468,.158*z),b=b0.clone()")])
# Runde 84: Laax-Grafik. Berge, Tannen, feine Rillen in Pistenrichtung, Unebenheiten richtig beleuchtet
N('r3.js',[("function kette(R,H,sd,fels,schnee,dunst){const nx=220","function ketteAlt(R,H,sd,fels,schnee,dunst){const nx=220"),
 ("if(!astM.map)astM.map=astTex(1);","if(!astM.map){astM.map=tannenTex();astM.vertexColors=true}"),
 ("if(!treeG[q])treeG[q]=treeGeo(q+1);","if(!treeG[q])treeG[q]=tanneGeo(q+1);const fb=fernBild();"),
 ("mk(fernG(),treeM,l.filter(o=>Math.abs(o.x)>=R),nah,false);mk(fernG(),treeM,l,fern,false)});","mk(fb,fernM,l.filter(o=>Math.abs(o.x)>=R),nah,false);mk(fb,fernM,l,fern,false)});"),
 ("ag=new Float32Array(nr*nx),","ag=new Float32Array(nr*nx),ar=new Float32Array(nr*nx*2),RI=OFFEN.an&&OFFEN.W.rille,"),
 ("ag[o]=praep(x,d)*(1-","{const q=RI?RI(x,d):null;ar[o*2]=q?q[0]:x;ar[o*2+1]=q?q[1]:d}ag[o]=praep(x,d)*(1-"),
 ("g.setAttribute('aG',new T.BufferAttribute(ag,1));","g.setAttribute('aG',new T.BufferAttribute(ag,1));g.setAttribute('aR',new T.BufferAttribute(ar,2));"),
 ("varying vec2 vSn;attribute float aG;","varying vec2 vSn;varying vec2 vRi;attribute vec2 aR;attribute float aG;"),
 ("\\nvSn=uv;vG=aG;","\\nvSn=uv;vRi=aR;vG=aG;"),
 ("varying vec2 vSn;varying float vG,vSt;","varying vec2 vSn;varying vec2 vRi;varying float vG,vSt;"),
 ("sin(vSn.y*.5236)","sin(vRi.y*.21)"),
 ("float b=vSn.x/5.2,k=floor(b)","float b=vRi.x/5.2,k=floor(b)"),
 ("fwidth(vSn.x)*.3,min(f,1.-f)))*(1.-smoothstep(.2,.9,fwidth(vSn.x)))","fwidth(vRi.x)*.3,min(f,1.-f)))*(1.-smoothstep(.2,.9,fwidth(vRi.x)))"),
 (".2*sG*max(spur(vSn,3.1,1.),spur(vSn.xy+vec2(1.3,0.),4.7,2.))",".2*sG*max(spur(vRi,3.1,1.),spur(vRi+vec2(1.3,0.),4.7,2.))"),
 ("{vec3 ax=normalize((viewMatrix*vec4(1.,0.,0.,0.)).xyz),az=normalize((viewMatrix*vec4(0.,-.2,-1.,0.)).xyz);\nfloat fa=1.-smoothstep(.6,2.2,fwidth(vSn.x)*15.);\nfloat gx=cos(vSn.x*15.)*.2*fa*sG,gz=0.;",
  "{vec3 sX=dFdx(-vViewPosition),sY=dFdy(-vViewPosition),R1=cross(sY,normal),R2=cross(normal,sX);float dt=dot(sX,R1),di=1./(abs(dt)+1e-7)*sign(dt);\nvec3 ax=(R1*dFdx(vSn.x)+R2*dFdy(vSn.x))*di,az=(R1*dFdx(vSn.y)+R2*dFdy(vSn.y))*di,ar=(R1*dFdx(vRi.x)+R2*dFdy(vRi.x))*di;\nfloat fw=fwidth(vRi.x),fa=1.-smoothstep(.5,2.,fw*58.),gr=cos(vRi.x*58.+.35*sin(vRi.y*.9))*.32*fa*sG;gr+=(vn(vec2(vRi.x*2.3,vRi.y*.05))-.5)*.12*sG*(1.-smoothstep(.3,1.4,fw*2.3));if(fw>.6)gr=0.;\nfloat gx=0.,gz=0.;"),
 ("float t0=max(spur(vSn,3.1,1.),spur(vSn+vec2(1.3,0.),4.7,2.))*sG+spur(vSn,17.,3.)*(1.-sG)*1.6,t1=max(spur(vSn+vec2(.04,0.),3.1,1.),spur(vSn+vec2(1.34,0.),4.7,2.))*sG+spur(vSn+vec2(.04,0.),17.,3.)*(1.-sG)*1.6;gx+=clamp((t1-t0)*.5,-.4,.4)*nk;gx+=cos(vSn.x*15.)*.16*fa*sG;}}",
  "float t0=max(spur(vRi,3.1,1.),spur(vRi+vec2(1.3,0.),4.7,2.))*sG,t1=max(spur(vRi+vec2(.04,0.),3.1,1.),spur(vRi+vec2(1.34,0.),4.7,2.))*sG,t2=spur(vSn,17.,3.),t3=spur(vSn+vec2(.04,0.),17.,3.);gr+=clamp((t1-t0)*.5,-.4,.4)*nk;gx+=clamp((t3-t2)*.8*(1.-sG),-.4,.4)*nk;}}"),
 ("normal=normalize(normal+ax*gx+az*gz);}`)","normal=normalize(normal+ax*gx+az*gz+ar*gr);}`)"),
 ("float a=vA*(1.-smoothstep(.2,1.,r+(n-.4)*wo));","float a=vA*(1.-.36*wo)*(1.-smoothstep(.2,1.,r+(n-.4)*wo));"),
 ("al=i<P.tr.length?q.al*Math.min(1,(NTR-i)/40)*","al=i<P.tr.length?q.al*Math.min(1,(NTR-i)/40)*(OFFEN.an&&!SK?Math.min(1,(P.tr.length-1-i)/9):1)*"),
 ("for(let i=0;i<NTR;i++){const q=P.tr[Math.min(i,P.tr.length-1)]","for(let i=1;i<Math.min(4,P.tr.length);i++){const a=P.tr[i-1],b=P.tr[i];if(Math.abs(a.y[2]-b.y[2])>1.6+Math.hypot(a.x-b.x,a.d-b.d)*1.6||Math.hypot(a.x-b.x,a.d-b.d)>18){P.tr.length=i;break}}for(let i=0;i<NTR;i++){const q=P.tr[Math.min(i,P.tr.length-1)]")])
# Runde 85: Häuser aus Schachteln bekommen gerechnete Fassaden
N('r3.js',[(" if(o.t==='bau'){const g=new T.Group(),F="," if(o.t==='bau')return hausBau(o);\n if(o.t==='bauAlt'){const g=new T.Group(),F="),
 (" if(typeof AKH!=='undefined'){const ST={},WAND="," if(typeof AKH!=='undefined')aarauHaeuser(AG,bY);\n if(typeof AKHALT!=='undefined'){const ST={},WAND=")])
# Runde 86: Wasser spiegelt
N('r3.js',[("P.wasM=wasserMat();","P.wasM=wasserNeu(wasserMat());"),("function zeig(){","function zeig(){try{spiegelBild()}catch(e){if(!P.spF){P.spF=1;console.error('Spiegel',e)}}"),
 ("function pontNeuf(AG,e,y0){const B=new Bau(),m=O_('holz','#cdb98f',{roughness:.92}),m2=O_('beton','#bba97f',{roughness:.95,side:T.DoubleSide}),","function pontNeuf(AG,e,y0){const B=new Bau(),pk=(q,k)=>{const m=oberfl(new T.MeshStandardMaterial(q),k);m.userData.y0={value:y0};return m},m=pk({color:'#cdb98f',roughness:.92},'beton'),m2=pk({color:'#bba97f',roughness:.95,side:T.DoubleSide},'beton');brueckenLicht([m,m2]);const "),
 ("const g=B.fertig(),Pv=new T.Group();","{const L=[];for(let x=-50;x<=50;x+=20)for(const s of [-1,1])L.push([x,y0+deck(x)+5.8,s*4.3-e]);laternen(AG,L)}const g=B.fertig(),Pv=new T.Group();"),
 ("seilM.position.lerpVectors(a,b,.5);seilM.scale.z=a.distanceTo(b);seilM.lookAt(b)}","seilForm(a,b);seilM.scale.setScalar(.001);SLB.an=1}"),
 ("function zeig(){","function zeig(){if(SLB.m){SLB.m.visible=!!(SLB.an&&seilM&&seilM.visible);SLB.an=0}")])
# Runde 88: Steuerung in der Hand. Knöpfe drehen sich mit dem Bild, Hochformat, Wischen auf den Knöpfen
N('index.html',[("['Wischen: Schnippen',2]]}","['Wischen: Schnippen',2],['Knöpfe und Wischen',3]]},\n ruck:{l:'Ruck mit dem Handy macht Tricks',v:[['an',1],['aus',0]]},vib:{l:'Vibration',v:[['an',1],['aus',0]]}"),
 ("function hud(){const s=S,k=klem(H/390,.85,2)","function hud(){const s=S,k=klem(Math.min(H/390,W/430),.8,2)"),
 ("'stick','wisch',","'stick','wisch','ruck','vib',"),
 ("const DESC={","const DESC={ruck:'In der Luft das Handy schnell zur Seite reissen: Drehung, beim Skaten Kickflip oder Heelflip. Schnell nach vorn oder hinten: Frontflip oder Backflip. Normales Lenken löst nichts aus.',vib:'Kurzes Vibrieren bei Landung und Sturz. Auf dem iPhone geht das nur in neueren Safari-Fassungen.',")])
N('parks.js',[("const U=document.createElement('div');U.id='handui';","const U=document.createElement('div');U.id='handui';"),("<div class=\"hw\"></div>';document.body.appendChild(U);","<div class=\"hw\"></div>';(document.getElementById('root')||document.body).appendChild(U);")])
# Staub verdeckt den Fahrer nicht mehr: zwischen Kamera und Oberkörper wird er dünn. Farbe kühler
N('r3.js',[("function updSpray(dt){const a=P.sprayP.userData;","function updSpray(dt){const a=P.sprayP.userData,cx=cam.position.x,cy=cam.position.y,cz=cam.position.z,ex=foxP.position.x-cx,ey=foxP.position.y+1-cy,ez=foxP.position.z-cz,el=ex*ex+ey*ey+ez*ez||1;"),
 ("a.o[i]=(q.k?.2:.6)*(1-t)*Math.min(1,t*9)}else a.o[i]=0}","a.o[i]=(q.k?.2:.6)*(1-t)*Math.min(1,t*9);{const px=q.x-cx,py=q.y-cy,pz=-q.d-cz,u=(px*ex+py*ey+pz*ez)/el;if(u>.05&&u<1.12){const w=Math.hypot(px-u*ex,py-u*ey,pz-u*ez);if(w<1.5)a.o[i]*=.14+.86*w*w/2.25}}}else a.o[i]=0}"),
 ("cS.setScalar(1).lerp(P.himmel.material.uniforms.s.value,.5)","cS.setRGB(.97,.99,1.03).lerp(P.himmel.material.uniforms.s.value,.26)")])
# Runde 90: Wetter und laufender Tag
N('r3.js',[("const LICHT=CFG.zeit&&WE!=='grotte'?(","const LICHT=CFG.zeit>3&&WE!=='grotte'?tagLicht():CFG.zeit&&WE!=='grotte'?("),
 ("LS.emissiveIntensity=SK?.6+9*nt:3.4+3*nt;umwelt(d)}","LS.emissiveIntensity=SK?.6+9*nt:3.4+3*nt;wetterBild(nt);umwelt(d)}"),
 ("const k=WE+Math.round(d/600);if(P.envK===k","const k=WE+Math.round(d/600)+(CFG.zeit>3?'t'+Math.round(WETTER.uhr()*2):CFG.zeit||'')+'w'+Math.round(2*Math.max(WETTER.w.n,WETTER.w.f));if(P.envK===k"),
 ("q.needsUpdate=true;P.fall.visible=!SK&&QL.lv<3;","q.needsUpdate=true;P.fall.visible=!SK&&QL.lv<3&&WETTER.w.n<.05;flocken(dtR);")])
N('optik.js',[("uniform float uN;uniform float uE;","uniform float uN;uniform float uW;uniform float uE;"),
 ("diffuseColor.rgb=g1*b.x+as*b.y+pf*b.z+be*b.w;o_r=-.12*b.w-.1*b.y*smoothstep(.55,.75,o_f(p*.15));","diffuseColor.rgb=g1*b.x+as*b.y+pf*b.z+be*b.w;o_r=-.12*b.w-.1*b.y*smoothstep(.55,.75,o_f(p*.15));\n if(uW>.01){float pfu=smoothstep(.5,.62,o_f(p*.16+31.))*(1.-steil)*(1.-b.x);diffuseColor.rgb*=1.-uW*(.34+.2*pfu)*(1.-.5*b.x);o_r-=uW*(.32+.52*pfu)*(1.-.7*b.x);}")])
N('index.html',[("['Nacht mit Vollmond',3]]}","['Nacht mit Vollmond',3],['der Tag läuft',4],['wie auf der Uhr',5]]},\n wett:{l:'Wetter',v:[['schön',0],['Schneefall oder Regen',1],['Nebel',2],['Sturm',3],['eisig',4],['wechselt',5]]},\n aufg:{l:'Aufgaben beim Fahren',v:[['frei fahren',0],['kleine Aufgaben',1],['Game of SKATE gegen den Computer',2],['Game of SKATE zu zweit',3]]},\n belt:{l:'Töne',v:[['nur echte Geräusche',0],['dazu Belohnungstöne',1]]}"),
 (" sfxMute=performance.now()+(k==='crash'","{const m=k==='crash'||k==='win'?600:k==='trick'?420:260;if(CFG.belt!==1){if(k==='coin'||k==='trick'||k==='win')return;sfxMute=performance.now()+m;if(k==='star')thump(1900,.035,.22);else if(k==='jump'){thump(SK?1500:820,.07,.34);thump(420,.13,.26)}else if(k==='pop'){thump(2400,.05,.5);thump(500,.09,.4)}else if(k==='kick'){thump(620,.16,.3);thump(1900,.05,.12)}else if(k==='boost')thump(980,.3,.2);else if(k==='land'){thump(240,.2,.75);thump(SK?1700:900,.09,.3)}else if(k==='crash'){thump(500,.5,.8);thump(1300,.32,.35);thump(180,.3,.6)}return}}\n sfxMute=performance.now()+(k==='crash'"),
 ("'graf','zeit','kart'","'graf','zeit','wett','aufg','belt','kart'"),("const DESC={","const DESC={wett:'Gilt in den offenen Welten. Neuschnee bremst und ist weicher, Eis und nasser Beton halten weniger, im Sturm drücken dich die Böen.',aufg:'Kleine Aufgaben laufen oben im Bild mit, eine nach der anderen. Antippen gibt eine andere. Game of SKATE geht in den offenen Skate-Welten.',belt:'Nur Brett, Schnee, Wind und Aufprall. Oder dazu die Klänge für Tricks, Münzen und Sterne.',"),("«Wie die Welt» lässt jede Welt ihre eigene Stimmung.'","«Wie die Welt» lässt jede Welt ihre eigene Stimmung. «Der Tag läuft» bringt einen ganzen Tag in gut zehn Minuten.'")])
# Runde 93: Starts an der Winde
N('index.html',[(" winch:{l:'Tempo der Winde'"," wstart:{l:'Start an der Winde',v:[['gleich fahren',0],['Wasserstart',1],['Landstart vom Ufer',2],['Seil selber ausziehen',3]]},seill:{l:'Seillänge am Homespot',v:[['1000 m',1000],['750 m',750],['500 m',500],['250 m',250]]},wfall:{l:'Nach dem Sturz an der Winde',v:[['zum Handle paddeln',0],['gleich weiterfahren',1]]},\n winch:{l:'Tempo der Winde'"),
 ("'winch','hand'","'winch','wstart','seill','wfall','hand'"),
 ("const DESC={","const DESC={wstart:'Homespot, Kraftwerk und Pont Neuf. Jeden Schritt kannst du mit einem Knopf überspringen; Klatschen löst den ersten Knopf aus.',seill:'Wie weit unten du startest.',wfall:'Paddeln, ans Ufer schwimmen und dort neu starten, oder gleich weiter.',")])
N('r3.js',[("sport=S_&&FUSS.sport(),an=!li&&sport","sport=S_&&(FUSS.sport()||!!S_.sw),an=!li&&sport"),("&&(S_.zuFuss||S_.be||S_.fuss||S_.puP!==undefined)&&(!S_.air","&&(S_.zuFuss||S_.be||S_.fuss||S_.sw||S_.puP!==undefined)&&(!S_.air"),
 ("const sk=SK,br=sk?P.rollen&&P.rollen.g:M_.brett;if(!br)return;","const swj=!!S_.sw||BB.sw&&WA(),sk=SK&&!WA(),br=swj?(M_.surf.visible?M_.surf:M_.wake):sk?P.rollen&&P.rollen.g:M_.brett;BB.sw=swj;if(!br)return;"),
 (" if(S.zuFuss)return lauf();"," if(S.sw)return swStell(S,lauf);\n if(S.zuFuss)return lauf();"),
 ("const c=b.children[0].material;c.color.set('#8a5f38')","if(S_.sw)b.visible=true;const c=b.children[0].material;c.color.set(S_.sw?'#1c2128':'#8a5f38')"),
 ("seilBild(R,f,mm);","seilBild(R,f,mm);handleBild(mode!=='end');"),
 ("P.pawF.getWorldPosition(a);const b=w?","P.pawF.getWorldPosition(a);swHand(R,a);const b=w?"),
 ("foxP.rotation.set(gp,0,f?0:","foxP.rotation.set(R.sw?0:gp,R.sw?-(last.swr=(last.swr||0)+(R.sw.th-(last.swr||0))*Math.min(1,dtR*5)):(last.swr=0),f||R.sw?0:"),
 (" let w=C.h,di=6.9+C.k*.72,"," C.sw=(C.sw||0)+((R.sw?R.sw.cam||0:0)-(C.sw||0))*(1-Math.exp(-dtR*2.6));let w=C.h+C.sw,di=6.9+C.k*.72,")])
# Runde 95: Lawine im offenen Gelände
N('r3.js',[("P.law.visible=R.law!==undefined;if(P.law.visible){","P.law.visible=R.law!==undefined||!!R.lw;lawBloecke(R);if(R.lw)lawBild(R);else if(P.law.visible){")])
N('index.html',[(" wstart:{l:"," lawi:{l:'Lawinen abseits der Piste',v:[['Warnung und Lawine',1],['aus',0]]},\n wstart:{l:"),("const DESC={","const DESC={lawi:'Im steilen Hang abseits der Piste warnt das Spiel, danach kann es losgehen. Zur Seite oder ins Flache kommst du weg. Auf dem echten Berg zuerst das Bulletin auf slf.ch lesen.',"),("'wett','aufg'","'wett','lawi','aufg'")])
# Runde 77: in der Rampe und im Becken kein ungewolltes Abheben von der Wand
N('spiel.js',[("if(!can||s.grind||!haveYaw)s.bu=null","if(!can||s.grind||s.ra||!haveYaw)s.bu=null"),("if(s.prT>.4)punkte(","if(s.prT>.4&&!s.ra)punkte("),("if(!imPipe&&!kante&&!(s.pf>6)","if(!imPipe&&!kante&&!(s.ra&&s.ra.L)&&!(s.pf>6)")])
# Runde 63 (Nero 29.12., 11:57): Knopf Dreh macht auch in der Luft Vierteldrehungen, die stehen bleiben. Erst kurz vor der Landung dreht das Brett von selbst gerade. Wischen und Trick-Plätze geben weiter 360. Knopf Mitte richtet auch das Brett aus
N('parks.js',[("function handSpin(r){","function handSpin(r,vi){"),
 ("H.zr=0;H.zl=r;H.zt=s.air?Math.round(H.zt/180)*180+r*360:","H.zr=0;H.zl=r;if(s.air&&vi){if(!H.vd){H.vd=1;H.vb=Math.round(H.z/180)*180}H.zt=Math.round(H.zt/90)*90+r*90}else H.zt=s.air?Math.round(H.zt/180)*180+r*360:"),
 ("(mm<=180?-1:1):(HAND.zl||1))}","(mm<=180?-1:1):(HAND.zl||1),1)}"),
 ("if(dr){H.zr=H.zl=dr;","if(dr){H.vd=0;H.zr=H.zl=dr;"),
 (" if(s.air&&s.airT>.1&&!H.zr&&Math.abs(Math.round(H.zt/90))%2===1)H.zt+=(H.zl||1)*90;"," if(!s.air)H.vd=0;\n if(s.air&&s.airT>.1&&!H.zr&&Math.abs(Math.round(H.zt/90))%2===1){if(!H.vd)H.zt+=(H.zl||1)*90;else if(restZeit()<.36){const e=Math.round(H.zt/90)*90-H.vb;H.zt=H.vb+(Math.abs(e)<=90?0:e+Math.sign(e)*90)}}"),
 ("ab(B('hm'),()=>{HAND.nul=8})","ab(B('hm'),()=>{if(typeof MITTE!=='undefined')MITTE.hand();else HAND.nul=8})")])
shutil.copy(E+'offen.js',P+'offen.js');shutil.copy(E+'toeff.glb',P+'toeff.glb');shutil.copy(E+'toeff-e.glb',P+'toeff-e.glb');
for n in ('csg','gondel','sessel'):shutil.copy(E+n+'.glb',P+n+'.glb')
shutil.copy(E+'bahn10.js',P+'bahn10.js');shutil.copy(E+'laaxdem.js',P+'laaxdem.js');shutil.copy(E+'laaxosm.js',P+'laaxosm.js')
s=open(P+'index.html').read()
import re
m=re.search(r'window\.STAND="[^"]*"',s);s=s.replace(m.group(0),'window.STAND="V10 · '+STAND+'"')
assert s.count("'parks.js',")==1;s=s.replace("'parks.js',","'parks.js','laaxdem.js','laaxosm.js','bahn10.js','offen.js','rider10.js',")
s=s.replace('Kantenfuchs 9.1','Kantenfuchs 10')
shutil.copy(E+'menu10.js',P+'menu10.js');shutil.copy(E+'chkarte.js',P+'chkarte.js');shutil.copy(E+'spots10.js',P+'spots10.js');shutil.copy(E+'tricks10.js',P+'tricks10.js');shutil.copy(E+'rider10.js',P+'rider10.js')
z="<script>document.write('<script type=\"module\"";assert s.count(z)==1;s=s.replace(z,"<script>document.write('<script src=\"menu10.js?v='+encodeURIComponent(STAND)+'\"><\\/script>')</script>\n"+z)
assert s.count(z)==1;s=s.replace(z,"".join("<script>document.write('<script src=\"%s?v='+encodeURIComponent(STAND)+'\"><\\/script>')</script>\n"%n for n in ('chkarte.js','spots10.js','tricks10.js'))+z)
open(P+'index.html','w').write(s)
shutil.copy(E+'hand10.js',P+'hand10.js');shutil.copy(E+'profil10.js',P+'profil10.js');shutil.copy(E+'skate10.js',P+'skate10.js')
_p=open(P+'parks.js').read();_a=_p.index("const U=document.createElement('div');U.id='handui'");_b=_p.index("// Tageszeit wählbar",_a);_q=_p[_a:_b]
_z="cx=r.left+r.width/2;cy=r.top+r.height/2";assert _q.count(_z)==1;_q=_q.replace(_z,"[cx,cy]=HXY({clientX:r.left+r.width/2,clientY:r.top+r.height/2})").replace('e.clientX','HXY(e)[0]').replace('e.clientY','HXY(e)[1]')
_k=_p[:_a].replace("env(safe-area-inset-left)","var(--sl,env(safe-area-inset-left))").replace("env(safe-area-inset-right)","var(--sr,env(safe-area-inset-right))")
_h="// Punkt auf dem Schirm in Spielkoordinaten: das Bild kann gedreht sein (Bildformat fest)\nfunction HXY(e){const R=document.getElementById('root'),m=/matrix\\(([^)]+)\\)/.exec(getComputedStyle(R).transform),M=m?m[1].split(',').map(Number):[1,0],x=e.clientX-innerWidth/2,y=e.clientY-innerHeight/2;return[x*M[0]+y*M[1]+R.clientWidth/2,-x*M[1]+y*M[0]+R.clientHeight/2]}\n"
open(P+'parks.js','w').write(_h+_k+_q+_p[_b:])
_o=open(P+'offen.js').read();_z="U.append(G,Q);document.body.appendChild(U);";assert _o.count(_z)==1;_o=_o.replace(_z,"U.append(G,Q);(document.getElementById('root')||document.body).appendChild(U);").replace("#beinui.hd{right:calc(212px + env(safe-area-inset-right))","#beinui.hd{right:calc(212px + var(--sr,env(safe-area-inset-right)))").replace("klem(H/390,.85,2)","klem(Math.min(H/390,W/430),.8,2)");open(P+'offen.js','w').write(_o)
_m=open(P+'menu10.js').read();assert _m.count("['hand','bwb','bwd','stick','wisch','anschl']")==1;_m=_m.replace("['hand','bwb','bwd','stick','wisch','anschl']","['hand','wisch','ruck','vib','stick','bwb','bwd','anschl']");open(P+'menu10.js','w').write(_m)
_i=open(P+'index.html').read();_z="""<script>document.write('<script src="tricks10.js?v='+encodeURIComponent(STAND)+'"><\\/script>')</script>\n""";assert _i.count(_z)==1;_i=_i.replace(_z,_z+_z.replace('tricks10','hand10')+_z.replace('tricks10','profil10')+_z.replace('tricks10','skate10'));open(P+'index.html','w').write(_i)
_p=open(P+'parks.js').read()
for _x,_y in (("B(c).style.display=CFG.wisch?'none':'block'","B(c).style.display=CFG.wisch&&CFG.wisch!==3?'none':'block'"),("if(CFG.wisch===2&&dy<-20&&!S.grind)","if(CFG.wisch>=2&&dy<-20&&!S.grind)"),("if(typeof trickWisch==='function'&&trickWisch(","if(CFG.wisch===3&&!(OFFEN.an&&(OFFEN.W.surf||OFFEN.W.flieg||OFFEN.W.mx))){const d=Math.round(Math.atan2(dx,-dy)/(Math.PI/4)+8)%8;if(!SB()&&(d===2||d===6))handSpin(d===2?1:-1);else WI.flip(d);return}\n   if(typeof trickWisch==='function'&&trickWisch(")):
 assert _p.count(_x)==1,_x;_p=_p.replace(_x,_y)
_p=_p.replace("#handui .hw{position:fixed;","#handui .hw{z-index:-1;position:fixed;");open(P+'parks.js','w').write(_p)
# Reparatur (Nero 31.12., 19:04: «in Variante 10 nur noch das Nötigste reparieren»): Sessions auf Zeit hörten nie auf, weil «function fertig» in spots10.js das fertig() des Spiels überschrieb; dazu einzelne unmögliche Bildpunkte, die als bunter Fleck aufblitzten
_t=open(P+'spots10.js').read();assert _t.count('fertig()')==3;open(P+'spots10.js','w').write(_t.replace('fertig()','filterNeu()'))
_t=open(P+'optik.js').read()
for _a,_b in [('vec3 k=min(texture2D(a,v+o).rgb,vec3(14.));', 'vec3 k=texture2D(a,v+o).rgb;k=vec3(k.r>0.?min(k.r,14.):0.,k.g>0.?min(k.g,14.):0.,k.b>0.?min(k.b,14.):0.);'), ('void main(){vec3 c=texture2D(a,v).rgb;vec3 n=(texture2D(a,v+vec2(px.x,0.)).rgb+texture2D(a,v-vec2(px.x,0.)).rgb+texture2D(a,v+vec2(0.,px.y)).rgb+texture2D(a,v-vec2(0.,px.y)).rgb)*.25;', 'vec3 ok(vec3 k){return vec3(k.r>0.?min(k.r,90.):0.,k.g>0.?min(k.g,90.):0.,k.b>0.?min(k.b,90.):0.);}\nvoid main(){vec3 c=ok(texture2D(a,v).rgb);vec3 n=(ok(texture2D(a,v+vec2(px.x,0.)).rgb)+ok(texture2D(a,v-vec2(px.x,0.)).rgb)+ok(texture2D(a,v+vec2(0.,px.y)).rgb)+ok(texture2D(a,v-vec2(0.,px.y)).rgb))*.25;')]:
 assert _t.count(_a)==1;_t=_t.replace(_a,_b)
open(P+'optik.js','w').write(_t)
# Runde 87: ohne Netz spielbar. Eigene Module tragen den Stand im Namen, damit alte und neue Dateien sich nie mischen; sw.js legt alles ab
import re,json
from urllib.parse import quote
_S=re.search(r'window\.STAND="([^"]+)"',open(P+'index.html').read()).group(1);_v='?v='+quote(_S,safe="!'()*-._~")
for _n in ('r3.js','mensch.js','optik.js','stadtbild.js','logo.js'):
 _t=open(P+_n).read();_t=re.sub(r"from '\./(mensch|optik|stadtbild|logo)\.js'",lambda m:"from './%s.js%s'"%(m.group(1),_v.replace("'","%27")),_t);open(P+_n,'w').write(_t)
_L=sorted(os.path.relpath(os.path.join(d,f),P) for d,_,F in os.walk(P) for f in F if f!='sw.js')
_s=open(E+'sw10.js').read().replace("/*STAND*/''",json.dumps(_S,ensure_ascii=False)).replace('/*DATEIEN*/[]',json.dumps(_L));open(P+'sw.js','w').write(_s)
_i=open(P+'index.html').read();_z='</body></html>';assert _i.count(_z)==1
_i=_i.replace(_z,"""<script>if('serviceWorker'in navigator&&/^https:|^http:\\/\\/localhost/.test(location.href)&&!window.MPFAD)addEventListener('load',()=>setTimeout(()=>{const da=()=>{const e=document.getElementById('stand');if(e&&!e.dataset.o){e.dataset.o=1;e.textContent+=' · ohne Netz spielbar'}};navigator.serviceWorker.register('sw.js').then(()=>navigator.serviceWorker.ready).then(da).catch(()=>{})},1500))</script>
"""+_z);open(P+'index.html','w').write(_i)
print('V10 gebaut:',STAND)

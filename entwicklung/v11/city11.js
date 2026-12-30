
// ===== Variante 11, Runde 5 (Nero 30.12.: reale Spots): die Stadtwelle an der Geroldstrasse in Zürich =====
// Aus der Karte: Lage, Plattform 32 × 32 m, Becken 9,1 × 17,3 m, Häuser, Gleise, Hardbrücke, Prime Tower. Nach Fotos: blaue Polster, Terrasse mit Zeltdächern und Schirmen am Einlauf, schräge Betonwand mit Bildschirm am unteren Ende, Palmen, Gleisfeld dahinter
// Geschätzt: alle Höhen auf der Plattform (sie steht rund 4 m über den Gleisen), Wellenhöhe, Möblierung. Keine echten Schriftzüge
{const DU=30.3,DO=47.6,BO=-1.9,PL=ZHOSM.plat,PX=[-13.2,18.5],PD=[28.6,60.5];
 surfWelt('osurf3',{B:9.1,H:1.15,L:4.8,mauer:1.7,hang:.0001,sicht:460,saum:300,deko(H,B,DC){const {O,r}=H;
  for(const [i,h] of ZHOSM.h.entries()){const [x,d,b,tf,hh,ro,f,n]=h;if(n==='Prime Tower'){O({t:'turm11',x,d,b,tf,h:hh,ro,w:1});continue}O({t:'bau',x,d,b,tf,h:hh,ro,k:i*3+1,u:1,f:/^#|steel/.test(f)?(f==='lightsteelblue'?'#a9b9cc':f):['#cfc8ba','#b8b4aa','#d6cbb6','#a9a49b','#c4b49c'][i%5]})}
  O({t:'zuerich11',x:0,d:38,w:1});
  // Gäste: Terrasse am Einlauf, Ränder links und rechts
  for(let i=0;i<30;i++){const x=-12+r()*29,d=49+r()*7.6;O({t:'leute',x,d,n:1+Math.floor(r()*3),k:i*7+2,ab:.75+r()*.5,hy:1,ro:r()*6.28,dreh:r()<.7?undefined:r()*6})}
  for(const [x,d,n,k,ro] of [[-7.4,41.5,2,33,.2],[-9.3,38,2,5,.9],[7.4,44,2,38,-.2],[8.6,34.5,2,41,.4],[-10.6,33.4,1,12,2]])O({t:'leute',x,d,n,k,ab:1.15,hy:.32,ro});
  for(let i=0;i<46;i++){const a=r(),x=-62+a*22+(r()-.5)*10,d=74+a*16+(r()-.5)*40;O({t:'baum',x,d,s:.7+r()*.6,k:Math.floor(r()*3)})}}});
 const W=OW.osurf3,Y0=W.Y,b0=W.boden,w0=W.wasser,m0=W.wasserM,drin=d=>d>DU&&d<DO;
 const platt=(x,d)=>glatt((x-PX[0]+1.4)/1)*glatt((PX[1]+1.4-x)/1)*glatt((d-PD[0]+1.4)/1)*glatt((PD[1]+1.4-d)/1);
 W.Y=(x,d)=>{if(d>DU-1&&d<DO+1&&Math.abs(x)<5.9)return Y0(0,Math.max(DU,Math.min(DO,d)))-.5;const p=platt(x,d);return BO+(1.7-BO)*p};
 W.boden=()=>[0,1,0,0];W.wasserM=(x,d)=>drin(d)?m0(x,d):-30;W.wasser=(x,d)=>drin(d)?w0(x,d):-1e9;W.flug=t=>[9*Math.sin(t*.12),30+14*Math.sin(t*.09)];
 PARKS.osurf3.unter='Stadtwelle Zürich, bei der Hardbrücke. Das Becken steht auf einer Plattform neben dem Gleisfeld, vor dir die Terrasse, hinter dir fahren die Züge. Nach Karte und Fotos gebaut, Höhen geschätzt. Du bleibst auf der Welle stehen: links und rechts lehnen fährt Bögen, nach vorn rutschst du ins Tal, nach hinten hoch zur Lippe.'}

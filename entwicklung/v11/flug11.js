
// ===== Variante 11, Runde 4 (Nero 30.12.: Gleitschirm an echten Orten, der ganze Laax-Berg): Laax aus der Luft =====
// Gelände, Häuser und Lifte sind die der Welt laax (Massstab 1:2). Startplätze Crap Sogn Gion Süd und Nord sowie Landeplätze Larnags, Plaun und Flims nach den Koordinaten des Vol Liber Grischun (LV95). Falera liegt ausserhalb der Karte
// Geschätzt: Starts am Vorab, an der La Siala und in Nagens, alle Thermikstellen
{const L=OW.laax,g=(E,N)=>[(2736000-E)/2,(1195000-N)/2],LPS={larnags:['Larnags',...g(2738547,1187490)],plaun:['Plaun',...g(2736926,1189912)],flims:['Flims',...g(2740555,1188855)]},
 TH=[[330,3330,95,3.6],[-300,3560,110,3.8],[-880,3700,100,3.4],[-700,2900,115,3.6],[-1500,3000,110,3.6],[-1250,2150,105,3.4],[1100,3050,110,3.4],[1450,1500,110,3.2],[300,2350,105,3.4],[-1950,2700,100,3.5]];
 const F=OW.olaaxf=Object.create(L);Object.assign(F,{flieg:1,TH,WINDX:-1.1,LEE:-.16,BASIS:430,HANG:1,LPS,thSt:(i,t)=>.8+.2*Math.sin(t/38+i*1.7),WENDE:[],kacheln:3,sicht:520,radar:420,start(s){F.R=[]},startOrt:e=>[e.x,e.a],
  fernWald:(x,d)=>Object.values(LPS).some(q=>Math.hypot(x-q[1],d-q[2])<75)?0:L.fernWald(x,d),
  radarZ(G,f,k){L.radarZ.call(F,G,f,k);for(const t of TH){const q=f(t[0],t[1]);G.fillStyle='rgba(255,255,255,.7)';G.strokeStyle='rgba(40,70,110,.6)';G.lineWidth=k;G.beginPath();G.arc(q[0],q[1],5*k,0,6.3);G.fill();G.stroke()}const l=F.LP,q=f(l[0],l[1]);G.strokeStyle='#d6336c';G.lineWidth=2.5*k;G.beginPath();G.arc(q[0],q[1],7*k,0,6.3);G.stroke()},
  bau(H){const {O}=H;L.bau(H);for(let i=OBJ.length-1;i>=0;i--){const o=OBJ[i];if((o.t==='baum'||o.t==='fels'||o.t==='kick'||o.t==='rail')&&Object.values(LPS).some(q=>Math.hypot(o.x-q[1],o.d-q[2])<45))OBJ.splice(i,1)}
   TH.forEach((t,i)=>O({t:'thermik',x:t[0],d:t[1],R:t[2],k:i,B:F.BASIS,lee:F.LEE}));for(const k in LPS)O({t:'lande11',x:LPS[k][1],d:LPS[k][2],n:LPS[k][0],w:1})}});
 Object.defineProperty(F,'LP',{get(){const q=LPS[typeof S!=='undefined'&&S&&S.E&&S.E.lp||'larnags'];return[q[1],q[2]]}});
 WELTEN.olaaxf=Object.assign({},WELTEN.laax);TUNNEL.olaaxf=TUNNEL.laax||[];
 PARKS.olaaxf={name:'Laax aus der Luft',sport:'Gleitschirm',unter:'Laax aus der Luft. Der ganze Berg nach echten Höhen, mit den Startplätzen am Crap Sogn Gion und den Landeplätzen Larnags, Plaun und Flims. Wiegen lenkt, nach vorn macht schnell, nach hinten bremst. Unter den Wolken steigt es.',licht:PARKS.spitz.licht};
 const [sx,sd]=g(2735547,1188521),[nx,nd]=g(2735710,1188630);
 PARKS.olaaxf.ev=[{id:'lf1',name:'Crap Sogn Gion Süd nach Larnags',sub:'Der Klassiker: Start nach Süden, Landung bei der Talstation.',a:sd,x:sx,th:22,lp:'larnags',med:[600,1100,1500]},{id:'lf2',name:'Crap Sogn Gion Nord nach Plaun',sub:'Der Winterstart Richtung Osten, kurzer Flug auf 1620 Meter.',a:nd,x:nx,th:-112,lp:'plaun',med:[600,1000,1400]},
  {id:'lf3',name:'Vorab Gletscher nach Larnags',sub:'Ganz oben los, über den halben Berg.',a:1125,x:1545,th:-35,lp:'larnags',med:[700,1300,2000]},{id:'lf4',name:'La Siala nach Flims',sub:'Über Nagens und Startgels bis auf die Wiese bei den Bergbahnen.',a:690,x:700,th:-48,lp:'flims',med:[700,1300,2000]},
  {id:'lf5',name:'Thermikflug am Crap Sogn Gion',sub:'Drei Minuten oben bleiben. Jeder Meter, den du steigst, zählt.',a:sd,x:sx,th:22,lp:'larnags',zeitO:180,steig:1,med:[300,700,1300]},{id:'lf6',name:'Freier Flug ab Nagens',sub:'Ohne Ziel. Flieg, solange dich die Luft trägt.',a:1720,x:-440,th:-30,lp:'flims'}];PARKS.olaaxf.sp=[]}

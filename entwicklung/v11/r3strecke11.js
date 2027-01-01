// ===== Variante 11, Runde 87: Strasse Erlinsbach–Aarau in 3D (Daten strecke11d.js, Welt strecke11.js) =====
function streckeBau(o){const g=new T.Group(),W=OFFEN.W,Y=(x,d)=>W.Y(x,d),A=new T.Group(),G=STRA.B;A.position.set(-o.x,-Y(o.x,o.d),o.d);g.add(A);dorfHaeuser(A,Y,STRA.P);stadtNetz(A,Y,G,STRA.st.filter(s=>s.r||s.p.some(p=>STRA.fern(p[0],p[1])<170)),[]);
 // Aare: Fläche auf dem geschätzten Spiegel, das Ufer schneidet sie sauber
 {const L=[],N=[],S=8;for(let x=900;x<G[1];x+=S)for(let d=G[2];d<G[3]-200;d+=S){let k=0;for(const a of [-12,0,12])for(const b of [-12,0,12])if(STRA.kl(x+4+a,d+4+b)===2)k=1;if(!k)continue;const y0=STRA.sp(x),y1=STRA.sp(x+S);for(const [a,b] of [[0,0],[S,0],[S,S],[0,0],[S,S],[0,S]]){L.push(x+a,a?y1:y0,-(d+b));N.push(0,1,0)}}const e=new T.BufferGeometry();e.setAttribute('position',new T.Float32BufferAttribute(L,3));e.setAttribute('normal',new T.Float32BufferAttribute(N,3));const m=new T.Mesh(e,new T.MeshStandardMaterial({color:'#2f6d78',roughness:.14,metalness:.15,envMapIntensity:1.3}));m.receiveShadow=true;A.add(m)}
 // Brücke über den Erzbach: Geländer beidseits
 {const t=new Teile(),w=STRA.weg(140,-48),B=STRA.W;for(const s of [-1,1])for(const h of [.55,1.05]){let v=null;for(let u=w.u-15;u<=w.u+15;u+=3){const p=AVK.bei(B,u,1),x=p[0]+p[3]*s*5.5,d=p[1]-p[2]*s*5.5,q=[x,Y(x,d)+h,-d];if(v)t.stab(v,q,.035,'#8b959c',6);if(h>1)t.stab([x,Y(x,d)-.1,-d],q,.035,'#8b959c',6);v=q}}const m=new T.Mesh(t.fertig(),BKUN);m.castShadow=true;A.add(m)}
 return g}
INNEN11.strecke11=streckeBau;

// ===== Variante 11, Runde 19: die echte Umgebung der Betonoase (Daten in torfosm11.js). Ausserhalb des Parks folgt der Boden den wirklichen Höhen =====
const TORFE=(()=>{let H=null;const F=()=>{const g=FERNA[0],b=atob(g.s);H=new Float32Array(b.length/2);for(let i=0;i<H.length;i++)H[i]=(b.charCodeAt(2*i)|b.charCodeAt(2*i+1)<<8)*g.k-382.6};
 return{y(x,d){const r=Math.max(Math.abs(x+19)-45,Math.abs(d-60)-56);if(r<40)return 0;if(!H)F();const g=FERNA[0],u=klem((2647064-x-g.e0)/g.de,0,g.nx-1.001),v=klem((1249264-(d-82)-g.n0)/g.dn,0,g.ny-1.001),i=Math.floor(u),j=Math.floor(v),a=u-i,c=v-j,o=j*g.nx+i;return((H[o]*(1-a)+H[o+1]*a)*(1-c)+(H[o+g.nx]*(1-a)+H[o+g.nx+1]*a)*c)*glatt((r-40)/200)},
 // Bodenklasse: 0 Stadt, 1 Wiese, 2 Brache, 3 Bahn, 4 Hof, 5 Garten, 6 Wald, 7 Wasser
 kl(x,d){const k=TORF.kl,i=Math.round((x-k.x)/k.s),j=Math.round((d-k.d)/k.s);return i<0||j<0||i>=k.nx||j>=k.nd?0:+k.z[j*k.nx+i]}}})();
{const W=OW.obeton,y0=W.Y;W.Y=(x,d,o)=>y0(x,d,o)+TORFE.y(x,d);
 const b0=SKW.obeton;W.boden=(x,d)=>{const b=b0(x,d);if(b[0]<.02)return b;const k=TORFE.kl(x,d),m=k===2?[.35,0,.0,.65]:k===3?[.1,0,0,.9]:k===4||k===0?[.25,.6,0,.15]:[1,0,0,0],n=vnoise(x/7+3,d/7);const g=klem(m[0]+(n-.5)*(k===2?1.1:.3),0,1),r=1-m[0]||1,f=(1-g)/r;return[1-(1-b[0])-b[0]*(1-g),b[1]+b[0]*m[1]*f,b[2],b[3]+b[0]*m[3]*f]};
 const bau0=W.bau;W.bau=function(H){bau0.call(this,H);
  // die erfundenen Häuser weichen den echten
  for(let i=OBJ.length-1;i>=0;i--){const o=OBJ[i];if(o.t==='bau'&&(o.x===44&&o.d===66||o.x===-8&&o.d===134||o.x===-86&&o.d===60))OBJ.splice(i,1)}
  H.O({t:'torf11',x:-19,d:60,w:1});for(const [x,d] of TORF.b)if(Math.max(Math.abs(x+19)-46,Math.abs(d-60)-57)>0)H.O({t:'baum',x,d,s:1.1+.5*vnoise(x,d),k:1+(x&1)});
  const r=H.r;for(let i=0,n=0;i<900&&n<120;i++){const x=-200+r()*362,d=-110+r()*340;if(Math.max(Math.abs(x+19)-48,Math.abs(d-60)-60)<0)continue;const k=TORFE.kl(x,d);if(!(k===1||k===5||k===6||k===2&&r()<.12)||TORFE.zu(x,d))continue;n++;H.O({t:'baum',x,d,s:.7+r()*.9,k:Math.floor(r()*3)})}}}
// Steht dort ein Haus oder eine Strasse?
TORFE.zu=(x,d)=>{for(const h of TORF.h){let a=0;const n=h.length;if(Math.abs(h[2]/2-x)>90||Math.abs(h[3]/2-d)>90)continue;let q=1e9;for(let i=2,j=n-2;i<n;j=i,i+=2){const xi=h[i]/2,di=h[i+1]/2,xj=h[j]/2,dj=h[j+1]/2;if(di>d!==dj>d&&x<(xj-xi)*(d-di)/(dj-di)+xi)a=!a;q=Math.min(q,Math.hypot(xi-x,di-d))}if(a||q<3)return 1}
 for(const s of TORF.st)for(let i=2;i<s.length-2;i+=2){const ax=s[i]/2,ad=s[i+1]/2,ex=s[i+2]/2-ax,ed=s[i+3]/2-ad,t=klem(((x-ax)*ex+(d-ad)*ed)/(ex*ex+ed*ed||1),0,1);if(Math.hypot(x-ax-ex*t,d-ad-ed*t)<s[0]/2+2)return 1}
 for(const g of TORF.gl)for(let i=0;i<g[1].length-1;i++){const a=g[1][i],b=g[1][i+1],ex=b[0]-a[0],ed=b[1]-a[1],t=klem(((x-a[0])*ex+(d-a[1])*ed)/(ex*ex+ed*ed||1),0,1);if(Math.hypot(x-a[0]-ex*t,d-a[1]-ed*t)<5)return 1}return 0};

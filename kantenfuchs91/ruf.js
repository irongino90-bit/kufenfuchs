// Kommando «Ausrichten» aus dem Mikrofon. Zwei Wege: 1) das Lautmuster Stimme, Zischen, Stimme, Zischen (Au-s-ri-cht-en), ohne Anlernen;
// 2) eigene Aufnahmen: dreimal vorsprechen, danach wird jeder Ruf mit diesen drei verglichen. Es wird nichts gespeichert ausser den groben Klangwerten auf dem Handy.
const RUF={F:null,U:[],an:0,still:0,lern:null,V:[],thr:.2,meld:'',B:null};
try{const q=JSON.parse(localStorage.getItem('kf91_ruf')||'null');if(q&&q.V&&q.V.length===3){RUF.V=q.V;RUF.thr=q.thr}}catch(e){}
function rufBand(sr){const n=512,hz=sr/1024,K=14,B=[];for(let j=0;j<=K;j++)B.push(Math.min(n-1,Math.max(2,Math.round(180*Math.pow(8800/180,j/K)/hz))));return RUF.B=B}
// Abstand zweier Rufe: zeitlich dehnbarer Vergleich der Klangformen
function rufAbstand(a,b){const n=a.length,m=b.length,I=1e9;let P=new Float32Array(m+1).fill(I);P[0]=0;let L=new Float32Array(m+1);for(let i=1;i<=n;i++){const Q=new Float32Array(m+1).fill(I),M=new Float32Array(m+1);const lo=Math.max(1,Math.floor(i*m/n-m*.28)),hi=Math.min(m,Math.ceil(i*m/n+m*.28));for(let j=lo;j<=hi;j++){const x=a[i-1],y=b[j-1];let s=0;for(let k=0;k<x.length;k++)s+=x[k]*y[k];const d=1-s;let v=P[j-1],l=L[j-1];if(P[j]<v){v=P[j];l=L[j]}if(Q[j-1]<v){v=Q[j-1];l=M[j-1]}Q[j]=v+d;M[j]=l+1}P=Q;L=M}return P[m]>=I?9:P[m]/L[m]}
const rufNorm=N=>{let s=0;const m=N.reduce((a,b)=>a+b,0)/N.length*.6,o=N.map(v=>v-m);for(const v of o)s+=v*v;s=Math.sqrt(s)||1;return o.map(v=>v/s)};
// Lautfolge aus V (Stimme), S (Zischen) und Pausen
function rufMuster(U){const R=[];for(const f of U){const c=f.hi>.04&&f.hi>f.lo*.98?'S':f.lo>.045?'V':'-';if(R.length&&R[R.length-1][0]===c)R[R.length-1][1]+=f.dt;else R.push([c,f.dt])}
 const Q=R.filter(q=>q[0]!=='-'&&q[1]>=24),M=[];for(const q of Q)if(M.length&&M[M.length-1][0]===q[0])M[M.length-1][1]+=q[1];else M.push(q.slice());
 RUF.letzt=M.map(q=>q[0]+Math.round(q[1])).join(' ');const s=M.map(q=>q[0]).join(''),d=M.map(q=>q[1]);
 return s==='VSVSV'&&d[0]>70&&d[0]<660&&d[1]>35&&d[1]<260&&d[2]>25&&d[2]<340&&d[3]>30&&d[3]<330&&d[4]>30&&d[4]<340}
// ein Bild lang zuhören; gibt true zurück, sobald das Kommando fertig gesprochen ist
function rufHoer(fb,dt,sr){const B=RUF.B||rufBand(sr),K=14,b=[];for(let j=0;j<K;j++){let s=0,n=0;for(let i=B[j];i<Math.max(B[j]+1,B[j+1]);i++){s+=fb[i];n++}b.push(s/n/255)}
 const F=RUF.F||(RUF.F=b.slice()),N=b.map((v,j)=>{F[j]+=(v-F[j])*(RUF.an?(v<F[j]?.05:.0008):RUF.n0<20?.3:v<F[j]?.05:.03);return Math.max(0,v-F[j]-.05)});
 RUF.n0=(RUF.n0||0)+1;const m=(a,z)=>{let s=0;for(let j=a;j<z;j++)s+=N[j];return s/(z-a)},lo=m(1,7),hi=m(10,14),E=Math.max(lo,hi,m(0,K));
 RUF.gl=(RUF.gl||0)+(E-(RUF.gl||0))*.5;if(RUF.gl>Math.max(.05,RUF.an?RUF.pk*.3:0)){RUF.pk=RUF.an?Math.max(RUF.pk,RUF.gl):RUF.gl;RUF.still=0;RUF.an=1;RUF.U.push({N,lo,hi,dt});if(RUF.U.length>260){RUF.U=[];RUF.an=0;RUF.n0=0}return false}
 if(!RUF.an)return false;RUF.still+=dt;if(RUF.still<240){RUF.U.push({N,lo,hi,dt});return false}
 const U=RUF.U;RUF.U=[];RUF.an=0;while(U.length&&Math.max(U[U.length-1].lo,U[U.length-1].hi)<.045)U.pop();const T=U.reduce((a,u)=>a+u.dt,0);if(T<330||T>2600)return false;
 const X=[];{const n=Math.max(12,Math.min(90,Math.round(T/20)));for(let i=0;i<n;i++)X.push(rufNorm(U[Math.min(U.length-1,Math.floor(i*U.length/n))].N))}
 if(RUF.lern){RUF.lern.push(X);if(RUF.lern.length===3){const V=RUF.lern,D=[rufAbstand(V[0],V[1]),rufAbstand(V[0],V[2]),rufAbstand(V[1],V[2])],g=Math.max(...D);if(g>.34){RUF.lern=[];RUF.meld='Die drei klangen zu verschieden. Nochmals, dreimal gleich.'}else{RUF.V=V.map(v=>v.map(z=>z.map(q=>Math.round(q*100)/100)));RUF.thr=Math.min(.2,Math.max(.13,g*1.25));RUF.lern=null;RUF.meld='Gelernt. Ab jetzt reicht dein Ruf.';try{localStorage.setItem('kf91_ruf',JSON.stringify({V:RUF.V,thr:RUF.thr}))}catch(e){}}}else RUF.meld='Gut, noch '+(3-RUF.lern.length)+'-mal.';return false}
 const mu=rufMuster(U),ab=RUF.V.length?Math.min(...RUF.V.map(v=>rufAbstand(X,v))):9;RUF.ab=ab;return RUF.V.length?ab<RUF.thr||mu&&ab<RUF.thr*1.3:mu}

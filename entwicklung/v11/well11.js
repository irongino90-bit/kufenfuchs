// Runde 84: Wellenbild aus vielen laufenden Wellen mit spitzen Kämmen statt weicher Flecken; Schaummuster als Netz aus Blasen. 512 Punkte, kachelbar
let WT=null;function wellTex(){if(WT)return WT;const N=512,H=new Float32Array(N*N),A=new Float32Array(N*N),D=new Uint8Array(N*N*4);let z=4711;const r=()=>{z=z*16807%2147483647;return z/2147483647};
 const SI=new Float32Array(4096);for(let i=0;i<4096;i++){const s=Math.sin(i/4096*6.283185);SI[i]=1-2*Math.pow(Math.abs(s),.75)}
 for(let i=0;i<46;i++){const k=5+Math.floor(27*Math.pow(r(),1.5)),w=(r()+r()+r()-1.5)*1.7,kx=Math.round(k*Math.sin(w)),ky=Math.round(k*Math.cos(w)),ph=r()*4096|0,am=Math.pow(Math.hypot(kx,ky)||1,-.95);for(let y=0;y<N;y++)for(let x=0,o=y*N;x<N;x++)H[o+x]+=am*SI[((kx*x+ky*y)*4+ph)&4095]}
 // leicht verzogen, damit keine geraden Linien bleiben
 const B=new Float32Array(N*N),W1=(x,y)=>6*Math.sin(x/N*12.566+1)+4*Math.sin((x+2*y)/N*18.85),W2=(x,y)=>6*Math.sin(y/N*12.566+2)+4*Math.sin((y-x)/N*25.13);for(let y=0;y<N;y++)for(let x=0;x<N;x++){const u=x+W1(x,y)+N*4,v=y+W2(x,y)+N*4,i=u|0,j=v|0,a=u-i,b=v-j,k=(p,q)=>H[q%N*N+p%N];B[y*N+x]=(k(i,j)*(1-a)+k(i+1,j)*a)*(1-b)+(k(i,j+1)*(1-a)+k(i+1,j+1)*a)*b}
 let m=0,s=0;for(const v of B)m+=v;m/=N*N;for(const v of B)s+=(v-m)*(v-m);s=Math.sqrt(s/N/N);for(let i=0;i<N*N;i++)H[i]=.5+(B[i]-m)/s*.125;
 // Schaum: grosse Flecken, darin ein Netz (Abstand zur Zellgrenze)
 const fl=(f,sd)=>{const w=new Float32Array(f*f);z=sd;for(let i=0;i<f*f;i++)w[i]=r();return(x,y)=>{const u=x/N*f,v=y/N*f,i=Math.floor(u),j=Math.floor(v);let a=u-i,b=v-j;a=a*a*(3-2*a);b=b*b*(3-2*b);const k=(p,q)=>w[(q%f)*f+p%f];return(k(i,j)*(1-a)+k(i+1,j)*a)*(1-b)+(k(i,j+1)*(1-a)+k(i+1,j+1)*a)*b}},f1=fl(9,91),f2=fl(23,37);
 const G=30,px=[],py=[];z=777;for(let i=0;i<G*G;i++){px.push(r());py.push(r())}
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const u=x/N*G+1.1*f2(y,x),v=y/N*G+1.1*f2(x,y),i=Math.floor(u),j=Math.floor(v);let a=9,b=9;for(let q=-1;q<2;q++)for(let p=-1;p<2;p++){const k=((j+q+G)%G)*G+(i+p+G)%G,dx=i+p+px[k]-u,dy=j+q+py[k]-v,l=dx*dx+dy*dy;if(l<a){b=a;a=l}else if(l<b)b=l}const e=Math.sqrt(b)-Math.sqrt(a);A[y*N+x]=.52*f1(x,y)+.24*f2(x,y)+.3*Math.exp(-e*e*26)-.0}
 const c=v=>Math.max(0,Math.min(255,Math.round(v*255)));
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const k=y*N+x,dx=H[y*N+(x+1)%N]-H[y*N+(x+N-1)%N],dy=H[((y+1)%N)*N+x]-H[((y+N-1)%N)*N+x];D[k*4]=c(.5+dx*2.6);D[k*4+1]=c(.5+dy*2.6);D[k*4+2]=c(H[k]);D[k*4+3]=c(A[k])}
 WT=new T.DataTexture(D,N,N,T.RGBAFormat);WT.wrapS=WT.wrapT=T.RepeatWrapping;WT.minFilter=T.LinearMipmapLinearFilter;WT.magFilter=T.LinearFilter;WT.generateMipmaps=true;WT.anisotropy=4;WT.needsUpdate=true;return WT}

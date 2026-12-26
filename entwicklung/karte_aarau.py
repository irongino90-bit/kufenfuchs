# Macht aus karte/aarau-karte.json (OpenStreetMap, swisstopo) die Häuser für die Aare-Welt: kantenfuchs91/aarekarte.js
# Abwicklung entlang der Flussachse: e = Bogenlänge + 800, xe = Abstand quer (rechts positiv). Aufruf: python3 karte_aarau.py
import json,math,base64,os
import numpy as np
H=os.path.dirname(os.path.abspath(__file__));K=json.load(open(H+'/karte/aarau-karte.json'))
def interp(P,S):
    P=np.array(P,float);S=np.array(S,float)
    return lambda s:np.array([np.interp(s,S,P[:,0]),np.interp(s,S,P[:,1])])
fw=interp(K['achse_west']['p'],K['achse_west']['s']);fm=interp(K['achse']['p'],K['achse']['s'])
def roh(s):
    if s<=0:return fw(s)
    if s>=126:return fm(s)
    w=s/126;w=w*w*(3-2*w);return fw(s)*(1-w)+fm(s)*w
SS=np.arange(-990,2380,5.0);A=np.array([roh(s) for s in SS])
def tang(A):
    T=np.gradient(A,axis=0);return T/np.linalg.norm(T,axis=1)[:,None]
# Wasserkanten, um die Achse im Westen in die Kanalmitte zu rücken
ED=[]
for r in K['wasser']['aussen']+K['wasser']['innen']:
    for a,b in zip(r[:-1],r[1:]):
        if math.hypot(b[0]-a[0],b[1]-a[1])<400:ED.append((a[0],a[1],b[0],b[1]))
ED=np.array(ED)
def strahl(p,n,mx=120):
    ex=ED[:,2]-ED[:,0];ey=ED[:,3]-ED[:,1];den=n[0]*ey-n[1]*ex;wx=ED[:,0]-p[0];wy=ED[:,1]-p[1]
    with np.errstate(divide='ignore',invalid='ignore'):
        t=(wx*ey-wy*ex)/den;u=(wx*n[1]-wy*n[0])/den
    ok=(np.abs(den)>1e-9)&(t>0)&(u>=0)&(u<=1)&(t<mx);return t[ok].min() if ok.any() else mx
T=tang(A);C=np.zeros(len(SS))
for i,s in enumerate(SS):
    if s<160:
        t=T[i];l=strahl(A[i],(-t[1],t[0]));r=strahl(A[i],(t[1],-t[0]))
        if l<60 and r<60:C[i]=(r-l)/2
k=np.exp(-np.arange(-12,13)**2/50.);k/=k.sum();C=np.convolve(C,k,'same')
A=A+np.stack([T[:,1],-T[:,0]],1)*C[:,None];T=tang(A)
def ab(p):
    d=(A[:,0]-p[0])**2+(A[:,1]-p[1])**2;i=int(d.argmin());t=T[i];dx=p[0]-A[i,0];dy=p[1]-A[i,1]
    return SS[i]+dx*t[0]+dy*t[1]+800,dx*t[1]-dy*t[0],math.sqrt(d[i])
def dp(P,tol):
    if len(P)<3:return P
    a,b=P[0],P[-1];mx=0;ix=0
    for i in range(1,len(P)-1):
        p=P[i];L=math.hypot(b[0]-a[0],b[1]-a[1]) or 1e-9;d=abs((b[0]-a[0])*(a[1]-p[1])-(a[0]-p[0])*(b[1]-a[1]))/L
        if d>mx:mx=d;ix=i
    return dp(P[:ix+1],tol)[:-1]+dp(P[ix:],tol) if mx>tol else [a,b]
HOCH={'garage':3,'garages':3,'shed':3,'carport':2.8,'roof':4,'allotment_house':3,'farm_auxiliary':5,'house':7.5,'detached':7.5,'semidetached_house':7.5,'terrace':8,'residential':10,'apartments':12.5,'commercial':10,'civic':11,'school':11,'church':13,'industrial':8,'warehouse':8,'hospital':15,'hotel':14,'sports_centre':9,'riding_hall':8,'kindergarten':6,'tent':4,'grandstand':7}
WEG=[(2177,299,24),(2321,418,14),(2425,165,16),(1798,82,10),(1741,11,60)]   # von Hand gebaut: Stadtkirche, Oberer Turm, Schlössli, Voliere, Kraftwerk
out=[];G=np.zeros((492,114),bool);n0=0
for b in K['gebaeude']:
    t=b['t'];art=t.get('building','')
    if not art or art=='bridge' or t.get('building:part'):continue
    P=[ab(p) for p in b['p']]
    if max(q[2] for q in P)>420:continue
    P=[(q[1],q[0]) for q in P]
    if P[0]==P[-1]:P=P[:-1]
    if len(P)<3:continue
    cx=sum(p[0] for p in P)/len(P);ce=sum(p[1] for p in P)/len(P)
    if abs(cx)>345 or ce<-40 or ce>2990:continue
    if any(math.hypot(ce-e,cx-x)<r for e,x,r in WEG):continue
    k=max(range(len(P)),key=lambda i:(P[i][0]-P[0][0])**2+(P[i][1]-P[0][1])**2);Q=dp(P[:k+1],.7)[:-1]+dp(P[k:]+[P[0]],.7)[:-1]
    if len(Q)<3:continue
    fl=abs(sum(Q[i][0]*Q[(i+1)%len(Q)][1]-Q[(i+1)%len(Q)][0]*Q[i][1] for i in range(len(Q))))/2
    if fl<14:continue
    O=b['p'];f0=abs(sum(O[i][0]*O[(i+1)%len(O)][1]-O[(i+1)%len(O)][0]*O[i][1] for i in range(len(O))))/2;d0=math.hypot(max(p[0] for p in O)-min(p[0] for p in O),max(p[1] for p in O)-min(p[1] for p in O));d1=math.hypot(max(p[0] for p in Q)-min(p[0] for p in Q),max(p[1] for p in Q)-min(p[1] for p in Q))
    if fl>f0*1.6 or fl<f0*.6 or d1>d0*1.45:continue   # in den Innenkurven verzerrt die Abwicklung weit entfernte Häuser: weglassen
    try:h=float(str(t.get('height','')).replace('m','').strip())
    except ValueError:h=0
    lv=t.get('building:levels')
    if not h and lv:
        try:h=float(lv)*3.1+1
        except ValueError:h=0
    if not h:h=HOCH.get(art,9 if fl>300 else 7.5)
    rs=t.get('roof:shape','');dach=0 if rs=='flat' or (not rs and (fl>450 or art in ('garage','garages','carport','roof','industrial','warehouse','commercial'))) else 1
    alt=1 if 2080<ce<2520 and 170<cx<430 else 0
    out.append([round(h*2)/2,dach+2*alt]+[round(v*2) for p in Q for v in p]);n0+=1
    # Belegung für die Bäume: Zellen von 6 m
    xs=[p[0] for p in Q];es=[p[1] for p in Q]
    for i in range(int((min(es)-3)//6),int((max(es)+3)//6)+1):
        for j in range(int((min(xs)+342-3)//6),int((max(xs)+342+3)//6)+1):
            if 0<=i<492 and 0<=j<114:G[i,j]=True
bits=np.packbits(G.reshape(-1));js='// Echte Häuser von Aarau, abgewickelt entlang der Flussachse. Daten © OpenStreetMap-Mitwirkende (ODbL). Erzeugt von entwicklung/karte_aarau.py\n// Je Haus: Höhe in m, Art (1 = Schrägdach, 2 = Altstadt), dann Ecken als xe, e in halben Metern\nconst AKH='+json.dumps(out,separators=(',',':'))+';\nconst AKG=atob("'+base64.b64encode(bits.tobytes()).decode()+'");\nconst aareHausAn=(xe,e)=>{const i=Math.floor(e/6),j=Math.floor((xe+342)/6);if(i<0||i>=492||j<0||j>=114)return false;const n=i*114+j;return!!(AKG.charCodeAt(n>>3)&(128>>(n&7)))};\n'
open(H+'/../kantenfuchs91/aarekarte.js','w').write(js);print(n0,'Häuser,',len(js)//1024,'KB, Belegt',int(G.sum()))

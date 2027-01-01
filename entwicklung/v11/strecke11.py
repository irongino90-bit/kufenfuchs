# Runde 87: die Strasse von Erlinsbach nach Aarau. Quelle: karte/kufenfuchs-erlinsbach.json und kufenfuchs-aarau-umland.json (OpenStreetMap, ODbL; Höhen swisstopo, 80 m). Erster Teil: Weg suchen
import json,math,os,heapq,sys
H=os.path.dirname(os.path.abspath(__file__));E0,N0=2643000,1249800
def lv(q):
    la,lo=q;p=(la*3600-169028.66)/1e4;l=(lo*3600-26782.5)/1e4
    return 2600072.37+211455.93*l-10938.51*l*p-.36*l*p*p-44.54*l**3,1200147.07+308807.95*p+3745.25*l*l+76.63*p*p-194.56*l*l*p+119.79*p**3
tg=lambda t:dict(x.split('=',1) for x in t.split(';') if '=' in x)
W={}
for n in ('erlinsbach','aarau-umland'):
    D=json.load(open(H+'/../karte/kufenfuchs-'+n+'.json'));D=D['osm'] if isinstance(D,dict) else D
    for e in D:
        if 'i' in e and 'g' in e:W[e['i']]=(tg(e['t']),[(lambda a,b:(a-E0,b-N0))(*lv(q)) for q in e['g']])
VT={'primary':13,'secondary':13,'tertiary':12,'residential':8,'unclassified':9,'service':4,'living_street':5,'trunk':15,'primary_link':10,'secondary_link':10}
V={};key=lambda p:(round(p[0]*5),round(p[1]*5));PO={}
for i,(t,g) in W.items():
    if t.get('highway') not in VT:continue
    v=VT[t['highway']]
    for a,b in zip(g,g[1:]):
        A,B=key(a),key(b);PO[A]=a;PO[B]=b;w=math.dist(a,b)/v;V.setdefault(A,[]).append((B,w,i))
        if t.get('oneway')!='yes':V.setdefault(B,[]).append((A,w,i))
def nah(x,y):return min(V,key=lambda k:math.dist(PO[k],(x,y)))
def weg(s,z):
    d={s:0};vo={};q=[(0,s)]
    while q:
        w,k=heapq.heappop(q)
        if k==z:break
        if w>d.get(k,1e9):continue
        for b,c,i in V.get(k,[]):
            if w+c<d.get(b,1e9):d[b]=w+c;vo[b]=(k,i);heapq.heappush(q,(w+c,b))
    P=[z];I=[]
    while P[-1]!=s:k,i=vo[P[-1]];P.append(k);I.append(i)
    return [PO[k] for k in P[::-1]],I[::-1]
S_=nah(13,50);Z_=nah(2646050-525-E0,1249000+630-N0)

import numpy as np,struct,base64
from PIL import Image,ImageDraw
from scipy.ndimage import map_coordinates,gaussian_filter,gaussian_filter1d
def dpp(P,tol):
    if len(P)<3:return P
    a,b=P[0],P[-1];mx=0;ix=0
    for i in range(1,len(P)-1):
        p=P[i];L=math.hypot(b[0]-a[0],b[1]-a[1]) or 1e-9;q=abs((b[0]-a[0])*(a[1]-p[1])-(a[0]-p[0])*(b[1]-a[1]))/L
        if q>mx:mx=q;ix=i
    return dpp(P[:ix+1],tol)[:-1]+dpp(P[ix:],tol) if mx>tol else [a,b]
if __name__=='__main__':
    P,I=weg(S_,Z_);L=sum(math.dist(a,b) for a,b in zip(P,P[1:]));print('Länge',round(L),'Punkte',len(P))
    # Weg alle 8 m, leicht geglättet (Fahrbahnmitte)
    X=np.array(P);c=np.r_[0,np.cumsum(np.hypot(*np.diff(X,axis=0).T))];u=np.linspace(0,c[-1],int(c[-1]/4)+1);Q=np.c_[np.interp(u,c,X[:,0]),np.interp(u,c,X[:,1])];Q=gaussian_filter1d(Q,1.6,axis=0,mode='nearest')[::2]
    # Höhen: 80 m rund um Erlinsbach und Aarau zusammen, dazu 250 m für die Ferne
    D=json.load(open(H+'/../karte/kufenfuchs-erlinsbach.json'))['hoehen'];F=json.load(open(H+'/../karte/kufenfuchs-aarau-fern.json'))
    def probe(r,e,n):
        h=np.array(r['h'],float);u=(e-r['e0'])/r['d'];v=(n-r['n0'])/r['d'];return map_coordinates(h,[v,u],order=1,mode='nearest'),(u>=0)&(u<=160)&(v>=0)&(v<=160)
    for r in D[1:]+F:print('Raster',r['e0'],r['n0'],r['d'],r['n'])
    z=[];C0,C1=2644300,1249700
    for d,(a,b) in ((80,(D[1],F[0])),(250,(D[2],F[1]))):
        e,n=np.meshgrid(C0+d*np.arange(-80,81),C1+d*np.arange(-80,81));ha,oa=probe(a,e,n);hb,ob=probe(b,e,n);h=np.where(oa,ha,np.where(ob,hb,ha));z+=[round(v*10) for v in h.flatten()];
        if d==80:G80=h
    open(H+'/fern/strecke.bin','wb').write(struct.pack('<%dH'%len(z),*z))
    B=(-140,2660,-560,380) # gebautes Band
    # Strassen im Band
    BR={'primary':8,'secondary':7.4,'tertiary':6.6,'residential':5.4,'service':3.6,'track':2.8,'unclassified':5.4,'living_street':5,'footway':1.8,'path':1.4,'cycleway':2.4}
    def d2(p):return float(np.min(np.hypot(Q[:,0]-p[0],Q[:,1]-p[1])))
    haupt=set(I);st=[];KP=[p for p in Q[::4]]
    for i,(t,g) in W.items():
        h=t.get('highway')
        if h not in BR or i in haupt or t.get('tunnel') in('yes','building_passage') or t.get('indoor'):continue
        if not any(B[0]<p[0]<B[1] and B[2]<p[1]<B[3] for p in g) or min(map(d2,g))>330:continue
        un=t.get('surface') in('unpaved','gravel','ground','fine_gravel','compacted') or h=='track'
        st.append([round(BR[h]*10),2 if un else 1 if h in('footway','path','cycleway') else 0]+[round(v*10) for p in dpp(g,.5) for v in p])
    # Flächen, 4 m: 1 Wald, 2 Wasser
    S=4;w,hh=(B[1]-B[0])//S,(B[3]-B[2])//S;K=Image.new('L',(w*4,hh*4),0);dr=ImageDraw.Draw(K);px=lambda g:[((x-B[0])/S*4,(y-B[2])/S*4) for x,y in g]
    R={};RI=json.load(open(H+'/../karte/kufenfuchs-ringe.json'))
    for n in ('erlinsbach','aarau-umland'):
        A=json.load(open(H+'/../karte/kufenfuchs-'+n+'.json'));A=A['osm'] if isinstance(A,dict) else A
        for e in A:
            if 'r' in e:R[e['r']]=(tg(e['t']),e['m'])
    for i,g in RI.items():W.setdefault(int(i),({},[(lambda a,b:(a-E0,b-N0))(*lv(q)) for q in g]))
    def ringe(ms,rolle):
        S_=[list(W[r][1]) for r,ro in ms if r in W and (ro or 'outer')==rolle];o=[]
        while S_:
            c=S_.pop()
            while math.dist(c[0],c[-1])>.6:
                for i,s in enumerate(S_):
                    if math.dist(s[0],c[-1])<.6:c+=s[1:];S_.pop(i);break
                    if math.dist(s[-1],c[-1])<.6:c+=s[::-1][1:];S_.pop(i);break
                else:break
            if len(c)>3:o.append(c)
        return o
    wald=lambda t:t.get('landuse')=='forest' or t.get('natural')=='wood';nass=lambda t:t.get('natural')=='water' or t.get('waterway')=='riverbank';wp=[]
    platz=lambda t:t.get('amenity')=='parking' or t.get('landuse') in('industrial','commercial','retail','construction') or t.get('highway')=='pedestrian';acker=lambda t:t.get('landuse')=='farmland'
    for f,k in ((acker,4),(platz,3),(wald,1),(nass,2)):
        for t,g in list(W.values()):
            if f(t) and g[0]==g[-1]:dr.polygon(px(g),fill=k)
        for t,ms in R.values():
            if f(t):
                for c_ in ringe(ms,'outer'):dr.polygon(px(c_),fill=k)
                for c_ in ringe(ms,'inner'):dr.polygon(px(c_),fill=0)
    A=np.asarray(K)[2::4,2::4];print('Anteile Wald/Wasser',(A==1).mean().round(3),(A==2).mean().round(3))
    kl=''.join(str(v) for v in A.flatten());rle='';i=0
    while i<len(kl):
        j=i
        while j<len(kl) and kl[j]==kl[i] and j-i<85:j+=1
        rle+=kl[i]+chr(39+j-i);i=j
    rle=rle.replace('\\','~')
    # Wasserspiegel: Höhe der Aare dem Fluss entlang, gerade angenähert
    from scipy.ndimage import distance_transform_edt as edt,zoom
    yy,xx=np.nonzero(A==2);ho=lambda e,n:map_coordinates(G80,[(n-(C1-6400))/80,(e-(C0-6400))/80],order=3,mode='nearest')
    ok=xx*S+B[0]>900;xw=xx[ok]*S+B[0];yw=yy[ok]*S+B[2];hw=ho(E0+xw,N0+yw);gr=np.arange(900,2661,50);SP=np.array([np.percentile(hw[abs(xw-g)<200],8) for g in gr]);SP=np.minimum.accumulate(gaussian_filter1d(SP,4,mode='nearest'));SP=np.round(SP-.3,2);print('Spiegel',SP[0],SP[-1])
    sp=lambda x:np.interp(x,gr,SP)
    # Höhenraster 10 m, am Ufer auf den Spiegel geführt
    R_=10;nx=(B[1]-B[0])//R_+1;ny=(B[3]-B[2])//R_+1;X_,Y_=np.meshgrid(B[0]+R_*np.arange(nx),B[2]+R_*np.arange(ny));HG=ho(E0+X_,N0+Y_)
    fl=(A==2)&((np.arange(A.shape[1])*S+B[0])>900)[None,:];da=edt(~fl)*S;di=edt(fl)*S;ix=np.clip((X_-B[0])//S,0,A.shape[1]-1);iy=np.clip((Y_-B[2])//S,0,A.shape[0]-1);da=da[iy,ix];di=di[iy,ix];sx=sp(X_)
    HG=np.where(di>0,sx-.5-np.minimum(1.5,di*.12),np.where(da<60,np.minimum(np.maximum(HG,sx+.9),sx+.5+da*.45+np.maximum(0,da-25)*1.),HG));HG=np.where(da>=60,HG,HG)
    b64=base64.b64encode(struct.pack('<%dH'%HG.size,*[round((v-340)*100) for v in HG.flatten()])).decode();BL=[gr.tolist()[0],50]+SP.tolist()
    # Höhe der Fahrbahn: Gelände geglättet
    hq=map_coordinates(HG,[(Q[:,1]-B[2])/R_,(Q[:,0]-B[0])/R_],order=1);print('Strasse',hq.min(),hq.max(),'Steigung',abs(np.diff(hq)/8).max(),'Abstand Wasser',min(float(np.min(np.hypot(Q[:,0]-a,Q[:,1]-b))) for a,b in zip(xw[::7],yw[::7])))
    # Häuser bis 150 m neben der Strasse: [Höhe in dm, Dach 0/1/3, Nebenbau, Ecken in dm]
    HO={'garage':2.7,'garages':2.7,'shed':2.6,'carport':2.6,'roof':4,'house':7,'detached':7,'semidetached_house':7,'terrace':7.5,'residential':9,'apartments':12,'commercial':9.5,'industrial':8,'warehouse':8,'school':10,'church':12,'hospital':15,'hotel':13,'farm_auxiliary':6.5,'barn':7}
    HS=[];seg=Q[::2]
    for t,g in list(W.values()):
        if 'building' not in t or g[0]!=g[-1]:continue
        b_=t['building'];G_=g[:-1];f=abs(sum(G_[i][0]*G_[(i+1)%len(G_)][1]-G_[(i+1)%len(G_)][0]*G_[i][1] for i in range(len(G_))))/2
        if len(G_)<3 or f<9 or b_=='bridge':continue
        cx=sum(p[0] for p in G_)/len(G_);cy=sum(p[1] for p in G_)/len(G_)
        if d2((cx,cy))>150 or not(B[0]+6<cx<B[1]-6 and B[2]+6<cy<B[3]-6):continue
        k=max(range(len(G_)),key=lambda i:math.dist(G_[i],G_[0]));q=dpp(G_[:k+1],.5)[:-1]+dpp(G_[k:]+[G_[0]],.5)[:-1]
        if len(q)<3:continue
        if sum(q[i][0]*q[(i+1)%len(q)][1]-q[(i+1)%len(q)][0]*q[i][1] for i in range(len(q)))<0:q=q[::-1]
        try:hh=float(t.get('height','0').split()[0])
        except ValueError:hh=0
        if not hh:
            try:hh=float(t['building:levels'])*3+.8
            except (KeyError,ValueError):hh=HO.get(b_,2.8 if f<45 else 9 if f>350 else 7)
        ne=1 if b_ in('garage','garages','shed','carport','roof') or f<45 else 0;da_=0 if t.get('roof:shape')=='flat' or b_ in('garage','garages','carport','roof','industrial','warehouse','commercial','apartments') or f>420 else 3 if len(q)>7 else 1
        HS.append([round(hh*10),da_,ne]+[round(v*10) for p in q for v in p])
    print('Häuser nah',len(HS))
    js=lambda o:json.dumps(o,separators=(',',':'))
    open(H+'/strecke11d.js','w').write("// Erlinsbach bis Aarau: Karte © OpenStreetMap-Mitwirkende (ODbL), Höhen © swisstopo, erzeugt von strecke11.py. x = Ost - 2643000, d = Nord - 1249800\nconst STRED={B:%s,w:%s,st:%s,h:%s,S:%d,kl:%s,H:'%s',hr:[%d,%d,%d],sp:%s};\n"%(js(B),js([round(v*10) for p in Q for v in p]),js(st),js(HS),S,json.dumps(rle),b64,nx,ny,R_,js(BL)))
    print('Strassen',len(st),'Datei',os.path.getsize(H+'/strecke11d.js'))
    Image.fromarray(np.array([[120,160,90],[50,90,50],[60,120,160],[140,140,140],[170,160,100]],np.uint8)[A][::-1]).resize((w*2,hh*2)).save('/tmp/s/stre.png')

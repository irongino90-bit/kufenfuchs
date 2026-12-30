# Macht aus entwicklung/karte/kufenfuchs-torfeld.json (OpenStreetMap, 30.12.2026 über Neros Chrome geladen) die Datei torfosm11.js: Umgebung der Betonoase, 1:1, x nach Westen, d nach Süden, Mitte 0/82 = 2647064/1249264
import json,math,os
from PIL import Image,ImageDraw
H=os.path.dirname(os.path.abspath(__file__));E=json.load(open(H+'/../karte/kufenfuchs-torfeld.json'))
def lv(la,lo):
    p=(la*3600-169028.66)/1e4;l=(lo*3600-26782.5)/1e4
    return 2600072.37+211455.93*l-10938.51*l*p-.36*l*p*p-44.54*l**3,1200147.07+308807.95*p+3745.25*l*l+76.63*p*p-194.56*l*l*p+119.79*p**3
g=lambda q:(lambda e:(2647064-e[0],82-(e[1]-1249264)))(lv(*q))
def tg(t):return dict(x.split('=',1) for x in t.split(';') if '=' in x)
X0,X1,D0,D1=-500,500,-380,540;PL=(-62,24,6,114)
fl=lambda P:abs(sum(P[i][0]*P[(i+1)%len(P)][1]-P[(i+1)%len(P)][0]*P[i][1] for i in range(len(P))))/2
def dp(P,tol):
    if len(P)<3:return P
    a,b=P[0],P[-1];mx=0;ix=0
    for i in range(1,len(P)-1):
        p=P[i];L=math.hypot(b[0]-a[0],b[1]-a[1]) or 1e-9;q=abs((b[0]-a[0])*(a[1]-p[1])-(a[0]-p[0])*(b[1]-a[1]))/L
        if q>mx:mx=q;ix=i
    return dp(P[:ix+1],tol)[:-1]+dp(P[ix:],tol) if mx>tol else [a,b]
W={e['i']:e for e in E if 'i' in e};haus=[];gl=[];st=[];bm=[];fl_=[]
S=8;nx=(X1-X0)//S+1;nd=(D1-D0)//S+1
KL={'forest':6,'wood':6,'scrub':6,'grass':1,'meadow':1,'village_green':1,'recreation_ground':1,'park':1,'pitch':1,'garden':1,'grassland':1,'playground':1,'allotments':5,'farmland':1,'brownfield':2,'construction':2,'railway':3,'industrial':4,'commercial':4,'retail':4,'parking':4,'residential':5,'military':5,'water':7,'school':5}
RANG={5:0,4:1,3:2,2:3,6:4,1:5,7:6}
def nimm(t,P):
    if len(P)>3 and P[0]==P[-1]:P=P[:-1]
    f=fl(P)
    if f<22:return
    cx=sum(p[0] for p in P)/len(P);cd=sum(p[1] for p in P)/len(P)
    if not(X0+20<cx<X1-20 and D0+20<cd<D1-20):return
    Z=[p for p in P if PL[0]<p[0]<PL[1] and PL[2]<p[1]<PL[3]]
    if Z and min(p[1] for p in Z)>100:P=[(x,max(d,114.6)) if (x,d) in Z else (x,d) for x,d in P] # Halle am Südrand, Ecke zwei Meter gestutzt
    if any(PL[0]<p[0]<PL[1] and PL[2]<p[1]<PL[3] for p in P):print('im Park',t);return
    b=t['building'];lv_=t.get('building:levels');dach=t.get('roof:shape','');h=float(t['height'].split()[0]) if 'height' in t else float(lv_)*3.1+.6 if lv_ else {'apartments':15.5,'house':7,'detached':7.5,'terrace':9,'garage':3,'garages':3,'shed':3,'roof':4,'parking':6,'industrial':9,'commercial':9,'residential':10,'service':4,'school':10}.get(b,7 if f<250 else 9)
    sch=dach in('gabled','hipped','mansard','gambrel','half-hipped') or not dach and b in('house','detached','residential') and f<400
    if sch:h+=2.6
    k=max(range(len(P)),key=lambda i:(P[i][0]-P[0][0])**2+(P[i][1]-P[0][1])**2);Q=dp(P[:k+1],.5)[:-1]+dp(P[k:]+[P[0]],.5)[:-1]
    if len(Q)<3:return
    if sch and len(Q)>8:sch=False
    haus.append([round(h,1),(1 if sch else 0)+(12 if t.get('name')=='Hofhaus' else 4 if b in('apartments','terrace') else 0)]+[round(v*2) for p in Q for v in p])
for e in E:
    if e.get('b'):
        x,d=g(e['g'][0]);
        if abs(x+19)<200 and abs(d-60)<200:bm.append([round(x),round(d)])
        continue
    t=tg(e.get('t',''))
    if 'r' in e:
        for ref,ro in e['m']:
            if ro!='outer' or ref not in W:continue
            P=[g(q) for q in W[ref]['g']]
            if 'building' in t and P[0]==P[-1]:nimm(t,P)
            elif P[0]==P[-1]:
                k=KL.get(t.get('landuse') or t.get('natural'))
                if k:fl_.append((k,P))
        continue
    P=[g(q) for q in e['g']]
    if len(P)<2:continue
    if 'building' in t and len(P)>3:nimm(t,P);continue
    zu=P[0]==P[-1] and len(P)>3
    if 'highway' in t:
        h=t['highway'];b={'primary':9.5,'secondary':8,'tertiary':7.5,'unclassified':6.5,'residential':6,'living_street':5.5,'service':4.5,'primary_link':5,'pedestrian':4,'track':3}.get(h) or (2.2 if h in('footway','path','cycleway') else 0)
        if h=='primary' and t.get('lanes')=='3':b=12
        if not b or 'tunnel' in t or zu and h=='pedestrian':continue
        cur=[]
        def ab():
            if len(cur)>1:st.append([b,1 if b<3 else 0]+[round(v*2) for p in dp(cur,.3) for v in p])
        for p in P:
            ok=X0<p[0]<X1 and D0<p[1]<D1 and not(PL[0]-2<p[0]<PL[1]+2 and PL[2]-2<p[1]<PL[3]+2)
            if ok:cur.append(p)
            else:ab();cur=[]
        ab();continue
    if t.get('railway') in('rail','narrow_gauge') and 'tunnel' not in t:
        Q=[p for p in P if X0<p[0]<X1 and D0<p[1]<D1]
        if len(Q)>1:gl.append([t['railway'][0]=='n',bool(t.get('service')),Q])
        continue
    k=KL.get(t.get('landuse')) or KL.get(t.get('natural')) or KL.get(t.get('leisure')) or KL.get(t.get('amenity'))
    if k and zu:fl_.append((k,P))
im=Image.new('L',(nx*2,nd*2),0);dr=ImageDraw.Draw(im)
for k,P in sorted(fl_,key=lambda q:(RANG[q[0]],-fl(q[1]))):dr.polygon([((x-X0)/S*2,(d-D0)/S*2) for x,d in P],fill=k)
kl=''.join(str(im.getpixel((i*2,j*2))) for j in range(nd) for i in range(nx))
# Fahrstrecken der Züge: Gleise aneinanderhängen, möglichst gerade
G=[q for q in gl if not q[0]]
def kette(i):
    P=list(G[i][2]);weg={i}
    for seite in (0,1):
        while 1:
            a,b=(P[-1],P[-2]) if seite else (P[0],P[1]);w=(a[0]-b[0],a[1]-b[1]);best=None
            for j,(s,sv,Q) in enumerate(G):
                if j in weg:continue
                for q in (Q,Q[::-1]):
                    if math.dist(q[0],a)<.5:
                        v=(q[1][0]-q[0][0],q[1][1]-q[0][1]);c=(w[0]*v[0]+w[1]*v[1])/(math.hypot(*w)*math.hypot(*v)+1e-9)
                        if c>.97 and (best is None or c-.02*sv>best[0]):best=(c-.02*sv,j,q)
            if not best:break
            weg.add(best[1]);P=P+best[2][1:] if seite else best[2][1:][::-1]+P
    return P
lg=lambda P:sum(math.dist(P[i],P[i+1]) for i in range(len(P)-1));K=[]
for i in range(len(G)):
    if G[i][1]:continue
    P=kette(i)
    if lg(P)<700:continue
    if all(min(math.dist(q,P[len(P)//2]) for q in o)>8 for o in K):K.append(P)
print('Züge',[round(lg(p)) for p in K]);r1=lambda P:[[round(a,1),round(b,1)] for a,b in P]
O={'h':haus,'st':st,'gl':[[int(n),r1(dp(P,.08))] for n,s,P in gl],'zug':[r1(p) for p in K[:4]],'b':bm,'kl':{'x':X0,'d':D0,'s':S,'nx':nx,'nd':nd,'z':kl}}
s=json.dumps(O,separators=(',',':'));open(H+'/torfosm11.js','w').write('// Häuser, Strassen, Gleise, Bäume und Flächen rund um die Betonoase in Aarau: © OpenStreetMap-Mitwirkende (ODbL), geladen am 30.12.2026. h: Höhe, Schrägdach, Ecken in halben Metern; st: Breite, Weg, Punkte in halben Metern; kl: Bodenklassen im Raster\nconst TORF='+s+';\n')
print('Häuser',len(haus),'Strassen',len(st),'Gleise',len(gl),'Bäume',len(bm),len(s))

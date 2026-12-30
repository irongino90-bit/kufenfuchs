# Runde 31: Erlinsbach rund um den LABOR9-Shop. Quelle karte/kufenfuchs-erlinsbach.json: OpenStreetMap (ODbL) und Höhen von swisstopo (4 m nah, 80 und 250 m fern), geladen am 30.12.2026 über Chrome. Namen und Hausnummern sind schon beim Laden weggelassen.
# Macht erliosm11.js (Häuser, Strassen, Parkplätze, Bäume, Boden, Höhen im Ortskern) und fern/erlinsbach.bin. Bodenbild und ferne Häuser macht orte11.py
import json,math,os,base64,struct,random
import numpy as np
from PIL import Image,ImageDraw,ImageFilter
from scipy.ndimage import gaussian_filter
H=os.path.dirname(os.path.abspath(__file__));D=json.load(open(H+'/../karte/kufenfuchs-erlinsbach.json'));E0,N0=2643000,1249800 # x = Ost - E0, d = Nord - N0
def lv(q):
    la,lo=q;p=(la*3600-169028.66)/1e4;l=(lo*3600-26782.5)/1e4
    return 2600072.37+211455.93*l-10938.51*l*p-.36*l*p*p-44.54*l**3,1200147.07+308807.95*p+3745.25*l*l+76.63*p*p-194.56*l*l*p+119.79*p**3
xd=lambda q:(lambda e,n:(e-E0,n-N0))(*lv(q));tg=lambda t:dict(x.split('=',1) for x in t.split(';') if '=' in x)
G=(-170,130,20,270);W=[(tg(e['t']),[xd(q) for q in e['g']]) for e in D['osm'] if 'i' in e]
fl=lambda P:sum(P[i][0]*P[(i+1)%len(P)][1]-P[(i+1)%len(P)][0]*P[i][1] for i in range(len(P)))/2
def dpp(P,tol):
    if len(P)<3:return P
    a,b=P[0],P[-1];mx=0;ix=0
    for i in range(1,len(P)-1):
        p=P[i];L=math.hypot(b[0]-a[0],b[1]-a[1]) or 1e-9;q=abs((b[0]-a[0])*(a[1]-p[1])-(a[0]-p[0])*(b[1]-a[1]))/L if L>1e-6 else math.dist(p,a)
        if q>mx:mx=q;ix=i
    return dpp(P[:ix+1],tol)[:-1]+dpp(P[ix:],tol) if mx>tol else [a,b]
def innen(P,x,y):
    r=False
    for i in range(len(P)):
        a,b=P[i-1],P[i]
        if (a[1]>y)!=(b[1]>y) and x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0]:r=not r
    return r
HO={'shed':2.6,'garage':2.7,'garages':2.7,'roof':3,'apartments':10,'residential':9,'detached':7.5,'house':7.5,'commercial':10,'warehouse':7,'yes':6}
haus=[];shop=-1
for t,g in W:
    if 'building' not in t or g[0]!=g[-1]:continue
    P=g[:-1];cx=sum(p[0] for p in P)/len(P);cd=sum(p[1] for p in P)/len(P);f=abs(fl(P))
    if not(G[0]-14<cx<G[1]+14 and G[2]-14<cd<G[3]+14) or f<6:continue
    k=max(range(len(P)),key=lambda i:math.dist(P[i],P[0]));Q=dpp(P[:k+1],.5)[:-1]+dpp(P[k:]+[P[0]],.5)[:-1]
    if len(Q)<3:continue
    if fl(Q)<0:Q=Q[::-1]
    try:h=float(t['building:levels'])*2.9+1.2
    except (KeyError,ValueError):h=HO.get(t['building'],7.5)
    b=t['building'];rs=t.get('roof:shape','');d=0 if rs=='flat' or b in('garage','garages','roof') or (not rs and f<20) else 2 if rs=='hipped' else 1
    if innen(P,-3,143):shop=len(haus)
    haus.append([round(h*10),d,1 if b in('shed','warehouse') else 0]+[round(v*10) for p in Q for v in p])
BR={'secondary':7.4,'tertiary':6.6,'residential':5.4,'service':3.6,'track':2.8,'unclassified':5.4,'footway':1.8,'path':1.4,'cycleway':2.4}
st=[];park=[]
for t,g in W:
    if t.get('highway') in BR and 'tunnel' not in t and any(G[0]-30<p[0]<G[1]+30 and G[2]-30<p[1]<G[3]+30 for p in g):
        a=t['highway'];un=t.get('surface') in('unpaved','gravel','pebblestone','ground');st.append([round(BR[a]*10),1 if a in('footway','path') else 2 if un or a=='track' else 0,1 if a in('secondary','tertiary','residential') and not un else 0]+[round(v*10) for p in g for v in p])
    if t.get('amenity')=='parking' and g[0]==g[-1] and any(G[0]<p[0]<G[1] and G[2]<p[1]<G[3] for p in g):park.append([round(v*10) for p in g[:-1] for v in p])
hof=[[(17,146),(64,146),(65,167),(17,168)],[(-28,131),(5.5,129.5),(5,141.5),(-10,137),(-15,137),(-16,152),(-28,152)]] # Parkplatz gegenüber und Vorplatz neben dem Shop, nach Luftbild (© swisstopo)
hof=[[round(v*10) for p in P for v in p] for P in hof]
zeb=[[round(v*10) for v in xd(e['g'][0])] for e in D['osm'] if e.get('k')=='crossing'];zeb=[z for z in zeb if G[0]*10<z[0]<G[1]*10 and G[2]*10<z[1]<G[3]*10]
baum=[[round(v) for v in xd(e['g'][0])] for e in D['osm'] if 'b' in e];baum=[b for b in baum if G[0]<b[0]<G[1] and G[2]<b[1]<G[3]]
# Boden, Raster 1 m: 0 Garten und Wiese, 1 Belag, 2 Wald, 3 Vorplatz (Streifen um grosse Häuser, geschätzt)
S=4;w,h=(G[1]-G[0])*S,(G[3]-G[2])*S;px=lambda P:[((x-G[0])*S,(y-G[2])*S) for x,y in P];K=Image.new('L',(w,h),0);dr=ImageDraw.Draw(K)
for t,g in W:
    if t.get('landuse')=='forest' or t.get('natural')=='wood':
        if g[0]==g[-1]:dr.polygon(px(g),fill=2)
for q in haus:
    P=list(zip(q[3::2],q[4::2]));P=[(a/10,b/10) for a,b in P]
    if abs(fl(P))>90:dr.line(px(P+[P[0]]),fill=3,width=int(2*2.2*S),joint='curve')
for q in st:
    if q[1]==1:continue
    P=[(a/10,b/10) for a,b in zip(q[3::2],q[4::2])];b=q[0]/10+(3 if q[2] else .6);dr.line(px(P),fill=1,width=int(b*S),joint='curve')
    for x,y in px(P):r=b*S/2;dr.ellipse((x-r,y-r,x+r,y+r),fill=1)
for q in park+hof:dr.polygon(px([(a/10,b/10) for a,b in zip(q[::2],q[1::2])]),fill=1)
A=np.asarray(K)[S//2::S,S//2::S];kl=''.join(str(v) for v in A.flatten());rle='';i=0
while i<len(kl):
    j=i
    while j<len(kl) and kl[j]==kl[i] and j-i<25:j+=1
    rle+=kl[i]+chr(96+j-i);i=j
g=D['hoehen'][0];Z=gaussian_filter(np.array(g['h'],float),.7,mode='nearest');b64=base64.b64encode(struct.pack('<%dH'%Z.size,*[round((v-380)*100) for v in Z.flatten()])).decode()
print('Häuser',len(haus),'Shop',shop,'Strassen',len(st),'Parkplätze',len(park),'Bäume',len(baum),'Zebra',zeb,'Boden',len(rle),'Shop-Umriss',haus[shop])
js=lambda o:json.dumps(o,separators=(',',':'))
open(H+'/erliosm11.js','w').write("// Ortskern Erlinsbach: Karte © OpenStreetMap-Mitwirkende (ODbL), Höhen © swisstopo, geladen am 30.12.2026, erzeugt von erli11.py. x = Ost, d = Nord, in Dezimetern\nconst ERLI={G:%s,h:%s,shop:%d,st:%s,p:%s,hof:%s,z:%s,b:%s,kl:'%s',H:'%s'};\n"%(js(G),js(haus),shop,js(st),js(park),js(hof),js(zeb),js(baum),rle,b64))
z=[round(v*10) for q in D['hoehen'][1:] for r in q['h'] for v in r];assert len(z)==2*161*161;open(H+'/fern/erlinsbach.bin','wb').write(struct.pack('<%dH'%len(z),*z))
C=Image.fromarray(np.array([[120,160,90],[90,90,95],[50,90,50],[190,180,160]],np.uint8)[np.asarray(K)]);c=ImageDraw.Draw(C)
for i,q in enumerate(haus):c.polygon(px([(a/10,b/10) for a,b in zip(q[3::2],q[4::2])]),fill='#e03030' if i==shop else '#b07050',outline='#000000')
for q in park:c.line(px([(a/10,b/10) for a,b in zip(q[::2],q[1::2])]),fill='#ffff00',width=3)
for x in range(-150,130,50):
    for y in range(50,270,50):c.text(((x-G[0])*S,h-1-(y-G[2])*S),'',fill='#fff')
C=C.transpose(Image.FLIP_TOP_BOTTOM);c=ImageDraw.Draw(C)
for x in range(-150,130,50):
    for y in range(50,270,50):c.text(((x-G[0])*S,h-1-(y-G[2])*S),f'{x},{y}',fill='#ffffff')
C.save('/tmp/s/erli.png')

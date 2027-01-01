# Runde 80: Umrisse für die Fahrt ans Meer. Natural Earth 1:50 Mio. (gemeinfrei), Massstab wie chkarte.js. Aufruf: python3 europa11.py <ne_50m_admin_0_countries.geojson>
import json,math,os,sys
H=os.path.dirname(os.path.abspath(__file__));K=math.cos(math.radians(46.8))*215
def kl(P,f,s):
    o=[]
    for i,b in enumerate(P):
        a=P[i-1];ia,ib=f(a)>=0,f(b)>=0
        if ia!=ib:t=f(a)/(f(a)-f(b));o.append([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t])
        if ib:o.append(b)
    return o
def dp(P,e):
    if len(P)<3:return P
    a,b=P[0],P[-1];l=math.hypot(b[0]-a[0],b[1]-a[1]) or 1e-9;m=0;j=0
    for i in range(1,len(P)-1):
        p=P[i];d=abs((b[0]-a[0])*(a[1]-p[1])-(a[0]-p[0])*(b[1]-a[1]))/l if l>1e-6 else math.hypot(p[0]-a[0],p[1]-a[1])
        if d>m:m,j=d,i
    return dp(P[:j+1],e)[:-1]+dp(P[j:],e) if m>e else [a,b]
out=[]
for f in json.load(open(sys.argv[1]))['features']:
    if f['properties']['ADMIN'] not in('France','Switzerland','Germany','Italy','Spain','Austria','Belgium','Luxembourg','Andorra','Liechtenstein','Portugal','Netherlands','Czechia','Slovenia','Croatia','United Kingdom'):continue
    g=f['geometry'];M=g['coordinates'] if g['type']=='MultiPolygon' else [g['coordinates']]
    for p in M:
        R=p[0][:-1]
        for h in(lambda q:q[0]+9,lambda q:16-q[0],lambda q:q[1]-40.5,lambda q:52-q[1]):
            if R:R=kl(R,h,0)
        if len(R)<4:continue
        k=max(range(len(R)),key=lambda i:math.hypot(R[i][0]-R[0][0],R[i][1]-R[0][1]));R=dp(R[:k+1],.018)[:-1]+dp(R[k:]+[R[0]],.018)[:-1]
        if len(R)<4:continue
        Q=[(round((x-5.85)*K),round((47.95-y)*215)) for x,y in R];s='M%d %d'%Q[0];a=Q[0]
        for q in Q[1:]:s+='l%d %d'%(q[0]-a[0],q[1]-a[1]);a=q
        out.append(s+'z')
open(H+'/europa11.js','w').write('// Umrisse: Natural Earth 1:50 Mio. (gemeinfrei), erzeugt von europa11.py\nconst EUK='+json.dumps(''.join(out))+';\n');print(len(out),os.path.getsize(H+'/europa11.js'))

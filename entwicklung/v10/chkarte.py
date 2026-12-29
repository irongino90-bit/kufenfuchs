# Schweizer Karte fürs Menü: Grenze, Seen, Flüsse aus Natural Earth (gemeinfrei, 1:10 Mio.) als SVG-Pfade. python3 chkarte.py <ordner mit ne_10m_*.json> > chkarte.js
import json,sys,math
D=sys.argv[1];lo=lambda n:json.load(open(f'{D}/{n}.json'))['features']
K=math.cos(math.radians(46.8));X0,Y0,S=5.85,47.95,215
P=lambda q:((q[0]-X0)*K*S,(Y0-q[1])*S)
def rdp(p,e):
    if len(p)<3:return p
    a,b=p[0],p[-1];dx,dy=b[0]-a[0],b[1]-a[1];l=math.hypot(dx,dy);m=0;k=0
    for i in range(1,len(p)-1):
        q=p[i];d=abs(dx*(q[1]-a[1])-dy*(q[0]-a[0]))/l if l>1e-9 else math.hypot(q[0]-a[0],q[1]-a[1])
        if d>m:m,k=d,i
    return rdp(p[:k+1],e)[:-1]+rdp(p[k:],e) if m>e else [a,b]
def ring(r,e):
    p=[P(q) for q in r];h=len(p)//2;return rdp(p[:h+1],e)[:-1]+rdp(p[h:],e)
f=lambda p,z:'M'+'L'.join(f'{x:.1f} {y:.1f}' for x,y in p)+('Z' if z else '')
flae=lambda p:abs(sum(p[i-1][0]*p[i][1]-p[i][0]*p[i-1][1] for i in range(len(p))))/2
rings=lambda g:[g['coordinates']] if g['type']=='Polygon' else g['coordinates']
ch=[x for x in lo('ne_10m_admin_0_countries') if x['properties'].get('ADM0_A3')=='CHE'][0];poly=[ring(r,.5) for r in rings(ch['geometry'])[0]]
grenz=[P(q) for q in rings(ch['geometry'])[0][0]]
def drin(p):
    c=0
    for i in range(len(grenz)):
        a,b=grenz[i-1],grenz[i]
        if (a[1]>p[1])!=(b[1]>p[1]) and p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0]:c^=1
    return c
see=[];nam=set()
for n in ('ne_10m_lakes','ne_10m_lakes_europe'):
    for x in lo(n):
        if not x['geometry']:continue
        for r in rings(x['geometry']):
            c=r[0][0]
            if not(5.9<c[0]<10.6 and 45.7<c[1]<47.9):continue
            p=ring(r[0],.35);k=x['properties'].get('name')
            if flae(p)>5 and (any(drin(P(q)) for q in r[0]) or 'Maggiore' in str(k)) and k not in nam:see.append(f(p,1));nam.add(k)
fl=[]
for n in ('ne_10m_rivers_lake_centerlines','ne_10m_rivers_europe'):
    for x in lo(n):
        g=x['geometry']
        if not g or not x['properties'].get('name'):continue
        for l in ([g['coordinates']] if g['type']=='LineString' else g['coordinates']):
            cur=[]
            for q in l+[None]:
                if q and 5.8<q[0]<10.6 and 45.7<q[1]<47.95 and drin(P(q)):cur.append(P(q))
                else:
                    if len(cur)>4:fl.append((x['properties']['name'],f(rdp(cur,.5),0)))
                    cur=[]
sys.stderr.write(str(sorted(nam,key=str))+str(sorted({a for a,_ in fl}))+'\n')
xs=[p[0] for p in poly[0]];ys=[p[1] for p in poly[0]];sys.stderr.write(f'{min(xs)} {max(xs)} {min(ys)} {max(ys)}\n')
print('// Erzeugt mit chkarte.py aus Natural Earth 1:10 Mio. (gemeinfrei). x = (Länge-%g)*cos(46,8)*%d, y = (%g-Breite)*%d'%(X0,S,Y0,S))
print('const CHK='+json.dumps({'g':''.join(f(p,1) for p in poly),'s':''.join(see),'f':''.join(b for _,b in fl)},separators=(',',':'))+';')
print(f'const CHP=(lon,lat)=>[(lon-{X0})*{K:.6f}*{S},({Y0}-lat)*{S}];')

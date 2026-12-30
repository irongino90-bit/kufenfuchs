# Eisbachwelle München: Wasser, Brücke, Strassen, Wege und Häuser aus OpenStreetMap (api.openstreetmap.org, 30.12.2026, ODbL)
import json,math,sys
J=json.load(open(sys.argv[1]))['elements'];la0,lo0=48.1434851,11.5877586;k=math.cos(math.radians(la0))*111320
N={e['id']:e for e in J if e['type']=='node'}
X=lambda e,n:[round(-e-.76,1),round(40.2-n,1)]   # x nach rechts (Westen), d flussaufwärts (Süden), Welle auf der Karte bei d 40,2; 0,76 rückt die Kanalmitte auf x 0
P=lambda w:[X((N[i]['lon']-lo0)*k,(N[i]['lat']-la0)*110574) for i in w['nodes'] if i in N]
W=[(e.get('tags') or {},P(e)) for e in J if e['type']=='way'];nah=lambda q,r:min(math.hypot(a[0],a[1]-40) for a in q)<r
WA=[q for t,q in W if t.get('water')=='river' and nah(q,20)][0]
def kasten(P):
    b=None
    for i in range(len(P)-1):
        ux,ud=P[i+1][0]-P[i][0],P[i+1][1]-P[i][1];l=math.hypot(ux,ud)
        if l<.5:continue
        ux/=l;ud/=l;A=[p[0]*ux+p[1]*ud for p in P];D=[p[0]*ud-p[1]*ux for p in P];f=(max(A)-min(A))*(max(D)-min(D))
        if b is None or f<b[0]:b=(f,ux,ud,(max(A)+min(A))/2,(max(D)+min(D))/2,max(A)-min(A),max(D)-min(D))
    f,ux,ud,a,c,p,q=b;x,d=a*ux+c*ud,a*ud-c*ux
    if p<q:ux,ud,p,q=ud,-ux,q,p
    return x,d,p,q,math.atan2(ux,ud)
H=[]
for t,q in W:
    if t.get('building') and len(q)>3 and nah(q,260):
        n=t.get('name','')
        if n=='Haus der Kunst' or t.get('building')=='roof':continue
        x,d,p,f,ro=kasten(q);h=float(t['height'].split()[0]) if 'height' in t else float(t.get('building:levels',0) or 0)*3.3+(3 if t.get('roof:levels') else 0)
        if p*f>18:H.append([round(x,1),round(d,1),round(p,1),round(f,1),round(h or (3.2 if p*f<120 else 17),1),round(ro,3),0 if 'height' in t or t.get('building:levels') else 1])
hk=[q for t,q in W if t.get('name')=='Haus der Kunst' and t.get('building')][0]
ST=[[q,10 if t.get('lanes')=='3' else 6.6 if t.get('lanes') in('1','2') else 20] for t,q in W if t.get('highway') in('secondary','secondary_link','residential') and nah(q,200)]
WG=[q for t,q in W if t.get('highway') in('path','footway','service') and nah(q,110)]
TR=[q for t,q in W if t.get('railway')=='tram' and nah(q,120)]
L=[X((e['lon']-lo0)*k,(e['lat']-la0)*110574) for e in N.values() if (e.get('tags') or {}).get('highway')=='street_lamp'];L=[p for p in L if math.hypot(p[0],p[1]-40)<140]
B=[X((e['lon']-lo0)*k,(e['lat']-la0)*110574) for e in N.values() if (e.get('tags') or {}).get('natural')=='tree'];B=[p for p in B if math.hypot(p[0],p[1]-40)<200]
S=lambda o:json.dumps(o,separators=(',',':'))
cl=lambda q:[p for p in q if abs(p[0])<330 and abs(p[1]-40)<330]
open('/home/claude/kufenfuchs/entwicklung/v11/eisdaten11.js','w').write('// Eisbachwelle München: © OpenStreetMap-Mitwirkende (ODbL), 30.12.2026. Meter, d flussaufwärts, x nach rechts (Westen)\nconst EISOSM={W:'+S(WA)+',H:'+S(H)+',HK:'+S(hk)+',ST:'+S([[cl(q),b] for q,b in ST if len(cl(q))>1])+',WG:'+S([cl(q) for q in WG if len(cl(q))>1])+',TR:'+S([cl(q) for q in TR if len(cl(q))>1])+',L:'+S(L)+',B:'+S(B)+'};\n')
print(len(H),'Häuser',len(ST),'Strassen',len(WG),'Wege',len(L),'Lampen',len(B),'Bäume');print(WA);print(hk)

# Macht aus entwicklung/karte/kufenfuchs-zuerich.json (OpenStreetMap, 30.12.2026 über Neros Chrome geladen) die Datei zuerichosm11.js: Umgebung der Stadtwelle im Rahmen des Beckens, 1:1
import json,math
E=json.load(open('/home/claude/kufenfuchs/entwicklung/karte/kufenfuchs-zuerich.json'))
la,lo=47.3850131,8.5200351;k=math.cos(math.radians(la))*111320
en=lambda p:((p[1]-lo)*k,(p[0]-la)*110540)
tag=lambda t,a:next((x.split('=',1)[1] for x in t.split(';') if x.startswith(a+'=')),'')
B=[en(p) for p in next(e for e in E if 'swimming_pool=wave_pool' in e['t'])['g'][:4]]
# d zeigt flussaufwärts (vom Bildschirm zur Terrasse), x nach rechts. Südkante des Beckens liegt bei d=30.3
S=((B[2][0]+B[3][0])/2,(B[2][1]+B[3][1])/2);N=((B[0][0]+B[1][0])/2,(B[0][1]+B[1][1])/2);l=math.dist(S,N);u=((N[0]-S[0])/l,(N[1]-S[1])/l);D0=30.3
g=lambda p:(lambda q:((q[0]-S[0])*u[1]-(q[1]-S[1])*u[0],(q[0]-S[0])*u[0]+(q[1]-S[1])*u[1]+D0))(en(p))
print('Becken',round(l,1),'x',round(math.dist(B[0],B[1]),1),'Achse',u)
def kasten(P):
    b=None
    for i in range(len(P)-1):
        ux,ud=P[i+1][0]-P[i][0],P[i+1][1]-P[i][1];l=math.hypot(ux,ud)
        if l<.5:continue
        ux/=l;ud/=l;A=[p[0]*ux+p[1]*ud for p in P];C=[p[0]*ud-p[1]*ux for p in P];f=(max(A)-min(A))*(max(C)-min(C))
        if b is None or f<b[0]:b=(f,ux,ud,(max(A)+min(A))/2,(max(C)+min(C))/2,max(A)-min(A),max(C)-min(C))
    f,ux,ud,a,c,p,q=b
    x,d=a*ux+c*ud,a*ud-c*ux
    if p<q:ux,ud,p,q=ud,-ux,q,p
    return x,d,p,q,math.atan2(ux,ud),f
fl=lambda P:abs(sum(P[i][0]*P[(i+1)%len(P)][1]-P[(i+1)%len(P)][0]*P[i][1] for i in range(len(P))))/2
r1=lambda P:[[round(a,1),round(b,1)] for a,b in P]
H=[];G=[];R=[];plat=None
for e in E:
    t=e['t'];P=[g(p) for p in e['g']]
    if not P:continue
    dm=min(math.hypot(x,d-38) for x,d in P)
    if tag(t,'building') and len(P)>3:
        x,d,b,tf,ro,f=kasten(P)
        if min(p[0] for p in P)<0<max(p[0] for p in P) and min(p[1] for p in P)<38<max(p[1] for p in P):plat=r1(P);print('Plattform',plat);continue
        if dm>330 or f<25:continue
        h=tag(t,'height');lv=tag(t,'building:levels');n=tag(t,'name');h=float(h) if h else float(lv)*3.4 if lv else 5.5 if f<250 else 9 if f<1500 else 13
        # Umrisse, die ihr Rechteck schlecht füllen, werden auf die echte Fläche verkleinert
        s=max(.75,min(1,math.sqrt(fl(P)/f)));H.append([round(x,1),round(d,1),round(b*s,1),round(tf*s,1),round(h,1),round(ro,3),tag(t,'building:colour'),n])
    elif 'railway=rail' in t:
        if dm<330 and not 'tunnel' in t:G.append([1 if 'bridge=yes' in t or 'bridge=viaduct' in t else 0,P])
    elif 'bridge' in t and 'highway' in t and 'Hardbrücke' in t and tag(t,'highway') in('primary','secondary','trunk') and dm<330:R.append(r1(P))
# Fahrstrecken: Gleise aneinanderhängen, möglichst gerade
def kette(i):
    P=list(G[i][1]);weg={i}
    for seite in (0,1):
        while 1:
            a,b=(P[-1],P[-2]) if seite else (P[0],P[1]);w=(a[0]-b[0],a[1]-b[1]);best=None
            for j,(br,Q) in enumerate(G):
                if j in weg:continue
                for q in (Q,Q[::-1]):
                    if math.dist(q[0],a)<.5:
                        v=(q[1][0]-q[0][0],q[1][1]-q[0][1]);c=(w[0]*v[0]+w[1]*v[1])/(math.hypot(*w)*math.hypot(*v)+1e-9)
                        if c>.97 and (best is None or c>best[0]):best=(c,j,q)
            if not best:break
            weg.add(best[1]);P=P+best[2][1:] if seite else best[2][1:][::-1]+P
    return P
lg=lambda P:sum(math.dist(P[i],P[i+1]) for i in range(len(P)-1))
K=[]
for i in range(len(G)):
    if G[i][0]:continue
    P=kette(i);
    if lg(P)<330:continue
    m=min(math.hypot(x,d-38) for x,d in P)
    if all(min(math.dist(q,P[len(P)//2]) for q in o[1])>9 for o in K):K.append((m,P))
K.sort(key=lambda q:q[0]);K=[r1(p) for m,p in K[:3]];print('Fahrstrecken',[round(lg(p)) for p in K])
O={'h':H,'gl':[[b,r1(P)] for b,P in G],'hb':R,'zug':K,'plat':plat}
s=json.dumps(O,separators=(',',':'),ensure_ascii=False);open('/home/claude/kufenfuchs/entwicklung/v11/zuerichosm11.js','w').write('// Häuser, Gleise und Hardbrücke rund um die Welle an der Geroldstrasse in Zürich: © OpenStreetMap-Mitwirkende (ODbL), geladen am 30.12.2026. Meter, x nach rechts, d flussaufwärts\nconst ZHOSM='+s+';\n')
print('Häuser',len(H),'Gleise',len(G),'Brücke',len(R),len(s))
for h in H:
    if h[4]>24 or h[7]:print(h)

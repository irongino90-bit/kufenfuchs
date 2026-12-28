# Macht aus entwicklung/karte/kufenfuchs-osm.json (OpenStreetMap, über Neros Chrome geladen) die Spieldatei laaxosm.js: Pisten, Lifte, Parks in Spielkoordinaten
import json,math
MS,EM,NT=2,2736000,1195000
def lv95(lat,lon):
    p=(lat*3600-169028.66)/10000;l=(lon*3600-26782.5)/10000
    E=2600072.37+211455.93*l-10938.51*l*p-0.36*l*p*p-44.54*l**3
    N=1200147.07+308807.95*p+3745.25*l*l+76.63*p*p-194.56*l*l*p+119.79*p**3
    return E,N
def g(lat,lon):
    E,N=lv95(lat,lon);return (round((EM-E)/MS,1),round((NT-N)/MS,1))
def duenn(P,ab):
    R=[P[0]]
    for q in P[1:-1]:
        if math.hypot(q[0]-R[-1][0],q[1]-R[-1][1])>=ab:R.append(q)
    if len(P)>1:R.append(P[-1])
    return R
tag=lambda e,k:next((x.split("=",1)[1] for x in e["t"].split(";") if x.startswith(k+"=")),"")
d=json.load(open('/home/claude/kufenfuchs/entwicklung/karte/kufenfuchs-osm.json'))['gebiete']['laax']

pis=[];lift=[];park=[]
for e in d:
    P=[g(*p) for p in e['g']]
    if 'piste:type=downhill' in e['t']:
        if 'area=yes' in e['t']:continue
        s={'novice':0,'easy':0,'intermediate':1,'advanced':2,'expert':2,'freeride':3}.get(tag(e,'piste:difficulty'),1)
        P=duenn(P,24)
        if len(P)>1:pis.append([s,P])
    elif 'aerialway' in e['t']:
        if tag(e,'aerialway') in ('station','pylon','magic_carpet','rope_tow'):continue
        lift.append([tag(e,'name'),[P[0],P[-1]]])
    elif 'snow_park' in e['t']:
        park.append([tag(e,'name'),1 if 'halfpipe' in e['t'] else 0,duenn(P,10)])
open('/home/claude/kufenfuchs/entwicklung/v10/laaxosm.js','w').write('// Pisten, Lifte und Parks von Laax: © OpenStreetMap-Mitwirkende (ODbL), geladen am 28.12.2026. Spielkoordinaten (x nach Westen, d nach Süden, Massstab 1:2). Pisten: [Stufe 0 blau, 1 rot, 2 schwarz, 3 Freeride, Punkte]\nconst LAAXOSM='+json.dumps({'pisten':pis,'lifte':lift,'parks':park},separators=(',',':'),ensure_ascii=False)+';\n')
print('Pisten',len(pis),'Punkte',sum(len(p[1]) for p in pis),'Lifte',len(lift),'Parks',[(p[0],p[1],len(p[2]),p[2][0]) for p in park])
# Kontrolle der Umrechnung: Bergstation Crap Sogn Gion laut swisstopo 2735618/1188630
for n,P in lift:
    if n in('LAAX - Crap Sogn Gion','Plaun - Crap Sogn Gion'):print(n,P,'erwartet oben',((EM-2735618)/MS,(NT-1188630)/MS))

# ---- Flusswellen: Häuser, Brücken um die Welle im Rahmen der Welle (d flussabwärts, x rechts davon), Massstab 1:1
D=json.load(open('/home/claude/kufenfuchs/entwicklung/karte/kufenfuchs-osm.json'))['gebiete']
def lokal(o,f):
    la0,lo0=o;k=math.cos(math.radians(la0))*111320
    def g(p):
        e=(p[1]-lo0)*k;n=(p[0]-la0)*110540;return (e*f[1]-n*f[0],e*f[0]+n*f[1])
    return g
def richtung(a,b,la0):
    k=math.cos(math.radians(la0))*111320;e=(b[1]-a[1])*k;n=(b[0]-a[0])*110540;l=math.hypot(e,n);return (e/l,n/l)
def kasten(P):
    # kleinstes Rechteck um den Umriss: probiert die Richtungen aller Kanten
    best=None
    for i in range(len(P)-1):
        ux,ud=P[i+1][0]-P[i][0],P[i+1][1]-P[i][1];l=math.hypot(ux,ud)
        if l<.5:continue
        ux/=l;ud/=l;A=[p[0]*ux+p[1]*ud for p in P];B=[p[0]*ud-p[1]*ux for p in P]
        fl=(max(A)-min(A))*(max(B)-min(B))
        if best is None or fl<best[0]:best=(fl,ux,ud,(max(A)+min(A))/2,(max(B)+min(B))/2,max(A)-min(A),max(B)-min(B))
    fl,ux,ud,ca,cb,la,lb=best;vx,vd=ud,-ux
    return (ca*ux+cb*vx,ca*ud+cb*vd,ux,ud,la,lb)
def ort(key,o,f,R,ausl):
    g=lokal(o,f);H=[];BR=[]
    for e in D[key]:
        t=e['t'];P=[g(p) for p in e['g']]
        if 'building' in t and len(P)>3:
            cx,cd,ux,ud,la,lb=kasten(P)
            if math.hypot(cx,cd)>R or ausl(cx,cd,max(la,lb)/2):continue
            if la<lb:ux,ud,la,lb=ud,-ux,lb,la
            ro=math.atan2(ux,ud);vx,vd=math.cos(ro),-math.sin(ro)
            hh=tag(e,'height');lv=tag(e,'building:levels');h=float(hh) if hh else float(lv)*3.2 if lv else 0
            H.append([round(cx-vx*lb/2,1),round(cd-vd*lb/2,1),round(la,1),round(lb,1),round(h,1),round(ro,3),tag(e,'name')])
        elif 'bridge' in t and 'man_made' not in t and len(P)>=2:
            mx=sum(p[0] for p in P)/len(P);md=sum(p[1] for p in P)/len(P)
            if math.hypot(mx,md)<R:BR.append([round(mx,1),round(md,1),round(math.hypot(P[-1][0]-P[0][0],P[-1][1]-P[0][1]),1),round(math.atan2(P[-1][0]-P[0][0],P[-1][1]-P[0][1]),3),tag(e,'name')])
    return {'h':H,'br':BR}

OUT={}
# Eisbach: Welle laut Karte bei 48.1434851/11.5877586, der Bach kommt dort unter der Prinzregentenstrasse hervor
eb=[e for e in D['eisbach'] if 'name=Eisbach' in e['t'] and 'tunnel' not in e['t'] and 'waterway=river' in e['t']][0]['g']
w=(48.1434851,11.5877586);f=richtung(eb[0],eb[2],w[0]);OUT['osurf2']=ort('eisbach',w,f,170,lambda x,d,r:abs(x)<8+r and 0);print('Eisbach Fliessrichtung',f,[ (round(lokal(w,f)(p)[0],1),round(lokal(w,f)(p)[1],1)) for p in eb[:6]])
# Bremgarten: «Bremgartner Welle» bei 47.3558652/8.3404815 in der Reuss
rs=[e for e in D['bremgarten'] if 'name=Reuss;waterway=river' in e['t'] and len(e['g'])==25][0]['g'];w=(47.3558652,8.3404815)
i=min(range(len(rs)),key=lambda i:math.hypot((rs[i][0]-w[0])*110540,(rs[i][1]-w[1])*75400));i=min(i,len(rs)-2);f=richtung(rs[max(0,i-1)],rs[i+1],w[0])
OUT['osurf1']=ort('bremgarten',w,f,260,lambda x,d,r:0);g=lokal(w,f);print('Bremgarten Fliessrichtung',f,'Flussachse bei',[(round(g(p)[0]),round(g(p)[1])) for p in rs[max(0,i-2):i+3]])
# Ebikon: Freizeitgebäude der Mall of Switzerland (Oana); wo im Gebäude das Becken liegt, steht nicht in der Karte: Mitte angenommen
fz=[e for e in D['ebikon'] if 'Freizeitgeb' in e['t']][0]['g'];w=(sum(p[0] for p in fz)/len(fz),sum(p[1] for p in fz)/len(fz));g0=lokal(w,(0,1));c=kasten([g0(p) for p in fz]);f=(c[2],c[3]) if c[4]>=c[5] else (c[3],-c[2])
OUT['osurf4']=ort('ebikon',w,f,260,lambda x,d,r:0);OUT['osurf4']['halle']=[round(max(c[4],c[5]),1),round(min(c[4],c[5]),1)];print('Ebikon Halle',OUT['osurf4']['halle'])
for k,v in OUT.items():print(k,len(v['h']),'Häuser',len(v['br']),'Brücken',v['br'][:6],[h for h in v['h'] if h[6]][:8])
open('/home/claude/kufenfuchs/entwicklung/v10/laaxosm.js','a').write('// Umgebung der Flusswellen: © OpenStreetMap-Mitwirkende (ODbL). Häuser [x,d,Länge,Tiefe,Höhe (0 = unbekannt),Drehung,Name], Brücken [x,d,Länge,Richtung,Name], im Rahmen der Welle (d flussabwärts)\nconst SURFOSM='+json.dumps(OUT,separators=(',',':'),ensure_ascii=False)+';\n')

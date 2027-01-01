# Runde 25: echte Umgebung von Bremgarten, Zürich, Estavayer und Niederbipp aus karte/kufenfuchs-orte-umland.json (OpenStreetMap, 30.12.2026 über Neros Chrome geladen).
# Je Ort fern/<ort>-karte.webp (Bodenbild, Deckung im Alphakanal) und fern/<ort>-haus.bin (Int16 wie bei aarau-haus.bin: Häuser, 0, Anzahl, Bäume; halbe Meter ab E0/N0). Teile übernommen aus umland11.py
import json,math,os,random,array
import numpy as np
from PIL import Image,ImageDraw,ImageFilter
Image.MAX_IMAGE_PIXELS=None
H=os.path.dirname(os.path.abspath(__file__));Z=H+'/fern/';ALLE=json.load(open(H+'/../karte/kufenfuchs-orte-umland.json'));ALLE['erlinsbach']=json.load(open(H+'/../karte/kufenfuchs-erlinsbach.json'))['osm'];ALLE['aaraustadt']=(lambda A:list({(e.get('i'),e.get('r'),str(e['g'][0]) if 'b' in e else 0):e for e in A}.values()))(json.load(open(H+'/../karte/kufenfuchs-aarau-umland.json'))+json.load(open(H+'/../karte/kufenfuchs-torfeld.json')));ALLE['strecke']=(lambda A:list({(e.get('i'),e.get('r'),str(e['g'][0]) if 'b' in e else 0):e for e in A}.values()))(ALLE['erlinsbach']+json.load(open(H+'/../karte/kufenfuchs-aarau-umland.json')));ALLE['runca']=json.load(open(H+'/../karte/kufenfuchs-laax-umland.json'));ALLE['neverend']=ALLE['nagens']=ALLE['segnes']=ALLE['runca'] # Runde 31, 33, 53
RINGE=json.load(open(H+'/../karte/kufenfuchs-ringe.json')) # fehlende Stücke grosser Flächen, einzeln nachgeladen
def lv(q):
    la,lo=q;p=(la*3600-169028.66)/1e4;l=(lo*3600-26782.5)/1e4
    return 2600072.37+211455.93*l-10938.51*l*p-.36*l*p*p-44.54*l**3,1200147.07+308807.95*p+3745.25*l*l+76.63*p*p-194.56*l*l*p+119.79*p**3
tg=lambda t:dict(x.split('=',1) for x in t.split(';') if '=' in x)
# Ort: Nullpunkt in LV95 (wie FERNO), Mitte und halbe Breite des Ausschnitts, kleinste Hausfläche nah und fern
ORT={'bremgarten':(2668144,1245403,2668144,1245403,1750,40,70),'zuerich':(2681640,1248800,2681637,1248787,2000,90,330),'estavayer':(2554860,1189900,2554860,1189597,1900,40,60),'niederbipp':(2620890,1235800,2620890,1235680,1900,40,60),'erlinsbach':(2643000,1249940,2643000,1249940,1750,40,60),'aaraustadt':(2645500,1249300,2646100,1249300,1900,40,60),'strecke':(2644300,1249700,2644300,1249700,1750,40,60),'runca':(2739300,1189550,2739300,1189550,1900,40,60),'neverend':(2736800,1188250,2736800,1188250,1900,40,60),'nagens':(2737760,1190570,2737760,1190570,1900,40,60),'segnes':(2737840,1191620,2737840,1191620,1900,40,60)}
import sys
if len(sys.argv)>1:ORT={k:v for k,v in ORT.items() if k in sys.argv[1:]}
M=.7
fl=lambda P:abs(sum(P[i][0]*P[(i+1)%len(P)][1]-P[(i+1)%len(P)][0]*P[i][1] for i in range(len(P))))/2
W={};px=None
def ringe(ms,rolle):# offene Stücke einer Relation aneinanderhängen
    S=[list(W[r][1]) for r,ro in ms if r in W and (ro or 'outer')==rolle];o=[]
    while S:
        c=S.pop()
        while math.dist(c[0],c[-1])>.6:
            for i,s in enumerate(S):
                if math.dist(s[0],c[-1])<.6:c+=s[1:];S.pop(i);break
                if math.dist(s[-1],c[-1])<.6:c+=s[::-1][1:];S.pop(i);break
            else:break
        if len(c)>3:o.append(c)
    return o
KL={'forest':'wald','wood':'wald','scrub':'busch','farmland':'acker','meadow':'wiese','grassland':'wiese','grass':'rasen','village_green':'rasen','recreation_ground':'rasen','park':'rasen','garden':'rasen','pitch':'feld','playground':'kies','track':'bahn','allotments':'garten','residential':'wohn','commercial':'gewerbe','industrial':'gewerbe','retail':'gewerbe','railway':'schotter','construction':'kies','brownfield':'kies','parking':'platz','school':'wohn','schoolyard':'platz','water':'wasser','shingle':'kies','pedestrian':'platz','cemetery':'rasen','orchard':'garten','vineyard':'garten'}
F={'wohn':('#70884a',205),'gewerbe':('#8b8c82',215),'acker':('#93905a',235),'wiese':('#7b984a',205),'rasen':('#6d9244',190),'feld':('#5f9a42',235),'bahn':('#a05a44',240),'garten':('#6a7a42',210),'wald':('#30462a',225),'busch':('#4b6432',215),'kies':('#a79d88',225),'schotter':('#81786c',235),'platz':('#8a8a88',240),'wasser':('#356f88',255)}
RANG=['wohn','gewerbe','acker','wiese','rasen','garten','schotter','busch','wald','kies','bahn','platz','feld','wasser']
HOCH={'garage':3,'garages':3,'shed':3,'carport':2.8,'roof':4,'allotment_house':3,'house':7.5,'detached':7.5,'semidetached_house':7.5,'terrace':8,'residential':10,'apartments':12.5,'commercial':10,'civic':11,'school':11,'church':13,'industrial':8,'warehouse':8,'hospital':15,'hotel':14,'sports_centre':9,'kindergarten':6,'grandstand':7}
def dpp(P,tol):
    if len(P)<3:return P
    a,b=P[0],P[-1];mx=0;ix=0
    for i in range(1,len(P)-1):
        p=P[i];L=math.hypot(b[0]-a[0],b[1]-a[1]) or 1e-9;q=abs((b[0]-a[0])*(a[1]-p[1])-(a[0]-p[0])*(b[1]-a[1]))/L
        if q>mx:mx=q;ix=i
    return dpp(P[:ix+1],tol)[:-1]+dpp(P[ix:],tol) if mx>tol else [a,b]

for ort,(E0,N0,CE,CN,RR,fnah,fweit) in ORT.items():
    W={};R={};B=[]
    for e in ALLE[ort]:
        if 'i' in e:W[e['i']]=(tg(e['t']),[lv(q) for q in e['g']])
        elif 'r' in e:R[e['r']]=(tg(e['t']),e['m'])
        elif 'b' in e:B.append(lv(e['g'][0]))
    for i,g in RINGE.items():W.setdefault(int(i),({},[lv(q) for q in g]))
    X0,X1,Y0,Y1=CE-RR,CE+RR,CN-RR,CN+RR;w=h=int(2*RR/M);px=lambda P:[((x-X0)/M,(Y1-y)/M) for x,y in P]
    fd=[]
    def art(t):
        for k in('natural','landuse','leisure','amenity'):
            if t.get(k) in KL:return KL[t[k]]
        if t.get('waterway')=='riverbank':return 'wasser'
        if t.get('highway')=='pedestrian':return 'platz'
    for t,g in W.values():
        a=art(t)
        if a and len(g)>3 and g[0]==g[-1]:fd.append((a,g,[]))
    for t,ms in R.values():
        a=art(t)
        if a:
            for c in ringe(ms,'outer'):fd.append((a,c,ringe(ms,'inner')))
    fd.sort(key=lambda q:(RANG.index(q[0]),-fl(q[1])))
    bild=Image.new('RGB',(w,h),'#73904a');al=Image.new('L',(w,h),0);da=ImageDraw.Draw(al);db=ImageDraw.Draw(bild);wa=Image.new('L',(w,h),0);wl=Image.new('L',(w,h),0)
    def flaeche(P,I,f,a,k):
        q=px(P);x0=max(0,int(min(p[0] for p in q)));y0=max(0,int(min(p[1] for p in q)));x1=min(w,int(max(p[0] for p in q))+2);y1=min(h,int(max(p[1] for p in q))+2)
        if x1<=x0 or y1<=y0:return
        m=Image.new('L',(x1-x0,y1-y0),0);d=ImageDraw.Draw(m);d.polygon([(a_-x0,b_-y0) for a_,b_ in q],fill=255)
        for i in I:d.polygon([(a_-x0,b_-y0) for a_,b_ in px(i)],fill=0)
        bild.paste(f,(x0,y0,x1,y1),m);al.paste(a,(x0,y0,x1,y1),m)
        if k=='wasser':wa.paste(255,(x0,y0,x1,y1),m)
        if k=='wald':wl.paste(255,(x0,y0,x1,y1),m)
        elif k not in('wohn','wiese'):wl.paste(0,(x0,y0,x1,y1),m)
    for a,P,I in fd:flaeche(P,I,F[a][0],F[a][1],a)
    bach=[(t,g) for t,g in W.values() if t.get('waterway') in('stream','canal') and 'tunnel' not in t]
    def band(g,b,f,a,bk=False):
        q=px(g);n=max(1,round(b/M));r=n/2
        db.line(q,fill=f,width=n,joint='curve');da.line(q,fill=a,width=n,joint='curve')
        if n>3:
            for x,y in (q[0],q[-1]):db.ellipse((x-r,y-r,x+r,y+r),fill=f);da.ellipse((x-r,y-r,x+r,y+r),fill=a)
    for t,g in bach:
        if t['waterway']=='stream':band(g,2,'#4a7480',230)
    BR={'motorway':11,'primary':9.5,'secondary':8.5,'tertiary':7.5,'unclassified':6,'residential':6,'living_street':5.5,'service':4,'primary_link':5,'secondary_link':5,'pedestrian':4.5,'track':3};WG=('footway','path','cycleway','steps')
    st=[(BR.get(t['highway'],0),t,g) for t,g in W.values() if 'highway' in t and 'tunnel' not in t]
    brue=Image.new('L',(w,h),0);dbr=ImageDraw.Draw(brue)
    for b,t,g in st:
        if t['highway'] in WG:band(g,2.2,'#a89f8c',220)
    for b,t,g in sorted((s for s in st if s[0]),key=lambda q:q[0]):band(g,b+1.6,'#a3a199',245)
    for t,g in W.values():
        if t.get('railway') in('rail','narrow_gauge') and 'tunnel' not in t:band(g,4.4,'#7b7065',245);band(g,1.9,'#5b544d',250)
    for b,t,g in sorted((s for s in st if s[0]),key=lambda q:q[0]):
        band(g,b,'#a09684' if t['highway']=='track' else '#626467',250)
        if 'bridge' in t:dbr.line(px(g),fill=255,width=round((b+5)/M))
    for b,t,g in st:
        if b>=8.5 and 'bridge' not in t:
            L=0
            for p,q in zip(g[:-1],g[1:]):
                l=math.dist(p,q);k=-(L%9)
                while k<l:
                    a,c=max(k,0),min(k+3.5,l)
                    if c>a:db.line(px([(p[0]+(q[0]-p[0])*a/l,p[1]+(q[1]-p[1])*a/l),(p[0]+(q[0]-p[0])*c/l,p[1]+(q[1]-p[1])*c/l)]),fill='#c9c8c2',width=1)
                    k+=9
                L+=l

    yy,xx=np.mgrid[0:512,0:512].astype(np.float32)/511;D=np.clip(np.minimum(np.minimum(xx,1-xx),np.minimum(yy,1-yy))*2*RR/80,0,1)
    a=Image.fromarray((D*255).astype(np.uint8)).resize((2048,2048),Image.BILINEAR);c=bild.resize((2048,2048),Image.LANCZOS);c.putalpha(a);c.save(Z+ort+'-karte.webp',quality=66,alpha_quality=50,method=6)
    o=array.array('h');n=ek=0;liste=[(t,g) for t,g in W.values() if 'building' in t and g[0]==g[-1]]
    for t,ms in R.values():
        if 'building' in t:liste+=[(t,c_) for c_ in ringe(ms,'outer')]
    for t,g in liste:
        b=t['building'];P=g[:-1];f=fl(P)
        if len(P)<3 or b=='bridge':continue
        cx=sum(p[0] for p in P)/len(P);cy=sum(p[1] for p in P)/len(P);d=math.dist((cx,cy),(CE,CN))
        if f<(fnah if d<900 else fweit) or max(abs(cx-CE),abs(cy-CN))>RR-30:continue
        k=max(range(len(P)),key=lambda i:math.dist(P[i],P[0]));tol=.8 if d<600 else 1.6;Q=dpp(P[:k+1],tol)[:-1]+dpp(P[k:]+[P[0]],tol)[:-1]
        if len(Q)<3:continue
        if len(Q)>24:Q=dpp(Q,3)
        try:hh=float(t.get('height','0').split()[0])
        except ValueError:hh=0
        if not hh:
            try:hh=float(t['building:levels'])*3.1+1
            except (KeyError,ValueError):hh=HOCH.get(b,(14 if f>150 else 9) if ort=='zuerich' else 9 if f>300 else 7.5)
        rs=t.get('roof:shape','');sch=0 if rs=='flat' or (not rs and (f>(300 if ort=='zuerich' else 450) or b in('garage','garages','carport','roof','industrial','warehouse','commercial'))) or len(Q)>12 else 1
        if sum(Q[i][0]*Q[(i+1)%len(Q)][1]-Q[(i+1)%len(Q)][0]*Q[i][1] for i in range(len(Q)))<0:Q=Q[::-1]
        o.extend([len(Q)|sch<<8,round(hh*10)]+[v for p in Q for v in(round((p[0]-E0)*2),round((p[1]-N0)*2))]);n+=1;ek+=len(Q)
    r=random.Random(25);WLD=np.asarray(wl);BM=[];y=Y0+30
    while y<Y1-30:
        x=X0+30
        while x<X1-30:
            u,v=x+r.uniform(-5,5),y+r.uniform(-5,5)
            if WLD[min(h-1,int((Y1-v)/M)),min(w-1,int((u-X0)/M))] and math.dist((u,v),(CE,CN))<(1900 if ort in('runca','neverend','nagens','segnes') else 1250):BM.append((u,v))
            x+=14
        y+=14
    r.shuffle(BM);BM=BM[:5200];wn=len(BM);r.shuffle(B);BM+=[q for q in B if math.dist(q,(CE,CN))<900][:1500];r.shuffle(BM)
    o.extend([0,len(BM)]);[o.extend([round((u-E0)*2),round((v-N0)*2)]) for u,v in BM];open(Z+ort+'-haus.bin','wb').write(o.tobytes())
    print(ort,'Häuser',n,'Ecken',ek,'Bäume',wn,len(BM)-wn,[os.path.getsize(Z+ort+q)//1024 for q in('-karte.webp','-haus.bin')])
    bild.resize((900,900)).save('/tmp/s/k_'+ort+'.jpg')

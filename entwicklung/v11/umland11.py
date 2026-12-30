# Runde 23: echtes Aarau rund um die Aare. Macht aus karte/kufenfuchs-aarau-umland.json und karte/kufenfuchs-torfeld.json (OpenStreetMap, 30.12.2026 über Neros Chrome geladen):
#   fern/aarau-haus.bin  Umrisse aller Häuser und Waldbäume in LV95 (halbe Meter ab 2645500 / 1249500)
#   fern/aarau-karte.webp Bodenbild fürs Umland (Strassen, Bahn, Wald, Felder, Wasser)
#   fern/aarau-nah.webp   dasselbe, entlang der Flussachse abgewickelt, fürs gebaute Land neben dem Fluss
import json,math,os,random,array
import numpy as np
from PIL import Image,ImageDraw,ImageFilter
Image.MAX_IMAGE_PIXELS=None
H=os.path.dirname(os.path.abspath(__file__));Z=H+'/fern/'
src=open(H+'/../karte_aarau.py').read();src=src[:src.index('HOCH={')].replace("os.path.dirname(os.path.abspath(__file__))","'"+os.path.abspath(H+'/..')+"'");exec(src)   # Achse A, SS, T und ab()
H=os.path.dirname(os.path.abspath(__file__));U0,V0=K['ursprung_LV95']
E1=json.load(open(H+'/../karte/kufenfuchs-aarau-umland.json'));E2=json.load(open(H+'/../karte/kufenfuchs-torfeld.json'))
def lv(q):
    la,lo=q;p=(la*3600-169028.66)/1e4;l=(lo*3600-26782.5)/1e4
    return 2600072.37+211455.93*l-10938.51*l*p-.36*l*p*p-44.54*l**3,1200147.07+308807.95*p+3745.25*l*l+76.63*p*p-194.56*l*l*p+119.79*p**3
tg=lambda t:dict(x.split('=',1) for x in t.split(';') if '=' in x)
W={};R={};B=[]
for e in E2+E1:
    if 'i' in e:
        g=[lv(q) for q in e['g']]
        if e['i'] not in W or len(g)>=len(W[e['i']][1]):W[e['i']]=(tg(e.get('t','')),g)
    elif 'r' in e:R[e['r']]=(tg(e.get('t','')),e['m'])
    elif e.get('b'):B.append(lv(e['g'][0]))
for i,g in json.load(open(H+'/../karte/kufenfuchs-ringe.json')).items():W.setdefault(int(i),({},[lv(q) for q in g])) # fehlende Stücke grosser Flächen
X0,X1,Y0,Y1=2643340,2647560,1247810,1250680;M=.6;w,h=int((X1-X0)/M),int((Y1-Y0)/M)
px=lambda P:[((x-X0)/M,(Y1-y)/M) for x,y in P]
fl=lambda P:abs(sum(P[i][0]*P[(i+1)%len(P)][1]-P[(i+1)%len(P)][0]*P[i][1] for i in range(len(P))))/2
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
# Haus steht auf hellem Vorplatz, damit kein Rasen bis an die Wand geht: nur weich andeuten
RGB=np.asarray(bild).astype(np.uint8);AL_=np.asarray(al);NW=np.asarray(wa.filter(ImageFilter.MaxFilter(17)))
# Umland: volle Deckung innerhalb der geladenen Karte, am Rand weich
yy,xx=np.mgrid[0:h,0:w].astype(np.float32);ex=X0+xx*M;ny=Y1-yy*M
r1=np.minimum(np.minimum(ex-(X0+20),2646710-ex),np.minimum(ny-(Y0+20),(Y1-20)-ny));r2=np.minimum(np.minimum(ex-2646560,2647560-ex),np.minimum(ny-1248730,1249640-ny))
D=np.clip(np.maximum(r1,r2)/70,0,1);del xx,yy
G=(2560,1741);c=Image.fromarray(RGB).resize(G,Image.LANCZOS);a=Image.fromarray((D*255).astype(np.uint8)).resize(G,Image.BILINEAR)
c.putalpha(a);c.save(Z+'aarau-karte.webp',quality=70,alpha_quality=60,method=6)
# Abgewickelt: für jeden Bildpunkt (quer, längs) die echte Stelle holen
nw,nh=1024,3072;xe=np.linspace(-345,345,nw);e_=np.linspace(-150,3130,nh)-800
ax=np.interp(e_,SS,A[:,0]);ay=np.interp(e_,SS,A[:,1]);tx=np.interp(e_,SS,T[:,0]);ty=np.interp(e_,SS,T[:,1])
wx=U0+ax[:,None]+ty[:,None]*xe;wy=V0+ay[:,None]-tx[:,None]*xe
i=np.clip(((wx-X0)/M).astype(int),0,w-1);j=np.clip(((Y1-wy)/M).astype(int),0,h-1)
an=AL_.astype(np.float32)*(NW<1)*(np.asarray(brue)<1);N=np.dstack([RGB[j,i],an[j,i].astype(np.uint8)])
q=Image.fromarray(N,'RGBA').filter(ImageFilter.GaussianBlur(.6));q.save(Z+'aarau-nah.webp',quality=76,alpha_quality=80,method=6)
# Häuser
HOCH={'garage':3,'garages':3,'shed':3,'carport':2.8,'roof':4,'allotment_house':3,'house':7.5,'detached':7.5,'semidetached_house':7.5,'terrace':8,'residential':10,'apartments':12.5,'commercial':10,'civic':11,'school':11,'church':13,'industrial':8,'warehouse':8,'hospital':15,'hotel':14,'sports_centre':9,'kindergarten':6,'grandstand':7}
def dpp(P,tol):
    if len(P)<3:return P
    a,b=P[0],P[-1];mx=0;ix=0
    for i in range(1,len(P)-1):
        p=P[i];L=math.hypot(b[0]-a[0],b[1]-a[1]) or 1e-9;q=abs((b[0]-a[0])*(a[1]-p[1])-(a[0]-p[0])*(b[1]-a[1]))/L
        if q>mx:mx=q;ix=i
    return dpp(P[:ix+1],tol)[:-1]+dpp(P[ix:],tol) if mx>tol else [a,b]
o=array.array('h');n=nn=ek=0;liste=[(t,g) for t,g in W.values() if 'building' in t and g[0]==g[-1]]
for t,ms in R.values():
    if 'building' in t:liste+=[(t,c) for c in ringe(ms,'outer')]
for t,g in liste:
    b=t['building'];P=g[:-1];f=fl(P)
    if b=='bridge' or f<24 or len(P)<3:continue
    k=max(range(len(P)),key=lambda i:math.dist(P[i],P[0]));Q=dpp(P[:k+1],.8)[:-1]+dpp(P[k:]+[P[0]],.8)[:-1]
    if len(Q)<3:continue
    if len(Q)>30:Q=dpp(Q,2)
    try:hh=float(t.get('height','0').split()[0])
    except ValueError:hh=0
    if not hh:
        try:hh=float(t['building:levels'])*3.1+1
        except (KeyError,ValueError):hh=HOCH.get(b,9 if f>300 else 7.5)
    rs=t.get('roof:shape','');sch=0 if rs=='flat' or (not rs and (f>450 or b in('garage','garages','carport','roof','industrial','warehouse','commercial'))) or len(Q)>12 else 1
    cx=sum(p[0] for p in P)/len(P);cy=sum(p[1] for p in P)/len(P);s,x,d=ab((cx-U0,cy-V0));nah=1 if abs(x)<345 and -40<s<2990 and d<420 else 0
    if not nah and d>1700 and f<60:continue
    alt=1 if math.dist((cx,cy),(2645760,1249130))<260 else 0
    if sum(Q[i][0]*Q[(i+1)%len(Q)][1]-Q[(i+1)%len(Q)][0]*Q[i][1] for i in range(len(Q)))<0:Q=Q[::-1]
    o.extend([len(Q)|sch<<8|nah<<9|alt<<10,round(hh*10)]+[v for p in Q for v in(round((p[0]-2645500)*2),round((p[1]-1249500)*2))]);n+=1;nn+=nah;ek+=len(Q)
# Bäume: Wald im Raster von 13 m, verwackelt, bis 1000 m neben der Achse, dazu die einzeln erfassten
r=random.Random(23);WLD=np.asarray(wl);BM=[]
y=Y0+30
while y<Y1-30:
    x=X0+30
    while x<2646700:
        u,v=x+r.uniform(-5,5),y+r.uniform(-5,5)
        if WLD[int((Y1-v)/M),int((u-X0)/M)]:
            s,q,d=ab((u-U0,v-V0))
            if 300<d<1000:BM.append((u,v,1))
        x+=13
    y+=13
wn=len(BM)
for u,v in B:
    if X0<u<2646700 and 330<ab((u-U0,v-V0))[2]<900:BM.append((u,v,0))
r.shuffle(BM);o2=array.array('h',[0,len(BM)])
for u,v,k in BM:o2.extend([round((u-2645500)*2),round((v-1249500)*2)])
# Waldbäume auf dem gebauten Land: Spielkoordinaten x = -quer, z = e - 2950, nur wo der Wald wirklich steht
o3=array.array('h',[0,0]);wl2=np.asarray(wl.filter(ImageFilter.MinFilter(9)))
for e0 in np.arange(-130,3110,11.5):
    for q0 in np.arange(-338,339,11.5):
        q_=q0+r.uniform(-4,4);e1=e0+r.uniform(-4,4)
        if abs(q_)<125:continue
        jj=int(np.clip((q_+345)/690*(nw-1),0,nw-1));ii=int(np.clip((e1+150)/3280*(nh-1),0,nh-1));a_,b_=j[ii,jj],i[ii,jj]
        if wl2[a_,b_] and an[a_,b_]:o3.extend([round(-q_*2),round(-(e1-2950)*2)])
o3[1]=len(o3)//2-1;print('Bäume nah',o3[1]);o2+=o3
open(Z+'aarau-haus.bin','wb').write(o.tobytes()+o2.tobytes())
print('Häuser',n,'davon nah',nn,'Ecken',ek,'Waldbäume',wn,'Einzelbäume',len(BM)-wn,{f:os.path.getsize(Z+f)//1024 for f in sorted(os.listdir(Z)) if 'aarau' in f})

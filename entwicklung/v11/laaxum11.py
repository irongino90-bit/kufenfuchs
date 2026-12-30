# Runde 24: echtes Tal rund um Laax. Aus karte/kufenfuchs-laax-umland.json (OpenStreetMap, 30.12.2026 über Neros Chrome geladen):
#   laaxum11.js            Waldmaske im Spielraster (10 Einheiten = 20 m) und Häuser im befahrbaren Gebiet
#   fern/laax-karte.webp   Rot = Wald, Grün = Strasse, Blau = Wasser; LV95 2730500..2742500 / 1181900..1195500
#   fern/laax-haus.bin     Häuser ausserhalb: je 6 Int16 (x*2, d*2, Drehung*100, Breite*10, Tiefe*10, Höhe*10), Spielkoordinaten im Massstab 2
import json,math,os,base64,array
import numpy as np
from PIL import Image,ImageDraw,ImageFilter
H=os.path.dirname(os.path.abspath(__file__));E=json.load(open(H+'/../karte/kufenfuchs-laax-umland.json'))
def lv(q):
    la,lo=q;p=(la*3600-169028.66)/1e4;l=(lo*3600-26782.5)/1e4
    return 2600072.37+211455.93*l-10938.51*l*p-.36*l*p*p-44.54*l**3,1200147.07+308807.95*p+3745.25*l*l+76.63*p*p-194.56*l*l*p+119.79*p**3
tg=lambda t:dict(x.split('=',1) for x in t.split(';') if '=' in x)
W={e['i']:(tg(e['t']),[lv(q) for q in e['g']]) for e in E if 'i' in e};R=[(tg(e['t']),e['m']) for e in E if 'r' in e]
for i,g in json.load(open(H+'/../karte/kufenfuchs-ringe.json')).items():W.setdefault(int(i),({},[lv(q) for q in g])) # fehlende Stücke grosser Flächen
def ringe(ms,rolle):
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
X0,X1,Y0,Y1=2730500,2742500,1181900,1195500;M=2.5;w,h=int((X1-X0)/M),int((Y1-Y0)/M);px=lambda P:[((x-X0)/M,(Y1-y)/M) for x,y in P]
wald,str_,was=(Image.new('L',(w,h),0) for _ in range(3));dw,ds,dq=(ImageDraw.Draw(i) for i in(wald,str_,was))
F=[(t,g,[]) for t,g in W.values() if g[0]==g[-1] and len(g)>3]
for t,ms in R:F+=[(t,c,ringe(ms,'inner')) for c in ringe(ms,'outer')]
ist=lambda t:t.get('landuse')=='forest' or t.get('natural')=='wood'
for t,g,I in F:
    if ist(t):
        dw.polygon(px(g),fill=255)
for t,g,I in F:
    if ist(t):
        for i in I:dw.polygon(px(i),fill=0)
for t,g,I in F:
    if t.get('landuse') in('meadow','residential','farmland') or t.get('natural') in('bare_rock','scree','glacier','grassland') or t.get('leisure')=='pitch':
        if 'piste:type' not in t:dw.polygon(px(g),fill=0)
    if t.get('natural')=='water':dq.polygon(px(g),fill=255)
    if t.get('piste:type') in('downhill','snow_park'):dw.polygon(px(g),fill=0)
BR={'primary':11,'secondary':10,'tertiary':9,'tertiary_link':8,'unclassified':8,'residential':8,'service':6}
for t,g in W.values():
    zu=g[0]==g[-1] and len(g)>3
    if t.get('piste:type')=='downhill' and not zu:dw.line(px(g),fill=0,width=round(30/M),joint='curve')
    if t.get('highway') in BR and 'tunnel' not in t:dw.line(px(g),fill=0,width=round((BR[t['highway']]+6)/M));ds.line(px(g),fill=255,width=max(2,round(BR[t['highway']]/M)),joint='curve')
    if t.get('railway')=='narrow_gauge' and 'tunnel' not in t:ds.line(px(g),fill=170,width=2)
    if t.get('waterway') in('river','stream') and 'tunnel' not in t:dq.line(px(g),fill=255 if t['waterway']=='river' else 120,width=6 if t['waterway']=='river' else 2)
Image.merge('RGB',[i.resize((2048,2320),Image.BOX) for i in(wald,str_,was)]).save(H+'/fern/laax-karte.webp',quality=72,method=6)
# Maske: Spiel-x = (2736000-E)/2, d = (1195000-N)/2
wn=np.asarray(wald.filter(ImageFilter.BoxBlur(3)));NX,ND=551,426
xs=np.arange(NX)*10-2750;dd=np.arange(ND)*10;ii=np.clip((2736000-xs*2-X0)/M,0,w-1).astype(int);jj=np.clip((Y1-(1195000-dd*2))/M,0,h-1).astype(int)
Mk=wn[jj][:,ii]>120;bits=base64.b64encode(np.packbits(Mk.reshape(-1)).tobytes()).decode();print('Wald im Gebiet %.3f'%Mk[:,:480].mean())
# Häuser als Rechtecke
fl=lambda P:abs(sum(P[i][0]*P[(i+1)%len(P)][1]-P[(i+1)%len(P)][0]*P[i][1] for i in range(len(P))))/2
HOCH={'garage':3,'garages':3,'shed':3.5,'roof':3.5,'house':8.5,'detached':8.5,'residential':10,'apartments':13,'hotel':15,'church':13,'chapel':8,'farm_auxiliary':6,'barn':7,'farm':8,'hut':5,'cabin':5,'industrial':9,'commercial':10,'school':11}
drin,aus=array.array('h'),array.array('h');L=[(t,g) for t,g in W.values() if 'building' in t and len(g)>3]+[(t,c) for t,ms in R if 'building' in t for c in ringe(ms,'outer')]
for t,g in L:
    P=g[:-1];f=fl(P)
    if f<38:continue
    best=None
    for i in range(len(P)):
        a,b=P[i],P[(i+1)%len(P)];l=math.dist(a,b)
        if l<1:continue
        c,s=(b[0]-a[0])/l,(b[1]-a[1])/l;u=[p[0]*c+p[1]*s for p in P];v=[-p[0]*s+p[1]*c for p in P];q=(max(u)-min(u))*(max(v)-min(v))
        if best is None or q<best[0]:best=(q,c,s,(max(u)+min(u))/2,(max(v)+min(v))/2,max(u)-min(u),max(v)-min(v))
    if not best:continue
    q,c,s,u,v,A,B=best;k=math.sqrt(f/q);A*=k;B*=k;e=u*c-v*s;n=u*s+v*c
    if B>A:A,B,c,s=B,A,-s,c
    if not(2731900<e<2742450 and Y0+50<n<Y1):continue
    try:hh=float(t['building:levels'])*3+2.5
    except (KeyError,ValueError):hh=HOCH.get(t['building'],8.5 if f<260 else 11)
    x=(2736000-e)/2;d=(1195000-n)/2;ro=math.atan2(s,c)   # Längsachse: (c,s) in E/N = (-c,-s) in x/d
    z=drin if abs(x)<2750 and 0<d<4250 else aus
    if z is aus and f<60:continue
    z.extend([round(x*2),round(d*2),round(ro*100),round(A*10),round(B*10),round(hh*10)])
print('Häuser drin',len(drin)//6,'ausserhalb',len(aus)//6)
open(H+'/fern/laax-haus.bin','wb').write(aus.tobytes())
open(H+'/laaxum11.js','w').write('// Wald und Häuser von Laax und Flims im befahrbaren Gebiet: © OpenStreetMap-Mitwirkende (ODbL), geladen am 30.12.2026, erzeugt von laaxum11.py\nconst LAAXUM={nx:%d,nd:%d,w:"%s",h:"%s"};\n'%(NX,ND,bits,base64.b64encode(drin.tobytes()).decode()))
print({f:os.path.getsize(H+'/'+f)//1024 for f in('laaxum11.js','fern/laax-karte.webp','fern/laax-haus.bin')})

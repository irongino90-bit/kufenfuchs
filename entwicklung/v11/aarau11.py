# Runde 37: Aarau am Stück, Altstadt bis Betonoase. Quellen karte/kufenfuchs-aarau-umland.json und kufenfuchs-torfeld.json (OpenStreetMap, ODbL), karte/kufenfuchs-aarau-stadt-hoehen.json (Höhen swisstopo, 10 m, geladen am 30.12.2026 über Chrome), kufenfuchs-aarau-fern.json (80 und 250 m)
# Macht aaraudaten11.js und fern/aaraustadt.bin. x = Ost - 2646050, d = Nord - 1249000. Bodenbild und ferne Häuser: orte11.py aaraustadt
import json,math,os,base64,struct,re
import numpy as np
from PIL import Image,ImageDraw
from scipy.ndimage import gaussian_filter
H=os.path.dirname(os.path.abspath(__file__));KA=H+'/../karte/kufenfuchs-';L=lambda n:json.load(open(KA+n+'.json'));E0,N0=2646050,1249000
def lv(q):
    la,lo=q;p=(la*3600-169028.66)/1e4;l=(lo*3600-26782.5)/1e4
    return 2600072.37+211455.93*l-10938.51*l*p-.36*l*p*p-44.54*l**3,1200147.07+308807.95*p+3745.25*l*l+76.63*p*p-194.56*l*l*p+119.79*p**3
xd=lambda q:(lambda e,n:(e-E0,n-N0))(*lv(q));tg=lambda t:dict(x.split('=',1) for x in t.split(';') if '=' in x)
G=(-590,1060,20,610);A_=L('aarau-umland')+L('torfeld');WI={};R=[];B=[];KN=set()
for e in A_:
    if 'i' in e:WI.setdefault(e['i'],(tg(e['t']),[xd(q) for q in e['g']]))
    elif 'r' in e:R.append((tg(e['t']),e['m']))
    elif 'b' in e:
        x,y=xd(e['g'][0]);k=(round(x),round(y))
        if k not in KN:KN.add(k);B.append(k)
def ringe(ms):
    S=[list(WI[r][1]) for r,ro in ms if r in WI and ro!='inner'];o=[]
    while S:
        c=S.pop()
        while math.dist(c[0],c[-1])>.6:
            for i,s in enumerate(S):
                if math.dist(s[0],c[-1])<.6:c+=s[1:];S.pop(i);break
                if math.dist(s[-1],c[-1])<.6:c+=s[::-1][1:];S.pop(i);break
            else:break
        if len(c)>3:o.append(c)
    return o
W=list(WI.values())+[(t,c+[c[0]]) for t,ms in R for c in ringe(ms)]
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

nahe=lambda g,m=0:any(G[0]-m<p[0]<G[1]+m and G[2]-m<p[1]<G[3]+m for p in g)
HO={'shed':2.8,'garage':2.7,'garages':2.7,'roof':3.5,'apartments':14,'residential':12,'detached':8,'house':8,'commercial':13,'industrial':9,'warehouse':8,'school':13,'civic':13,'train_station':14,'kiosk':3}
haus=[];turm=-1;ORT_=[(px/.95-800,800-py/.95) for px,py in [(330,335),(282,400),(280,520),(305,575),(390,612),(480,600),(560,545),(580,490),(562,415),(552,330),(480,322),(400,330)]] # Altstadt mit Ring, von der Karte abgelesen
gesehen=set()
for t,g in W:
    if 'building' not in t or math.dist(g[0],g[-1])>.6 or t.get('layer','0').startswith('-'):continue
    P=g[:-1];f=abs(fl(P));cx=sum(p[0] for p in P)/len(P);cd=sum(p[1] for p in P)/len(P)
    if not(G[0]-10<cx<G[1]+10 and G[2]-10<cd<G[3]+10) or f<9:continue
    k=(round(cx),round(cd),round(f))
    if k in gesehen:continue
    gesehen.add(k);k=max(range(len(P)),key=lambda i:math.dist(P[i],P[0]));tol=.5 if f<900 else .9;Q=dpp(P[:k+1],tol)[:-1]+dpp(P[k:]+[P[0]],tol)[:-1]
    if len(Q)<3:continue
    if fl(Q)<0:Q=Q[::-1]
    b=t['building'];alt=innen(ORT_,cx,cd)
    try:h=float(t['height'].split()[0])
    except (KeyError,ValueError):
        try:h=float(t['building:levels'])*3.05+1
        except (KeyError,ValueError):h=(11.5 if f>45 else 5) if alt else HO.get(b,13 if f>400 else 9 if f>120 else 6 if f>45 else 3)
    if t.get('name')=='Oberer Turm':h=62;turm=len(haus)
    rs=t.get('roof:shape','');fach=len(Q)>9 or f>620
    d=0 if rs=='flat' or b in('garage','garages','roof','industrial') or (not rs and (f>420 and not alt or f<20)) else 3 if fach or (rs=='many' and len(Q)>6) else 2 if rs in('hipped','pyramidal') else 1
    haus.append([round(h*10),d,1 if b in('shed','warehouse') else 0,1 if alt else 0]+[round(v*10) for p in Q for v in p])
# Wege: [Breite dm, Art, Rand, x, d ...]. Art 0 Asphalt, 1 Fussweg, 2 Kies, 3 Pflaster, 4 Treppe
BR={'primary':9,'secondary':7.8,'tertiary':6.8,'residential':5.4,'unclassified':5.4,'service':3.8,'track':2.8,'footway':1.9,'path':1.5,'cycleway':2.4,'pedestrian':5,'living_street':4.6,'steps':2.4};st=[];tr=[];pas=[]
for t,g in W:
    a=t.get('highway')
    if a in BR and 'area' not in t and not(math.dist(g[0],g[-1])<.1 and a=='pedestrian') and nahe(g):
        if 'building_passage' in t.get('tunnel',''):pas.append([round(v*10) for p in (g[0],g[-1]) for v in p])
        if t.get('tunnel') in('yes','building_passage') or t.get('layer','0').startswith('-') or ('bridge' in t and t.get('layer','0')>'0' and a in('primary','secondary','tertiary','footway','cycleway')):continue
        ar=4 if a=='steps' else 3 if a in('pedestrian','living_street') else 1 if a in('footway','path','cycleway') else 2 if a=='track' or t.get('surface') in('gravel','unpaved','ground','fine_gravel') else 0
        g=dpp(g,.25);st.append([round(BR[a]*10),ar,1 if a in('primary','secondary','tertiary','residential','unclassified') and ar==0 else 0]+[round(v*10) for p in g for v in p])
        if a=='steps':
            l=sum(math.dist(p,q) for p,q in zip(g,g[1:]))
            if 3<l<16:tr.append([round(v*10) for p in (g[0],g[-1]) for v in p])
# Verkehr (Runde 38): Strassenstücke zwischen Kreuzungen, geteilt an gemeinsamen Punkten der Wege
VA=('primary','secondary','tertiary','residential','unclassified');kn={};vw=[]
for t,g in WI.values():
    if t.get('highway') in VA and t.get('tunnel') not in('yes','building_passage') and not t.get('layer','0').startswith('-') and not('bridge' in t and t.get('layer','0')>'0' and t['highway']!='residential') and nahe(g):
        P=[(round(x*10),round(y*10)) for x,y in g];vw.append((BR[t['highway']],P))
        for i,p in enumerate(P):kn[p]=kn.get(p,0)+(2 if i in(0,len(P)-1) else 1)
vk=[]
for b,P in vw:
    a=[P[0]]
    for i,p in enumerate(P[1:],1):
        a.append(p)
        if kn[p]>1 or i==len(P)-1:
            q=dpp([(x/10,y/10) for x,y in a],.25)
            if nahe(q) and sum(math.dist(u,v) for u,v in zip(q,q[1:]))>.5:vk.append([round(b*10)]+[round(v*10) for c in q for v in c])
            a=[p]
gl=[[round(v*10) for p in dpp(g,.15) for v in p] for t,g in W if t.get('railway')=='rail' and 'tunnel' not in t and nahe(g)]
# Boden, Raster 2 m: 0 Grün, 1 Belag, 2 Wald, 3 Pflaster und Vorplatz, 4 Wasser, 5 Schotter
S=4;Z=2;q_=S//1;w,h=(G[1]-G[0])*S//2,(G[3]-G[2])*S//2;k2=S/2;px=lambda P:[((x-G[0])*k2,(y-G[2])*k2) for x,y in P];K=Image.new('L',(w,h),0);dr=ImageDraw.Draw(K);zu=lambda g:math.dist(g[0],g[-1])<.6 and len(g)>3
def fla(cond,c):
    for t,g in W:
        if cond(t) and zu(g):dr.polygon(px(g),fill=c)
fla(lambda t:t.get('landuse') in('commercial','retail','industrial','construction'),1);fla(lambda t:t.get('landuse')=='railway',5)
dr.polygon(px(ORT_),fill=3)
for g in gl:dr.line(px([(a/10,b/10) for a,b in zip(g[::2],g[1::2])]),fill=5,width=int(5*k2),joint='curve')
fla(lambda t:t.get('leisure') in('park','garden','pitch','playground') or t.get('landuse') in('grass','allotments','meadow','village_green','flowerbed') or t.get('natural') in('grassland','scrub'),0);fla(lambda t:t.get('landuse')=='forest' or t.get('natural')=='wood',2)
for q in haus:
    P=[(a/10,b/10) for a,b in zip(q[4::2],q[5::2])]
    if abs(fl(P))>90:dr.line(px(P+[P[0]]),fill=3,width=int(2*2.5*k2),joint='curve')
fla(lambda t:t.get('amenity') in('parking','schoolyard','marketplace','bus_station') and t.get('parking')!='underground',1);fla(lambda t:t.get('highway') in('pedestrian','footway') or t.get('place')=='square' or t.get('railway')=='platform',3)
for ar in(3,2,0):
    for q in st:
        if q[1]!=ar:continue
        P=[(a/10,b/10) for a,b in zip(q[3::2],q[4::2])];b=q[0]/10+(3.4 if q[2] else 1);dr.line(px(P),fill=3 if ar==3 else 1,width=max(1,int(b*k2)),joint='curve')
        for x,y in px(P):r=b*k2/2;dr.ellipse((x-r,y-r,x+r,y+r),fill=3 if ar==3 else 1)
HD=L('aarau-stadt-hoehen');hh=np.array(HD['h'],float)
fla(lambda t:t.get('natural')=='water' or t.get('waterway')=='riverbank',4)
A=np.asarray(K)[2::4,2::4].copy();ny,nx=A.shape
yy,xx=np.mgrid[0:ny,0:nx];u=(xx*2+1+G[0]+E0-HD['e0'])/10;v=(yy*2+1+G[2]+N0-HD['n0'])/10
from scipy.ndimage import map_coordinates
ho=map_coordinates(hh,[v,u],order=1);print('Raster',A.shape,'Klassen',np.bincount(A.flatten())/A.size,'Höhe',ho.min(),ho.max(),'Wasser Höhe',np.percentile(ho[A==4],[1,50,99]) if (A==4).any() else None,'unter 364',(ho<364).mean())
kl=A.flatten();rle='';i=0
while i<len(kl):
    j=i
    while j<len(kl) and kl[j]==kl[i] and j-i<85:j+=1
    c=chr(40+j-i);rle+=str(kl[i])+('~' if c==chr(92) else c);i=j
zz_=gaussian_filter(hh,.45,mode='nearest');z=np.round((zz_-360)*50).astype(np.uint16);b64=base64.b64encode(z.astype('<u2').tobytes()).decode()
baum=[b for b in B if G[0]<b[0]<G[1] and G[2]<b[1]<G[3]]
js=lambda o:json.dumps(o,separators=(',',':'))
open(H+'/aaraudaten11.js','w').write("// Aarau, Altstadt bis Torfeld: Karte © OpenStreetMap-Mitwirkende (ODbL), Höhen © swisstopo, geladen am 30.12.2026, erzeugt von aarau11.py. x = Ost - 2646050, d = Nord - 1249000, in Dezimetern\nconst AARI={G:%s,turm:%d,h:%s,st:%s,gl:%s,tr:%s,vk:%s,pas:%s,b:%s,kl:'%s',hx:%d,hd:%d,hnx:%d,hny:%d,H:'%s'};\n"%(js(G),turm,js(haus),js(st),js(gl),js(tr),js(vk),js(pas),js(baum),rle,HD['e0']-E0,HD['n0']-N0,HD['nx'],HD['ny'],b64))
print('Häuser',len(haus),'Turm',turm,'Wege',len(st),'Gleise',len(gl),'Treppen',len(tr),'Strassenstücke',len(vk),'Durchgänge',len(pas),'Bäume',len(baum),'Dach',np.bincount([q[1] for q in haus]),'Bytes',os.path.getsize(H+'/aaraudaten11.js'),'RLE',len(rle))
F=L('aarau-fern');q=[round(v*10) for r in F for z_ in r['h'] for v in z_];print([(r['e0'],r['n0'],r['d'],r['n']) for r in F]);open(H+'/fern/aaraustadt.bin','wb').write(struct.pack('<%dH'%len(q),*q))
FA=np.array([[120,160,90],[95,95,100],[50,90,50],[200,185,160],[60,120,190],[150,130,110]],np.uint8);C=Image.fromarray(FA[A][::-1]).resize((nx*2,ny*2),0);c=ImageDraw.Draw(C);p2=lambda P:[(x-G[0],G[3]-y) for x,y in P]
for i,q in enumerate(haus):c.polygon(p2([(a/10,b/10) for a,b in zip(q[4::2],q[5::2])]),fill='#ff2020' if i==turm else ['#777777','#b07050','#c08050','#804030'][q[1]])
for q in tr:c.line(p2([(q[0]/10,q[1]/10),(q[2]/10,q[3]/10)]),fill='#ff00ff',width=2)
for x in range(-500,1060,100):c.text((x-G[0],0),str(x),fill='#fff')
for y in range(100,610,100):c.text((0,G[3]-y),str(y),fill='#fff')
C.save('/tmp/s/aarau.png')

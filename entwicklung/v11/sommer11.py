# Runde 96: Wege am Berg in Laax für den Sommer. Aus karte/kufenfuchs-laax-umland.json (OpenStreetMap, ODbL). Gleiches Raster wie der Winterberg: x = (2736000 - Ost)/2, d = (1195000 - Nord)/2
import json,math,os,struct,base64
H=os.path.dirname(os.path.abspath(__file__))
def lv(q):
    la,lo=q;p=(la*3600-169028.66)/1e4;l=(lo*3600-26782.5)/1e4
    return 2600072.37+211455.93*l-10938.51*l*p-.36*l*p*p-44.54*l**3,1200147.07+308807.95*p+3745.25*l*l+76.63*p*p-194.56*l*l*p+119.79*p**3
def dpp(P,tol):
    if len(P)<3:return P
    a,b=P[0],P[-1];mx=0;ix=0
    for i in range(1,len(P)-1):
        p=P[i];L=math.hypot(b[0]-a[0],b[1]-a[1])
        q=abs((b[0]-a[0])*(a[1]-p[1])-(a[0]-p[0])*(b[1]-a[1]))/L if L>1e-6 else math.dist(a,p)
        if q>mx:mx=q;ix=i
    return dpp(P[:ix+1],tol)[:-1]+dpp(P[ix:],tol) if mx>tol else [a,b]
ART={'track':0,'path':1,'footway':1,'steps':1,'cycleway':1,'service':2,'unclassified':2,'residential':2,'tertiary':2,'living_street':2,'primary':3,'secondary':3}
n=0;pt=0;o=[];le=[0]*4;drin=lambda p:abs(p[0])<2735 and 12<p[1]<4235
for e in json.load(open(H+'/../karte/kufenfuchs-laax-umland.json')):
    if 'g' not in e:continue
    t=dict(x.split('=',1) for x in e.get('t','').split(';') if '=' in x);a=ART.get(t.get('highway'))
    if a is None or t.get('tunnel') in('yes','building_passage') or t.get('indoor') or t.get('area')=='yes':continue
    P=[((2736000-x)/2,(1195000-y)/2) for x,y in map(lv,e['g'])];st=[];S=[]
    for p in P:
        if drin(p):S.append(p)
        else:
            if len(S)>1:st.append(S)
            S=[]
    if len(S)>1:st.append(S)
    for S in st:
        L=sum(math.dist(a_,b) for a_,b in zip(S,S[1:]))
        if L<9:continue
        Q=dpp(S,.7);o+=[a,len(Q)]+[round(v*10 if abs(v)<3000 and k%2==0 else v*7) for q in Q for k,v in enumerate(q)];n+=1;pt+=len(Q);le[a]+=L
b=base64.b64encode(struct.pack('<%dh'%len(o),*o)).decode()
open(H+'/sommerdaten11.js','w').write("// Wege am Berg in Laax: © OpenStreetMap-Mitwirkende (ODbL), erzeugt von sommer11.py. Je Weg: Art (0 Alpweg, 1 Bergweg, 2 Strasse, 3 Hauptstrasse), Anzahl, dann x*10, d*7\nconst SOMW='"+b+"';\n")
print('Wege',n,'Punkte',pt,'km',[round(v*2/1000) for v in le],os.path.getsize(H+'/sommerdaten11.js')//1024,'KB')

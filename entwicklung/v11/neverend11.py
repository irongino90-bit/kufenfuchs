# Runde 53: Never End Trail in Laax, im Sommer. Quelle karte/kufenfuchs-neverend.json: Verlauf aus OpenStreetMap (ODbL), Höhen swisstopo (Weg alle 2 m, Gelände 10 m, fern 80 und 250 m), geladen am 31.12.2026 über Chrome. Wald und Umland aus karte/kufenfuchs-laax-umland.json (OpenStreetMap)
# Gleicher Weg wie runca11.py. Macht neverenddaten11.js und fern/neverend.bin
import json,math,os,base64,struct
import numpy as np
from PIL import Image,ImageDraw
from scipy.ndimage import gaussian_filter1d,gaussian_filter
H=os.path.dirname(os.path.abspath(__file__));D=json.load(open(H+'/../karte/kufenfuchs-neverend.json'));E0,N0,M=2736780,1189250,1.4;D0=40
W=lambda e,n:((E0-e)*M,(N0-n)*M+D0)
def lv(la,lo):
    p=(la*3600-169028.66)/1e4;l=(lo*3600-26782.5)/1e4
    return 2600072.37+211455.93*l-10938.51*l*p-.36*l*p*p-44.54*l**3,1200147.07+308807.95*p+3745.25*l*l+76.63*p*p-194.56*l*l*p+119.79*p**3
RE=[365756762,1543944688,1543944687,78352309,238478186,759407649,759407648,759407650,238478190];Q=[]
for w in RE:
    for q in sorted((q for q in D['profil'] if q['w']==w),key=lambda q:q['i']):Q+=[p[1:] for p in q['p'][(1 if Q else 0):]]
    if w==1543944687:grat=len(Q)
A=np.array(Q,float);s=np.r_[0,np.cumsum(np.hypot(*np.diff(A[:,:2],axis=0).T))];n=int(s[-1]/2)+1;t=np.linspace(0,s[-1],n)
X=np.stack([np.interp(t,s,A[:,k]) for k in range(3)],1);sm=lambda v,g:gaussian_filter1d(v,g,mode='nearest')
P=np.stack([sm(X[:,0],3),sm(X[:,1],3)],1);Z=sm(X[:,2],5) # Lage gut 6 m, Höhe 10 m weich
w=np.array([W(*p) for p in P]);d1=np.gradient(w,axis=0);l=np.hypot(*d1.T);th=np.unwrap(np.arctan2(d1[:,0],d1[:,1]));ka=np.gradient(sm(th,1.2))/l;U=np.r_[0,np.cumsum(np.hypot(*np.diff(w,axis=0).T))];st=-np.gradient(Z*M)/l
print('Länge echt %.0f m, Welt %.0f m, Punkte %d, Höhe %.0f bis %.0f, engster Radius %.1f m, Gefälle %.0f/%.0f/%.0f %%'%(t[-1],U[-1],n,Z[0],Z[-1],1/abs(ka).max(),*[100*np.percentile(st,q) for q in (2,50,98)]))
print('Radien',[round(float(1/np.percentile(abs(ka),q)),1) for q in (99.5,98,95,90,75)],'x',w[:,0].min(),w[:,0].max(),'d',w[:,1].min(),w[:,1].max())
# Sprünge und Wellen (Plätze berechnet, erfunden im Einzelnen): wo der Weg auf 34 m gerade und nicht zu flach oder steil ist
gr=U[int(grat*n/len(Q))] # Forststrasse
fl=[(np.mean(st[i:i+36]),U[i]) for i in range(40,n//2)];pump=min(fl)[1]+8;print('Pumpstück bei',pump,'Gefälle',min(fl)[0],'Forststrasse',gr)
F=[['wellen',round(pump),0]];letzt=60
for i in range(30,n-60):
    u=U[i]
    if u<letzt or pump-30<u<pump+110:continue
    j=np.searchsorted(U,u+54);k=np.searchsorted(U,u-14);dr=abs(th[j]-th[k]);g=st[k:j].mean();jump=gr-900<u<gr-20
    if dr<(.24 if jump else .2) and .01<g<.2:
        F.append(['table' if jump or len(F)%4 else 'double',round(u),1 if jump else 0]);letzt=u+(46 if jump else 150)
print(len(F),'Hindernisse',F)
B=min(w[:,0])-260,max(w[:,0])+260,60,max(w[:,1])+190;G=[round(v) for v in B]
# Wald: Raster 14 m Welt aus den Waldflächen von OpenStreetMap
S=14;nx,nd=(G[1]-G[0])//S+2,(G[3]-G[2])//S+2;K=Image.new('L',(nx*4,nd*4),0);dr=ImageDraw.Draw(K);L=json.load(open(H+'/../karte/kufenfuchs-laax-umland.json'));we={e['i']:e for e in L if 'i' in e}
px=lambda g:[((x-G[0])/S*4,(d-G[2])/S*4) for x,d in (W(*lv(*q)) for q in g)]
wald=lambda t:'landuse=forest' in t or 'natural=wood' in t
def ring(ms):
    S_=[we[r]['g'][:] for r in ms if r in we];o=[]
    while S_:
        c=S_.pop()
        while c[0]!=c[-1]:
            for i,q in enumerate(S_):
                if q[0]==c[-1]:c+=q[1:];S_.pop(i);break
                if q[-1]==c[-1]:c+=q[::-1][1:];S_.pop(i);break
            else:break
        o.append(c)
    return o
for e in L:
    if 'i' in e and wald(e['t']) and e['g'][0]==e['g'][-1]:dr.polygon(px(e['g']),fill=1)
for e in L:
    if 'r' in e and wald(e['t']):
        for c in ring([m[0] for m in e['m'] if m[1]!='inner']):
            if len(c)>3:dr.polygon(px(c),fill=1)
for e in L:
    if 'r' in e and wald(e['t']):
        for c in ring([m[0] for m in e['m'] if m[1]=='inner']):
            if len(c)>3 and c[0]==c[-1]:dr.polygon(px(c),fill=0)
    elif 'i' in e and ('landuse=meadow' in e['t'] or 'natural=water' in e['t'] or 'leisure=pitch' in e['t']) and e['g'][0]==e['g'][-1]:dr.polygon(px(e['g']),fill=0)
KW=(np.asarray(K).reshape(nd,4,nx,4).mean((1,3))>.5).astype(np.uint8);print('Wald',KW.mean(),nx,nd);wb=base64.b64encode(np.packbits(KW.flatten()).tobytes()).decode()
g=D['hoehen'][0];h=np.array(g['h'],float)
r=lambda a:','.join(map(str,a))
open(H+'/neverenddaten11.js','w').write("// Never End Trail Laax: Verlauf und Wald © OpenStreetMap-Mitwirkende (ODbL), Höhen © swisstopo, geladen am 31.12.2026, erzeugt von neverend11.py. P: x, d in Dezimetern alle 2 m, Z: Höhe des Wegs in Dezimetern\nconst NEVER={M:1.4,E0:%d,N0:%d,D0:%d,G:%s,P:[%s],Z:[%s],F:%s,gr:%d,w:{s:%d,nx:%d,nd:%d,b:'%s'},h:{e0:%d,n0:%d,d:10,nx:%d,ny:%d,b:'%s'}};\n"%(E0,N0,D0,json.dumps(G),r(np.round(w*10).astype(int).flatten()),r(np.round(Z*10).astype(int)),json.dumps(F,separators=(',',':')),gr,S,nx,nd,wb,g['e0'],g['n0'],g['nx'],g['ny'],base64.b64encode(struct.pack('<%dH'%h.size,*np.round(h.flatten()*10).astype(int))).decode()))
z=[round(v*10) for q in D['hoehen'][1:] for r_ in q['h'] for v in r_];assert len(z)==2*161*161;open(H+'/fern/neverend.bin','wb').write(struct.pack('<%dH'%len(z),*z))
I=Image.fromarray((KW*90+60).astype(np.uint8)).resize((nx*4,nd*4)).convert('RGB');c=ImageDraw.Draw(I);f=lambda p:((p[0]-G[0])/S*4,(p[1]-G[2])/S*4);c.line([f(p) for p in w],fill='#ff5030',width=3)
for k,u,_ in F:p=w[np.searchsorted(U,u)];x,y=f(p);c.ellipse((x-6,y-6,x+6,y+6),outline='#ffff00' if k!='wellen' else '#00ffff',width=2)
I.save('/tmp/s/neverend.png');print(G,os.path.getsize(H+'/neverenddaten11.js'))
# Runde 54: Bahnen am Berg aus karte/kufenfuchs-osm.json (OpenStreetMap). N = Knoten der Bahn (Stützen und Enden), b = Boden alle 20 Einheiten entlang der Linie, y wie in der Welt
B80=np.array(D['hoehen'][1]['h'],float);H0=1060
def boden(x,d):
    e,nn=E0-x/M,N0-(d-D0)/M
    for k,A_ in ((0,h),(1,B80)):
        q=D['hoehen'][k];u,v=(e-q['e0'])/q['d'],(nn-q['n0'])/q['d']
        if 0<=u<A_.shape[1]-1 and 0<=v<A_.shape[0]-1:
            i,j=int(u),int(v);a,b=u-i,v-j;return ((A_[j,i]*(1-a)+A_[j,i+1]*a)*(1-b)+(A_[j+1,i]*(1-a)+A_[j+1,i+1]*a)*b-H0)*M
OS=json.load(open(H+'/../karte/kufenfuchs-osm.json'))['gebiete']['laax'];BL=[]
for name,art,still in (('LAAX - Crap Sogn Gion','bahn',0),('Crap Sogn Gion - Crap Masegn','bahn',1),('Curnius - Crap Sogn Gion','vierer',1),('Plaun - Crap Sogn Gion','sechser',1),('Pipe Lift','schlepp',1),('Craplift','schlepp',1)):
    e=next(q for q in OS if 'aerialway=' in str(q.get('t','')) and str(q['t']).endswith('name='+name));P_=[W(*lv(*q)) for q in e['g']]
    if boden(*P_[0])>boden(*P_[-1]):P_=P_[::-1]
    L_=math.dist(P_[0],P_[-1]);n_=int(L_/20)+1;g_=[boden(P_[0][0]+(P_[-1][0]-P_[0][0])*i/n_,P_[0][1]+(P_[-1][1]-P_[0][1])*i/n_) for i in range(n_+1)]
    us=[((p[0]-P_[0][0])*(P_[-1][0]-P_[0][0])+(p[1]-P_[0][1])*(P_[-1][1]-P_[0][1]))/L_ for p in P_];print(name,'%.0f'%L_,[round(u) for u in us],round(g_[0]),round(g_[-1]))
    BL.append({'n':name,'art':art,'still':still,'a':[round(v,1) for v in P_[0]],'b':[round(v,1) for v in P_[-1]],'u':[round(u,1) for u in us],'g':[round(v,1) for v in g_]})
open(H+'/neverenddaten11.js','a').write('// Bahnen: Lage und Stützen © OpenStreetMap-Mitwirkende, Boden darunter © swisstopo\nconst NEVERB=%s;\n'%json.dumps(BL,ensure_ascii=False,separators=(',',':')))

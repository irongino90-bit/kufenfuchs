# Macht ferndaten11.js: Höhen rund um Laax und Aarau (© swisstopo), zwei Raster: 150 m bis 12 km, 350 m bis 28 km um 2736000/1190750
import json,base64,struct,os
H=os.path.dirname(os.path.abspath(__file__))
o=[]
def gitter(n,k):
  r=[]
  for g in json.load(open(H+'/../karte/'+n)):
    h=[round(v*k) for z in g['h'] for v in z];assert len(h)==g['n']**2 and min(h)>200
    r.append("{e0:%d,n0:%d,de:%d,dn:%d,nx:%d,ny:%d,k:%g,s:'%s'}"%(g['e0'],g['n0'],g['d'],g['d'],g['n'],g['n'],1/k,base64.b64encode(struct.pack('<%dH'%len(h),*h)).decode()))
  return ',\n'.join(r)
# Flussachse der Aare-Welt in LV95: alle 50 m Ort und Richtung (geglättet), aus karte_aarau.py
import math,numpy as np
q=open(H+'/../karte_aarau.py').read();X={'__file__':H+'/../karte_aarau.py'};exec(compile(q[:q.index('def dp(')],'achse','exec'),X)
A,SS,U=X['A'],X['SS'],X['K']['ursprung_LV95'];T=X['T'];w=np.unwrap(np.arctan2(T[:,0],T[:,1]));k=np.exp(-np.arange(-60,61)**2/(2*22.**2));k/=k.sum();w=np.convolve(np.pad(w,60,'edge'),k,'valid')
AX=[[round(float(np.interp(e-800,SS,A[:,0])+U[0]),1),round(float(np.interp(e-800,SS,A[:,1])+U[1]),1),round(float(np.interp(e-800,SS,w)),3)] for e in range(-150,3151,50)]
open(H+'/ferndaten11.js','w').write("// Berge rund um Laax und Aarau: Höhen, © swisstopo (geladen am 30.12.2026 über api3.geo.admin.ch). ACHSE: Lauf der Aare-Welt in LV95 alle 50 m ab e = -150 (Ost, Nord, Richtung ab Nord im Uhrzeigersinn)\nconst FERND=["+gitter('kufenfuchs-laax-fern.json',1)+"],FERNA=["+gitter('kufenfuchs-aarau-fern.json',10)+"],ACHSE="+json.dumps(AX,separators=(',',':'))+";\n")
# Runde 21: Umland der übrigen echten Orte als eigene Dateien, geladen erst beim Betreten der Welt. Je Ort zwei Raster hintereinander, Höhen in Dezimetern (uint16)
os.makedirs(H+'/fern',exist_ok=True);U2=json.load(open(H+'/../karte/kufenfuchs-umland.json'))
for o in ('bremgarten','zuerich','estavayer','niederbipp'):
    g=[q for q in U2 if q['o']==o];z=[round(v*10) for q in g for r in q['h'] for v in r];assert len(z)==2*161*161
    open(H+'/fern/'+o+'.bin','wb').write(struct.pack('<%dH'%len(z),*z));print(o,[(q['e0'],q['n0'],q['d']) for q in g])

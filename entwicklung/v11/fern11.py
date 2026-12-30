# Macht ferndaten11.js: Höhen rund um Laax (© swisstopo), zwei Raster: 150 m bis 12 km, 350 m bis 28 km um 2736000/1190750
import json,base64,struct,os
H=os.path.dirname(os.path.abspath(__file__))
D=json.load(open(H+'/../karte/kufenfuchs-laax-fern.json'));o=[]
for g in D:
    h=[v for z in g['h'] for v in z];assert len(h)==g['n']**2 and min(h)>200
    o.append("{e0:%d,n0:%d,de:%d,dn:%d,nx:%d,ny:%d,s:'%s'}"%(g['e0'],g['n0'],g['d'],g['d'],g['n'],g['n'],base64.b64encode(struct.pack('<%dH'%len(h),*h)).decode()))
open(H+'/ferndaten11.js','w').write("// Berge rund um Laax: Höhen in Metern, © swisstopo (geladen am 30.12.2026 über api3.geo.admin.ch)\nconst FERND=["+',\n'.join(o)+"];\n")

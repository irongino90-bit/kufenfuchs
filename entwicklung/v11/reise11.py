# Runde 42: Strassenwege zwischen den Spots. Quelle karte/kufenfuchs-reisen.json: OSRM (project-osrm.org) auf OpenStreetMap-Daten (ODbL), geladen am 31.12.2026 über Chrome, vereinfacht auf rund 200 m. Punkte in Zehnteln der Karteneinheit von chkarte.js
import json,os,re
H=os.path.dirname(os.path.abspath(__file__));R=json.load(open(H+'/../karte/kufenfuchs-reisen.json'))
def z(P):
    o=[];x=y=0
    for a,b in zip(P[::2],P[1::2]):o+=[a-x,b-y];x,y=a,b
    return ','.join(map(str,o)).replace(',-','-')
D={a+'-'+b:[km,mi,' '.join([x for x in st.replace('A 96','A96').split() if re.fullmatch(r'A\d+',x)][:2]),z(P)] for a,b,km,mi,st,P in R}
open(H+'/reisedaten11.js','w').write("// Wege zwischen den Spots: © OpenStreetMap-Mitwirkende (ODbL), gerechnet mit OSRM, erzeugt von reise11.py. [km, Minuten, Autobahnen, Punkte als Schritte]\nconst REISED="+json.dumps(D,separators=(',',':'))+";\n")
print(len(D),os.path.getsize(H+'/reisedaten11.js'))

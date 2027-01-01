# Runde 97: Aareufer in Aarau, Schachen bis Aareschulhaus. Gleiche Rechnung wie aarau11.py, anderer Ausschnitt. Quelle Karte kufenfuchs-aarau-umland.json (OpenStreetMap, ODbL), Höhen kufenfuchs-aareufer-hoehen.json (swisstopo, 10 m, geladen am 01.01.2027 über Chrome)
# Macht uferdaten11.js. Die Tunnel, die die Karte hier kennt, sind Durchgänge unter Häusern: 128 m unter dem Aareschulhaus (Häuser auf layer 2) und zwei kurze in der Badi Schachen
import os
H_=os.path.dirname(os.path.abspath(__file__));s=open(H_+'/aarau11.py').read()
def r(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a);s=s.replace(a,b)
r('G=(-590,1060,20,610)','G=(-1110,-110,170,950)')
r("L('aarau-stadt-hoehen')","L('aareufer-hoehen')")
r("'/aaraudaten11.js','w'","'/uferdaten11.js','w'");r('Aarau, Altstadt bis Torfeld','Aarau, Schachen und Nordufer der Aare');r('geladen am 30.12.2026, erzeugt von aarau11.py','erzeugt von ufer11.py');r('const AARI=','const UFRI=')
r("if 'building_passage' in t.get('tunnel','')","if 'building_passage' in t.get('tunnel','') or t.get('tunnel')=='yes' and t.get('layer')=='-1' and (g[0][0]<-990 or g[0][1]>780)")
r("os.path.getsize(H+'/aaraudaten11.js')","os.path.getsize(H+'/uferdaten11.js')")
a="fla(lambda t:t.get('natural')=='water' or t.get('waterway')=='riverbank',4)\n"
r(a,a+'''for t,ms in R:
    if t.get('natural')=='water':
        for c in ringe([(q,'outer') for q,ro in ms if ro=='inner']):
            if nahe(c):dr.polygon(px(c),fill=0)
for t,g in W: # Wege auf der Insel und Belag in den Durchgängen
    if t.get('highway') in('service','track') and nahe(g):dr.line(px(g),fill=1,width=int(3.6*k2))
for q in pas:dr.line(px([(q[0]/10,q[1]/10),(q[2]/10,q[3]/10)]),fill=1 if q[1]>7800 else 3,width=int(5*k2))
''')
i=s.index("F=L('aarau-fern')");j=s.index('\n',i);s=s[:i]+s[j+1:]
r("C.save('/tmp/s/aarau.png')","C.save('/tmp/s/ufer.png')")
if __name__=='__main__':
    exec(compile(s,'aarau11.py','exec'))
    for n,a in (('Aare unter dem Wehr',(-900,540)),('Aare Pont Neuf',(-500,570)),('Aare Ost',(-200,700)),('Aare ob dem Wehr',(-1060,490)),('Kanal',(-1060,360)),('Kanal Ost',(-800,420)),('Insel',(-900,460)),('Wehr',(-960,510))):
        i,j=round((a[0]-HD['e0']+E0)/10),round((a[1]-HD['n0']+N0)/10);print(n,hh[j-2:j+3,i-2:i+3].round(1).tolist())

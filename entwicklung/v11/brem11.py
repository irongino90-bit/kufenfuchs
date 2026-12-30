# Bremgartner Welle: Ufer, Insel, Wellenlinie abgelesen im Luftbild (© swisstopo, 30.12.2026), Höhen aus dem Höhenprofil-Dienst (Raster 6 m), Häuser aus OpenStreetMap
import json,math,base64
I1=lambda *P:[(2668150+(x-715)*.5,1245400-(y-352)*.5) for x,y in P]
I2=lambda *P:[(2668136+(x-715)*.145,1245393-(y-352)*.145) for x,y in P]
I3=lambda *P:[(2668180+(x-715)*.2525,1245340-(y-352)*.2525) for x,y in P]
C=(2668144.5,1245403) # Mitte der Wellenlinie, 35 m lang
L=lambda P:[(round((e-C[0])*.6+(n-C[1])*.8,1),round(38-(e-C[0])*.8+(n-C[1])*.6,1)) for e,n in P]
NE=L(I1((-60,130),(0,125),(110,118),(230,120),(350,137),(430,170),(510,205),(580,225),(650,257),(700,290)))+L(I2((818,150),(850,172),(900,182),(975,220),(1050,290),(1185,390),(1290,480),(1400,590)))+L(I3((985,350),(1080,455),(1150,510),(1200,600),(1240,690),(1290,800)))
SW=L(I1((-60,315),(0,310),(60,303),(170,285),(250,295),(330,325),(385,358)))+L(I2((0,420),(80,460),(200,520),(320,580),(430,635),(540,700)))+L(I3((470,345),(560,400),(640,470),(700,530),(760,590),(820,650),(870,705),(940,800)))
IN=L(I2((562,318),(600,306),(640,345),(690,388),(740,470),(765,522),(850,608)))+L(I3((625,300),(660,340),(708,354),(690,366),(655,358),(610,325),(555,268),(520,222),(478,172),(452,135)))
WEG=L(I2((820,-20),(900,75),(1040,140),(1150,220),(1240,310),(1340,415),(1430,490)))+L(I3((960,225),(985,262),(1040,315),(1110,390),(1170,480),(1230,570)))
WOHN=L(I3((32,180),(57,192),(180,248),(215,268),(132,290),(177,312),(216,322),(325,316),(350,332),(310,366),(332,380),(357,398),(345,432),(370,453)))
R=json.load(open('/home/claude/kufenfuchs/entwicklung/karte/kufenfuchs-bremgarten-hoehen.json'))
b=bytes(max(0,min(255,round((v-363)*10))) for z in R['z'] for v in z)
def lv(p):
    lat,lon=p;p=(lat*3600-169028.66)/10000;l=(lon*3600-26782.5)/10000
    return 2600072.37+211455.93*l-10938.51*l*p-0.36*l*p*p-44.54*l**3,1200147.07+308807.95*p+3745.25*l*l+76.63*p*p-194.56*l*l*p+119.79*p**3
import sys;sys.path.insert(0,'.')
def kasten(P):
    b=None
    for i in range(len(P)-1):
        ux,ud=P[i+1][0]-P[i][0],P[i+1][1]-P[i][1];l=math.hypot(ux,ud)
        if l<.5:continue
        ux/=l;ud/=l;A=[p[0]*ux+p[1]*ud for p in P];D=[p[0]*ud-p[1]*ux for p in P];f=(max(A)-min(A))*(max(D)-min(D))
        if b is None or f<b[0]:b=(f,ux,ud,(max(A)+min(A))/2,(max(D)+min(D))/2,max(A)-min(A),max(D)-min(D))
    f,ux,ud,a,c,p,q=b;x,d=a*ux+c*ud,a*ud-c*ux
    if p<q:ux,ud,p,q=ud,-ux,q,p
    return x,d,p,q,math.atan2(ux,ud)
H=[]
for e in json.load(open('/home/claude/kufenfuchs/entwicklung/karte/kufenfuchs-osm.json'))['gebiete']['bremgarten']:
    if 'building' in e['t'] and len(e['g'])>3:
        x,d,p,q,ro=kasten(L([lv(z) for z in e['g']]))
        if math.hypot(x,d-38)<330 and p*q>18:
            h=next((float(s.split('=')[1])*3 for s in e['t'].split(';') if s.startswith('building:levels=')),0);H.append([round(x,1),round(d,1),round(p,1),round(q,1),h or (3.2 if p*q<60 else 7 if p*q<500 else 8.5),round(ro,3)])
J=lambda P:json.dumps(P,separators=(',',':'))
open('bremdaten11.js','w').write("// Bremgartner Welle: Ufer, Insel, Weg nach dem Luftbild, Höhen (Raster 6 m, Zehntelmeter über 363 m): © swisstopo. Häuser: © OpenStreetMap-Mitwirkende. 30.12.2026. Meter, d flussaufwärts, x nach rechts, Wellenlinie bei d 38\nconst BREM={NE:"+J(NE)+",SW:"+J(SW)+",IN:"+J(IN)+",WEG:"+J(WEG)+",WO:"+J(WOHN)+",H:"+J(H)+",Z:'"+base64.b64encode(b).decode()+"'};\n")
print(len(H),'Häuser');print('Insel',IN);print('NE',NE);print('SW',SW)
def h(x,d):
    e=C[0]+x*.6-(d-38)*.8;n=C[1]+x*.8+(d-38)*.6;return R['z'][round((n-1245180)/6)][round((e-2667900)/6)]
print('Wasser oben/unten',[h(-0,d) for d in (120,80,60,44,30,10,-20,-60)])

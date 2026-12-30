# Motocross-Piste Niederbipp: Mittellinie, abgelesen im Luftbild (© swisstopo, 30.12.2026, zwei Ausschnitte mit 0,1923 m je Bildpunkt), Höhen aus dem Höhenprofil-Dienst von swisstopo (Raster 2 m)
import json,math
A=lambda *P:[(2620890+(x-715)*.1923,1235877-(y-352)*.1923) for x,y in P]
B=lambda *P:[(2620890+(x-715)*.1923,1235752-(y-352)*.1923) for x,y in P]
L=A((400,480),(380,560),(400,620),(450,690))+B((500,90),(560,150),(610,215),(660,290),(700,330),(740,342),(800,325),(860,295),(905,255),(920,220),(905,185),(875,150),(840,100),(800,55),(750,15),(690,0),(640,-3),(613,15),(620,40),(650,80),(700,120),(760,150),(820,180),(855,215),(855,245),(820,268),(760,262),(700,235),(660,190),(600,120),(540,45))+A((497,650),(468,590),(460,530),(475,490),(500,485),(520,510),(545,545),(600,545),(660,580),(740,630),(820,660),(890,672),(950,650),(1000,590),(1040,500),(1075,420),(1092,372),(1118,340),(1145,330),(1160,360),(1155,430),(1140,520),(1115,600))+B((1080,30),(1040,110),(990,190),(945,260),(910,320),(895,380),(900,460),(910,540),(930,600),(975,635),(1030,635),(1075,600),(1092,550),(1088,470),(1075,380),(1065,290),(1075,220),(1110,150),(1150,80))+A((1190,650),(1240,570),(1280,490),(1300,420),(1285,380),(1240,335),(1170,285),(1100,235),(1040,208),(990,215),(960,250),(935,310),(912,380),(920,412),(960,405),(1000,360),(1022,300),(1040,255),(1060,262),(1062,292),(1045,340),(1030,400),(1000,470),(970,540),(930,595),(870,625),(800,610),(720,570),(650,525),(595,487),(588,465),(615,456),(660,490),(720,520),(790,538),(850,525),(888,495),(885,440),(865,370),(835,300),(805,250),(780,265),(790,330),(795,410),(770,465),(720,468),(660,440),(590,415),(520,418),(450,440))
H={int(k):v for k,v in json.load(open('/home/claude/kufenfuchs/entwicklung/karte/kufenfuchs-niederbipp-hoehen.json')).items()}
E0,N0=2620760,1235680;hh=lambda i,j:float(H[N0+2*j][i][1])
def h(E,N):
    u=max(0,min(129.99,(E-E0)/2));v=max(0,min(134.99,(N-N0)/2));i,j=int(u),int(v);a,b=u-i,v-j
    return (hh(i,j)*(1-a)+hh(i+1,j)*a)*(1-b)+(hh(i,j+1)*(1-a)+hh(i+1,j+1)*a)*b
def glatt(L,ab=2):
    n=len(L);R=[]
    for i in range(n):
        p0,p1,p2,p3=L[i-1],L[i],L[(i+1)%n],L[(i+2)%n];m=max(1,round(math.dist(p1,p2)/ab))
        for k in range(m):
            t=k/m;R.append(tuple(.5*(2*p1[z]+(p2[z]-p0[z])*t+(2*p0[z]-5*p1[z]+4*p2[z]-p3[z])*t*t+(3*p1[z]-p0[z]-3*p2[z]+p3[z])*t**3) for z in (0,1)))
    return R
P=glatt(L)
if __name__=='__main__':
    import matplotlib;matplotlib.use('Agg');import matplotlib.pyplot as p,numpy as np
    l=sum(math.dist(P[i-1],P[i]) for i in range(len(P)));print('Länge',l,len(P))
    f,a=p.subplots(2,1,figsize=(15,17),height_ratios=[3,1]);Z=np.array([[hh(i,j) for i in range(131)] for j in range(136)])
    gy,gx=np.gradient(Z);a[0].imshow(gx-gy,origin='lower',extent=(E0,E0+260,N0,N0+270),cmap='gray',vmin=-1,vmax=1);c=a[0].contour(np.arange(131)*2+E0,np.arange(136)*2+N0,Z,20,linewidths=.6,cmap='jet');a[0].clabel(c,fontsize=7)
    a[0].plot(*zip(*P),'r-',lw=1);
    s=0;S=[0]
    for i in range(1,len(P)):s+=math.dist(P[i-1],P[i]);S.append(s)
    for q in range(0,int(s),100):
        i=min(range(len(S)),key=lambda k:abs(S[k]-q));a[0].text(*P[i],str(q),color='yellow')
    a[1].plot(S,[h(*q) for q in P]);a[1].grid();a[1].set_xticks(range(0,int(s),50));p.tight_layout();p.savefig('/tmp/s/bipp.png',dpi=70)
import base64
b=bytes(max(0,min(255,round((hh(i,j)-441)*10))) for j in range(136) for i in range(131))
json_P=json.dumps([[round(e-2620760,1),round(n-1235680,1)] for e,n in P],separators=(',',':'))
open('/home/claude/kufenfuchs/entwicklung/v11/bippdaten11.js','w').write("// Motocross Niederbipp: Mittellinie nach dem Luftbild, Höhen aus dem Höhenprofil-Dienst (Raster 2 m, Zehntelmeter über 441 m). © swisstopo, geladen am 30.12.2026. Meter ab LV95 2620760 / 1235680\nconst BIPP={P:"+json_P+",H:'"+base64.b64encode(b).decode()+"'};\n")

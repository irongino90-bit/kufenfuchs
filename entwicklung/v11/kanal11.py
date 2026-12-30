# Gelände am Kanal zwischen Homespot und Kraftwerk: Querprofile alle 20 m aus dem Höhenprofil-Dienst (© swisstopo, 30.12.2026), Höhe über dem Kanalwasser
import json,base64
J=json.load(open('/home/claude/kufenfuchs/entwicklung/karte/kufenfuchs-kanal-hoehen.json'));Z=J['z'];n=96
W=[sorted(z[76:85])[4] for z in Z]
b=bytes(max(0,min(255,round((v-W[i]+8)*5))) for i in range(n) for v in Z[i])
# Alte Aare rechts (rund 6,5 m tiefer): je Profil von, bis; 0 = keine
AA=[]
for i in range(n):
    z=[v-W[i] for v in Z[i]];ks=[k for k in range(100,161) if z[k]<-6.25];best=(0,0)
    s=None
    for k in range(100,162):
        o=k<161 and z[k]<-6.25
        if o and s is None:s=k
        if not o and s is not None:
            if k-1-s>best[1]-best[0]:best=(s,k-1)
            s=None
    AA.append([-200+2.5*best[0],-200+2.5*best[1]] if best[1]-best[0]>=5 else 0)
open('kanaldaten11.js','w').write("// Kanal am Homespot: Höhen neben dem Wasser, Profile alle 20 m ab e = -190, quer alle 2,5 m ab -200 (Wert/5 - 8 = Meter über dem Kanal). AA = alte Aare rechts, von und bis. © swisstopo, 30.12.2026\nconst KANAL={Z:'"+base64.b64encode(b).decode()+"',AA:"+json.dumps(AA,separators=(',',':'))+"};\n")
print([ (J['e0']+20*i,a) for i,a in enumerate(AA) if a])

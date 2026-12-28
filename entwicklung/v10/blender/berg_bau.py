# Kufenfuchs V10: Berg-Bausatz. Grosse Bergstation, kleine Liftstation, Vorab-Rundhaus, Masegn-Haus, Liftmast, Maiensäss, Pistenfahrzeug, Schneekanone, Skiständer, Tisch mit Schirm. Eigene Formen ohne Schriftzüge. 28.12.2026
# In Blender ausführen. +Y ist talwärts (wird im Spiel -z), Z oben, z = 0 ist der Boden am Stationspunkt; Sockel reichen tiefer, weil der Hang fällt.
# Material «Akzent» bekommt im Spiel die Farbe der Station, Materialien mit «Glas» am Anfang spiegeln.
import bpy, bmesh, math, os
from mathutils import Vector, Matrix

ORD = os.path.dirname(os.path.abspath(globals().get('PFAD', bpy.data.filepath or __file__)))
MAT = {}
def mat(n, f, rau=.7, met=0., alpha=1.):
    if n in MAT: return MAT[n]
    m = bpy.data.materials.new(n); m.use_nodes = True; b = m.node_tree.nodes.get('Principled BSDF')
    c = [int(f[i:i+2], 16)/255 for i in (1, 3, 5)]; c = [x/12.92 if x <= .04045 else ((x+.055)/1.055)**2.4 for x in c]
    b.inputs['Base Color'].default_value = (*c, 1); b.inputs['Roughness'].default_value = rau; b.inputs['Metallic'].default_value = met
    if alpha < 1:
        b.inputs['Alpha'].default_value = alpha
        for a, v in (('surface_render_method', 'BLENDED'), ('blend_method', 'BLEND')):
            try: setattr(m, a, v)
            except Exception: pass
    m.diffuse_color = (*c, alpha); MAT[n] = m; return m

class Bau:
    def __init__(s): s.bm = {}  # je Material ein bmesh
    def b(s, m):
        if m.name not in s.bm: s.bm[m.name] = (bmesh.new(), m)
        return s.bm[m.name][0]
    def kiste(s, c, g, m, rz=0., rx=0.):
        bm = s.b(m); r = bmesh.ops.create_cube(bm, size=1)['verts']; bmesh.ops.scale(bm, vec=g, verts=r)
        if rx: bmesh.ops.rotate(bm, cent=(0, 0, 0), matrix=Matrix.Rotation(rx, 3, 'X'), verts=r)
        if rz: bmesh.ops.rotate(bm, cent=(0, 0, 0), matrix=Matrix.Rotation(rz, 3, 'Z'), verts=r)
        bmesh.ops.translate(bm, vec=c, verts=r)
    def zyl(s, c, r, h, m, seg=32, r2=None, achse='Z'):
        bm = s.b(m); v = bmesh.ops.create_cone(bm, cap_ends=True, segments=seg, radius1=r, radius2=r if r2 is None else r2, depth=h)['verts']
        if achse == 'X': bmesh.ops.rotate(bm, cent=(0, 0, 0), matrix=Matrix.Rotation(math.pi/2, 3, 'Y'), verts=v)
        if achse == 'Y': bmesh.ops.rotate(bm, cent=(0, 0, 0), matrix=Matrix.Rotation(math.pi/2, 3, 'X'), verts=v)
        bmesh.ops.translate(bm, vec=c, verts=v)
    def rohr(s, p0, p1, r, m, seg=8):
        p0, p1 = Vector(p0), Vector(p1); d = p1-p0; bm = s.b(m)
        v = bmesh.ops.create_cone(bm, cap_ends=True, segments=seg, radius1=r, radius2=r, depth=d.length)['verts']
        bmesh.ops.transform(bm, matrix=Matrix.Translation((p0+p1)/2) @ Vector((0, 0, 1)).rotation_difference(d.normalized()).to_matrix().to_4x4(), verts=v)
    def kugel(s, c, r, m, g=(1, 1, 1), seg=12):
        bm = s.b(m); v = bmesh.ops.create_uvsphere(bm, u_segments=seg, v_segments=max(6, seg//2), radius=r)['verts']; bmesh.ops.scale(bm, vec=g, verts=v); bmesh.ops.translate(bm, vec=c, verts=v)
    def fertig(s, name, glatt=40):
        for o in list(bpy.data.objects): bpy.data.objects.remove(o, do_unlink=True)
        root = bpy.data.objects.new(name, None); bpy.context.scene.collection.objects.link(root); tris = 0
        for n, (bm, m) in s.bm.items():
            bmesh.ops.triangulate(bm, faces=bm.faces); me = bpy.data.meshes.new(name+'_'+n); bm.to_mesh(me); bm.free(); me.materials.append(m)
            for p in me.polygons: p.use_smooth = True
            try: me.set_sharp_from_angle(angle=math.radians(glatt))
            except Exception: pass
            o = bpy.data.objects.new(name+'_'+n, me); bpy.context.scene.collection.objects.link(o); o.parent = root; tris += len(me.polygons)
        return root, tris

def ausgabe(name, root, blick, ziel, tris):
    sc = bpy.context.scene; cam = bpy.data.cameras.new('K'); co = bpy.data.objects.new('K', cam); sc.collection.objects.link(co); cam.lens = 40; sc.camera = co
    for l, e in (((3, 2, 5), 4.), ((-3, -1, 2), 1.5)):
        li = bpy.data.lights.new('S', 'SUN'); li.energy = e; lo = bpy.data.objects.new('S', li); sc.collection.objects.link(lo); lo.rotation_euler = (-Vector(l)).to_track_quat('-Z', 'Y').to_euler()
    if sc.world is None: sc.world = bpy.data.worlds.new('W')
    sc.world.use_nodes = True; sc.world.node_tree.nodes['Background'].inputs[0].default_value = (.75, .82, .9, 1)
    sc.render.resolution_x = 1200; sc.render.resolution_y = 750; sc.render.image_settings.file_format = 'PNG'
    for e in ('BLENDER_EEVEE', 'BLENDER_EEVEE_NEXT', 'BLENDER_WORKBENCH'):
        try: sc.render.engine = e; break
        except Exception: pass
    co.location = blick; co.rotation_euler = (Vector(ziel)-Vector(blick)).to_track_quat('-Z', 'Y').to_euler()
    sc.render.filepath = os.path.join(ORD, name+'-vorschau.png'); bpy.ops.render.render(write_still=True)
    bpy.ops.wm.save_as_mainfile(filepath=os.path.join(ORD, name+'.blend'))
    for o in bpy.data.objects: o.select_set(o is root or o.parent is root)
    bpy.ops.export_scene.gltf(filepath=os.path.join(ORD, name+'.glb'), export_format='GLB', use_selection=True, export_apply=True, export_yup=True, export_cameras=False, export_lights=False)
    return {'dreiecke': tris, 'kb': round(os.path.getsize(os.path.join(ORD, name+'.glb'))/1024)}


WS=mat('Weiss','#ecebe6',.85);BT=mat('Beton','#9a9da0',.9);DK=mat('Dunkel','#2b3036',.6,.3);GL=mat('Glas','#2c4354',.1,.5);HZ=mat('Holz','#7c5638',.85);HD=mat('Holz dunkel','#4e3526',.9);SN=mat('Schnee','#f5f8fb',.95)
ST=mat('Stahl','#8d959c',.4,.7);AK=mat('Akzent','#ffffff',.5,.1);RO=mat('Rot','#c8321f',.6);GE=mat('Gelb','#e8b02e',.6);OR=mat('Orange','#e2672b',.5);SW=mat('Gummi','#17191c',.9);SX=mat('Stein','#8b8781',.95);WA=mat('Warm','#f0c98a',.7)
ERG={}
def dach(B,cx,cy,b,t,z,h,m=HD,schnee=.28,ueb=.7):   # Giebeldach, First längs X
    w=math.atan2(h,t/2);l=math.hypot(h,t/2+0)+ueb
    for s in (-1,1):
        yy=cy+s*(t/4+ueb*.35);zz=z+h/2-ueb*.2
        B.kiste((cx,yy,zz),(b+1.4,l,.22),m,0,-s*w);B.kiste((cx,yy+s*math.sin(w)*.2,zz+math.cos(w)*.25),(b+1.3,l-.1,schnee),SN,0,-s*w)
def giebel(B,cx,cy,b,t,z,h,m):
    bm=B.b(m)
    for s in (-1,1):
        v=[bm.verts.new((cx+s*b/2,cy+yy,z+zz)) for yy,zz in ((-t/2,0),(t/2,0),(0,h))];bm.faces.new(v if s>0 else v[::-1])
def band(B,x0,x1,y,z,h,n,s=1,m=GL):   # Fensterband in der Front mit Sprossen
    B.kiste(((x0+x1)/2,y+s*.03,z),(x1-x0,.1,h),m)
    for i in range(n+1):B.kiste((x0+(x1-x0)*i/n,y+s*.08,z),(.12,.14,h+.1),WS)
    for q in (-1,1):B.kiste(((x0+x1)/2,y+s*.08,z+q*h/2),(x1-x0+.14,.16,.1),WS)
def bandx(B,y0,y1,x,z,h,n,s):
    B.kiste((x+s*.03,(y0+y1)/2,z),(.1,y1-y0,h),GL)
    for i in range(n+1):B.kiste((x+s*.08,y0+(y1-y0)*i/n,z),(.14,.12,h+.1),WS)
    for q in (-1,1):B.kiste((x+s*.08,(y0+y1)/2,z+q*h/2),(.16,y1-y0+.14,.1),WS)
def gelaender(B,P,z,h=1.05):
    for (a,b) in zip(P,P[1:]):
        L=math.hypot(b[0]-a[0],b[1]-a[1]);n=max(1,int(L/2.2))
        for i in range(n+1):x=a[0]+(b[0]-a[0])*i/n;y=a[1]+(b[1]-a[1])*i/n;B.kiste((x,y,z+h/2),(.08,.08,h),DK)
        for q in (.4,.72,1.):B.rohr((a[0],a[1],z+h*q),(b[0],b[1],z+h*q),.025,ST,5)
def tisch(B,x,y,z,f):
    B.kiste((x,y,z+.72),(1.7,.75,.06),HZ)
    for s in (-1,1):B.kiste((x,y+s*.62,z+.44),(1.7,.26,.05),HZ);B.kiste((x+s*.65,y,z+.36),(.07,1.3,.07),HD);B.kiste((x+s*.65,y,z+.18),(.07,.5,.72),HD)
    B.rohr((x,y,z),(x,y,z+2.5),.03,ST,6);B.zyl((x,y,z+2.45),1.35,.42,f,8,.05)

# ---- Grosse Bergstation, Grundriss 26 x 34 m ----
B=Bau()
B.kiste((0,0,1.2),(26,34,7.6),BT);B.kiste((0,0,5.1),(26.5,34.5,.35),DK);B.kiste((0,0,5.4),(26.2,34.2,.35),SN)
for s in (-1,1):bandx(B,-14,14,s*13,2.9,2.2,12,s)
for x in (-9,-3,3,9):B.kiste((x,17.03,1.4),(4.2,.1,3.4),DK);B.kiste((x,17.08,1.4),(3.8,.08,3.0),GL)
# Bahnhalle, vorn offen, mit Umlenkrad und Seil
hy=-6
for s in (-1,1):B.kiste((s*7.9,hy,9.4),(.4,18,8),AK);B.kiste((s*8.12,hy,9.6),(.1,14,1.5),GL);[B.kiste((s*8.2,hy-7+k*2.33,9.6),(.12,.1,1.6),WS) for k in range(7)]
B.kiste((0,hy-8.9,9.4),(16,.4,8),AK);B.kiste((0,hy+8.8,12.4),(16,.5,2),AK);B.kiste((0,hy,13.6),(17,19,.45),DK);B.kiste((0,hy,13.95),(16.8,18.8,.4),SN)
B.kiste((0,hy,5.7),(15.4,17.6,.2),BT);B.zyl((0,hy-2,11.2),2.4,.35,GE,28);B.zyl((0,hy-2,11.2),2.05,.42,DK,24);B.zyl((0,hy-2,12.4),.35,2.2,DK,12);B.kiste((-5.4,hy+3,7.1),(3.2,3,2.6),WS);B.kiste((-5.4,hy+4.55,7.5),(2.6,.08,1.2),GL)
for s in (-2.05,2.05):B.rohr((s,hy-2,11.2),(s,hy+8.6,11),.05,DK,6)
for x in (1.5,3.4):gelaender(B,[(x,hy+2),(x,hy+7.6)],5.8)
# Restaurant aus Holz mit Giebeldach
B.kiste((0,10,7.9),(22,12,4.8),HZ)
for k in range(9):B.kiste((0,16.03,5.75+k*.52),(22.04,.06,.05),HD)
band(B,-9.6,9.6,16.05,8.1,2.5,12);[bandx(B,5.6,14.4,s*11,8.1,1.8,5,s) for s in (-1,1)]
dach(B,0,10,22,12,10.3,3.2);giebel(B,0,10,22,12,10.3,3.2,HZ);B.kiste((-7,8.2,13.6),(1.2,1,2.6),SX);B.kiste((-7,8.2,15),(1.5,1.3,.2),DK)
# Terrasse
B.kiste((0,20.9,5.55),(28,9.8,.3),HZ)
for x in (-13,-6.5,0,6.5,13):B.kiste((x,24.6,1.6),(.35,.35,7.8),HD);B.rohr((x,24.6,3.6),(x,21.6,5.4),.09,HD,5)
gelaender(B,[(-13.9,16.3),(-13.9,25.7),(13.9,25.7),(13.9,16.3)],5.7)
for i,x in enumerate((-10.5,-6.3,-2.1,2.1,6.3,10.5)):tisch(B,x,19.4 if i%2 else 22.6,5.7,(RO,GE)[i%2])
B.rohr((11.5,-13,5),(11.5,-13,20),.1,ST,8);B.zyl((11.5,-13,18),.8,.14,WS,16,.6,'Y');B.rohr((-11.5,15.6,5),(-11.5,15.6,13.5),.05,ST,6);B.kiste((-10.7,15.6,12.8),(1.6,.04,1.1),RO)
r,n=B.fertig('bergstation');ERG['bergstation']=ausgabe('bergstation',r,(36,50,24),(0,2,6),n)

# ---- Kleine Liftstation, Grundriss 9 x 12 m ----
B=Bau()
B.kiste((0,-.5,.2),(9,11,4.4),BT);B.kiste((0,-.5,2.5),(9.3,11.3,.2),DK);B.kiste((0,-1.2,3.9),(8.4,8.2,2.8),WS)
def haube(B,m,ra,rb,z,tiefe,dick,n=12):   # gewölbte Haube längs Y: Segmente entlang eines Halbbogens
    for i in range(n):
        a,b=math.pi*i/n,math.pi*(i+1)/n;p=(ra*math.cos(a),z+rb*math.sin(a));q=(ra*math.cos(b),z+rb*math.sin(b));L=math.hypot(q[0]-p[0],q[1]-p[1])
        bm=B.b(m);v=bmesh.ops.create_cube(bm,size=1)['verts'];bmesh.ops.scale(bm,vec=(L+.05,tiefe,dick),verts=v);bmesh.ops.rotate(bm,cent=(0,0,0),matrix=Matrix.Rotation(-math.atan2(q[1]-p[1],q[0]-p[0]),3,'Y'),verts=v);bmesh.ops.translate(bm,vec=((p[0]+q[0])/2,-1.2,(p[1]+q[1])/2),verts=v)
haube(B,AK,4.7,2.3,5.1,9.6,.16);haube(B,DK,4.45,2.1,5.05,8.4,.1)
bm=B.b(DK)
for s in (-1,1):
    v=[bm.verts.new((4.4*math.cos(math.pi*k/12),-1.2+s*4.1,5.1+2.1*math.sin(math.pi*k/12))) for k in range(13)];bm.faces.new(v[::-1] if s>0 else v)
B.kiste((0,-1.2,7.55),(4.4,9.4,.3),SN)
B.kiste((0,2.95,4),(6.6,.12,2.4),DK);B.kiste((-1.6,3.02,4.1),(2.6,.1,1.7),GL)
for s in (-1,1):B.kiste((s*4.24,-1.2,4.2),(.1,5.4,1.3),GL)
B.kiste((0,5.6,2.3),(.7,.7,6.2),DK);B.zyl((0,5.6,5.6),2.55,.24,AK,28);B.zyl((0,5.6,5.6),2.2,.32,DK,24);B.zyl((0,5.6,5.9),.6,.7,DK,14);B.kiste((0,3.6,6.1),(.5,4.2,.5),ST)
for s in (-1,1):B.rohr((s*2.55,5.6,5.62),(s*2.4,9.5,8.2),.045,DK,6)
# Führerkabine und Schranken
B.kiste((6.2,-2,1.4),(3,3.2,3.4),HZ);B.kiste((6.2,-.36,1.8),(2.4,.08,1.3),GL);B.kiste((4.68,-2,1.8),(.08,2.2,1.2),GL);B.kiste((7.72,-2,1.8),(.08,2.2,1.2),GL);B.kiste((6.2,-2,3.25),(3.5,3.7,.2),DK);B.kiste((6.2,-2,3.5),(3.4,3.6,.35),SN)
for x in (-3.4,-2,-.6):
    B.kiste((x,8.2,.55),(.14,.14,1.3),ST);B.rohr((x,8.2,1.05),(x+1.05,8.2,1.05),.03,RO,6)
gelaender(B,[(-4.2,6.4),(-4.2,10.5)],0,1.);gelaender(B,[(1.4,6.4),(1.4,10.5)],0,1.)
r,n=B.fertig('liftstation');ERG['liftstation']=ausgabe('liftstation',r,(13,20,9),(0,1,3),n)

# ---- Rundes Gletscherrestaurant ----
B=Bau()
B.zyl((0,0,-1),11.6,5,SX,36);B.zyl((0,0,2.6),12.4,2.4,GL,40)
for k in range(40):a=k*math.pi/20;B.kiste((12.45*math.cos(a),12.45*math.sin(a),2.6),(.16,.12,2.5),HD,a)
B.zyl((0,0,1.25),12.9,.4,HZ,40);B.zyl((0,0,4.05),15.4,.5,HD,40,15);B.zyl((0,0,4.45),15,.4,SN,40,13.6);B.zyl((0,0,5.0),7,.8,SN,32,3);B.zyl((0,0,6),2.4,1.6,GL,16);B.zyl((0,0,6.9),2.8,.3,HD,16)
for k in range(20):a=k*math.pi/10;B.rohr((12.3*math.cos(a),12.3*math.sin(a),1.4),(15*math.cos(a),15*math.sin(a),3.8),.09,HD,5)
B.zyl((0,0,.95),18.4,.2,HZ,40)
P=[(18.2*math.cos(k*math.pi/14),18.2*math.sin(k*math.pi/14)) for k in range(29)];gelaender(B,P,1.05)
for k in range(7):a=math.pi*(.08+k*.14);tisch(B,16.2*math.cos(a),16.2*math.sin(a),1.05,(RO,GE)[k%2])
B.kiste((-17.5,-3,1.4),(11,9,5),HD);B.kiste((-17.5,-3,4.1),(11.8,9.8,.25),DK);B.kiste((-17.5,-3,4.4),(11.6,9.6,.35),SN);band(B,-21.5,-13.5,1.5,2,1.5,5)
r,n=B.fertig('rundhaus');ERG['rundhaus']=ausgabe('rundhaus',r,(26,36,15),(0,0,2),n)

# ---- Holzhaus mit Bahnhalle (Masegn) ----
B=Bau()
B.kiste((-4,0,-3),(16,24,10),SX);B.kiste((-4,0,4.2),(16,24,4.4),HZ)
bm=B.b(HZ)
for s in (-1,1):   # First längs Y: Giebel vorn und hinten
    v=[bm.verts.new((-4+xx,s*12,z)) for xx,z in ((-8,6.4),(8,6.4),(0,11))];bm.faces.new(v[::-1] if s>0 else v);
w=math.atan2(4.6,8);l=math.hypot(4.6,8)+1.1
for s in (-1,1):
    bmq=B.b(HD);rr=bmesh.ops.create_cube(bmq,size=1)['verts'];bmesh.ops.scale(bmq,vec=(l,26.4,.22),verts=rr);bmesh.ops.rotate(bmq,cent=(0,0,0),matrix=Matrix.Rotation(s*w,3,'Y'),verts=rr);bmesh.ops.translate(bmq,vec=(-4+s*4.4,0,8.5),verts=rr)
    bmq=B.b(SN);rr=bmesh.ops.create_cube(bmq,size=1)['verts'];bmesh.ops.scale(bmq,vec=(l-.2,26.2,.32),verts=rr);bmesh.ops.rotate(bmq,cent=(0,0,0),matrix=Matrix.Rotation(s*w,3,'Y'),verts=rr);bmesh.ops.translate(bmq,vec=(-4+s*4.55,0,8.78),verts=rr)
band(B,-10,2,12.05,4.6,2.2,8);band(B,-7,-1,12.05,7.7,1.3,4)
for s in (-1,1):bandx(B,-10,10,-4+s*8,4.6,1.5,10,s)
B.kiste((-4,13.4,3.0),(16.6,2.8,.2),HZ);gelaender(B,[(-12.2,12.2),(-12.2,14.7),(4.2,14.7),(4.2,12.2)],3.1)
for x in (-11.8,-4,3.8):B.kiste((x,14.4,-1.5),(.3,.3,9),HD)
B.kiste((11,-4,3.6),(12,16,11.2),WS);B.kiste((11,-4,-5),(12,16,6.2),BT);B.kiste((11,-4,9.4),(12.6,16.6,.35),DK);B.kiste((11,-4,9.75),(12.4,16.4,.35),SN);B.kiste((11,4.05,4),(8.8,.15,6.4),DK);B.kiste((11,4.15,6.4),(8.4,.1,1.2),GL);bandx(B,-10,2,17,6,1.6,7,1)
r,n=B.fertig('holzhaus');ERG['holzhaus']=ausgabe('holzhaus',r,(28,34,16),(2,0,4),n)

# ---- Liftmast: Rohr, Quertraverse, Rollenbatterien auf 9 m, Leiter ----
B=Bau();B.zyl((0,0,.0),.75,1.4,BT,14);B.zyl((0,0,4.9),.34,9.8,ST,14,.24);B.kiste((0,0,9.75),(3.4,.34,.34),DK)
for s in (-1.2,1.2):
    B.kiste((s,0,9.35),(.12,.16,.6),DK);B.kiste((s,0,9.12),(.12,2.3,.14),DK)
    for k in range(6):B.zyl((s,-1+k*.4,8.9),.16,.12,GE if k in (0,5) else SW,12,None,'X')
    for q in (-.35,.35):B.kiste((s,q*3.2,10.05),(.8,.05,.05),ST)
for k in range(26):B.rohr((-.2,.38,.8+k*.34),(.2,.38,.8+k*.34),.018,ST,4)
for s in (-.2,.2):B.rohr((s,.38,.7),(s,.36,9.4),.022,ST,5)
B.kiste((0,.42,2.4),(.5,.04,.5),GE)
r,n=B.fertig('liftmast');ERG['liftmast']=ausgabe('liftmast',r,(7,9,7),(0,0,5.4),n)

# ---- Maiensäss: Blockbau auf Steinsockel, 8 x 7 m ----
B=Bau();B.kiste((0,0,-.4),(8,7,2.8),SX)
for k in range(8):B.kiste((0,0,1.15+k*.32),(8.1 if k%2 else 7.9,7.1 if k%2 else 6.9,.3),HD if k%2 else HZ)
for s in (-1,1):
    for t in (-1,1):B.kiste((s*4,t*3.5,2.3),(.3,.3,2.6),HD)
giebel(B,0,0,7.9,6.9,3.6,2.3,HZ);dach(B,0,0,7.9,6.9,3.6,2.3,HD,.45,1.1)
for x in (-2.2,2.2):B.kiste((x,3.58,2.4),(1,.1,.9),GL);B.kiste((x,3.62,2.4),(.06,.08,.9),WS);[B.kiste((x+s*.75,3.6,2.4),(.42,.08,1),RO) for s in (-1,1)]
B.kiste((0,3.58,2),(1.1,.12,1.9),HD);B.kiste((0,4.1,.9),(1.8,1.1,.25),SX);B.kiste((-1.8,-1,6),(.8,.8,1.8),SX);B.kiste((-1.8,-1,7),(1,1,.14),SX)
for k in range(5):
    for j in range(5-k%2):B.zyl((-4.35,-1.8+j*.34+(k%2)*.17,1.25+k*.27),.15,.6,HZ,8,None,'X')
r,n=B.fertig('maiensaess');ERG['maiensaess']=ausgabe('maiensaess',r,(11,15,7),(0,0,2.5),n)

# ---- Pistenfahrzeug ----
B=Bau()
for s in (-1,1):
    B.kiste((s*1.55,0,.55),(1.15,4.4,.75),SW)
    for q in (-2.2,2.2):B.zyl((s*1.55,q,.55),.375,1.15,SW,14,None,'X')
    for k in range(5):B.zyl((s*2.14,-1.6+k*.8,.5),.27,.08,ST,12,None,'X')
B.kiste((0,-.2,1.25),(2.5,4.6,.8),AK);B.kiste((0,.95,2.15),(2.3,1.9,1.5),GL);B.kiste((0,.85,2.98),(2.4,2.1,.18),AK);B.kiste((0,-1.3,1.95),(2.3,2,.8),AK)
for s in (-1,1):
    for q in (.02,1.88):B.kiste((s*1.13,q,2.15),(.1,.1,1.5),DK)
    B.kiste((s*.7,1.95,3.15),(.35,.2,.2),WA)
B.kiste((0,3.5,.75),(4.6,.16,1.1),AK,0,.18);[B.kiste((s*2.45,3.75,.75),(.7,.14,1.05),AK,s*-.5,.18) for s in (-1,1)];[B.rohr((s*.8,2.2,.8),(s*.8,3.45,.7),.1,DK,6) for s in (-1,1)]
B.kiste((0,-3.1,.45),(4.6,.9,.4),DK);B.zyl((0,-2.8,.35),.3,4.6,ST,12,None,'X');B.zyl((0,-.7,3.25),.12,.3,OR,10)
r,n=B.fertig('pistenfahrzeug');ERG['pistenfahrzeug']=ausgabe('pistenfahrzeug',r,(7,8,4.6),(0,.2,1.2),n)

# ---- Schneekanone auf Mast ----
B=Bau();B.zyl((0,0,1.4),.11,3,ST,10);B.kiste((0,0,.05),(1,1,.2),BT);B.zyl((0,.1,3.2),.52,1.3,GE,20,.44,'Y');B.zyl((0,.78,3.2),.46,.1,DK,20,None,'Y');B.zyl((0,-.6,3.2),.6,.18,DK,20,None,'Y');B.kiste((.55,0,2.5),(.35,.5,.6),DK);B.rohr((0,0,2.2),(0,-.4,2.8),.06,DK,6)
r,n=B.fertig('schneekanone');ERG['schneekanone']=ausgabe('schneekanone',r,(3.6,4.4,3.2),(0,0,1.9),n)
# ---- Skiständer mit Brettern ----
B=Bau()
for s in (-1.7,1.7):B.kiste((s,0,.5),(.08,.7,.08),HD);B.kiste((s,0,.55),(.08,.08,1.1),HD)
B.rohr((-1.8,0,1.05),(1.8,0,1.05),.04,HZ,8);B.rohr((-1.8,.25,.25),(1.8,.25,.25),.03,HZ,6)
for i,(x,f) in enumerate(((-1.4,RO),(-.95,GE),(-.4,OR),(.1,WS),(.65,RO),(1.2,DK))):
    if i%2:B.kiste((x,.12,.85),(.28,.03,1.55),f,0,.16)
    else:
        for q in (-.05,.05):B.kiste((x+q,.12,.92),(.08,.03,1.7),f,0,.16)
r,n=B.fertig('skistaender');ERG['skistaender']=ausgabe('skistaender',r,(3,3.8,2),(0,0,.7),n)
B=Bau();tisch(B,0,0,0,RO);r,n=B.fertig('schirmtisch');ERG['schirmtisch']=ausgabe('schirmtisch',r,(3.4,4.2,2.8),(0,0,1.2),n)
result={'ordner':ORD,'modelle':ERG}

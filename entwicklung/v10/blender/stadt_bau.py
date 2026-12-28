# Kufenfuchs V10: Stadt-Bausatz. Vier Häuser, Auto, Lieferwagen, Bank, Abfallkübel, Veloständer, Haltestelle, Plakatsäule. Eigene Formen, keine Marken. 28.12.2026
# In Blender ausführen. Front zeigt nach +Y (wird im Spiel -z), Z oben, z = 0 ist der Boden. Ergebnis im Ordner dieser Datei: je .glb, .blend und ein Vorschaubild.
# Im Spiel werden alle Farben eines Modells zu einem Netz verschmolzen; Materialien, deren Name mit «Glas» beginnt, spiegeln.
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


WS=mat('Weiss','#efece4',.85);GR=mat('Grau','#8f9498',.9);DK=mat('Dunkel','#2c3136',.6);GL=mat('Glas','#31485a',.1,.5);RA=mat('Rahmen','#d9d6cd',.7);BE=mat('Beton','#a8a69f',.9)
ZG=mat('Backstein','#9c5a42',.9);ZD=mat('Ziegeldach','#7d4433',.85);HZ=mat('Holz','#8a6240',.8);ST=mat('Stahl','#9aa2a8',.4,.7);RO=mat('Rot','#c0392f',.6);GN=mat('Gruen','#2f6b4f',.7);BL=mat('Blau','#2d5f96',.6);GE=mat('Gelb','#e0a92e',.6);SW=mat('Gummi','#17191c',.9);LA=mat('Laden','#4d6b5c',.8);WARM=mat('Warm','#f0c98a',.7)
ERG={}
def fenster(B,x,z,b,h,y,s=1,rahmen=RA,sims=True):   # Fenster in der Front (s=1) oder Rückseite (s=-1)
    B.kiste((x,y+s*.02,z),(b+.16,.08,h+.16),rahmen);B.kiste((x,y+s*.05,z),(b,.08,h),GL);B.kiste((x,y+s*.08,z),(.06,.07,h),rahmen)
    if sims:B.kiste((x,y+s*.1,z-h/2-.1),(b+.3,.24,.07),GR)
def seitfenster(B,y,z,b,h,x,s,rahmen=RA):
    B.kiste((x+s*.02,y,z),(.08,b+.16,h+.16),rahmen);B.kiste((x+s*.05,y,z),(.08,b,h),GL)

# ---- Wohnblock: 20 x 12 m, fünf Geschosse, Balkone ----
B=Bau();b,t=20,12;y=t/2
B.kiste((0,0,7.9),(b,t,15.8),WS);B.kiste((0,0,.35),(b+.12,t+.12,.7),GR);B.kiste((0,0,15.95),(b+.3,t+.3,.35),GR);B.kiste((-4,-1,17.1),(4,3.4,2.2),GR);B.kiste((5,1,16.6),(1.4,1.1,1),ST);B.rohr((6.5,-2,16),(6.5,-2,20),.05,ST,5)
B.kiste((0,y+.05,1.45),(2.6,.14,2.7),DK);B.kiste((0,y+.12,1.35),(2.1,.1,2.4),GL);B.kiste((0,y+.9,2.95),(3.6,1.9,.16),DK)
for e in range(5):
    z=1.9+e*3
    for x in (-8.4,8.4):fenster(B,x,z,1.5,1.4,y)
    if e:fenster(B,0,z,1.2,1.4,y)
    for x in (-4.6,4.6):
        fenster(B,x-.0,z-.25,2.7,2.05,y,1,RA,False)
        if e or True:
            B.kiste((x,y+.75,z-1.4),(4.1,1.5,.16),BE);B.kiste((x,y+1.46,z-.85),(4.1,.07,.95),[LA,GE,RO,BL][0] if e%2 else WS)
            for sx in (-2.02,2.02):B.kiste((x+sx,y+.75,z-.85),(.07,1.5,.95),WS)
            B.kiste((x,y+1.46,z-.33),(4.16,.1,.07),ST)
    for x in (-7.5,-4.5,-1.5,1.5,4.5,7.5):fenster(B,x,z,1.4,1.3,-y,-1,RA,False)
    for s in (-1,1):
        for yy in (-3,3):seitfenster(B,yy,z,1.4,1.3,s*b/2,s)
r,n=B.fertig('wohnblock');ERG['wohnblock']=ausgabe('wohnblock',r,(20,30,14),(0,0,8),n)

# ---- Ladenhaus: 16 x 12 m, Schaufenster mit Storen, darüber Backstein ----
B=Bau();b,t=16,12;y=t/2
B.kiste((0,0,2.1),(b,t,4.2),BE);B.kiste((0,0,8.6),(b,t,8.8),ZG);B.kiste((0,0,4.3),(b+.3,t+.3,.3),BE);B.kiste((0,0,13.15),(b+.5,t+.5,.45),BE);B.kiste((3,-2,14.3),(3,3,2),GR);B.kiste((-4,1,13.9),(1.6,1.2,1.1),ST)
for i,(x,f) in enumerate(((-5.4,RO),(0,GN),(5.4,BL))):
    B.kiste((x,y+.03,1.75),(4.7,.14,3.1),DK);B.kiste((x-.75,y+.09,1.75),(2.9,.1,2.8),GL);B.kiste((x+1.55,y+.09,1.5),(1.15,.1,2.6),GL)
    B.kiste((x,y+.14,3.62),(4.7,.2,.6),f);B.kiste((x,y+.27,3.62),(2.6,.06,.26),WS)
    B.kiste((x,y+.85,3.05),(4.7,1.7,.06),f,0,-.32)
    for k in (-1.76,-.59,.59,1.76):B.kiste((x+k,y+.86,3.09),(.55,1.68,.05),WS,0,-.32)
for e in range(3):
    z=6+e*2.75
    for x in (-6,-3,0,3,6):
        fenster(B,x,z,1.4,1.65,y,1,RA,False);B.kiste((x,y+.07,z+1.02),(1.9,.2,.24),BE);B.kiste((x,y+.1,z-1),(1.9,.26,.12),BE)
        fenster(B,x,z,1.3,1.4,-y,-1,RA,False)
    for s in (-1,1):
        for yy in (-3,3):seitfenster(B,yy,z,1.3,1.5,s*b/2,s)
r,n=B.fertig('ladenhaus');ERG['ladenhaus']=ausgabe('ladenhaus',r,(16,26,10),(0,0,6),n)

# ---- Altbau: 13 x 11 m, Giebeldach, Fensterläden, Lukarnen ----
B=Bau();b,t=13,11;y=t/2
B.kiste((0,0,6),(b,t,12),WS);B.kiste((0,0,.45),(b+.14,t+.14,.9),BE);B.kiste((0,0,12.05),(b+.7,t+.7,.3),BE);B.kiste((0,y+.05,4),(b+.1,.16,.22),BE)
H=4.6;w=math.atan2(H,t/2+.6);l=math.hypot(H,t/2+.6)
for s in (-1,1):B.kiste((0,s*(t/4+.3),12.1+H/2),(b+1,l,.24),ZD,0,-s*w)
bm=B.b(WS)
for s in (-1,1):
    v=[bm.verts.new((s*b/2,yy,zz)) for yy,zz in ((-t/2,12),(t/2,12),(0,12+H-.35))];bm.faces.new(v if s>0 else v[::-1]);fz=12+1.4;seitfenster(B,0,fz,1.1,1.3,s*b/2,s)
for x in (-3.6,0,3.6):
    B.kiste((x,3.3,14.1),(1.7,2.6,1.7),WS);B.kiste((x,4.6,14.1),(1.15,.1,1.1),GL)
    B.kiste((x,3.4,15.05),(2.1,3,.16),ZD)
for x in (-4,3):B.kiste((x,-1.4,16.6),(.9,.7,2.2),ZG);B.kiste((x,-1.4,17.75),(1.1,.9,.16),BE)
B.kiste((0,y+.05,1.7),(1.5,.16,2.6),HZ);B.kiste((0,y+.1,3.2),(1.5,.12,.4),GL);B.kiste((0,y+.25,.2),(2,.9,.4),BE)
for e in range(4):
    z=2.2+e*2.95
    for x in (-4.6,-2.2,2.2,4.6)+((0,) if e else ()):
        fenster(B,x,z,.95,1.6,y)
        for s in (-1,1):B.kiste((x+s*.8,y+.07,z),(.52,.09,1.7),LA)
        fenster(B,x,z,.95,1.5,-y,-1,RA,False)
    for s in (-1,1):
        for yy in (-2.6,2.6):seitfenster(B,yy,z,.95,1.5,s*b/2,s)
r,n=B.fertig('altbau');ERG['altbau']=ausgabe('altbau',r,(15,24,13),(0,0,8),n)

# ---- Hochhaus: 15 x 15 m, elf Geschosse mit Fensterbändern ----
B=Bau();b=15
B.kiste((0,0,18),(b,b,36),GR);B.kiste((0,0,2),(b+.1,b+.1,3.2),GL);B.kiste((0,0,3.9),(b+1.4,b+1.4,.4),DK)
for e in range(10):
    z=6+e*3.1;B.kiste((0,0,z),(b+.12,b+.12,1.6),GL);B.kiste((0,0,z+1.55),(b+.36,b+.36,.3),WS)
for k in range(6):
    q=-6.25+k*2.5
    for s in (-1,1):B.kiste((q,s*(b/2+.1),20.2),(.22,.3,31.5),WS);B.kiste((s*(b/2+.1),q,20.2),(.3,.22,31.5),WS)
B.kiste((0,0,36.2),(b+.7,b+.7,.7),WS);B.kiste((1,1,38),(6,5,3.2),GR);B.rohr((-4,-4,36),(-4,-4,45),.09,ST,6);B.zyl((-4,-4,41),.5,.1,RO,10)
r,n=B.fertig('hochhaus');ERG['hochhaus']=ausgabe('hochhaus',r,(34,44,30),(0,0,18),n)

def rad(B,x,yy,r=.33,w=.22):
    B.zyl((x,yy,r),r,w,SW,16,None,'X');B.zyl((x+(.02 if x>0 else -.02),yy,r),r*.6,w,ST,10,None,'X')
def quader(B,m,P):   # P: zwei Vierecke (hinten, vorn) je (y, z0, z1, halbe Breite unten, oben)
    bm=B.b(m);V=[]
    for (yy,z0,z1,u,o) in P:V.append([bm.verts.new(p) for p in ((-u,yy,z0),(u,yy,z0),(o,yy,z1),(-o,yy,z1))])
    for a,c in zip(V,V[1:]):
        for i in range(4):bm.faces.new((a[i],a[(i+1)%4],c[(i+1)%4],c[i]))
    bm.faces.new(V[0][::-1]);bm.faces.new(V[-1]);bmesh.ops.recalc_face_normals(bm,faces=bm.faces)
# ---- Auto: 4,2 m Kompaktwagen (Lack ist weiss und wird im Spiel eingefärbt) ----
B=Bau();LK=mat('Lack','#f4f4f4',.35,.1)
quader(B,LK,[(-2.05,.42,.86,.78,.76),(-1.95,.28,.98,.86,.82),(-.9,.26,1.0,.88,.84),(.9,.26,.96,.88,.84),(1.7,.28,.86,.86,.78),(2.1,.4,.7,.78,.72)])
quader(B,GL,[(-1.85,.95,1.02,.78,.74),(-1.35,.95,1.42,.79,.62),(.05,.95,1.45,.79,.62),(1.0,.92,.97,.79,.74)])
quader(B,LK,[(-1.42,1.42,1.45,.6,.58),(-1.2,1.42,1.49,.62,.58),(-.1,1.44,1.51,.62,.58),(.12,1.42,1.45,.6,.58)])
for s in (-1,1):
    B.kiste((s*.71,-.62,1.2),(.06,.1,.5),LK);B.kiste((s*.62,2.0,.62),(.34,.14,.14),WARM);B.kiste((s*.66,-2.02,.74),(.28,.12,.16),RO);B.kiste((s*.98,.75,.98),(.16,.14,.12),DK)
    for yy in (-1.28,1.32):rad(B,s*.8,yy)
B.kiste((0,2.06,.42),(1.4,.12,.2),DK);B.kiste((0,-2.03,.42),(1.4,.12,.2),DK)
r,n=B.fertig('auto');ERG['auto']=ausgabe('auto',r,(4.4,5.4,2.6),(0,0,.6),n)
# ---- Lieferwagen ----
B=Bau();quader(B,LK,[(-2.7,.4,2.35,.95,.88),(1.0,.36,2.38,.96,.88),(1.7,.36,1.5,.95,.86),(2.6,.38,1.05,.92,.84),(2.72,.42,.8,.86,.8)])
quader(B,GL,[(1.02,1.4,2.2,.985,.86),(1.3,1.35,1.95,.96,.87),(1.72,1.28,1.52,.95,.87)]);B.kiste((0,2.7,.5),(1.7,.12,.24),DK);B.kiste((0,-2.72,.5),(1.7,.12,.24),DK);B.kiste((0,-2.71,1.4),(.04,.04,1.7),DK)
for s in (-1,1):
    B.kiste((s*.965,-.6,1.35),(.03,2.4,.5),GE);B.kiste((s*.7,2.66,.82),(.3,.12,.18),WARM);B.kiste((s*.8,-2.7,1.1),(.14,.1,.5),RO)
    for yy in (-1.7,1.75):rad(B,s*.86,yy,.36,.24)
r,n=B.fertig('lieferwagen');ERG['lieferwagen']=ausgabe('lieferwagen',r,(5.4,6.6,3.2),(0,0,1.1),n)
# ---- Bank ----
B=Bau()
for k in range(4):B.kiste((0,-.2+k*.13,.45),(1.9,.1,.05),HZ)
for k in range(3):B.kiste((0,-.3-k*.03,.6+k*.13),(1.9,.05,.1),HZ)
for s in (-.75,.75):B.kiste((s,0,.21),(.07,.5,.42),DK);B.kiste((s,-.32,.62),(.07,.07,.5),DK)
r,n=B.fertig('bank');ERG['bank']=ausgabe('bank',r,(1.8,2.4,1.4),(0,0,.4),n)
# ---- Abfallkübel ----
B=Bau();B.zyl((0,0,.5),.27,.95,GN,14);B.zyl((0,0,1.02),.3,.1,DK,14);B.zyl((0,0,.03),.3,.06,DK,14)
r,n=B.fertig('kuebel');ERG['kuebel']=ausgabe('kuebel',r,(1.4,1.8,1.4),(0,0,.5),n)
# ---- Veloständer mit drei Velos ----
B=Bau()
for k in range(5):
    x=-1.6+k*.8;B.rohr((x,-.25,0),(x,-.25,.75),.025,ST,6);B.rohr((x,.25,0),(x,.25,.75),.025,ST,6);B.rohr((x,-.25,.75),(x,.25,.75),.025,ST,6)
for x,f in ((-1.45,RO),(.15,BL),(.95,GN)):
    for yy in (-.52,.52):
        for i in range(14):a=i*math.pi/7;a2=a+math.pi/7;B.rohr((x,yy+.33*math.cos(a),.34+.33*math.sin(a)),(x,yy+.33*math.cos(a2),.34+.33*math.sin(a2)),.02,SW,4)
    for p,q in (((-.52,.34),(-.18,.82)),((-.52,.34),(-.05,.32)),((-.05,.32),(-.2,.9)),((-.05,.32),(.4,.78)),((-.18,.8),(.38,.86)),((.36,1.0),(.52,.34))):B.rohr((x,p[0],p[1]),(x,q[0],q[1]),.022,f,5)
    B.kiste((x,-.22,.94),(.13,.26,.06),DK);B.rohr((x-.27,.36,1.02),(x+.27,.36,1.02),.018,DK,5)
r,n=B.fertig('velos');ERG['velos']=ausgabe('velos',r,(3,3.4,2.2),(0,0,.4),n)
# ---- Haltestelle ----
B=Bau();B.kiste((0,0,2.5),(4.2,1.7,.12),DK);B.kiste((0,-.75,1.35),(4,.05,1.9),GL)
for s in (-1.95,1.95):B.kiste((s,-.75,1.25),(.09,.09,2.5),ST);B.kiste((s,.5,1.25),(.09,.09,2.5),ST)
B.kiste((1.9,-.1,1.35),(.12,1.15,1.8),DK);B.kiste((1.83,-.1,1.35),(.04,1.0,1.6),WARM);B.kiste((-.4,-.45,.46),(2.4,.4,.06),HZ)
for s in (-1.4,.6):B.kiste((s,-.45,.22),(.06,.3,.44),ST)
B.rohr((-2.9,.5,0),(-2.9,.5,2.8),.04,ST,6);B.kiste((-2.9,.5,2.6),(.6,.05,.6),BL)
r,n=B.fertig('haltestelle');ERG['haltestelle']=ausgabe('haltestelle',r,(5,6,3),(0,0,1.2),n)
# ---- Plakatsäule ----
B=Bau();B.zyl((0,0,1.5),.6,2.6,BE,24);B.zyl((0,0,.12),.7,.24,GR,24);B.zyl((0,0,2.9),.72,.2,GN,24);B.zyl((0,0,3.2),.62,.5,GN,24,.05)
for i,f in enumerate((RO,GE,BL,WS,LA)):a=i*1.2566;B.kiste((.6*math.cos(a),.6*math.sin(a),1.55),(.05,.55,1.5),f,a)
r,n=B.fertig('saeule');ERG['saeule']=ausgabe('saeule',r,(3.4,4,2.6),(0,0,1.5),n)
result={'ordner':ORD,'modelle':ERG}

# Kufenfuchs V10: Bergstation Crap Sogn Gion (nach Fotos, ohne Schriftzüge), Gondel und Sessel als eigene Modelle. 28.12.2026
# In Blender ausführen. Achsen: +Y talwärts (wird im Spiel -z), Z oben. Ergebnis im Ordner dieser Datei: csg.glb, gondel.glb, sessel.glb, je eine .blend und ein Vorschaubild.
# Gondel und Sessel haben den Ursprung an der Klemme am Seil. Die Station steht mit z = 0 auf dem Gelände am Stationspunkt.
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

WS = mat('Putz', '#f1f1ee', .85); GL = mat('Glas', '#1b2a36', .12, .5); BT = mat('Beton', '#9a9ea2', .9); DK = mat('Dunkel', '#2b3036', .6, .4)
HZ = mat('Holz', '#7a5536', .85); SN = mat('Schnee', '#f6f9fc', .95); ST = mat('Stahl', '#8b939b', .4, .8); OR = mat('Orange', '#e2572b', .5); SITZ = mat('Polster', '#20252b', .85)
SCHEIBE = mat('Scheibe', '#9fc4d8', .08, .2, .32)
ERG = {}

# ================= Bergstation =================
B = Bau(); TY = 18.          # Trommel talseitig
B.zyl((0, TY, 1.5), 8.3, 9, BT, 28)                                                   # Sockel
for i in range(6): a = i*math.pi/3; B.kiste((8.35*math.cos(a), TY+8.35*math.sin(a), 1.2), (.5, 2.2, 3.2), DK, a)      # Türen und Nischen im Sockel
for i in range(4):                                                                     # vier Geschosse: Decke, Brüstung, Fensterband mit Sprossen
    z = 6+i*2.9
    B.zyl((0, TY, z+.17), 14.25, .35, WS, 48); B.zyl((0, TY, z+.9), 13.9, 1.1, WS, 48); B.zyl((0, TY, z+2.17), 13.6, 1.45, GL, 48)
    for k in range(48): a = k*math.pi/24; B.kiste((13.72*math.cos(a), TY+13.72*math.sin(a), z+2.17), (.16, .12, 1.45), WS, a)
B.zyl((0, TY, 17.8), 14.6, .5, DK, 48); B.zyl((0, TY, 18.2), 14.75, .4, SN, 48); B.zyl((0, TY, 19.6), 4.2, 2.4, WS, 20); B.zyl((0, TY, 20.95), 4.5, .3, SN, 20)
for k in range(40): a = k*math.pi/20; B.rohr((14.5*math.cos(a), TY+14.5*math.sin(a), 18.4), (14.5*math.cos(a), TY+14.5*math.sin(a), 19.4), .04, ST, 5)   # Dachgeländer
for h in (18.9, 19.4):
    for k in range(40): a = k*math.pi/20; a2 = (k+1)*math.pi/20; B.rohr((14.5*math.cos(a), TY+14.5*math.sin(a), h), (14.5*math.cos(a2), TY+14.5*math.sin(a2), h), .035, ST, 5)
# Antennenmast: Gitter aus vier Stangen, Querringe, Schüsseln
for sx in (-.35, .35):
    for sy in (-.35, .35): B.rohr((sx, TY+sy, 20.8), (sx*.4, TY+sy*.4, 31), .06, ST, 6)
for h in range(22, 31, 2):
    q = .35-(h-20.8)/10.2*.21
    for a, b in (((-q, -q), (q, -q)), ((q, -q), (q, q)), ((q, q), (-q, q)), ((-q, q), (-q, -q))): B.rohr((a[0], TY+a[1], h), (b[0], TY+b[1], h+1), .03, ST, 4)
B.rohr((0, TY, 31), (0, TY, 34), .04, ST, 6)
for h, a in ((24, .4), (26.5, 2.4), (28.5, 4.2)): B.zyl((.9*math.cos(a), TY+.9*math.sin(a), h), .7, .18, WS, 16, .55, 'X')
# Verbindungsbau und langer Trakt bergseits mit Bandfenstern, Attika, Aufbau
B.kiste((0, 3, 3.5), (11, 8, 13), WS); B.kiste((0, 3, 10.2), (11.4, 8.4, .4), SN)
B.kiste((0, -17, 4.5), (17, 44, 13), WS)
for i in range(4):
    z = 1.2+i*2.9
    for sx in (-1, 1):
        B.kiste((sx*8.52, -17, z), (.1, 41, 1.35), GL)
        for k in range(21): B.kiste((sx*8.6, -37+k*2, z), (.14, .16, 1.35), WS)
    B.kiste((0, -39.02, z), (13, .1, 1.35), GL)
B.kiste((0, -17, 11.2), (17.6, 44.6, .5), DK); B.kiste((0, -17, 11.6), (17.8, 44.8, .35), SN)
B.kiste((0, -11, 13.6), (12, 20, 4), WS); B.kiste((0, -11, 13.9), (12.1, 18, 1.3), GL); B.kiste((0, -11, 15.8), (12.6, 20.6, .4), SN)
for k in range(8): B.kiste((0, -24-k*1.7, 12.5), (9, 1.1, .08), DK, 0, .5)                                   # Solarfelder
for x, y in ((-5, -34), (5, -30), (-6, -2)): B.kiste((x, y, 12.6), (1.2, 1.2, 1.8), ST); B.zyl((x, y, 13.7), .35, .5, DK, 10)   # Lüfter und Kamine
# Bahnhalle seitlich: Rahmen aus Stahl, Pultdach, offene Einfahrt talwärts, Seilscheiben
B.kiste((16.5, -4, 4), (14, 24, 10), WS); B.kiste((16.5, 8.05, 4.5), (11, .2, 7), DK); B.kiste((16.5, -4, 9.4), (14.8, 25, .5), DK, 0, 0); B.kiste((16.5, -4, 9.8), (15, 25.2, .35), SN)
for x in (10, 23):
    for y in (-15, -9, -3, 3, 8): B.kiste((x, y, 4), (.4, .4, 10.2), ST)
for sx in (-2.6, 2.6):
    B.kiste((16.5+sx, 11, 7.2), (.5, 7, .7), ST); B.zyl((16.5+sx, 14, 7.2), 1.6, .3, DK, 20, None, 'Z'); B.zyl((16.5+sx, 14, 7.45), 1.75, .08, ST, 20)
B.kiste((16.5, 9.5, 2.2), (11.6, 3.5, .3), BT); B.kiste((9.4, -4, 4.4), (.1, 20, 1.4), GL); B.kiste((23.6, -4, 4.4), (.1, 20, 1.4), GL)
# Sonnenterrasse aus Holz auf der anderen Seite: Geländer, Tische mit Bänken, Schirme, Treppe
B.kiste((-17, 6, .15), (16, 18, .3), HZ)
for x in range(-25, -8, 2):
    for y in (-3, 15): B.kiste((x, y, -1), (.25, .25, 2.2), HZ)
for a, b in (((-25, -3), (-25, 15)), ((-25, 15), (-9, 15)), ((-9, 15), (-9, 9))):
    for h in (.75, 1.25): B.rohr((a[0], a[1], h), (b[0], b[1], h), .04, ST, 5)
    n = int(max(abs(b[0]-a[0]), abs(b[1]-a[1]))/1.5)
    for k in range(n+1): t = k/n; B.rohr((a[0]+(b[0]-a[0])*t, a[1]+(b[1]-a[1])*t, .3), (a[0]+(b[0]-a[0])*t, a[1]+(b[1]-a[1])*t, 1.25), .035, ST, 5)
for i, (x, y) in enumerate(((-22, 0), (-17, 0), (-12, 1), (-22, 6), (-17, 6), (-22, 12), (-16, 12))):
    B.kiste((x, y, 1.05), (1.8, .8, .07), HZ); B.kiste((x, y-.6, .75), (1.8, .3, .06), HZ); B.kiste((x, y+.6, .75), (1.8, .3, .06), HZ)
    for sx in (-.7, .7): B.kiste((x+sx, y, .65), (.08, 1.3, .7), DK)
    if i % 2 == 0: B.rohr((x+1.3, y, .3), (x+1.3, y, 2.9), .035, ST, 5); B.zyl((x+1.3, y, 2.7), 1.5, .7, OR, 12, .05)
for k in range(6): B.kiste((-9+.0, 12-k*.0, 0), (0, 0, 0), HZ)
for k in range(7): B.kiste((-8.2+k*.4, 12, .15-k*.25), (.45, 3, .25), BT)
# Fahnenstangen, Schneehaufen, Pistenwegweiser ohne Schrift
for x in (-6, -4, -2): B.rohr((x, 30, 0), (x, 30, 8), .06, ST, 6); B.kugel((x, 30, 8), .12, ST)
for x, y, r in ((10, 26, 3), (-12, 24, 2.4), (24, 10, 2.8), (-27, -8, 3.2), (12, -40, 3)): B.kugel((x, y, 0), r, SN, (1.4, 1.2, .45))
B.rohr((6, 31, 0), (6, 31, 3), .07, ST, 6)
for h, a in ((2.6, .3), (2.1, -.5), (1.6, 1.9)): B.kiste((6+.7*math.cos(a), 31+.7*math.sin(a), h), (1.3, .08, .35), OR, a)
root, tris = B.fertig('csg'); ERG['csg'] = ausgabe('csg', root, (58, 70, 30), (2, 2, 8), tris)

# ================= Gondel =================
B = Bau()
B.kiste((0, 0, .05), (.34, .9, .3), DK)                                              # Klemme mit Rollen
for y in (-.3, .3): B.zyl((0, y, .2), .14, .12, ST, 12, None, 'X')
B.rohr((0, 0, -.1), (0, -.25, -.7), .07, ST, 8); B.rohr((0, -.25, -.7), (0, 0, -1.35), .07, ST, 8); B.kiste((0, 0, -1.42), (.9, 1.2, .14), ST)
CZ = -2.6                                                                            # Kabinenmitte
B.kiste((0, 0, CZ+1.12), (2.2, 2.55, .18), WS); B.kiste((0, 0, CZ+1.24), (1.8, 2.1, .1), SN)                # Dach
B.kiste((0, 0, CZ-.72), (2.1, 2.45, .7), OR); B.kiste((0, 0, CZ-1.1), (1.9, 2.25, .12), DK)                 # Wanne unten, Boden
B.kiste((0, 0, CZ-.33), (2.14, 2.49, .1), WS)                                                             # Zierleiste
B.kiste((0, 0, CZ+.35), (2.04, 2.39, 1.3), SCHEIBE)                                                       # Glas rundum
for sx in (-1, 1):
    for sy in (-1, 1): B.kiste((sx*1.03, sy*1.2, CZ+.35), (.09, .09, 1.36), DK)                             # Eckpfosten
    B.kiste((sx*1.04, 0, CZ+.35), (.06, .08, 1.36), DK); B.kiste((sx*1.05, 0, CZ-.7), (.03, .05, .66), DK)   # Türteilung
    B.kiste((sx*1.1, .55, CZ-.55), (.12, .9, .5), ST)                                                      # Skiköcher
    for k in range(4): B.kiste((sx*1.17, .25+k*.2, CZ-.3), (.03, .05, .12), DK)
for sy in (-1, 1): B.kiste((0, sy*1.24, CZ-.45), (1.7, .06, .08), ST)                                       # Stossleiste
for sx in (-.75, .75): B.kiste((sx, 0, CZ-.55), (.4, 1.9, .08), SITZ)                                       # Sitzbänke innen
root, tris = B.fertig('gondel'); ERG['gondel'] = ausgabe('gondel', root, (5.5, 5, -1.2), (0, 0, -2.2), tris)

# ================= Sessel (vier Plätze) =================
B = Bau()
B.kiste((0, 0, .05), (.3, .8, .28), DK)
for y in (-.26, .26): B.zyl((0, y, .2), .13, .1, ST, 12, None, 'X')
B.rohr((0, 0, -.1), (0, -.55, -.6), .06, ST, 8); B.rohr((0, -.55, -.6), (0, -.55, -1.5), .06, ST, 8)          # Gehänge nach hinten gekröpft
B.rohr((-1.1, -.55, -1.5), (1.1, -.55, -1.5), .05, ST, 8)
for sx in (-1.1, 1.1): B.rohr((sx, -.55, -1.5), (sx, -.42, -2.3), .045, ST, 8); B.rohr((sx, -.42, -2.3), (sx, .2, -2.36), .045, ST, 8)
B.kiste((0, -.1, -2.3), (2.2, .55, .1), SITZ); B.kiste((0, -.1, -2.37), (2.26, .6, .05), OR)                 # Sitzfläche
B.kiste((0, -.42, -1.95), (2.2, .09, .7), SITZ, 0, -.15); B.kiste((0, -.48, -1.95), (2.26, .04, .76), OR, 0, -.15)   # Lehne
for k in (-.55, 0, .55): B.kiste((k, -.1, -2.24), (.03, .5, .03), DK)                                       # Platzteilung
# Schliessbügel unten vor dem Bauch, daran die Fussraste
for sx in (-1.12, 1.12): B.rohr((sx, -.5, -1.55), (sx, .32, -1.78), .03, ST, 6)
B.rohr((-1.12, .32, -1.78), (1.12, .32, -1.78), .035, ST, 8)
for sx in (-.55, .55): B.rohr((sx, .32, -1.78), (sx, .42, -2.95), .028, ST, 6); B.rohr((sx-.4, .42, -2.95), (sx+.4, .42, -2.95), .03, ST, 6)
root, tris = B.fertig('sessel'); ERG['sessel'] = ausgabe('sessel', root, (4.5, 4.5, -.8), (0, 0, -1.6), tris)
result = {'ordner': ORD, 'modelle': ERG}

# Kufenfuchs V10: Motocross-Töff «Kiesfuchs», eigenes Modell ohne Marke und Schriftzug. 28.12.2026
# Proportionen: Benzin nach Art einer üblichen 250er-Crossmaschine, Elektro (ELEKTRO=1) nach Art heutiger Elektro-Crosser mit Akkugehäuse im Rahmen (Wunsch Nero 28.12., 12:24)
# In Blender ausführen. Achsen in Blender: +Y vorn, Z oben. Ergebnis: toeff.blend, toeff.glb, toeff-vorschau.png im Ordner dieser Datei.
# Knoten im Export: Toeff > Rahmen, RadH, Gabel > RadV. Gabel hat den Ursprung am Lenkkopf, die Räder an der Achse.
import bpy, bmesh, math, os
from mathutils import Vector, Matrix

ELEKTRO = globals().get('ELEKTRO', 0); NAME = 'toeff-e' if ELEKTRO else 'toeff'
ORD = os.path.dirname(os.path.abspath(globals().get('PFAD', bpy.data.filepath or __file__)))

for o in list(bpy.data.objects): bpy.data.objects.remove(o, do_unlink=True)
for m in list(bpy.data.meshes): bpy.data.meshes.remove(m)
for m in list(bpy.data.materials): bpy.data.materials.remove(m)

def mat(n, f, rau=.6, met=0.):
    m = bpy.data.materials.new(n); m.use_nodes = True
    b = m.node_tree.nodes.get('Principled BSDF')
    c = [int(f[i:i+2], 16)/255 for i in (1, 3, 5)]
    c = [x/12.92 if x <= .04045 else ((x+.055)/1.055)**2.4 for x in c]
    b.inputs['Base Color'].default_value = (*c, 1); b.inputs['Roughness'].default_value = rau; b.inputs['Metallic'].default_value = met
    m.diffuse_color = (*c, 1)
    return m

ROT = mat('Plastik', '#eceae4' if ELEKTRO else '#e2572b', .42)        # Benzin: Kufenfuchs-Orange, Elektro: hell
WEISS = mat('Tafel', '#f2efe6', .5)
SITZ = mat('Sitz', '#191d24', .85)
GUMMI = mat('Gummi', '#15171a', .95)
ALU = mat('Alu', '#b9c0c8', .35, .85)
STAHL = mat('Stahl', '#6d747c', .4, .9)
MOTOR = mat('Motor', '#3a3f46', .55, .6)
GOLD = mat('Gabelrohr', '#c9a23a', .3, .9)
PETROL = mat('Petrol', '#0f8f8a', .45)
if ELEKTRO: WEISS = mat('TafelE', '#20262d', .5)

TEILE = {'Rahmen': [], 'Gabel': [], 'RadV': [], 'RadH': []}

def neu(name, bm, m, grp, glatt=True):
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    o = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(o)
    me.materials.append(m)
    for p in me.polygons: p.use_smooth = glatt
    TEILE[grp].append(o); return o

def rohr(p0, p1, r, m, grp, seg=8, r2=None, name='Rohr'):
    p0, p1 = Vector(p0), Vector(p1); d = p1-p0
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, segments=seg, radius1=r, radius2=r if r2 is None else r2, depth=d.length)
    q = Vector((0, 0, 1)).rotation_difference(d.normalized()).to_matrix().to_4x4()
    bmesh.ops.transform(bm, matrix=Matrix.Translation((p0+p1)/2) @ q, verts=bm.verts)
    return neu(name, bm, m, grp)

def zug(pts, r, m, grp, seg=8):
    for a, b in zip(pts, pts[1:]): rohr(a, b, r, m, grp, seg)
    for p in pts[1:-1]:
        bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=seg, v_segments=4, radius=r)
        bmesh.ops.translate(bm, vec=Vector(p), verts=bm.verts); neu('Knie', bm, m, grp)

def huelle(pts, m, grp, spiegel=True, fase=.008, name='Form'):
    P = list(pts)
    if spiegel: P += [(-x, y, z) for x, y, z in pts if abs(x) > 1e-6]
    bm = bmesh.new()
    for p in P: bm.verts.new(p)
    bmesh.ops.convex_hull(bm, input=bm.verts)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    o = neu(name, bm, m, grp, glatt=False)
    if fase:
        b = o.modifiers.new('Fase', 'BEVEL'); b.width = fase; b.segments = 2; b.limit_method = 'ANGLE'; b.angle_limit = math.radians(25)
        for p in o.data.polygons: p.use_smooth = True
        w = o.modifiers.new('Normalen', 'WEIGHTED_NORMAL'); w.keep_sharp = True
    return o

def seite(pts, dicke, s, m, grp, name='Seite', fase=.006):
    # Platte auf einer Seite: Aussenpunkte (x positiv), nach innen um dicke versetzt
    P = [(s*x, y, z) for x, y, z in pts] + [(s*(x-dicke), y, z) for x, y, z in pts]
    return huelle(P, m, grp, spiegel=False, fase=fase, name=name)

def ring(c, R, r, m, grp, us=28, vs=8, name='Ring', sx=1.):
    bm = bmesh.new()
    # Torus um die X-Achse
    for i in range(us):
        a = 2*math.pi*i/us
        for k in range(vs):
            b = 2*math.pi*k/vs
            rr = R + r*math.cos(b)
            bm.verts.new((r*math.sin(b)*sx, rr*math.cos(a), rr*math.sin(a)))
    bm.verts.ensure_lookup_table()
    for i in range(us):
        for k in range(vs):
            a = i*vs+k; b = i*vs+(k+1) % vs; c2 = ((i+1) % us)*vs+(k+1) % vs; d = ((i+1) % us)*vs+k
            bm.faces.new((bm.verts[a], bm.verts[b], bm.verts[c2], bm.verts[d]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bmesh.ops.translate(bm, vec=Vector(c), verts=bm.verts)
    return neu(name, bm, m, grp)

def scheibe(c, r, dicke, m, grp, seg=20, name='Scheibe'):
    return rohr((c[0]-dicke/2, c[1], c[2]), (c[0]+dicke/2, c[1], c[2]), r, m, grp, seg, name=name)

def rad(grp, c, R, t, breit, bremse):
    c = Vector(c)
    ring(c, R-t, t, GUMMI, grp, 32, 10, 'Reifen', sx=breit)                       # Reifen
    n = 30                                                                         # Stollen
    for i in range(n):
        a = 2*math.pi*i/n
        for sx in ((-.6, .6) if i % 2 else (-.25, .25, 0)):
            if sx == 0: continue
            bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1)
            bmesh.ops.scale(bm, vec=(t*breit*.42, .03, .022), verts=bm.verts)
            bmesh.ops.translate(bm, vec=(sx*t*breit, 0, R-.004-.012*abs(sx)), verts=bm.verts)
            bmesh.ops.rotate(bm, cent=(0, 0, 0), matrix=Matrix.Rotation(a, 3, 'X'), verts=bm.verts)
            bmesh.ops.translate(bm, vec=c, verts=bm.verts); neu('Stolle', bm, GUMMI, grp, glatt=False)
    rf = R-2*t+.012
    ring(c, rf, .017, MOTOR, grp, 28, 6, 'Felge', sx=1.5)
    scheibe(c, .034, .13, ALU, grp, 12, 'Nabe')
    for i in range(18):                                                             # Speichen
        a = 2*math.pi*i/18; s = 1 if i % 2 else -1
        p0 = c+Vector((s*.05, .03*math.cos(a+.5*s), .03*math.sin(a+.5*s))); p1 = c+Vector((0, rf*math.cos(a), rf*math.sin(a)))
        rohr(p0, p1, .0035, ALU, grp, 4, name='Speiche')
    scheibe(c+Vector((bremse*.062, 0, 0)), .115 if bremse < 0 else .1, .005, STAHL, grp, 20, 'Bremsscheibe')

# ---------- Masse ----------
AH = Vector((0, -.72, .33)); AV = Vector((0, .76, .345))        # Achsen hinten, vorn
gab = Vector((0, -math.sin(math.radians(27)), math.cos(math.radians(27))))   # Gabelrichtung nach oben
LK = AV+gab*.60                                                    # untere Gabelbrücke = Drehpunkt
OB = AV+gab*.80                                                    # obere Gabelbrücke

# ---------- Räder ----------
rad('RadV', AV, .345, .05, 1.0, -1)
rad('RadH', AH, .33, .062, 1.12, 1)
scheibe(AH+Vector((-.075, 0, 0)), .12, .006, STAHL, 'RadH', 24, 'Kettenrad')

# ---------- Gabel, Lenker, Schutzblech vorn ----------
for s in (-1, 1):
    x = s*.098
    rohr(AV+Vector((x, 0, 0))-gab*.02, AV+Vector((x, 0, 0))+gab*.42, .03, ALU, 'Gabel', 10, name='Tauchrohr')
    rohr(AV+Vector((x, 0, 0))+gab*.40, AV+Vector((x, 0, 0))+gab*.84, .024, GOLD, 'Gabel', 10, name='Standrohr')
    # Gabelschützer
    huelle([(x+s*.012, AV.y+.035+gab.y*t, AV.z+gab.z*t+.0) for t in (.02, .40)]+[(x-s*.03, AV.y+.04+gab.y*t, AV.z+gab.z*t) for t in (.02, .40)]+[(x+s*.035, AV.y-.005+gab.y*t, AV.z+gab.z*t) for t in (.04, .38)], ROT, 'Gabel', spiegel=False, fase=.004, name='Gabelschutz')
    rohr(AV+Vector((x-s*.02, 0, 0)), AV+Vector((x+s*.015, 0, 0)), .03, STAHL, 'Gabel', 8, name='Achsklemme')
for p, h in ((LK, .035), (OB, .028)):
    huelle([(.125, p.y+dy, p.z+dz) for dy, dz in ((-.045, -h), (.045, -h), (.045, h), (-.045, h))]+[(0, p.y-.075, p.z-h), (0, p.y-.075, p.z+h)], MOTOR, 'Gabel', fase=.004, name='Gabelbruecke')
rohr(AV+Vector((-.13, 0, 0)), AV+Vector((.13, 0, 0)), .012, STAHL, 'Gabel', 8, name='Achse')
# Lenker: Klemme, geschwungenes Rohr, Strebe mit Polster, Griffe
LE = OB+Vector((0, -.02, .06))
zug([(-.40, LE.y-.07, LE.z+.085), (-.30, LE.y-.045, LE.z+.08), (-.13, LE.y, LE.z), (.13, LE.y, LE.z), (.30, LE.y-.045, LE.z+.08), (.40, LE.y-.07, LE.z+.085)], .0125, ALU, 'Gabel')
for s in (-1, 1):
    rohr((s*.405, LE.y-.071, LE.z+.085), (s*.285, LE.y-.041, LE.z+.079), .018, GUMMI, 'Gabel', 10, name='Griff')
    rohr((s*.05, OB.y, OB.z), (s*.05, LE.y, LE.z+.01), .017, MOTOR, 'Gabel', 8, name='Lenkerklemme')
    rohr((s*.27, LE.y-.02, LE.z+.07), (s*.19, LE.y+.05, LE.z+.06), .006, STAHL, 'Gabel', 6, name='Hebel')
rohr((-.14, LE.y-.01, LE.z+.065), (.14, LE.y-.01, LE.z+.065), .028, PETROL, 'Gabel', 10, name='Lenkerpolster')
# Schutzblech vorn: hoch angesetzt, lang nach vorn
huelle([(.062, LK.y-.10, LK.z-.045), (.078, LK.y+.08, LK.z-.03), (.082, LK.y+.34, LK.z-.045), (.05, LK.y+.60, LK.z-.13),
        (0, LK.y-.10, LK.z-.02), (0, LK.y+.08, LK.z+.0), (0, LK.y+.34, LK.z-.012), (0, LK.y+.62, LK.z-.105),
        (.07, LK.y+.08, LK.z-.05), (.07, LK.y+.34, LK.z-.065)], ROT, 'Gabel', fase=.006, name='SchutzblechV')
# Starttafel vorn
huelle([(.105, OB.y+.085, OB.z+.07), (.125, LK.y+.095, LK.z+.05), (.075, LK.y+.10, LK.z-.03), (.07, OB.y+.07, OB.z+.105),
        (.105, OB.y+.065, OB.z+.07), (.12, LK.y+.075, LK.z+.05), (.07, LK.y+.08, LK.z-.03)], WEISS, 'Gabel', fase=.006, name='TafelV')

# ---------- Rahmen ----------
SK = Vector((0, .345, .93))                                         # Lenkkopf Mitte
rohr(LK+Vector((0, -.075, 0))-gab*.06, OB+Vector((0, -.075, 0))+gab*.03, .034, STAHL, 'Rahmen', 10, name='Lenkkopf')
PIV = (.10, -.16, .44)
for s in (-1, 1):
    zug([(s*.03, .30, .97), (s*.095, .02, .88), (s*.10, -.12, .80), (s*PIV[0], PIV[1], PIV[2]), (s*.085, -.12, .27), (s*.085, .20, .265), (s*.03, .30, .40)], .022, STAHL, 'Rahmen')
    zug([(s*.095, -.08, .86), (s*.085, -.62, .945)], .013, ALU, 'Rahmen')                 # Heck oben
    zug([(s*.10, -.15, .58), (s*.085, -.56, .925)], .011, ALU, 'Rahmen')                  # Heck unten
    # Schwinge
    huelle([(s*.085, -.16, .475), (s*.085, -.16, .41), (s*.125, -.16, .475), (s*.125, -.16, .41), (s*.10, -.74, .355), (s*.10, -.74, .305), (s*.13, -.74, .355), (s*.13, -.74, .305)], ALU, 'Rahmen', spiegel=False, fase=.006, name='Schwinge')
    rohr((s*.115, -.10, .385), (s*.255, -.10, .385), .016, STAHL, 'Rahmen', 8, name='Raste')
    huelle([(s*.20, -.135, .40), (s*.26, -.135, .40), (s*.26, -.065, .40), (s*.20, -.065, .40), (s*.20, -.135, .385), (s*.26, -.065, .385)], STAHL, 'Rahmen', spiegel=False, fase=0, name='Rastenplatte')
zug([(0, .31, .86), (0, .30, .40)], .026, STAHL, 'Rahmen')                              # Unterzug
rohr((-.14, -.16, .44), (.14, -.16, .44), .02, STAHL, 'Rahmen', 8, name='Schwingenachse')
rohr((-.14, AH.y, AH.z), (.14, AH.y, AH.z), .012, STAHL, 'Rahmen', 8, name='AchseH')
# Federbein
rohr((0, -.19, .82), (0, -.25, .43), .022, STAHL, 'Rahmen', 8, name='Daempfer')
for i in range(7):
    t = .12+i*.11; p = Vector((0, -.19, .82)).lerp(Vector((0, -.25, .43)), t)
    rohr(p-Vector((0, -.003, .012)), p+Vector((0, -.003, .012)), .043, WEISS, 'Rahmen', 10, name='Feder')
# Kette
for z0, z1 in ((.475, .445), (.40, .215+.0)):
    rohr((-.078, -.14, z0), (-.078, AH.y, AH.z+(.118 if z0 > .45 else -.118)), .009, MOTOR, 'Rahmen', 4, name='Kette')

# ---------- Antrieb ----------
if not ELEKTRO:
    # ---------- Motor ----------
    huelle([(.105, -.15, .31), (.105, .19, .295), (.115, .21, .47), (.11, -.15, .50), (.09, .02, .56), (.085, .21, .33)], MOTOR, 'Rahmen', fase=.01, name='Motorblock')
    zr = Vector((0, .095, .53)); zo = Vector((0, .165, .75))
    rohr(zr, zo, .07, ALU, 'Rahmen', 12, name='Zylinder')
    for i in range(5):
        p = zr.lerp(zo, .18+i*.16); d = (zo-zr).normalized()*.008
        rohr(p-d, p+d, .088, ALU, 'Rahmen', 12, name='Rippe')
    huelle([(.075, .11, .735), (.075, .23, .775), (.06, .25, .83), (.06, .11, .82)], MOTOR, 'Rahmen', fase=.008, name='Zylinderkopf')
    scheibe((.118, .03, .41), .092, .03, ALU, 'Rahmen', 18, 'Kupplungsdeckel')
    scheibe((-.118, .0, .40), .075, .03, ALU, 'Rahmen', 18, 'Zuenddeckel')
    scheibe((-.09, -.14, .46), .04, .012, STAHL, 'Rahmen', 12, 'Ritzel')
    huelle([(.09, .25, .30), (.09, -.12, .245), (.07, .31, .42), (.06, .05, .235)], ALU, 'Rahmen', fase=.006, name='Motorschutz')
    # Kühler hinter den Flügeln
    for s in (-1, 1):
        huelle([(s*.105, .20, .62), (s*.105, .20, .86), (s*.17, .20, .86), (s*.17, .20, .62), (s*.105, .245, .62), (s*.17, .245, .86), (s*.105, .245, .86), (s*.17, .245, .62)], MOTOR, 'Rahmen', spiegel=False, fase=.004, name='Kuehler')
    # Auspuff: Krümmer nach vorn, Bogen rechts zurück, Schalldämpfer am Heck
    zug([(.03, .225, .77), (.05, .335, .70), (.11, .345, .58), (.15, .22, .50), (.165, -.02, .52), (.175, -.22, .60), (.178, -.36, .70)], .024, STAHL, 'Rahmen', 8)
    rohr((.178, -.34, .69), (.185, -.80, .865), .052, ALU, 'Rahmen', 12, name='Schalldaempfer')
    rohr((.185, -.80, .865), (.186, -.84, .88), .03, MOTOR, 'Rahmen', 10, name='Endrohr')

else:
    # Elektro: grosses Akkugehäuse im Rahmendreieck mit Kühlrippen, Motor vor der Schwingenachse, kein Auspuff, kein Kühler
    huelle([(.118, -.13, .31), (.118, .22, .30), (.125, .27, .80), (.12, .02, .84), (.118, -.13, .62), (.10, .29, .45)], MOTOR, 'Rahmen', fase=.012, name='Akku')
    for i in range(6):
        z = .36+i*.075
        for s in (-1, 1):
            huelle([(s*.118, -.10+.012*i, z), (s*.118, .21+.008*i, z), (s*.134, -.09+.012*i, z+.012), (s*.134, .20+.008*i, z+.012), (s*.118, -.10+.012*i, z+.026), (s*.118, .21+.008*i, z+.026)], ALU, 'Rahmen', spiegel=False, fase=0, name='Rippe')
    scheibe((0, -.06, .40), .105, .27, ALU, 'Rahmen', 20, 'Motor')
    scheibe((.14, -.06, .40), .07, .02, PETROL, 'Rahmen', 16, 'Motordeckel')
    scheibe((-.09, -.14, .46), .04, .012, STAHL, 'Rahmen', 12, 'Ritzel')
    huelle([(.09, .25, .30), (.09, -.12, .245), (.07, .31, .42), (.06, .05, .235)], MOTOR, 'Rahmen', fase=.006, name='Motorschutz')
    huelle([(.06, .26, .86), (.06, .10, .90), (.05, .30, .80)], MOTOR, 'Rahmen', fase=.006, name='Steuerung')

# ---------- Verkleidung ----------
# Tank mit Flügeln
huelle([(0, .30, 1.0), (0, .03, .962), (.10, .27, .95), (.135, .12, .915), (.11, -.02, .925), (.15, .16, .80), (.13, -.03, .76), (.10, .30, .84)], ROT, 'Rahmen', fase=.012, name='Tank')
if not ELEKTRO: rohr((0, .20, .985), (0, .20, 1.015), .035, MOTOR, 'Rahmen', 12, name='Tankdeckel')
for s in (-1, 1):
    seite([(.155, .10, .915), (.215, .34, .86), (.225, .455, .66), (.20, .40, .57), (.165, .17, .60), (.15, -.02, .74)], .035, s, ROT, 'Rahmen', 'Fluegel')
    seite([(.228, .43, .70), (.222, .37, .83), (.20, .20, .86), (.205, .25, .70)], .012, s, PETROL, 'Rahmen', 'Streifen', fase=.003)
    # Seitentafel
    seite([(.15, -.10, .905), (.165, -.50, .925), (.155, -.60, .74), (.14, -.26, .60), (.135, -.08, .70)], .03, s, WEISS, 'Rahmen', 'TafelS')
# Sitzbank: lang und flach, hinten leicht hoch
huelle([(0, .12, .985), (.065, .10, .965), (0, -.20, .955), (.095, -.20, .935), (0, -.56, .99), (.085, -.56, .97), (.07, .10, .92), (.095, -.2, .89), (.085, -.56, .93)], SITZ, 'Rahmen', fase=.012, name='Sitz')
# Schutzblech hinten
huelle([(.088, -.52, .945), (.082, -.80, 1.0), (.05, -1.03, 1.07), (0, -.52, .965), (0, -.80, 1.025), (0, -1.04, 1.085), (.08, -.52, .915), (.072, -.82, .97), (.045, -1.02, 1.055)], ROT, 'Rahmen', fase=.006, name='SchutzblechH')

# ---------- zusammenfügen ----------
def fuege(grp, ursprung):
    obs = TEILE[grp]; dg = bpy.context.evaluated_depsgraph_get()
    bm = bmesh.new(); mats = []
    for o in obs:
        me = bpy.data.meshes.new_from_object(o.evaluated_get(dg)); m = o.data.materials[0]
        if m not in mats: mats.append(m)
        k = mats.index(m)
        for p in me.polygons: p.material_index = k
        me.transform(o.matrix_world); bm.from_mesh(me);
        # Material-Index beim Einfügen behalten
        bm.faces.ensure_lookup_table()
        for f in bm.faces[len(bm.faces)-len(me.polygons):]: f.material_index = k
        bpy.data.meshes.remove(me)
    bmesh.ops.triangulate(bm, faces=bm.faces)
    bmesh.ops.translate(bm, vec=-Vector(ursprung), verts=bm.verts)
    me = bpy.data.meshes.new(grp); bm.to_mesh(me); bm.free()
    for m in mats: me.materials.append(m)
    for o in obs: bpy.data.objects.remove(o, do_unlink=True)
    o = bpy.data.objects.new(grp, me); bpy.context.scene.collection.objects.link(o); o.location = ursprung
    return o

# Normalen: glatt, mit Kanten ab 40 Grad
def kanten(o):
    for p in o.data.polygons: p.use_smooth = True
    try: o.data.set_sharp_from_angle(angle=math.radians(40))
    except Exception: pass

root = bpy.data.objects.new('Toeff', None); bpy.context.scene.collection.objects.link(root)
O = {g: fuege(g, u) for g, u in (('Rahmen', (0, 0, 0)), ('Gabel', tuple(LK+Vector((0, -.075, 0)))), ('RadV', tuple(AV)), ('RadH', tuple(AH)))}
for o in O.values(): kanten(o)
O['Rahmen'].parent = root; O['RadH'].parent = root; O['Gabel'].parent = root
O['RadV'].parent = O['Gabel']; O['RadV'].location = AV-O['Gabel'].location

tris = sum(len(o.data.polygons) for o in O.values())

# ---------- Vorschau ----------
sc = bpy.context.scene
cam = bpy.data.cameras.new('Kamera'); co = bpy.data.objects.new('Kamera', cam); sc.collection.objects.link(co)
co.location = (2.6, 1.5, 1.25); zi = Vector((0, 0, .55)); co.rotation_euler = (zi-co.location).to_track_quat('-Z', 'Y').to_euler(); cam.lens = 55; sc.camera = co
for n, l, e in (('Sonne', (3, 2, 5), 4.), ('Auf', (-3, -1, 2), 1.5)):
    li = bpy.data.lights.new(n, 'SUN'); li.energy = e; lo = bpy.data.objects.new(n, li); sc.collection.objects.link(lo); lo.rotation_euler = (zi-Vector(l)).to_track_quat('-Z', 'Y').to_euler()
bm = bmesh.new(); bmesh.ops.create_grid(bm, x_segments=1, y_segments=1, size=6); bo = bpy.data.meshes.new('Boden'); bm.to_mesh(bo); bm.free()
bod = bpy.data.objects.new('Boden', bo); sc.collection.objects.link(bod); bo.materials.append(mat('Boden', '#cfc8b8', .9))
if sc.world is None: sc.world = bpy.data.worlds.new('Welt')
sc.world.use_nodes = True; sc.world.node_tree.nodes['Background'].inputs[0].default_value = (.75, .82, .9, 1)
sc.render.resolution_x = 1100; sc.render.resolution_y = 700
for e in ('BLENDER_EEVEE', 'BLENDER_EEVEE_NEXT', 'BLENDER_WORKBENCH'):
    try: sc.render.engine = e; break
    except Exception: pass
sc.render.image_settings.file_format = 'PNG'
bilder = []
for n, p in ((NAME+'-vorschau.png', (2.6, 1.5, 1.25)), (NAME+'-vorschau-links.png', (-2.4, -1.9, 1.0))):
    co.location = p; co.rotation_euler = (zi-co.location).to_track_quat('-Z', 'Y').to_euler()
    sc.render.filepath = os.path.join(ORD, n); bpy.ops.render.render(write_still=True); bilder.append(n)

bpy.ops.wm.save_as_mainfile(filepath=os.path.join(ORD, NAME+'.blend'))
# Export ohne Boden, Kamera und Licht
for o in bpy.data.objects: o.select_set(o is root or o in O.values())
bpy.ops.export_scene.gltf(filepath=os.path.join(ORD, NAME+'.glb'), export_format='GLB', use_selection=True, export_apply=True, export_yup=True, export_cameras=False, export_lights=False)
result = {'ordner': ORD, 'dreiecke': tris, 'glb_kb': round(os.path.getsize(os.path.join(ORD, NAME+'.glb'))/1024), 'bilder': bilder, 'engine': sc.render.engine,
          'achsen': {'vorn': tuple(AV), 'hinten': tuple(AH), 'lenkkopf': tuple(O['Gabel'].location)}}

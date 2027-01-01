# Icônes 3D de l'Univers créatif (Blender 4.5, Cycles) : une petite planète par création, fond transparent.
# blender -b --factory-startup -t 4 -P icones3d.py -- <dossier absolu> <taille px> <échantillons> <id,id,… ou tout>
# Ajouter une création : écrire une fonction décorée par @icone('id', couleur1, couleur2, couleur anneau).
import bpy, bmesh, sys, math, os, random
from mathutils import Vector, Matrix
A = sys.argv[sys.argv.index('--') + 1:]
OUT, PX, SPP, IDS = A[0], int(A[1]), int(A[2]), A[3]
ICONES, MATS, PARENT = {}, {}, None
PI = math.pi

def lin(h, k=1):
    h = h.lstrip('#'); c = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
    return tuple((x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4) * k for x in c) + (1,)
def mat(c, r=.42, metal=0, emi=0, coat=.25, alpha=1):
    k = (c, r, metal, emi, coat, alpha)
    if k not in MATS:
        m = bpy.data.materials.new('m'); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF'].inputs
        b['Base Color'].default_value = lin(c); b['Roughness'].default_value = r; b['Metallic'].default_value = metal
        b['Coat Weight'].default_value = coat; b['Coat Roughness'].default_value = .12; b['Alpha'].default_value = alpha
        if emi: b['Emission Color'].default_value = lin(c); b['Emission Strength'].default_value = emi
        MATS[k] = m
    return MATS[k]
OR = lambda: mat('#ffc24a', .22, .85)
def pose(o, m, lisse=True):
    if m: o.data.materials.clear(); o.data.materials.append(m)
    if o.type == 'MESH':
        for p in o.data.polygons: p.use_smooth = lisse
    if PARENT: o.parent = PARENT
    return o
def maille(f, loc, rot, m, bev=0, seg=4, lisse=True):
    b = bmesh.new(); f(b); bmesh.ops.recalc_face_normals(b, faces=b.faces); me = bpy.data.meshes.new('o'); b.to_mesh(me); b.free()
    o = bpy.data.objects.new('o', me); o.location = loc; o.rotation_euler = rot; bpy.context.scene.collection.objects.link(o)
    if bev:
        d = o.modifiers.new('b', 'BEVEL'); d.width = bev; d.segments = seg; d.limit_method = 'ANGLE'; d.angle_limit = .6; d.harden_normals = True
    return pose(o, m, lisse)
def bloc(x, y, z, sx, sy, sz, m, bev=.03, rot=(0, 0, 0)):          # centre, tailles
    def f(b): bmesh.ops.create_cube(b, size=1); bmesh.ops.scale(b, vec=(sx, sy, sz), verts=b.verts)
    return maille(f, (x, y, z), rot, m, min(bev, .48 * min(sx, sy, sz)))
def cyl(x, y, z, r, h, m, r2=None, bev=.02, rot=(0, 0, 0), v=48):  # centre
    return maille(lambda b: bmesh.ops.create_cone(b, cap_ends=True, segments=v, radius1=r, radius2=r if r2 is None else r2, depth=h), (x, y, z), rot, m, min(bev, h * .45, r * .45))
def bille(x, y, z, r, m, e=(1, 1, 1), rot=(0, 0, 0)):
    o = maille(lambda b: bmesh.ops.create_uvsphere(b, u_segments=40, v_segments=24, radius=r), (x, y, z), rot, m); o.scale = e; return o
def tore(x, y, z, R, r, m, rot=(0, 0, 0), e=(1, 1, 1)):
    bpy.ops.mesh.primitive_torus_add(major_radius=R, minor_radius=r, major_segments=96, minor_segments=16, location=(x, y, z), rotation=rot)
    o = bpy.context.object; o.scale = e; return pose(o, m)
def tour(x, y, z, prof, m, v=56, rot=(0, 0, 0)):                   # objet tourné, profil [(rayon, hauteur)…]
    vs, fs = [], []
    for r, h in prof: vs += [(r * math.cos(i * math.tau / v), r * math.sin(i * math.tau / v), h) for i in range(v)]
    for j in range(len(prof) - 1): fs += [(j * v + i, j * v + (i + 1) % v, (j + 1) * v + (i + 1) % v, (j + 1) * v + i) for i in range(v)]
    me = bpy.data.meshes.new('t'); me.from_pydata(vs, [], fs); o = bpy.data.objects.new('t', me); o.location = (x, y, z); o.rotation_euler = rot
    bpy.context.scene.collection.objects.link(o); s = o.modifiers.new('s', 'SUBSURF'); s.levels = s.render_levels = 2; return pose(o, m)
def plaque(pts, ep, m, loc=(0, 0, 0), rot=(0, 0, 0), bev=.02):     # contour (x, z) épaissi selon y
    def f(b):
        g = b.faces.new([b.verts.new((x, -ep / 2, z)) for x, z in pts]); r = bmesh.ops.extrude_face_region(b, geom=[g])
        bmesh.ops.translate(b, vec=(0, ep, 0), verts=[q for q in r['geom'] if isinstance(q, bmesh.types.BMVert)])
    return maille(f, loc, rot, m, bev)
def fil(pts, r, m, cyc=False, rayons=None):
    c = bpy.data.curves.new('f', 'CURVE'); c.dimensions = '3D'; c.bevel_depth = r; c.bevel_resolution = 6; c.resolution_u = 16; c.use_fill_caps = True
    s = c.splines.new('BEZIER'); s.bezier_points.add(len(pts) - 1); s.use_cyclic_u = cyc
    for i, (p, q) in enumerate(zip(s.bezier_points, pts)): p.co = q; p.handle_left_type = p.handle_right_type = 'AUTO'; p.radius = rayons[i] if rayons else 1
    o = bpy.data.objects.new('f', c); bpy.context.scene.collection.objects.link(o); return pose(o, m)
def texte(t, x, y, z, h, m, ep=.12, bev=.035, rot=(0, 0, 0), police='seguibl.ttf'):
    c = bpy.data.curves.new('tx', 'FONT'); c.body = t; c.size = h; c.extrude = ep; c.bevel_depth = bev; c.bevel_resolution = 5; c.align_x = 'CENTER'; c.align_y = 'CENTER'
    c.font = bpy.data.fonts.load('C:/Windows/Fonts/' + police, check_existing=True)
    o = bpy.data.objects.new('tx', c); o.location = (x, y, z); o.rotation_euler = (PI / 2 + rot[0], rot[1], rot[2]); bpy.context.scene.collection.objects.link(o); return pose(o, m)
def arrondi(w, h, r, n=8):                                          # rectangle arrondi centré (x, z)
    p = []
    for cx, cz, a in ((w / 2 - r, h / 2 - r, 0), (-w / 2 + r, h / 2 - r, 90), (-w / 2 + r, -h / 2 + r, 180), (w / 2 - r, -h / 2 + r, 270)):
        p += [(cx + r * math.cos(math.radians(a + 90 * i / n)), cz + r * math.sin(math.radians(a + 90 * i / n))) for i in range(n + 1)]
    return p
def etoile(R, r=.45, n=5): return [((R if i % 2 == 0 else R * r) * math.sin(i * PI / n), (R if i % 2 == 0 else R * r) * math.cos(i * PI / n)) for i in range(2 * n)]

C = Vector((0, 0, -.62)); RP = 1.0                                  # planète
def sur(az, el, f, e=1.0, tourne=0, enfonce=.02):                   # pose un décor sur la planète : az 0 = face à nous, el 90 = sommet
    global PARENT
    a, l = math.radians(az), math.radians(el); n = Vector((math.sin(a) * math.cos(l), -math.cos(a) * math.cos(l), math.sin(l)))
    k = bpy.data.objects.new('g', None); bpy.context.scene.collection.objects.link(k)
    q = Vector((0, 0, 1)).rotation_difference(n).to_matrix().to_4x4()
    k.matrix_world = Matrix.Translation(C + n * (RP - enfonce)) @ q @ Matrix.Rotation(math.radians(tourne), 4, 'Z') @ Matrix.Scale(e, 4)
    v, PARENT = PARENT, k; f(); PARENT = v
def flotte(x, y, z, f, e=1.0, rot=(0, 0, 0)):                       # groupe libre
    global PARENT
    k = bpy.data.objects.new('g', None); bpy.context.scene.collection.objects.link(k); k.parent = PARENT; k.location = (x, y, z); k.rotation_euler = rot; k.scale = (e,) * 3
    v, PARENT = PARENT, k; f(); PARENT = v
def planete(c1, c2, style='taches'):
    o = bille(C.x, C.y, C.z, RP, None); s = o.modifiers.new('s', 'SUBSURF'); s.levels = s.render_levels = 2
    m = bpy.data.materials.new('p'); m.use_nodes = True; n = m.node_tree.nodes; l = m.node_tree.links; b = n['Principled BSDF']
    tc = n.new('ShaderNodeTexCoord'); mp = n.new('ShaderNodeMapping'); ns = n.new('ShaderNodeTexNoise'); cr = n.new('ShaderNodeValToRGB')
    l.new(tc.outputs['Object'], mp.inputs[0]); l.new(mp.outputs[0], ns.inputs['Vector'])
    mp.inputs['Scale'].default_value = (.5, .5, 3.2) if style == 'bandes' else (1, 1, 1); mp.inputs['Rotation'].default_value = (.25, .28, 0)
    ns.inputs['Scale'].default_value = 1.7; ns.inputs['Detail'].default_value = 1.5
    e = cr.color_ramp.elements; e[0].position = .47; e[0].color = lin(c2); e[1].position = .5; e[1].color = lin(c1)
    l.new(ns.outputs['Fac'], cr.inputs[0]); l.new(cr.outputs[0], b.inputs['Base Color'])
    bp = n.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = .5; bp.inputs['Distance'].default_value = .05; l.new(cr.outputs[0], bp.inputs['Height']); l.new(bp.outputs[0], b.inputs['Normal'])
    b.inputs['Roughness'].default_value = .5; b.inputs['Coat Weight'].default_value = .25
    o.data.materials.append(m)
def anneau(c, R=1.52, inc=(.30, -.27)):
    for r, w in ((R, .085), (R - .16, .035)):
        o = tore(C.x, C.y, C.z + .02, r, w, mat(c, .35, 0, .12), (inc[0], inc[1], 0)); o.scale = (1, 1, .22)

# ---- petits décors
def sapin(c='#2f9e6e'):
    cyl(0, 0, .1, .05, .2, mat('#8a5a3a'))
    for i, (r, z) in enumerate(((.24, .28), (.19, .46), (.13, .62))): cyl(0, 0, z, r, .26, mat(c), .02, .02)
def buisson(c='#58b368'):
    for x, y, r in ((0, 0, .16), (.15, .02, .11), (-.14, .03, .12)): bille(x, y, r * .7, r, mat(c, .6))
def nuage(c='#ffffff'):
    for x, z, r in ((0, .04, .17), (.19, 0, .12), (-.19, 0, .13), (.08, .1, .12)): bille(x, 0, z, r, mat(c, .7, emi=.15))
def piece(r=.2):
    cyl(0, 0, 0, r, .07, OR(), bev=.018, rot=(PI / 2, 0, 0)); tore(0, -.035, 0, r * .74, .014, OR(), (PI / 2, 0, 0)); plaque(etoile(r * .45), .05, OR(), (0, -.03, 0), bev=.006)
def bulle(w, h, c, sens=1, contenu=None):
    p = arrondi(w, h, h * .36); plaque(p, .2, mat(c), bev=.06)
    plaque([(-.1 * sens, 0), (.16 * sens, 0), (-.16 * sens, -.24)], .14, mat(c), (-w * .16 * sens, 0, -h / 2 + .03), bev=.03)
    if contenu: contenu()
def livre(w, d, h, c, pages='#fff6e0'):
    bloc(0, 0, h / 2, w * .96, d * .94, h * .8, mat(pages, .8, coat=0), .01)
    for z in (h * .07, h * .93): bloc(0, 0, z, w, d, h * .14, mat(c), .015)
    bloc(-w / 2, 0, h / 2, h * .16, d, h, mat(c), .02)

def icone(id, c1, c2, c3, style='taches', ann=True):
    def d(f): ICONES[id] = (c1, c2, c3, style, ann, f); return f
    return d

@icone('simulentreprise', '#ffae4a', '#f07f35', '#ffe0a0')
def _():
    def fusee():
        b = mat('#fffaf2', .25, coat=.7); r = mat('#e8413c', .3, coat=.6)
        tour(0, 0, .3, [(.0, 0), (.2, 0), (.3, .12), (.35, .42), (.31, .78), (.2, 1.06)], b)
        tour(0, 0, .3, [(.205, 1.05), (.12, 1.22), (.03, 1.34), (0, 1.35)], r); tore(0, 0, 1.35, .2, .03, OR())
        cyl(0, -.335, .93, .15, .1, OR(), rot=(PI / 2, 0, 0)); cyl(0, -.375, .93, .11, .06, mat('#4cc3f2', .08, coat=1, emi=.2), rot=(PI / 2, 0, 0))
        for a in (0, 2.1, 4.2):
            x, y = math.sin(a + 1.05), math.cos(a + 1.05); plaque([(.22, .75), (.6, .28), (.6, -.02), (.24, .18)], .09, r, rot=(0, 0, math.atan2(-y, x)), bev=.03, loc=(0, 0, .2))
        cyl(0, 0, .25, .2, .14, mat('#4a4f66', .3, .6), .14)
        tour(0, 0, -.12, [(0, 0), (.09, .1), (.17, .26), (.14, .34), (0, .34)], mat('#ffb52e', .4, emi=2.2)); tour(0, -.03, .02, [(0, 0), (.05, .08), (.1, .18), (0, .24)], mat('#fff2b0', .4, emi=3))
    flotte(.02, -.1, .32, fusee, 1.0, (.1, .3, 0))
    def boutique():
        bloc(0, 0, .2, .5, .36, .4, mat('#fff1dc'), .03); bloc(0, 0, .43, .56, .42, .07, mat('#3b7dd8'), .02); bloc(.1, -.18, .15, .13, .03, .26, mat('#3b7dd8'), .01); bloc(-.12, -.18, .2, .18, .03, .15, mat('#9fe3ff', .1, emi=.3), .01)
        for i in range(5): bloc(-.2 + i * .1, -.24, .34, .1, .15, .04, mat('#e8413c' if i % 2 == 0 else '#ffffff'), .012, (.5, 0, 0))
    sur(-62, 50, boutique, 1.15, 52); sur(42, 40, sapin, .75); sur(60, 26, sapin, .55); sur(20, 14, buisson, .7)
    flotte(-.72, .1, .72, nuage, .8); flotte(.86, .2, .52, nuage, .6)

@icone('cap-etudes', '#69c8ff', '#3f74e8', '#cdeeff')
def _():
    def pile():
        livre(1.05, .72, .22, '#ff7a59')
        flotte(.02, 0, .22, lambda: livre(.95, .66, .2, '#ffd257'), 1, (0, 0, .2)); flotte(-.02, 0, .42, lambda: livre(.88, .62, .18, '#46c79a'), 1, (0, 0, -.14))
    def toque():
        n = mat('#27346e', .4, coat=.4); cyl(0, 0, .12, .33, .28, n, .35); bloc(0, 0, .3, .98, .98, .07, n, .025, (0, 0, PI / 4)); cyl(0, 0, .35, .06, .05, OR())
        fil([(0, 0, .36), (.3, -.22, .37), (.5, -.36, .33), (.54, -.4, .05)], .02, OR()); cyl(.54, -.4, -.08, .05, .2, OR(), .035); bille(.54, -.4, .05, .05, OR())
    sur(0, 84, pile, 1.0, -14); flotte(.0, -.12, 1.0, toque, .95, (.22, .12, -.1))
    def poteau():
        cyl(0, 0, .3, .03, .6, mat('#8a5a3a')); 
        for z, s, c in ((.52, 1, '#ffd257'), (.36, -1, '#ff7a59')): plaque([(-.18 * s, -.06), (.14 * s, -.06), (.23 * s, 0), (.14 * s, .06), (-.18 * s, .06)], .05, mat(c), (0, -.04, z), bev=.012)
    sur(48, 38, poteau, 1.0, -30); sur(-52, 36, sapin, .72); sur(-30, 12, buisson, .7); flotte(-.9, .1, .75, nuage, .7)

@icone('chambres-secretes', '#a56bf0', '#6a35c4', '#ecd9ff')
def _():
    def arche(w, h): return [(-w / 2, 0), (w / 2, 0)] + [(w / 2 * math.cos(i * PI / 20), h - w / 2 + w / 2 * math.sin(i * PI / 20)) for i in range(21)]
    def porte():
        plaque(arche(1.14, 1.5), .26, mat('#5b4a86', .7, coat=0), (0, .06, 0), bev=.05); plaque(arche(.86, 1.34), .04, mat('#ffe08a', .5, emi=2.0), (0, -.09, .02), bev=0)
        for i in range(9):
            a = i * PI / 8; bloc(.5 * math.cos(a), -.09, .93 + .5 * math.sin(a), .13, .1, .16, mat('#8674bb' if i % 2 else '#9d8bd0', .7, coat=0), .03, (0, PI / 2 - a, 0))
        for i in range(5):
            for s in (-1, 1): bloc(.5 * s, -.09, .09 + i * .18, .13, .1, .165, mat('#9d8bd0' if i % 2 else '#8674bb', .7, coat=0), .03)
        def battant():
            plaque([(x + .42, z) for x, z in arche(.84, 1.32)], .08, mat('#b8602e', .45), bev=.02)
            for x in (.21, .42, .63): bloc(x, -.042, .5, .014, .01, .95, mat('#7c3b18', .6), .002)
            for z in (.28, .86): bloc(.3, -.05, z, .56, .03, .09, OR(), .012)
            tore(.7, -.08, .56, .07, .018, OR(), (PI / 2, 0, 0))
        flotte(-.42, -.14, .02, battant, 1, (0, 0, -.95))
        bloc(0, -.2, .01, 1.2, .5, .1, mat('#8674bb', .7, coat=0), .03)
    sur(-6, 82, porte, 1.0, 12)
    def cle():
        o = OR(); tore(0, 0, .42, .2, .06, o, (PI / 2, 0, 0)); cyl(0, 0, -.1, .052, .68, o); tore(0, 0, .2, .07, .03, o)
        for z, l in ((-.38, .22), (-.24, .16)): bloc(l / 2 + .02, 0, z, l, .08, .08, o, .015)
        plaque(etoile(.1), .08, mat('#ff7ad0', .2, emi=.4), (0, 0, .42), bev=.012)
    flotte(.72, -.62, .22, cle, .98, (.0, .5, -.2))
    def torche(): cyl(0, 0, .16, .035, .32, mat('#7c3b18')); tour(0, 0, .3, [(0, 0), (.08, .06), (.05, .18), (0, .28)], mat('#ffab38', emi=3))
    sur(-52, 38, torche, 1); sur(-24, 16, lambda: bille(0, 0, .06, .12, mat('#9d8bd0', .7), (1.3, 1, .7)), 1)

@icone('ptit-glouton', '#ffd873', '#ffb347', '#ff9fb8')
def _():
    def sucette(c1='#ff4f7b', c2='#ffffff', R=.55):
        cyl(0, 0, .3, .045, .8, mat('#fffaf2'))
        cyl(0, 0, .52 + R, R, .2, mat(c2, .12, coat=1), bev=.08, rot=(PI / 2, 0, 0))
        for b in range(2):
            fil([((.04 + (R - .09) * i / 22) * math.cos(b * PI + i * .43), -.1, .52 + R + (.04 + (R - .09) * i / 22) * math.sin(b * PI + i * .43)) for i in range(23)], .06, mat(c1, .12, coat=1), rayons=[.5 + .6 * i / 22 for i in range(23)])
    sur(-4, 86, lambda: sucette(), 1.0)
    def bonbon(c):
        bille(0, 0, .16, .17, mat(c, .12, coat=1)); 
        for s in (-1, 1): cyl(s * .24, 0, .16, .13, .16, mat(c, .2, coat=1), .03, rot=(0, -s * PI / 2, 0))
    sur(40, 46, lambda: bonbon('#35b8e8'), 1.1, -25); sur(-46, 44, lambda: bonbon('#7ed957'), 1.0, 30)
    def beigne():
        tore(0, 0, .12, .19, .105, mat('#d9914a', .6)); tore(0, 0, .155, .19, .095, mat('#ff86b3', .15, coat=1)); random.seed(3)
        for i in range(16):
            a = i * .393; r = .19 + random.uniform(-.045, .045); bloc(r * math.cos(a), r * math.sin(a), .25, .05, .018, .018, mat(['#fff', '#ffe04d', '#4cc3f2', '#8be36b'][i % 4].replace('#fff', '#ffffff') if i % 4 == 0 else ['#ffffff', '#ffe04d', '#4cc3f2', '#8be36b'][i % 4]), .008, (0, 0, random.random() * 6))
    sur(4, 30, beigne, 1.15); sur(48, 14, lambda: bille(0, 0, .05, .13, mat('#ff4f7b', .3), (1, 1, 1.2)), 1); sur(-44, 12, lambda: bille(0, 0, .05, .13, mat('#a56bf0', .3), (1, 1, 1.2)), 1)

@icone('glou-vadrouille', '#6cc6ff', '#3f93e8', '#ffd890')
def _():
    def valise():
        c = mat('#ef8b3a', .4, coat=.5); bloc(0, 0, .5, 1.12, .42, .84, c, .1)
        for x in (-.32, .32): bloc(x, 0, .5, .1, .44, .86, mat('#8a4a1e', .5), .04); bloc(x, -.225, .62, .14, .04, .12, OR(), .02)
        fil([(-.18, 0, .9), (-.16, 0, 1.08), (.16, 0, 1.08), (.18, 0, .9)], .04, mat('#8a4a1e', .5))
        for x in (-.45, .45):
            for y in (-.12, .12): bille(x, y, .05, .06, mat('#3a3f55'))
        cyl(-.06, -.22, .38, .13, .03, mat('#ffffff'), rot=(PI / 2, 0, 0)); plaque(etoile(.09), .03, mat('#e8413c'), (-.06, -.24, .38), bev=.005)
        plaque(arrondi(.2, .14, .03), .03, mat('#46c79a'), (.1, -.22, .66), (0, .2, 0), .006)
    sur(4, 84, valise, 1.02, -12)
    def avion():
        b = mat('#ffffff', .2, coat=.8); r = mat('#e8413c', .3)
        bille(0, 0, 0, .13, b, (2.7, 1, 1)); plaque([(-.08, -.5), (.1, -.5), (.16, 0), (.1, .5), (-.08, .5), (-.1, 0)], .04, r, rot=(PI / 2, 0, 0), bev=.015)
        plaque([(-.34, 0), (-.18, 0), (-.3, .24), (-.4, .24)], .04, r, bev=.01); plaque([(-.36, -.18), (-.26, -.18), (-.22, .18), (-.36, .18)], .03, r, rot=(PI / 2, 0, 0), bev=.01); bille(.25, 0, .05, .06, mat('#4cc3f2', .1), (1, 1.2, .7))
    flotte(.82, -.45, 1.22, avion, 1.12, (.75, -.42, .25))
    def palmier():
        fil([(0, 0, 0), (.05, 0, .25), (.14, 0, .52)], .04, mat('#a9713f'))
        for i in range(7):
            a = i * .9; fil([(.14, 0, .52), (.14 + .16 * math.cos(a), .16 * math.sin(a), .6), (.14 + .3 * math.cos(a), .3 * math.sin(a), .46)], .045, mat('#3fae5a'), rayons=[.6, 1, .1])
    sur(-50, 42, palmier, 1.05); sur(-24, 18, lambda: bille(0, 0, 0, .3, mat('#ffe0a0', .8), (1.3, 1, .2)), 1); sur(46, 34, buisson, .8); flotte(-.85, .2, .92, nuage, .85)

@icone('contes-pop-up', '#8fe0ae', '#4fb583', '#ffe08a')
def _():
    def livre_ouvert():
        for s in (-1, 1):
            flotte(0, -.12, .06, lambda: (bloc(s * .43, 0, 0, .86, .86, .05, mat('#d9483b'), .02), bloc(s * .41, 0, .06, .8, .8, .08, mat('#fff8e8', .85, coat=0), .02)), 1, (.42, -s * .12, 0))
        p = lambda c: mat(c, .85, coat=0)
        plaque([(-.42, 0), (-.42, .5), (-.34, .5), (-.34, .42), (-.26, .42), (-.26, .5), (-.14, .5), (-.14, .72), (.14, .72), (.14, .5), (.26, .5), (.26, .42), (.34, .42), (.34, .5), (.42, .5), (.42, 0)], .05, p('#f7b7d2'), (0, .1, .16), bev=.006)
        for x, h, c in ((-.42, .66, '#ffd257'), (.42, .66, '#ffd257'), (0, .86, '#7aa9ff')):
            plaque([(x - .11, 0), (x + .11, 0), (x + .11, h), (x - .11, h)], .06, p('#fff1f6'), (0, .07 if x else .04, .16), bev=.006); plaque([(x - .17, h), (x + .17, h), (x, h + .32)], .06, p(c), (0, .06 if x else .03, .16), bev=.006); bloc(x, .03 if x else 0, .16 + h * .7, .06, .02, .11, p('#6a4a9c'), .008)
        plaque([(-.09, 0), (.09, 0), (.09, .16), (0, .25), (-.09, .16)], .02, p('#6a4a9c'), (0, .0, .16), bev=.004); fil([(0, .03, 1.33), (0, .03, 1.5)], .012, OR()); plaque([(0, 0), (.17, .06), (0, .12)], .02, p('#e8413c'), (0, .03, 1.38), bev=.003)
        for x, y, h, c in ((-.62, -.12, .36, '#3f9f63'), (.6, -.14, .42, '#3f9f63'), (-.4, -.26, .25, '#69c27f'), (.38, -.28, .23, '#69c27f')): plaque([(-h * .36, 0), (h * .36, 0), (0, h)], .035, p(c), (x, y, .17), bev=.005)
    flotte(0, -.12, .44, livre_ouvert, .98)
    for x, z, e in ((-.95, .95, .13), (.92, 1.05, .11), (.6, 1.3, .07)): flotte(x, -.1, z, lambda: plaque(etoile(e), .05, mat('#ffd257', .3, emi=.5), bev=.012), 1, (0, .2, 0))
    sur(-46, 26, sapin, .6); sur(44, 24, buisson, .8)

@icone('agecr-executif', '#6fb8ee', '#3d7fcb', '#d9ecff')
def _():
    def temple():
        m = mat('#fff9ee', .5); 
        for i in range(3): bloc(0, 0, .05 + i * .08, 1.36 - i * .12, .84 - i * .1, .09, m, .02)
        for x in (-.45, -.15, .15, .45): cyl(x, -.2, .58, .075, .62, m, .064); cyl(x, -.2, .29, .1, .05, m); cyl(x, -.2, .88, .1, .05, m)
        bloc(0, .1, .58, .98, .34, .6, mat('#bcd6f2', .6), .02); bloc(0, -.08, .47, .2, .05, .42, mat('#1f5fa8'), .01); bloc(0, 0, .95, 1.2, .66, .1, m, .02)
        plaque([(-.66, 0), (.66, 0), (0, .34)], .64, mat('#2f74c8', .4), (0, 0, 1.0), bev=.025); plaque([(-.46, .04), (.46, .04), (0, .25)], .05, m, (0, -.32, 1.0), bev=.01); cyl(0, -.36, 1.115, .06, .04, OR(), rot=(PI / 2, 0, 0))
        cyl(0, 0, 1.52, .018, .42, OR()); fil([(.02, 0, 1.64), (.14, .02, 1.67), (.26, -.02, 1.62), (.36, 0, 1.65)], .0, m)
        plaque([(0, 0), (.36, .02), (.3, .1), (.36, .2), (0, .22)], .03, mat('#ffb52e'), (.01, 0, 1.5), bev=.008)
    sur(0, 82, temple, .98, 14); sur(-54, 34, sapin, .7); sur(52, 34, sapin, .8); sur(-32, 14, buisson, .8)
    def gens(c): cyl(0, 0, .12, .09, .24, mat(c), .06); bille(0, 0, .31, .085, mat('#f3c9a5', .6))
    for az, el, c in ((10, 47, '#ffb52e'), (27, 44, '#e8635a'), (-10, 44, '#46c79a')): sur(az, el, lambda: gens(c), 1.05)

@icone('vi-khon', '#5fd9b0', '#27a47f', '#ffdf8a')
def _():
    def bourse():
        c = mat('#e8557a', .5, coat=.3); tour(0, 0, 0, [(0, 0), (.36, .01), (.56, .14), (.62, .38), (.52, .64), (.4, .78), (.34, .8), (0, .8)], c).scale = (1, .62, 1)
        fil([(-.42, 0, .76), (-.2, -.16, .84), (0, -.2, .86), (.2, -.16, .84), (.42, 0, .76)], .045, OR()); fil([(-.42, 0, .76), (-.2, .16, .84), (0, .2, .86), (.2, .16, .84), (.42, 0, .76)], .045, OR())
        for s in (-1, 1): bille(s * .06, -.16, .97, .075, OR())
        fil([(-.42, 0, .8), (-.36, .05, 1.2), (0, .08, 1.36), (.36, .05, 1.2), (.42, 0, .8)], .022, OR())
        plaque(etoile(.15), .08, mat('#ffd257', .3), (0, -.375, .38), (.12, 0, 0), .018)
    sur(0, 84, bourse, 1.06, 8)
    flotte(-.66, -.3, .86, lambda: piece(.24), 1, (0, .25, .5)); flotte(.7, -.25, 1.02, lambda: piece(.21), 1, (.1, -.2, -.45)); flotte(.36, -.1, 1.32, lambda: piece(.14), 1, (0, .2, .3))
    def pile(n):
        for i in range(n): cyl(random.uniform(-.012, .012), 0, .035 + i * .068, .16, .062, OR(), bev=.016)
    random.seed(1); sur(48, 40, lambda: pile(4), 1); sur(34, 22, lambda: pile(2), .95)
    def pousse(): cyl(0, 0, .09, .11, .18, mat('#d8784a', .7), .14); fil([(0, 0, .16), (0, 0, .42)], .018, mat('#2f8f4a')); [bille(s * .1, 0, .42, .1, mat('#58c26a'), (1.2, .6, .35), (0, -s * .5, 0)) for s in (-1, 1)]
    sur(-48, 38, pousse, 1.1)

@icone('bien-xanh', '#53c4e6', '#2f8fc9', '#ffe3bd', 'bandes')
def _():
    def bouteille():
        v = mat('#c9fbff', .04, coat=1, alpha=.3); tour(0, 0, 0, [(0, .02), (.27, 0), (.32, .06), (.32, .74), (.27, .9), (.13, 1.04), (.115, 1.3), (.15, 1.31), (.15, 1.38), (.1, 1.38)], v)
        cyl(0, 0, 1.4, .1, .22, mat('#c98d55', .85, coat=0), .12); cyl(.0, 0, .5, .13, .74, mat('#fff0cf', .8, coat=0), rot=(0, .12, 0)); tore(0, 0, .5, .135, .024, mat('#e8413c'), (0, .12, 0))
        tour(0, 0, .03, [(0, 0), (.27, 0), (.29, .05), (.28, .13), (0, .15)], mat('#ffdf9e', .9))
    flotte(-.02, -.12, .22, bouteille, 1.12, (.12, .42, 0))
    def vague(): fil([(-.5, 0, 0), (-.25, 0, .1), (0, 0, 0), (.25, 0, .1), (.5, 0, 0)], .055, mat('#e9fbff', .3), rayons=[.2, 1, .7, 1, .2])
    for az, el, e in ((-8, 58, .9), (-34, 30, .75), (28, 24, .8), (2, 6, .7)): sur(az, el, vague, e)
    def ile(): bille(0, 0, 0, .3, mat('#ffe0a0', .9, coat=0), (1.2, 1, .4)); fil([(0, 0, .1), (.04, 0, .3), (.12, 0, .5)], .035, mat('#a9713f')); [fil([(.12, 0, .5), (.12 + .15 * math.cos(a), .15 * math.sin(a), .57), (.12 + .28 * math.cos(a), .28 * math.sin(a), .44)], .04, mat('#3fae5a'), rayons=[.6, 1, .1]) for a in (0, 1.05, 2.1, 3.14, 4.2, 5.2)]
    sur(50, 46, ile, 1.05); 
    def bateau(): plaque([(-.2, .12), (.2, .12), (.13, 0), (-.13, 0)], .16, mat('#e8635a'), bev=.02); cyl(0, 0, .3, .012, .4, mat('#8a5a3a')); plaque([(.02, 0), (.2, 0), (.02, .32)], .02, mat('#ffffff'), (0, 0, .16), bev=.004)
    sur(-52, 46, bateau, 1.15); flotte(.75, .1, 1.18, nuage, .7)

@icone('galerine', '#ffc4d8', '#f191b8', '#fff0d2')
def _():
    def cadre():
        o = OR(); w, h = 1.3, 1.0
        for x in (-w / 2, w / 2): bloc(x, 0, h / 2, .13, .15, h + .13, o, .045)
        for z in (0, h): bloc(0, 0, z, w + .13, .15, .13, o, .045)
        bloc(0, .02, h / 2, w, .05, h, mat('#8fd6f5', .7, emi=.12), 0); cyl(.32, -.01, .72, .13, .02, mat('#fff3c4', .5, emi=1), rot=(PI / 2, 0, 0))
        plaque([(-.6, .07), (.6, .07), (.6, .2), (.3, .48), (.02, .24), (-.22, .56), (-.6, .22)], .03, mat('#6f8fd8', .7), (0, -.015, 0), bev=.004); plaque([(-.6, .07), (.6, .07), (.6, .2), (.1, .26), (-.6, .16)], .03, mat('#7ed08a', .7), (0, -.035, 0), bev=.004)
        for x, z in ((-.65, 0), (.65, 0), (-.65, 1), (.65, 1)): bille(x, -.05, z, .1, o, (1, .7, 1))
    sur(4, 82, cadre, 1.0, -10)
    def cerisier():
        t = mat('#7a4a3a', .7); fil([(0, 0, 0), (.04, 0, .4), (-.05, 0, .75), (.05, 0, 1.05)], .06, t, rayons=[1.4, 1, .8, .5]); fil([(.0, 0, .55), (.2, 0, .8), (.36, 0, .92)], .035, t); random.seed(5)
        for x, y, z, r in ((0, 0, 1.12, .28), (.34, -.03, .98, .22), (-.22, 0, .95, .22), (.14, -.16, .92, .19), (-.02, .12, .9, .2)): bille(x, y, z, r, mat(random.choice(['#ff9fc4', '#ffb8d4', '#ff8ab6']), .7))
    sur(-46, 52, cerisier, .98, 0)
    def fleur(c): [bille(.075 * math.cos(i * 1.257), -.0, .075 * math.sin(i * 1.257), .055, mat(c, .5), (1, .4, 1)) for i in range(5)]; bille(0, -.03, 0, .035, mat('#ffd257'))
    for x, y, z, r, c in ((.88, -.3, .72, .4, '#ff8ab6'), (.6, -.75, .12, -.3, '#ffffff'), (-.3, -.98, -.02, .5, '#ffffff'), (-.95, -.35, .52, 0, '#ff8ab6'), (.1, -1.03, -.4, 1, '#ff7aac')): flotte(x, y, z, lambda: fleur(c), 1.15, (0, r, 0))

@icone('entrevo', '#a9b6ff', '#7584ee', '#8ff0dc')
def _():
    def mallette():
        c = mat('#a85a32', .4, coat=.5); bloc(0, 0, .4, 1.16, .38, .76, c, .09); bloc(0, -.02, .47, 1.18, .38, .05, mat('#7a3c1e'), .01); bloc(0, -.2, .47, .2, .07, .17, OR(), .03)
        fil([(-.2, 0, .77), (-.18, 0, .96), (.18, 0, .96), (.2, 0, .77)], .04, mat('#7a3c1e'))
        for x in (-.55, .55):
            for z in (.06, .74): bille(x, -.15, z, .06, OR())
    sur(4, 84, mallette, .98, 8)
    def points(): [bille(x, -.11, 0, .058, mat('#ffffff', .3)) for x in (-.18, 0, .18)]
    def coche(): fil([(-.13, -.13, .01), (-.03, -.13, -.1), (.16, -.13, .13)], .038, mat('#ffffff', .3))
    flotte(-.46, -.2, 1.34, lambda: bulle(.82, .5, '#ec4899', 1, points), 1, (0, -.08, .15)); flotte(.55, -.28, 1.12, lambda: bulle(.62, .46, '#22b8a0', -1, coche), 1, (0, .1, -.2))
    def cv(): bloc(0, 0, .26, .4, .04, .52, mat('#ffffff', .5), .015); bille(-.08, -.03, .38, .06, mat('#ec4899', .5), (1, .3, 1)); [bloc(x, -.025, z, l, .012, .03, mat('#7584ee', .5), .004) for x, z, l in ((.08, .4, .12), (.08, .35, .12), (0, .25, .28), (0, .18, .28), (-.04, .11, .2))]
    sur(-54, 46, cv, 1.1, 40); sur(56, 44, sapin, .8); sur(26, 22, buisson, .8)

@icone('mosaico', '#ffbe3d', '#f0653f', '#5fd6cf')
def _():
    flotte(0, -.05, .95, lambda: texte('Ñ', 0, 0, 0, 1.62, mat('#e23d2e', .25, coat=.8), .17, .05), 1, (.04, 0, -.16))
    def carreau(a, b): bloc(0, 0, 0, .34, .08, .34, mat(a, .2, coat=1), .02); plaque(etoile(.14, .5, 4), .03, mat(b, .2, coat=1), (0, -.05, 0), bev=.005); cyl(0, -.07, 0, .035, .02, mat('#ffffff', .2), rot=(PI / 2, 0, 0))
    for x, y, z, r, a, b in ((-.92, -.2, .95, -.3, '#1f8fb5', '#ffe08a'), (.95, -.25, .85, .35, '#0fa3a3', '#ffffff'), (.72, -.1, 1.45, .7, '#ffd257', '#e23d2e'), (-.7, .05, 1.42, .4, '#ffffff', '#1f6fd0')): flotte(x, y, z, lambda: carreau(a, b), 1, (0, r, .1))
    def cactus():
        v = mat('#3fae6a', .6); fil([(0, 0, 0), (0, 0, .5)], .09, v); bille(0, 0, .5, .09, v); fil([(0, 0, .22), (.17, 0, .24), (.19, 0, .42)], .055, v); bille(.19, 0, .42, .055, v); fil([(0, 0, .3), (-.15, 0, .32), (-.17, 0, .46)], .05, v); bille(-.17, 0, .46, .05, v); bille(0, -.02, .6, .05, mat('#ff6fa5'))
    sur(-50, 40, cactus, 1.0); sur(52, 38, cactus, .8)
    sur(-14, 14, buisson, .7)

@icone('quizzeria', '#ffd36b', '#f59a3c', '#a6a6ff')
def _():
    def pizza():
        pts = lambda R, a0, a1: [(0, 0)] + [(R * math.cos(math.radians(a0 + (a1 - a0) * i / 40)), R * math.sin(math.radians(a0 + (a1 - a0) * i / 40))) for i in range(41)]
        def part(a0, a1):
            plaque(pts(.78, a0, a1), .11, mat('#e2a252', .7, coat=0), bev=.02); plaque(pts(.68, a0 + 1, a1 - 1), .05, mat('#d8402c', .5), (0, -.05, 0), bev=.01); plaque(pts(.64, a0 + 2, a1 - 2), .05, mat('#ffd970', .4), (0, -.075, 0), bev=.015)
            fil([(.75 * math.cos(math.radians(a0 + (a1 - a0) * i / 12)), -.03, .75 * math.sin(math.radians(a0 + (a1 - a0) * i / 12))) for i in range(13)], .095, mat('#d98f3f', .65))
            random.seed(a0)
        def garni(l):
            for r, a, t in l:
                x, z = r * math.cos(math.radians(a)), r * math.sin(math.radians(a))
                if t == 'p': cyl(x, -.11, z, .105, .04, mat('#c8321f', .35), rot=(PI / 2, 0, 0), bev=.012)
                if t == 'o': tore(x, -.115, z, .045, .022, mat('#3a3550'), (PI / 2, 0, 0))
                if t == 'b': bille(x, -.11, z, .07, mat('#3fae4a', .5), (1.2, .3, .6), (0, r * 9, 0))
        part(82, 382); garni(((.42, 110, 'p'), (.44, 165, 'p'), (.42, 222, 'p'), (.45, 280, 'p'), (.42, 338, 'p'), (.2, 140, 'o'), (.2, 250, 'o'), (.56, 138, 'b'), (.55, 195, 'o'), (.56, 252, 'b'), (.22, 320, 'b'), (.57, 310, 'o'), (.55, 8, 'b')))
        flotte(.2, -.06, .2, lambda: (part(26, 78), garni(((.45, 52, 'p'), (.24, 50, 'o'), (.58, 34, 'b')))), 1)
    flotte(-.06, -.08, .84, pizza, 1.04, (-.2, 0, -.12))
    flotte(1.02, -.35, 1.3, lambda: texte('?', 0, 0, 0, .74, mat('#7f7cff', .25, coat=.8), .08, .035), 1, (0, .2, -.2))
    def carte(c, t): bloc(0, 0, .2, .32, .04, .4, mat('#ffffff', .5), .015); bloc(0, -.02, .2, .26, .03, .34, mat(c, .5), .01); texte(t, 0, -.04, .2, .24, mat('#ffffff', .5), .008, .004)
    flotte(-.86, -.42, .1, lambda: carte('#5b5bd6', 'A'), 1.0, (0, -.3, .2)); flotte(-.56, -.78, -.12, lambda: carte('#22b8a0', 'B'), 1.0, (0, -.12, .1)); sur(20, 24, buisson, .8); sur(50, 26, sapin, .6)

@icone('preciosa', '#ffc0d3', '#e98fc4', '#b9f0fa')
def _():
    def gemme():
        n = 8; R, rt, h, p = .72, .44, .3, .82; teintes = ['#a78bff', '#7c5cf0', '#c9b5ff', '#ff9ed0', '#8f74f7', '#9fe6ff', '#6a48e0', '#e3d5ff']
        def P(r, i, z): return (r * math.cos(i * math.tau / n), r * math.sin(i * math.tau / n), z)
        F = [[P(rt, i, p + h) for i in range(n)]]
        for i in range(n):
            a, b = P(rt, i, p + h), P(rt, i + 1, p + h); m = P(R * .93, i + .5, p + h * .42); c, d = P(R, i, p), P(R, i + 1, p); F += [[a, m, b], [a, c, m], [b, m, d], [c, d, m], [d, c, P(R * .52, i + .5, p * .5)], [c, P(R * .52, i - .5, p * .5), P(R * .52, i + .5, p * .5)], [P(R * .52, i - .5, p * .5), (0, 0, 0), P(R * .52, i + .5, p * .5)]]
        vs, fs = [], []
        for f in F: fs.append(tuple(range(len(vs), len(vs) + len(f)))); vs += f
        me = bpy.data.meshes.new('g'); me.from_pydata(vs, [], fs); o = bpy.data.objects.new('g', me); bpy.context.scene.collection.objects.link(o); o.parent = PARENT
        for t in teintes: me.materials.append(mat(t, .06, .15, .28, coat=1))
        random.seed(11)
        for q in me.polygons: q.use_smooth = False; q.material_index = 7 if q.index == 0 else random.randrange(8)
    flotte(0, -.08, .3, gemme, 1.08, (.32, .1, .2))
    def trophee(): tour(0, 0, 0, [(0, 0), (.15, 0), (.15, .06), (.04, .1), (.04, .2), (.15, .3), (.18, .48), (.16, .48), (0, .3)], OR()); [tore(s * .17, 0, .38, .07, .018, OR(), (PI / 2, 0, 0)) for s in (-1, 1)]
    sur(48, 42, trophee, 1.15); 
    def photo(): bloc(0, 0, .2, .36, .04, .4, mat('#ffffff', .5), .012); bloc(0, -.02, .23, .28, .02, .26, mat('#69c8ff', .6), .004); bille(.05, -.03, .27, .04, mat('#ffe08a'), (1, .3, 1)); plaque([(-.14, 0), (.14, 0), (.02, .13), (-.04, .08)], .02, mat('#46c79a'), (0, -.035, .1), bev=.002)
    sur(-44, 44, photo, 1.1, 22)
    for x, z, e in ((-.85, 1.18, .12), (1.02, 1.3, .15), (-.72, 1.6, .07)): flotte(x, -.2, z, lambda: plaque(etoile(e, .28, 4), .04, mat('#fff6d0', .3, emi=1.4), bev=.008), 1)

@icone('cinephile', '#e0576b', '#8f1b2e', '#f0c978')
def _():
    def clap():
        noir, blanc = mat('#2b2328', .4), mat('#fff3e2', .4)
        bloc(0, 0, 0, 1.25, .14, .82, noir, .05); [bloc(0, -.08, z, 1.0, .02, .035, blanc, .005) for z in (.12, -.06, -.24)]
        for dz, r in ((.5, 0), (.72, .3)):
            bloc(0 if not r else -.03, 0, dz, 1.25, .15, .17, noir, .03, (0, -r, 0))
            for i in range(5):
                x = -.48 + i * .24; bloc(x * math.cos(r) - (.03 if r else 0), -.075, dz + x * math.sin(r), .11, .02, .165, blanc, .004, (0, -r + .35, 0))
    flotte(0, -.06, 1.05, clap, 1.02, (.05, .08, -.15))
    def popcorn():
        tour(0, 0, 0, [(0, 0), (.15, 0), (.21, .36), (.18, .36), (.13, .05), (0, .05)], mat('#ff5d6c', .4)); random.seed(4)
        [bille(.13 * math.cos(k), .13 * math.sin(k), .38 + random.random() * .07, .07, mat('#fff0c2', .6)) for k in (0, 1, 2.1, 3.1, 4.2, 5.2)]; bille(0, 0, .46, .08, mat('#ffe08a', .6))
    sur(-44, 44, popcorn, 1.15)
    flotte(.92, -.3, 1.45, lambda: plaque(etoile(.26, .48, 5), .08, OR(), bev=.02), 1, (0, .2, -.15))
    sur(46, 42, lambda: [tore(0, 0, .2, .17, .035, mat('#d9dce8', .25, .8), (PI / 2, 0, 0)), *[bille(.085 * math.cos(k), 0, .2 + .085 * math.sin(k), .045, mat('#d9dce8', .25, .8)) for k in (0, 1.57, 3.14, 4.71)]], 1.2)

@icone('sagio', '#b3a4ff', '#7f6cf2', '#ffb8dc')
def _():
    flotte(0, -.05, .98, lambda: texte('?', 0, 0, 0, 1.85, mat('#ff6fae', .22, coat=.9), .18, .055), 1, (.04, .05, -.18))
    def ampoule(): bille(0, 0, .34, .2, mat('#ffe680', .15, emi=1.3, coat=1)); cyl(0, 0, .12, .1, .16, mat('#b9bfd6', .3, .8), .12); [tore(0, 0, z, .1, .016, mat('#8b91ad', .3, .8)) for z in (.08, .14)]
    sur(-42, 44, ampoule, 1.2); 
    def terre(): bille(0, 0, 0, .19, mat('#3f93e8', .4)); [bille(.17 * x, -.17 * y, .17 * z, .08, mat('#58c26a', .6), (1, 1, .8)) for x, y, z in ((.3, .9, .2), (-.5, .8, .3), (.0, .85, -.5), (.75, .5, .5))]
    flotte(.86, -.25, 1.02, terre)
    def atome(): bille(0, 0, 0, .07, mat('#ffd257', .3)); [tore(0, 0, 0, .24, .014, mat('#7ff0e0', .3, emi=.4), (PI / 2 + .25, a, 0), (1, .42, 1)) for a in (0, 1.05, 2.1)]
    flotte(-.86, -.2, 1.18, atome, 1.05)
    def feuille(): fil([(0, 0, 0), (0, 0, .3)], .02, mat('#2f8f4a')); [bille(s * .12, 0, .32, .12, mat('#58c26a'), (1.2, .6, .35), (0, -s * .5, 0)) for s in (-1, 1)]
    sur(46, 40, feuille, 1.2)
    sur(20, 16, buisson, .7)

@icone('bop-pop', '#ff9ac8', '#ff5f9e', '#ffd84a')
def _():
    def pieuvre():
        m = mat('#8f55ff', .35, coat=.5); n = mat('#2b1840', .12, coat=1); b = mat('#ffffff', .3, emi=.6)
        bille(0, 0, .62, .5, m, (1, .92, .9)); [bille(.44 * math.cos(a), .4 * math.sin(a), .2, .19, m, (1, 1, .85)) for a in [k * math.tau / 8 + .39 for k in range(8)]]
        for s in (-1, 1): bille(s * .18, -.44, .64, .062, n, (1, .5, 1.2)); bille(s * .18 - .02, -.475, .67, .02, b); bille(s * .31, -.37, .53, .055, mat('#ff9ad0', .6), (1.2, .4, .8))
        bille(0, -.47, .54, .035, n, (1, .4, 1.1))
    flotte(0, -.1, .3, pieuvre, 1.12)
    def popit():
        for i, c in enumerate(('#ff4d5e', '#ffd23a', '#35b0ff')):
            bloc(0, 0, .16 + (2 - i) * .19, .6, .1, .19, mat(c, .4), .04)
            for k in (-1, 0, 1): bille(k * .185, -.045, .16 + (2 - i) * .19, .072, mat(c, .35), (1, .7, 1))
    sur(-46, 40, popit, 1.0, 14)
    def cubes(): [bloc(x, y, z, .2, .2, .2, mat(c, .4), .025) for x, y, z, c in ((-.11, 0, .1, '#5fd86a'), (.11, 0, .1, '#5fd86a'), (0, 0, .31, '#ff5a6e'))]
    sur(46, 40, cubes, 1.15, 20)
    for x, z, r, c in ((-.95, 1.3, .17, '#6fd8ff'), (1.0, 1.35, .13, '#ffd23a'), (.8, .98, .08, '#ffffff'), (-.68, 1.66, .08, '#ffffff')): flotte(x, -.25, z, lambda: bille(0, 0, 0, r, mat(c, .05, coat=1, emi=.12)), 1)

@icone('toot-lab', '#ffd257', '#ffab2e', '#ff6f9d')
def _():
    def pip():
        m = mat('#5b8df6', .4, coat=.4); n = mat('#2a1540', .12, coat=1); b = mat('#ffffff', .3, emi=.5)
        bille(0, 0, .42, .46, m, (1, .85, 1)); bille(0, 0, 1.05, .42, m, (1.08, .9, .92)); [bille(s * .3, .05, 1.38, .1, m) for s in (-1, 1)]; [bille(s * .2, -.1, .06, .15, m, (1, 1.3, .8)) for s in (-1, 1)]
        bille(0, -.27, .42, .28, mat('#5a1740', .6), (1, .5, 1.1)); fil([(-.14, -.45, .56), (.14, -.46, .56), (.14, -.47, .43), (-.14, -.47, .43), (-.14, -.46, .29), (.12, -.44, .29)], .052, mat('#ff9ec4', .28, coat=.8))
        for s in (-1, 1): fil([(s * .1, -.375, 1.08), (s * .17, -.36, 1.14), (s * .24, -.34, 1.08)], .022, n); bille(s * .3, -.3, .95, .06, mat('#ff6f9d', .6), (1.2, .4, .8))
        bille(0, -.385, .95, .07, mat('#6b1238', .4), (1.3, .4, .8))
    flotte(-.05, -.1, .3, pip, 1.0)
    def pouf(r, c): bille(0, 0, 0, r, mat(c, .9, coat=0)); [bille(r * .8 * math.cos(a), -.02, r * .6 * math.sin(a), r * .62, mat(c, .9, coat=0)) for a in [k * math.tau / 6 for k in range(6)]]
    flotte(.88, -.15, .72, lambda: pouf(.2, '#d5dc6a'), 1); flotte(1.1, -.1, 1.2, lambda: pouf(.13, '#e8ecaa'), 1); flotte(-.95, -.2, 1.35, lambda: pouf(.09, '#fff7e6'), 1)
    def haricots(): [bille(x, y, z, .12, mat('#b5361f', .22, coat=.9), (1.45, .85, .8), (0, 0, a)) for x, y, z, a in ((-.16, 0, .1, .4), (.14, -.05, .1, -.5), (0, 0, .26, .1))]
    sur(-46, 40, haricots, 1.15)

@icone('univers', '#ffb45e', '#f07a4a', '#ffe0a0', 'bandes')
def _():
    C.z = 0; [flotte(x, -.3, z, lambda: plaque(etoile(e, .3, 4), .06, mat('#fff3c4', .3, emi=1.6), bev=.01), 1) for x, z, e in ((-1.05, .95, .26), (1.12, 1.0, .16))]

def rendre(id):
    global PARENT
    bpy.ops.wm.read_factory_settings(use_empty=True); MATS.clear(); PARENT = None; C.z = -.62
    c1, c2, c3, style, ann, f = ICONES[id]; s = bpy.context.scene; logo = id == 'univers'
    f(); planete(c1, c2, style)
    if ann: anneau(c3, 1.52, (.32, -.3))
    def lampe(loc, taille, e, c):
        d = bpy.data.lights.new('l', 'AREA'); d.size = taille; d.energy = e; d.color = lin(c)[:3]; o = bpy.data.objects.new('l', d); o.location = loc; o.rotation_euler = (Vector((0, 0, .2)) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); s.collection.objects.link(o)
    lampe((-4, -5, 6), 3, 620, '#fff1dc'); lampe((5, -4, 1.5), 4, 170, '#ffd9f0'); lampe((3.5, 4.5, 4), 2.5, 650, '#b8a8ff'); lampe((-5, 3.5, 0), 3, 300, c1)
    w = bpy.data.worlds.new('w'); s.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = lin('#cfc8ff'); w.node_tree.nodes['Background'].inputs[1].default_value = .42
    cam = bpy.data.cameras.new('c'); cam.lens = 100 if logo else 85; cam.sensor_width = 36; o = bpy.data.objects.new('c', cam); vise = Vector((0, 0, 0 if logo else .24)); o.location = vise + Vector((0, -9.6, 2.1)); o.rotation_euler = (vise - o.location).to_track_quat('-Z', 'Y').to_euler(); s.collection.objects.link(o); s.camera = o
    r = s.render; r.engine = 'CYCLES'; r.resolution_x = r.resolution_y = PX; r.film_transparent = True; r.image_settings.file_format = 'WEBP'; r.image_settings.color_mode = 'RGBA'; r.image_settings.quality = 88
    s.cycles.samples = SPP; s.cycles.use_denoising = True; s.cycles.max_bounces = 6; s.cycles.transparent_max_bounces = 12; s.cycles.film_transparent_glass = False
    s.view_settings.view_transform = 'Standard'; s.view_settings.look = 'None'
    if logo: r.image_settings.file_format = 'PNG'
    r.filepath = os.path.join(OUT, id + ('.png' if logo else '.webp')); bpy.ops.render.render(write_still=True); print('FAIT', id, flush=True)

for i in (list(ICONES) if IDS == 'tout' else IDS.split(',')): rendre(i)

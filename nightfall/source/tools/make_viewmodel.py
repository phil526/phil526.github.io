# The hunter's weapon and arms for NIGHTFALL (concepts "gun B" and "arm C").
# Everything is modelled in game space: x right, y up, -z forward, metres, bore at y = .06.
# Hands are the CC0 MakeHuman base mesh, posed round the grips with their own weights; the forearms
# are sculpted plates over synthetic muscle. Colour, edge wear, roughness, metal, occlusion and
# rounded edges are baked with Cycles into two texture sets (gun, arms).
# Run: /tmp/bvenv/bin/python tools/make_viewmodel.py [--look view,view] [--size 2048]
#   needs: pip install bpy (5.x) and a sparse clone of mpfb2 at /tmp/ext/mpfb2 (see make_people.py)
import sys, os, math, random
import numpy as np
import bpy, bmesh
from mathutils import Vector, Matrix, Quaternion
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE); sys.path.insert(0, HERE)
SIZE = int(sys.argv[sys.argv.index('--size') + 1]) if '--size' in sys.argv else 2048
random.seed(4)
if __name__ == '__main__':
    _argv = sys.argv; sys.argv = sys.argv[:1]
    import make_people as mp
    sys.argv = _argv
bpy.ops.wm.read_factory_settings(use_empty=True)
SC = bpy.context.scene
V = Vector
PARTS = {}          # part name -> list of objects

# ------------------------------------------------------------------ materials (procedural, baked later)
def nodes(name):
    m = bpy.data.materials.new(name); m.use_nodes = True; t = m.node_tree
    return m, t, t.nodes, t.links
def surface(name, base, rough, metal, wear=0.0, wearcol=(.42, .44, .46), grime=.35, bump=.0, bscale=300, radius=.0011, tone=.18, scratch=.5, wearrough=.3):
    """a painted or bare surface with chipped edges, scratches, grime in the corners and a fine grain"""
    m, t, N, L = nodes(name); b = N['Principled BSDF']
    geo = N.new('ShaderNodeNewGeometry'); bev = N.new('ShaderNodeBevel'); bev.samples = 6; bev.inputs['Radius'].default_value = radius
    wide = N.new('ShaderNodeBevel'); wide.samples = 6; wide.inputs['Radius'].default_value = radius * 1.9
    dot = N.new('ShaderNodeVectorMath'); dot.operation = 'DOT_PRODUCT'; L.new(wide.outputs[0], dot.inputs[0]); L.new(geo.outputs['Normal'], dot.inputs[1])
    co = N.new('ShaderNodeNewGeometry')
    n1 = N.new('ShaderNodeTexNoise'); n1.inputs['Scale'].default_value = 60; n1.inputs['Detail'].default_value = 6; L.new(co.outputs['Position'], n1.inputs['Vector'])
    n2 = N.new('ShaderNodeTexNoise'); n2.inputs['Scale'].default_value = 14; n2.inputs['Detail'].default_value = 5; L.new(co.outputs['Position'], n2.inputs['Vector'])
    def math_(op, a, b_=None, c=None):
        q = N.new('ShaderNodeMath'); q.operation = op
        for i, x in enumerate((a, b_, c)):
            if x is None: continue
            if isinstance(x, (int, float)): q.inputs[i].default_value = x
            else: L.new(x, q.inputs[i])
        return q.outputs[0]
    def smooth(x, a, b_):
        q = N.new('ShaderNodeMapRange'); q.interpolation_type = 'SMOOTHSTEP'; L.new(x, q.inputs['Value']); q.inputs['From Min'].default_value = a; q.inputs['From Max'].default_value = b_; return q.outputs[0]
    edge = math_('SUBTRACT', 1.0, dot.outputs['Value'])
    chip = math_('MULTIPLY', smooth(edge, .035, .16), smooth(n1.outputs[0], .36, .62))
    # scratches: stretched noise along two directions
    sc = []
    for k, (sx, sy, sz) in enumerate(((900, 40, 25), (30, 700, 60))):
        mp_ = N.new('ShaderNodeMapping'); mp_.inputs['Scale'].default_value = (sx, sy, sz); mp_.inputs['Rotation'].default_value = (.5 + k, .3, .7 * k); L.new(co.outputs['Position'], mp_.inputs['Vector'])
        q = N.new('ShaderNodeTexNoise'); q.inputs['Scale'].default_value = 1; q.inputs['Detail'].default_value = 1; L.new(mp_.outputs[0], q.inputs['Vector']); sc.append(smooth(q.outputs[0], .70, .74))
    scr = math_('MULTIPLY', math_('MULTIPLY', math_('MAXIMUM', sc[0], sc[1]), smooth(n2.outputs[0], .52, .66)), scratch)
    worn = math_('MINIMUM', 1.0, math_('MULTIPLY', math_('MAXIMUM', chip, scr), wear))
    ao = N.new('ShaderNodeAmbientOcclusion'); ao.samples = 8; ao.inputs['Distance'].default_value = .02
    dirt = math_('MULTIPLY', smooth(math_('SUBTRACT', 1.0, ao.outputs['AO']), .25, .85), grime)
    var = N.new('ShaderNodeMix'); var.data_type = 'RGBA'; L.new(smooth(n2.outputs[0], .3, .7), var.inputs['Factor'])
    var.inputs[6].default_value = tuple(c * (1 - tone) for c in base) + (1,); var.inputs[7].default_value = tuple(min(1, c * (1 + tone)) for c in base) + (1,)
    ew = N.new('ShaderNodeMix'); ew.data_type = 'RGBA'; L.new(worn, ew.inputs['Factor']); L.new(var.outputs[2], ew.inputs[6]); ew.inputs[7].default_value = wearcol + (1,)
    dk = N.new('ShaderNodeMix'); dk.data_type = 'RGBA'; L.new(dirt, dk.inputs['Factor']); L.new(ew.outputs[2], dk.inputs[6]); dk.inputs[7].default_value = (.008, .008, .009, 1)
    L.new(dk.outputs[2], b.inputs['Base Color'])
    ro = math_('ADD', math_('ADD', rough - .09, math_('MULTIPLY', n1.outputs[0], .18)), math_('ADD', math_('MULTIPLY', dirt, .3), math_('MULTIPLY', worn, wearrough - rough)))
    L.new(ro, b.inputs['Roughness'])
    L.new(math_('MAXIMUM', metal, math_('MULTIPLY', worn, .95 if wear else 0)), b.inputs['Metallic'])
    if bump:
        n3 = N.new('ShaderNodeTexNoise'); n3.inputs['Scale'].default_value = bscale; n3.inputs['Detail'].default_value = 3; L.new(co.outputs['Position'], n3.inputs['Vector'])
        bp = N.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = bump; bp.inputs['Distance'].default_value = .0007
        L.new(n3.outputs[0], bp.inputs['Height']); L.new(bev.outputs[0], bp.inputs['Normal']); L.new(bp.outputs[0], b.inputs['Normal'])
    else: L.new(bev.outputs[0], b.inputs['Normal'])
    return m
def flat(name, col, strength=1.0):
    m, t, N, L = nodes(name); b = N['Principled BSDF']; b.inputs['Base Color'].default_value = col + (1,); b.inputs['Emission Color'].default_value = col + (1,); b.inputs['Emission Strength'].default_value = strength; return m
MAT = {
    'metal': surface('metal', (.082, .090, .100), .38, .80, wear=1.0),
    'dark': surface('dark', (.017, .018, .020), .52, .45, wear=.55, wearcol=(.2, .21, .22)),
    'poly': surface('poly', (.022, .023, .025), .62, .0, wear=.12, bump=.55, bscale=420),
    'edge': surface('edge', (.30, .32, .34), .28, .95, wear=.6, wearcol=(.6, .62, .64)),
    'rubber': surface('rubber', (.012, .012, .013), .8, .0, bump=.7, bscale=500),
    'armour': surface('armour', (.135, .150, .172), .30, .92, wear=1.0, wearcol=(.62, .64, .67), radius=.0014, scratch=.8),
    'armour2': surface('armour2', (.034, .038, .044), .33, .85, wear=.9, wearcol=(.45, .47, .5), radius=.0014, scratch=.7),
    'titan': surface('titan', (.36, .38, .41), .33, .95, wear=.7, wearcol=(.74, .76, .79), radius=.0014, scratch=.9, grime=.55, tone=.12),
    'bronze': surface('bronze', (.29, .165, .085), .31, .95, wear=.7, wearcol=(.72, .50, .28), radius=.0012, grime=.6),
    'lacquer': surface('lacquer', (.235, .012, .010), .24, .0, wear=.45, wearcol=(.5, .32, .16), grime=.3, tone=.1),
    'amber': surface('amber', (.52, .29, .018), .48, .0, wear=.5, grime=.4),
    'fibre': surface('fibre', (.016, .018, .022), .46, .25, wear=.25, wearcol=(.10, .115, .13), bump=.3, bscale=900),
    'glove': surface('glove', (.017, .0175, .0185), .66, .0, bump=1.0, bscale=260, tone=.3, radius=.002),
    'seam': surface('seam', (.034, .035, .037), .72, .0, bump=.4, bscale=700),
    'skin': surface('skin', (.40, .215, .145), .47, .0, grime=.28, bump=.5, bscale=620, tone=.13, radius=.002),
    'nail': surface('nail', (.47, .29, .22), .3, .0, grime=.2),
    'cloth': surface('cloth', (.020, .021, .024), .88, .0, bump=1.0, bscale=900, tone=.25),
    'copper': surface('copper', (.42, .17, .075), .30, .95, wear=.4, wearcol=(.75, .42, .25), grime=.5),
    'gold': surface('gold', (.62, .40, .13), .30, .95, grime=.2),
    'board': surface('board', (.006, .040, .046), .42, .1, grime=.2, tone=.3),
    'red_w': surface('red_w', (.30, .022, .016), .5, .0, grime=.3), 'white_w': surface('white_w', (.42, .44, .46), .5, .0, grime=.4),
    'cyan': flat('cyan', (.16, .93, 1.0)), 'red': flat('red', (1.0, .06, .02)), 'glass': flat('glass', (.1, .2, .25), 0),
}
GLOW = ('cyan', 'red', 'glass')

# ------------------------------------------------------------------ solid modelling helpers
def add(part, bm, mat, smooth=False, mods=()):
    me = bpy.data.meshes.new(part); bm.normal_update(); bm.to_mesh(me); bm.free()
    ob = bpy.data.objects.new(part, me); SC.collection.objects.link(ob); me.materials.append(MAT[mat])
    for kind, kw in mods:
        md = ob.modifiers.new(kind, kind)
        for k, v in kw.items(): setattr(md, k, v)
    if smooth:
        for p in me.polygons: p.use_smooth = True
    PARTS.setdefault(part, []).append(ob); return ob
def bevel(w, seg=2, ang=32): return ('BEVEL', dict(width=w, segments=seg, limit_method='ANGLE', angle_limit=math.radians(ang), harden_normals=False))
def poly(points, w, x=0.0, taper=1.0):
    """extrude a side profile [(z,y)...] to width w about x"""
    bm = bmesh.new(); a = [bm.verts.new((x - w / 2, y, z)) for z, y in points]; b = [bm.verts.new((x + w / 2, y, z)) for z, y in points]
    bm.faces.new(a); bm.faces.new(list(reversed(b)))
    for i in range(len(a)): bm.faces.new((a[i], b[i], b[(i + 1) % len(a)], a[(i + 1) % len(a)]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces); return bm
def front(points, z0, z1):
    """extrude a front section [(x,y)...] from z0 to z1"""
    bm = bmesh.new(); a = [bm.verts.new((x, y, z0)) for x, y in points]; b = [bm.verts.new((x, y, z1)) for x, y in points]
    bm.faces.new(a); bm.faces.new(list(reversed(b)))
    for i in range(len(a)): bm.faces.new((a[i], b[i], b[(i + 1) % len(a)], a[(i + 1) % len(a)]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces); return bm
def cube(x, y, z, w, h, d, rot=(0, 0, 0)):
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1.0)
    M = Matrix.Translation((x, y, z)) @ (Matrix.Rotation(rot[2], 4, 'Z') @ Matrix.Rotation(rot[1], 4, 'Y') @ Matrix.Rotation(rot[0], 4, 'X')) @ Matrix.Diagonal((w, h, d, 1))
    bm.transform(M); return bm
def rod(a, b, r1, r2=None, seg=24, caps=True):
    a, b = V(a), V(b); r2 = r1 if r2 is None else r2; bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=caps, segments=seg, radius1=r1, radius2=r2, depth=(b - a).length)
    bm.transform(Matrix.Translation((a + b) / 2) @ (b - a).to_track_quat('Z', 'Y').to_matrix().to_4x4()); return bm
def tube(pts, r, seg=8, sub=6):
    """a smooth cable through points"""
    P = [V(p) for p in pts]; Q = []
    for i in range(len(P) - 1):
        p0, p1, p2, p3 = P[max(0, i - 1)], P[i], P[i + 1], P[min(len(P) - 1, i + 2)]
        for k in range(sub):
            t = k / sub; Q.append(.5 * ((2 * p1) + (p2 - p0) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (-p0 + 3 * p1 - 3 * p2 + p3) * t ** 3))
    Q.append(P[-1]); bm = bmesh.new(); rings = []; u = None
    for i, p in enumerate(Q):
        d = (Q[min(i + 1, len(Q) - 1)] - Q[max(i - 1, 0)]).normalized(); u = d.orthogonal().normalized() if u is None else (u - d * u.dot(d)).normalized(); v = d.cross(u)
        rings.append([bm.verts.new(p + (u * math.cos(a) + v * math.sin(a)) * r) for a in [2 * math.pi * j / seg for j in range(seg)]])
    for i in range(len(rings) - 1):
        for j in range(seg): bm.faces.new((rings[i][j], rings[i][(j + 1) % seg], rings[i + 1][(j + 1) % seg], rings[i + 1][j]))
    bm.faces.new(list(reversed(rings[0]))); bm.faces.new(rings[-1]); return bm
def oval(z, y, l, h, x0, x1, tilt=0.0, n=8):
    """a rounded slot cutter running along z, cutting from x0 to x1"""
    pts = []
    for s, c0 in ((1, l / 2 - h / 2), (-1, -l / 2 + h / 2)):
        for k in range(n + 1):
            a = -math.pi / 2 + math.pi * k / n; a = a if s > 0 else a + math.pi
            u, v = c0 + math.cos(a) * h / 2, math.sin(a) * h / 2
            pts.append((z + u * math.cos(tilt) - v * math.sin(tilt), y + u * math.sin(tilt) + v * math.cos(tilt)))
    return poly(pts, abs(x1 - x0), (x0 + x1) / 2)
def cut(ob, *cutters):
    for bm in cutters:
        me = bpy.data.meshes.new('cut'); bm.normal_update(); bm.to_mesh(me); bm.free(); c = bpy.data.objects.new('cut', me); SC.collection.objects.link(c)
        md = ob.modifiers.new('b', 'BOOLEAN'); md.operation = 'DIFFERENCE'; md.object = c; md.solver = 'EXACT'
        bpy.context.view_layer.objects.active = ob; bpy.ops.object.modifier_apply(modifier=md.name); bpy.data.objects.remove(c)
    return ob
def screw(part, x, y, z, s=1, r=.0042):
    """a hex socket screw head on a side face; s = +1 right side, -1 left"""
    o = add(part, rod((x, y, z), (x + s * .0022, y, z), r, r * .86, 18), 'edge'); cut(o, rod((x + s * .0006, y, z), (x + s * .004, y, z), r * .5, None, 6))
FONT = next((p for p in ('/usr/share/fonts/opentype/ipafont-gothic/ipag.ttf', '/usr/share/fonts/truetype/fonts-japanese-gothic.ttf') if os.path.exists(p)), None)
def text(part, words, x, y, z, size, mat, s=-1, turn=0.0, bold=.0, about=None, spin=0.0):
    """inlaid lettering on a side face, centred on (y, z); s = -1 left, 1 right. about + spin swing it round an axis along z"""
    cu = bpy.data.curves.new('t', 'FONT'); cu.body = words; cu.size = size; cu.align_x = 'CENTER'; cu.align_y = 'CENTER'; cu.resolution_u = 2; cu.offset = bold * size
    if FONT: cu.font = bpy.data.fonts.load(FONT, check_existing=True)
    ob = bpy.data.objects.new('t', cu); SC.collection.objects.link(ob); me = bpy.data.meshes.new_from_object(ob.evaluated_get(bpy.context.evaluated_depsgraph_get())); bpy.data.objects.remove(ob)
    bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=size * .004); c, w = math.cos(turn), math.sin(turn)
    for v in bm.verts: a, b = v.co.x * c - v.co.y * w, v.co.x * w + v.co.y * c; v.co = V((x, y + b, z - s * a))
    if about: bm.transform(Matrix.Translation((*about, 0)) @ Matrix.Rotation(spin, 4, 'Z') @ Matrix.Translation((-about[0], -about[1], 0)))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.normal_update(); out = V((s, 0, 0)) if not about else V((math.cos(spin) * s, math.sin(spin) * s, 0))
    bmesh.ops.reverse_faces(bm, faces=[f for f in bm.faces if f.normal.dot(out) < 0]); return add(part, bm, mat)
def stripes(part, s, x, z0, z1, y0, y1, n, mat='amber', lean=.8):
    """painted hazard bars across a side face"""
    w = (z1 - z0) / (2 * n - 1); k = (y1 - y0) * lean
    for i in range(n): a = z0 + i * 2 * w; add(part, poly([(a, y0), (a + w, y0), (a + w + k, y1), (a + k, y1)], .0008, x), mat)
def mirror(f):
    for s in (-1, 1): f(s)

# ------------------------------------------------------------------ rifle
# Built for one person: a coil-driven weapon with its electronics on show, wired
# into the hunter's own arm. The coils, screens and heart line that light up in
# play are added in viewmodel.js.
def board(part, s, x, z0, z1, y0, y1, seed, tall=1.0):
    """a populated circuit board standing on edge, facing sideways (s = -1 left, 1 right)"""
    rnd = random.Random(seed); w, h = z1 - z0, y1 - y0
    add(part, cube(x, (y0 + y1) / 2, (z0 + z1) / 2, .0016, h, w), 'board'); f = x + s * .0008
    # traces run in stepped bundles from edge to edge
    for k in range(int(h / .0016)):
        y = y0 + .0008 + k * .0016; z = z0 + .002
        while z < z1 - .004:
            l = rnd.uniform(.006, .026); e = min(z1 - .002, z + l)
            if rnd.random() < .72: add(part, cube(f + s * .0001, y, (z + e) / 2, .0004, .0005, e - z), 'gold')
            z = e + rnd.uniform(.0008, .004)
    # chips, each with two rows of pins, then capacitors and resistors in the gaps
    z = z0 + .006
    while z < z1 - .010:
        cw = rnd.choice((.008, .011, .015)); ch = min(h * .62, rnd.choice((.008, .010, .013))); y = rnd.uniform(y0 + ch / 2 + .002, y1 - ch / 2 - .002); d = rnd.uniform(.0016, .0030) * tall
        if z + cw > z1 - .003: break
        add(part, cube(f + s * d / 2, y, z + cw / 2, d, ch, cw), 'dark', mods=[bevel(.0004, 1)])
        if rnd.random() < .5: add(part, cube(f + s * (d + .0002), y, z + cw / 2, .0004, ch * .5, cw * .55), 'edge')
        for i in range(int(cw / .0018)):
            for e in (-1, 1): add(part, cube(f + s * .0005, y + e * (ch / 2 + .0008), z + .0012 + i * .0018, .0009, .0018, .0008), 'gold')
        z += cw + .0035
        if z < z1 - .008 and rnd.random() < .8:
            for i in range(2):
                yy = y0 + h * (.28 + .44 * i); add(part, rod((f, yy, z), (f + s * .0034 * tall, yy, z), .0019, None, 12), 'edge' if i else 'copper')
            z += .0052
def rifle():
    P = 'frame'
    # ---- receiver: a narrow dark core with armour shells hung on it, open on both sides over the electronics
    up = add(P, front([(-.0215, .036), (-.0215, .092), (-.0150, .108), (.0150, .108), (.0215, .092), (.0215, .036)], -.125, .205), 'dark')
    cut(up, cube(.03, .078, -.045, .020, .014, .092))
    for s in (-1, 1):
        # lower shell with a stepped edge, upper blade with a long slant, joined by raked ribs
        lo = add(P, poly([(-.122, .036), (-.122, .046), (-.100, .0505), (-.030, .0505), (-.022, .0465), (.058, .0465), (.068, .052), (.120, .052), (.134, .062), (.188, .062), (.205, .050), (.205, .036)], .0075, s * .0272), 'titan', mods=[bevel(.0014)])
        hi = add(P, poly([(-.122, .092), (-.122, .0835), (-.096, .0805), (.070, .0805), (.088, .072), (.150, .072), (.172, .080), (.172, .0905), (.150, .096), (-.110, .096)], .0075, s * .0268), 'titan', mods=[bevel(.0014)])
        cut(hi, *[oval(.100 + i * .0125, .0835, .0165, .0036, s * .04, s * .0245, 1.05) for i in range(5)])
        cut(lo, oval(-.066, .0435, .050, .0032, s * .04, s * .0295), oval(.160, .0495, .030, .0032, s * .04, s * .0295))
        # chamfer on top: heat sink combs either side of a light channel
        for i in range(34):
            z = -.112 + i * .0074
            if -.055 < z < .068: continue
            c = cube(0, 0, 0, .0032, .0150, .0030); c.transform(Matrix.Translation((s * .0212, .1005, z)) @ Matrix.Rotation(s * .56, 4, 'Z')); add(P, c, 'edge' if i % 6 == 0 else 'armour2')
        c = cube(0, 0, 0, .0034, .0145, .118); c.transform(Matrix.Translation((s * .0208, .1003, .0065)) @ Matrix.Rotation(s * .56, 4, 'Z')); add(P, c, 'armour2', mods=[bevel(.001)])
        c = cube(0, 0, 0, .0036, .0020, .100); c.transform(Matrix.Translation((s * .0215, .0995, .0065)) @ Matrix.Rotation(s * .56, 4, 'Z')); add(P, c, 'cyan')
        for z, y in ((-.112, .0435), (-.112, .0885), (.060, .0885), (.196, .0445), (.128, .0445), (.006, .0415)): screw(P, s * .0306, y, z, s, .0030)
    # left bay: circuit boards behind raked ribs, ribbon cable, processor under its own cooler
    board(P, -1, -.0218, -.118, -.030, .051, .080, 11); board(P, -1, -.0218, .030, .086, .048, .080, 5)
    core = add(P, cube(-.0245, .0650, .000, .006, .027, .050), 'copper', mods=[bevel(.0010)])
    for i in range(9): add(P, cube(-.0290, .0650, -.0215 + i * .0054, .0040, .0265, .0018), 'edge')
    for z in (-.088, -.058): add(P, poly([(z, .046), (z + .0055, .046), (z + .0215, .084), (z + .0160, .084)], .0040, -.0288), 'armour2', mods=[bevel(.0008)])
    for k in range(4): add(P, tube([(-.0232, .0775 - k * .0022, .026), (-.0275, .0765 - k * .0022, .034), (-.0278, .0690 - k * .0022, .046), (-.0250, .0660 - k * .0022, .056)], .0011), ('red_w', 'rubber', 'copper', 'white_w')[k], True)
    for i in range(4): add(P, cube(-.0232, .0520, .066 + i * .0048, .0016, .0024, .0024), 'red' if i == 3 else 'cyan')
    # right bay: ejection port, bolt, a second board
    board(P, 1, .0218, .016, .086, .048, .080, 23)
    add(P, rod((.021, .076, -.09), (.021, .076, .01), .0085, None, 20), 'edge', True); add(P, cube(.0300, .083, .016, .010, .012, .014, (0, .5, 0)), 'metal', mods=[bevel(.002)])
    add(P, poly([(-.004, .044), (.002, .050), (.012, .046), (.010, .034), (.018, .012), (.008, .008), (-.002, .028)], .0055, -.0305), 'edge', mods=[bevel(.0012)])
    # ---- lower receiver: angular, plated, with a recess for the link display
    lowr = add(P, poly([(-.088, .040), (-.088, -.012), (.0, -.016), (.012, -.010), (.095, -.010), (.118, -.018), (.165, -.010), (.196, .012), (.208, .040)], .043), 'metal', mods=[bevel(.004, 3)])
    cut(lowr, cube(-.0215, .0165, .0535, .0040, .029, .066))
    for y, h in ((.0335, .0042), (-.0005, .0042)): add(P, cube(-.0222, y, .0535, .0032, h, .074), 'bronze', mods=[bevel(.001)])
    for z in (.0175, .0895): add(P, cube(-.0222, .0165, z, .0032, .038, .0045), 'bronze', mods=[bevel(.001)])
    for z, y in ((.0175, .0335), (.0895, .0335), (.0175, -.0005), (.0895, -.0005)): screw(P, -.0236, y, z, -1, .0021)
    well = add(P, poly([(-.098, .028), (-.102, -.030), (-.090, -.046), (-.004, -.052), (.004, -.040), (.006, .026)], .0480), 'metal', mods=[bevel(.0035, 3)])
    cut(well, cube(0, -.05, -.045, .034, .06, .076))
    for s in (-1, 1):
        # faceted plate on the magazine housing with a lit seam
        add(P, poly([(-.094, .022), (-.097, -.022), (-.082, -.036), (-.050, -.036), (-.030, -.012), (-.030, .022)], .0040, s * .0252), 'titan', mods=[bevel(.0012)])
        add(P, poly([(-.024, .022), (-.024, -.014), (-.043, -.0365), (-.006, -.0415), (-.002, -.034), (-.001, .022)], .0040, s * .0252), 'armour2', mods=[bevel(.0012)])
        add(P, poly([(-.0282, .022), (-.0282, -.0128), (-.0475, -.0362), (-.0455, -.0362), (-.0262, -.0136), (-.0262, .022)], .0034, s * .0248), 'cyan')
        for z, y in ((-.086, .014), (-.088, -.022), (-.010, .014), (-.012, -.032)): screw(P, s * .0272, y, z, s, .0026)
        add(P, poly([(.104, .030), (.108, -.006), (.122, -.013), (.160, -.006), (.186, .012), (.194, .030)], .0036, s * .0222), 'armour2', mods=[bevel(.0012)])
        screw(P, s * .0240, .022, .178, s, .0036)
    add(P, rod((-.0225, .014, .124), (-.0290, .014, .124), .0092, None, 24), 'edge'); add(P, cube(-.0305, .016, .133, .004, .0070, .022, (.22, 0, 0)), 'dark', mods=[bevel(.0015)])
    add(P, rod((-.0225, .014, .152), (-.0262, .014, .152), .0050, None, 20), 'armour'); add(P, rod((-.0262, .014, .152), (-.0268, .014, .152), .0032, None, 20), 'red')
    # ---- trigger guard and a grip shaped to his hand, veins of light under the skin of it
    add(P, poly([(.004, -.012), (.006, -.050), (.020, -.060), (.082, -.060), (.110, -.032), (.112, -.012), (.100, -.012), (.096, -.028), (.078, -.0515), (.024, -.0515), (.0165, -.046), (.0125, -.012)], .013), 'armour', mods=[bevel(.0016)])
    add(P, poly([(.098, -.008), (.142, -.008), (.156, -.030), (.166, -.060), (.182, -.128), (.176, -.140), (.140, -.150), (.130, -.142), (.124, -.105), (.113, -.078), (.110, -.052), (.100, -.030)], .037), 'poly', mods=[bevel(.0115, 4)])
    for i in range(12):
        t = i / 11; add(P, cube(0, -.040 - t * .084, .1555 + t * .0215, .024, .0030, .012, (-.25, 0, 0)), 'dark', mods=[bevel(.0008, 1)])
    mirror(lambda s: [add(P, cube(s * .0182, -.052 - i * .0088, .139 + i * .0021, .0022, .0036, .030, (-.22, 0, 0)), 'rubber') for i in range(9)])
    add(P, poly([(.128, -.142), (.180, -.131), (.186, -.144), (.132, -.157)], .040), 'armour', mods=[bevel(.002)]); add(P, poly([(.130, -.1395), (.181, -.1285), (.1816, -.1305), (.1305, -.1415)], .0392), 'cyan')
    # ---- accelerator: open cage of armour round a wound barrel; the glowing coils sit between the windings
    top = add(P, front([(-.0315, .086), (-.0315, .093), (-.0175, .112), (.0175, .112), (.0315, .093), (.0315, .086), (.0245, .086), (.0245, .0905), (.0135, .1040), (-.0135, .1040), (-.0245, .0905), (-.0245, .086)], -.418, -.120), 'armour', mods=[bevel(.0010)])
    base = add(P, front([(-.0315, .040), (-.0315, .031), (-.0200, .011), (.0200, .011), (.0315, .031), (.0315, .040), (.0240, .040), (.0240, .034), (.0150, .0185), (-.0150, .0185), (-.0240, .034), (-.0240, .040)], -.418, -.120), 'armour', mods=[bevel(.0010)])
    for s in (-1, 1):
        cu = []
        for i in range(5):
            c = oval(-.160 - i * .052, 0, .040, .0070, -.02, .02); c.transform(Matrix.Translation((s * .0245, .1025, 0)) @ Matrix.Rotation(s * -.93, 4, 'Z')); cu.append(c)
        cut(top, *cu); cut(base, *[oval(-.150 - i * .034, .0225, .022, .0060, s * .04, s * .010) for i in range(8)])
        for i, z in enumerate((-.140, -.212, -.284, -.356)):
            add(P, poly([(z - .0090, .036), (z + .0010, .036), (z - .0130, .090), (z - .0230, .090)], .0052, s * .0288), 'armour2', mods=[bevel(.0010)])
            add(P, poly([(z - .0075, .056), (z - .0065, .056), (z - .0110, .076), (z - .0120, .076)], .0058, s * .0289), 'cyan')
            screw(P, s * .0312, .0395, z - .0040, s, .0024); screw(P, s * .0312, .0865, z - .0180, s, .0024)
        # cabling laced through the cage
        for k, (r, mt) in enumerate(((.0022, 'rubber'), (.0015, 'copper'), (.0015, 'red_w'))):
            add(P, tube([(s * .0235, .0430 + k * .0036, -.118), (s * .0250, .0415 + k * .0036, -.17), (s * .0236, .0440 + k * .0036, -.235), (s * .0250, .0415 + k * .0036, -.30), (s * .0220, .0450 + k * .003, -.36), (s * .0170, .050 + k * .003, -.412)], r), mt, True)
        add(P, cube(s * .0305, .0935, -.270, .0016, .0018, .28), 'edge')
        # sensor pod on the front of the cage
        pod = add(P, poly([(-.412, .050), (-.412, .076), (-.400, .082), (-.378, .082), (-.366, .070), (-.366, .056), (-.378, .046), (-.402, .046)], .0105, s * .0330), 'armour2', mods=[bevel(.0016)])
        for j in range(3): add(P, rod((s * .0380, .064, -.379 - j * .0110), (s * .0394, .064, -.379 - j * .0110), .0038, None, 18), 'edge'); add(P, rod((s * .0392, .064, -.379 - j * .0110), (s * .0398, .064, -.379 - j * .0110), .0024, None, 16), 'cyan' if j else 'red')
    for z0, z1, k in ((-.428, -.412, 1.06), (-.130, -.116, 1.05)):
        sec = [(-.0155, .110), (-.0305, .090), (-.0305, .036), (-.020, .012), (.020, .012), (.0305, .036), (.0305, .090), (.0155, .110)]
        add(P, front([(x * k, .061 + (y - .061) * k) for x, y in sec], z0, z1), 'bronze', mods=[bevel(.0016)])
    add(P, rod((0, .062, -.42), (0, .062, -.12), .0098, None, 20), 'dark', True)
    for i in range(9):    # copper windings with a gap for each lit coil
        z = -.142 - i * .0305
        for k in range(5): add(P, rod((0, .062, z - k * .0032), (0, .062, z - .0026 - k * .0032), .0156, None, 28), 'copper', True)
        for e in (0, -.0168): add(P, rod((0, .062, z + .0012 + e), (0, .062, z + e), .0172, None, 28), 'edge')
    for y, x in ((.0925, 0), (.034, .010), (.034, -.010)): add(P, rod((x, y, -.42), (x, y, -.12), .0040, None, 12), 'edge', True)
    # ---- spine: low scaled armour in place of a rail, with one lit line down the middle
    add(P, cube(0, .1125, -.118, .020, .008, .59), 'dark')
    for i in range(17):
        z = .160 - i * .0345
        if -.058 < z - .016 < .070: continue
        add(P, poly([(z, .115), (z, .1215), (z - .024, .1200), (z - .031, .115)], .0235), 'armour2' if i % 3 else 'titan', mods=[bevel(.0012)])
        add(P, cube(0, .1203, z - .0125, .0030, .0024, .013, (-.06, 0, 0)), 'cyan')
    # ---- emitter: four fins round a bare inner barrel
    add(P, rod((0, .062, -.668), (0, .062, -.42), .0112, None, 28), 'edge', True); m = add(P, rod((0, .062, -.672), (0, .062, -.640), .0165, .0190, 32), 'armour2', mods=[bevel(.0016)]); cut(m, rod((0, .062, -.70), (0, .062, -.640), .0092, None, 24))
    for i in range(4):
        M = Matrix.Translation((0, .062, 0)) @ Matrix.Rotation(math.pi / 4 + i * math.pi / 2, 4, 'Z')
        f = poly([(-.430, .0125), (-.430, .0290), (-.470, .0300), (-.590, .0255), (-.664, .0185), (-.664, .0135)], .0110); f.transform(M); o = add(P, f, 'titan', mods=[bevel(.0018, 2)])
        for k in range(3):
            q = cube(0, .0285 - k * .0019, -.500 - k * .034, .0116, .0040, .018, (-.045, 0, 0)); q.transform(M); add(P, q, 'armour2')
        q = cube(0, .0142, -.540, .0118, .0016, .200); q.transform(M); add(P, q, 'copper')
    for z in (-.436, -.452): add(P, rod((0, .062, z), (0, .062, z - .010), .0268, None, 40), 'armour2', mods=[bevel(.0012)])
    for i in range(6): add(P, rod((0, .062, -.474 - i * .030), (0, .062, -.480 - i * .030), .0138, None, 28), 'copper', True)
    # ---- stock: folding arm with a recoil strut and a cell, padded for his shoulder
    add(P, rod((0, .062, .200), (0, .062, .33), .0155, None, 28), 'dark', True)
    for i in range(6): add(P, rod((0, .062, .213 + i * .008), (0, .062, .2165 + i * .008), .0186, None, 28), 'copper' if i % 2 else 'edge')
    add(P, rod((0, .062, .200), (0, .062, .2115), .0235, None, 28), 'armour2')
    st = add(P, poly([(.258, .090), (.440, .098), (.452, .080), (.452, -.082), (.424, -.090), (.376, -.040), (.392, -.020), (.408, .010), (.396, .030), (.290, .030), (.258, .040)], .034), 'armour', mods=[bevel(.004, 3)])
    cut(st, oval(.340, .064, .120, .014, -.03, -.0125), oval(.340, .064, .120, .014, .03, .0125))
    mirror(lambda s: [add(P, cube(s * .0130, .064, .300 + i * .020, .0024, .0075, .013), 'cyan') for i in range(4)])
    add(P, poly([(.262, .088), (.272, .100), (.415, .106), (.430, .096)], .0360), 'poly', mods=[bevel(.0065, 4)])
    add(P, rod((0, .036, .268), (0, -.050, .392), .0058, None, 18), 'edge', True); add(P, rod((0, .036, .268), (0, -.012, .337), .0090, None, 20), 'armour2', True)
    mirror(lambda s: [screw(P, s * .0170, y, z, s, .0042) for z, y in ((.274, .050), (.434, .070), (.434, -.066))])
    add(P, poly([(.450, .100), (.468, .096), (.474, .02), (.470, -.084), (.450, -.090)], .041), 'rubber', mods=[bevel(.005, 3)])
    # rear corner housing for the round counter, facing the shooter's eye
    add(P, cube(-.0215, .083, .184, .030, .044, .036, (-.30, -.62, 0)), 'armour2', mods=[bevel(.004, 3)])
    # ---- foregrip: ribbed column in a clamp, a contact ring where his palm closes
    add(P, cube(0, .006, -.226, .034, .016, .062), 'armour', mods=[bevel(.003)]); add(P, rod((0, .006, -.226), (0, -.104, -.214), .0172, .0190, 28), 'poly', True)
    for i in range(7): add(P, rod((0, -.018 - i * .0125, -.2234 + i * .00136), (0, -.0215 - i * .0125, -.223 + i * .00136), .0192, None, 28), 'rubber', True)
    add(P, rod((0, -.101, -.2143), (0, -.109, -.2135), .0212, .0195, 28), 'armour2'); add(P, rod((0, -.0985, -.2145), (0, -.1010, -.2143), .0205, None, 28), 'cyan')
    mirror(lambda s: screw(P, s * .0168, .006, -.226, s, .004))
    # targeting laser and its lead on the right shoulder of the cage
    add(P, rod((.024, .106, -.404), (.024, .106, -.340), .0085, .0085, 20), 'armour2'); add(P, rod((.024, .106, -.410), (.024, .106, -.404), .0098, None, 20), 'edge'); add(P, rod((.024, .106, -.4115), (.024, .106, -.4105), .0072, None, 20), 'cyan')
    add(P, tube([(.024, .106, -.340), (.030, .108, -.32), (.021, .1150, -.28), (.0190, .1160, -.18), (.022, .112, -.135), (.026, .099, -.112)], .0022), 'rubber', True)
    # aerials behind the sight
    for x, h in ((.010, .034), (.0145, .022)): add(P, rod((x, .118, .118), (x, .118 + h, .124), .0011, None, 10), 'edge'); add(P, rod((x, .118, .118), (x, .124, .119), .0030, None, 14), 'dark')
    # ---- holo sight: clamp, body, hood with a clean window centred on y = .164
    O = 'frame'
    add(O, poly([(-.056, .1165), (-.050, .134), (.062, .134), (.072, .1165)], .034), 'armour2', mods=[bevel(.0025)])
    add(O, poly([(.010, .132), (.010, .143), (.046, .143), (.064, .1350), (.064, .132)], .038), 'armour', mods=[bevel(.004, 3)])
    for i in range(4): add(O, cube(0, .1432 - i * .0006 * (i > 1), .0195 + i * .0066, .024, .0014, .0026), 'dark')
    hood = add(O, front([(-.029, .134), (-.0335, .143), (-.0335, .178), (-.0240, .1915), (.0240, .1915), (.0335, .178), (.0335, .143), (.029, .134)], -.046, .012), 'armour2', mods=[bevel(.0028, 3)])
    bpy.context.view_layer.objects.active = hood; bpy.ops.object.modifier_apply(modifier='BEVEL')
    for v in hood.data.vertices:
        if v.co.y > .185: v.co.z = v.co.z * .72 - .008
    cut(hood, front([(-.0255, .147), (-.0275, .150), (-.0275, .177), (-.0205, .1855), (.0205, .1855), (.0275, .177), (.0275, .150), (.0255, .147)], -.08, .04))
    mirror(lambda s: add(O, poly([(-.040, .146), (-.040, .176), (-.028, .1845), (.000, .1845), (-.012, .176), (-.012, .160), (.004, .146)], .0034, s * .0342), 'armour', mods=[bevel(.0010)]))
    mirror(lambda s: add(O, poly([(-.0095, .1605), (-.0095, .1755), (-.0070, .1775), (-.0070, .1600)], .0034, s * .0337), 'cyan'))
    add(O, rod((.032, .150, .002), (.043, .150, .002), .0078, None, 22), 'edge'); add(O, rod((.043, .150, .002), (.0445, .150, .002), .006, None, 22), 'dark')
    for i in range(14):
        a = i * math.pi / 7; add(O, cube(.0375, .150 + math.sin(a) * .0078, .002 + math.cos(a) * .0078, .009, .0016, .0016, (-a, 0, 0)), 'dark')
    add(O, cube(-.0188, .1385, .040, .0026, .006, .014), 'dark'); add(O, cube(-.0203, .1385, .040, .001, .003, .003), 'cyan')
    add(O, tube([(-.0185, .137, .050), (-.0245, .131, .064), (-.0225, .121, .084), (-.0215, .110, .098)], .0017), 'copper', True)
    mirror(lambda s: [screw(O, s * .0168, .1275, z, s, .0036) for z in (-.036, .048)])
    gl = bmesh.new(); vs = [gl.verts.new(p) for p in ((-.0276, .1465, -.030), (.0276, .1465, -.030), (.0276, .1858, -.030), (-.0276, .1858, -.030))]; gl.faces.new(vs); add('glass', gl, 'glass')

    # ---- marks, plumbing and hardware laid over the armour
    for s in (-1, 1):
        text(P, '霧', s * .03075, .0882, -.088, .0118, 'lacquer', s, bold=.012); text(P, 'KIRI-09', s * .03075, .0882, -.054, .0092, 'dark', s, bold=.014)
        text(P, 'NEO-TOKYO 2099', s * .03115, .0437, -.020, .0042, 'dark', s, bold=.01)
        stripes(P, s, s * .0273, -.090, -.062, -.0335, -.0265, 4)
        # a second skin of plate over the breech, with a bronze latch and pressure pins
        pl = add(P, poly([(.092, .0875), (.092, .0945), (.146, .0945), (.166, .0890), (.166, .0830), (.150, .0765), (.142, .0765), (.134, .0875)], .0030, s * .0318), 'armour2', mods=[bevel(.0010)])
        for i in range(3): add(P, rod((s * .0330, .0912, .101 + i * .013), (s * .0342, .0912, .101 + i * .013), .0026, None, 14), 'bronze')
        add(P, cube(s * .0318, .0570, .176, .0040, .0060, .026), 'bronze', mods=[bevel(.0012)]); add(P, rod((s * .0325, .0570, .184), (s * .0352, .0570, .184), .0034, None, 16), 'edge')
        # hinge knuckles between the receiver and the cage
        for y in (.044, .0865): add(P, rod((s * .0295, y, -.133), (s * .0295, y, -.112), .0052, None, 18), 'bronze', True); [add(P, rod((s * .0295, y, z), (s * .0295, y, z - .0016), .0060, None, 18), 'edge') for z in (-.1115, -.1215, -.1320)]
        # coolant hoses from the magazine housing up into the cage
        for k in (0, 1):
            y = .0135 - k * .0115; hose = [(s * .0225, y, -.092), (s * .0300, y - .001, -.108), (s * .0315, y + .003, -.128), (s * .0275, .0225 - k * .003, -.150)]
            add(P, tube(hose, .0040, 10), 'rubber', True)
            for a, b in ((0, 1), (3, 2)):
                p, q = V(hose[a]), V(hose[b]); d = (q - p).normalized(); add(P, rod(p, p + d * .0075, .0054, None, 14), 'bronze')
        # rails of cooling fins down the flank of the stock, and his mark
        text(P, '霧', s * .0174, .0545, .418, .024, 'lacquer', s, bold=.012)
        for i in range(7): add(P, cube(s * .0176, .0405, .300 + i * .0105, .0034, .0100, .0042), 'bronze' if i % 3 == 0 else 'armour2', mods=[bevel(.0008, 1)])
        add(P, poly([(.424, .030), (.446, .040), (.446, -.050), (.428, -.056)], .0035, s * .0180), 'titan', mods=[bevel(.0012)])
    # radiator behind the breech and heat pipes that feed the round counter
    for i in range(7): add(P, cube(.0020, .1130, .1655 + i * .0058, .0300, .0105, .0022), 'bronze' if i in (0, 6) else 'edge', mods=[bevel(.0006, 1)])
    for k in range(3): add(P, tube([(.0135 - k * .0055, .1150, .200), (.0130 - k * .0055, .1120, .2140), (.0100 - k * .0040, .0980, .2160), (.0080 - k * .0030, .0860, .2080)], .0021, 8), 'copper', True)
    add(P, cube(-.0215, .1065, .1790, .034, .0034, .030, (-.30, -.62, 0)), 'titan', mods=[bevel(.001)])
    for i in range(5): add(P, cube(-.0375 + i * .0012, .0720 + i * .0058, .1750, .0040, .0026, .022, (-.30, -.62, 0)), 'bronze', mods=[bevel(.0007, 1)])
    # gauge on the left of the sight clamp
    add(O, rod((-.0165, .1262, .020), (-.0225, .1262, .020), .0070, None, 24), 'bronze'); add(O, rod((-.0222, .1262, .020), (-.0230, .1262, .020), .0054, None, 20), 'cyan')

    # moving parts
    add('trigger', poly([(.066, -.008), (.074, -.010), (.072, -.028), (.064, -.042), (.059, -.043), (.062, -.026)], .0065), 'edge', mods=[bevel(.0012)])
    add('bolt', cube(-.036, .078, -.072, .020, .009, .012), 'edge', mods=[bevel(.002)]); add('bolt', rod((-.046, .078, -.072), (-.056, .078, -.072), .0065, .0055, 18), 'dark', mods=[bevel(.001)]); add('bolt', cube(-.0325, .078, -.055, .003, .008, .05), 'edge')
    # magazine: curved body, waffle ribs, window, feed lips, base plate
    M = 'mag'
    F = lambda t: -.080 - .030 * t * t; B = lambda t: -.010 - .034 * t * t; Y = lambda t: -.006 - .190 * t
    n = 10; side = [(F(i / n), Y(i / n) + .010 * (i / n)) for i in range(n + 1)] + [(B(i / n), Y(i / n)) for i in range(n, -1, -1)]
    mg = add(M, poly(side, .0300), 'poly', mods=[bevel(.0035, 3)])
    for s in (-1, 1):
        for i in range(1, 8):
            t = .20 + i * .098; zc = (F(t) + B(t)) / 2
            add(M, cube(s * .0152, Y(t) + .003, zc + .013, .0032, .0042, .040, (.12 + .32 * t, 0, 0)), 'poly', mods=[bevel(.0011, 1)])
        for k, off in enumerate((-.004, .0135)):
            pts = [(F(t) + .036 + off, Y(t)) for t in np.linspace(.24, .93, 7)] + [(F(t) + .040 + off, Y(t)) for t in np.linspace(.93, .24, 7)]
            add(M, poly(pts, .0034, s * .0151), 'poly')
        win = [(F(t) + .008, Y(t)) for t in np.linspace(.27, .92, 7)] + [(F(t) + .022, Y(t)) for t in np.linspace(.92, .27, 7)]
        add(M, poly(win, .0030, s * .0150), 'dark', mods=[bevel(.001)])
    add(M, poly([(F(1) - .006, Y(1) + .012), (B(1) + .006, Y(1) + .001), (B(1) + .004, Y(1) - .012), (F(1) - .008, Y(1) - .001)], .036), 'metal', mods=[bevel(.003)])
    add(M, poly([(-.078, .012), (-.012, .012), (-.012, -.006), (-.080, -.006)], .024), 'edge', mods=[bevel(.002)]); add(M, rod((0, .014, -.074), (0, .014, -.022), .0048, .0048, 14), 'cyan')

# ------------------------------------------------------------------ hand cannon (concept "pistol A")
def pistol():
    """shares the rifle's grip position, so the same right arm holds it. The coil and its glow are built in the game."""
    P = 'pframe'
    # rear housing with slashes and the round counter's bezel
    rear = add(P, poly([(.062, .118), (.150, .112), (.176, .086), (.176, .030), (.160, .006), (.062, .002)], .050), 'armour2', mods=[bevel(.0045, 3)])
    bpy.context.view_layer.objects.active = rear; bpy.ops.object.modifier_apply(modifier='BEVEL')
    cut(rear, front([(math.cos(a) * .0475, .058 + math.sin(a) * .0475) for a in [i * math.pi / 20 for i in range(40)]], -.10, .066))
    mirror(lambda s: cut(rear, *[oval(.092 + i * .0125, .088, .030, .0050, s * .04, s * .0215, 1.10) for i in range(4)]))
    for s in (-1, 1):
        # cut plate over the upper half, slashed through with the housing; a lit seam under it
        o = add(P, poly([(.067, .058), (.067, .108), (.138, .1035), (.168, .0835), (.168, .0600), (.150, .0580), (.142, .0660), (.084, .0660), (.076, .058)], .0042, s * .0262), 'titan', mods=[bevel(.0014)])
        bpy.context.view_layer.objects.active = o; bpy.ops.object.modifier_apply(modifier='BEVEL'); cut(o, *[oval(.092 + i * .0125, .088, .030, .0050, s * .04, s * .0215, 1.10) for i in range(4)])
        for i in range(4): add(P, cube(s * .0224, .088, .092 + i * .0125, .0016, .021, .0026, (-(math.pi / 2 - 1.10), 0, 0)), 'red')
        add(P, poly([(.084, .0632), (.142, .0632), (.150, .0553), (.166, .0553), (.166, .0540), (.1494, .0540), (.1414, .0619), (.084, .0619)], .0020, s * .0254), 'cyan')
        # his seal: a lacquer medallion set in bronze
        add(P, rod((s * .0245, .0290, .1375), (s * .0275, .0290, .1375), .0132, .0124, 36), 'bronze'); add(P, rod((s * .0272, .0290, .1375), (s * .0280, .0290, .1375), .0104, None, 36), 'lacquer'); text(P, '鬼', s * .0284, .0290, .1375, .0145, 'gold', s, bold=.02)
        # bolts and a stepped lower plate
        add(P, poly([(.068, .0085), (.068, .0150), (.118, .0150), (.126, .0085)], .0030, s * .0258), 'bronze', mods=[bevel(.0010)])
        for z in (.074, .096, .117): add(P, rod((s * .0268, .0117, z), (s * .0284, .0117, z), .0022, None, 6), 'edge')
    # radiator on the crown, between the sight and the hammer
    for i in range(7): add(P, poly([(.0690 + i * .0078, .108), (.0690 + i * .0078, .1255 - i * .0010), (.0716 + i * .0078, .1262 - i * .0010), (.0730 + i * .0078, .108)], .0340), 'bronze' if i in (0, 6) else 'edge', mods=[bevel(.0006, 1)])
    add(P, cube(0, .062, .1765, .038, .040, .008), 'dark', mods=[bevel(.003, 3)])
    for s in (-1, 1):
        for z, y in ((.156, .044), (.074, .016), (.156, .098)): screw(P, s * .0250, y, z, s, .0044)
        add(P, cube(s * .0265, .050, .108, .006, .012, .036), 'edge', mods=[bevel(.002)])
        for i in range(4): add(P, cube(s * .0298, .050, .097 + i * .007, .002, .010, .0025), 'dark')
        for r in range(2):
            for c in range(3): add(P, cube(s * .0255, .026 - r * .0068, .100 + c * .0074 - r * .002, .0016, .0036, .0036), 'red')
    # top strap, rail, bottom bridge; the drum shows between them
    mirror(lambda s: (text(P, 'ONI-6', s * .0204, .1118, -.044, .0125, 'white_w', s, bold=.012), stripes(P, s, s * .0202, .004, .044, .1055, .1180, 5)))
    add(P, poly([(-.075, .102), (-.075, .122), (.068, .122), (.068, .102)], .040), 'armour2', mods=[bevel(.0035, 3)])
    add(P, poly([(-.075, .018), (.066, .018), (.068, -.004), (.060, -.012), (-.050, -.012), (-.075, -.004)], .038), 'armour2', mods=[bevel(.003, 3)])
    add(P, cube(0, .124, -.130, .017, .006, .33), 'dark'); rl = add(P, cube(0, .1285, -.130, .0215, .0055, .33), 'metal')
    cut(rl, *[cube(0, .131, .028 - i * .0126, .03, .0046, .0052) for i in range(26)])
    # barrel block: chamfered shroud, long window for the coil on both sides, heat slots, screws
    sec = [(-.014, .121), (-.027, .106), (-.027, .034), (.027, .034), (.027, .106), (.014, .121)]
    sh = add(P, front(sec, -.310, -.072), 'titan'); cut(sh, rod((0, .064, -.40), (0, .064, 0), .0165, None, 24))
    mirror(lambda s: cut(sh, oval(-.196, .064, .176, .026, s * .04, s * .010), *[oval(-.112 - i * .044, .097, .030, .0072, s * .04, s * .0225) for i in range(4)]))
    for s in (-1, 1):
        add(P, poly([(-.076, .080), (-.076, .110), (-.098, .110), (-.106, .096), (-.098, .080)], .004, s * .0278), 'metal', mods=[bevel(.0012)])
        for z, y in ((-.300, .046), (-.300, .084), (-.090, .042), (-.300, .104)): screw(P, s * .0270, y, z, s, .0038)
        for z in (-.112, -.280): add(P, cube(s * .0225, .064, z, .006, .026, .008), 'edge', mods=[bevel(.0015)])
    for s in (-1, 1):
        # bronze frame and three braces round the coil window, a light and a comb of fins along the shoulder
        fr = add(P, oval(-.196, .064, .188, .038, s * .0258, s * .0296), 'bronze'); cut(fr, oval(-.196, .064, .174, .024, s * .02, s * .04))
        for z in (-.152, -.196, -.240): add(P, poly([(z - .0030, .050), (z + .0010, .050), (z + .0070, .078), (z + .0030, .078)], .0026, s * .0270), 'armour2', mods=[bevel(.0006, 1)])
        for z in (-.108, -.284): [screw(P, s * .0292, y, z, s, .0021) for y in (.0535, .0745)]
        for i in range(24):
            c = cube(0, 0, 0, .0046, .0165, .0034); c.transform(Matrix.Translation((s * .0208, .1138, -.108 - i * .0082)) @ Matrix.Rotation(s * .714, 4, 'Z')); add(P, c, 'bronze' if i % 8 == 0 else 'armour2')
        add(P, cube(s * .0272, .0455, -.196, .0014, .0018, .150), 'cyan')
        # ribbed feed from the frame to the muzzle
        feed = [(s * .0235, .0060, -.292), (s * .0300, .0055, -.306), (s * .0350, .0100, -.318), (s * .0368, .0200, -.334)]; add(P, tube(feed, .0036, 10), 'rubber', True)
        for a, b in ((0, 1), (3, 2)): p, q = V(feed[a]), V(feed[b]); add(P, rod(p, p + (q - p).normalized() * .0070, .0050, None, 14), 'bronze')
        for k, mt in enumerate(('red_w', 'copper', 'rubber')): add(P, tube([(s * .0205, .1010 - k * .0030, .064), (s * .0235, .1000 - k * .0030, .030), (s * .0225, .1012 - k * .0030, -.020), (s * .0240, .1000 - k * .0030, -.070), (s * .0268, .0990 - k * .0030, -.084)], .0015, 8), mt, True)
    # under-lug with slashes, vent rail and ejector rod
    lug = add(P, poly([(-.072, .036), (-.310, .036), (-.310, -.010), (-.300, -.020), (-.110, -.020), (-.086, -.012), (-.072, .0)], .046), 'armour', mods=[bevel(.004, 3)])
    bpy.context.view_layer.objects.active = lug; bpy.ops.object.modifier_apply(modifier='BEVEL')
    mirror(lambda s: cut(lug, *[oval(-.222 - i * .0150, .008, .030, .0055, s * .04, s * .0190, 1.05) for i in range(5)], oval(-.138, .018, .080, .0050, s * .04, s * .0195)))
    for i in range(13): add(P, cube(0, -.0215, -.112 - i * .0148, .026, .0070, .0070), 'dark', mods=[bevel(.001, 1)])
    for s in (-1, 1):
        add(P, rod((s * .0245, .037, -.074), (s * .0245, .037, -.165), .0050, None, 14), 'edge', True)
        for i in range(8): add(P, rod((s * .0245, .037, -.104 - i * .0052), (s * .0245, .037, -.1068 - i * .0052), .0066, None, 14), 'dark')
        add(P, rod((s * .018, -.004, -.060), (s * .0262, -.004, -.060), .0115, None, 24), 'edge'); add(P, rod((s * .02, -.004, -.060), (s * .0275, -.004, -.060), .0062, None, 6), 'dark')
    # compensator: heavy block with three open ports and a crowned bore
    cs = [(-.026, .012), (-.036, .028), (-.036, .092), (-.024, .108), (.024, .108), (.036, .092), (.036, .028), (.026, .012)]
    cp = add(P, front(cs, -.432, -.322), 'titan'); cut(cp, rod((0, .062, -.5), (0, .062, -.3), .0185, None, 28), rod((0, .062, -.436), (0, .062, -.424), .0270, .0190, 28), *[cube(0, .098, -.352 - i * .0215, .09, .046, .0092) for i in range(3)])
    add(P, front([(x * .82, .060 + (y - .060) * .82) for x, y in cs], -.324, -.308), 'bronze')
    li = add(P, rod((0, .062, -.428), (0, .062, -.318), .0183, None, 32), 'bronze', True); cut(li, rod((0, .062, -.5), (0, .062, -.3), .0150, None, 28), *[cube(0, .080, -.352 - i * .0215, .09, .018, .0060) for i in range(3)])
    add(P, front([(x * 1.03, .060 + (y - .060) * 1.03) for x, y in cs], -.4285, -.4215), 'bronze', mods=[bevel(.0008, 1)]) and cut(PARTS[P][-1], rod((0, .062, -.5), (0, .062, -.3), .0268, None, 28))
    mirror(lambda s: (add(P, poly([(-.330, .043), (-.330, .050), (-.416, .050), (-.416, .043)], .0016, s * .0362), 'lacquer'), text(P, '六連・鬼', s * .0366, .0345, -.379, .0110, 'dark', s, bold=.012), [add(P, cube(s * .0350, .098, -.3405 - i * .0215, .0050, .0016, .0070), 'red') for i in range(4)]))
    for s in (-1, 1):
        for z, y in ((-.338, .034), (-.420, .034)): screw(P, s * .0360, y, z, s, .0044)
    # guard, trigger, grip (same place as the rifle's), base plate with a light
    add(P, poly([(-.020, -.010), (-.014, -.048), (-.002, -.060), (.080, -.060), (.104, -.034), (.108, -.010), (.097, -.010), (.092, -.030), (.075, -.0525), (.002, -.0525), (-.0065, -.044), (-.010, -.010)], .015), 'metal', mods=[bevel(.0018)])
    add(P, poly([(.060, .004), (.150, .004), (.160, -.012), (.156, -.030), (.168, -.062), (.190, -.132), (.184, -.146), (.140, -.156), (.128, -.146), (.124, -.105), (.113, -.078), (.110, -.052), (.098, -.030), (.090, -.010)], .039), 'poly', mods=[bevel(.012, 4)])
    for i in range(12):
        t = i / 11; add(P, cube(0, -.040 - t * .090, .1585 + t * .0260, .026, .0030, .012, (-.27, 0, 0)), 'dark', mods=[bevel(.0008, 1)])
    mirror(lambda s: [add(P, cube(s * .0192, -.052 - i * .0088, .139 + i * .0021, .0022, .0036, .030, (-.22, 0, 0)), 'rubber') for i in range(9)])
    mirror(lambda s: [screw(P, s * .0192, y, z, s, .0044) for z, y in ((.146, -.132), (.126, -.020))])
    add(P, poly([(.124, -.148), (.188, -.134), (.193, -.146), (.130, -.161)], .044), 'titan', mods=[bevel(.003)]); add(P, cube(0, -.1375, .1905, .026, .0030, .004, (-.25, 0, 0)), 'cyan')
    add(P, poly([(.128, .108), (.134, .118), (.150, .130), (.166, .131), (.168, .126), (.156, .121), (.150, .104)], .012), 'bronze', mods=[bevel(.002)])
    # open reflex sight, window centred on y = .166
    add(P, poly([(-.030, .1305), (-.026, .142), (.048, .142), (.056, .1305)], .032), 'metal', mods=[bevel(.0025)]); add(P, poly([(.012, .140), (.016, .152), (.046, .152), (.054, .141)], .030), 'metal', mods=[bevel(.003)])
    h = add(P, front([(-.025, .140), (-.029, .148), (-.029, .180), (-.021, .1905), (.021, .1905), (.029, .180), (.029, .148), (.025, .140)], -.026, .006), 'metal', mods=[bevel(.0024, 3)])
    bpy.context.view_layer.objects.active = h; bpy.ops.object.modifier_apply(modifier='BEVEL'); cut(h, front([(-.0225, .1475), (-.0245, .151), (-.0245, .179), (-.0175, .1865), (.0175, .1865), (.0245, .179), (.0245, .151), (.0225, .1475)], -.06, .04))
    mirror(lambda s: [screw(P, s * .0158, .1365, z, s, .0036) for z in (-.018, .040)])
    gl = bmesh.new(); vs = [gl.verts.new(p) for p in ((-.0246, .147, -.012), (.0246, .147, -.012), (.0246, .187, -.012), (-.0246, .187, -.012))]; gl.faces.new(vs); add('pglass', gl, 'glass')
    add('ptrigger', poly([(.058, -.008), (.068, -.010), (.066, -.028), (.057, -.043), (.051, -.044), (.055, -.026)], .0080), 'edge', mods=[bevel(.0014)])
    # drum: six deep flutes and six chambers, turning about (0, .058)
    D = 'drum'; dr = add(D, rod((0, .058, .060), (0, .058, -.066), .0440, None, 48), 'bronze', mods=[bevel(.003, 2)])
    bpy.context.view_layer.objects.active = dr; bpy.ops.object.modifier_apply(modifier='BEVEL')
    for i in range(6):
        a = i * math.pi / 3; b = a + math.pi / 6; c = (math.cos(b) * .0490, .058 + math.sin(b) * .0490)
        cut(dr, rod((c[0], c[1], .020), (c[0], c[1], -.080), .0120, None, 16)); q = (math.cos(a) * .0275, .058 + math.sin(a) * .0275)
        cut(dr, rod((q[0], q[1], .070), (q[0], q[1], .046), .0125, None, 18), rod((q[0], q[1], -.05), (q[0], q[1], -.08), .0100, None, 18))
        cut(dr, cube(math.cos(a) * .0440, .058 + math.sin(a) * .0440, -.004, .006, .0085, .062, (0, 0, a)))
        add(D, rod((q[0], q[1], .056), (q[0], q[1], .044), .0118, None, 18), 'edge')
        add(D, rod((q[0], q[1], .0575), (q[0], q[1], .0555), .0050, None, 14), 'dark'); add(D, rod((math.cos(b) * .0368, .058 + math.sin(b) * .0368, -.0560), (math.cos(b) * .0368, .058 + math.sin(b) * .0368, .0180), .0030, None, 12), 'copper', True)
        text(D, '一二三四五六'[i], .04425, .058, .0385, .0105, 'gold', 1, turn=math.pi / 2, bold=.02, about=(0, .058), spin=a)
    for z in (.050, -.058): add(D, rod((0, .058, z), (0, .058, z - .004), .0449, None, 48), 'edge')

# ------------------------------------------------------------------ submachine gun (HACHI-36, the wasp)
def smg():
    """a boxy machine pistol: magazine up through the grip, honeycombed coil jacket, stub foregrip. Grip and sight line are
    the pistol's, so the same right arm holds it; the left hand closes round the foregrip, .062 behind the rifle's."""
    P = 'sframe'; EDGE = 'armour2'
    # receiver: a dark core, two plates a side with a lit seam between them and an open bay amidships
    core = add(P, front([(-.0200, .012), (-.0200, .094), (-.0130, .108), (.0130, .108), (.0200, .094), (.0200, .012)], -.072, .206), 'dark', mods=[bevel(.0010)])
    bpy.context.view_layer.objects.active = core; bpy.ops.object.modifier_apply(modifier='BEVEL'); cut(core, cube(.0200, .0700, .064, .016, .0220, .060))
    for s in (-1, 1):
        hi = add(P, poly([(-.072, .0600), (-.072, .0985), (-.020, .0985), (-.006, .0880), (.112, .0880), (.128, .0985), (.196, .0985), (.207, .0870), (.207, .0600), (.148, .0600), (.136, .0720), (.034, .0720), (.022, .0600)], .0070, s * .0236), 'titan', mods=[bevel(.0014)])
        lo = add(P, poly([(-.072, .0180), (-.072, .0520), (.026, .0520), (.038, .0420), (.132, .0420), (.144, .0520), (.207, .0520), (.207, .0280), (.192, .0100), (-.060, .0100)], .0070, s * .0236), 'armour', mods=[bevel(.0014)])
        for o in (hi, lo): bpy.context.view_layer.objects.active = o; bpy.ops.object.modifier_apply(modifier='BEVEL')
        cut(hi, *[oval(.146 + i * .0115, .0800, .0230, .0046, s * .04, s * .0215, 1.10) for i in range(4)], oval(-.045, .0915, .034, .0034, s * .04, s * .0255))
        cut(lo, oval(-.022, .0260, .070, .0040, s * .04, s * .0250), *[oval(.060 + i * .0100, .0265, .0170, .0040, s * .04, s * .0245, 1.05) for i in range(6)])
        for i in range(4): add(P, cube(s * .0208, .0800, .146 + i * .0115, .0016, .0190, .0024, (-(math.pi / 2 - 1.10), 0, 0)), 'red')
        add(P, poly([(-.070, .0550), (.0245, .0550), (.0365, .0452), (.1335, .0452), (.1455, .0550), (.205, .0550), (.205, .0570), (.1447, .0570), (.1327, .0472), (.0373, .0472), (.0253, .0570), (-.070, .0570)], .0030, s * .0208), 'cyan')
        # wasp bands over the shoulder, his mark, the maker's plate
        text(P, '蜂', s * .0274, .0350, .1720, .0190, 'gold', s, bold=.018); text(P, 'HACHI-36', s * .0274, .0800, -.0460, .0098, 'dark', s, bold=.014); text(P, '9×2 三栄工廠', s * .0274, .0660, .1780, .0052, 'dark', s, bold=.01)
        stripes(P, s, s * .0273, -.066, -.006, .0285, .0480, 6)
        for z, y in ((-.064, .0925), (-.064, .0655), (.0140, .0665), (.1960, .0925), (.1960, .0180), (.0500, .0165), (.1300, .0165), (-.0600, .0150)): screw(P, s * .0270, y, z, s, .0032)
        # shoulder combs either side of the rail
        for i in range(30):
            z = -.066 + i * .0088; c = cube(0, 0, 0, .0034, .0135, .0036); c.transform(Matrix.Translation((s * .0182, .1022, z)) @ Matrix.Rotation(s * .46, 4, 'Z')); add(P, c, 'bronze' if i % 6 == 0 else EDGE)
        # telescoped stock: a strut down each side into a butt that closes against the receiver
        add(P, rod((s * .0290, .0215, .080), (s * .0290, .0215, .226), .0046, None, 16), 'edge', True)
        for z in (.088, .150, .196): add(P, rod((s * .0290, .0215, z - .006), (s * .0290, .0215, z + .006), .0066, None, 18), 'bronze', mods=[bevel(.0010, 1)])
        add(P, rod((s * .0270, .0700, .0195), (s * .0300, .0700, .0195), .0058, None, 6), 'bronze')
    # left bay: a live circuit board under two raked ribs. Right bay: the port, the bolt behind it, a small board
    board(P, -1, -.0206, .040, .132, .0480, .0705, 31); board(P, 1, .0206, .098, .132, .0480, .0705, 37, .8)
    for z in (.066, .100): add(P, poly([(z, .0440), (z + .0050, .0440), (z + .0170, .0740), (z + .0120, .0740)], .0034, -.0250), EDGE, mods=[bevel(.0008)])
    add(P, rod((.0140, .0690, .036), (.0140, .0690, .092), .0098, None, 24), 'edge', True)
    for i in range(5): add(P, rod((.0140, .0690, .042 + i * .010), (.0140, .0690, .045 + i * .010), .0104, None, 24), 'copper')
    add(P, poly([(.034, .0590), (.034, .0815), (.0375, .0815), (.0375, .0590)], .0060, .0232), 'bronze'); add(P, poly([(.0905, .0590), (.0905, .0815), (.0940, .0815), (.0940, .0590)], .0060, .0232), 'bronze')
    for k, mt in enumerate(('red_w', 'copper', 'rubber')): add(P, tube([(-.0212, .0660 - k * .0030, .030), (-.0268, .0650 - k * .0030, .036), (-.0262, .0590 - k * .0030, .048), (-.0232, .0560 - k * .0025, .058)], .0012, 8), mt, True)
    # fire selector and magazine catch
    add(P, rod((-.0268, .0250, .1420), (-.0312, .0250, .1420), .0078, None, 24), 'edge'); add(P, cube(-.0326, .0275, .1500, .0034, .0056, .0210, (.24, 0, 0)), 'dark', mods=[bevel(.0014)])
    for i, mt in enumerate(('red', 'cyan')): add(P, rod((-.0270, .0375, .1360 + i * .0110), (-.0278, .0375, .1360 + i * .0110), .0020, None, 14), mt)
    add(P, rod((-.0190, -.0260, .1100), (-.0235, -.0260, .1100), .0052, .0044, 18), 'bronze')
    # rail and spine
    add(P, cube(0, .1100, .062, .0170, .0070, .270), 'dark'); rl = add(P, cube(0, .1150, .030, .0215, .0055, .190), 'metal'); cut(rl, *[cube(0, .1178, .118 - i * .0126, .03, .0046, .0052) for i in range(15)])
    # rear: a sloped housing round the counter that faces his eye, and the butt below it
    rear = add(P, front([(-.0215, .0300), (-.0215, .0980), (-.0130, .1080), (.0130, .1080), (.0215, .0980), (.0215, .0300)], .206, .2165), 'metal', mods=[bevel(.0024, 2)]); bpy.context.view_layer.objects.active = rear; bpy.ops.object.modifier_apply(modifier='BEVEL'); cut(rear, cube(0, .0730, .2165, .0320, .0390, .0060))
    mirror(lambda s: [add(P, rod((s * .0182, y, .2160), (s * .0182, y, .2180), .0018, None, 6), 'edge') for y in (.0450, .0960)])
    butt = add(P, poly([(.2190, .0370), (.2330, .0370), (.2370, .0200), (.2370, -.0420), (.2300, -.0520), (.2210, -.0500), (.2190, .0050)], .0640), 'armour', mods=[bevel(.0036, 3)])
    bpy.context.view_layer.objects.active = butt; bpy.ops.object.modifier_apply(modifier='BEVEL'); cut(butt, cube(0, -.0160, .228, .0360, .0420, .05))
    for i in range(8): add(P, cube(0, .0310 - i * .0100 if i < 2 else -.0400 - (i - 2) * .0016, .2375, .0560, .0044, .0030), 'rubber') if i < 3 else None
    mirror(lambda s: add(P, cube(s * .0255, -.0080, .2376, .0090, .0560, .0030), 'rubber', mods=[bevel(.0010, 1)]))
    # guard, trigger, grip with the magazine well flared at the foot of it
    add(P, poly([(-.020, .012), (-.016, -.046), (-.004, -.058), (.080, -.060), (.104, -.034), (.108, .012), (.097, .012), (.092, -.030), (.075, -.0525), (.000, -.0505), (-.0085, -.042), (-.012, .012)], .0150), 'metal', mods=[bevel(.0018)])
    for i in range(3): add(P, cube(0, -.0560, .012 + i * .012, .0156, .0022, .0050), 'bronze')
    add(P, poly([(.060, .014), (.150, .014), (.160, -.012), (.156, -.030), (.168, -.062), (.190, -.132), (.184, -.146), (.140, -.156), (.128, -.146), (.124, -.105), (.113, -.078), (.110, -.052), (.098, -.030), (.090, -.006)], .0390), 'poly', mods=[bevel(.012, 4)])
    for i in range(12):
        t = i / 11; add(P, cube(0, -.040 - t * .090, .1585 + t * .0260, .026, .0030, .012, (-.27, 0, 0)), 'dark', mods=[bevel(.0008, 1)])
    for s in (-1, 1):
        for i in range(6):
            for j in range(3):     # honeycomb pads under his palm
                h = poly([(math.cos(a) * .0042, math.sin(a) * .0042) for a in [k * math.pi / 3 for k in range(6)]], .0016, s * .0196); h.transform(Matrix.Translation((0, -.0560 - i * .0088 - (j % 2) * .0044, .1310 + j * .0080 + i * .0023))); add(P, h, 'rubber', mods=[bevel(.0006, 1)])
        add(P, poly([(.110, .0100), (.114, -.0060), (.128, -.0140), (.150, -.0080), (.158, .0100)], .0034, s * .0205), EDGE, mods=[bevel(.0010)])
    wl = add(P, poly([(.118, -.140), (.190, -.126), (.198, -.148), (.194, -.160), (.128, -.174), (.118, -.164)], .0480), 'titan', mods=[bevel(.0034, 3)]); bpy.context.view_layer.objects.active = wl; bpy.ops.object.modifier_apply(modifier='BEVEL')
    ax = lambda y: .162 + (-.150 - y) * .235        # the magazine's centre line
    well = poly([(ax(-.10) - .0185, -.10), (ax(-.10) + .0185, -.10), (ax(-.21) + .0185, -.21), (ax(-.21) - .0185, -.21)], .0275); cut(wl, well)
    mirror(lambda s: (add(P, poly([(.128, -.1475), (.1905, -.1350), (.1912, -.1368), (.1285, -.1495)], .0014, s * .0240), 'cyan'), screw(P, s * .0240, -.1590, .1365, s, .0026), screw(P, s * .0240, -.1465, .1860, s, .0026)))
    # jacket: honeycombed so the wound barrel shows through; the coil itself is built in the game
    sec = [(-.0120, .1120), (-.0245, .0980), (-.0245, .0300), (-.0150, .0180), (.0150, .0180), (.0245, .0300), (.0245, .0980), (.0120, .1120)]
    jk = add(P, front(sec, -.262, -.070), 'titan', mods=[bevel(.0012)]); bpy.context.view_layer.objects.active = jk; bpy.ops.object.modifier_apply(modifier='BEVEL'); cut(jk, rod((0, .062, -.40), (0, .062, 0), .0185, None, 28))
    hexa = lambda y, z, r, x0, x1: poly([(z + math.cos(a) * r, y + math.sin(a) * r) for a in [k * math.pi / 3 + math.pi / 6 for k in range(6)]], abs(x1 - x0), (x0 + x1) / 2)
    cells = [(.0620, -.0940 - i * .0210) for i in range(8)] + [(.0620 + e * .0182, -.1045 - i * .0210) for e in (-1, 1) for i in range(7)]
    for s in (-1, 1):
        cut(jk, *[hexa(y, z, .0103, s * .04, s * .006) for y, z in cells])
        for y, z in cells[::3]:
            o = add(P, hexa(y, z, .0117, s * .0240, s * .0256), 'bronze'); cut(o, hexa(y, z, .0100, s * .02, s * .04))
        for z, y in ((-.082, .0930), (-.252, .0930), (-.082, .0330), (-.252, .0330)): screw(P, s * .0245, y, z, s, .0030)
        for i in range(20):
            c = cube(0, 0, 0, .0034, .0150, .0034); c.transform(Matrix.Translation((s * .0186, .1056, -.082 - i * .0088)) @ Matrix.Rotation(s * .73, 4, 'Z')); add(P, c, 'bronze' if i % 6 == 0 else EDGE)
        hose = [(s * .0225, .0140, -.060), (s * .0285, .0150, -.076), (s * .0300, .0200, -.110), (s * .0290, .0225, -.170), (s * .0250, .0270, -.226)]; add(P, tube(hose, .0036, 10), 'rubber', True)
        for a, b in ((0, 1), (4, 3)): p, q = V(hose[a]), V(hose[b]); add(P, rod(p, p + (q - p).normalized() * .0080, .0050, None, 14), 'bronze')
        add(P, tube([(s * .0230, .0215, -.080), (s * .0262, .0275, -.130), (s * .0258, .0280, -.200), (s * .0225, .0300, -.246)], .0014, 8), 'copper' if s > 0 else 'red_w', True)
    for i in range(12): add(P, rod((0, .062, -.084 - i * .0150), (0, .062, -.0890 - i * .0150), .0152, None, 28), 'copper', True)
    # collar and muzzle: three gills a side, a lacquer band, a crowned bore
    add(P, front([(x * 1.07, .062 + (y - .062) * 1.07) for x, y in sec], -.076, -.066), 'bronze', mods=[bevel(.0014)])
    add(P, front([(x * 1.05, .062 + (y - .062) * 1.05) for x, y in sec], -.268, -.259), 'bronze', mods=[bevel(.0014)])
    ms = [(-.0125, .0920), (-.0260, .0790), (-.0260, .0450), (-.0125, .0320), (.0125, .0320), (.0260, .0450), (.0260, .0790), (.0125, .0920)]
    mz = add(P, front(ms, -.330, -.266), EDGE, mods=[bevel(.0022, 2)]); bpy.context.view_layer.objects.active = mz; bpy.ops.object.modifier_apply(modifier='BEVEL')
    cut(mz, rod((0, .062, -.40), (0, .062, -.25), .0125, None, 28), rod((0, .062, -.3340), (0, .062, -.3230), .0200, .0128, 28)); mirror(lambda s: cut(mz, *[oval(-.282 - i * .0130, .0660, .0340, .0056, s * .05, s * .008, 1.20) for i in range(3)]))
    add(P, front([(x * 1.02, .062 + (y - .062) * 1.02) for x, y in ms], -.3215, -.3165), 'lacquer'); cut(PARTS[P][-1], rod((0, .062, -.40), (0, .062, -.25), .0190, None, 28)); add(P, rod((0, .062, -.325), (0, .062, -.268), .0118, None, 28), 'copper', True); cut(PARTS[P][-1], rod((0, .062, -.40), (0, .062, -.25), .0090, None, 24))
    # stub foregrip in a clamp, a contact ring at its foot
    G = .062
    add(P, cube(0, .0110, -.226 + G, .0360, .0160, .0580), 'armour', mods=[bevel(.003)]); add(P, rod((0, .006, -.226 + G), (0, -.100, -.2144 + G), .0172, .0186, 28), 'poly', True)
    for i in range(7): add(P, rod((0, -.018 - i * .0118, -.2234 + G + i * .00128), (0, -.0212 - i * .0118, -.223 + G + i * .00128), .0192, None, 6 if i % 2 else 28), 'rubber', True)
    add(P, rod((0, -.0935, -.2150 + G), (0, -.0960, -.2147 + G), .0203, None, 28), 'cyan'); add(P, rod((0, -.0960, -.2147 + G), (0, -.1050, -.2138 + G), .0212, .0180, 28), EDGE, mods=[bevel(.0020)])
    mirror(lambda s: [screw(P, s * .0180, .0110, z + G, s, .0034) for z in (-.242, -.210)])
    # sight: low clamp, open hood with its window centred on y = .166
    add(P, poly([(-.042, .1165), (-.036, .1300), (.040, .1300), (.050, .1165)], .0300), EDGE, mods=[bevel(.0022)]); add(P, poly([(-.004, .1290), (.000, .1420), (.030, .1420), (.040, .1290)], .0260), 'armour', mods=[bevel(.003)])
    h = add(P, front([(-.0215, .1290), (-.0290, .1420), (-.0290, .1810), (-.0200, .1912), (.0200, .1912), (.0290, .1810), (.0290, .1420), (.0215, .1290)], -.034, -.004), 'metal', mods=[bevel(.0024, 3)])
    bpy.context.view_layer.objects.active = h; bpy.ops.object.modifier_apply(modifier='BEVEL'); cut(h, front([(-.0210, .1470), (-.0245, .1510), (-.0245, .1790), (-.0170, .1865), (.0170, .1865), (.0245, .1790), (.0245, .1510), (.0210, .1470)], -.07, .04))
    mirror(lambda s: (add(P, poly([(-.030, .1480), (-.030, .1750), (-.022, .1810), (-.012, .1810), (-.016, .1740), (-.016, .1560), (-.008, .1480)], .0030, s * .0296), 'bronze', mods=[bevel(.0009)]), screw(P, s * .0150, .1235, .032, s, .0034), screw(P, s * .0150, .1235, -.026, s, .0034)))
    add(P, cube(0, .1440, .0310, .0100, .0020, .0040), 'cyan'); add(P, tube([(.0130, .1330, .036), (.0165, .1280, .050), (.0150, .1200, .064), (.0140, .1140, .078)], .0015), 'copper', True)
    # targeting lamp on the right of the jacket, spare cell on the left
    add(P, rod((.0330, .0880, -.244), (.0330, .0880, -.196), .0078, None, 20), EDGE, mods=[bevel(.0012)]); add(P, rod((.0330, .0880, -.250), (.0330, .0880, -.243), .0090, None, 20), 'edge'); add(P, rod((.0330, .0880, -.2512), (.0330, .0880, -.2500), .0064, None, 20), 'cyan'); add(P, cube(.0268, .0880, -.220, .0070, .0110, .0220), 'metal', mods=[bevel(.0012)])
    # moving parts: trigger, top-mounted charging knob, magazine
    add('strigger', poly([(.058, -.008), (.068, -.010), (.066, -.028), (.057, -.043), (.051, -.044), (.055, -.026)], .0080), 'edge', mods=[bevel(.0014)])
    add('sbolt', cube(0, .1160, .1390, .0150, .0050, .0240), 'edge', mods=[bevel(.0012)]); add('sbolt', rod((0, .1160, .1390), (0, .1270, .1390), .0050, None, 16), 'edge'); add('sbolt', cube(0, .1300, .1390, .0360, .0080, .0110), 'metal', mods=[bevel(.0022, 3)])
    mirror(lambda s: [add('sbolt', cube(s * (.0100 + i * .0032), .1300, .1390, .0014, .0088, .0118), 'dark') for i in range(3)])
    M = 'smag'
    mg = add(M, poly([(ax(-.030) - .0155, -.030), (ax(-.030) + .0155, -.030), (ax(-.262) + .0155, -.262), (ax(-.262) - .0155, -.262)], .0240), 'edge', mods=[bevel(.0026, 3)])
    for s in (-1, 1):
        add(M, poly([(ax(y) + e, y) for y, e in ((-.168, -.0118), (-.168, .0118), (-.250, .0118), (-.250, -.0118))], .0024, s * .0122), 'poly', mods=[bevel(.0008)])
        add(M, poly([(ax(y) + e, y) for y, e in ((-.172, -.0092), (-.172, -.0020), (-.246, -.0020), (-.246, -.0092))], .0020, s * .0130), 'dark')
        for i in range(6): y = -.176 - i * .0130; add(M, cube(s * .0132, y, ax(y) + .0060, .0026, .0044, .0090, (.235, 0, 0)), EDGE, mods=[bevel(.0007, 1)])
    add(M, poly([(ax(-.258) - .0200, -.258), (ax(-.258) + .0190, -.252), (ax(-.276) + .0190, -.270), (ax(-.276) - .0200, -.278)], .0310), 'armour', mods=[bevel(.0030, 3)]); add(M, poly([(ax(-.262) - .0204, -.2640), (ax(-.262) + .0194, -.2580), (ax(-.262) + .0194, -.2602), (ax(-.262) - .0204, -.2662)], .0314), 'cyan')
    add(M, cube(0, -.0270, ax(-.027), .0180, .0070, .0270, (.235, 0, 0)), 'metal', mods=[bevel(.0014)]); add(M, rod((0, -.0225, ax(-.022) - .011), (0, -.0225, ax(-.022) + .011), .0045, None, 14), 'copper')

# ------------------------------------------------------------------ hands
def rot(axis, ang): return np.array(Quaternion(V(axis).normalized(), ang).to_matrix())
class Hand:
    """the left MakeHuman hand, posed by bending each joint about its own hinge"""
    def __init__(self):
        spec = dict(gender='male', age='young', race=dict(caucasian=.6, asian=.4), muscle='max', weight='average')
        vs = mp.body(spec); self.P = np.array([list(mp.to_b(v)) for v in vs])
        def joint(n):
            idx = sorted({i for f in mp.OBJ_G[n] for i in f}); return self.P[idx].mean(0)
        self.J = {b: joint(d['head']['cube_name']) for b, d in mp.RIG.items() if b.endswith('_l') and d['head'].get('cube_name') in mp.OBJ_G}
        self.T = {b: joint(d['tail']['cube_name']) for b, d in mp.RIG.items() if b.endswith('_l') and d['tail'].get('cube_name') in mp.OBJ_G}
        self.faces = [f for f in mp.OBJ_G['body'] if all(any(b.startswith(mp.HANDS) and b.endswith('_l') for b in mp.VW.get(i, {})) for i in f)]
        J = self.J; self.fwd = J['middle_01_l'] - J['hand_l']; self.fwd /= np.linalg.norm(self.fwd)
        ac = J['index_01_l'] - J['pinky_01_l']; ac -= self.fwd * ac.dot(self.fwd); self.across = ac / np.linalg.norm(ac)
        self.palm = np.cross(self.fwd, self.across)
        tip = J['middle_03_l'] - J['middle_01_l']
        if tip.dot(self.palm) < 0: self.palm = -self.palm           # relaxed fingers already bend towards the palm
    def bones(self, bend, thumb, spread=0.0):
        """bend: finger -> (a1, a2, a3) radians added; thumb: list of (axis in hand frame, angle) per joint"""
        X = {'hand_l': (np.eye(3), np.zeros(3))}
        for k, fn in enumerate(mp.FINGERS):
            R, t = np.eye(3), np.zeros(3)
            for j in range(3):
                b = f'{fn}_0{j+1}_l'; o = self.J[b]; e = self.J.get(f'{fn}_0{j+2}_l', self.T.get(b, o + self.fwd * .02)); d = e - o; d /= np.linalg.norm(d)
                ax = np.cross(d, self.palm); r = rot(ax, bend[fn][j]) @ (rot(self.palm, spread * (k - 1.4)) if j == 0 else np.eye(3))
                t = R @ (o - r @ o) + t; R = R @ r; X[b] = (R, t)
        R, t = np.eye(3), np.zeros(3); fr = np.array([self.fwd, self.across, self.palm])
        for j in range(3):
            b = f'thumb_0{j+1}_l'; o = self.J[b]; r = np.eye(3)
            for ax, an in thumb[j]: r = rot(np.array(ax) @ fr, an) @ r
            t = R @ (o - r @ o) + t; R = R @ r; X[b] = (R, t)
        return X
    def pose(self, bend, thumb, spread=0.0):
        X = self.bones(bend, thumb, spread); out = {}
        for f in self.faces:
            for i in f:
                if i in out: continue
                p = self.P[i]; q = np.zeros(3); wsum = 0
                for b, w in mp.VW[i].items():
                    r, t = X.get(b, X['hand_l']); q += w * (r @ p + t); wsum += w
                out[i] = q / wsum
        return out, X
    def reach(self, put, bend, thumb, index=None, tip=None, mid=None):
        """search small joint angles until the first finger or the thumb ends where it should on the weapon"""
        rnd = random.Random(7); fn = 'index' if index is not None else 'thumb'
        goal, half = V(index if index is not None else tip), V(mid) if mid is not None else None
        def make(q):
            if fn == 'index': return dict(bend, index=q[:3]), thumb
            return bend, [[((0, 0, 1), q[0]), ((1, 0, 0), q[1]), ((0, 1, 0), q[2])], [((0, 0, 1), q[3]), ((0, 1, 0), q[4])], [((0, 0, 1), q[5]), ((0, 1, 0), q[6])]]
        def cost(q):
            X = self.bones(*make(q)); r, t = X[fn + '_03_l']; e = (put(r @ self.T[fn + '_03_l'] + t) - goal).length
            c = e + .0035 * sum(x * x for x in q)
            if half is not None: r, t = X[fn + '_02_l']; c += .6 * (put(r @ self.T[fn + '_02_l'] + t) - half).length
            return c
        best = [.5, .5, .3] if fn == 'index' else [0.0] * 7; bc = cost(best)
        for k in range(1500):
            s_ = .5 * (1 - k / 1500) + .02; q = [x + rnd.gauss(0, s_) * (rnd.random() < .5) for x in best]
            if fn == 'index': q = [min(1.5, max(-.1, x)) for x in q]
            else: q = [min(1.35, max(-1.35, x)) for x in q]
            c = cost(q)
            if c < bc: best, bc = q, c
        print(fn, 'off by', round(bc, 4), [round(x, 2) for x in best]); return make(best)
def fingers(a, b, c, **over):
    d = {f: (a, b, c) for f in mp.FINGERS}; d.update(over); return d

def hand_mesh(part, H, posed, place, open_pose=None):
    """glove, bare finger ends and nails from the posed vertices; an optional second pose becomes a shape key"""
    ids = sorted({i for f in H.faces for i in f}); at = {i: k for k, i in enumerate(ids)}
    def tip(i):   # how far along the finger: 0 hand, 1..3 phalanges
        w = mp.VW[i]; return sum((int(b[-3]) if b[:5] != 'thumb' else (0, 0, 1.2, 3)[int(b[-3])]) * v for b, v in w.items() if b[:-5] in ('index', 'middle', 'ring', 'pinky', 'thumb'))
    bare = {i: tip(i) for i in ids}
    def build(pts, off):
        bm = bmesh.new(); vs = []
        for i in ids:
            p = np.array(pts[i]); back = -(p - H.J['hand_l']) @ H.fwd      # distance behind the wrist joint
            if back > -.012:
                k = smooth(-.012, .012, back); c = H.J['hand_l'] - H.fwd * min(back, .022); r = p - H.J['hand_l'] + H.fwd * back; p = c + r * (1 - .30 * k)
            vs.append(bm.verts.new(place(p)))
        for f in H.faces:
            try: bm.faces.new([vs[at[i]] for i in f])
            except ValueError: pass
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.normal_update()
        return bm, vs
    for layer, matname, push in (('skin', 'skin', 0.0), ('glove', 'glove', .0021)):
        bm, vs = build(posed, 0); no = [v.normal.copy() for v in vs]
        for v, n in zip(vs, no): v.co += n * push
        me = bpy.data.meshes.new(part); bm.to_mesh(me); bm.free()
        ob = bpy.data.objects.new(part, me); SC.collection.objects.link(ob); me.materials.append(MAT[matname])
        if open_pose is not None:
            b2, v2 = build(open_pose, 0); n2 = [v.normal.copy() for v in v2]; ob.shape_key_add(name='Basis'); k = ob.shape_key_add(name='open')
            for j, v in enumerate(v2): k.data[j].co = v.co + n2[j] * push
            b2.free()
        # drop the faces of the other layer after the shape keys exist
        bm = bmesh.new(); bm.from_mesh(me); bm.faces.ensure_lookup_table(); bm.verts.index_update()
        dead = [f for f in bm.faces if (lambda m: (layer == 'skin' and m < 1.45) or (layer == 'glove' and m > 1.86))(sum(bare[ids[v.index]] for v in f.verts) / len(f.verts))]
        bmesh.ops.delete(bm, geom=dead, context='FACES')
        if layer == 'glove':   # rolled hem where the glove ends
            edges = [e for e in bm.edges if e.is_boundary]
            r = bmesh.ops.extrude_edge_only(bm, edges=edges); nv = {v for v in r['geom'] if isinstance(v, bmesh.types.BMVert)}
            for v in nv:
                c = v.normal if v.normal.length else V((0, 1, 0)); v.co -= c * .0026
        bm.to_mesh(me); bm.free()
        md = ob.modifiers.new('sub', 'SUBSURF'); md.levels = md.render_levels = 1
        for p in me.polygons: p.use_smooth = True
        PARTS.setdefault(part, []).append(ob)

def circle(points, axis):
    """centre and radius of the curl the finger joints make, seen along the grip"""
    a = V(axis).normalized(); u = a.orthogonal().normalized(); v = a.cross(u); Q = np.array([[V(p).dot(u), V(p).dot(v)] for p in points]); A = np.c_[2 * Q, np.ones(len(Q))]
    s = np.linalg.lstsq(A, (Q ** 2).sum(1), rcond=None)[0]; mid = sum((V(p).dot(a) for p in points)) / len(points)
    return u * s[0] + v * s[1] + a * mid, math.sqrt(s[2] + s[0] ** 2 + s[1] ** 2)

THUMB = [[((0, 0, 1), .15)], [((0, 0, 1), .15)], [((0, 0, 1), .1)]]
GROW = 1.10     # a big man's hands
def frame_of(up, fwd):
    up = V(up).normalized(); f = V(fwd); f = (f - up * f.dot(up)).normalized(); return Matrix((f, up, f.cross(up))).transposed()

def seat(H, posed, X, centre, axis, fwd, flip):
    """rigid placement: the curl of the fingers lands on the grip; index finger towards +axis. flip mirrors to a right hand"""
    def jt(b): r, t = X[b]; return r @ H.J[b] + t
    pts = [jt(f'{f}_0{j}_l') for f in ('index', 'middle', 'ring', 'pinky') for j in (1, 2, 3)]
    ax = V(jt('index_01_l') - jt('pinky_01_l')).normalized(); c, r = circle(pts, ax)
    src = frame_of(ax, H.fwd); dst = frame_of(axis, fwd)
    S_ = Matrix.Scale(-1, 3, V((0, 0, 1))) if flip else Matrix.Identity(3)
    R = dst @ S_ @ src.transposed()
    print('grip radius', round(r, 4))
    return lambda p: V(centre) + GROW * (R @ (V(p) - c))

# ------------------------------------------------------------------ forearm: armour plates over synthetic muscle
def smooth(a, b, x): x = min(1, max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x)
def lerp(tab, t):
    for (a, x), (b, y) in zip(tab, tab[1:]):
        if t <= b: k = max(0, (t - a) / (b - a)); k = k * k * (3 - 2 * k); return x + (y - x) * k
    return tab[-1][1]
WIDE = [(0, .0345), (.08, .0335), (.20, .0400), (.36, .0520), (.54, .0625), (.70, .0655), (.86, .0600), (1, .0560)]
DEEP = [(0, .0270), (.08, .0265), (.20, .0325), (.36, .0440), (.54, .0540), (.70, .0575), (.86, .0560), (1, .0540)]
def forearm(part, wrist, elbow, back, side):
    """back: direction the back of the forearm faces (towards the camera); side = +1 thumb side sign"""
    W, E = V(wrist), V(elbow); ax = (E - W).normalized(); up = V(back); up = (up - ax * up.dot(ax)).normalized(); rt = ax.cross(up); L = (E - W).length
    def shape(t, a):
        """bare arm: muscle bellies over a flattened oval. a = 0 at the back of the arm"""
        ca, sa = math.cos(a), math.sin(a); x, y = lerp(WIDE, t), lerp(DEEP, t); k = (abs(ca) ** 2.35 / y ** 2.35 + abs(sa) ** 2.35 / x ** 2.35) ** (-1 / 2.35)
        def belly(a0, wa, t0, wt, h):
            d = math.atan2(math.sin(a - a0), math.cos(a - a0)); return h * math.exp(-(d / wa) ** 2 - ((t - t0) / wt) ** 2)
        k += belly(side * 1.15, .52, .60, .26, .0085) + belly(-side * .55, .42, .62, .24, .0055) + belly(-side * 2.3, .6, .55, .26, .0070) + belly(side * .28, .22, .50, .30, .0030)
        k -= belly(side * .72, .13, .52, .28, .0030) + belly(-side * 1.15, .15, .52, .28, .0032)
        return k
    def pt(t, a, off=0.0): r = shape(t, a) + off; return W + ax * (t * L) + (up * math.cos(a) + rt * math.sin(a)) * r
    # synthetic muscle: twisted strands
    bm = bmesh.new(); nt, na = 34, 104; rows = []
    for i in range(nt + 1):
        t = i / nt; row = []
        for j in range(na):
            a = 2 * math.pi * j / na; tw = a + .55 * t; g = abs(math.sin(tw * 16)) ** .7; g2 = abs(math.sin(tw * 5.0 + 1)) ** .5
            row.append(bm.verts.new(pt(t, a, -.0062 + .0022 * g + .0016 * g2)))
        rows.append(row)
    for i in range(nt):
        for j in range(na): bm.faces.new((rows[i][j], rows[i + 1][j], rows[i + 1][(j + 1) % na], rows[i][(j + 1) % na]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces); add(part, bm, 'fibre', True)
    # armour plates: patches of the arm surface with thickness, cut on slants
    def plate(t0, t1, a0, a1, off=.0035, thick=.0045, mat='armour', slant0=0.0, slant1=0.0, ridge=0.0, notch=None, nt=9, na=11):
        bm = bmesh.new(); top, bot = [], []
        for i in range(nt + 1):
            r1, r2 = [], []
            for j in range(na + 1):
                v = j / na; a = a0 + (a1 - a0) * v; u = i / nt
                s0 = t0 + slant0 * (v - .5); s1 = t1 + slant1 * (v - .5); t = s0 + (s1 - s0) * u
                o = off + ridge * math.exp(-((v - .5) / .16) ** 2)
                if notch and notch[0] < u < notch[1] and notch[2] < v < notch[3]: o -= notch[4]
                r1.append(bm.verts.new(pt(t, a * 1.0, o))); r2.append(bm.verts.new(pt(t, a, o - thick)))
            top.append(r1); bot.append(r2)
        for i in range(nt):
            for j in range(na):
                bm.faces.new((top[i][j], top[i][j + 1], top[i + 1][j + 1], top[i + 1][j])); bm.faces.new((bot[i][j], bot[i + 1][j], bot[i + 1][j + 1], bot[i][j + 1]))
        for i in range(nt):
            for j in (0, na): bm.faces.new((top[i][j], top[i + 1][j], bot[i + 1][j], bot[i][j]))
        for j in range(na):
            for i in (0, nt): bm.faces.new((top[i][j], bot[i][j], bot[i][j + 1], top[i][j + 1]))
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces); o = add(part, bm, mat)
        me = o.data
        for p in me.polygons: p.use_smooth = True
        o.modifiers.new('w', 'EDGE_SPLIT').split_angle = math.radians(38); return o
    s = side
    def pl(t0, t1, a0, a1, **k): return plate(t0, t1, a0 if s > 0 else -a1, a1 if s > 0 else -a0, **k)
    # back of the arm: long tapering blade with a recessed light channel, then flanks and underside
    pl(.215, .74, -.40, .56, ridge=.0020, slant0=.07, slant1=-.09, notch=(.10, .72, .44, .56, .0030), nt=18, na=18)
    pl(.255, .72, .64, 1.52, slant0=-.06, slant1=.05, off=.0045, mat='armour')
    pl(.285, .70, -1.34, -.48, slant0=.06, slant1=.05, off=.0040, mat='armour')
    pl(.30, .66, 1.64, 2.50, off=.0030, mat='armour2', slant0=.05); pl(.32, .66, -2.42, -1.46, off=.0030, mat='armour2', slant0=-.05)
    pl(.215, .30, .74, 1.36, off=.0030, mat='armour2', slant0=.03); pl(.60, .69, -.98, -.62, off=.0066, mat='armour2')
    pl(.36, .50, .90, 1.24, off=.0068, mat='armour2', notch=(.2, .8, .2, .8, .0016)); pl(.42, .47, -1.05, -.74, off=.0062, mat='armour2')
    # elbow cuff and sleeve
    pl(.76, .80, -math.pi, math.pi, off=.0070, thick=.010, mat='armour2', nt=2, na=48)
    for k in range(5): pl(.812 + k * .040, .848 + k * .040, -math.pi, math.pi, off=.0058 + .0022 * (k % 2) + .001 * k, thick=.012, mat='cloth', nt=3, na=44)
    # wrist: collar, glowing band, round control, pistons
    pl(.045, .135, -math.pi, math.pi, off=.0062, thick=.010, mat='armour', nt=4, na=52); pl(.030, .048, -math.pi, math.pi, off=.0080, thick=.012, mat='armour2', nt=2, na=52); pl(.132, .150, -math.pi, math.pi, off=.0080, thick=.012, mat='armour2', nt=2, na=52)
    for a0, a1 in ((-1.25, -.42), (.42, 1.25), (1.75, 2.7), (-2.7, -1.75)): pl(.072, .106, a0, a1, off=.0070, thick=.002, mat='cyan', nt=2, na=16)
    c = pt(.090, 0, .006); n = (c - (W + ax * (.09 * L))).normalized()
    for r, h, mt in ((.0165, .0050, 'armour2'), (.0128, .0062, 'cyan'), (.0098, .0072, 'armour'), (.0042, .0082, 'cyan')): add(part, rod(c - n * .004, c + n * h, r, r * .96, 32), mt)
    for a in (.62, .98, -.62, -.98, 2.0, -2.0):
        p0, p1 = pt(.150, a, .0015), pt(.262, a * .96, .0022); d = p1 - p0
        add(part, rod(p0, p0 + d * .55, .0052, None, 16), 'armour2', True); add(part, rod(p0 + d * .5, p1, .0031, None, 14), 'edge', True)
        for q in (.02, .16, .50): add(part, rod(p0 + d * q, p0 + d * (q + .07), .0062, None, 16), 'edge')
    for a in (.80, -.80, 2.35, -2.35): add(part, tube([pt(.145, a, .001), pt(.19, a + .1, .005), pt(.24, a + .05, .002), pt(.30, a, -.003)], .0021), 'rubber', True)
    # light line in the blade, side slots, screws, code marks
    mid = lambda t: .08 * s
    bm = bmesh.new(); ln = []
    for i in range(17):
        t = .285 + i / 16 * .30; ln.append((bm.verts.new(pt(t, mid(t) - .030, .0044)), bm.verts.new(pt(t, mid(t) + .030, .0044))))
    for a, b in zip(ln, ln[1:]): bm.faces.new((a[0], a[1], b[1], b[0]))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces); o = add(part, bm, 'cyan'); 
    if o.data.polygons[8].normal.dot(up) < 0: o.data.flip_normals()
    for t, a in ((.245, -.24), (.245, .40), (.69, -.28), (.68, .40), (.29, .76), (.29, 1.38), (.67, .80), (.67, 1.38), (.32, -.60), (.32, -1.2), (.66, -.60), (.66, -1.2)):
        a *= s; c = pt(t, a, .0040); n = (c - (W + ax * (t * L))).normalized(); o = add(part, rod(c, c + n * .0028, .0038, .0033, 16), 'edge'); cut(o, rod(c + n * .001, c + n * .005, .0018, None, 6))
    for k in range(4): pl(.545 + k * .017, .553 + k * .017, .86, 1.28, off=.0052, thick=.002, mat='dark', nt=1, na=6)
    return pt, W, ax, L

def umbilical(w):
    """the data lead between the weapon and the port on his right wrist"""
    w = V(w)
    add('frame', cube(-.0190, .000, .186, .016, .018, .022, (.5, 0, 0)), 'armour2', mods=[bevel(.002)]); add('frame', rod((-.0190, -.004, .194), (-.0190, -.014, .202), .0070, None, 20), 'edge')
    for k, (r, mt) in enumerate(((.0040, 'rubber'), (.0018, 'copper'), (.0018, 'red_w'))):
        o = V((0, .004 - k * .0052, .003 * k)); add('frame', tube([V((-.0190, -.012, .200)) + o * .3, V((-.030, -.040, .222)) + o, V((-.030, -.074, .232)) + o, w + V((-.026, .030, .030)) + o, w + V((-.004, .034, .046)) + o * .4], r, sub=8), mt, True)
def arms():
    H = Hand(); H.fwd = H.fwd
    # Left: fist round the foregrip, thumb up the side of the handguard; "open" for the reload
    curl = fingers(.94, 1.10, .62); posed, X = H.pose(curl, THUMB); fwd = V((.34, .22, -.92)); put = seat(H, posed, X, (.0, -.049, -.2195), (0, 1, -.11), fwd, False)
    posed, X = H.pose(*H.reach(put, curl, THUMB, tip=(.0230, -.0140, -.2080), mid=(.0060, -.0100, -.1900)))
    openp, _ = H.pose(fingers(.30, .42, .30), [[((0, 0, 1), -.18)], [], []], .05)
    hand_mesh('armL', H, posed, put, openp); w = put(H.J['hand_l']); armour_hand('armL', H, X, put)
    forearm('armL', w + (w - put(H.J['middle_01_l'])).normalized() * -.002, w + V((-.60, -.29, .60)).normalized() * .39, V((-.35, .85, .35)), 1)
    # Right: round the pistol grip, first finger on the trigger, thumb across the left side
    curl = fingers(.93, 1.04, .60); posed, X = H.pose(curl, THUMB); put = seat(H, posed, X, (.0, -.070, .1395), (0, 1, -.24), V((.16, .10, -1)), True)
    curl, thumb = H.reach(put, curl, THUMB, index=(.0, -.030, .055)); posed, X = H.pose(*H.reach(put, curl, thumb, tip=(-.0300, -.026, .098), mid=(-.0300, -.018, .128)))
    hand_mesh('armR', H, posed, put); w = put(H.J['hand_l']); armour_hand('armR', H, X, put); umbilical(w)
    forearm('armR', w, w + V((.50, -.34, .72)).normalized() * .39, V((-.10, .90, .25)), -1)

def armour_hand(part, H, X, put):
    """knuckle guards, finger plates and a plate on the back of the hand, riding on the posed bones"""
    def jt(b): r, t = X[b]; return r @ H.J[b] + t
    back0 = -V(H.palm)
    def slab(p, q, up, w, h, l, mat, lift):
        c = (V(p) + V(q)) / 2; z = (V(q) - V(p)).normalized(); y = (V(up) - z * V(up).dot(z)).normalized(); x = y.cross(z); M = Matrix((x, y, z)).transposed().to_4x4()
        bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1.0); bm.transform(Matrix.Diagonal((w, h, l, 1)))
        for v in bm.verts:
            if v.co.y > 0: v.co.x *= .72; v.co.z *= .84
        bm.transform(Matrix.Translation(c + y * lift) @ M)
        for v in bm.verts: v.co = put(v.co)
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces); add(part, bm, mat, mods=[bevel(.0016, 2, 20)])
    for f, w in (('index', .0175), ('middle', .0180), ('ring', .0170), ('pinky', .0150)):
        r1, _ = X[f'{f}_01_l']; a, b, c = jt(f'{f}_01_l'), jt(f'{f}_02_l'), jt(f'{f}_03_l'); up = r1 @ np.array(back0); r2, _ = X[f'{f}_02_l']; up2 = r2 @ np.array(back0)
        slab(a + (b - a) * .16, a + (b - a) * .84, up, w, .0062, .60 * np.linalg.norm(b - a) + .004, 'armour', .0098)
        slab(a - (b - a) * .20, a + (b - a) * .10, up + np.array(back0), w * 1.08, .0080, .0150, 'armour2', .0125)
        slab(b - (c - b) * .10, b + (c - b) * .22, up2 + up, w * .92, .0055, .0110, 'armour2', .0090)
    k, h = (jt('index_01_l') + jt('pinky_01_l')) / 2, jt('hand_l'); m = jt('middle_01_l')
    slab(h + (m - h) * .26, h + (m - h) * .78, back0, .050, .0070, .044, 'armour2', .0155); slab(h + (m - h) * .34, h + (m - h) * .70, back0, .030, .0045, .026, 'armour', .0205)
    slab(h + (m - h) * .47, h + (m - h) * .57, back0, .018, .0016, .0032, 'cyan', .0232)
    a, b = jt('thumb_02_l'), jt('thumb_03_l'); r, _ = X['thumb_02_l']; t0 = np.cross(H.fwd, H.palm)
    slab(a + (b - a) * .1, a + (b - a) * .8, r @ (np.array(back0) * .8 + H.across * .6), .0165, .0055, .022, 'armour', .0100)

# ------------------------------------------------------------------ join, unwrap, bake, export
def finish():
    out = []
    for o in bpy.data.objects: o.name = 'piece'
    for m in bpy.data.meshes: m.name = 'piece'
    for part, obs in PARTS.items():
        for o in obs:
            bpy.context.view_layer.objects.active = o
            for md in list(o.modifiers):
                if o.data.shape_keys: continue
                bpy.ops.object.modifier_apply(modifier=md.name)
        glow = [o for o in obs if o.data.materials[0].name in GLOW]; solid = [o for o in obs if o not in glow and not o.data.shape_keys]; keyed = [o for o in obs if o.data.shape_keys]
        for tag, group in (('', solid), ('_hand', keyed)) + tuple(('_' + g, [o for o in glow if o.data.materials[0].name == g]) for g in GLOW):
            if not group: continue
            bpy.ops.object.select_all(action='DESELECT')
            for o in group: o.select_set(True)
            bpy.context.view_layer.objects.active = group[0]
            if len(group) > 1: bpy.ops.object.join()
            o = bpy.context.view_layer.objects.active; o.name = part + tag if not (part.endswith('glass')) else part; o.data.name = o.name; out.append(o)
    return out
def look(names):
    show = 'pistol' if any(n.startswith('p') for n in names) else 'smg' if '--smg' in sys.argv else 'rifle'
    for o in bpy.data.objects: o.hide_render = o.name.split('_')[0] in (('frame', 'trigger', 'bolt', 'mag', 'glass') if show == 'pistol' else ('pframe', 'ptrigger', 'drum', 'pglass')) or (show == 'pistol' and o.name.startswith('armL')) if show != 'smg' else False
    SC.render.engine = 'CYCLES'; SC.cycles.samples = 10; SC.cycles.use_denoising = True; SC.render.resolution_x, SC.render.resolution_y = (640, 360) if '--quick' in sys.argv else (1120, 630)
    w = bpy.data.worlds.new('w'); SC.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.35, .42, .5, 1); w.node_tree.nodes['Background'].inputs[1].default_value = .5
    for loc, e, c in (((-1.2, 1.3, .6), 26, (1, .95, .9)), ((1.4, .9, -1.4), 40, (.5, .9, 1)), ((-1.5, .1, -1.2), 22, (1, .35, .7)), ((.6, 1.6, 1.0), 14, (1, 1, 1))):
        l = bpy.data.objects.new('l', bpy.data.lights.new('l', 'AREA')); l.data.energy = e; l.data.size = .8; l.data.color = c; SC.collection.objects.link(l); l.location = loc; l.rotation_euler = (V((0, 0, -.1)) - V(loc)).to_track_quat('-Z', 'Y').to_euler()
    cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); SC.collection.objects.link(cam); SC.camera = cam; cam.data.clip_start = .01
    # name: position, target, field of view
    views = dict(sleft=((-.62, .10, .02), (0, .0, -.03), 58), sright=((.62, .16, -.02), (0, .0, -.03), 58), sback=((-.26, .30, .40), (0, .04, -.03), 50), sfront=((-.34, .16, -.52), (0, .03, -.05), 50), pleft=((-.85, .12, -.12), (0, .03, -.12), 50), pback=((-.35, .30, .42), (0, .04, -.1), 50), pads=((0, .1665, .24), (0, .1665, -1), 52), hip=((-.17, .245, .40), (-.075, .10, -.4), 62), left=((-1.0, .12, -.08), (0, .0, -.08), 60), right=((1.0, .2, -.08), (0, .0, -.08), 60), handL=((-.32, .10, -.02), (0, -.03, -.2), 50), handR=((-.24, .02, .22), (0, -.06, .12), 60), ads=((0, .1662, .34), (0, .1662, -1), 52))
    for n in names:
        p, t, fov = views[n]; cam.location = p; d = V(t) - V(p); f = -d.normalized(); r = V((0, 1, 0)).cross(f).normalized(); cam.matrix_world = Matrix.Translation(p) @ Matrix((r, f.cross(r), f)).transposed().to_4x4()
        cam.data.angle = math.radians(fov); SC.render.filepath = f'/tmp/nf/vm_{n}.png'; SC.view_settings.view_transform = 'Standard'; bpy.ops.render.render(write_still=True)
ATLAS = dict(smg=('sframe', 'strigger', 'sbolt', 'smag')) if '--smg' in sys.argv else dict(gun=('frame', 'trigger', 'bolt', 'mag'), pistol=('pframe', 'ptrigger', 'drum'), arms=('armL', 'armL_hand', 'armR', 'armR_hand'))
def bake(name, obs, keep=False):
    """base colour, occlusion/roughness/metal and normals for one group of parts, on one shared layout"""
    import time
    size = SIZE; t0 = time.time()
    for o in bpy.data.objects: o.hide_render = o not in obs; o.select_set(o in obs)
    bpy.context.view_layer.objects.active = obs[0]
    for o in obs if not keep else ():
        while o.data.uv_layers: o.data.uv_layers.remove(o.data.uv_layers[0])
        o.data.uv_layers.new(name='UVMap')
    if not keep: bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=math.radians(62), island_margin=.0012, area_weight=.2); bpy.ops.object.mode_set(mode='OBJECT')
    mats = {m for o in obs for m in o.data.materials if m}; SC.render.engine = 'CYCLES'; SC.cycles.device = 'CPU'; SC.render.bake.margin = 5
    def run(tag, wire, samples, colour, kind='EMIT'):
        im = bpy.data.images.new(name + tag, size, size, alpha=False); im.colorspace_settings.name = 'sRGB' if colour else 'Non-Color'; undo = []
        for m in mats:
            N, L = m.node_tree.nodes, m.node_tree.links; q = N.new('ShaderNodeTexImage'); q.image = im; N.active = q; undo.append((m, q, None, None))
            if wire:
                out = next(n for n in N if n.type == 'OUTPUT_MATERIAL'); old = out.inputs[0].links[0].from_socket; e = N.new('ShaderNodeEmission'); wire(m, N, L, e); L.new(e.outputs[0], out.inputs[0]); undo[-1] = (m, q, e, (old, out))
        SC.cycles.samples = samples; SC.cycles.use_denoising = False; bpy.ops.object.bake(type=kind)
        im.filepath_raw = f'{RAW}/{name}_{tag}.png'; im.file_format = 'PNG'; im.save()
        for m, q, e, back in undo:
            if e: m.node_tree.links.new(back[0], back[1].inputs[0]); m.node_tree.nodes.remove(e)
            m.node_tree.nodes.remove(q)
        print(name, tag, round(time.time() - t0), flush=True)
    def socket(L, N, b, key, to):
        i = b.inputs[key]
        if i.links: L.new(i.links[0].from_socket, to)
        else: to.default_value = i.default_value
    def colour(m, N, L, e): socket(L, N, N['Principled BSDF'], 'Base Color', e.inputs[0])
    def orm(m, N, L, e):
        c = N.new('ShaderNodeCombineColor'); a = N.new('ShaderNodeAmbientOcclusion'); a.samples = 10; a.inputs['Distance'].default_value = .035
        L.new(a.outputs['AO'], c.inputs[0]); socket(L, N, N['Principled BSDF'], 'Roughness', c.inputs[1]); socket(L, N, N['Principled BSDF'], 'Metallic', c.inputs[2]); L.new(c.outputs[0], e.inputs[0])
    run('base', colour, 6, True); run('orm', orm, 5, False); run('normal', None, 5, False, 'NORMAL')
RAW = os.path.join(HERE, 'raw', 'viewmodel')
def export(obs):
    for o in bpy.data.objects: o.select_set(o in obs); o.hide_render = False
    for g, names in ATLAS.items():
        m = bpy.data.materials.new(g)
        for o in obs:
            if o.name in names: o.data.materials.clear(); o.data.materials.append(m)
    bpy.ops.export_scene.gltf(filepath=f"{RAW}/{'smg' if '--smg' in sys.argv else 'viewmodel'}.glb", export_format='GLB', use_selection=True, export_yup=False, export_materials='PLACEHOLDER', export_apply=False, export_morph=True, export_morph_normal=True, export_animations=False, export_skins=False)
if __name__ == '__main__':
    # --smg builds and bakes the submachine gun on its own (models/smg.glb), leaving the rest as it was
    if '--smg' in sys.argv: smg()
    else:
        if '--arms' not in sys.argv: rifle(); pistol()
        arms()
    obs = finish(); os.makedirs(RAW, exist_ok=True)
    for o in obs: print(o.name, len(o.data.vertices), sum(len(p.vertices) - 2 for p in o.data.polygons), flush=True)
    if '--look' in sys.argv: look(sys.argv[sys.argv.index('--look') + 1].split(','))
    if '--bake' in sys.argv:
        for g, names in ATLAS.items(): bake(g, [o for o in obs if o.name in names])
        export(obs)

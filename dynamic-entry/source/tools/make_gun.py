# TAKE BACK: the first-person carbine, pistol and gloved hands, modelled after the Sanatorium clip.
# An M4-pattern carbine (flat-top upper, quad rail with ladder covers, A-frame front sight, birdcage,
# weapon light on the left rail, a 4x prism scope with rubber armour and a red fibre tip, ribbed
# polymer magazine, A2-style grip, six-position stock) and a polymer pistol with a slide-mounted red dot.
# Hands are the CC0 MakeHuman base mesh posed round the grips: fingerless black gloves, bare finger ends,
# black jacket sleeves. Colour, edge wear, roughness, metal, occlusion and rounded edges are baked with
# Cycles into three texture sets (gun, pistol, arms). Game space: x right, y up, -z forward, metres.
# The carbine's bore is at y = 0, the pistol's at y = .022.
# Run: /tmp/bvenv/bin/python tools/make_gun.py [--look view,view] [--bake] [--size 2048]
#   needs: pip install bpy (5.x) and a sparse clone of mpfb2 at /tmp/ext/mpfb2 (see make_people.py)
# Helper code (surfaces, solids, the hand poser, the baker) is copied from NIGHTFALL's make_viewmodel.py.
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
    return m
def flat(name, col, strength=1.0):
    m, t, N, L = nodes(name); b = N['Principled BSDF']; b.inputs['Base Color'].default_value = col + (1,); b.inputs['Emission Color'].default_value = col + (1,); b.inputs['Emission Strength'].default_value = strength; return m
MAT = {
    'anod': surface('anod', (.022, .023, .024), .52, .45, wear=.55, wearcol=(.28, .29, .30), radius=.0010, scratch=.85, tone=.16, grime=.5),
    'park': surface('park', (.022, .023, .022), .62, .7, wear=.8, wearcol=(.34, .35, .35), radius=.0009, grime=.6, scratch=.6),
    'poly': surface('poly', (.024, .025, .026), .66, .0, wear=.35, wearcol=(.09, .093, .095), bump=.6, bscale=560, radius=.0013, grime=.55, scratch=.6),
    'stipple': surface('stipple', (.022, .023, .024), .78, .0, wear=.15, wearcol=(.07, .07, .075), bump=1.4, bscale=900, radius=.0012),
    'rubber': surface('rubber', (.016, .016, .017), .85, .0, bump=.8, bscale=600, radius=.0015, grime=.5),
    'edge': surface('edge', (.20, .205, .21), .30, .95, wear=.5, wearcol=(.55, .56, .57)),
    'black': surface('black', (.006, .006, .007), .5, .3, grime=.2),
    'white_w': surface('white_w', (.55, .55, .52), .5, .0, grime=.6),
    'glove': surface('glove', (.017, .0175, .0185), .70, .0, bump=1.0, bscale=260, tone=.3, radius=.002),
    'skin': surface('skin', (.019, .0195, .021), .72, .0, bump=1.0, bscale=260, tone=.3, radius=.002),
    'nail': surface('nail', (.019, .0195, .021), .72, .0),
    'cloth': surface('cloth', (.021, .022, .025), .9, .0, bump=1.2, bscale=900, tone=.3, grime=.45),
    'webbing': surface('webbing', (.024, .025, .020), .92, .0, bump=1.3, bscale=1500, tone=.25, grime=.55, radius=.0015),
    'velcro': surface('velcro', (.03, .032, .035), .95, .0, bump=1.5, bscale=1400, tone=.2),
    'fde': surface('fde', (.026, .027, .028), .6, .0, wear=.5, wearcol=(.20, .20, .21), radius=.0012, scratch=.75, tone=.22, grime=.8, bump=.55, bscale=820, wearrough=.32),
    'fdepoly': surface('fdepoly', (.030, .031, .033), .74, .0, wear=.45, wearcol=(.16, .16, .17), bump=.7, bscale=560, radius=.0014, grime=.7, scratch=.6),
    'gold': surface('gold', (.45, .33, .14), .45, 1.0, wear=.25, wearcol=(.75, .62, .35), radius=.0008, grime=.45, tone=.08),
    'slide': surface('slide', (.034, .035, .038), .34, .85, wear=.6, wearcol=(.52, .53, .55), radius=.0010, scratch=.55, tone=.12, grime=.5, bump=.2, bscale=950),
    'shell': surface('shell', (.20, .028, .024), .5, .0, wear=.3, wearcol=(.42, .10, .08), bump=.25, bscale=700, radius=.0009, grime=.35, tone=.14),
    'red': flat('red', (1.0, .08, .03)), 'glass': flat('glass', (.05, .08, .1), 0),
}
GLOW = ('red', 'glass')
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

# ------------------------------------------------------------------ carbine
RAIL_W = .0212
def rail(part, axis_pos, z0, z1, side='top', mat='anod', base=True):
    """a Picatinny rail: base strip plus dovetail teeth every 10 mm. side: top, left, right, bottom"""
    def place(bm):
        if side == 'top': return bm
        a = {'left': math.pi / 2, 'right': -math.pi / 2, 'bottom': math.pi}[side]
        bm.transform(Matrix.Rotation(a, 4, 'Z')); return bm
    h = axis_pos
    if base: add(part, place(front([(-RAIL_W / 2 + .001, h), (RAIL_W / 2 - .001, h), (RAIL_W / 2 - .001, h + .0035), (-RAIL_W / 2 + .001, h + .0035)], z0, z1)), mat, mods=[bevel(.0005, 1)])
    n = int((z1 - z0) / .010)
    for i in range(n):
        za = z1 - .0012 - i * .010; zb = za - .0050
        if zb < z0: break
        tooth = [(-RAIL_W / 2 + .0035, h + .0035), (RAIL_W / 2 - .0035, h + .0035), (RAIL_W / 2, h + .0062), (RAIL_W / 2 - .0018, h + .0080), (-RAIL_W / 2 + .0018, h + .0080), (-RAIL_W / 2, h + .0062)]
        add(part, place(front(tooth, zb, za)), mat, mods=[bevel(.0004, 1, 40)])
    # the continuous spine between the teeth
    add(part, place(front([(-RAIL_W / 2 + .0035, h + .0035), (RAIL_W / 2 - .0035, h + .0035), (RAIL_W / 2 - .0040, h + .0058), (-RAIL_W / 2 + .0040, h + .0058)], z0 + .001, z1 - .001)), mat)

def knurl_ring(part, a, b, r, n, mat):
    """a knurled knob: a cylinder with n raised ribs"""
    add(part, rod(a, b, r * .9, None, 32), mat, True)
    A, B = V(a), V(b); d = (B - A).normalized(); u = d.orthogonal().normalized(); w = d.cross(u)
    for i in range(n):
        t = 2 * math.pi * i / n; o = (u * math.cos(t) + w * math.sin(t)) * r * .93
        add(part, rod(A + o, B + o, r * .1, None, 6), mat)

def rifle_m4():
    P = 'frame'
    # ---- upper receiver: flat-top, its rear sight rail, ejection port, forward assist, brass deflector
    up_sec = [(-.0118, -.0120), (.0118, -.0120), (.0118, .0090), (.0104, .0150), (.0080, .0200), (-.0080, .0200), (-.0104, .0150), (-.0118, .0090)]
    up = add(P, front(up_sec, -.100, .085), 'anod', mods=[bevel(.0011, 2)])
    cut(up, cube(.0125, .0045, -.0175, .006, .0125, .058))                         # ejection port
    cut(up, cube(0, .006, .088, .010, .010, .012))                                  # charging handle slot
    for s in (-1, 1): cut(up, cube(s * .0122, -.0035, -.060, .0016, .0080, .060))  # long relief flutes
    add(P, cube(.0098, -.0040, -.0175, .0035, .0040, .056), 'park', mods=[bevel(.0006)])        # dust cover, open, hanging below the port
    add(P, cube(.0112, -.0076, -.0175, .0018, .0040, .054, (0, 0, .5)), 'park', mods=[bevel(.0005)])
    rail(P, .0200, -.098, .083, 'top')
    # brass deflector and forward assist on the right
    add(P, poly([(.012, .000), (.040, .000), (.044, .010), (.040, .018), (.020, .018), (.012, .012)], .006, .0132), 'anod', mods=[bevel(.0015, 2)])
    add(P, rod((.0130, .0060, .045), (.0185, .0110, .080), .0068, None, 24), 'anod', True)
    knurl_ring(P, (.0185, .0110, .080), (.0205, .0128, .088), .0062, 18, 'park')
    # bolt carrier seen through the port (moves when firing)
    add('bolt', rod((.0030, .0045, -.048), (.0030, .0045, .040), .0098, None, 28), 'edge', True)
    add('bolt', cube(.0098, .0045, -.030, .0040, .0060, .014), 'park', mods=[bevel(.0006)])
    # charging handle
    add(P, cube(0, .0225, .093, .016, .0055, .018), 'anod', mods=[bevel(.0012, 2)])
    add(P, poly([(.084, .0200), (.100, .0200), (.103, .0250), (.098, .0275), (.086, .0275)], .040, 0), 'anod', mods=[bevel(.0015, 2)])
    add(P, cube(-.0215, .0245, .097, .010, .0050, .010), 'anod', mods=[bevel(.0012, 2)])
    # ---- lower receiver
    lo = add(P, poly([(-.098, -.0120), (-.100, -.064), (-.103, -.071), (-.098, -.078), (-.022, -.078), (-.019, -.071), (-.021, -.032), (.032, -.032), (.040, -.028), (.090, -.028), (.098, -.020), (.100, -.0120), (.104, .016), (.094, .018), (.088, -.0120)], .0250), 'anod', mods=[bevel(.0016, 2)])
    cut(lo, cube(0, -.074, -.060, .0195, .020, .068))                              # mag well mouth
    for s in (-1, 1):
        add(P, poly([(-.094, -.020), (-.096, -.060), (-.090, -.066), (-.034, -.066), (-.028, -.060), (-.028, -.020)], .0012, s * .0128), 'anod', mods=[bevel(.0005)])   # raised magwell panel
        for z in (-.086, .078): add(P, rod((s * .0118, -.0080, z), (s * .0138, -.0080, z), .0034, None, 20), 'park'); add(P, rod((s * .0136, -.0080, z), (s * .0141, -.0080, z), .0024, None, 16), 'edge')   # takedown pins
    # selector (left), bolt catch (left), magazine release (right), trigger pin heads
    add(P, rod((-.0125, -.0190, .052), (-.0142, -.0190, .052), .0052, None, 24), 'park')
    add(P, poly([(.052, -.0175), (.032, -.0160), (.028, -.0185), (.032, -.0215), (.052, -.0210)], .0026, -.0152), 'park', mods=[bevel(.0007)])
    add(P, poly([(-.030, -.045), (-.018, -.030), (-.012, -.032), (-.016, -.050), (-.026, -.052)], .0024, -.0136), 'park', mods=[bevel(.0006)])
    add(P, rod((.0125, -.036, -.018), (.0150, -.036, -.018), .0042, None, 20), 'park')
    add(P, poly([(-.028, -.028), (-.008, -.028), (-.008, -.046), (-.028, -.046)], .0018, .0132), 'anod', mods=[bevel(.0004)])
    for s in (-1, 1):
        for z in (.006, .030): add(P, rod((s * .0124, -.0225, z), (s * .0134, -.0225, z), .0021, None, 12), 'edge')
    # trigger guard (a U strip) and trigger
    add(P, poly([(-.020, -.031), (-.018, -.048), (-.010, -.054), (.030, -.054), (.037, -.046), (.038, -.031), (.033, -.031), (.031, -.042), (.027, -.049), (-.008, -.049), (-.013, -.045), (-.015, -.031)], .0110), 'anod', mods=[bevel(.0012, 2)])
    add('trigger', poly([(.0040, -.031), (.0085, -.031), (.0060, -.040), (.0010, -.0475), (-.0010, -.0465), (.0030, -.038)], .0042), 'park', mods=[bevel(.0008, 2)])
    # ---- pistol grip: raked, finger bump, stippled sides
    add(P, poly([(.030, -.030), (.066, -.030), (.074, -.045), (.082, -.075), (.090, -.105), (.094, -.120), (.088, -.131), (.060, -.132), (.054, -.124), (.050, -.105), (.046, -.086), (.044, -.074), (.039, -.065), (.041, -.057), (.037, -.046), (.032, -.038)], .0270), 'stipple', mods=[bevel(.0075, 4)])
    # ---- buffer tube, castle nut, end plate, stock
    add(P, rod((0, .0050, .096), (0, .0050, .285), .0146, None, 32), 'anod', True)
    for i in range(6): add(P, cube(0, -.0094, .135 + i * .0182, .006, .0012, .0040), 'anod')   # adjustment notches under the tube
    cn = add(P, rod((0, .0050, .103), (0, .0050, .112), .0172, None, 32), 'park', True)
    cut(cn, *[cube(.0172 * math.cos(a), .0050 + .0172 * math.sin(a), .1075, .005, .005, .012, (0, 0, a)) for a in (0.4, 1.97, 3.54, 5.11)])
    add(P, poly([(.100, -.008), (.104, -.008), (.106, .028), (.100, .030)], .0300), 'park', mods=[bevel(.0008)])   # end plate
    add(P, rod((-.0175, .0050, .112), (-.0175, .0050, .120), .0050, None, 16), 'edge')                     # QD socket
    st = add(P, poly([(.172, .0215), (.326, .0235), (.334, .0150), (.336, -.056), (.324, -.064), (.302, -.058), (.266, -.026), (.222, -.0155), (.174, -.0110)], .0340), 'poly', mods=[bevel(.0045, 3)])
    cut(st, oval(.300, -.040, .040, .010, -.03, .03, .55))                          # sling slot through the butt
    add(P, poly([(.330, .022), (.344, .022), (.346, -.058), (.332, -.066)], .0380), 'rubber', mods=[bevel(.0030, 3)])  # butt pad
    for i in range(6): add(P, cube(0, .0180 - i * .014, .3455, .0360, .0040, .0012), 'rubber', mods=[bevel(.0005)])
    add(P, poly([(.188, -.016), (.232, -.026), (.236, -.032), (.190, -.024)], .012), 'poly', mods=[bevel(.0018)])    # adjustment lever
    # ---- quad rail handguard and its ladder covers
    oct_ = [(math.cos(a) * .0225, math.sin(a) * .0225) for a in [math.pi / 8 + i * math.pi / 4 for i in range(8)]]
    hg = add(P, front(oct_, -.386, -.104), 'anod', mods=[bevel(.0010)])
    cut(hg, *[cube(s * .0135, .0135, -.130 - i * .028, .012, .012, .014, (0, 0, s * .785)) for s in (-1, 1) for i in range(9)])   # vents on the upper corners
    add(P, rod((0, 0, -.112), (0, 0, -.100), .0250, None, 32), 'park', True)        # barrel nut / delta ring
    for side, (z0, z1) in (('top', (-.383, -.108)), ('left', (-.383, -.108)), ('right', (-.383, -.108)), ('bottom', (-.383, -.108))):
        rail(P, .0225, z0, z1, side)
    # ladder covers: right side full length, left side behind the light, bottom
    def ladder(side, z0, z1):
        a = {'left': math.pi / 2, 'right': -math.pi / 2, 'bottom': math.pi}[side]
        for k in range(int((z1 - z0) / .010)):
            za = z1 - .0012 - k * .010; zb = za - .0050
            bm = front([(-.0118, .0262), (.0118, .0262), (.0118, .0318), (-.0118, .0318)], zb - .0026, za + .0026); bm.transform(Matrix.Rotation(a, 4, 'Z')); add(P, bm, 'poly', mods=[bevel(.0008, 1)])
        for x in (-.0090, 0, .0090):
            bm = front([(x - .0016, .0318), (x + .0016, .0318), (x + .0012, .0335), (x - .0012, .0335)], z0 + .004, z1 - .004); bm.transform(Matrix.Rotation(a, 4, 'Z')); add(P, bm, 'poly', mods=[bevel(.0005, 1)])
    ladder('right', -.350, -.120); ladder('left', -.290, -.120); ladder('bottom', -.350, -.120)
    # ---- barrel, low gas block hidden in the rail, folding front sight standing on the top rail, birdcage
    add(P, rod((0, 0, -.384), (0, 0, -.470), .0096, None, 28), 'park', True)
    add(P, rod((0, 0, -.104), (0, 0, -.384), .0115, None, 24), 'park', True)
    add(P, rod((0, 0, -.360), (0, 0, -.382), .0128, None, 28), 'park', True)
    RT = .0285   # top of the top rail
    add(P, cube(0, RT + .0035, -.372, .0175, .0070, .0200), 'anod', mods=[bevel(.0010, 2)])                       # clamp on the rail
    for s_ in (-1, 1): add(P, rod((s_ * .0088, RT + .0035, -.378), (s_ * .0102, RT + .0035, -.378), .0030, None, 12), 'park')   # clamp screw heads
    add(P, poly([(-.381, RT + .007), (-.363, RT + .007), (-.366, RT + .026), (-.378, RT + .026)], .0130), 'anod', mods=[bevel(.0010, 2)])   # folded-up body
    for s_ in (-1, 1): add(P, poly([(-.378, RT + .022), (-.367, RT + .022), (-.369, RT + .052), (-.376, RT + .052)], .0030, s_ * .0072), 'park', mods=[bevel(.0006, 2)])   # wings
    add(P, rod((0, RT + .024, -.3725), (0, RT + .054, -.3725), .0021, .0016, 10), 'park')                          # post
    add(P, rod((-.0060, RT + .011, -.372), (.0060, RT + .011, -.372), .0018, None, 12), 'edge')                    # hinge pin
    bc = add(P, rod((0, 0, -.470), (0, 0, -.522), .0110, None, 32), 'park', True)
    cut(bc, rod((0, 0, -.49), (0, 0, -.53), .0066, None, 20), *[cube(.0110 * math.cos(a), .0110 * math.sin(a), -.5015, .0050, .0050, .030, (0, 0, a)) for a in (.52, 1.57, 2.62, 3.67, 5.76)])
    # ---- weapon light on the left rail: clamp, body, crenellated bezel, tailcap switch and its cable
    LX, LY = -.0420, .0130
    add(P, poly([(-.372, .002), (-.326, .002), (-.326, .016), (-.372, .016)], .010, -.0285), 'anod', mods=[bevel(.0010)])
    knurl_ring(P, (-.0300, .0090, -.350), (-.0300, .0090, -.340), .0045, 10, 'anod')
    add(P, rod((LX, LY, -.312), (LX, LY, -.396), .0172, None, 36), 'anod', True)
    for i in range(10): add(P, rod((LX, LY, -.334 - i * .0045), (LX, LY, -.3365 - i * .0045), .0180, None, 36), 'anod', True)   # grip rings
    bz = add(P, rod((LX, LY, -.394), (LX, LY, -.428), .0232, .0218, 44), 'anod', True)
    cut(bz, *[cube(LX + .0232 * math.cos(a), LY + .0232 * math.sin(a), -.427, .006, .006, .006, (0, 0, a)) for a in [i * math.pi / 3 for i in range(6)]])
    add(P, rod((LX, LY, -.312), (LX, LY, -.300), .0150, None, 24), 'rubber', True)
    add(P, tube([(LX, LY - .004, -.300), (LX + .002, LY - .012, -.290), (-.026, -.024, -.270), (-.012, -.031, -.246)], .0022), 'rubber', True)
    add(P, cube(-.0060, -.0315, -.232, .010, .0060, .026), 'rubber', mods=[bevel(.0015)])    # pressure pad on the bottom rail
    # ---- 4x prism scope on a flat-top mount with two thumb nuts
    AY = .0620
    add(P, front([(-.0150, .0280), (.0150, .0280), (.0150, .0330), (.0105, .0365), (-.0105, .0365), (-.0150, .0330)], -0.0900, -0.0200), 'anod', mods=[bevel(.0012, 2)])
    for z in (-.076, -.034):
        add(P, rod((-.0150, .0300, z), (-.0215, .0300, z), .0040, None, 16), 'park'); knurl_ring(P, (-.0215, .0300, z), (-.0285, .0300, z), .0062, 16, 'anod')
        add(P, rod((.0150, .0300, z), (.0175, .0300, z), .0034, None, 6), 'park')
    add(P, poly([(-0.0800, .0360), (-0.0280, .0360), (-0.0300, .0450), (-0.0780, .0450)], .0240), 'anod', mods=[bevel(.0020, 2)])
    housing = [(-.0195, AY - .0185), (.0195, AY - .0185), (.0228, AY - .0060), (.0228, AY + .0120), (.0165, AY + .0245), (-.0165, AY + .0245), (-.0228, AY + .0120), (-.0228, AY - .0060)]
    add(P, front(housing, -.096, -0.0200), 'anod', mods=[bevel(.0060, 4)])
    add(P, rod((0, AY, -0.0960), (0, AY, -0.1120), .0210, .0240, 40), 'anod', True)
    add(P, rod((0, AY, -0.1120), (0, AY, -0.1440), .0262, None, 48), 'rubber', True)     # rubber-armoured objective bell
    for i in range(5): add(P, rod((0, AY, -.116 - i * .0058), (0, AY, -.1185 - i * .0058), .0270, None, 48), 'rubber', True)
    ob = add(P, rod((0, AY, -0.1440), (0, AY, -0.1480), .0268, .0262, 48), 'rubber', True); cut(ob, rod((0, AY, -0.1420), (0, AY, -0.1500), .0215, None, 40))
    add(P, rod((0, AY, -0.0210), (0, AY, -0.0150), .0175, .0168, 40), 'anod', True)   # rear face of the housing
    ey = add(P, rod((0, AY, -0.0150), (0, AY, 0.0000), .0162, .0168, 40), 'anod', True); cut(ey, rod((0, AY, -0.0080), (0, AY, 0.0060), .0128, None, 36))
    add(P, rod((0, AY + .0225, -0.0620), (0, AY + .0320, -0.0620), .0085, None, 32), 'anod', True); add(P, rod((0, AY + .0320, -0.0620), (0, AY + .0340, -0.0620), .0078, None, 32), 'park', True)   # elevation cap
    add(P, rod((.0215, AY, -0.0620), (.0315, AY, -0.0620), .0080, None, 32), 'anod', True); add(P, rod((.0315, AY, -0.0620), (.0333, AY, -0.0620), .0074, None, 32), 'park', True)       # windage cap
    add(P, cube(0, AY + .0262, -0.0380, .0080, .0040, .030), 'anod', mods=[bevel(.0012, 2)])       # fibre channel
    add(P, rod((0, AY + .0287, -0.0520), (0, AY + .0287, -0.0240), .0016, None, 12), 'red', True)
    add(P, rod((0, AY + .0255, -0.1000), (0, AY + .0290, -0.0940), .0024, None, 12), 'red')            # lit tip at the front
    for s in (-1, 1): add(P, cube(s * .0233, AY + .0040, -0.0580, .0012, .010, .040), 'anod', mods=[bevel(.0005)])
    # markings
    text(P, 'S', -.0136, -.0300, .046, .0032, 'white_w', -1); text(P, 'F', -.0136, -.0145, .068, .0032, 'white_w', -1)
    text(P, '5.56', -.0141, -.042, -.058, .0040, 'white_w', -1)
    # ---- magazine: curved, ribbed polymer, wide base plate (its own part, it drops on a reload)
    M = 'mag'
    prof = [(-.096, -.064), (-.026, -.064)]
    for i in range(1, 9): t = i / 8; prof.append((-.026 - .026 * t * t - .006 * t, -.064 - .146 * t))
    for i in range(8, 0, -1): t = i / 8; prof.append((-.096 - .030 * t * t - .004 * t, -.064 - .146 * t))
    add(M, poly(prof, .0215), 'poly', mods=[bevel(.0020, 2)])
    for s in (-1, 1):
        for i in range(6):
            t = .18 + i * .1; z0 = -.096 - .030 * t * t - .004 * t; z1 = -.026 - .026 * t * t - .006 * t
            add(M, poly([(z0 + .010, -.064 - .146 * t), (z1 - .010, -.064 - .146 * t), (z1 - .011, -.068 - .146 * t), (z0 + .011, -.068 - .146 * t)], .0012, s * .0110), 'poly', mods=[bevel(.0004)])
        add(M, poly([(-.112, -.164), (-.054, -.162), (-.056, -.198), (-.120, -.200)], .0010, s * .0110), 'stipple')
    add(M, poly([(-.134, -.206), (-.054, -.206), (-.050, -.216), (-.056, -.224), (-.132, -.224), (-.138, -.216)], .0260), 'poly', mods=[bevel(.0030, 2)])   # base plate
    add(M, poly([(-.094, -.060), (-.032, -.060), (-.032, -.064), (-.094, -.064)], .0150), 'park')   # feed lips
    add(M, poly([(-.090, -.056), (-.040, -.056), (-.040, -.060), (-.090, -.060)], .0080), 'edge')

# ------------------------------------------------------------------ battle rifle (round 2)
# Our own heavy 7.62 battle rifle in the SCAR-H / HK417 family: a tall monolithic flat-dark-earth upper with a
# full-length top rail, slab-sided polymer handguard with M-LOK slots and a hand stop, heavy barrel with an
# adjustable gas block and a three-port muzzle brake, black lower with the same grip and controls, a folding
# stock with a cheek riser, a straight 20-round 7.62 box magazine, a weapon light on the left, an IR laser
# box on the right, and a 1-6x low-power variable scope in a one-piece cantilever mount with a 45-degree
# offset red dot. The bore stays at y = 0, the scope axis at y = .062 and its eyepiece lens at z = -.0076.
AY = .062
def rifle():
    P = 'frame'
    TOP = .0235          # top of the upper, under the rail
    RT = TOP + .0080     # top of the top rail
    # ---- monolithic upper: receiver and handguard top in one piece
    up_sec = [(-.0150, -.0125), (.0150, -.0125), (.0150, .0175), (.0118, TOP), (-.0118, TOP), (-.0150, .0175)]
    up = add(P, front(up_sec, -.405, .092), 'fde', mods=[bevel(.0012, 2)])
    cut(up, cube(.0150, .0040, -.038, .0060, .0130, .040))                         # ejection port
    cut(up, cube(-.0150, .0080, -.112, .0050, .0050, .120))                        # charging handle slot (left)
    for i in range(6): cut(up, oval(-.190 - i * .034, .0045, .024, .0075, .0130, .0170))      # lightening slots, right
    for i in range(3): cut(up, oval(-.300 - i * .034, .0045, .024, .0075, -.0170, -.0130))    # and left, ahead of the handle
    rail(P, TOP, -.403, .090, 'top', 'black')
    for side in ('left', 'right'): rail(P, .0150, -.403, -.318, side, 'black')
    add(P, cube(.0098, -.0040, -.038, .0035, .0040, .038), 'park', mods=[bevel(.0006)])        # brass deflector lip under the port
    add(P, poly([(.010, .000), (.034, .000), (.038, .010), (.034, .018), (.016, .018)], .006, .0158), 'fde', mods=[bevel(.0015, 2)])
    add('bolt', rod((.0040, .0045, -.062), (.0040, .0045, .034), .0100, None, 28), 'edge', True)
    add('bolt', cube(.0110, .0045, -.040, .0040, .0062, .016), 'park', mods=[bevel(.0006)])
    # non-reciprocating charging handle on the left, folded forward
    add(P, cube(-.0165, .0080, -.088, .0040, .0045, .014), 'park', mods=[bevel(.0010)])
    add(P, poly([(-.098, .006), (-.070, .006), (-.068, .012), (-.096, .013)], .0060, -.0215), 'black', mods=[bevel(.0018, 2)])
    add(P, rod((-.0250, .0095, -.096), (-.0250, .0095, -.076), .0048, None, 16), 'black', True)
    # ---- polymer handguard under the upper: slab sides, M-LOK slots, hand stop
    hg_sec = [(-.0165, -.0125), (.0165, -.0125), (.0165, -.0262), (.0118, -.0340), (-.0118, -.0340), (-.0165, -.0262)]
    hg = add(P, front(hg_sec, -.400, -.102), 'fdepoly', mods=[bevel(.0016, 2)])
    for s in (-1, 1):
        cut(hg, *[oval(-.140 - i * .046, -.0205, .036, .0072, s * .0125, s * .0200) for i in range(6)])
    cut(hg, *[cube(0, -.0340, -.142 - i * .050, .0070, .0060, .032) for i in range(5)])
    rail(P, .0165, -.232, -.168, 'left', 'black', True)
    add(P, poly([(-.322, -.0330), (-.302, -.0330), (-.306, -.0480), (-.317, -.0490)], .0170), 'poly', mods=[bevel(.0025, 2)])   # hand stop
    for s in (-1, 1):
        for z in (-.112, -.392): add(P, rod((s * .0160, -.0195, z), (s * .0172, -.0195, z), .0028, None, 12), 'edge')
    add(P, cube(0, -.0010, -.4045, .0330, .0230, .0035), 'fde', mods=[bevel(.0010)])     # front face of the upper
    for s in (-1, 1):
        add(P, cube(s * .0153, .0055, -.104, .0010, .0330, .0040), 'fde', mods=[bevel(.0004)])          # step where the receiver meets the handguard
        add(P, poly([(-.300, -.0060), (-.268, -.0060), (-.268, .0160), (-.300, .0160)], .0012, s * .0156), 'black', mods=[bevel(.0004)])   # anti-slip panel
        for i in range(5): add(P, cube(s * .0163, .0050, -.297 + i * .0065, .0008, .0200, .0020), 'black')
        add(P, poly([(.004, .010), (.040, .010), (.042, .016), (.006, .016)], .0010, s * .0154), 'black', mods=[bevel(.0003)])
    for s in (-1, 1):
        for z0, z1 in (((-.098, -.060), (.044, .086)) if s > 0 else ((.044, .086),)):
            cut(up, cube(s * .0150, .0110, (z0 + z1) / 2, .0016, .0090, z1 - z0))        # machined pockets on the receiver flanks
        for i in range(3): add(P, rod((s * .0146, .0160, -.020 + i * .030), (s * .0154, .0160, -.020 + i * .030), .0018, None, 8), 'edge')
    for s in (-1, 1):
        for z in (-.130, -.180, -.230, -.280, -.330, -.375): screw(P, s * .0150, .0130, z, s, .0024)
        screw(P, s * .0140, -.0060, .060, s, .0026)
    add(P, poly([(-.090, -.040), (-.040, -.040), (-.040, -.030), (-.090, -.030)], .0010, -.0146), 'edge', mods=[bevel(.0003)])   # serial plate
    text(P, 'SN 0417-TB', -.0152, -.035, -.065, .0028, 'black', -1)
    text(P, 'AR-9 TALON   CAL 5.56', -.0156, -.0015, -.160, .0036, 'white_w', -1)
    text(P, 'METRO ARMS', -.0156, -.0015, .030, .0030, 'white_w', -1)
    add(P, cube(-.0158, -.0060, -.392, .0030, .0110, .014), 'park', mods=[bevel(.0010)]); add(P, rod((-.0172, -.0060, -.392), (-.0200, -.0060, -.392), .0042, None, 18), 'edge')   # QD sling socket
    add(P, rod((0, 0, -.104), (0, 0, -.098), .0130, None, 24), 'park', True)
    # ---- heavy barrel, gas block and regulator, three-port brake
    br = add(P, rod((0, 0, -.404), (0, 0, -.476), .0118, None, 36), 'park', True)
    cut(br, *[cube(.0118 * math.cos(a), .0118 * math.sin(a), -.452, .0040, .0040, .036, (0, 0, a + math.pi / 4)) for a in [i * math.pi / 3 + math.pi / 6 for i in range(6)]])
    add(P, front([(-.0110, -.0090), (.0110, -.0090), (.0110, .0150), (.0080, .0195), (-.0080, .0195), (-.0110, .0150)], -.425, -.405), 'park', mods=[bevel(.0015, 2)])
    add(P, rod((.0110, .0110, -.415), (.0170, .0110, -.415), .0052, None, 18), 'black', True)
    add(P, cube(.0175, .0110, -.415, .0016, .0080, .0022), 'edge')
    bk = add(P, front([(math.cos(a) * .0150, math.sin(a) * .0150) for a in [math.pi / 8 + i * math.pi / 4 for i in range(8)]], -.540, -.476), 'black', mods=[bevel(.0012, 2)])
    cut(bk, *[cube(0, .0010, z, .040, .0115, .0075) for z in (-.489, -.505, -.521)], rod((0, 0, -.545), (0, 0, -.470), .0064, None, 24))
    cut(bk, *[rod((x, .008, z), (x, .020, z), .0018, None, 10) for z in (-.484, -.494) for x in (-.005, .005)])
    add(P, rod((0, 0, -.476), (0, 0, -.471), .0130, None, 32), 'park', True)            # jam nut
    # ---- flip-up sights, folded: front on the rail nose, rear behind the scope
    add(P, cube(0, RT + .0030, -.388, .0190, .0060, .022), 'black', mods=[bevel(.0010, 2)])
    add(P, poly([(-.399, RT + .006), (-.374, RT + .006), (-.376, RT + .013), (-.396, RT + .013)], .0140), 'black', mods=[bevel(.0012, 2)])
    add(P, poly([(.058, RT + .006), (.083, RT + .006), (.081, RT + .014), (.060, RT + .013)], .0150), 'black', mods=[bevel(.0012, 2)])
    for s_ in (-1, 1): add(P, rod((s_ * .0090, RT + .0030, .062), (s_ * .0110, RT + .0030, .062), .0030, None, 12), 'park')
    # ---- lower receiver (black), magwell for the 7.62 magazine
    lo = add(P, poly([(-.100, -.0120), (-.102, -.066), (-.106, -.074), (-.100, -.081), (-.020, -.081), (-.017, -.074), (-.019, -.032), (.032, -.032), (.040, -.028), (.090, -.028), (.098, -.020), (.100, -.0120)], .0280), 'anod', mods=[bevel(.0018, 2)])
    cut(lo, cube(0, -.077, -.060, .0225, .020, .074))
    for s in (-1, 1):
        add(P, poly([(-.096, -.020), (-.098, -.064), (-.092, -.070), (-.032, -.070), (-.026, -.064), (-.026, -.020)], .0012, s * .0143), 'anod', mods=[bevel(.0005)])
        for z in (-.090, .084): add(P, rod((s * .0136, -.0080, z), (s * .0156, -.0080, z), .0034, None, 20), 'park'); add(P, rod((s * .0154, -.0080, z), (s * .0159, -.0080, z), .0024, None, 16), 'edge')
        add(P, rod((s * .0140, -.0190, .052), (s * .0158, -.0190, .052), .0056, None, 24), 'park')                  # ambi selector
        add(P, poly([(.054, -.0170), (.034, -.0158), (.029, -.0185), (.034, -.0218), (.054, -.0212)], .0026, s * .0168), 'park', mods=[bevel(.0007)])
    add(P, poly([(-.030, -.047), (-.016, -.030), (-.010, -.032), (-.014, -.052), (-.026, -.054)], .0024, -.0152), 'park', mods=[bevel(.0006)])   # bolt catch
    add(P, poly([(-.020, -.083), (-.006, -.083), (-.006, -.090), (-.020, -.088)], .0200), 'park', mods=[bevel(.0010)])                          # paddle release
    for s in (-1, 1):
        for z in (.006, .030): add(P, rod((s * .0139, -.0225, z), (s * .0149, -.0225, z), .0021, None, 12), 'edge')
    add(P, poly([(-.020, -.031), (-.018, -.048), (-.010, -.054), (.030, -.054), (.037, -.046), (.038, -.031), (.033, -.031), (.031, -.042), (.027, -.049), (-.008, -.049), (-.013, -.045), (-.015, -.031)], .0120), 'anod', mods=[bevel(.0012, 2)])
    add('trigger', poly([(.0040, -.031), (.0085, -.031), (.0060, -.040), (.0010, -.0475), (-.0010, -.0465), (.0030, -.038)], .0042), 'park', mods=[bevel(.0008, 2)])
    add(P, poly([(.030, -.030), (.066, -.030), (.074, -.045), (.082, -.075), (.090, -.105), (.094, -.120), (.088, -.131), (.060, -.132), (.054, -.124), (.050, -.105), (.046, -.086), (.044, -.074), (.039, -.065), (.041, -.057), (.037, -.046), (.032, -.038)], .0295), 'stipple', mods=[bevel(.0080, 4)])
    add(P, poly([(.084, -.128), (.096, -.124), (.096, -.134), (.086, -.136)], .0270), 'poly', mods=[bevel(.0030, 2)])     # grip cap
    # ---- sling: olive webbing from the front QD swivel, slack under the gun, to the stock's QD swivel
    sl = [(-.0225, -.0075, -.392), (-.0250, -.030, -.375), (-.0290, -.070, -.300), (-.0310, -.100, -.170), (-.0310, -.108, -.020), (-.0290, -.090, .150), (-.0250, -.060, .265), (-.0215, -.043, .300)]
    sb = tube(sl, .0125, 8, 8); bmesh.ops.scale(sb, vec=(.22, 1, 1), verts=sb.verts, space=Matrix.Translation((-.027, 0, 0)).inverted())
    add(P, sb, 'webbing', True)
    for q in (sl[0], sl[-1]): add(P, rod((q[0] - .001, q[1], q[2]), (q[0] - .006, q[1], q[2]), .0055, .0050, 16), 'edge', True)
    add(P, cube(-.0300, -.0860, -.243, .0050, .0120, .0110, (math.radians(38), 0, 0)), 'park', mods=[bevel(.0008)])     # slider buckle
    add(P, cube(-.0310, -.1080, .040, .0045, .0055, .0140), 'webbing', mods=[bevel(.0010)])                               # doubled-back tail
    # ---- folding stock: hinge block, telescoping body with lightening holes, cheek riser, butt pad
    add(P, poly([(.090, .024), (.120, .024), (.122, -.026), (.090, -.030)], .0300), 'anod', mods=[bevel(.0030, 2)])
    add(P, rod((-.0160, .010, .106), (.0160, .010, .106), .0042, None, 18), 'park')
    add(P, poly([(.096, -.004), (.118, -.004), (.118, -.014), (.096, -.014)], .0310), 'black', mods=[bevel(.0015)])     # fold button
    st = add(P, poly([(.120, .0220), (.328, .0240), (.336, .0150), (.338, -.058), (.326, -.066), (.304, -.060), (.248, -.032), (.160, -.020), (.120, -.018)], .0360), 'fdepoly', mods=[bevel(.0048, 3)])
    cut(st, oval(.300, -.040, .040, .010, -.03, .03, .55), oval(.175, .003, .040, .012, -.03, .03), oval(.228, .003, .040, .012, -.03, .03))
    add(P, poly([(.196, .0240), (.300, .0255), (.302, .0330), (.204, .0315)], .0320), 'fdepoly', mods=[bevel(.0050, 3)])   # cheek riser
    add(P, poly([(.206, .0312), (.296, .0326), (.297, .0372), (.210, .0356)], .0270), 'stipple', mods=[bevel(.0040, 3)])  # rubber cheek pad
    for k in range(5): add(P, cube(0, .0228 + k * .00015, .132 + k * .011, .0300, .0018, .0040), 'fdepoly', mods=[bevel(.0006)])   # grip ribs on the stock spine
    for s in (-1, 1): add(P, rod((s * .0160, .0285, .250), (s * .0172, .0285, .250), .0026, None, 10), 'edge')
    for s in (-1, 1):
        for k, y in enumerate((.0150, .0080)): add(P, poly([(.130, y), (.320, y + .002), (.320, y + .0035), (.130, y + .0015)], .0016, s * .0186), 'fdepoly', mods=[bevel(.0005)])
        add(P, poly([(.250, -.034), (.326, -.044), (.326, -.058), (.300, -.058)], .0012, s * .0184), 'black', mods=[bevel(.0004)])
    add(P, rod((0, .022, .120), (0, -.016, .120), .0060, None, 20), 'black', True)                                  # hinge knuckle
    add(P, poly([(.170, -.022), (.214, -.028), (.216, -.034), (.172, -.029)], .0120), 'black', mods=[bevel(.0018)])  # length lever
    add(P, poly([(.332, .023), (.348, .023), (.350, -.060), (.334, -.068)], .0400), 'rubber', mods=[bevel(.0032, 3)])
    for i in range(6): add(P, cube(0, .0180 - i * .014, .3495, .0380, .0040, .0012), 'rubber', mods=[bevel(.0005)])
    add(P, rod((-.0185, -.040, .300), (.0185, -.040, .300), .0050, None, 16), 'park')                              # QD socket
    # ---- weapon light on the left rail
    LX, LY = -.0420, .0050
    add(P, poly([(-.392, -.005), (-.346, -.005), (-.346, .012), (-.392, .012)], .010, -.0250), 'black', mods=[bevel(.0010)])
    knurl_ring(P, (-.0300, .0040, -.372), (-.0300, .0040, -.362), .0045, 10, 'black')
    add(P, rod((LX, LY, -.330), (LX, LY, -.410), .0172, None, 36), 'fde', True)
    for i in range(10): add(P, rod((LX, LY, -.350 - i * .0045), (LX, LY, -.3525 - i * .0045), .0180, None, 36), 'fde', True)
    bz = add(P, rod((LX, LY, -.408), (LX, LY, -.440), .0232, .0218, 44), 'black', True)
    cut(bz, *[cube(LX + .0232 * math.cos(a), LY + .0232 * math.sin(a), -.439, .006, .006, .006, (0, 0, a)) for a in [i * math.pi / 3 for i in range(6)]])
    add(P, rod((LX, LY, -.330), (LX, LY, -.318), .0150, None, 24), 'rubber', True)
    add(P, tube([(LX, LY - .004, -.318), (LX + .002, LY - .012, -.306), (-.024, -.030, -.286), (-.012, -.036, -.262)], .0022), 'rubber', True)
    add(P, cube(-.0060, -.0365, -.250, .010, .0060, .026), 'rubber', mods=[bevel(.0015)])
    # ---- IR laser box on the right rail
    add(P, cube(.0270, .0040, -.360, .0160, .0300, .060), 'fdepoly', mods=[bevel(.0035, 3)])
    add(P, cube(.0230, .0040, -.360, .0080, .0200, .040), 'black', mods=[bevel(.0010)])
    for y in (.0120, -.0030): add(P, rod((.0290, y, -.388), (.0290, y, -.392), .0045, None, 20), 'black', True)
    add(P, rod((.0290, .0120, -.3905), (.0290, .0120, -.3925), .0034, None, 20), 'glass')
    add(P, rod((.0290, -.0030, -.3905), (.0290, -.0030, -.3925), .0034, None, 20), 'glass')
    add(P, rod((.0350, .0100, -.345), (.0365, .0100, -.345), .0042, None, 16), 'black'); add(P, rod((.0350, -.002, -.345), (.0365, -.002, -.345), .0042, None, 16), 'black')
    # ---- holographic sight: square hood over an open window, transverse battery, rear buttons, cross-bolt mount.
    # The reticle is drawn in game on a glass plane in the rear window (no magnification); window centred on y = AY.
    HZ0, HZ1 = -.104, -.026            # front and rear of the hood
    WX, WY = .0150, .0122              # half width and half height of the window
    hood = [(-.0190, RT + .0030), (.0190, RT + .0030), (.0190, AY + WY + .0010), (.0160, AY + WY + .0042), (-.0160, AY + WY + .0042), (-.0190, AY + WY + .0010)]
    hd = add(P, front(hood, HZ0, HZ1), 'black', mods=[bevel(.0016, 3)])
    cut(hd, front([(-WX, AY - WY), (WX, AY - WY), (WX, AY + WY), (-WX, AY + WY)], HZ0 - .01, HZ1 + .01))
    for s_ in (-1, 1): cut(hd, cube(s_ * .0190, AY + .0005, (HZ0 + HZ1) / 2, .0016, .0150, .048))     # shallow pockets on the hood flanks
    # base under the window: sloped nose with the battery cap, rear face with the buttons
    add(P, front([(-.0175, RT), (.0175, RT), (.0175, RT + .0060), (-.0175, RT + .0060)], -.100, -.022), 'black', mods=[bevel(.0010, 2)])   # rail clamp
    add(P, poly([(HZ0 - .012, RT + .0030), (HZ0, RT + .0030), (HZ0, AY - WY - .0005), (HZ0 - .004, AY - WY - .0005)], .0330), 'black', mods=[bevel(.0020, 2)])   # sloped nose
    add(P, rod((.0170, RT + .0130, HZ0 - .002), (.0215, RT + .0130, HZ0 - .002), .0072, None, 32), 'black', True)          # battery cap (right)
    knurl_ring(P, (.0215, RT + .0130, HZ0 - .002), (.0245, RT + .0130, HZ0 - .002), .0070, 20, 'black')
    add(P, rod((-.0170, RT + .0130, HZ0 - .002), (-.0195, RT + .0130, HZ0 - .002), .0068, None, 28), 'black', True)      # battery tube end (left)
    add(P, cube(0, (RT + AY - WY) / 2 + .0010, HZ1 + .0012, .0300, AY - WY - RT - .0040, .0024), 'rubber', mods=[bevel(.0008)])   # rubber button pad
    for x in (-.0085, 0, .0085): add(P, cube(x, (RT + AY - WY) / 2 + .0012, HZ1 + .0028, .0065, .0055, .0016), 'rubber', mods=[bevel(.0010, 2)])
    add(P, rod((.0085, (RT + AY - WY) / 2 + .0012, HZ1 + .0036), (.0085, (RT + AY - WY) / 2 + .0012, HZ1 + .0040), .0014, None, 10), 'white_w')
    # cross-bolt on the left with a big knurled thumb nut, its tail on the right
    add(P, rod((-.0175, RT + .0035, -.060), (-.0230, RT + .0035, -.060), .0042, None, 18), 'park')
    knurl_ring(P, (-.0230, RT + .0035, -.060), (-.0300, RT + .0035, -.060), .0075, 18, 'black')
    add(P, rod((.0175, RT + .0035, -.060), (.0200, RT + .0035, -.060), .0034, None, 6), 'park')
    add(P, rod((.0175, RT + .0035, -.084), (.0195, RT + .0035, -.084), .0030, None, 12), 'edge')
    # window frame lips and the laser emitter port inside the base
    for z in (HZ0 + .0015, HZ1 - .0015):
        lip = add(P, front([(-WX - .0002, AY - WY - .0002), (WX + .0002, AY - WY - .0002), (WX + .0002, AY + WY + .0002), (-WX - .0002, AY + WY + .0002)], z - .0010, z + .0010), 'park')
        cut(lip, front([(-WX + .0012, AY - WY + .0012), (WX - .0012, AY - WY + .0012), (WX - .0012, AY + WY - .0012), (-WX + .0012, AY + WY - .0012)], z - .01, z + .01))
    add(P, cube(0, AY - WY + .0004, -.050, .0100, .0008, .0060), 'edge')
    text(P, 'HWS', .0192, AY - .0020, -.078, .0040, 'white_w', 1)
    # rear flip-up iron sight standing behind the optic (co-witness), front post on the rail nose
    add(P, cube(0, RT + .0030, .070, .0190, .0060, .024), 'black', mods=[bevel(.0010, 2)])
    # markings
    text(P, 'S', -.0151, -.0300, .046, .0032, 'white_w', -1); text(P, 'F', -.0151, -.0145, .068, .0032, 'white_w', -1)
    text(P, '5.56', -.0156, -.045, -.060, .0040, 'white_w', -1)
    # ---- 20-round 7.62 magazine: near straight, ribbed, with a witness window and a wide base plate
    M = 'mag'
    prof = [(-.098, -.068), (-.024, -.068)]
    for i in range(1, 9): t = i / 8; prof.append((-.024 - .010 * t * t - .004 * t, -.068 - .142 * t))
    for i in range(8, 0, -1): t = i / 8; prof.append((-.098 - .012 * t * t - .004 * t, -.068 - .142 * t))
    add(M, poly(prof, .0250), 'poly', mods=[bevel(.0022, 2)])
    for s in (-1, 1):
        for i in range(7):
            t = .14 + i * .1; z0 = -.098 - .012 * t * t - .004 * t; z1 = -.024 - .010 * t * t - .006 * t
            add(M, poly([(z0 + .008, -.068 - .142 * t), (z1 - .008, -.068 - .142 * t), (z1 - .009, -.0715 - .142 * t), (z0 + .009, -.0715 - .142 * t)], .0012, s * .0130), 'poly', mods=[bevel(.0004)])
        add(M, poly([(-.044, -.090), (-.036, -.090), (-.037, -.180), (-.045, -.180)], .0008, s * .0129), 'black')
    for s in (-1, 1): add(M, poly([(-.090, -.150), (-.050, -.150), (-.052, -.196), (-.094, -.198)], .0010, s * .0131), 'stipple')
    add(M, poly([(-.100, -.070), (-.096, -.070), (-.110, -.208), (-.115, -.208)], .0270), 'poly', mods=[bevel(.0012)])
    add(M, poly([(-.120, -.210), (-.024, -.210), (-.020, -.221), (-.026, -.229), (-.118, -.229), (-.124, -.221)], .0300), 'poly', mods=[bevel(.0032, 2)])
    add(M, poly([(-.096, -.064), (-.030, -.064), (-.030, -.068), (-.096, -.068)], .0170), 'park')
    add(M, poly([(-.090, -.060), (-.040, -.060), (-.040, -.064), (-.090, -.064)], .0090), 'edge')

# ------------------------------------------------------------------ pump shotgun (Dynamic Entry)
# Our own 12-gauge tactical pump in the 590 / 870 family: a tall black alloy receiver with a short top rail and a
# ghost-ring rear sight, a six-shell side saddle on the left (red hulls, brass heads), a full-length magazine tube
# under the barrel with a barrel clamp, a ribbed polymer pump with its action bars, the same pistol grip and
# stock as the rifle, and a crenellated stand-off muzzle for breaching. Bore at y = 0; ghost ring centred at y = SY.
SY = .0400
def shotgun():
    P, PU = 'sframe', 'spump'
    rc = [(-.108, -.034), (-.108, .016), (-.102, .021), (.030, .021), (.052, .018), (.068, .010), (.074, -.004), (.074, -.030), (.040, -.034)]
    rcv = add(P, poly(rc, .0280), 'anod', mods=[bevel(.0016, 2)])
    cut(rcv, cube(.0140, .0050, -.040, .0060, .0150, .044))                         # ejection port (right)
    cut(rcv, cube(0, -.0340, -.050, .0170, .0080, .070))                            # loading port underneath
    add(P, cube(.0108, .0050, -.040, .0030, .0130, .040), 'park', mods=[bevel(.0006)])       # bolt face seen through the port
    add(P, poly([(-.104, -.034), (.030, -.034), (.030, -.040), (-.100, -.040)], .0200), 'park', mods=[bevel(.0010)])   # shell elevator
    for s_ in (-1, 1):
        add(P, poly([(-.098, -.026), (-.016, -.026), (-.012, .012), (-.094, .012)], .0010, s_ * .0145), 'anod', mods=[bevel(.0004)])   # flat side panel
        for z in (-.086, .056): screw(P, s_ * .0140, -.0200, z, s_, .0024)
    rail(P, .0210, -.100, .040, 'top', 'black')
    # ghost-ring rear sight with protective ears, on the back of the rail
    RT = .0210 + .0080
    add(P, cube(0, RT + .0030, .028, .0200, .0060, .020), 'black', mods=[bevel(.0010, 2)])
    gr = add(P, front([(-.0060, RT + .004), (.0060, RT + .004), (.0060, SY + .0060), (.0040, SY + .0078), (-.0040, SY + .0078), (-.0060, SY + .0060)], .024, .030), 'black', mods=[bevel(.0008, 2)])
    cut(gr, rod((0, SY, .020), (0, SY, .034), .0030, None, 24))
    for s_ in (-1, 1): add(P, poly([(.020, RT + .004), (.034, RT + .004), (.032, SY + .0100), (.024, SY + .0100)], .0030, s_ * .0105), 'black', mods=[bevel(.0008, 2)])
    add(P, rod((.0110, RT + .010, .027), (.0135, RT + .010, .027), .0030, None, 12), 'edge')     # windage screw
    # safety on the tang, slide release behind the guard
    add(P, cube(0, .0215, .058, .0080, .0040, .0120), 'park', mods=[bevel(.0012, 2)])
    add(P, poly([(.034, -.034), (.044, -.034), (.046, -.040), (.036, -.040)], .0060, -.0080), 'park', mods=[bevel(.0008)])
    # trigger group, grip and stock shared with the rifle
    add(P, poly([(-.020, -.031), (-.018, -.048), (-.010, -.054), (.030, -.054), (.037, -.046), (.038, -.031), (.033, -.031), (.031, -.042), (.027, -.049), (-.008, -.049), (-.013, -.045), (-.015, -.031)], .0120), 'anod', mods=[bevel(.0012, 2)])
    add(P, poly([(.030, -.030), (.066, -.030), (.074, -.045), (.082, -.075), (.090, -.105), (.094, -.120), (.088, -.131), (.060, -.132), (.054, -.124), (.050, -.105), (.046, -.086), (.044, -.074), (.039, -.065), (.041, -.057), (.037, -.046), (.032, -.038)], .0295), 'stipple', mods=[bevel(.0080, 4)])
    add(P, poly([(.084, -.128), (.096, -.124), (.096, -.134), (.086, -.136)], .0270), 'poly', mods=[bevel(.0030, 2)])     # grip cap
    add('strigger', poly([(.0040, -.031), (.0085, -.031), (.0060, -.040), (.0010, -.0475), (-.0010, -.0465), (.0030, -.038)], .0042), 'park', mods=[bevel(.0008, 2)])
    add(P, poly([(.070, .016), (.122, .022), (.124, -.020), (.070, -.030)], .0300), 'fdepoly', mods=[bevel(.0030, 2)])   # stock adaptor
    st = add(P, poly([(.120, .0220), (.328, .0240), (.336, .0150), (.338, -.058), (.326, -.066), (.304, -.060), (.248, -.032), (.160, -.020), (.120, -.018)], .0360), 'fdepoly', mods=[bevel(.0048, 3)])
    cut(st, oval(.300, -.040, .040, .010, -.03, .03, .55))
    add(P, poly([(.332, .023), (.348, .023), (.350, -.060), (.334, -.068)], .0400), 'rubber', mods=[bevel(.0032, 3)])
    for i in range(6): add(P, cube(0, .0180 - i * .014, .3495, .0380, .0040, .0012), 'rubber', mods=[bevel(.0005)])
    # barrel, magazine tube, barrel clamp, front sight and the stand-off muzzle
    add(P, rod((0, 0, -.108), (0, 0, -.540), .0108, None, 36), 'slide', True)
    add(P, rod((0, 0, -.108), (0, 0, -.124), .0150, None, 36), 'anod', True)            # barrel collar into the receiver
    add(P, rod((0, -.0225, -.108), (0, -.0225, -.505), .0108, None, 32), 'anod', True)   # magazine tube
    add(P, rod((0, -.0225, -.505), (0, -.0225, -.522), .0116, None, 32), 'anod', True)
    knurl_ring(P, (0, -.0225, -.507), (0, -.0225, -.520), .0118, 24, 'anod')
    cl = [(math.cos(a) * .0135, math.sin(a) * .0135 + (0 if math.sin(a) > 0 else 0)) for a in [i * math.pi / 12 for i in range(13)]] + [(math.cos(a) * .0135, math.sin(a) * .0135 - .0225) for a in [math.pi + i * math.pi / 12 for i in range(13)]]
    add(P, front(cl, -.492, -.474), 'anod', mods=[bevel(.0012, 2)])                     # barrel clamp
    for s_ in (-1, 1): screw(P, s_ * .0135, -.0110, -.483, s_, .0026)
    add(P, front([(-.0050, .0100), (.0050, .0100), (.0040, .0230), (-.0040, .0230)], -.532, -.512), 'black', mods=[bevel(.0010, 2)])   # sight base
    add(P, poly([(-.528, .0230), (-.516, .0230), (-.520, SY + .0010), (-.525, SY + .0010)], .0030), 'black', mods=[bevel(.0006, 2)])  # front blade
    for s_ in (-1, 1): add(P, poly([(-.531, .0200), (-.513, .0200), (-.516, SY + .0030), (-.528, SY + .0030)], .0016, s_ * .0060), 'black', mods=[bevel(.0005, 2)])   # wings
    add(P, rod((0, SY - .0010, -.5195), (0, SY - .0010, -.5175), .0011, None, 10), 'red')   # fibre dot on the blade
    sm = add(P, rod((0, 0, -.540), (0, 0, -.578), .0150, None, 36), 'anod', True)
    cut(sm, rod((0, 0, -.590), (0, 0, -.530), .0098, None, 28), *[cube(.0150 * math.cos(a), .0150 * math.sin(a), -.576, .0080, .0080, .012, (0, 0, a)) for a in [i * math.pi / 3 + math.pi / 6 for i in range(6)]])
    cut(sm, *[cube(.0150 * math.cos(a), .0150 * math.sin(a), -.556, .0060, .0060, .012, (0, 0, a)) for a in [i * math.pi / 3 for i in range(6)]])
    # weapon light on a barrel clamp, left side
    LX, LY = -.0270, -.0060
    add(P, cube(-.0160, -.0080, -.455, .0120, .0120, .018), 'black', mods=[bevel(.0012)])
    add(P, rod((LX, LY, -.420), (LX, LY, -.486), .0135, None, 32), 'anod', True)
    for i in range(8): add(P, rod((LX, LY, -.432 - i * .0042), (LX, LY, -.4343 - i * .0042), .0142, None, 32), 'anod', True)
    bz = add(P, rod((LX, LY, -.486), (LX, LY, -.506), .0175, .0165, 40), 'black', True)
    cut(bz, *[cube(LX + .0175 * math.cos(a), LY + .0175 * math.sin(a), -.505, .005, .005, .005, (0, 0, a)) for a in [i * math.pi / 3 for i in range(6)]])
    add(P, rod((LX, LY, -.420), (LX, LY, -.410), .0110, None, 24), 'rubber', True)
    # side saddle on the left: a plate, six shells standing in it (red hull, brass head down), elastic band across
    SX = -.0140 - .0030
    add(P, poly([(-.100, -.022), (-.006, -.022), (-.006, .014), (-.100, .014)], .0030, SX + .0015), 'poly', mods=[bevel(.0008)])
    for i in range(6):
        z = -.090 + i * .0155; x = SX - .0098
        add(P, rod((x, -.034, z), (x, .024, z), .0092, None, 24), 'shell', True)
        add(P, rod((x, -.041, z), (x, -.034, z), .0096, None, 24), 'gold', True)
        add(P, rod((x, -.0425, z), (x, -.041, z), .0104, None, 24), 'gold', True)
        add(P, rod((x, .024, z), (x, .0252, z), .0086, None, 24), 'shell', True)            # crimp
    add(P, poly([(-.102, -.010), (-.004, -.010), (-.004, .004), (-.102, .004)], .0024, SX - .0098 - .0098), 'poly', mods=[bevel(.0008)])   # band across the shells
    for z in (-.102, -.004): add(P, cube(SX - .0098, -.003, z, .0210, .014, .0024), 'poly', mods=[bevel(.0006)])
    # markings
    text(P, 'BREACHER 12', .0142, .0050, -.075, .0042, 'white_w', 1)
    text(P, '12 GA  3IN', -.0142, -.0290, .010, .0032, 'white_w', -1)
    text(P, 'S', .0110, .0240, .066, .0028, 'white_w', 1, turn=-math.pi / 2)
    # ---- pump: ribbed polymer around the magazine tube, action bars back into the receiver (all one sliding part)
    pc = [(-.0170, -.0020), (.0170, -.0020), (.0196, -.0120), (.0200, -.0260), (.0180, -.0380), (.0125, -.0440), (-.0125, -.0440), (-.0180, -.0380), (-.0200, -.0260), (-.0196, -.0120)]
    pm = add(PU, front(pc, -.330, -.200), 'poly', mods=[bevel(.0030, 3)])
    cut(pm, *[cube(0, -.0450, -.214 - i * .0130, .060, .0060, .0050) for i in range(10)])             # grip grooves underneath
    cut(pm, *[cube(s_ * .0205, -.0240, -.214 - i * .0130, .0040, .0300, .0050) for s_ in (-1, 1) for i in range(10)])   # and up the sides
    add(PU, rod((0, -.0225, -.336), (0, -.0225, -.326), .0160, .0195, 32), 'poly', True)
    add(PU, rod((0, -.0225, -.204), (0, -.0225, -.194), .0195, .0160, 32), 'poly', True)
    for s_ in (-1, 1): add(PU, cube(s_ * .0100, -.0150, -.150, .0020, .0050, .100), 'park', mods=[bevel(.0004)])   # action bars
    add(PU, rod((0, -.0225, -.196), (0, -.0225, -.140), .0118, None, 28), 'park', True)                         # bar sleeve

# ------------------------------------------------------------------ pistol with a slide-mounted red dot
def pistol_poly():
    S, F = 'pslide', 'pframe'
    sl = add(S, poly([(-.168, .0110), (.020, .0110), (.0215, .0370), (.0170, .0395), (-.158, .0395), (-.168, .0340)], .0225), 'anod', mods=[bevel(.0016, 2)])
    cut(sl, cube(.0040, .0395, -.046, .0110, .008, .032))                            # ejection port
    cut(sl, rod((0, .022, -.175), (0, .022, -.150), .0068, None, 24))
    for s in (-1, 1):
        cut(sl, *[cube(s * .0113, .026, .0145 - i * .0026, .0016, .022, .0011, (.0, .0, 0)) for i in range(8)])
        cut(sl, *[cube(s * .0113, .028, -.136 - i * .0026, .0016, .016, .0011) for i in range(5)])
    add(S, cube(.0035, .0360, -.045, .0110, .0060, .030), 'park', mods=[bevel(.0008)])            # barrel hood in the port
    b = add(S, rod((0, .022, -.169), (0, .022, -.150), .0066, None, 28), 'park', True); cut(b, rod((0, .022, -.175), (0, .022, -.152), .0046, None, 20))
    add(S, cube(0, .0420, -.156, .0030, .0050, .0045), 'park', mods=[bevel(.0007)])                 # front sight
    add(S, poly([(.010, .0395), (.019, .0395), (.019, .0465), (.012, .0465)], .0180), 'park', mods=[bevel(.0010)])   # rear sight
    # red dot: housing with a window, glass, emitter
    hs = add(S, front([(-.0118, .0395), (.0118, .0395), (.0118, .0500), (.0090, .0590), (.0040, .0620), (-.0040, .0620), (-.0090, .0590), (-.0118, .0500)], -.018, .006), 'anod', mods=[bevel(.0014, 2)])
    cut(hs, front([(-.0090, .0455), (.0090, .0455), (.0090, .0525), (.0062, .0580), (.0025, .0598), (-.0025, .0598), (-.0062, .0580), (-.0090, .0525)], -.030, .020))
    add(S, cube(0, .0420, .002, .022, .0050, .010), 'anod', mods=[bevel(.0012)])
    add(S, rod((.0118, .0480, -.006), (.0130, .0480, -.006), .0030, None, 16), 'park')      # brightness button
    add(S, rod((0, .0445, -.002), (0, .0452, -.002), .0012, None, 10), 'red')               # emitter
    # frame: dust cover rail, squared guard, raked grip with grooves, beavertail
    fr = add(F, poly([(-.166, .0105), (.012, .0105), (.026, .0060), (.031, -.0020), (.030, -.0100), (.040, -.050), (.050, -.096), (.048, -.104), (.020, -.104), (.016, -.096), (.010, -.070), (.006, -.060), (.008, -.052), (.003, -.044), (.006, -.038), (.000, -.031), (-.044, -.031), (-.052, -.027), (-.055, -.016), (-.054, -.004), (-.062, -.002), (-.164, -.001), (-.168, .006)], .0215), 'poly', mods=[bevel(.0030, 3)])
    cut(fr, poly([(-.046, -.006), (-.004, -.006), (-.002, -.012), (-.006, -.025), (-.042, -.025), (-.048, -.018), (-.048, -.010)], .04))
    cut(fr, *[cube(0, -.0020, -.140 + i * .012, .03, .0030, .0040) for i in range(5)])
    for s in (-1, 1):
        add(F, poly([(.006, -.016), (.028, -.012), (.042, -.066), (.046, -.094), (.022, -.096), (.012, -.064)], .0010, s * .0109), 'stipple', mods=[bevel(.0004)])
        add(F, cube(s * .0109, .0040, -.088, .0010, .0050, .040), 'poly', mods=[bevel(.0004)])
    add(F, cube(-.0112, .0070, -.030, .0016, .0035, .016), 'park', mods=[bevel(.0005)])          # slide stop
    add(F, cube(-.0112, .0020, -.060, .0016, .0030, .006), 'park', mods=[bevel(.0005)])          # takedown
    add(F, poly([(.016, -.104), (.052, -.104), (.054, -.112), (.014, -.112)], .0230), 'poly', mods=[bevel(.0015, 2)])   # magazine base
    add('ptrigger', poly([(-.022, -.006), (-.016, -.006), (-.018, -.016), (-.024, -.024), (-.027, -.023), (-.023, -.014)], .0060), 'poly', mods=[bevel(.0008, 2)])
# ------------------------------------------------------------------ big pistol (round 2)
# Our own full-size .45 race-style service pistol: a long black steel slide with a flat sighting rib, deep
# front and rear serrations and two lightening windows over the barrel, a ported compensator, a red dot in
# a slide cut, exposed skeleton hammer and extended beavertail on a flat dark earth frame with a light rail,
# ambidextrous safety, G10 grip panels with screws, a flared magwell and an extended magazine base.
# Bore at y = .022, slide top at y = .0435, the red dot window centred at y = .0565.
def pistol():
    S, F = 'pslide', 'pframe'
    TOPS = .0435
    sl = add(S, poly([(-.186, .0110), (.022, .0110), (.0235, .0390), (.0190, TOPS), (-.178, TOPS), (-.186, .0380)], .0260), 'slide', mods=[bevel(.0016, 2)])
    cut(sl, cube(.0060, .0410, -.050, .0130, .010, .034))                                                  # ejection port
    cut(sl, cube(0, TOPS, -.118, .0110, .010, .024), cube(0, TOPS, -.150, .0110, .010, .020))               # lightening windows
    cut(sl, rod((0, .022, -.192), (0, .022, -.160), .0074, None, 28))
    cut(sl, cube(0, .0255, -.136, .0210, .0170, .066))                                                     # hollow nose, so the gold barrel shows through the windows
    for s in (-1, 1): cut(sl, cube(s * .0125, .0250, -.114, .0060, .0110, .020), cube(s * .0125, .0250, -.148, .0060, .0110, .024))   # side windows
    add(S, rod((0, .0235, -.170), (0, .0235, -.098), .0086, None, 32), 'gold', True)                     # bull barrel section, fills the side windows
    for s in (-1, 1):
        cut(sl, *[cube(s * .0130, .027, .0150 - i * .0042, .0024, .024, .0021, (.0, .0, 0)) for i in range(6)])       # rear serrations
        cut(sl, *[cube(s * .0130, .036, -.168 + i * .0042, .0024, .010, .0020, (.35, .0, 0)) for i in range(4)])     # short angled front serrations above the windows
        add(S, poly([(-.176, TOPS - .006), (-.100, TOPS - .006), (-.100, TOPS - .0035), (-.176, TOPS - .0035)], .0008, s * .0132), 'edge')   # bright flat on the slide flank
    add(S, cube(0, TOPS + .0010, -.135, .0090, .0020, .085), 'slide', mods=[bevel(.0005)])                 # flat sighting rib
    # back of the slide, which is what you mostly see at the hip: steel cover plate, striker dot, wrap-round serrations
    add(S, cube(0, .0230, .0234, .0170, .0190, .0016), 'edge', mods=[bevel(.0006)])
    add(S, rod((0, .0270, .0241), (0, .0270, .0248), .0022, None, 16), 'gold')
    for i in range(5): add(S, cube(0, .0160 + i * .0034, .0244, .0150, .0010, .0006), 'park')
    for i in range(18): add(S, cube(0, TOPS + .0021, -.096 - i * .0045, .0088, .0004, .0012), 'park')
    add(S, cube(.0045, .0390, -.050, .0120, .0060, .032), 'gold', mods=[bevel(.0008)])                     # barrel hood, bright
    b = add(S, rod((0, .022, -.186), (0, .022, -.050), .0070, None, 28), 'gold', True)                     # barrel, seen through the windows
    add(S, cube(.0132, .0350, -.035, .0012, .0040, .030), 'park', mods=[bevel(.0004)])                     # extractor
    # compensator with two top ports and side vents
    cp = add(S, poly([(-.222, .0110), (-.186, .0110), (-.186, .0380), (-.190, TOPS), (-.216, TOPS), (-.222, .0360)], .0260), 'black', mods=[bevel(.0020, 2)])
    cut(cp, rod((0, .022, -.230), (0, .022, -.180), .0058, None, 24), cube(0, TOPS, -.199, .0080, .030, .0060), cube(0, TOPS, -.210, .0080, .030, .0050))
    for s in (-1, 1): cut(cp, *[cube(s * .0130, .025, z, .0040, .0080, .0030) for z in (-.196, -.204, -.212)])
    add(S, cube(0, TOPS + .0040, -.180, .0034, .0060, .0050), 'park', mods=[bevel(.0007)])                 # front sight
    add(S, rod((0, TOPS + .0068, -.1805), (0, TOPS + .0069, -.1805), .0012, None, 10), 'red')              # fibre dot
    # red dot in a slide cut, a little taller to co-witness over the irons
    hs = add(S, front([(-.0122, TOPS), (.0122, TOPS), (.0122, TOPS + .0110), (.0092, TOPS + .0195), (.0042, TOPS + .0225), (-.0042, TOPS + .0225), (-.0092, TOPS + .0195), (-.0122, TOPS + .0110)], -.020, .006), 'black', mods=[bevel(.0014, 2)])
    cut(hs, front([(-.0094, TOPS + .0060), (.0094, TOPS + .0060), (.0094, TOPS + .0130), (.0064, TOPS + .0185), (.0026, TOPS + .0203), (-.0026, TOPS + .0203), (-.0064, TOPS + .0185), (-.0094, TOPS + .0130)], -.032, .020))
    add(S, cube(0, TOPS + .0025, .002, .023, .0050, .010), 'black', mods=[bevel(.0012)])
    add(S, rod((.0122, TOPS + .0090, -.008), (.0134, TOPS + .0090, -.008), .0030, None, 16), 'park')
    add(S, rod((0, TOPS + .0050, -.004), (0, TOPS + .0057, -.004), .0012, None, 10), 'red')
    # frame (FDE): long dust cover with a light rail, squared guard, flared magwell, beavertail
    fr = add(F, poly([(-.184, .0105), (.014, .0105), (.034, .0080), (.042, .0040), (.040, -.0020), (.030, -.0100), (.042, -.052), (.054, -.100), (.052, -.110), (.018, -.110), (.014, -.100), (.008, -.072), (.005, -.062), (.007, -.054), (.002, -.046), (.005, -.040), (-.001, -.032), (-.048, -.032), (-.056, -.028), (-.059, -.016), (-.058, -.004), (-.066, -.002), (-.182, -.001), (-.186, .006)], .0250), 'fde', mods=[bevel(.0030, 3)])
    cut(fr, poly([(-.050, -.006), (-.004, -.006), (-.002, -.012), (-.006, -.026), (-.044, -.026), (-.052, -.019), (-.052, -.010)], .04))
    cut(fr, *[cube(0, -.0020, -.172 + i * .012, .04, .0030, .0040) for i in range(7)])
    add(F, poly([(.010, -.0995), (.058, -.0995), (.060, -.112), (.008, -.112)], .0330), 'black', mods=[bevel(.0030, 2)])   # magwell flare
    for s in (-1, 1):
        g10 = add(F, poly([(.007, -.014), (.030, -.012), (.044, -.064), (.050, -.094), (.020, -.096), (.011, -.066)], .0024, s * .0130), 'stipple', mods=[bevel(.0008)])
        for z, y in ((.015, -.026), (.035, -.084)): add(F, rod((s * .0142, y, z), (s * .0150, y, z), .0024, None, 6), 'edge')
        add(F, cube(s * .0127, .0040, -.100, .0010, .0050, .050), 'poly', mods=[bevel(.0004)])
        add(F, poly([(.010, .0150), (.030, .0150), (.032, .0215), (.012, .0205)], .0024, s * .0145), 'park', mods=[bevel(.0007)])   # ambi safety
        for i in range(6): add(F, cube(s * .0126, -.050 - i * .007, .049 - i * .0012, .0010, .0030, .010), 'fde')                   # front strap checks
    add(F, cube(-.0136, .0070, -.034, .0018, .0040, .018), 'park', mods=[bevel(.0005)])           # slide stop
    add(F, rod((-.0128, .0060, -.044), (.0140, .0060, -.044), .0024, None, 12), 'edge')
    add(F, cube(-.0136, .0020, -.066, .0016, .0030, .006), 'park', mods=[bevel(.0005)])
    add(F, poly([(.020, .010), (.044, .016), (.050, .010), (.046, .002), (.026, .002)], .0200), 'fde', mods=[bevel(.0030, 2)])   # beavertail
    hm = add(F, poly([(.023, .022), (.030, .034), (.036, .036), (.038, .030), (.031, .018), (.025, .016)], .0070), 'park', mods=[bevel(.0010, 2)])   # skeleton hammer
    cut(hm, rod((-.01, .029, .032), (.01, .029, .032), .0028, None, 12))
    add(F, poly([(.016, -.110), (.056, -.110), (.058, -.122), (.014, -.122)], .0290), 'poly', mods=[bevel(.0020, 2)])   # magazine base pad
    add('ptrigger', poly([(-.024, -.006), (-.017, -.006), (-.017, -.024), (-.022, -.026), (-.025, -.025)], .0068), 'gold', mods=[bevel(.0010, 2)])
    text(F, '.45 ACP', -.0126, -.010, -.140, .0040, 'white_w', -1)
    text(S, 'TB-45  COMPETITION', -.0131, .0300, -.080, .0034, 'white_w', -1)
    text(S, 'TAKE BACK ARMS  .45', .0131, .0300, -.080, .0034, 'white_w', 1)
    # compact weapon light clamped on the dust-cover rail
    lt = add(F, front([(-.0120, -.0020), (.0120, -.0020), (.0135, -.0080), (.0135, -.0200), (.0100, -.0255), (-.0100, -.0255), (-.0135, -.0200), (-.0135, -.0080)], -.176, -.072), 'black', mods=[bevel(.0025, 3)])
    for i in range(7): cut(lt, cube(0, -.0255, -.150 + i * .008, .030, .0030, .0030))                   # cooling fins underneath
    add(F, rod((0, -.0140, -.176), (0, -.0140, -.184), .0118, .0124, 36), 'black', True)
    bz = add(F, rod((0, -.0140, -.184), (0, -.0140, -.188), .0128, None, 36), 'park', True); cut(bz, rod((0, -.014, -.186), (0, -.014, -.192), .0100, None, 32))
    add(F, rod((0, -.0140, -.1855), (0, -.0140, -.1862), .0100, None, 32), 'glass')
    for s in (-1, 1): add(F, poly([(-.084, -.010), (-.072, -.010), (-.070, -.020), (-.082, -.022)], .0030, s * .0140), 'park', mods=[bevel(.0008)])   # ambi paddles
    add(F, cube(0, -.0040, -.150, .0250, .0040, .040), 'black', mods=[bevel(.0008)])                     # rail clamp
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
    # fingerless gloves with bare finger ends, as in the clip's reload; GLOVES=1 makes them full black gloves
    for layer, matname, push in ((('skin', 'skin', 0.0),) if os.environ.get('GLOVES') != '1' else ()) + (('glove', 'glove', .0021),):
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
        dead = [f for f in bm.faces if (lambda m: (layer == 'skin' and m < 1.45) or (layer == 'glove' and m > 1.86 and os.environ.get('GLOVES') != '1'))(sum(bare[ids[v.index]] for v in f.verts) / len(f.verts))]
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


# ------------------------------------------------------------------ arms: fingerless gloves and jacket sleeves
def smooth(a, b, x): x = min(1, max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x)
def sleeve(part, wrist, elbow, seed, back=(0, 1, 0)):
    """a black jacket sleeve from the wrist to past the elbow, with folds and a velcro cuff"""
    rnd = random.Random(seed); W, E = V(wrist), V(elbow); d = (E - W); L = d.length; d.normalize()
    u = (V(back) - d * V(back).dot(d)).normalized(); w = d.cross(u)
    bm = bmesh.new(); rings = []; segs = 28; n = 26
    ph = [rnd.uniform(0, 6.28) for _ in range(6)]
    for i in range(n + 1):
        t = i / n; r = .0355 + .0125 * smooth(0, .75, t) + .003 * t; ring = []
        for j in range(segs):
            a = 2 * math.pi * j / segs
            fold = .0035 * math.sin(a * 3 + ph[0] + t * 9) * smooth(.08, .3, t) + .0028 * math.sin(a * 5 + ph[1] + t * 23) + .0022 * math.sin(t * 40 + ph[2] + a)
            rr = r + fold
            ring.append(bm.verts.new(W + d * (t * L) + (u * math.cos(a) + w * math.sin(a)) * rr))
        rings.append(ring)
    for i in range(n):
        for j in range(segs): bm.faces.new((rings[i][j], rings[i][(j + 1) % segs], rings[i + 1][(j + 1) % segs], rings[i + 1][j]))
    bm.faces.new(list(reversed(rings[0]))); bm.faces.new(rings[-1]); bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    add(part, bm, 'cloth', True, mods=[('SUBSURF', dict(levels=1, render_levels=1))])
    # cuff band and its tab
    c = W + d * .016; add(part, rod(c - d * .011, c + d * .011, .0385, .0395, 32), 'cloth', True, mods=[bevel(.003, 3)])
    tab = W + d * .017 + u * .0392
    bm = cube(0, 0, 0, .020, .0024, .024); bm.transform(Matrix.Translation(tab) @ Matrix((w, u, d)).transposed().to_4x4()); add(part, bm, 'velcro', mods=[bevel(.0010, 2)])

def arms():
    H = Hand()
    # Carbine, right hand: round the grip, first finger on the trigger, thumb by the selector
    curl = fingers(.93, 1.04, .60); posed, X = H.pose(curl, THUMB)
    put = seat(H, posed, X, (.0, -.080, .0665), (0, .968, -.25), V((.16, .10, -1)), True)
    curl, thumb = H.reach(put, curl, THUMB, index=(.0, -.040, .0010))
    posed, X = H.pose(*H.reach(put, curl, thumb, tip=(-.0175, -.020, .036), mid=(-.0185, -.020, .058)))
    hand_mesh('armR', H, posed, put); w = put(H.J['hand_l'])
    sleeve('armR', w + V((.02, -.02, .03)) * .3, w + V((.50, -.38, .70)).normalized() * .40, 3, (-.1, .9, .3))
    # Carbine, left hand: under the handguard, thumb up the left side; "open" for the reload
    curl = fingers(.80, .95, .55); posed, X = H.pose(curl, THUMB)
    put = seat(H, posed, X, (.0, -.004, -.240), (0, 0, -1), V(eval(os.environ.get('LFWD', '(.92, .34, -.22)'))), os.environ.get('LFLIP') == '1')
    posed, X = H.pose(*H.reach(put, curl, THUMB, tip=eval(os.environ.get('LTIP', '(-.0240, .0150, -.272)')), mid=eval(os.environ.get('LMID', '(-.0270, .0050, -.252)'))))
    openp, _ = H.pose(fingers(.30, .42, .30), [[((0, 0, 1), -.18)], [], []], .05)
    hand_mesh('armL', H, posed, put, openp); w = put(H.J['hand_l'])
    sleeve('armL', w, w + V((-.36, -.68, .62)).normalized() * .40, 5, (-.6, .5, .3))
    # Pistol: right hand on the grip, left hand wrapped over it, thumbs forward along the frame
    curl = fingers(.95, 1.06, .62); posed, X = H.pose(curl, THUMB)
    put = seat(H, posed, X, (.0, -.047, .033), (0, .978, -.208), V((.16, .10, -1)), True)
    curl, thumb = H.reach(put, curl, THUMB, index=(.0, -.016, -.0225))
    posed, X = H.pose(*H.reach(put, curl, thumb, tip=(-.0165, .002, -.040), mid=(-.0175, -.004, -.016)))
    hand_mesh('parmR', H, posed, put); w = put(H.J['hand_l'])
    sleeve('parmR', w, w + V((.30, -.40, .80)).normalized() * .40, 7, (-.1, .9, .3))
    curl = fingers(.85, 1.0, .6); posed, X = H.pose(curl, THUMB)
    put = seat(H, posed, X, (-.004, -.054, .008), (0, .978, -.208), V((.55, -.10, -.85)), False)
    posed, X = H.pose(*H.reach(put, curl, THUMB, tip=(-.0170, .000, -.060), mid=(-.0190, -.008, -.036)))
    hand_mesh('parmL', H, posed, put); w = put(H.J['hand_l'])
    sleeve('parmL', w, w + V((-.35, -.42, .80)).normalized() * .40, 9, (-.3, .85, .3))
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
def look(names):
    SC.render.engine = 'CYCLES'; SC.cycles.samples = 12; SC.cycles.use_denoising = True; SC.render.resolution_x, SC.render.resolution_y = (960, 540)
    w = bpy.data.worlds.new('w'); SC.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.55, .58, .6, 1); w.node_tree.nodes['Background'].inputs[1].default_value = .6
    for loc, e, c in (((-1.2, 1.3, .6), 30, (1, .97, .92)), ((1.4, .9, -1.4), 22, (.8, .9, 1)), ((.6, 1.6, 1.0), 14, (1, 1, 1))):
        l = bpy.data.objects.new('l', bpy.data.lights.new('l', 'AREA')); l.data.energy = e; l.data.size = .8; l.data.color = c; SC.collection.objects.link(l); l.location = loc; l.rotation_euler = (V((0, 0, -.1)) - V(loc)).to_track_quat('-Z', 'Y').to_euler()
    cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); SC.collection.objects.link(cam); SC.camera = cam; cam.data.clip_start = .01
    views = dict(sleft=((-1.0, .05, -.12), (0, -.02, -.12), 52, 's'), sright=((1.0, .05, -.12), (0, -.02, -.12), 52, 's'), ship=((-.10, .21, .48), (-.03, .03, -.30), 62, 's'),
                 sads=((0, .040, .14), (0, .040, -1), 60, 's'), sclose=((-.22, .10, .02), (-.02, -.005, -.06), 50, 's'),
                 rprof=((-3.2, .0, -.10), (0, -.03, -.10), 17.5, 'r'), sprof=((-3.2, .0, -.11), (0, -.01, -.11), 17.5, 's'),
                 left=((-1.0, .05, -.12), (0, -.02, -.12), 52, 'r'), right=((1.0, .05, -.12), (0, -.02, -.12), 52, 'r'),
                 hip=((-.10, .21, .48), (-.03, .03, -.30), 62, 'r'), ads=((0, .062, .08), (0, .062, -1), 70, 'r'), top=((-.05, .9, -.1), (0, 0, -.1001), 50, 'r'),
                 handR=((-.25, .02, .25), (0, -.06, .05), 55, 'r'), handL=((-.32, -.06, -.08), (0, -.01, -.24), 55, 'r'), under=((.05, -.6, -.15), (0, 0, -.15), 55, 'r'),
                 pleft=((-.55, .02, -.05), (0, -.02, -.05), 52, 'p'), pright=((.55, .02, -.05), (0, -.02, -.05), 52, 'p'), phip=((-.06, .17, .36), (-.01, .02, -.2), 62, 'p'), pads=((0, .0565, .14), (0, .0565, -1), 52, 'p'))
    for n in names:
        p, t, fov, which = views[n]
        for o in bpy.data.objects:
            if o.type != 'MESH': continue
            b = o.name.split('_')[0]
            pistolp, shotp, riflep = ('pframe', 'pslide', 'ptrigger', 'parmL', 'parmR'), ('sframe', 'spump', 'strigger'), ('frame', 'bolt', 'trigger', 'mag')
            o.hide_render = (b in riflep + shotp + ('armL', 'armR')) if which == 'p' else (b in pistolp + riflep) if which == 's' else (b in pistolp + shotp)
            if n.endswith('prof') and b in ('armL', 'armR'): o.hide_render = True
            if o.data.shape_keys and 'open' in o.data.shape_keys.key_blocks: o.data.shape_keys.key_blocks['open'].value = float('--open' in sys.argv)
        cam.location = p; d = V(t) - V(p); f = -d.normalized(); r = V((0, 1, 0)).cross(f).normalized(); cam.matrix_world = Matrix.Translation(p) @ Matrix((r, f.cross(r), f)).transposed().to_4x4()
        SC.render.film_transparent = n.endswith('prof'); SC.render.resolution_x, SC.render.resolution_y = ((1200, 480) if n.endswith('prof') else (960, 540))
        cam.data.angle = math.radians(fov); SC.render.filepath = f'/tmp/tb/vm_{n}.png'; SC.view_settings.view_transform = 'Standard'; bpy.ops.render.render(write_still=True)
ATLAS = dict(gun=('frame', 'bolt', 'trigger', 'mag'), shotgun=('sframe', 'spump', 'strigger'), arms=('armL', 'armL_hand', 'armR', 'parmL', 'parmR'))
RAW = os.path.join(HERE, 'raw', 'gun')
def export(obs):
    for o in bpy.data.objects: o.select_set(o in obs); o.hide_render = False
    for g, names in ATLAS.items():
        m = bpy.data.materials.new(g)
        for o in obs:
            if o.name in names: o.data.materials.clear(); o.data.materials.append(m)
    bpy.ops.export_scene.gltf(filepath=f'{RAW}/viewmodel.glb', export_format='GLB', use_selection=True, export_yup=False, export_materials='PLACEHOLDER', export_apply=False, export_morph=True, export_morph_normal=True, export_animations=False, export_skins=False)
if __name__ == '__main__':
    only = sys.argv[sys.argv.index('--only') + 1].split(',') if '--only' in sys.argv else ('rifle', 'pistol', 'arms')
    if 'rifle' in only: rifle()
    if 'pistol' in only: pistol()
    if 'shotgun' in only: shotgun()
    if 'arms' in only: arms()
    obs = finish(); os.makedirs(RAW, exist_ok=True)
    for o in obs: print(o.name, len(o.data.vertices), sum(len(p.vertices) - 2 for p in o.data.polygons), flush=True)
    if '--look' in sys.argv: look(sys.argv[sys.argv.index('--look') + 1].split(','))
    if '--bake' in sys.argv:
        for g, names in ATLAS.items(): bake(g, [o for o in obs if o.name in names])
        export(obs)

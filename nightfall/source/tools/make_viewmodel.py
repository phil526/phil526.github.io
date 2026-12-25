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
    'metal': surface('metal', (.062, .068, .075), .40, .75, wear=1.0),
    'dark': surface('dark', (.017, .018, .020), .52, .45, wear=.55, wearcol=(.2, .21, .22)),
    'poly': surface('poly', (.022, .023, .025), .62, .0, wear=.12, bump=.55, bscale=420),
    'edge': surface('edge', (.30, .32, .34), .28, .95, wear=.6, wearcol=(.6, .62, .64)),
    'rubber': surface('rubber', (.012, .012, .013), .8, .0, bump=.7, bscale=500),
    'armour': surface('armour', (.105, .115, .13), .30, .92, wear=1.0, wearcol=(.62, .64, .67), radius=.0014, scratch=.8),
    'armour2': surface('armour2', (.034, .038, .044), .33, .85, wear=.9, wearcol=(.45, .47, .5), radius=.0014, scratch=.7),
    'fibre': surface('fibre', (.016, .018, .022), .46, .25, wear=.25, wearcol=(.10, .115, .13), bump=.3, bscale=900),
    'glove': surface('glove', (.017, .0175, .0185), .66, .0, bump=1.0, bscale=260, tone=.3, radius=.002),
    'seam': surface('seam', (.034, .035, .037), .72, .0, bump=.4, bscale=700),
    'skin': surface('skin', (.40, .215, .145), .47, .0, grime=.28, bump=.5, bscale=620, tone=.13, radius=.002),
    'nail': surface('nail', (.47, .29, .22), .3, .0, grime=.2),
    'cloth': surface('cloth', (.020, .021, .024), .88, .0, bump=1.0, bscale=900, tone=.25),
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
def mirror(f):
    for s in (-1, 1): f(s)

# ------------------------------------------------------------------ rifle
def rifle():
    P = 'frame'
    up = add(P, front([(-.026, .036), (-.026, .088), (-.0165, .108), (.0165, .108), (.026, .088), (.026, .036)], -.125, .175), 'metal')
    cut(up, oval(-.045, .078, .10, .016, .021, .04), cube(.03, .078, -.045, .014, .012, .092))
    rear = add(P, front([(-.026, .036), (-.026, .088), (-.0165, .108), (.0165, .108), (.026, .088), (.026, .036)], .175, .212), 'metal')
    for v in rear.data.vertices:
        if v.co.z > .2 and v.co.y > .08: v.co.y -= .02; v.co.x *= .86
    # raised side armour with recessed channel and slash vents
    for s in (-1, 1):
        pl = add(P, poly([(-.118, .044), (-.118, .082), (-.10, .087), (.04, .087), (.06, .080), (.165, .080), (.165, .050), (.145, .044)], .005, s * .0278), 'metal', mods=[bevel(.0012)])
        if s < 0: cut(pl, oval(-.035, .066, .115, .013, -.04, -.0277))
        else: cut(pl, cube(.03, .072, -.045, .02, .026, .098))
        cut(pl, *[oval(.088 + i * .0135, .064, .026, .0052, s * .04, s * .0245, 1.05) for i in range(4)])
        for z, y in ((-.108, .051), (.155, .056), (.155, .074), (-.108, .078)): screw(P, s * .0302, y, z, s, .0032)
        add(P, cube(s * .0268, .066, -.035, .003, .005, .09), 'dark')
    # ejection port: bolt inside, brass deflector
    add(P, rod((.021, .076, -.09), (.021, .076, .01), .0085, None, 20), 'edge', True); add(P, cube(.0315, .083, .016, .012, .014, .02, (0, .5, 0)), 'metal', mods=[bevel(.002)])
    # forward assist and bolt release
    add(P, rod((.024, .066, .062), (.042, .066, .074), .0075, .0068, 18), 'edge'); add(P, rod((.036, .066, .070), (.044, .066, .0755), .0088, None, 18), 'dark')
    add(P, poly([(-.004, .052), (.002, .060), (.012, .056), (.010, .034), (.018, .012), (.008, .008), (-.002, .028)], .0055, -.0305), 'edge', mods=[bevel(.0012)])
    for i in range(3): add(P, cube(-.0338, .012 + i * .0032, .0125 - i * .001, .0015, .0014, .009), 'dark')
    # lower receiver
    add(P, poly([(-.088, .040), (-.088, -.012), (.0, -.016), (.012, -.010), (.095, -.010), (.118, -.018), (.165, -.010), (.196, .012), (.208, .040)], .043), 'metal', mods=[bevel(.004, 3)])
    well = add(P, poly([(-.094, .026), (-.094, -.040), (-.088, -.048), (-.004, -.052), (.002, -.044), (.004, .026)], .0505), 'metal', mods=[bevel(.0035, 3)])
    cut(well, cube(0, -.05, -.045, .034, .06, .076))
    mirror(lambda s: cut(well, *[cube(s * .026, -.012 + 0 * i, -.076 + i * .0125, .003, .044, .0035) for i in range(5)]))
    mirror(lambda s: [screw(P, s * .0215, y, z, s, .0044) for z, y in ((.020, .022), (.182, .024))])
    # selector and safety lights
    add(P, rod((-.0205, .016, .098), (-.027, .016, .098), .0095, None, 24), 'edge'); add(P, cube(-.0285, .018, .108, .004, .0075, .026, (.22, 0, 0)), 'dark', mods=[bevel(.0015)])
    add(P, rod((.0205, .016, .098), (.0255, .016, .098), .0085, None, 24), 'edge')
    for r in range(2):
        for c in range(3): add(P, cube(-.0221, .0 + r * .0058 + .028, .060 + c * .0062, .0016, .0032, .0032), 'red')
    # trigger guard, trigger, grip
    guard = add(P, poly([(.004, -.012), (.010, -.050), (.022, -.058), (.082, -.058), (.108, -.030), (.112, -.012), (.100, -.012), (.096, -.028), (.078, -.0515), (.024, -.0515), (.0165, -.046), (.0125, -.012)], .013), 'metal', mods=[bevel(.0016)])
    grip = add(P, poly([(.098, -.008), (.142, -.008), (.156, -.030), (.166, -.060), (.182, -.128), (.176, -.140), (.140, -.150), (.130, -.142), (.124, -.105), (.113, -.078), (.110, -.052), (.100, -.030)], .037), 'poly', mods=[bevel(.0115, 4)])
    for i in range(12):
        t = i / 11; add(P, cube(0, -.040 - t * .084, .1555 + t * .0215, .024, .0030, .012, (-.25, 0, 0)), 'dark', mods=[bevel(.0008, 1)])
    mirror(lambda s: [add(P, cube(s * .0182, -.052 - i * .0088, .139 + i * .0021, .0022, .0036, .030, (-.22, 0, 0)), 'rubber') for i in range(9)])
    add(P, poly([(.128, -.142), (.180, -.131), (.184, -.140), (.132, -.153)], .040), 'metal', mods=[bevel(.002)])
    # handguard: hollow octagon, oval vents, three light bars, side rails
    sec = [(-.0155, .110), (-.0305, .090), (-.0305, .036), (-.020, .012), (.020, .012), (.0305, .036), (.0305, .090), (.0155, .110)]
    hg = add(P, front(sec, -.418, -.122), 'metal'); inner = [(x * .80, .061 + (y - .061) * .80) for x, y in sec]
    cut(hg, front(inner, -.44, -.10))
    for s in (-1, 1):
        cu = []
        for i in range(7):
            c = oval(-.155 - i * .037, 0, .027, .0105, -.02, .02); c.transform(Matrix.Translation((s * .023, .100, 0)) @ Matrix.Rotation(s * -.93, 4, 'Z')); cu.append(c)
        cu += [oval(-.160 - i * .042, .063, .033, .0125, s * .045, s * .0265) for i in range(3)]
        cu += [oval(-.150 - i * .03, .024, .018, .006, s * .04, s * .015) for i in range(5)]
        cut(hg, *cu)
        for i in range(3):
            add(P, cube(s * .0287, .063, -.160 - i * .042, .002, .0068, .025), 'cyan'); add(P, cube(s * .0272, .063, -.160 - i * .042, .002, .0122, .032), 'dark')
        rail = add(P, cube(s * .0325, .063, -.350, .006, .022, .094), 'metal', mods=[bevel(.0015)])
        for i in range(8): add(P, cube(s * .0372, .063, -.312 - i * .0108, .0052, .0235, .0058), 'dark', mods=[bevel(.0009)])
        for z in (-.300, -.402): screw(P, s * .0352, .063, z, s, .0036)
        for z, y in ((-.133, .084), (-.133, .040), (-.285, .040), (-.285, .084)): screw(P, s * .0303, y, z, s, .003)
        add(P, cube(s * .0312, .0905, -.270, .0016, .0022, .26), 'edge')
    add(P, front([(x * 1.05, .061 + (y - .061) * 1.05) for x, y in sec], -.426, -.414), 'dark')
    add(P, front([(x * 1.04, .061 + (y - .061) * 1.04) for x, y in sec], -.128, -.118), 'dark')
    # heat shield seen through the vents, gas tube, barrel
    add(P, rod((0, .062, -.42), (0, .062, -.12), .0145, None, 20), 'dark', True); add(P, rod((0, .092, -.44), (0, .092, -.12), .0052, None, 12), 'edge', True)
    for i in range(12): add(P, rod((0, .062, -.14 - i * .023), (0, .062, -.146 - i * .023), .0172, None, 20), 'edge')
    # top rail end to end
    add(P, cube(0, .1125, -.118, .016, .008, .59), 'dark'); rail = add(P, cube(0, .118, -.118, .0215, .0055, .59), 'metal')
    cut(rail, *[cube(0, .1205, .170 - i * .0126, .03, .0046, .0052) for i in range(46)])
    # suppressor: threaded collar, knurled ring, ported can, crowned bore
    add(P, rod((0, .062, -.452), (0, .062, -.418), .0125, None, 24), 'edge', True)
    can = add(P, rod((0, .062, -.668), (0, .062, -.452), .0255, None, 40), 'dark', mods=[bevel(.003, 3)])
    cut(can, rod((0, .062, -.70), (0, .062, -.640), .0105, None, 24), rod((0, .062, -.672), (0, .062, -.664), .0165, .013, 24))
    for z in (-.474, -.486): add(P, rod((0, .062, z), (0, .062, z - .006), .0269, None, 40), 'metal')
    for i in range(28):
        a = i * math.pi / 14; add(P, cube(math.cos(a) * .0262, .062 + math.sin(a) * .0262, -.462, .0022, .0032, .015, (0, 0, a)), 'metal')
    for i in range(8):
        a = i * math.pi / 4 + .2; add(P, cube(math.cos(a) * .0255, .062 + math.sin(a) * .0255, -.57, .0016, .0046, .10, (0, 0, a)), 'metal', mods=[bevel(.0007, 1)])
    add(P, rod((0, .062, -.652), (0, .062, -.659), .0264, None, 40), 'edge')
    # stock: tube, cheek piece, skeleton frame, rubber butt
    add(P, rod((0, .062, .205), (0, .062, .33), .0175, None, 28), 'dark', True)
    for i in range(6): add(P, rod((0, .062, .213 + i * .006), (0, .062, .2165 + i * .006), .0192, None, 28), 'metal')
    add(P, rod((0, .062, .205), (0, .062, .2115), .0245, None, 28), 'edge')
    st = add(P, poly([(.258, .086), (.440, .092), (.452, .080), (.452, -.082), (.424, -.090), (.290, .018), (.258, .034)], .036), 'poly', mods=[bevel(.006, 3)])
    cut(st, poly([(.318, .030), (.415, .030), (.418, -.050), (.410, -.054)], .08), oval(.352, .062, .10, .012, -.03, -.0145), oval(.352, .062, .10, .012, .03, .0145))
    add(P, poly([(.262, .084), (.272, .098), (.415, .104), (.430, .090)], .0395), 'poly', mods=[bevel(.0065, 4)])
    mirror(lambda s: [screw(P, s * .0180, y, z, s, .0042) for z, y in ((.274, .046), (.434, .066), (.434, -.066))])
    butt = add(P, poly([(.450, .098), (.468, .094), (.474, .02), (.470, -.084), (.450, -.090)], .041), 'rubber', mods=[bevel(.005, 3)])
    for i in range(13): add(P, cube(0, .08 - i * .0125, .4735 - abs(i - 6) * .0004, .034, .0042, .004), 'dark')
    add(P, poly([(.300, .010), (.330, .002), (.335, -.006), (.305, .002)], .012), 'edge', mods=[bevel(.001)])
    # rear corner housing for the round counter, facing the shooter's eye
    h = add(P, cube(-.0215, .083, .184, .030, .044, .036, (-.30, -.62, 0)), 'metal', mods=[bevel(.004, 3)])
    # foregrip with ribs and clamp
    add(P, cube(0, .006, -.226, .030, .016, .058), 'metal', mods=[bevel(.003)]); add(P, rod((0, .006, -.226), (0, -.104, -.214), .0172, .0190, 28), 'poly', True)
    for i in range(7): add(P, rod((0, -.018 - i * .0125, -.2234 + i * .00136), (0, -.0215 - i * .0125, -.223 + i * .00136), .0192, None, 28), 'rubber', True)
    add(P, rod((0, -.101, -.2143), (0, -.109, -.2135), .0212, .0195, 28), 'metal')
    mirror(lambda s: screw(P, s * .0148, .006, -.226, s, .004))
    # folded iron sights, light module and its cable, sling plate
    add(P, cube(0, .1225, -.395, .020, .006, .026), 'dark', mods=[bevel(.0015)])
    add(P, cube(0, .126, .148, .020, .011, .026), 'dark', mods=[bevel(.002)])
    add(P, rod((.021, .104, -.404), (.021, .104, -.350), .0085, .0085, 20), 'dark'); add(P, rod((.021, .104, -.410), (.021, .104, -.404), .0098, None, 20), 'edge'); add(P, rod((.021, .104, -.4115), (.021, .104, -.4105), .0072, None, 20), 'cyan')
    add(P, tube([(.021, .104, -.350), (.026, .110, -.33), (.017, .1135, -.29), (.0165, .1125, -.18), (.019, .110, -.135), (.024, .098, -.112)], .0022), 'rubber', True)
    add(P, rod((-.0225, .022, .196), (-.034, .022, .196), .006, None, 16), 'edge')
    # holo sight: base clamp, body, hood with a clean window centred on y = .164, knobs
    O = 'frame'
    add(O, poly([(-.052, .1205), (-.050, .134), (.062, .134), (.066, .1205)], .034), 'metal', mods=[bevel(.0025)])
    add(O, poly([(.010, .132), (.010, .143), (.052, .143), (.064, .136), (.064, .132)], .040), 'metal', mods=[bevel(.004, 3)])
    hood = add(O, front([(-.030, .134), (-.033, .142), (-.033, .180), (-.0245, .1915), (.0245, .1915), (.033, .180), (.033, .142), (.030, .134)], -.046, .012), 'metal', mods=[bevel(.0028, 3)])
    bpy.context.view_layer.objects.active = hood; bpy.ops.object.modifier_apply(modifier='BEVEL')
    cut(hood, front([(-.0255, .147), (-.0275, .150), (-.0275, .177), (-.0205, .1855), (.0205, .1855), (.0275, .177), (.0275, .150), (.0255, .147)], -.08, .04))
    for i in range(4): add(O, cube(0, .1925, -.036 + i * .010, .034, .0022, .0048), 'dark')
    mirror(lambda s: cut(hood, *[oval(-.018, .154 + i * .008, .026, .0032, s * .04, s * .0315) for i in range(3)]))
    add(O, rod((.032, .150, .002), (.043, .150, .002), .0078, None, 22), 'edge'); add(O, rod((.043, .150, .002), (.0445, .150, .002), .006, None, 22), 'dark')
    for i in range(14):
        a = i * math.pi / 7; add(O, cube(.0375, .150 + math.sin(a) * .0078, .002 + math.cos(a) * .0078, .009, .0016, .0016, (-a, 0, 0)), 'dark')
    add(O, cube(-.0188, .1385, .045, .0026, .006, .014), 'dark'); add(O, cube(-.0203, .1385, .045, .001, .003, .003), 'cyan')
    mirror(lambda s: [screw(O, s * .0168, .1275, z, s, .0036) for z in (-.036, .048)])
    add(O, cube(-.0205, .126, .006, .009, .009, .032), 'edge', mods=[bevel(.002)])
    gl = bmesh.new(); vs = [gl.verts.new(p) for p in ((-.0276, .1465, -.030), (.0276, .1465, -.030), (.0276, .1858, -.030), (-.0276, .1858, -.030))]; gl.faces.new(vs); add('glass', gl, 'glass')

    # moving parts
    tr = add('trigger', poly([(.066, -.008), (.074, -.010), (.072, -.028), (.064, -.042), (.059, -.043), (.062, -.026)], .0065), 'edge', mods=[bevel(.0012)])
    add('bolt', cube(-.036, .078, -.072, .020, .009, .012), 'edge', mods=[bevel(.002)]); add('bolt', rod((-.046, .078, -.072), (-.056, .078, -.072), .0065, .0055, 18), 'dark', mods=[bevel(.001)]); add('bolt', cube(-.0275, .078, -.055, .003, .008, .05), 'edge')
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
    rear = add(P, poly([(.062, .118), (.150, .112), (.176, .086), (.176, .030), (.160, .006), (.062, .002)], .050), 'metal', mods=[bevel(.0045, 3)])
    bpy.context.view_layer.objects.active = rear; bpy.ops.object.modifier_apply(modifier='BEVEL')
    cut(rear, front([(math.cos(a) * .0475, .058 + math.sin(a) * .0475) for a in [i * math.pi / 20 for i in range(40)]], -.10, .066))
    mirror(lambda s: cut(rear, *[oval(.092 + i * .0125, .088, .030, .0050, s * .04, s * .0215, 1.10) for i in range(4)]))
    add(P, cube(0, .062, .1765, .038, .040, .008), 'dark', mods=[bevel(.003, 3)])
    for s in (-1, 1):
        for z, y in ((.156, .044), (.074, .016), (.156, .098)): screw(P, s * .0250, y, z, s, .0044)
        add(P, cube(s * .0265, .050, .108, .006, .012, .036), 'edge', mods=[bevel(.002)])
        for i in range(4): add(P, cube(s * .0298, .050, .097 + i * .007, .002, .010, .0025), 'dark')
        for r in range(2):
            for c in range(3): add(P, cube(s * .0255, .026 - r * .0068, .100 + c * .0074 - r * .002, .0016, .0036, .0036), 'red')
    # top strap, rail, bottom bridge; the drum shows between them
    add(P, poly([(-.075, .102), (-.075, .122), (.068, .122), (.068, .102)], .040), 'metal', mods=[bevel(.0035, 3)])
    add(P, poly([(-.075, .018), (.066, .018), (.068, -.004), (.060, -.012), (-.050, -.012), (-.075, -.004)], .038), 'metal', mods=[bevel(.003, 3)])
    add(P, cube(0, .124, -.130, .017, .006, .33), 'dark'); rl = add(P, cube(0, .1285, -.130, .0215, .0055, .33), 'metal')
    cut(rl, *[cube(0, .131, .028 - i * .0126, .03, .0046, .0052) for i in range(26)])
    # barrel block: chamfered shroud, long window for the coil on both sides, heat slots, screws
    sec = [(-.014, .121), (-.027, .106), (-.027, .034), (.027, .034), (.027, .106), (.014, .121)]
    sh = add(P, front(sec, -.310, -.072), 'metal'); cut(sh, rod((0, .064, -.40), (0, .064, 0), .0165, None, 24))
    mirror(lambda s: cut(sh, oval(-.196, .064, .176, .026, s * .04, s * .010), *[oval(-.112 - i * .044, .097, .030, .0072, s * .04, s * .0225) for i in range(4)]))
    for s in (-1, 1):
        add(P, poly([(-.076, .080), (-.076, .110), (-.098, .110), (-.106, .096), (-.098, .080)], .004, s * .0278), 'metal', mods=[bevel(.0012)])
        for z, y in ((-.300, .046), (-.300, .084), (-.090, .042), (-.300, .104)): screw(P, s * .0270, y, z, s, .0038)
        for z in (-.112, -.280): add(P, cube(s * .0225, .064, z, .006, .026, .008), 'edge', mods=[bevel(.0015)])
    # under-lug with slashes, vent rail and ejector rod
    lug = add(P, poly([(-.072, .036), (-.310, .036), (-.310, -.010), (-.300, -.020), (-.110, -.020), (-.086, -.012), (-.072, .0)], .046), 'metal', mods=[bevel(.004, 3)])
    bpy.context.view_layer.objects.active = lug; bpy.ops.object.modifier_apply(modifier='BEVEL')
    mirror(lambda s: cut(lug, *[oval(-.222 - i * .0150, .008, .030, .0055, s * .04, s * .0190, 1.05) for i in range(5)], oval(-.138, .018, .080, .0050, s * .04, s * .0195)))
    for i in range(13): add(P, cube(0, -.0215, -.112 - i * .0148, .026, .0070, .0070), 'dark', mods=[bevel(.001, 1)])
    for s in (-1, 1):
        add(P, rod((s * .0245, .037, -.074), (s * .0245, .037, -.165), .0050, None, 14), 'edge', True)
        for i in range(8): add(P, rod((s * .0245, .037, -.104 - i * .0052), (s * .0245, .037, -.1068 - i * .0052), .0066, None, 14), 'dark')
        add(P, rod((s * .018, -.004, -.060), (s * .0262, -.004, -.060), .0115, None, 24), 'edge'); add(P, rod((s * .02, -.004, -.060), (s * .0275, -.004, -.060), .0062, None, 6), 'dark')
    # compensator: heavy block with three open ports and a crowned bore
    cs = [(-.026, .012), (-.036, .028), (-.036, .092), (-.024, .108), (.024, .108), (.036, .092), (.036, .028), (.026, .012)]
    cp = add(P, front(cs, -.432, -.322), 'metal'); cut(cp, rod((0, .062, -.5), (0, .062, -.3), .0185, None, 28), rod((0, .062, -.436), (0, .062, -.424), .0270, .0190, 28), *[cube(0, .098, -.352 - i * .0215, .09, .046, .0092) for i in range(3)])
    add(P, front([(x * .82, .060 + (y - .060) * .82) for x, y in cs], -.324, -.308), 'dark')
    for s in (-1, 1):
        for z, y in ((-.338, .034), (-.420, .034)): screw(P, s * .0360, y, z, s, .0044)
    # guard, trigger, grip (same place as the rifle's), base plate with a light
    add(P, poly([(-.020, -.010), (-.014, -.048), (-.002, -.060), (.080, -.060), (.104, -.034), (.108, -.010), (.097, -.010), (.092, -.030), (.075, -.0525), (.002, -.0525), (-.0065, -.044), (-.010, -.010)], .015), 'metal', mods=[bevel(.0018)])
    add(P, poly([(.060, .004), (.150, .004), (.160, -.012), (.156, -.030), (.168, -.062), (.190, -.132), (.184, -.146), (.140, -.156), (.128, -.146), (.124, -.105), (.113, -.078), (.110, -.052), (.098, -.030), (.090, -.010)], .039), 'poly', mods=[bevel(.012, 4)])
    for i in range(12):
        t = i / 11; add(P, cube(0, -.040 - t * .090, .1585 + t * .0260, .026, .0030, .012, (-.27, 0, 0)), 'dark', mods=[bevel(.0008, 1)])
    mirror(lambda s: [add(P, cube(s * .0192, -.052 - i * .0088, .139 + i * .0021, .0022, .0036, .030, (-.22, 0, 0)), 'rubber') for i in range(9)])
    mirror(lambda s: [screw(P, s * .0192, y, z, s, .0044) for z, y in ((.146, -.132), (.126, -.020))])
    add(P, poly([(.124, -.148), (.188, -.134), (.193, -.146), (.130, -.161)], .044), 'metal', mods=[bevel(.003)]); add(P, cube(0, -.1375, .1905, .026, .0030, .004, (-.25, 0, 0)), 'cyan')
    add(P, poly([(.128, .112), (.150, .124), (.160, .122), (.150, .106)], .014), 'edge', mods=[bevel(.002)])
    # open reflex sight, window centred on y = .166
    add(P, poly([(-.030, .1305), (-.026, .142), (.048, .142), (.056, .1305)], .032), 'metal', mods=[bevel(.0025)]); add(P, poly([(.012, .140), (.016, .152), (.046, .152), (.054, .141)], .030), 'metal', mods=[bevel(.003)])
    h = add(P, front([(-.025, .140), (-.029, .148), (-.029, .180), (-.021, .1905), (.021, .1905), (.029, .180), (.029, .148), (.025, .140)], -.026, .006), 'metal', mods=[bevel(.0024, 3)])
    bpy.context.view_layer.objects.active = h; bpy.ops.object.modifier_apply(modifier='BEVEL'); cut(h, front([(-.0225, .1475), (-.0245, .151), (-.0245, .179), (-.0175, .1865), (.0175, .1865), (.0245, .179), (.0245, .151), (.0225, .1475)], -.06, .04))
    mirror(lambda s: [screw(P, s * .0158, .1365, z, s, .0036) for z in (-.018, .040)])
    gl = bmesh.new(); vs = [gl.verts.new(p) for p in ((-.0246, .147, -.012), (.0246, .147, -.012), (.0246, .187, -.012), (-.0246, .187, -.012))]; gl.faces.new(vs); add('pglass', gl, 'glass')
    add('ptrigger', poly([(.058, -.008), (.068, -.010), (.066, -.028), (.057, -.043), (.051, -.044), (.055, -.026)], .0080), 'edge', mods=[bevel(.0014)])
    # drum: six deep flutes and six chambers, turning about (0, .058)
    D = 'drum'; dr = add(D, rod((0, .058, .060), (0, .058, -.066), .0440, None, 48), 'metal', mods=[bevel(.003, 2)])
    bpy.context.view_layer.objects.active = dr; bpy.ops.object.modifier_apply(modifier='BEVEL')
    for i in range(6):
        a = i * math.pi / 3; b = a + math.pi / 6; c = (math.cos(b) * .0490, .058 + math.sin(b) * .0490)
        cut(dr, rod((c[0], c[1], .020), (c[0], c[1], -.080), .0120, None, 16)); q = (math.cos(a) * .0275, .058 + math.sin(a) * .0275)
        cut(dr, rod((q[0], q[1], .070), (q[0], q[1], .046), .0125, None, 18), rod((q[0], q[1], -.05), (q[0], q[1], -.08), .0100, None, 18))
        cut(dr, cube(math.cos(a) * .0440, .058 + math.sin(a) * .0440, -.004, .006, .0085, .062, (0, 0, a)))
        add(D, rod((q[0], q[1], .056), (q[0], q[1], .044), .0118, None, 18), 'edge')
        add(D, rod((q[0], q[1], .0575), (q[0], q[1], .0555), .0050, None, 14), 'dark')
    for z in (.050, -.058): add(D, rod((0, .058, z), (0, .058, z - .004), .0449, None, 48), 'edge')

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
    hand_mesh('armR', H, posed, put); w = put(H.J['hand_l']); armour_hand('armR', H, X, put)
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
    show = 'pistol' if any(n.startswith('p') for n in names) else 'rifle'
    for o in bpy.data.objects: o.hide_render = o.name.split('_')[0] in (('frame', 'trigger', 'bolt', 'mag', 'glass') if show == 'pistol' else ('pframe', 'ptrigger', 'drum', 'pglass')) or (show == 'pistol' and o.name.startswith('armL'))
    SC.render.engine = 'CYCLES'; SC.cycles.samples = 10; SC.cycles.use_denoising = True; SC.render.resolution_x, SC.render.resolution_y = (640, 360) if '--quick' in sys.argv else (1120, 630)
    w = bpy.data.worlds.new('w'); SC.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.35, .42, .5, 1); w.node_tree.nodes['Background'].inputs[1].default_value = .5
    for loc, e, c in (((-1.2, 1.3, .6), 26, (1, .95, .9)), ((1.4, .9, -1.4), 40, (.5, .9, 1)), ((-1.5, .1, -1.2), 22, (1, .35, .7)), ((.6, 1.6, 1.0), 14, (1, 1, 1))):
        l = bpy.data.objects.new('l', bpy.data.lights.new('l', 'AREA')); l.data.energy = e; l.data.size = .8; l.data.color = c; SC.collection.objects.link(l); l.location = loc; l.rotation_euler = (V((0, 0, -.1)) - V(loc)).to_track_quat('-Z', 'Y').to_euler()
    cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); SC.collection.objects.link(cam); SC.camera = cam; cam.data.clip_start = .01
    # name: position, target, field of view
    views = dict(pleft=((-.85, .12, -.12), (0, .03, -.12), 50), pback=((-.35, .30, .42), (0, .04, -.1), 50), pads=((0, .1665, .24), (0, .1665, -1), 52), hip=((-.17, .245, .40), (-.075, .10, -.4), 62), left=((-1.0, .12, -.08), (0, .0, -.08), 60), right=((1.0, .2, -.08), (0, .0, -.08), 60), handL=((-.32, .10, -.02), (0, -.03, -.2), 50), handR=((-.24, .02, .22), (0, -.06, .12), 60), ads=((0, .1662, .34), (0, .1662, -1), 52))
    for n in names:
        p, t, fov = views[n]; cam.location = p; d = V(t) - V(p); f = -d.normalized(); r = V((0, 1, 0)).cross(f).normalized(); cam.matrix_world = Matrix.Translation(p) @ Matrix((r, f.cross(r), f)).transposed().to_4x4()
        cam.data.angle = math.radians(fov); SC.render.filepath = f'/tmp/nf/vm_{n}.png'; SC.view_settings.view_transform = 'Standard'; bpy.ops.render.render(write_still=True)
ATLAS = dict(gun=('frame', 'trigger', 'bolt', 'mag'), pistol=('pframe', 'ptrigger', 'drum'), arms=('armL', 'armL_hand', 'armR', 'armR_hand'))
def bake(name, obs):
    """base colour, occlusion/roughness/metal and normals for one group of parts, on one shared layout"""
    import time
    size = SIZE // 2 if name == 'pistol' else SIZE; t0 = time.time()
    for o in bpy.data.objects: o.hide_render = o not in obs; o.select_set(o in obs)
    bpy.context.view_layer.objects.active = obs[0]
    for o in obs:
        while o.data.uv_layers: o.data.uv_layers.remove(o.data.uv_layers[0])
        o.data.uv_layers.new(name='UVMap')
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=math.radians(62), island_margin=.0012, area_weight=.2); bpy.ops.object.mode_set(mode='OBJECT')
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
    bpy.ops.export_scene.gltf(filepath=f'{RAW}/viewmodel.glb', export_format='GLB', use_selection=True, export_yup=False, export_materials='PLACEHOLDER', export_apply=False, export_morph=True, export_morph_normal=True, export_animations=False, export_skins=False)
if __name__ == '__main__':
    if '--arms' not in sys.argv: rifle()
    if '--arms' not in sys.argv: pistol()
    arms(); obs = finish(); os.makedirs(RAW, exist_ok=True)
    for o in obs: print(o.name, len(o.data.vertices), sum(len(p.vertices) - 2 for p in o.data.polygons), flush=True)
    if '--look' in sys.argv: look(sys.argv[sys.argv.index('--look') + 1].split(','))
    if '--bake' in sys.argv:
        for g, names in ATLAS.items(): bake(g, [o for o in obs if o.name in names])
        export(obs)

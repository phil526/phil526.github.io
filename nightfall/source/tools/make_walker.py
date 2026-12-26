"""TETSUGUMO, the walker that holds the last door: a hull slung low between four legs, a turret on top with one eye,
a rotary gun on its right and six launch tubes on its left, and at the back the reactor that has to breathe.
Everything is modelled from numbers with the solids of make_vault.py. walker.js puts it together and walks it.

    /tmp/bvenv/bin/python tools/make_walker.py [--look V[,V]]      writes tools/raw/walker/walker.glb  (pictures: /tmp/home/walker_V.png)
then: gltfpack -i tools/raw/walker/walker.glb -o models/walker.glb -cc -kn -km -kv -vtf -vpf -vc 10
Space is the game's own: x right, y up, it faces +z, metres. Thighs and shins run along +z from their joint."""
import bpy, os, sys
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE); OUT = os.path.join(HERE, 'raw', 'walker'); os.makedirs(OUT, exist_ok=True)
import make_vault as mv
from make_vault import Part, spin, pi, sin, cos, tau
# colour (linear), roughness, metal, light group: 1 the eye, 2 small lamps, 3 the reactor, 4 hot barrels
mv.MAT.update({'bone': ((.40, .385, .345), .46, .12, 0), 'olive': ((.115, .120, .098), .52, .18, 0), 'frame': ((.040, .043, .048), .46, .72, 0), 'orange': ((.62, .165, .018), .48, .05, 0), 'soot': ((.020, .018, .017), .70, .3, 0),
    'eye': ((1.0, .07, .03), .3, 0, 1), 'dot': ((1.0, .16, .06), .4, 0, 2), 'heat': ((1.0, .36, .07), .5, 0, 3), 'barrel': ((.10, .10, .11), .30, 1, 4)})
mv.NAMES[:] = list(mv.MAT)
THIGH, SHIN = 1.75, 2.95

def hexa(p, x, y, z, w0, h0, w1, h1, d, mat, r=.02, up=0, side=0, div=9):
    """a bevelled block that is w0 by h0 at the back and w1 by h1 at the front; up and side slide the front face over"""
    q = Part('q'); q.box(0, 0, 0, w0, h0, d, mat, r, div); v, n = np.concatenate(q.v), np.concatenate(q.n); k = v[:, 2] / d + .5; sx, sy = 1 + (w1 / w0 - 1) * k, 1 + (h1 / h0 - 1) * k
    dx, dy = v[:, 0] * (w1 / w0 - 1) / d + side / d, v[:, 1] * (h1 / h0 - 1) / d + up / d
    nx, ny = n[:, 0] / sx, n[:, 1] / sy; m = np.stack([nx, ny, n[:, 2] - nx * dx - ny * dy], 1); m /= np.linalg.norm(m, axis=1)[:, None]
    p._add(np.stack([v[:, 0] * sx + side * k + x, v[:, 1] * sy + up * k + y, v[:, 2] + z], 1), m, q.f, mat)
def both(p, fn):
    for s in (1, -1): M = np.eye(4); M[0, 0] = s; p.stack.append(p.stack[-1] @ M); fn(s); p.stack.pop()
def bolts(p, pts, r=.016, way='y'): [p.bolt(*q, r, 'steel', way) for q in pts]
def ram(p, a, b, r, k=.55):
    """a hydraulic ram: a fat sleeve, a bright rod, an eye at each end"""
    a, b = np.array(a, float), np.array(b, float); m = a + (b - a) * k; p.tube([a, m], r, 'frame', 14); p.tube([m - (b - a) * .02, m + (b - a) * .03], r * 1.22, 'orange', 14); p.tube([m, b], r * .55, 'bright', 12); [p.cyl(*q, r * 1.5, r * 2.2, 'steel', 16, 'x', .006) for q in (a, b)]

def hull(p):
    p.box(0, 0, 0, 1.44, .58, 2.44, 'frame', .05, .5); p.box(0, -.33, .05, 1.0, .16, 2.0, 'soot', .04)
    p.lathe([(.78, .28), (.80, .36), (.74, .42), (.70, .42), (.70, .36)], 'steel', 56); [p.bolt(0, .36, .77, .018, 'gun') for i in spin(p, 1)]
    for i in spin(p, 24): p.box(0, .33, .795, .05, .06, .03, 'gun', .006)
    # Nose: a split wedge with lamps deep in it and a tow eye
    hexa(p, 0, .02, 1.40, 1.50, .56, .96, .30, .62, 'bone', .03, -.06); p.box(0, .035, 1.18, 1.56, .60, .06, 'soot', .01); p.box(0, -.045, 1.712, .74, .10, .03, 'soot', .01)
    for i in range(5): p.box(-.28 + i * .14, -.045, 1.722, .09, .045, .02, 'dot' if i in (0, 4) else 'eye', .004)
    hexa(p, 0, .27, 1.36, .70, .05, .46, .04, .50, 'orange', .012, -.115)
    def side(s):
        # Shoulder armour over each hip, in two layers with a gap that shows the frame
        for z, f in ((1.0, 1), (-1.0, -1)):
            with p.at(1.02, .20, z, ry=0 if f > 0 else pi):
                M = np.eye(4); M[0, 0] = f; p.stack.append(p.stack[-1] @ M)
                hexa(p, 0, .03, -.04, .74, .30, .52, .20, .92, 'bone', .03, -.03, -.05); hexa(p, .02, .20, -.10, .50, .05, .34, .04, .56, 'olive', .014, -.05, -.03); p.box(0, -.11, -.02, .62, .05, .80, 'soot', .012)
                bolts(p, [(x, .19 - .02 * (z_ > 0), z_) for x in (-.28, .27) for z_ in (-.40, .22)]); p.box(.355, .03, -.12, .02, .12, .30, 'orange', .006); [p.box(.352, .0, -.34 - i * .05, .02, .11, .02, 'soot', .003) for i in range(3)]
                p.stack.pop()
            p.cyl(1.05, -.06, z, .30, .50, 'gun', 32, 'y', .03); p.cyl(1.05, -.34, z, .24, .08, 'steel', 32, 'y', .015); p.cyl(1.05, -.40, z, .10, .06, 'dot', 20, 'y', .01)
        # Flank between the hips: an armoured door, grab rail, cable looms, cooling slots
        hexa(p, .80, .02, 0, .16, .50, .16, .50, .82, 'olive', .025); p.box(.895, .06, 0, .03, .32, .60, 'bone', .012); p.box(.915, .06, .0, .012, .02, .44, 'soot', .003); bolts(p, [(.91, y, z) for y in (-.06, .18) for z in (-.26, .26)], .014, 'x')
        p.tube([(.88, .25, -.30), (.98, .27, -.28), (.98, .27, .28), (.88, .25, .30)], .016, 'steel', 8); [p.box(.885, -.20, -.28 + i * .08, .02, .06, .045, 'soot', .003) for i in range(8)]
        for i, m in enumerate(('rubber', 'orange', 'rubber', 'copper')): p.hose((.62, -.26 - i * .03, -1.0 + i * .06), (.62, -.24 - i * .03, 1.0 - i * .07), .028 - .004 * (i % 2), m, .10 + .04 * i, (.10 + i * .02, 0, 0), 8, 14, .10 if i == 2 else 0)
        # Rear: two stacks either side of the reactor
        p.lathe([(.15, 0), (.17, .05), (.17, .44), (.20, .48), (.20, .60), (.16, .60), (.15, .52), (.12, .30), (0, .30)], 'gun', 26, x=.52, y=.16, z=-1.20); p.lathe([(.205, .50), (.212, .50), (.212, .56), (.205, .56)], 'orange', 26, x=.52, y=.16, z=-1.20)
        for i in range(4): p.lathe([(.172, .10 + i * .08), (.186, .11 + i * .08), (.186, .14 + i * .08), (.172, .15 + i * .08)], 'soot', 26, x=.52, y=.16, z=-1.20)
        hexa(p, .56, -.02, -1.46, .34, .40, .42, .56, .46, 'olive', .03); p.box(.56, .06, -1.70, .24, .03, .02, 'dot', .003)
    both(p, side)
    # The reactor: a drum of coils behind five hoops, which glows harder as it heats
    with p.at(0, .02, -1.40, rx=-pi / 2):
        p.lathe([(.40, -.20), (.40, .12), (.36, .16), (.30, .16), (.30, .02), (0, .02)], 'gun', 40); p.lathe([(.285, .02), (.27, .13), (.18, .20), (0, .22)], 'heat', 36)
        for r in (.10, .19, .27): p.lathe([(r - .012, .21 - r * .32), (r + .012, .21 - r * .32), (r + .012, .27 - r * .32), (r - .012, .27 - r * .32), (r - .012, .21 - r * .32)], 'steel', 36)
        for i in spin(p, 6): p.box(0, .20, .18, .028, .05, .26, 'gun', .006); p.bolt(0, .15, .35, .016, 'steel')
    for i in range(6): p.box(0, .325, -.62 - i * .085, .62, .05, .035, 'gun' if i % 2 else 'soot', .006)
    p.box(0, .30, -.84, .80, .04, .62, 'soot', .01); p.box(0, .302, -.84, .56, .044, .46, 'heat', 0)
def cover(p):
    """the plate over the reactor, which is blown off half way through"""
    hexa(p, 0, .05, -1.80, .82, .70, .98, .86, .16, 'bone', .03); hexa(p, 0, .05, -1.885, .50, .36, .60, .46, .06, 'olive', .015); p.box(0, -.16, -1.90, .62, .05, .05, 'orange', .008)
    for i in range(5): p.box(0, .0 + i * .06, -1.925, .40, .022, .02, 'soot', .003)
    bolts(p, [(x, y, -1.885) for x in (-.36, .36) for y in (-.24, .34)], .020, '-z'); hexa(p, 0, .43, -1.52, .72, .06, .80, .08, .50, 'bone', .02, -.02)
    both(p, lambda s: p.box(.40, .10, -1.62, .05, .22, .30, 'gun', .01))
def turret(p):
    p.lathe([(.66, -.10), (.70, -.06), (.70, .04), (.62, .08), (0, .08)], 'gun', 48); p.box(0, .22, -.10, 1.02, .34, 1.30, 'frame', .04, .5)
    # Head: a brow over a slot, and the eye in it
    hexa(p, 0, .44, -.02, 1.06, .16, .74, .11, 1.62, 'bone', .03, -.10); hexa(p, 0, .54, -.16, .56, .06, .40, .05, .90, 'olive', .015, -.045); hexa(p, 0, .09, .62, .92, .20, .62, .12, .62, 'bone', .03, .02)
    p.box(0, .24, .74, .60, .17, .22, 'soot', .02); p.cyl(0, .25, .87, .150, .08, 'gun', 36, 'z', .014); p.cyl(0, .25, .912, .120, .03, 'eye', 36, 'z', .010); p.cyl(0, .25, .930, .046, .02, 'lens', 24, 'z', .005)
    for x, r in ((-.235, .038), (.225, .032), (.285, .018), (-.293, .015)): p.cyl(x, .25, .855, r * 1.35, .04, 'gun', 20, 'z', .006); p.cyl(x, .25, .878, r, .014, 'lens' if x < 0 else 'dot', 20, 'z', .003)
    p.box(0, .335, .80, .56, .012, .02, 'dot', .002)
    def side(s):
        hexa(p, .56, .25, -.12, .16, .36, .12, .24, 1.20, 'bone', .025, -.03, -.09); p.box(.648, .27, -.36, .02, .16, .34, 'olive', .008); bolts(p, [(.655, y, z) for y in (.21, .33) for z in (-.50, -.22)], .013, 'x'); p.box(.60, .13, .10, .03, .03, .70, 'orange', .006)
        p.cyl(.74, .22, .06, .17, .34, 'gun', 30, 'x', .02); p.cyl(.915, .22, .06, .11, .03, 'steel', 24, 'x', .008); [p.box(.44, .30 + i * .035, -.80, .24, .014, .06, 'soot', .003) for i in range(4)]
    both(p, side)
    # Right: the rotary gun's housing, its drum and the belt that feeds it
    hexa(p, -1.06, .20, -.02, .34, .40, .30, .34, 1.06, 'olive', .03); hexa(p, -1.06, .42, -.05, .26, .07, .20, .05, .80, 'bone', .015, -.02); p.cyl(-1.06, .19, .56, .175, .14, 'gun', 36, 'z', .015); p.cyl(-1.06, .19, .64, .150, .04, 'steel', 36, 'z', .008)
    p.cyl(-1.06, .12, -.62, .27, .34, 'frame', 36, 'x', .03); [p.cyl(-1.06 + s * .175, .12, -.62, .20, .03, 'bone', 30, 'x', .008) for s in (-1, 1)]; p.box(-1.24, .24, .02, .02, .10, .52, 'orange', .006); p.tube([(-.98, .36, -.60), (-.92, .50, -.40), (-.96, .46, -.12), (-1.02, .36, .02)], .055, 'brass', 8)
    for i in range(6): p.box(-1.235, .13, -.24 + i * .09, .014, .035, .05, 'soot', .003)
    # Left: six launch tubes in an armoured box
    with p.at(1.10, .26, -.02, rx=-.16):
        p.box(0, 0, 0, .52, .42, 1.10, 'olive', .03, .5); hexa(p, 0, .235, -.02, .46, .05, .38, .05, .86, 'bone', .012); p.box(0, 0, .548, .50, .40, .03, 'frame', .01); p.box(.268, .02, .05, .016, .16, .50, 'orange', .005); p.box(0, 0, -.56, .40, .30, .04, 'soot', .01)
        for i in range(3):
            for j in range(2):
                x, y = -.155 + i * .155, -.09 + j * .18; p.cyl(x, y, .565, .068, .05, 'steel', 24, 'z', .008); p.cyl(x, y, .592, .054, .006, 'black', 24, 'z'); p.lathe([(0, .02), (.03, .015), (.046, 0)][::-1], 'orange', 18, x=x, y=0, z=0) if False else p.cyl(x, y, .594, .030, .012, 'orange', 18, 'z', .004)
    p.tube([(.30, .52, -.60), (.31, 1.18, -.66)], .010, 'steel', 6); p.tube([(-.34, .52, -.56), (-.35, .92, -.60)], .008, 'steel', 6); p.cyl(-.10, .62, -.42, .10, .10, 'gun', 24, 'y', .02); p.cyl(-.10, .685, -.42, .06, .03, 'dot', 20, 'y', .008)
def barrels(p):
    """spins about its own z"""
    for i in range(6): a = tau * i / 6; x, y = .085 * cos(a), .085 * sin(a); p.cyl(x, y, .56, .030, 1.12, 'barrel', 14, 'z'); p.cyl(x, y, 1.115, .036, .09, 'gun', 14, 'z', .005); p.cyl(x, y, 1.162, .018, .006, 'black', 10, 'z')
    for z in (.10, .52, .94): p.cyl(0, 0, z, .135, .045, 'steel' if z > .5 else 'gun', 28, 'z', .008)
    p.cyl(0, 0, .55, .030, 1.05, 'gun', 12, 'z')
def hip(p):
    p.cyl(0, 0, 0, .235, .40, 'frame', 32, 'y', .03); p.box(0, 0, .18, .36, .34, .34, 'gun', .04)
    both(p, lambda s: (p.box(.205, .0, .34, .085, .40, .42, 'olive', .03), p.cyl(.255, 0, .38, .135, .06, 'steel', 28, 'x', .012), p.cyl(.290, 0, .38, .060, .03, 'orange', 6, 'x', .006)))
def thigh(p):
    L = THIGH; p.cyl(0, 0, 0, .16, .34, 'gun', 30, 'x', .02); hexa(p, 0, 0, L / 2, .24, .28, .20, .24, L - .10, 'frame', .03)
    hexa(p, 0, .17, .62, .42, .16, .50, .20, .86, 'bone', .035, .03); hexa(p, 0, .235, 1.30, .46, .18, .30, .13, .56, 'bone', .03, -.03); hexa(p, 0, .295, .62, .22, .04, .30, .04, .56, 'olive', .012, .028); p.box(0, .30, 1.10, .40, .05, .05, 'orange', .01)
    both(p, lambda s: (hexa(p, .17, .02, .74, .06, .22, .07, .26, .78, 'olive', .015), bolts(p, [(.21, y, z) for y in (-.04, .08) for z in (.50, 1.0)], .014, 'x'), ram(p, (.10, -.20, .26), (.10, -.10, L - .16), .046), p.hose((.13, .06, .10), (.13, .04, L - .1), .020, 'rubber', .05, (.10, 0, 0), 7, 12)))
    p.cyl(0, 0, L, .20, .42, 'gun', 34, 'x', .025); both(p, lambda s: (p.cyl(.225, 0, L, .15, .05, 'bone', 30, 'x', .012), p.cyl(.256, 0, L, .055, .03, 'dot', 18, 'x', .006)))
    hexa(p, 0, .17, L + .02, .30, .14, .22, .08, .42, 'olive', .025, -.04)
def shin(p):
    L = SHIN; hexa(p, 0, 0, L * .46, .26, .30, .13, .15, L * .92, 'frame', .03)
    # Plates run down the outside; the front of the knee carries a spur
    hexa(p, 0, .15, .60, .40, .20, .32, .16, 1.10, 'bone', .035, -.03); hexa(p, 0, .115, 1.62, .30, .15, .19, .10, .92, 'bone', .03, -.03); hexa(p, 0, .245, .52, .22, .05, .17, .04, .72, 'olive', .012, -.035); hexa(p, 0, .10, -.22, .10, .06, .28, .20, .30, 'bone', .02, .02)
    p.box(0, .20, 1.165, .28, .05, .05, 'orange', .01); [p.box(0, .238 - i * .004, .92 + i * .055, .12, .012, .026, 'soot', .002) for i in range(4)]
    both(p, lambda s: (ram(p, (.10, -.17, .16), (.055, -.10, 1.62), .040), hexa(p, .145, -.01, .60, .05, .20, .04, .13, .90, 'olive', .012, 0, -.03), p.hose((.12, -.10, .10), (.05, -.06, 2.0), .017, 'rubber', .03, (.07, -.04, 0), 7, 12), p.box(.105, .02, 1.55, .02, .05, .40, 'soot', .004)))
    # Ankle and three claws round a pad. The shin comes down at a slant, so the foot is a separate piece
    p.cyl(0, 0, L - .24, .105, .24, 'gun', 24, 'x', .012); p.cyl(0, 0, L - .24, .05, .28, 'dot', 16, 'x', .006)
def foot(p):
    """stands level: origin at the ankle, sole .24 below"""
    p.lathe([(0, -.24), (.20, -.24), (.23, -.21), (.21, -.13), (.12, -.05), (.10, .05), (0, .05)], 'gun', 28); p.lathe([(.215, -.20), (.235, -.20), (.235, -.17), (.215, -.17)], 'orange', 28)
    for i in spin(p, 4, pi / 4):
        with p.at(0, -.10, .20, rx=.30): hexa(p, 0, 0, .16, .17, .13, .09, .07, .40, 'bone', .02); hexa(p, 0, -.02, .42, .08, .08, .03, .03, .22, 'steel', .008, -.03); p.box(0, .066, .10, .08, .02, .20, 'olive', .006)
        ram(p, (0, .02, .09), (0, -.03, .30), .022)
PIECES = [hull, cover, turret, barrels, hip, thigh, shin, foot]

def picture(made, views):
    from mathutils import Matrix, Vector
    sc = bpy.context.scene; sc.render.engine = 'CYCLES'; sc.cycles.samples = 20; sc.cycles.use_denoising = True; sc.render.resolution_x, sc.render.resolution_y = 960, 600; sc.view_settings.view_transform = 'AgX'; sc.view_settings.look = 'AgX - Medium High Contrast'; mats = {}
    for m in mv.NAMES:
        c, r, k, g = mv.MAT[m]; q = mats[m] = bpy.data.materials.new(m); q.use_nodes = True; b = q.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value = (*c, 1); b.inputs['Roughness'].default_value = r; b.inputs['Metallic'].default_value = k
        if g and m != 'barrel': b.inputs['Emission Color'].default_value = (*c, 1); b.inputs['Emission Strength'].default_value = 4
    for o, p in made: use = sorted(set(p.m)); o.data.materials.clear(); [o.data.materials.append(mats[mv.NAMES[k]]) for k in use]; o.data.polygons.foreach_set('material_index', [use.index(k) for k in p.m])
    ob = {o.name: o for o, _ in made}; C = Matrix(((1, 0, 0, 0), (0, 0, -1, 0), (0, 1, 0, 0), (0, 0, 0, 1)))
    def put(n, M): q = ob[n].copy(); bpy.context.collection.objects.link(q); q.matrix_world = C @ M @ C.inverted()
    T, RY, RX = lambda *a: Matrix.Translation(a), lambda a: Matrix.Rotation(a, 4, 'Y'), lambda a: Matrix.Rotation(a, 4, 'X'); H = 2.45; B = T(0, H, 0); put('hull', B); put('cover', B); put('turret', B @ T(0, .46, .1) @ RY(.25)); put('barrels', B @ T(0, .46, .1) @ RY(.25) @ T(-1.06, .19, .62))
    for sx in (1, -1):
        for sz in (1, -1):
            hipy = np.arctan2(sx * 1.9, sz * 1.7); hx = B @ T(sx * 1.05, -.06, sz) @ RY(hipy); put('hip', hx); fwd, drop = 2.15, H - .06 - .24; d = np.hypot(fwd, drop); up = np.arccos((THIGH ** 2 + d * d - (SHIN - .24) ** 2) / (2 * THIGH * d)) - np.arctan2(drop, fwd); th = hx @ T(0, 0, .38) @ RX(-up); put('thigh', th)
            k = th @ T(0, 0, THIGH); foot_ = hx @ T(0, -drop, .38 + fwd); v = k.inverted() @ foot_.translation; a = np.arctan2(-v.y, v.z); put('shin', k @ RX(a)); put('foot', T(*foot_.translation) @ RY(hipy))
    for o, _ in made: o.hide_render = True
    w = bpy.data.worlds.new('w2'); sc.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.10, .11, .12, 1)
    for at, e, size, col in (((5, -6, 8), 1500, 4, (1, .86, .66)), ((-7, 2, 5), 900, 3, (.6, .75, 1)), ((0, 7, 6), 900, 4, (1, .6, .4))): l = bpy.data.lights.new('l', 'AREA'); l.energy, l.size, l.color = e, size, col; q = bpy.data.objects.new('l', l); q.location = at; q.rotation_euler = (Vector((0, 0, 2)) - q.location).to_track_quat('-Z', 'Y').to_euler(); bpy.context.collection.objects.link(q)
    bpy.ops.mesh.primitive_plane_add(size=60); f = bpy.data.materials.new('f'); f.use_nodes = True; b = f.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value = (.09, .09, .085, 1); b.inputs['Roughness'].default_value = .4; bpy.context.object.data.materials.append(f)
    c = bpy.data.objects.new('c', bpy.data.cameras.new('c')); bpy.context.collection.objects.link(c); sc.camera = c
    for n in views: e, t, lens = {'front': ((-4.2, -8.2, 1.6), (0, 0, 2.2), 38), 'rear': ((5.4, 7.4, 3.4), (0, 0, 2.1), 38), 'close': ((-1.9, -4.0, 3.0), (-.1, -.8, 2.75), 40), 'eye': ((0, -7.5, 1.57), (0, 0, 2.3), 30)}[n]; c.location = e; c.rotation_euler = (Vector(t) - c.location).to_track_quat('-Z', 'Y').to_euler(); c.data.lens = lens; sc.render.filepath = '/tmp/home/walker_%s.png' % n; bpy.ops.render.render(write_still=True)

if __name__ == '__main__':
    [bpy.data.objects.remove(o) for o in list(bpy.data.objects)]; made = []
    if not bpy.context.scene.world: bpy.context.scene.world = bpy.data.worlds.new('w')
    for f in PIECES: p = Part(f.__name__); f(p); made.append((mv.mesh(p), p)); print(f.__name__, sum(len(q) - 2 for q in p.f), flush=True)
    if '--look' in sys.argv: picture(made, sys.argv[sys.argv.index('--look') + 1].split(',')); sys.exit()
    for o, _ in made: o.hide_render = True
    for o, p in made: o.hide_render = False; mv.paint(o, p, None); o.hide_render = True
    for o, _ in made: o.hide_render = False
    bpy.ops.export_scene.gltf(filepath=os.path.join(OUT, 'walker.glb'), export_format='GLB', export_yup=True, export_normals=True, export_texcoords=True, export_vertex_color='ACTIVE', export_all_vertex_colors=False, export_materials='NONE', export_animations=False)

"""The hunter's flying car: a low black wedge from another century with its wheels taken off and four thruster pods
bolted on. The body is one skin drawn through measured cross sections, cut into real panels with real gaps; the
doors, pods, cabin and everything screwed to the outside are modelled from numbers like the rest of the machinery.

    /tmp/bvenv/bin/python tools/make_car.py [--look V[,V]]      writes tools/raw/car/car.glb  (pictures: /tmp/home/car_V.png)
then: gltfpack -i tools/raw/car/car.glb -o models/car.glb -cc -kn -km -kv -vtf -vpf -vc 10
Space is the game's own: x right, y up, the nose points along -z, the road is y 0, metres. car.js puts it together."""
import bpy, math, os, random, sys
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE); OUT = os.path.join(HERE, 'raw', 'car'); os.makedirs(OUT, exist_ok=True)
import make_vault as mv
from make_vault import Part, spin, pi, sin, cos, tau
ARG = lambda k, d=None: sys.argv[sys.argv.index(k) + 1] if k in sys.argv else d
rnd = random.Random(4)
# colour (linear), roughness, metal, light group: 1 cyan pads, 2 small lamps, 3 amber, 4 tail lamps, 5 head lamps, 6 screens, 7 jet
mv.MAT.update({
    'paint': ((.022, .031, .038), .22, .55, 0), 'blade': ((.30, .31, .32), .30, 1, 0), 'carbon': ((.013, .014, .016), .34, .25, 0), 'bronze': ((.42, .25, .13), .28, 1, 0), 'core': ((.35, .85, 1.0), .3, 0, 1), 'white2': ((.55, .58, .60), .35, .1, 0), 'primer': ((.055, .057, .060), .55, .3, 0), 'trim': ((.030, .032, .035), .55, .4, 0), 'glass': ((.010, .014, .018), .05, .2, 0), 'leather': ((.030, .020, .016), .48, 0, 0), 'seam': ((.10, .075, .05), .7, 0, 0), 'vinyl': ((.022, .023, .025), .62, 0, 0), 'mat': ((.012, .012, .013), .95, 0, 0),
    'burnt': ((.20, .15, .13), .34, 1, 0), 'plate': ((.55, .50, .22), .5, .1, 0), 'tail': ((1.0, .045, .015), .3, 0, 4), 'tailoff': ((.16, .008, .006), .18, 0, 0), 'head': ((.90, .96, 1.0), .3, 0, 5), 'reflector': ((.7, .72, .74), .12, 1, 0), 'jet': ((.45, .80, 1.0), .5, 0, 7), 'scr': ((.12, .75, .85), .3, 0, 6), 'scra': ((1.0, .50, .10), .3, 0, 6)})
mv.NAMES[:] = list(mv.MAT)
lerp = lambda a, b, t: a + (b - a) * t
def ease(a, b, v): k = min(1, max(0, (v - a) / (b - a))); return k * k * (3 - 2 * k)
HINGE, REAR, NOSE, TAIL, POD = -.92, .62, -2.36, 2.30, 1.50
ROOM = .57                                                          # height of the glasshouse: he sits upright with a hand's width over his hair
def section(z):
    """half of the car's outline at z, from under the keel up over the shoulder to the middle of the roof"""
    n = ease(-2.36, -1.3, z); w = .74 + .24 * n - .05 * ease(1.9, 2.3, z); w -= .17 * math.exp(-((z + POD) / .33) ** 2) + .15 * math.exp(-((z - POD) / .33) ** 2)
    belt = .47 + .27 * ease(-2.5, -.7, z) + .09 * ease(.4, 1.7, z); up = ease(-1.16, .10, z) * (1 - ease(.42, 2.35, z) * .93); up = up ** .86 if up > 0 else 0
    roof = belt + .015 + ROOM * up; xr = lerp(w * .84, .60, min(1, up * 1.25)); under = .17 + .07 * ease(1.7, 2.3, z)
    return np.array([(0, under), (w * .80, under + .015), (w * .97, .33), (w, .47 + .05 * n), (w * .915, belt), (xr, roof), (0, roof + .035 + .02 * up)])
CROWN = (0, .004, .010, .016, .012, .010)                          # how far each panel swells between its edges
ROWS = (3, 4, 7, 7, 12, 18)
def stations():
    z = set(np.round(np.linspace(NOSE, TAIL, 94), 4))
    for g in (HINGE, REAR, -1.07, -2.14, 1.74, 1.10, -.04, .52): [z.add(round(g + d, 4)) for d in (-.0055, 0, .0055)]
    z = sorted(z); return [a for i, a in enumerate(z) if i == 0 or a - z[i - 1] > .003]
Z = stations()
def rows():
    r = []
    for s, n in enumerate(ROWS):
        ts = [i / n for i in range(n)]
        if s == 5: ts = sorted(ts + [.095, .10, .105])
        if s == 4: ts = sorted(ts + [.055, .06, .065, .935, .94, .945])
        r += [(s, t) for t in ts]
    return r + [(5, 1.0)]
R = rows()
def groove(s, t, z):
    """depth of the panel gaps"""
    on = lambda g: abs(z - g) < .001
    if s == 5 and t >= .10 - 1e-6 and (on(-1.07) or on(1.74)): return .012
    if s == 5 and abs(t - .10) < 1e-6 and (-2.14 < z < -1.07 or z > 1.74): return .012
    if s >= 2 and on(-2.14): return .012
    if s in (2, 3) and on(1.10): return .010
    if s == 5 and t > .24 and .74 < z < 1.66: return .040
    return 0
def skin():
    V = np.zeros((len(Z), len(R), 3)); N = np.zeros_like(V)
    for i, z in enumerate(Z):
        P = section(z)
        for j, (s, t) in enumerate(R): a, b = P[s], P[s + 1]; d = b - a; n = np.array([d[1], -d[0]]) / max(1e-6, np.linalg.norm(d)); q = a + d * t + n * CROWN[s] * 4 * t * (1 - t); V[i, j] = (q[0], q[1], z); N[i, j, :2] = n
    for i, z in enumerate(Z):
        for j, (s, t) in enumerate(R): V[i, j] -= N[i, j] * groove(s, t, z)
    return V, N
def kind(s, t, z):
    """what each patch of the skin is made of; None leaves a hole"""
    if s == 0: return 'dark'
    if s == 1: return 'trim'
    if s in (2, 3): return 'paint'
    if s == 4:
        if -1.05 < z < 1.02 and .06 < t < .94 and not .40 < z < .66 and (z > -.80 or t < .06): return 'glass'
        return 'trim' if -1.10 < z < 1.10 else 'paint'
    if -1.07 < z < -.04: return 'glass' if t > .06 else 'trim'
    if .74 < z < 1.66 and t > .24: return 'black'
    return 'paint'
def patches(V, want):
    out = {}
    for i in range(len(Z) - 1):
        zc = (Z[i] + Z[i + 1]) / 2
        for j in range(len(R) - 1):
            s, tc = R[j][0], (R[j][1] + (R[j + 1][1] if R[j + 1][0] == R[j][0] else 1)) / 2
            if want(s, zc): m = kind(s, tc, zc); out.setdefault(m, []).append((i, j))
    return out
DOOR = lambda s, z: 2 <= s <= 4 and HINGE < z < REAR
def object_of(name, V, cells, flip=False, mirror=False):
    """a mesh from grid cells, one material index per kind of paint"""
    idx, pts, F, M = {}, [], [], []
    def at(i, j):
        if (i, j) not in idx: idx[i, j] = len(pts); pts.append(V[i, j])
        return idx[i, j]
    for m, q in cells.items():
        for i, j in q: f = (at(i, j), at(i, j + 1), at(i + 1, j + 1), at(i + 1, j)); F.append(f[::-1] if not flip else f); M.append(mv.NAMES.index(m))
    P = np.array(pts)
    if mirror: k = len(P); Q = P * (-1, 1, 1); P = np.concatenate([P, Q]); F = F + [tuple(a + k for a in f[::-1]) for f in F]; M = M + M
    me = bpy.data.meshes.new(name); me.from_pydata([(a, -c, b) for a, b, c in P.tolist()], [], F); me.polygons.foreach_set('use_smooth', [True] * len(F)); me.attributes.new('sort', 'INT', 'FACE').data.foreach_set('value', M); o = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(o)
    import bmesh; b = bmesh.new(); b.from_mesh(me); bmesh.ops.remove_doubles(b, verts=b.verts, dist=.0004); b.to_mesh(me); b.free(); M = [0] * len(me.polygons); me.attributes['sort'].data.foreach_get('value', M); me.attributes.remove(me.attributes['sort'])
    bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o; bpy.ops.object.shade_smooth_by_angle(angle=math.radians(13)); 
    for md in list(o.modifiers): bpy.ops.object.modifier_apply(modifier=md.name)
    p = type('P', (), {})(); p.name = name; p.m = M; return o, p

V, N = skin()
def on(z, s, t, out=0):
    """a point on the skin"""
    P = section(z); a, b = P[s], P[s + 1]; d = b - a; n = np.array([d[1], -d[0]]) / np.linalg.norm(d); q = a + d * t + n * (CROWN[s] * 4 * t * (1 - t) + out); return (q[0], q[1], z)
def both(p, fn):
    """the same thing on both sides"""
    for s in (1, -1):
        M = np.eye(4); M[0, 0] = s; p.stack.append(p.stack[-1] @ M); fn(s); p.stack.pop()

# ------------------------------------------------------------------ what is fixed to the body
def outside(p):
    def side(s):
        # Sill: a step with a light under it, tie-down points
        p.box(.845, .285, -.15, .17, .07, 1.54, 'trim', .012, .3); p.box(.925, .322, -.15, .014, .012, 1.44, 'steel', .003, .4); p.box(.90, .243, -.15, .02, .010, 1.36, 'cyan', 0)
        for i in range(6): p.bolt(.922, .285, -.80 + i * .26, .010, 'steel', 'x')
        # Air intake behind the door: a deep box with vanes
        a = on(.86, 3, .45); p.box(a[0] - .02, a[1] + .005, .86, .07, .16, .34, 'black', .010); [p.box(a[0] + .012, a[1] + .005, .72 + i * .047, .012, .150, .008, 'gun', .002) for i in range(7)]; p.box(a[0] + .010, a[1] + .090, .86, .03, .012, .36, 'trim', .004); p.box(a[0] + .010, a[1] - .078, .86, .03, .012, .36, 'trim', .004)
        # Fuel flap, badge, a patch of primer riveted on, scratches of bare metal
        a = on(1.24, 3, .62, .003); p.cyl(a[0] - .004, a[1], 1.24, .052, .010, 'gun', 24, 'x', .002); p.bolt(a[0], a[1], 1.24, .014, 'steel', 'x'); a = on(-1.02, 2, .55, .002)
        if s > 0: b = on(1.86, 2, .55, .004); p.box(b[0] - .010, b[1], 1.86, .018, .10, .22, 'primer', .003); [p.bolt(b[0], b[1] + y, 1.86 + z, .006, 'steel', 'x') for y in (-.038, .038) for z in (-.09, 0, .09)]
        # Mirror on a stalk with a camera in it
        a = on(-.80, 4, .04); p.tube([(a[0] - .02, a[1], -.80), (a[0] + .07, a[1] + .07, -.80), (a[0] + .12, a[1] + .085, -.79)], .010, 'trim', 8); p.box(a[0] + .165, a[1] + .10, -.785, .135, .080, .055, 'paint', .018, .05); p.box(a[0] + .165, a[1] + .10, -.755, .115, .062, .004, 'reflector', .002); p.cyl(a[0] + .225, a[1] + .062, -.80, .011, .02, 'lens', 12)
        # Front: blade lamps in a deep slot, one above another, and a thread of light right across
        p.box(.52, .440, -2.340, .50, .110, .07, 'black', .012)
        for i in range(3):
            with p.at(.545 + .010 * i, .472 - i * .032, -2.372 + .010 * i, ry=-.10): p.box(0, 0, 0, .40 - i * .05, .011, .014, 'head', .002); p.box(0, -.012, .004, .43 - i * .05, .008, .026, 'blade', .002)
        [p.cyl(.31, .468 - i * .046, -2.376, .014, .02, 'lens', 16, 'z', .003) for i in range(2)]; p.box(.40, .512, -2.352, .80, .007, .012, 'head', .001)
        p.box(.40, .285, -2.37, .70, .10, .12, 'trim', .025, .2); p.box(.20, .285, -2.435, .30, .035, .01, 'black', .003); p.cyl(.62, .285, -2.432, .030, .03, 'black', 20, 'z', .004); p.cyl(.62, .285, -2.446, .020, .006, 'amber', 18, 'z')
        [p.tube([(.10 + i * .055, .225, -2.40), (.10 + i * .055, .345, -2.41)], .004, 'gun', 5) for i in range(8)]
        # Tail: one bar of red from side to side over two engines, in a frame of blades
        p.box(.44, .665, 2.285, .88, .120, .06, 'black', .010); p.box(.44, .700, 2.320, .86, .016, .012, 'tail', .003); [p.box(.12 + i * .066, .655, 2.316, .050, .040, .010, 'tail' if i > 7 or i % 3 == 0 else 'tailoff', .003) for i in range(12)]
        p.box(.62, .575, 2.31, .52, .018, .10, 'blade', .005, .2)
        with p.at(.43, .435, 2.24, rx=pi / 2):
            p.lathe([(.120, -.05), (.178, -.05), (.184, .06), (.190, .10), (.182, .118), (.166, .112), (.158, .05), (.128, -.01), (0, -.01)], 'burnt', 44); p.lathe([(.192, .045), (.200, .050), (.200, .072), (.192, .078)], 'blade', 44); p.lathe([(.150, .030), (.154, .062), (.160, .062), (.156, .028)], 'core', 44)
            p.lathe([(.060, -.005), (.118, -.005), (.122, .004), (.056, .004)], 'jet', 40); p.lathe([(0, 0), (.050, 0), (.030, .070), (0, .090)], 'burnt', 24)
            for i in spin(p, 18): p.box(0, .020, .096, .006, .040, .074, 'gun', .001)
        for i in range(5): p.box(.10 + i * .175, .235, 2.33, .010, .13, .26, 'carbon', .003, .2)
        p.box(.45, .175, 2.34, .92, .014, .30, 'carbon', .004, .2); p.box(.45, .185, 2.487, .80, .005, .005, 'tail', 0)
        # Engine cover: slats between two rails, each with light coming up from below
        for i in range(9):
            z = .775 + i * .100; y = section(z)[6][1]
            with p.at(0, y + .004, z, rx=.52): p.box(.205, 0, 0, .41, .010, .078, 'carbon' if i % 2 else 'paint', .003, .2)
            p.box(.19, y - .030, z + .045, .36, .006, .030, 'core' if i % 3 else 'copper', 0)
        for i in range(12): a = on(.76 + i * .078, 5, .235, .004); p.box(a[0], a[1], a[2], .030, .022, .078, 'trim', .004) if i % 11 else p.bolt(a[0], a[1], a[2], .014, 'steel')
        # A small fin with a lamp on its end, and an aerial on one side
        a = on(2.02, 5, .06, 0); b = np.array(a)
        with p.at(a[0] - .03, a[1] + .02, 1.98, rz=-.32):
            for sx in (-1, 1): p._add([(sx * .010, 0, -.28), (sx * .010, 0, .24), (sx * .004, .27, .29), (sx * .004, .27, .02)], [(sx, 0, 0)] * 4, [(0, 1, 2, 3) if sx < 0 else (3, 2, 1, 0)], 'paint')
            for A, B in (((0, -.28), (.27, .02)), ((.27, .02), (.27, .29)), ((.27, .29), (0, .24))): p.tube([(0, *A), (0, *B)], .009, 'carbon', 6)
            p.box(0, .280, .155, .010, .006, .26, 'tail', .001); p.box(.012, .12, .07, .004, .012, .30, 'blade', .001); p.box(0, .02, .0, .036, .03, .58, 'carbon', .008, .2)
        if s < 0: a = on(.40, 5, .12, 0); p.cyl(a[0], a[1] + .015, .40, .018, .03, 'black', 14); p.tube([(a[0], a[1] + .03, .40), (a[0] + .01, a[1] + .30, .46), (a[0] + .02, a[1] + .52, .56)], .0026, 'black', 5)
        # The pod's bracket: two struts and the pipes that feed it
        for z in (-POD, POD):
            q = 1 if z < 0 else -1; x = section(z)[3][0]
            p.box(x - .03, .46, z, .10, .20, .30, 'gun', .015, .1); p.cyl(x + .055, .46, z, .072, .10, 'steel', 28, 'x', .008); [p.bolt(x + .022, .46 + .075 * sin(a), z + .115 * cos(a), .010, 'steel', 'x') for a in np.linspace(0, tau, 7)[:-1]]
            p.hose((x - .02, .58, z + .10), (x + .10, .52, z + .05), .012, 'rubber', -.03, (.04, 0, .02), 7, 9, .2); p.hose((x - .02, .57, z - .09), (x + .10, .53, z - .04), .009, 'copper', -.02, (.03, 0, -.02), 7, 9)
        # A floating blade down each side with light running behind it, canards at the nose, a line of light along the shoulder
        for i in range(24):
            z = -1.02 + i * .0875; x = section(z)[2][0]; k = sin(pi * (i + .5) / 24); w = .055 + .055 * k
            p.box(x + .050 + .012 * k, .395 - .010 * k, z, .014, w, .0885, 'blade', .002, .3); p.box(x + .020, .395 - .010 * k, z, .008, w * .55, .0885, 'core', 0)
            if i % 6 == 2: p.box(x + .025, .395, z, .05, .03, .03, 'gun', .004)
        for za, zb in ((-2.10, -1.64), (-1.36, -.93), (-.90, .60), (.64, 1.34), (1.64, 2.10)): p.tube([np.array(on(z, 4, .012, .002)) for z in np.linspace(za, zb, 14)], .0042, 'cyan', 5)
        for y, l in ((.30, .30), (.36, .22)):
            with p.at(.80, y, -2.16, rz=.10, ry=-.12): p.box(0, 0, 0, l, .010, .20, 'carbon', .003); p.box(l * .5, .012, 0, .008, .05, .20, 'blade', .002); p.box(0, 0, -.103, l * .9, .004, .004, 'cyan', 0)
        # Panels of heat shield behind the glass, a bronze spear, vents with something hot inside
        for i in range(4): a = on(1.18 + i * .10, 4, .55, .004); p.box(a[0], a[1], a[2], .10, .012, .075, 'carbon', .004); p.box(a[0] + .01, a[1] + .007, a[2], .07, .004, .010, 'core', 0)
        for i in range(12): z = -1.95 + i * .085; a = on(z, 5, .42, .003); p.box(a[0], a[1], z, .012, .005, .080, 'bronze', .001)
        # Skids it stands on
        for z in (-1.05, 1.10): p.box(.52, .10, z, .05, .16, .07, 'gun', .008); p.box(.54, .018, z, .13, .030, .30, 'black', .010, .1); p.cyl(.52, .13, z + .05, .014, .14, 'steel', 12)
    both(p, side)
    # A ridge of sensors runs back over the roof
    for i in range(9): z = -.02 + i * .085; y = section(z)[6][1]; w = .16 - .006 * i; p.box(0, y + .010, z, w, .030, .082, 'carbon', .008); p.box(0, y + .027, z, w * .5, .004, .030, 'cyan' if i % 4 == 1 else 'black', 0)
    y = section(0)[6][1]; p.box(0, y + .010, -.085, .13, .034, .06, 'lens', .010)
    # Bonnet: a scoop, a hatch, a tow eye; plates front and back; roof: a sensor and its cable; wipers
    y = section(-1.55)[6][1]; p.box(0, y + .004, -1.55, .34, .018, .22, 'trim', .008, .1); p.box(0, y + .013, -1.655, .30, .010, .02, 'black', 0); [p.box(-.12 + i * .06, y + .016, -1.53, .030, .006, .15, 'black', .002) for i in range(5)]
    p.box(0, .442, -2.372, .30, .050, .012, 'carbon', .006); [p.box(x, .442, -2.380, .006, .034, .004, 'head', 0) for x in (-.03, 0, .03)];
    y = section(.26)[6][1]; p.lathe([(0, 0), (.075, 0), (.070, .022), (.05, .040), (.02, .048), (0, .048)], 'gun', 28, x=.16, y=y - .004, z=.26); p.lathe([(.071, .014), (.074, .014), (.072, .020), (.069, .020)], 'ledr', 28, x=.16, y=y - .004, z=.26); p.box(-.18, y + .008, .30, .20, .03, .12, 'trim', .010, .06); p.box(-.18, y + .010, .236, .16, .014, .004, 'lens', 0)
def nose_tail(p):
    """closes both ends of the skin"""
    for z, s, m in ((NOSE, -1, 'trim'), (TAIL, 1, 'primer')):
        P = section(z); k = len(P); Vv = [(a, b, z) for a, b in P] + [(-a, b, z) for a, b in P]; F = []
        for i in range(k - 1): f = (i, i + 1, k + i + 1, k + i); F.append(f if s > 0 else f[::-1])
        p._add(Vv, [(0, 0, s)] * len(Vv), F, m)
def cabin(p):
    """a tub, two worn seats, a dash full of somebody else's instruments"""
    p.box(0, .215, -.05, 1.50, .03, 2.0, 'mat', 0, .3); p.box(0, .50, .80, 1.42, .62, .06, 'vinyl', .012, .15); [p.box(-.6 + i * .15, .52, .765, .10, .44, .012, 'trim', .008) for i in range(9)]
    for s in (-1, 1):
        p.box(s * .76, .32, -.15, .05, .20, 1.50, 'vinyl', .012, .2); p.box(s * .78, .435, -.15, .09, .03, 1.52, 'trim', .008, .3)
        with p.at(s * .40, -.05, .12):
            for i in range(4): p.box((i - 1.5) * .088, .368 + .010 * abs(i - 1.5), -.02, .084, .10, .44, 'leather', .026, .06)
            for q in (-1, 1): p.box(q * .205, .385, -.02, .075, .14, .46, 'leather', .032, .06); p.tube([(q * .170, .440, -.22), (q * .170, .440, .18)], .0028, 'seam', 4)
            p.box(0, .285, 0, .40, .09, .40, 'black', .01); [p.box(q * .19, .24, 0, .03, .03, .5, 'steel', .003) for q in (-1, 1)]
            with p.at(0, .40, .24, rx=.30):
                for i in range(4): p.box((i - 1.5) * .080, .30, .01 - .008 * abs(i - 1.5), .077, .56, .09, 'leather', .026, .07)
                for q in (-1, 1): p.box(q * .195, .28, -.025, .070, .50, .13, 'leather', .032, .07); p.tube([(q * .160, .05, -.045), (q * .160, .54, -.045)], .0028, 'seam', 4)
                p.box(0, .30, .062, .42, .60, .03, 'trim', .012, .2); p.box(0, .655, .0, .235, .135, .085, 'leather', .035, .05); [p.cyl(q * .06, .585, .01, .008, .08, 'steel', 10) for q in (-1, 1)]
                [p.box(q * .085, .30, -.058, .042, .52, .006, 'dark', .002, .1) for q in (-1, 1)]; p.box(0, .10, -.066, .07, .06, .014, 'steel', .006)
    # Dash: a padded hood over three instrument tubes, rows of switches, vents
    p.box(0, .665, -.86, 1.46, .05, .34, 'vinyl', .022, .12); p.box(0, .57, -.80, 1.42, .15, .22, 'trim', .012, .15); p.box(0, .40, -.92, 1.42, .30, .16, 'mat', .01, .3)
    def tube(x, y, z, w, h, m='scr', rx=-.16):
        with p.at(x, y, z, rx=rx):
            p.box(0, 0, 0, w + .035, h + .035, .05, 'gun', .010, .06); p.box(0, 0, .0265, w, h, .004, 'black', .002); p.box(0, 0, .0290, w * .92, h * .88, .002, 'lens', 0)
            p.box(0, h * .36, .0305, w * .84, .003, .001, m, 0); p.box(0, -h * .36, .0305, w * .84, .003, .001, m, 0)
            if w > .2: p.tube([(h * .27 * cos(a), h * .27 * sin(a), .0305) for a in np.linspace(0, tau, 30)], .0013, m, 4, True); [p.box(s * w * .30, i * h * .08, .0305, .030, .0022, .001, m, 0) for s in (-1, 1) for i in range(-3, 4)]; p.box(0, 0, .0305, h * .7, .0018, .001, 'scra', 0)
            else:
                pts = [(-w * .4 + w * .8 * i / 24, h * (.06 + .16 * sin(i * .7) * cos(i * .23)), .0305) for i in range(25)]; p.tube(pts, .0012, m, 4); [p.box(-w * .30, -h * (.12 + i * .09), .0305, w * (.18 + .1 * (i % 2)), .003, .001, m, 0) for i in range(3)]; [p.box(w * .22, -h * (.12 + i * .09), .0305, w * .22 * (1 - i * .25), .005, .001, 'scra' if i == 1 else m, 0) for i in range(3)]
            [p.box(-w / 2 + .012 + i * .021, -h / 2 - .012, .027, .012, .007, .005, ('black', 'grey', 'black', 'amber', 'black', 'led')[i % 6], .001) for i in range(int(w / .021))]
    tube(-.42, .588, -.682, .44, .130); tube(.02, .588, -.692, .34, .130, 'scra'); tube(.45, .588, -.682, .44, .130); p.box(0, .664, -.688, 1.42, .005, .006, 'cyan', 0); p.box(0, .497, -.690, 1.38, .004, .006, 'cyan', 0)
    # Console between the seats, sloping up to the dash
    with p.at(0, .40, -.30, rx=.12):
        p.box(0, 0, 0, .23, .22, .86, 'trim', .014, .12); [p.box(-.08 + (i % 5) * .040, .115, -.36 + (i // 5) * .040, .026, .014, .026, rnd.choice(('black', 'black', 'dark', 'black', 'grey', 'black', 'dark', 'cyan')), .003) for i in range(40)]
        for i in range(3): p.cyl(-.06 + i * .06, .125, .02, .018, .022, 'black', 18, bev=.003); p.box(-.06 + i * .06, .137, .012, .003, .002, .012, 'white', 0)
        p.lathe([(0, 0), (.055, 0), (.045, .03), (.03, .05), (.012, .055), (.010, .15), (0, .15)], 'rubber', 20, x=0, y=.11, z=.17); p.lathe([(0, 0), (.018, .004), (.024, .035), (.018, .06), (0, .066)], 'black', 16, x=0, y=.25, z=.17); p.cyl(0, .318, .17, .008, .008, 'red', 10)
        p.lathe([(0, 0), (.034, 0), (.038, .09), (.034, .09), (.031, .01), (0, .01)], 'white', 20, x=.0, y=.11, z=.34)
    # Yoke, its column; pedals; a strip of switches over the windscreen; a light; cables under the dash
    p.tube([(-.40, .50, -.72), (-.40, .60, -.50)], .022, 'black', 12); p.box(-.40, .605, -.485, .13, .05, .04, 'black', .012, .04); p.box(-.40, .607, -.462, .06, .02, .004, 'scr', 0)
    for q in (-1, 1): p.tube([(-.40 + q * .05, .605, -.485), (-.40 + q * .115, .595, -.480), (-.40 + q * .135, .64, -.470), (-.40 + q * .125, .705, -.468)], [.013, .015, .017, .015], 'rubber', 12); p.box(-.40 + q * .122, .712, -.462, .022, .012, .022, 'red' if q > 0 else 'grey', .003)
    [p.box(-.46 + i * .10, .30, -.80, .05, .09, .012, 'steel', .003) for i in range(3)]; y = section(.02)[6][1]
    p.box(0, y - .075, .02, .60, .035, .16, 'trim', .010, .1); [p.box(-.25 + (i % 11) * .050, y - .096, -.03 + (i // 11) * .040, .016, .012, .022, ('black', 'dark', 'black', 'grey', 'black', 'cyan')[i % 6], .002) for i in range(33)]; p.box(0, y - .096, .085, .10, .006, .03, 'lamp', .002)
    for i in range(8): x = -.6 + i * .17; p.hose((x, .50, -.76), (x + rnd.uniform(-.2, .2), .48, -.78), .006, rnd.choice(('rubber', 'rubber', 'gun', 'copper')), .13, (0, 0, .03), 6, 9)
def door_things(p):
    """inside of the left-hand mould of a door (x positive): lining, pull, speaker, latch, and the edge you see when it is open"""
    ze = REAR - .012
    for s in (2, 3, 4): a, b = np.array(on(ze, s, 0, -.022)), np.array(on(ze, s, 1, -.022)); m = (a + b) / 2; l = np.linalg.norm(b - a); p.stack.append(p.stack[-1] @ np.array([[(b - a)[1] / l, (b - a)[0] / l, 0, m[0]], [-(b - a)[0] / l, (b - a)[1] / l, 0, m[1]], [0, 0, 1, ze], [0, 0, 0, 1.]])); p.box(0, 0, 0, .040 if s < 4 else .028, l + .01, .020, 'trim', .004); p.stack.pop()
    a = on(-.10, 3, .3, -.055); p.box(a[0], .545, -.15, .030, .33, 1.40, 'vinyl', .012, .14); p.box(a[0] - .025, .60, -.10, .05, .035, .62, 'leather', .014, .1); p.cyl(a[0] - .018, .45, -.52, .072, .014, 'black', 28, 'x', .003); [p.box(a[0] - .027, .40 + i * .017, -.52, .003, .005, .10, 'gun', 0) for i in range(7)]
    p.tube([(a[0] - .02, .655, .14), (a[0] - .06, .665, .16), (a[0] - .06, .665, .34), (a[0] - .02, .655, .36)], .009, 'steel', 8); [p.box(a[0] - .052, .625, -.30 + i * .035, .012, .008, .022, 'black' if i else 'ledr', .002) for i in range(4)]; p.box(a[0] - .017, .42, .05, .006, .008, .9, 'cyan', 0); p.box(a[0] + .005, .56, REAR - .018, .05, .07, .02, 'steel', .005); p.box(.925, .39, -.15, .010, .010, 1.40, 'cyan', 0)
    a = on(.40, 3, .72, .004); p.box(a[0] - .006, a[1], .40, .016, .030, .15, 'black', .006); p.box(a[0] + .003, a[1] + .004, .40, .010, .010, .12, 'steel', .004); p.cyl(a[0] - .002, a[1] - .045, .47, .008, .008, 'steel', 14, 'x')
    p.tube([(.70, .50, HINGE + .03), (.66, .62, HINGE + .30)], .013, 'steel', 10); p.tube([(.68, .56, HINGE + .16), (.655, .635, HINGE + .34)], .019, 'black', 12)
def pod(p):
    """a thruster: made round the upright, mouth at the top, flame at the bottom; car.js tilts it"""
    p.lathe([(.118, .300), (.136, .318), (.156, .306), (.166, .27), (.168, .20)], 'blade', 56); p.lathe([(.168, .20), (.162, .196), (.162, .186), (.172, .180), (.174, .02), (.168, .012), (.168, -.012), (.174, -.02), (.168, -.15), (.158, -.17)], 'carbon', 56)
    p.lathe([(.158, -.17), (.160, -.19), (.146, -.27), (.120, -.34), (.113, -.34), (.121, -.27), (.108, -.22), (0, -.22)], 'burnt', 56); p.lathe([(.118, .300), (.110, .23), (.118, .10), (0, .10)], 'black', 44); p.lathe([(.1625, .187), (.1665, .187), (.1665, .195), (.1625, .195)], 'cyan', 56); p.lathe([(.104, .212), (.110, .212), (.110, .222), (.104, .222)], 'core', 44)
    for i in spin(p, 4, pi / 4):                                          # cowling petals with a slot of light, and a guide vane under each
        with p.at(0, .095, .176): p.box(0, 0, 0, .150, .150, .014, 'paint', .005, .05); p.box(0, -.052, .009, .110, .006, .004, 'cyan', 0); p.box(0, .045, .009, .070, .020, .004, 'blade', .001); [p.bolt(x, .060, .007, .005, 'steel', 'z') for x in (-.062, .062)]
        p.box(0, -.250, .150, .010, .13, .070, 'blade', .002)
    p.lathe([(0, .235), (.012, .23), (.030, .19), (.036, .11), (0, .11)], 'steel', 20)
    for i in spin(p, 13):
        with p.at(.070, .175, 0, rx=.75): p.box(0, 0, 0, .088, .004, .040, 'steel', .001)
    for i in spin(p, 14): p.box(0, -.255, .136, .022, .10, .006, 'gun', .002)
    p.lathe([(.062, -.222), (.098, -.222), (.104, -.232), (.058, -.232)], 'jet', 40); p.lathe([(0, -.222), (.040, -.222), (.026, -.27), (0, -.285)], 'burnt', 24); p.lathe([(.1680, -.006), (.1715, -.006), (.1715, .006), (.1680, .006)], 'cyan', 56)
    for i in spin(p, 8, .2):
        p.bolt(0, .20, .165, .007, 'steel', 'z'); p.bolt(.03, -.12, .163, .006, 'steel', 'z')
        if i % 2: p.tube([(-.035, .13, .172), (-.040, .02, .180), (-.036, -.10, .172)], .007, ('copper', 'rubber')[i % 4 == 1], 7)
    p.box(-.172, .0, 0, .03, .14, .14, 'gun', .012, .05); p.cyl(-.200, 0, 0, .060, .05, 'steel', 24, 'x', .006)
PIECES = [('body', outside), ('ends', nose_tail), ('cabin', cabin), ('door', door_things), ('pod', pod)]

def finish(o, p, floor=None):
    """colour as its square root; light group + roughness, metal; and how shaded each corner is"""
    me = o.data; bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o; ao = me.color_attributes.new('ao', 'FLOAT_COLOR', 'CORNER'); me.color_attributes.active_color = ao; sc = bpy.context.scene; sc.render.engine = 'CYCLES'; sc.cycles.samples = 48; sc.world.light_settings.distance = .35
    if not me.materials: me.materials.append(bpy.data.materials.get('m') or bpy.data.materials.new('m'))
    bpy.ops.object.bake(type='AO', target='VERTEX_COLORS'); n = len(me.loops); a = np.zeros(n * 4, 'f'); ao.data.foreach_get('color', a); shade = np.clip(a[::4], 0, 1); me.color_attributes.remove(me.color_attributes['ao']); at = np.zeros(n, 'i'); me.loops.foreach_get('vertex_index', at); k = np.bincount(at, minlength=len(me.vertices)); shade = (np.bincount(at, shade, len(k)) / np.maximum(k, 1))[at]
    total = np.zeros(len(me.polygons), 'i'); me.polygons.foreach_get('loop_total', total); m = np.repeat(np.array(p.m), total); T = [mv.MAT[x] for x in mv.NAMES]; c = me.color_attributes.new('Color', 'FLOAT_COLOR', 'CORNER'); me.color_attributes.active_color = c; me.color_attributes.render_color_index = 0; c.data.foreach_set('color', np.concatenate([np.sqrt(np.array([t[0] for t in T], 'f'))[m], np.ones((n, 1), 'f')], 1).ravel())
    for name, x, y in (('kind', np.array([t[3] + t[1] * .95 for t in T])[m], np.array([t[2] for t in T])[m]), ('shade', shade, np.array([1. if q == 'paint' else 0. for q in mv.NAMES])[m])): me.uv_layers.new(name=name).data.foreach_set('uv', np.stack([x, 1 - y], 1).ravel().astype('f'))
def build():
    cells = patches(V, lambda s, z: not DOOR(s, z)); glass = {'glass': cells.pop('glass')}; made = []
    made.append(object_of('skin', V, cells, mirror=True)); made.append(object_of('glass', V, glass, mirror=True)); cells = patches(V, DOOR); pane = {'glass': cells.pop('glass')}; made.append(object_of('doorskin', V, cells)); made.append(object_of('doorglass', V, pane))
    lining = {'vinyl': [c for q in cells.values() for c in q]}; made.append(object_of('doorlining', V - N * .020, lining, flip=True))
    for name, f in PIECES: p = Part(name); f(p); made.append((mv.mesh(p), p)); print(name, sum(len(q) - 2 for q in p.f), flush=True)
    return made
def picture(made, names):
    sc = bpy.context.scene; sc.render.engine = 'CYCLES'; sc.cycles.samples = 24; sc.cycles.use_denoising = True; sc.render.resolution_x, sc.render.resolution_y = 960, 540; sc.view_settings.view_transform = 'AgX'; sc.view_settings.look = 'AgX - Medium High Contrast'; mats = {}
    for m in mv.NAMES:
        (c, r, k, g) = mv.MAT[m]; q = mats[m] = bpy.data.materials.new(m); q.use_nodes = True; b = q.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value = (*c, 1); b.inputs['Roughness'].default_value = r; b.inputs['Metallic'].default_value = k
        if g: b.inputs['Emission Color'].default_value = (*c, 1); b.inputs['Emission Strength'].default_value = 5
        if m == 'glass': b.inputs['Alpha'].default_value = .35
        if m == 'paint': b.inputs['Coat Weight'].default_value = 1
    for o, p in made: use = sorted(set(p.m)); o.data.materials.clear(); [o.data.materials.append(mats[mv.NAMES[k]]) for k in use]; o.data.polygons.foreach_set('material_index', [use.index(k) for k in p.m])
    ob = {o.name: o for o, _ in made}; extra = []
    for n in ('doorskin', 'doorglass', 'doorlining', 'door'): q = ob[n].copy(); bpy.context.collection.objects.link(q); q.scale = (-1, 1, 1); extra.append(q)
    for s in (-1, 1):
        for z in (-POD, POD): q = ob['pod'].copy(); bpy.context.collection.objects.link(q); q.location = (s * 1.03, -z, .46); q.rotation_euler = (0, 0, 0 if s > 0 else pi); q.rotation_euler[0] = 0
    ob['pod'].hide_render = True; w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.05, .08, .11, 1)
    for at, e, size, col in (((3, -4, 5), 500, 3, (.6, .85, 1)), ((-5, 2, 3), 350, 2, (1, .35, .3)), ((0, 5, 4), 300, 3, (1, .7, .5)), ((-3, -5, 1.5), 160, 1.5, (.4, .9, 1))):
        l = bpy.data.lights.new('l', 'AREA'); l.energy, l.size, l.color = e, size, col; q = bpy.data.objects.new('l', l); q.location = at; from mathutils import Vector; q.rotation_euler = (Vector((0, 0, .5)) - q.location).to_track_quat('-Z', 'Y').to_euler(); bpy.context.collection.objects.link(q)
    bpy.ops.mesh.primitive_plane_add(size=40); f = bpy.data.materials.new('f'); f.use_nodes = True; b = f.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value = (.03, .03, .035, 1); b.inputs['Roughness'].default_value = .25; bpy.context.object.data.materials.append(f)
    c = bpy.data.objects.new('c', bpy.data.cameras.new('c')); bpy.context.collection.objects.link(c); sc.camera = c; c.data.clip_start = .02
    for n in names:
        e, t, lens = {'front': ((-3.6, 4.6, 1.5), (0, .3, .5), 45), 'rear': ((3.2, -4.8, 2.6), (0, -.2, .5), 45), 'side': ((-6.4, .2, .9), (0, 0, .6), 50), 'cabin': ((-.42, -.42, 1.03), (-.2, .9, .56), 22), 'top': ((-2.4, -3.6, 4.2), (0, -.2, .5), 42)}[n]; c.location = e; c.rotation_euler = (Vector(t) - c.location).to_track_quat('-Z', 'Y').to_euler(); c.data.lens = lens; sc.render.filepath = '/tmp/home/car_%s.png' % n; bpy.ops.render.render(write_still=True)

if __name__ == '__main__':
    [bpy.data.objects.remove(o) for o in list(bpy.data.objects)]; made = build()
    if '--look' in sys.argv: picture(made, ARG('--look').split(',')); sys.exit()
    if not bpy.context.scene.world: bpy.context.scene.world = bpy.data.worlds.new('w')
    for o, p in made: o.hide_render = not (o.name in ('skin', 'glass', 'body', 'ends', 'cabin'))
    for o, p in made: away = o.hide_render; o.hide_render = False; finish(o, p); o.hide_render = away
    for o, p in made: o.hide_render = False
    bpy.ops.export_scene.gltf(filepath=os.path.join(OUT, 'car.glb'), export_format='GLB', export_yup=True, export_normals=True, export_texcoords=True, export_vertex_color='ACTIVE', export_all_vertex_colors=False, export_materials='NONE', export_animations=False)

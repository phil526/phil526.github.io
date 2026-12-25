"""The hunter's flat for the opening film: a room of real photographed furniture and materials (Poly Haven, CC0, from
the npm package fitout-assets), everything else modelled here from numbers, and light that has been worked out in
advance by a path tracer, one layer for each lamp so that the film can still switch them on and off.

    /tmp/bvenv/bin/python tools/make_home.py --assets DIR            writes tools/raw/home/
        --look CAM[,CAM] [--spp 24]     only pictures from the film's cameras, /tmp/home/<cam>.png
        --quick                         a rough bake
pack_home.sh turns it into models/home/. Space is the game's own: x right, y up, z towards the viewer, metres.

Light layers. first: r the city through the blinds, g the red sign across the street, b the holodeck.
second: r the warm lamps, g traffic going past below, b a soft fill from behind the camera."""
import bpy, bmesh, math, os, random, sys, time
import numpy as np
from mathutils import Vector, Matrix
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE); OUT = os.path.join(HERE, 'raw', 'home'); os.makedirs(OUT, exist_ok=True)
import make_vault as mv
from make_vault import Part, spin, pi, sin, cos, tau
ARG = lambda k, d=None: sys.argv[sys.argv.index(k) + 1] if k in sys.argv else d
ASSETS = ARG('--assets', '/tmp/ext2/fitx'); QUICK = '--quick' in sys.argv
rnd = random.Random(21)
# colour (linear), roughness, metal, light group: 1 holodeck, 2 small lamps always on, 3 warm bulbs, 4 red, 6 screens
mv.MAT.update({
    'frame': ((.030, .032, .034), .48, .7, 0), 'enamel': ((.42, .42, .38), .32, .05, 0), 'stained': ((.26, .25, .21), .5, .05, 0), 'card': ((.30, .19, .10), .85, 0, 0), 'paper': ((.62, .59, .50), .8, 0, 0), 'paper2': ((.40, .42, .42), .8, 0, 0),
    'wood': ((.13, .070, .036), .55, 0, 0), 'plastic': ((.10, .105, .11), .42, .1, 0), 'olive': ((.085, .095, .055), .6, .1, 0), 'rust': ((.21, .085, .038), .8, .3, 0), 'teal': ((.03, .13, .14), .5, .1, 0), 'cream': ((.55, .50, .40), .45, 0, 0),
    'cloth': ((.055, .058, .066), .9, 0, 0), 'canvas': ((.12, .11, .085), .9, 0, 0), 'green': ((.015, .06, .03), .08, .1, 0), 'whisky': ((.30, .10, .015), .06, .1, 0), 'clear': ((.20, .23, .24), .05, .2, 0), 'label': ((.60, .52, .36), .7, 0, 0), 'redcup': ((.42, .022, .014), .42, 0, 0), 'blind': ((.19, .19, .18), .62, .1, 0), 'galv': ((.30, .315, .32), .42, .85, 0),
    'holo': ((.25, .92, 1.0), .5, 0, 1), 'bulb': ((1.0, .62, .30), .5, 0, 3), 'neon': ((1.0, .10, .12), .5, 0, 4), 'crt': ((.20, .75, .95), .3, 0, 6), 'crtg': ((.25, 1.0, .45), .3, 0, 6)})  # cyan here is a lamp that never goes out
mv.MAT['cyan'] = ((.25, .92, 1.0), .5, 0, 3)
mv.NAMES[:] = list(mv.MAT)
B = lambda x, y, z: (x, -z, y)                                    # game -> Blender

# ------------------------------------------------------------------ photographed things
FURN = []
def bring(name):
    old = set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=os.path.join(ASSETS, name + '.glb')); new = [o for o in bpy.data.objects if o not in old]; mesh = [o for o in new if o.type == 'MESH']
    for o in mesh:
        m = o.matrix_world.copy(); o.parent = None; o.data = o.data.copy(); o.data.transform(m); o.matrix_world = Matrix()
        if len(o.data.uv_layers) == 0: o.data.uv_layers.new(name='UVMap')
        o.data.uv_layers[0].name = 'UVMap'
        while len(o.data.uv_layers) > 1: o.data.uv_layers.remove(o.data.uv_layers[-1])
        for k in list(o.data.color_attributes): o.data.color_attributes.remove(k)
        for i, s in enumerate(o.material_slots): s.material['from'] = name; s.material['slot'] = i
    [bpy.data.objects.remove(o) for o in new if o.type != 'MESH']; return mesh
LIB = {}
def put(name, x, y, z, w=None, h=None, d=None, ry=0, tint=None, tilt=0):
    """stands a piece with its foot at x y z, as wide, high and deep as asked (one number keeps its shape)"""
    if name not in LIB:
        got = bring(name); bpy.ops.object.select_all(action='DESELECT'); [o.select_set(True) for o in got]; bpy.context.view_layer.objects.active = got[0]
        if len(got) > 1: bpy.ops.object.join()
        o = got[0]; v = np.array([q.co for q in o.data.vertices]); LIB[name] = (o, v.min(0), v.max(0)); o.hide_render = True; o.hide_set(True)
    src, lo, hi = LIB[name]; size = hi - lo; k = [None if a is None else a / max(s, 1e-4) for a, s in zip((w, d, h), size)]; one = next(a for a in k if a is not None); k = [one if a is None else a for a in k]
    o = src.copy(); o.data = src.data.copy(); bpy.context.collection.objects.link(o); o.hide_render = False; o.hide_set(False); mid = (lo + hi) / 2
    o.data.transform(Matrix.Translation(B(x, y, z)) @ Matrix.Rotation(ry, 4, 'Z') @ Matrix.Rotation(tilt, 4, 'X') @ Matrix.Diagonal((*k, 1)) @ Matrix.Translation((-mid[0], -mid[1], -lo[2]))); o.name = name + '_%d' % len(FURN); FURN.append(o); return o
SHELL = []
def slab(tex, corners, rep, shift=(0, 0), turn=False):
    """one flat rectangle of wall, floor or ceiling: corners p, p+u, p+v in game space, the picture repeating every rep metres"""
    p, u, v = (np.array(c, float) for c in corners); a, b = np.linalg.norm(u), np.linalg.norm(v); nx, ny = max(1, round(a / .25)), max(1, round(b / .25)); me = bpy.data.meshes.new(tex)
    V = [B(*(p + u * i / nx + v * j / ny)) for j in range(ny + 1) for i in range(nx + 1)]; F = [(j * (nx + 1) + i, j * (nx + 1) + i + 1, (j + 1) * (nx + 1) + i + 1, (j + 1) * (nx + 1) + i) for j in range(ny) for i in range(nx)]
    me.from_pydata(V, [], F); uv = me.uv_layers.new(name='UVMap'); L = np.zeros(len(me.loops), 'i'); me.loops.foreach_get('vertex_index', L); s = (L % (nx + 1)) / nx * a / rep + shift[0]; t = (L // (nx + 1)) / ny * b / rep + shift[1]
    uv.data.foreach_set('uv', np.stack([t, s] if turn else [s, t], 1).ravel().astype('f')); m = bpy.data.materials.get('shell ' + tex)
    if not m:
        o = bring(tex)[0]; m = o.material_slots[0].material; m.name = 'shell ' + tex; bpy.data.objects.remove(o)
    me.materials.append(m); o = bpy.data.objects.new(tex, me); bpy.context.collection.objects.link(o); SHELL.append(o); return o
def shell():
    W, D0, D1, H = 3.2, -2.7, 3.9, 2.7; x0, x1, y0, y1 = -2.1, 2.1, .62, 2.48
    slab('floor.walnut', ((-W, 0, D1), (2 * W, 0, 0), (0, 0, D0 - D1)), 1.9, turn=True); slab('wall.concrete', ((-W, H, D0), (2 * W, 0, 0), (0, 0, D1 - D0)), 2.6)
    slab('wall.plaster-white', ((-W, 0, D1), (0, 0, D0 - D1), (0, H, 0)), 2.4); slab('wall.brick-red', ((W, 0, D0), (0, 0, D1 - D0), (0, H, 0)), 1.7); slab('wall.concrete', ((W, 0, D1), (-2 * W, 0, 0), (0, H, 0)), 2.6)
    for a, u, v in (((-W, 0, D0), (x0 + W, 0, 0), (0, H, 0)), ((x1, 0, D0), (W - x1, 0, 0), (0, H, 0)), ((x0, 0, D0), (x1 - x0, 0, 0), (0, y0, 0)), ((x0, y1, D0), (x1 - x0, 0, 0), (0, H - y1, 0))): slab('wall.concrete', (a, u, v), 2.6, ((a[0] + W) / 2.6, a[1] / 2.6))
    # The depth of the wall round the window
    g = D0 - .24
    for a, u, v in (((x0, y0, D0), (x1 - x0, 0, 0), (0, 0, -.24)), ((x0, y1, g), (x1 - x0, 0, 0), (0, 0, .24)), ((x0, y0, D0), (0, 0, -.24), (0, y1 - y0, 0)), ((x1, y0, g), (0, 0, .24), (0, y1 - y0, 0))): slab('wall.concrete', (a, u, v), 2.6)

# ------------------------------------------------------------------ modelled things, shaded per corner
def window(p):
    z = -2.82
    for x in (-2.07, -.70, .70, 2.07): p.box(x, 1.55, z, .075, 1.86, .085, 'frame', .008, .2); p.box(x, 1.55, z + .048, .035, 1.80, .02, 'rust' if x > 2 else 'frame', .004, .2)
    for y in (.655, 2.445): p.box(0, y, z, 4.2, .07, .085, 'frame', .008, .2)
    p.box(0, 1.98, z, 4.2, .035, .05, 'frame', .006, .2)
    for i in range(3):
        for s in (-1, 1): [p.bolt(-1.385 + i * 1.385 + s * .60, y, z + .045, .008, 'galv', 'z') for y in (.655, 2.445)]
    p.box(0, .600, -2.60, 4.36, .04, .30, 'stained', .010, .15); p.box(0, .56, -2.50, 4.36, .05, .03, 'stained', .006, .3)
    p.box(.62, 1.1, z + .06, .03, .12, .03, 'galv', .006); p.box(.62, 1.05, z + .09, .02, .03, .09, 'galv', .005)
    # Blinds: pulled up out of the way of the city, the right one part of the way down with its end hanging
    def blind(x, w, n, loose=0, gap=.0255, tilt=.62):
        p.box(x, 2.42, -2.66, w, .045, .05, 'blind', .006, .3)
        for i in range(n):
            y = 2.38 - i * gap; drop = loose * max(0, i - n * .45) * .0042
            with p.at(x, y - drop * w * .35, -2.66, rx=tilt + rnd.uniform(-.05, .05), rz=-drop):
                k = 14; X = np.linspace(-w / 2, w / 2, k + 1); V, N, F = [], [], []; bend = .0 if rnd.random() > .06 else rnd.uniform(.004, .013); c = rnd.uniform(-.7, .7) * w / 2
                for q in X: dip = bend * math.exp(-((q - c) / .10) ** 2); V += [(q, -.0022 - dip, -.0125), (q, .0014 - dip, 0), (q, -.0022 - dip, .0125)]; N += [(0, .96, -.28), (0, 1, 0), (0, .96, .28)]
                for j in range(k): F += [(3 * j + a, 3 * j + a + 1, 3 * j + a + 4, 3 * j + a + 3) for a in (0, 1)]
                p._add(V, N, F, 'blind'); p._add(np.array(V) - (0, .0004, 0), -np.array(N), [f[::-1] for f in F], 'blind')
        for s in (-.36, .36): p.tube([(x + s * w, 2.40, -2.645), (x + s * w, 2.38 - n * gap, -2.645)], .0012, 'cream', 4)
        with p.at(x, 2.38 - n * gap - loose * n * .0042 * w * .2, -2.66, rz=-loose * n * .55 * .0042): p.box(0, 0, 0, w, .018, .028, 'blind', .004, .3)
        p.tube([(x + w * .44, 2.40, -2.63), (x + w * .445, 1.7, -2.625), (x + w * .44, 1.12, -2.63)], .002, 'cream', 5); p.lathe([(0, 1.06), (.007, 1.07), (.004, 1.12), (0, 1.12)], 'cream', 8, x=x + w * .44, z=-2.63)
    blind(-1.385, 1.30, 13); blind(0, 1.32, 7); blind(1.385, 1.30, 25, 1)
    # Radiator under the window, painted too many times
    for i in range(17): p.box(-1.62 + i * .062, .31, -2.585, .048, .40, .075, 'stained', .020, .12)
    p.box(-1.12, .15, -2.585, 1.08, .035, .04, 'stained', .012, .2); p.box(-1.12, .47, -2.585, 1.08, .035, .04, 'stained', .012, .2); p.tube([(-1.68, .15, -2.585), (-1.75, .15, -2.585), (-1.75, 0, -2.585)], .013, 'rust', 8); p.cyl(-1.75, .10, -2.585, .022, .05, 'brass', 10)
def pipes(p):
    """what runs along the ceiling and down the walls"""
    for i, (x, r, m) in enumerate(((-3.06, .045, 'rust'), (-2.93, .028, 'galv'), (-2.86, .028, 'galv'))): p.tube([(x, 2.52, z) for z in np.linspace(3.8, -2.66, 26)], r, m, 12)
    for z in (-2.2, -.9, .5, 1.9, 3.2): p.box(-2.95, 2.585, z, .34, .02, .035, 'galv', .004, .2); [p.cyl(x, 2.63, z, .005, .10, 'galv', 6) for x in (-3.10, -2.80)]
    p.tube([(-3.06, 2.52, -1.2), (-3.10, 2.45, -1.2), (-3.12, 2.3, -1.2), (-3.12, 1.62, -1.2)], .024, 'copper', 10)
    # Conduit and boxes on the window wall and over the ceiling
    for x, r in ((2.42, .013), (2.47, .013), (2.53, .018)): p.tube([(x, 0, -2.665), (x, 1.2, -2.665), (x, 2.5, -2.665), (x, 2.62, -2.64), (x, 2.665, -2.55), (x, 2.665, 0), (x, 2.665, 3.8)], r, 'galv', 8)
    for y in (.35, 1.15, 1.95): p.box(2.475, y, -2.668, .20, .025, .02, 'galv', .003)
    for z in (-1.7, -.2, 1.3): p.box(2.475, 2.672, z, .20, .02, .025, 'galv', .003)
    p.box(2.88, 1.52, -2.645, .32, .46, .10, 'stained', .008, .1); p.box(2.88, 1.52, -2.592, .28, .42, .008, 'stained', .003, .1); p.box(2.99, 1.52, -2.585, .02, .05, .015, 'galv', .003); p.box(2.80, 1.63, -2.586, .09, .05, .002, 'yellow', 0); [p.box(2.80 + i * .03, 1.36, -2.584, .008, .008, .004, m, 0) for i, m in enumerate(('led', 'led', 'ledr'))]
    for i in range(4): p.hose((2.80 + i * .035, 1.29, -2.64), (2.72 + i * .05, .02, -2.60), .007, ('rubber', 'red', 'rubber', 'blue')[i], .02, (.05 * (i - 1), 0, .04), 6, 14)
    # A beam, an open tray of cables, a bare bulb holder
    p.box(0, 2.60, .95, 6.4, .20, .16, 'rust', .012, .25); [p.box(0, y, .95, 6.4, .022, .24, 'rust', .006, .25) for y in (2.505, 2.69)]
    for s in (-1, 1): p.box(1.10 + s * .13, 2.56, -.9, .012, .05, 3.4, 'galv', .003, .3)
    for i in range(14): p.box(1.10, 2.54, -2.5 + i * .245, .26, .008, .02, 'galv', .002)
    for i in range(9): x = 1.0 + i * .025; p.tube([(x + .012 * sin(z * 3 + i), 2.556 + .006 * (i % 3), z) for z in np.linspace(-2.6, .8, 18)], rnd.uniform(.005, .010), rnd.choice(('rubber', 'rubber', 'blue', 'red', 'grey')), 6)
    p.hose((1.22, 2.55, .35), (1.42, .14, -.10), .011, 'rubber', -.1, (.42, 0, -.62), 7, 24); p.hose((1.20, 2.55, .30), (1.46, .14, -.12), .008, 'red', -.15, (.50, 0, -.56), 6, 24); p.hose((1.16, 2.55, .28), (1.50, .13, -.12), .014, 'rubber', -.05, (.46, 0, -.70), 8, 24, .16)
def deck(p):
    """the holodeck: a second-hand projector on a steel foot, patched with whatever was to hand"""
    with p.at(1.55, 0, .35):
        p.lathe([(0, 0), (.50, 0), (.52, .015), (.52, .035), (.47, .055), (.45, .055), (.45, .085), (.40, .098), (.30, .098), (.30, .088), (.27, .088), (.265, .070), (0, .070)], 'gun', 72)
        p.lathe([(.262, .072), (.262, .078), (.235, .078), (.235, .072)], 'holo', 60); p.lathe([(.225, .071), (.225, .094), (.205, .100), (.19, .094), (.19, .071)], 'steel', 60); p.lathe([(0, .074), (.185, .074)], 'lens', 48); p.lathe([(.085, .076), (.085, .083), (.075, .083), (.075, .076)], 'holo', 40); p.lathe([(0, .078), (.05, .078), (.055, .105), (.03, .118), (0, .118)], 'lens', 32); p.lathe([(.058, .076), (.066, .076), (.066, .108), (.058, .108)], 'brass', 32)
        for i in spin(p, 12):
            p.box(0, .066, .485, .13, .062, .085, 'dark' if i % 3 else 'steel', .010, .06); p.box(0, .099, .475, .10, .006, .05, 'gun', .002); p.bolt(-.05, .097, .44, .0075, 'steel'); p.bolt(.05, .097, .44, .0075, 'steel')
            if i % 3 == 0: p.box(0, .066, .530, .075, .012, .006, 'holo', 0)
            elif i % 3 == 1: [p.box(-.04 + j * .016, .066, .529, .008, .040, .004, 'black', 0) for j in range(6)]
            else: p.box(.03, .072, .530, .010, .010, .004, 'led' if i % 2 else 'amber', 0); p.box(-.02, .062, .530, .055, .022, .003, 'label', 0)
        for i in spin(p, 24, .13): p.box(0, .092, .335, .012, .010, .05, 'brass', .002)
        for i in spin(p, 3, .4):
            p.box(0, .155, .395, .055, .13, .035, 'gun', .008, .05); p.box(0, .225, .375, .040, .030, .060, 'steel', .006); p.cyl(0, .228, .343, .013, .012, 'holo', 14, 'z'); p.hose((.02, .16, .41), (.07, .09, .46), .005, 'red', .02, (.02, .02, .03), 6)
        # The control box with its lid off, wired in by hand
        with p.at(-.02, 0, -.66, ry=.22):
            p.box(0, .055, 0, .42, .11, .20, 'olive', .010, .06); p.box(0, .112, 0, .38, .004, .16, 'black', 0); p.box(-.10, .118, .01, .11, .010, .09, 'teal', .002); p.box(.06, .118, 0, .12, .008, .11, 'teal', .002)
            for i in range(16): p.box(-.145 + rnd.random() * .27, .128, -.05 + rnd.random() * .10, rnd.uniform(.008, .024), .012, rnd.uniform(.008, .02), rnd.choice(('black', 'black', 'dark', 'brass', 'steel')), .001)
            for i in range(5): p.cyl(.135, .130, -.05 + i * .024, .008, .030, ('blue', 'black', 'blue', 'grey', 'blue')[i], 10)
            for i in range(7): a = rnd.uniform(-.14, .12); p.hose((a, .125, rnd.uniform(-.04, .04)), (a + rnd.uniform(-.12, .12), .125, rnd.uniform(-.05, .05)), .0022, rnd.choice(('red', 'yellow', 'blue', 'cream')), -.05, None, 5, 8)
            [p.box(-.16 + i * .035, .06, .102, .014, .014, .006, m, .002) for i, m in enumerate(('led', 'amber', 'black', 'black'))]; [p.cyl(.02 + i * .05, .058, .108, .015, .018, 'black', 16, 'z', .003) for i in range(3)]
        for i in range(4): p.hose((-.06 + i * .04, .06, -.56), (-.05 + i * .03, .055, -.47), .009, ('rubber', 'red', 'rubber', 'grey')[i], .02, None, 7)
    p.hose((1.30, .05, -.42), (.30, .012, -2.42), .012, 'rubber', 0, (-.45, .0, .35), 8, 26); p.hose((1.34, .05, -.42), (2.45, .02, -2.55), .010, 'rubber', 0, (.35, 0, .45), 8, 26); p.hose((1.78, .06, -.30), (3.05, .012, .50), .009, 'red', 0, (.1, 0, -.55), 6, 24); p.hose((2.06, .04, .42), (3.02, .015, 1.05), .013, 'rubber', 0, (.0, 0, .42), 8, 22)
def bottle(p, x, y, z, m='green', h=.29, r=.037, full=None, ry=0):
    p.lathe([(0, 0), (r * .8, 0), (r, .006), (r, h * .58), (r * .88, h * .66), (r * .42, h * .76), (r * .37, h * .93), (r * .46, h * .94), (r * .46, h), (0, h)], m, 20, x=x, y=y, z=z); p.lathe([(r + .0006, h * .20), (r + .0006, h * .50)], 'label', 14, ry - 1.2, ry + 1.2, x=x, y=y, z=z)
def can(p, x, y, z, m='red', lie=None):
    q = [(0, .002), (.026, .002), (.029, 0), (.033, .008), (.033, .108), (.027, .118), (.028, .121), (.026, .121), (.025, .117), (0, .117)]
    if lie is None: p.lathe(q, m, 18, x=x, y=y, z=z); p.lathe([(.0333, .012), (.0333, .020)], 'galv', 18, x=x, y=y, z=z)
    else:
        with p.at(x, y + .033, z, rz=pi / 2, ry=lie): p.lathe(q, m, 18)
def cup(p, x, y, z, m='redcup', chop=False):
    """a noodle pot, its lid peeled back"""
    p.lathe([(0, 0), (.036, 0), (.050, .100), (.053, .102), (.053, .106), (.049, .106), (.047, .090), (0, .088)], m, 24, x=x, y=y, z=z); p.lathe([(.0415, .038), (.0478, .078)], 'paper', 24, x=x, y=y, z=z)
    if chop: [p.tube([(x - .02 + i * .012, y + .09, z), (x + .075, y + .19 + i * .006, z - .05 + i * .02)], .0028, 'wood', 6) for i in (0, 1)]
def book(p, x, y, z, w, h, d, m, ry=0): 
    with p.at(x, y, z, ry=ry): p.box(0, h / 2, 0, w, h, d, m, min(.003, h * .3)); p.box(.004, h / 2, 0, w - .002, h * .76, d - .008, 'paper', 0)
def sheet(p, x, y, z, w, d, ry, m='paper'):
    with p.at(x, y, z, ry=ry): p.box(0, .001, 0, w, .0014, d, m, 0); [p.box(-w * .04, .0021, -d * .36 + i * d * .10, w * rnd.uniform(.4, .75), .0004, d * .018, 'dark', 0) for i in range(8)]
TABLE = .415
def table(p):
    """what is on the low table in front of him"""
    y = TABLE; bottle(p, -.30, y, -.02, 'whisky', .27, .042, ry=pi / 2); p.lathe([(0, 0), (.036, 0), (.040, .088), (.037, .088), (.034, .012), (0, .012)], 'clear', 22, x=-.13, y=y, z=.06); p.lathe([(0, .012), (.0335, .012), (.0350, .034), (0, .034)], 'whisky', 20, x=-.13, y=y, z=.06); bottle(p, -.02, y, -.12, 'green', .24, .031, ry=1.2)
    p.lathe([(0, .004), (.055, .004), (.060, 0), (.066, .024), (.060, .026), (.054, .010), (0, .010)], 'clear', 28, x=.03, y=y, z=.14)
    for i in range(5): a = i * 1.3; p.tube([(.03 + .02 * cos(a), y + .014, .14 + .02 * sin(a)), (.03 + .055 * cos(a + .3), y + .024, .14 + .055 * sin(a + .3))], .0036, 'paper', 6)
    p.tube([(.055, y + .028, .10), (.092, y + .032, .075)], .0036, 'paper', 6); p.box(.094, y + .032, .0735, .006, .007, .006, 'bulb', .001)
    cup(p, .02, y, 1.00, 'redcup', True); cup(p, -.12, y, 1.08, 'teal'); can(p, -.36, y, 1.00, 'red'); can(p, -.24, y, 1.04, 'galv', 1.1)
    # A pad with the last job still open on it, papers, cells for the pistol, a cleaning kit
    with p.at(-.02, y, .36, ry=.5): p.box(0, .007, 0, .17, .012, .235, 'black', .005); p.box(0, .0135, 0, .150, .001, .21, 'crt', 0); [p.box(-.03, .0145, -.085 + i * .024, .08 - (i % 3) * .018, .0006, .006, 'lens', 0) for i in range(7)]
    sheet(p, -.33, y, .28, .15, .21, .35); sheet(p, -.30, y + .0018, .33, .15, .21, -.12, 'paper2'); [p.box(.10, y + .012, .62 + i * .034, .058, .022, .024, 'gun', .004) for i in range(4)]; [p.box(.127, y + .014, .62 + i * .034, .006, .008, .014, 'cyan' if i < 3 else 'black', 0) for i in range(4)]
    p.cyl(.02, y + .035, .80, .021, .07, 'olive', 18, bev=.004); p.cyl(.02, y + .078, .80, .008, .018, 'black', 10); p.tube([(-.10, y + .006, .86), (.10, y + .006, .90)], .003, 'steel', 6); p.lathe([(0, 0), (.007, .003), (.007, .03), (0, .034)], 'cream', 8, x=.10, y=y, z=.90)
    # Under it: more of the same
    for i in range(4): bottle(p, -.42 + i * .085 + rnd.uniform(-.01, .01), 0, 1.22 + .03 * (i % 2), ('green', 'whisky', 'green', 'clear')[i], .28, .037, ry=rnd.uniform(0, 6))
    can(p, .30, 0, 1.28, 'teal', .7); can(p, .42, 0, .62, 'red', 2.1); can(p, -.55, 0, -.42, 'galv'); book(p, -.2, .005, .75, .30, .035, .23, 'teal', .3); book(p, -.21, .040, .74, .26, .028, .20, 'red', .1); book(p, -.18, .068, .75, .24, .040, .19, 'cream', .55)
def kitchen(p):
    """a galley along the left wall, and a refrigerator covered in years"""
    X = -2.90; p.box(X, .45, -1.35, .58, .80, 1.90, 'stained', .006, .15); p.box(X + .01, .04, -1.35, .52, .08, 1.88, 'black', 0, .2); p.box(X + .01, .885, -1.35, .63, .045, 1.96, 'galv', .010, .12)
    for i in range(4): z = -2.05 + i * .468; p.box(X + .293, .47, z, .018, .70, .45, 'enamel' if i != 2 else 'stained', .004, .06); p.box(X + .315, .74, z, .016, .014, .16, 'galv', .004)
    p.box(X + .293, .30, -1.114, .020, .004, .44, 'dark', 0); p.box(X + .293, .55, -1.114, .020, .004, .44, 'dark', 0)
    # Sink, tap, a rack of washing up
    p.box(X, .905, -1.80, .42, .012, .52, 'steel', .004, .1); p.box(X, .913, -1.80, .35, .004, .44, 'black', .001); p.tube([(X - .22, .90, -1.80), (X - .22, 1.13, -1.80), (X - .20, 1.19, -1.80), (X - .13, 1.215, -1.80), (X - .06, 1.19, -1.80), (X - .045, 1.12, -1.80)], .011, 'bright', 10); [p.cyl(X - .22, .935, -1.80 + s * .09, .016, .05, 'bright', 12) for s in (-1, 1)]
    for i in range(6): p.lathe([(0, .0), (.05, .004), (.095, .018), (.096, .021), (.05, .008), (0, .005)], ('cream', 'enamel', 'teal')[i % 3], 24, x=X + .02 + .012 * sin(i * 2.4), y=.915 + i * .013, z=-1.78 + .01 * cos(i * 3))
    p.lathe([(0, 0), (.10, 0), (.115, .012), (.115, .11), (.122, .115), (.115, .118), (.108, .11), (.105, .015), (0, .012)], 'steel', 28, x=X + .05, y=.925, z=-1.42); p.box(X + .05, 1.025, -1.23, .022, .012, .17, 'black', .004)
    # Hob, kettle, spice tins, knives
    p.box(X, .912, -.98, .46, .012, .42, 'black', .004); [p.lathe([(.075, 0), (.082, .004), (.082, .012), (.070, .012), (.066, .004)], 'gun', 28, x=X - .09 + .18 * (i % 2), y=.918, z=-1.08 + .20 * (i // 2)) for i in range(4)]
    with p.at(X - .09, .930, -.88): p.lathe([(0, 0), (.085, 0), (.095, .02), (.085, .09), (.05, .135), (.045, .14), (.012, .148), (.012, .16), (0, .162)], 'steel', 32); p.tube([(.075, .06, 0), (.12, .10, 0), (.145, .135, 0)], [.018, .014, .010], 'steel', 10); p.tube([(-.07, .11, 0), (-.075, .20, 0), (0, .225, 0), (.06, .19, 0), (.05, .13, 0)], .007, 'black', 8)
    for i in range(7): h = rnd.uniform(.08, .17); p.cyl(X - .20 + .05 * (i % 2), .905 + h / 2, -.66 + i * .037 * 1.6, .024, h, rnd.choice(('red', 'cream', 'teal', 'galv', 'olive', 'label')), 16, bev=.003)
    bottle(p, X + .06, .907, -.60, 'green', .30, .036, ry=1.4); bottle(p, X + .15, .907, -.50, 'whisky', .27, .038, ry=1.1); cup(p, X + .16, .907, -.70); can(p, X + .20, .907, -1.18, 'teal')
    # Tiles behind, a shelf over it with a strip light underneath
    for i in range(20):
        for j in range(6):
            if (i, j) not in ((3, 4), (12, 5), (13, 5), (17, 2)): p.box(-3.192, .955 + j * .098, -2.27 + i * .098, .010, .094, .094, rnd.choice(('enamel', 'enamel', 'cream', 'stained')), .003)
    p.box(-3.04, 1.60, -1.35, .30, .028, 1.90, 'wood', .004, .15); p.box(-3.02, 1.578, -1.35, .05, .018, 1.30, 'enamel', .003); p.box(-3.02, 1.567, -1.35, .030, .006, 1.22, 'bulb', 0)
    z = -2.22
    while z < -.50:
        w = rnd.uniform(.05, .13); h = rnd.uniform(.08, .24); k = rnd.random(); m = rnd.choice(('card', 'red', 'cream', 'teal', 'galv', 'olive', 'label', 'dark')); p.box(-3.05, 1.614 + h / 2, z + w / 2, rnd.uniform(.10, .20), h, w, m, .004) if k < .5 else p.cyl(-3.05, 1.614 + h / 2, z + w / 2, w / 2, h, m, 16, bev=.004); z += w + rnd.uniform(.004, .05)
    # Refrigerator, near the window
    with p.at(-2.86, 0, -.02):
        p.box(0, .83, 0, .60, 1.58, .62, 'enamel', .045, .07); p.box(.302, 1.27, 0, .022, .66, .60, 'enamel', .012, .05); p.box(.302, .48, 0, .022, .88, .60, 'enamel', .012, .05); [p.tube([(.325, a, .24), (.355, a + .03, .24), (.355, b - .03, .24), (.325, b, .24)], .010, 'galv', 8) for a, b in ((1.00, 1.24), (.62, .88))]
        for i in range(11): p.box(.3145, rnd.uniform(.55, 1.5), rnd.uniform(-.25, .16), .002, rnd.uniform(.05, .15), rnd.uniform(.05, .13), rnd.choice(('paper', 'yellow', 'red', 'paper2', 'label', 'teal')), 0)
        p.box(-.02, 1.68, .05, .40, .12, .30, 'card', .004); p.box(.02, 1.77, .02, .30, .07, .22, 'dark', .006); p.box(.0, .02, 0, .5, .04, .55, 'black', 0)
def shelves(p):
    """the right wall: a rack of salvaged electronics that never quite goes dark, and boxes"""
    X, z0, z1 = 2.98, -1.95, 1.95
    for z in (z0, -.65, .65, z1):
        for x in (X - .19, X + .18): p.box(x, 1.05, z, .035, 2.10, .035, 'galv', .003, .2); [p.box(x + (-.018 if x < X else 0), .12 + i * .10, z, .002, .035, .012, 'black', 0) for i in range(20)]
    for y in (.16, .62, 1.08, 1.54, 2.00): p.box(X, y, 0, .42, .030, 3.92, 'galv', .004, .15); p.box(X - .21, y, 0, .012, .045, 3.92, 'galv', .003, .2)
    def deckunit(x, y, z, w, h, m, kind):
        p.box(x + .02, y + h / 2, z, .32, h, w, m, .006, .1); f = x - .142
        if kind == 0:                                              # instrument: a small tube, knobs, lamps
            p.box(f - .004, y + h * .55, z - w * .22, .010, h * .62, w * .40, 'black', .004); p.box(f - .010, y + h * .55, z - w * .22, .002, h * .50, w * .33, rnd.choice(('crt', 'crtg', 'lens')), 0)
            for i in range(3): p.cyl(f - .010, y + h * .70, z + w * (.10 + i * .13), .013, .020, 'black', 14, 'x', .002)
            for i in range(6): p.box(f - .003, y + h * .30, z + w * (.06 + i * .07), .004, .010, .010, rnd.choice(('led', 'black', 'amber', 'dark')), 0)
        elif kind == 1:                                            # server blades
            for i in range(int(w / .032)): q = z - w / 2 + .022 + i * .032; p.box(f - .004, y + h / 2, q, .012, h * .86, .026, 'dark', .002); p.box(f - .012, y + h * .80, q, .003, .006, .012, rnd.choice(('led', 'led', 'ledb', 'black', 'ledr')), 0); p.box(f - .012, y + h * .30, q, .003, h * .34, .010, 'black', 0)
        else:                                                      # amplifier: vents and a big dial
            [p.box(f - .003, y + h * .5, z - w * .42 + i * .012, .004, h * .7, .006, 'black', 0) for i in range(int(w * .45 / .012))]; p.cyl(f - .012, y + h * .5, z + w * .25, h * .26, .024, 'galv', 28, 'x', .004); p.box(f - .003, y + h * .5, z + w * .43, .004, .012, .012, 'ledr', 0)
    for y, items in ((.635, 6), (1.095, 6), (1.555, 5)):
        z = z0 + .12
        while z < z1 - .35:
            w = rnd.uniform(.24, .46); h = rnd.uniform(.13, .33); k = rnd.random()
            if k < .62: deckunit(X - .02 + rnd.uniform(-.02, .02), y, z + w / 2, w, h, rnd.choice(('dark', 'plastic', 'galv', 'olive', 'cream')), rnd.choice((0, 0, 1, 1, 1, 2)))
            elif k < .82:
                n = rnd.randint(4, 8); q = z
                for i in range(n): t = rnd.uniform(.022, .05); hh = rnd.uniform(.18, .27); p.box(X + .02, y + hh / 2, q + t / 2, .17, hh, t * .94, rnd.choice(('red', 'teal', 'cream', 'dark', 'olive', 'card', 'blue')), .003); p.box(X - .066, y + hh * .7, q + t / 2, .002, hh * .16, t * .6, 'label', 0); q += t
                w = q - z
            else: p.box(X, y + h * .5, z + w / 2, .30, h, w, 'card', .004); p.box(X - .152, y + h * .55, z + w / 2, .002, h * .4, w * .5, 'paper', 0); p.box(X, y + h + .001, z + w / 2, .05, .002, w, 'label', 0)
            z += w + rnd.uniform(.03, .12)
    for i in range(5): z = -1.6 + i * .78; w = rnd.uniform(.38, .60); h = rnd.uniform(.24, .38); p.box(X, .175 + h / 2, z, .34, h, w, rnd.choice(('olive', 'card', 'dark', 'olive')), .012); p.box(X - .172, .175 + h * .6, z, .006, .03, .10, 'galv', .002); [p.box(X - .172, .175 + h * .86, z + s * w * .32, .012, .05, .035, 'galv', .003) for s in (-1, 1)]
    for i in range(4): z = -1.5 + i * .95; w = rnd.uniform(.4, .7); h = rnd.uniform(.18, .34); p.box(X, 2.015 + h / 2, z, .36, h, w, rnd.choice(('card', 'card', 'olive', 'dark')), .006)
    for i in range(12): z = rnd.uniform(-1.8, 1.6); y = rnd.choice((1.08, 1.54, .62)); p.hose((X - .17, y + rnd.uniform(.08, .2), z), (X - .16, y - rnd.uniform(.02, .28), z + rnd.uniform(-.3, .3)), rnd.uniform(.003, .006), rnd.choice(('rubber', 'rubber', 'red', 'blue', 'yellow')), .08, (-.07, 0, 0), 5, 12)
def corner(p):
    """by the window on the right: an old set, the air conditioner; on the low cabinet the lamp that is on"""
    with p.at(2.30, 0, -2.36, ry=-.42):
        p.box(0, .22, 0, .52, .44, .42, 'olive', .014, .1); p.box(0, .67, -.02, .50, .44, .40, 'plastic', .03, .08); p.box(-.045, .68, .185, .36, .34, .03, 'black', .02, .06); p.box(-.045, .68, .202, .30, .28, .004, 'lens', .01, .06); [p.cyl(.195, .76 - i * .06, .19, .015, .025, 'galv', 14, 'z', .003) for i in range(3)]; [p.box(.195, .57 - i * .012, .185, .07, .005, .004, 'black', 0) for i in range(5)]
        p.tube([(-.1, .89, -.05), (-.32, 1.24, -.12)], .003, 'bright', 5); p.tube([(.0, .89, -.05), (.22, 1.20, -.14)], .003, 'bright', 5)
    with p.at(-2.64, 2.06, -2.55):
        p.box(0, 0, 0, .92, .29, .22, 'cream', .025, .1); [p.box(0, -.06 - i * .016, .108, .80, .006, .010, 'dark', 0, .2) for i in range(5)]; p.box(.36, .07, .112, .05, .012, .004, 'led', 0); p.hose((.40, -.12, .0), (.46, -1.2, -.09), .012, 'cream', 0, None, 8)
    # Desk lamp: a heavy foot, two arms, an enamelled shade tipped down over the cabinet
    L = (1.12, .53, -2.28)
    with p.at(*L, ry=-.35):
        p.lathe([(0, 0), (.085, 0), (.088, .012), (.075, .022), (.018, .028), (.014, .05), (0, .05)], 'black', 32); p.tube([(0, .04, 0), (-.11, .27, 0)], .006, 'galv', 8); p.tube([(-.11, .27, 0), (.10, .47, 0)], .006, 'galv', 8); p.cyl(-.11, .27, 0, .014, .03, 'black', 14, 'z'); p.cyl(.10, .47, 0, .013, .03, 'black', 14, 'z'); p.tube([(-.10, .28, .010), (.0, .37, .012), (.09, .455, .010)], .0022, 'galv', 5)
        with p.at(.125, .455, 0, rz=.42): p.lathe([(.075, -.115), (.079, -.115), (.074, -.06), (.035, -.012), (.022, .02), (0, .024)], 'olive', 32); p.lathe([(.022, .018), (.033, -.014), (.072, -.06), (.075, -.115)], 'cream', 32); p.lathe([(0, -.095), (.018, -.088), (.027, -.066), (.024, -.045), (.012, -.028), (0, -.028)], 'bulb', 18)
    with p.at(.62, .53, -2.30, ry=.2): p.box(0, .085, 0, .30, .17, .11, 'wood', .01); p.box(-.05, .09, .057, .15, .11, .004, 'canvas', .002); p.cyl(.09, .11, .060, .026, .012, 'galv', 24, 'z', .003); p.box(.09, .05, .057, .06, .010, .004, 'bulb', 0); p.tube([(.13, .17, -.03), (.17, .55, -.05)], .002, 'bright', 5)
    book(p, .10, .53, -2.32, .22, .04, .16, 'dark', .1); book(p, .11, .57, -2.32, .20, .03, .15, 'red', -.2); cup(p, .12, .60, -2.32, 'cream'); bottle(p, 1.42, .53, -2.34, 'green', .30, .036, ry=.3); bottle(p, 1.50, .53, -2.28, 'clear', .24, .036, ry=.1); can(p, -.12, .53, -2.25, 'teal'); can(p, -.05, .53, -2.21, 'red')
def floor(p):
    """what has been dropped and never picked up"""
    # The long case the rifle lives in, open against the end of the sofa
    with p.at(-.62, 0, 1.98, ry=1.42):
        p.box(0, .06, 0, 1.10, .11, .36, 'gun', .015, .1); p.box(0, .108, 0, 1.02, .012, .29, 'rubber', .004); [p.box(x, .06, .185, .06, .05, .014, 'galv', .004) for x in (-.34, .34)]; p.box(0, .055, .20, .16, .02, .02, 'black', .006)
        with p.at(0, .11, -.18, rx=-1.85): p.box(0, .03, .18, 1.10, .06, .36, 'gun', .015, .1); p.box(0, .063, .18, 1.0, .006, .28, 'rubber', .002)
        for i in range(3): p.box(-.38 + i * .07, .122, .06, .05, .02, .12, 'steel', .004); p.box(-.38 + i * .07, .134, .10, .012, .004, .03, 'cyan', 0)
    # Boots, a bag, a rolled mat, papers, a power strip
    for s, r in ((0, .1), (1, -.25)):
        with p.at(-.62 + s * .16, 0, -.70 - s * .05, ry=2.6 + r):
            p.box(0, .016, .01, .098, .032, .285, 'rubber', .012, .05); p.box(0, .060, .055, .088, .065, .17, 'black', .030, .03); p.box(0, .150, -.075, .092, .23, .115, 'black', .034, .03); p.box(0, .268, -.075, .098, .02, .12, 'cloth', .009, .04); [p.tube([(-.034, .085 + i * .030, .055 - i * .016), (.034, .092 + i * .030, .055 - i * .016)], .0026, 'canvas', 5) for i in range(6)]
    with p.at(2.05, 0, 1.55, ry=.35):                                     # a holdall, half zipped
        with p.at(0, .15, 0, rz=pi / 2): p.lathe([(0, -.31), (.09, -.31), (.135, -.285), (.150, -.22), (.152, 0), (.150, .22), (.135, .285), (.09, .31), (0, .31)], 'cloth', 36)
        p.box(0, .297, 0, .44, .010, .020, 'galv', .003); [p.tube([(x, .10, -.150), (x, .26, -.115), (x * .6, .40, -.03), (0, .42, 0)], .011, 'canvas', 8) for x in (-.13, .13)]; [p.tube([(x, .10, .150), (x, .26, .115), (x * .7, .33, .10), (0, .34, .10)], .011, 'canvas', 8) for x in (-.13, .13)]; p.box(0, .13, .150, .20, .12, .02, 'cloth', .008)
    for i in range(9): sheet(p, rnd.uniform(-.4, 2.4), .002 + i * .0004, rnd.uniform(-1.9, -.7), .15, .21, rnd.uniform(0, 6), rnd.choice(('paper', 'paper2')))
    can(p, .45, 0, -1.35, 'red', .4); can(p, 1.05, 0, -1.62, 'galv', 2.4); bottle(p, .30, 0, -2.22, 'green', .29, .036); bottle(p, .20, 0, -2.18, 'whisky', .27, .040); bottle(p, .40, 0, -2.28, 'green', .29, .036)
    p.box(.35, .022, -2.42, .34, .040, .06, 'cream', .008); [p.box(.23 + i * .055, .045, -2.42, .034, .010, .034, 'black', .002) for i in range(5)]; p.box(.50, .046, -2.42, .014, .006, .014, 'ledr', 0)
    [p.hose((.23 + i * .055, .05, -2.42), (.0 + i * .3, .30, -2.60), .005, 'rubber', .10, (0, 0, .10), 6, 12) for i in (0, 2, 4)]
    # His coat hook, a holster and a cap on the plaster behind the sofa; a neon tube bent into a character
    p.box(-3.175, 1.72, .92, .03, .07, .72, 'wood', .006, .2); [p.tube([(-3.16, 1.72, z), (-3.09, 1.70, z), (-3.075, 1.75, z)], .006, 'brass', 7) for z in (.66, .84, 1.02, 1.20)]
    with p.at(-3.10, 1.70, .84):
        for k in range(9): a = (k - 4) / 4; p.tube([(.0, -.02, a * .05), (.02 + .01 * cos(k), -.22, a * .13), (.03 + .02 * cos(k * 2), -.55, a * .16), (.025, -.86, a * .17 + .01 * sin(k))], [.022, .032, .034, .026], 'cloth', 8)
    p.hose((-3.09, 1.71, 1.20), (-3.09, 1.71, 1.02), .010, 'wood', .36, (.02, 0, 0), 6, 14); p.box(-3.10, 1.36, 1.10, .045, .20, .10, 'wood', .014, .05)
def droid_head(p, x, y, z, ry=0, rz=0, s=1.0, eye='ledr'):
    """a security android's head, taken off at the neck: shell, black visor with one lens still lit, torn cables"""
    with p.at(x, y, z, ry=ry, rz=rz, s=s):
        for sx in (-1, 1): p.box(sx * .062, .125, -.010, .030, .110, .150, 'enamel', .013, .03); p.cyl(sx * .080, .125, -.005, .028, .016, 'gun', 22, 'x', .004); p.cyl(sx * .090, .125, -.005, .014, .006, 'galv', 16, 'x')
        p.box(0, .175, -.012, .130, .085, .175, 'enamel', .038, .03); p.box(0, .222, -.03, .022, .012, .130, 'dark', .004); p.box(0, .125, .010, .118, .110, .140, 'black', .024, .03); p.box(0, .138, .078, .112, .034, .016, 'lens', .007); p.box(.028, .138, .087, .020, .010, .004, eye, 0)
        p.box(0, .072, .040, .078, .050, .095, 'enamel', .016, .03); [p.box(-.024 + i * .012, .072, .089, .005, .026, .004, 'black', 0) for i in range(5)]; p.box(.030, .205, .050, .042, .004, .030, 'dark', 0)
        p.lathe([(0, .02), (.040, .02), (.046, .03), (.046, .042), (.040, .050), (.040, .060), (0, .060)], 'galv', 24, z=-.018)
        for i in range(7): a = i * .9; p.hose((.022 * cos(a), .03, -.018 + .022 * sin(a)), (.075 * cos(a), .006, -.018 + .085 * sin(a)), .0036, ('rubber', 'red', 'blue', 'yellow', 'rubber', 'copper', 'grey')[i], -.02, None, 5, 7)
def spare_arm(p, x, y, z, ry=0):
    """another forearm like the one he wears, standing on its charger"""
    with p.at(x, y, z, ry=ry):
        p.lathe([(0, 0), (.085, 0), (.090, .008), (.088, .030), (.070, .040), (0, .040)], 'dark', 40); p.lathe([(.0885, .012), (.0905, .012), (.0905, .020), (.0885, .020)], 'cyan', 40); p.lathe([(.040, .040), (.060, .040), (.060, .046), (.040, .046)], 'cyan', 36)
        p.lathe([(0, .045), (.044, .045), (.050, .060), (.054, .12), (.047, .20), (.036, .275), (.033, .30), (0, .30)], 'gun', 36)
        for i in spin(p, 5): p.box(0, .135, .049, .048, .135, .012, 'bright', .006, .04); p.box(0, .135, .056, .004, .100, .003, 'cyan', 0); p.bolt(0, .225, .046, .005, 'steel', 'z')
        for h in (.215, .285): p.lathe([(.043 - (h - .2) * .1, h), (.047 - (h - .2) * .1, h + .004), (.047 - (h - .2) * .1, h + .012), (.043 - (h - .2) * .1, h + .016)], 'steel', 36)
        p.box(0, .350, 0, .082, .095, .032, 'gun', .012, .03); p.box(0, .352, .018, .066, .070, .008, 'bright', .004, .03); p.box(0, .352, .023, .030, .030, .003, 'cyan', 0)
        for i in range(4):
            a = -.032 + i * .0213; q = [(a, .395, 0), (a * 1.08, .436, .008), (a * 1.10, .466, .024), (a * 1.08, .484, .044)]; p.tube(q, [.0095, .0088, .0080, .0062], 'steel', 10); [p.cyl(*c, .0112, .015, 'gun', 12, 'x', .002) for c in q[:3]]
        p.tube([(-.040, .335, .006), (-.066, .362, .022), (-.072, .392, .036)], [.011, .010, .007], 'steel', 10); p.cyl(-.066, .362, .022, .013, .014, 'gun', 12, 'z', .002); p.hose((.05, .02, -.07), (.24, .0, -.03), .005, 'rubber', 0, (0, 0, -.05), 6, 12)
def katana(p, x, y, z, ry=0):
    """a long sword in a black scabbard on its stand"""
    with p.at(x, y, z, ry=ry):
        for sx in (-.26, .26): p.box(sx, .012, 0, .035, .024, .15, 'wood', .006, .1); p.box(sx, .075, 0, .024, .12, .030, 'wood', .006, .1); [p.box(sx, .100 + k * .05, .028, .022, .012, .05, 'wood', .004) for k in (0, 1)]
        for h, l0, l1, m in ((.120, -.52, .34, 'black'), (.170, -.36, .24, 'red')):
            X = np.linspace(l0, l1, 22); c = lambda q: h + .030 * ((q - l0) / (l1 - l0) - .45) ** 2 * 2.2; p.tube([(q, c(q), .034) for q in X], .0125, m, 12); p.cyl(l0, c(l0), .034, .0140, .020, 'gold', 14, 'x', .003); p.cyl(l1 + .010, c(l1), .034, .034, .006, 'gold', 26, 'x', .002)
            H = np.linspace(l1 + .015, l1 + .015 + (.26 if m == 'black' else .13), 14); p.tube([(q, c(q), .034) for q in H], .0135, 'cream', 12); [p.box(q, c(q) + .002, .034, .010, .0285, .0275, 'black', .002) for q in H[1::2]]; p.cyl(H[-1], c(H[-1]), .034, .0150, .012, 'gold', 14, 'x', .003)
            p.hose((l0 + .55 * (l1 - l0), h, .046), (l0 + .72 * (l1 - l0), h, .046), .004, 'gold', .08, (0, 0, .01), 6, 12)
def helmet(p, x, y, z, ry=0):
    with p.at(x, y, z, ry=ry):
        p.lathe([(.100, .0), (.118, .012), (.130, .060), (.132, .120), (.118, .185), (.085, .230), (.040, .250), (0, .254)], 'dark', 44); p.lathe([(.133, .070), (.137, .074), (.137, .140), (.131, .146)], 'lens', 30, -1.15, 1.15); p.lathe([(.1335, .058), (.138, .060), (.138, .066), (.1335, .068)], 'red', 30, -1.2, 1.2); p.box(0, .035, .120, .11, .050, .040, 'black', .014, .04); [p.box(-.036 + i * .018, .035, .141, .008, .030, .003, 'galv', 0) for i in range(5)]
        for sx in (-1, 1): p.cyl(sx * .128, .100, 0, .034, .020, 'gun', 24, 'x', .005); p.cyl(sx * .139, .100, 0, .010, .004, 'ledr' if sx > 0 else 'black', 12, 'x')
        p.box(0, .235, -.02, .030, .030, .16, 'red', .010, .04)
def trade(p):
    """what a hunter of machines keeps: what he works with, and what he has brought home"""
    droid_head(p, -2.80, 1.655, -.20, ry=1.25); droid_head(p, 2.84, 1.115, .12, ry=-1.5, s=1.05, eye='led'); droid_head(p, 1.92, .30, -2.10, ry=-.5, rz=.35, s=.95); p.box(1.92, .15, -2.12, .34, .30, .30, 'olive', .012, .1); p.box(1.92, .22, -1.965, .08, .02, .01, 'galv', .003)
    spare_arm(p, 1.63, .53, -2.30, ry=.35); katana(p, -1.30, .622, -2.615); helmet(p, -1.56, .485, 1.80, ry=1.3); helmet(p, 2.86, 2.03, -1.05, ry=-1.4)
    # A wall of jobs beside the window: faces, a map, red thread from one to the next
    with p.at(-2.66, 1.48, -2.690):
        p.box(0, 0, 0, .86, .62, .022, 'wood', .005, .2); p.box(0, 0, .010, .82, .58, .008, 'card', 0, .2); r = random.Random(8); pins = []
        p.box(.10, .02, .0155, .34, .26, .002, 'paper2', 0); [p.box(.10 + r.uniform(-.14, .14), .02 + r.uniform(-.11, .11), .0170, r.uniform(.02, .09), .0035, .0004, 'dark', 0) for _ in range(16)]
        for i, (x, y) in enumerate(((-.31, .17), (-.18, .19), (-.32, -.01), (-.19, .01), (-.30, -.19), (-.12, -.19), (.05, -.20), (.20, -.21), (.34, -.14), (.34, .06), (.33, .21), (.18, .22), (.02, .21))):
            with p.at(x, y, .016 + .001 * (i % 3), rz=r.uniform(-.14, .14)): p.box(0, 0, 0, .092, .118, .0015, 'paper', 0); p.box(0, .012, .0012, .078, .078, .0006, 'dark' if i % 4 else 'red', 0); p.box(0, .020, .0020, .026, .034, .0006, 'cream' if i % 4 else 'black', 0); p.box(0, -.008, .0020, .050, .024, .0006, 'plastic', 0); p.box(-.01, -.042, .0012, .05, .006, .0005, 'black', 0)
            pins.append((x, y + .05, .024)); p.cyl(x, y + .05, .026, .005, .008, 'redcup', 10, 'z', .002)
        for a, b in ((0, 3), (3, 6), (6, 9), (9, 11), (1, 5), (5, 8), (12, 3), (2, 6)): p.tube([pins[a], pins[b]], .0011, 'redcup', 4)
    # Three screens on an arm from the ceiling by the window: the street outside his door, the city, a target
    p.cyl(2.18, 2.45, -2.02, .018, .50, 'galv', 14); p.box(2.18, 2.19, -2.02, .10, .05, .06, 'gun', .008); p.box(2.18, 1.98, -2.045, .05, .46, .03, 'gun', .006, .1)
    for k, (x, y, w, h, ry, m) in enumerate(((2.18, 1.98, .56, .33, -.25, 'crt'), (2.24, 1.62, .40, .25, -.32, 'crtg'), (1.80, 1.66, .34, .22, .05, 'crt'))):
        with p.at(x, y, -2.00, ry=ry, rx=.08):
            p.box(0, 0, 0, w + .03, h + .03, .024, 'black', .006, .1); p.box(0, 0, .0125, w, h, .001, 'lens', 0); q = random.Random(k + 3); [p.box(-w * .30, h * (.38 - .10 * i), .0135, w * q.uniform(.10, .30), h * .022, .0004, m, 0) for i in range(8)]
            if k == 0:                                                  # the skyline as wires
                for i in range(16): t = h * q.uniform(.12, .62); a = -w * .08 + i * w * .034; p.box(a, -h * .42 + t / 2, .0135, w * .003, t, .0004, m, 0); p.box(a + w * .017, -h * .42 + t, .0135, w * .034, h * .010, .0004, m, 0)
                p.box(w * .16, -h * .42, .0135, w * .58, h * .010, .0004, m, 0)
            else: p.tube([(w * .20 + h * .30 * cos(a), h * .30 * sin(a), .0135) for a in np.linspace(0, tau, 30)], .0011, m, 4, True); p.tube([(w * .20 + h * .17 * cos(a), h * .17 * sin(a), .0135) for a in np.linspace(0, tau, 24)], .0011, m, 4, True); p.box(w * .20, 0, .0135, h * .80, .0018, .0004, m, 0); p.box(w * .20, 0, .0135, .0018, h * .80, .0004, m, 0); p.box(w * .27, h * .06, .0138, .010, .010, .0004, 'neon', 0)
            p.box(w * .46, -h * .5 - .008, .0125, .010, .004, .002, 'led', 0)
    p.hose((2.18, 2.30, -2.05), (2.60, 2.60, -2.50), .008, 'rubber', .16, None, 7, 14); p.hose((2.24, 1.50, -2.03), (2.52, .55, -2.55), .007, 'rubber', .20, (.0, 0, .1), 6, 16)
    # A noodle bowl in bent glass on the plaster over the sofa, saved from a shop that burned down
    with p.at(-3.165, 2.06, .10, ry=pi / 2):
        for x, y in ((-.34, .16), (.34, .16), (0, -.24)): p.cyl(x, y, .012, .010, .024, 'galv', 10, 'z')
        g = lambda pts, m='bulb': p.tube([(x, y, .030) for x, y in pts], .0085, m, 8); arc = lambda cx, cy, r, a, b, n=20: [(cx + r * cos(t), cy + r * sin(t)) for t in np.linspace(a, b, n)]
        g(arc(0, 0, .30, pi, tau)); g([(-.34, 0), (.34, 0)]); g([(-.12, -.32), (.12, -.32)]); [g([(x + .022 * sin(t * 6), .06 + t * .20) for t in np.linspace(0, 1, 14)], 'neon') for x in (-.16, -.02, .12)]; g([(.08, .03), (.36, .24)], 'neon'); g([(.14, .03), (.40, .21)], 'neon')
        p.hose((.30, -.02, .02), (.62, -.60, .01), .005, 'rubber', .10, None, 6, 12)
    # The bench end of the sofa: boxes of rounds, a grenade or two, a torn-down receiver on a cloth
    for i, (x, z, r, h) in enumerate(((-1.02, 2.62, .2, .15), (-1.00, 2.60, .5, .30), (-.62, 2.78, -.2, .15))):
        with p.at(x, h - .15, z, ry=r): p.box(0, .075, 0, .32, .145, .20, 'olive', .008, .08); p.box(0, .150, 0, .33, .010, .21, 'olive', .004, .1); p.box(.05, .085, .102, .14, .040, .002, 'yellow', 0); p.box(0, .162, 0, .10, .014, .016, 'galv', .004)
    # A bucket under the leak, a stack of noodle boxes, a small pine that is somehow alive
    p.lathe([(0, 0), (.105, 0), (.130, .23), (.136, .235), (.130, .24), (.124, .23), (.102, .012), (0, .012)], 'galv', 32, x=.92, z=-1.18); p.lathe([(0, .10), (.111, .10)], 'lens', 28, x=.92, z=-1.18); r = random.Random(4)
    for i in range(6): p.box(-.62 + r.uniform(-.01, .01), .640 + i * .048, -2.585 + r.uniform(-.01, .01), .125, .046, .115, ('cream', 'redcup', 'cream', 'card', 'cream', 'redcup')[i], .004)
    with p.at(.30, .622, -2.59):
        p.box(0, .028, 0, .20, .056, .12, 'teal', .008, .06); p.box(0, .056, 0, .18, .006, .10, 'dark', 0); p.tube([(-.02, .05, 0), (.012, .10, .005), (-.022, .15, 0), (.020, .20, -.004), (.045, .235, 0)], [.014, .011, .009, .007, .004], 'wood', 9); p.tube([(-.022, .15, 0), (-.080, .175, .010)], [.006, .003], 'wood', 6)
        for cx, cy, w in ((.050, .245, .085), (-.085, .182, .060), (.010, .275, .055)):
            for i in range(70): a, b, d = r.uniform(0, tau), r.uniform(-1, 1), r.random() ** .5; q = np.array((cx + w * d * cos(a), cy + w * .34 * b, w * .7 * d * sin(a))); e = np.array((cos(a) * .016, .014, sin(a) * .016)); p.tube([q, q + e], [.0024, .0006], 'green', 4)
PLAIN = [window, pipes, deck, table, kitchen, shelves, corner, floor, trade]

def furnish():
    shell()
    put('sofa.two-seat', -1.42, 0, .42, w=2.10, h=.80, d=.92, ry=pi / 2)
    put('table.coffee-industrial', -.14, 0, .50, w=1.30, h=TABLE, d=.68, ry=pi / 2); put('cabinet.wood-modern', .78, 0, -2.36, w=1.90, h=.53, d=.42)
    put('light.pendant-industrial', -.35, 1.92, -.35, h=.78); put('stool.bar-metal', -2.28, 0, -1.30, h=.66, ry=.6); put('plant.floor-tall', 2.02, 0, -1.55, h=1.05, ry=1.0); put('art.frame-landscape', -3.17, 1.62, 1.95, w=.80, ry=pi / 2)
    put('chair.lounge-midcentury', 1.05, 0, 2.75, h=.88, ry=2.7); put('table.side-low', -1.55, 0, 1.86, h=.48)
    slab('floor.carpet-wool', ((-1.15, .007, 1.95), (2.05, 0, 0), (0, 0, -2.75)), 1.1)

def plain():
    out = []
    for f in PLAIN:
        p = Part(f.__name__); f(p); o = mv.mesh(p); o['part'] = f.__name__; out.append((o, p)); print(p.name, sum(len(q) - 2 for q in p.f), flush=True)
    return out
def him(clip='slump', frame=20, file='/tmp/hero/hero.blend'):
    """the hunter in his seat, so that the sofa and the floor are dark where he shades them"""
    if not os.path.exists(file): print('no hunter: run make_hero.py --save', file); return []
    with bpy.data.libraries.load(file) as (a, b): b.objects = [n for n in a.objects]
    got = [o for o in b.objects if o and o.type in ('MESH', 'ARMATURE')]; [bpy.context.collection.objects.link(o) for o in got]; arm = next(o for o in got if o.type == 'ARMATURE')
    for t in arm.animation_data.nla_tracks: t.mute = not t.name.endswith('|' + clip)
    arm.location = B(-1.28, 0, .42); arm.rotation_mode = 'XYZ'; arm.rotation_euler = (0, 0, pi / 2); bpy.context.scene.frame_set(frame); return [o for o in got if o.type == 'MESH']

def lamp(kind, at, aim, energy, size, colour=(1, 1, 1), size_y=None, spot=None):
    l = bpy.data.lights.new('l', kind); l.energy = energy; l.color = colour
    if kind == 'AREA': l.shape = 'RECTANGLE'; l.size = size; l.size_y = size_y or size
    else: l.shadow_soft_size = size
    if spot: l.spot_size = spot; l.spot_blend = .5
    o = bpy.data.objects.new('l', l); o.location = B(*at); o.rotation_euler = (Vector(B(*aim)) - o.location).to_track_quat('-Z', 'Y').to_euler(); bpy.context.collection.objects.link(o); return o
def glowing(name, colour, strength, mesh):
    m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']; b.inputs['Emission Color'].default_value = (*colour, 1); b.inputs['Emission Strength'].default_value = strength; b.inputs['Base Color'].default_value = (0, 0, 0, 1); mesh(); o = bpy.context.object; o.data.materials.append(m); o.visible_camera = False; return o
def lights(which, colours):
    """which: 0 city, blinds and sign; 1 lamps, traffic, fill. colours: what each lamp's light is made of"""
    a, b, c = colours; L = []
    if which == 0:
        L += [lamp('AREA', (0, 1.75, -3.35), (0, 1.35, 0), 30, 4.2, a, 2.1), lamp('SPOT', (-4.6, 4.3, -9.0), (.9, .85, .4), 5200, .10, a, spot=.75)]
        L += [lamp('SPOT', (4.4, 2.9, -7.4), (-2.3, 1.35, .6), 3600, .09, b, spot=.9), lamp('AREA', (3.0, 2.2, -4.0), (-2, 1.4, .5), 10, .8, b)]
        L += [glowing('column', c, 9.5, lambda: bpy.ops.mesh.primitive_cylinder_add(radius=.17, depth=1.65, location=B(1.55, 1.05, .35), vertices=24)), lamp('POINT', (1.55, .32, .35), (1.55, 0, .35), 9, .16, c)]
    else:
        L += [lamp('POINT', (1.232, .905, -2.325), (0, 0, 0), 5.5, .022, a), lamp('AREA', (-3.02, 1.555, -1.35), (-2.95, .9, -1.35), 5.0, .04, a, 1.2), lamp('AREA', (-3.10, 2.06, .10), (0, 1.5, .10), 5.5, .45, a, .35)]
        L += [lamp('SPOT', (-1.2, -3.2, -8.5), (.3, 2.6, .6), 4200, .12, b, spot=.8)]
        L += [lamp('AREA', (.6, 2.3, 3.4), (-.2, .9, 0), 26, 2.4, c, 1.2)]
    return L
# The film's own cameras: eye, target, upright angle of view
CAMS = {'wide': ((.45, 1.26, 3.45), (-.07, 1.02, -1), 46), 'him': ((.42, .72, 1.35), (-1.0, .82, .42), 31), 'deck': ((-.5, .62, 2.42), (1.22, .8, .3), 44), 'over': ((-2.45, 1.37, 1.5), (1.4, 1.13, .2), 43), 'up': ((.05, 1.06, 1.1), (1.55, 1.73, .36), 42), 'say': ((0, 1.04, 1.36), (-1.0, 1.0, .44), 35), 'two': ((.15, 1.32, 3.38), (.2, 1.16, .1), 49), 'last': ((.75, 1.3, 3.6), (-.15, 1.0, -.6), 46), 'table': ((.5, .95, 1.15), (-.15, .42, .3), 35), 'shelf': ((.9, 1.3, 1.4), (3, 1.2, -.3), 50), 'back': ((-.6, 1.3, .6), (-3, 1.2, -1.2), 55)}
def look(parts, names, spp):
    sc = bpy.context.scene; sc.render.engine = 'CYCLES'; sc.cycles.samples = spp; sc.cycles.use_denoising = True; sc.cycles.max_bounces = 4; sc.render.resolution_x, sc.render.resolution_y = 960, 420; sc.view_settings.view_transform = 'AgX'; sc.view_settings.look = 'AgX - Medium High Contrast'; sc.view_settings.exposure = float(ARG('--ev', '1.2'))
    for m in mv.NAMES:
        (c, r, k, g) = mv.MAT[m]; q = bpy.data.materials.new('p ' + m); q.use_nodes = True; b = q.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value = (*c, 1); b.inputs['Roughness'].default_value = r; b.inputs['Metallic'].default_value = k
        if g: b.inputs['Emission Color'].default_value = (*c, 1); b.inputs['Emission Strength'].default_value = 3 if g != 3 else 12
    for o, p in parts: use = sorted(set(p.m)); o.data.materials.clear(); [o.data.materials.append(bpy.data.materials['p ' + mv.NAMES[k]]) for k in use]; o.data.polygons.foreach_set('material_index', [use.index(k) for k in p.m])
    w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.02, .05, .07, 1)
    c = bpy.data.objects.new('c', bpy.data.cameras.new('c')); sc.collection.objects.link(c); sc.camera = c; c.data.sensor_fit = 'VERTICAL'; c.data.clip_start = .02
    for n in names: e, t, v = CAMS[n]; c.location = B(*e); c.rotation_euler = (Vector(B(*t)) - c.location).to_track_quat('-Z', 'Y').to_euler(); c.data.lens = c.data.sensor_height / 2 / math.tan(math.radians(v) / 2); sc.render.filepath = '/tmp/home/%s.png' % n; bpy.ops.render.render(write_still=True)


# ------------------------------------------------------------------ light worked out in advance
def select(o, *more): bpy.ops.object.select_all(action='DESELECT'); [q.select_set(True) for q in (o, *more)]; bpy.context.view_layer.objects.active = o
def grey(name, level, image=None):
    m = bpy.data.materials.new('grey ' + name); m.use_nodes = True; N = m.node_tree.nodes; b = N['Principled BSDF']; b.inputs['Base Color'].default_value = (level, level, level, 1); b.inputs['Roughness'].default_value = 1; b.inputs['Specular IOR Level'].default_value = 0
    if image: t = N.new('ShaderNodeTexImage'); t.image = image; N.active = t
    return m
def sheeted(objs, name):
    """one mesh out of many, with a second set of coordinates that gives every bit of it its own place on the light map"""
    select(*objs); bpy.ops.object.join(); o = bpy.context.object; o.name = o.data.name = name; o.data.uv_layers.active = o.data.uv_layers.new(name='light'); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT')
    bpy.ops.uv.smart_project(angle_limit=math.radians(66), island_margin=.0012, area_weight=.3); bpy.ops.object.mode_set(mode='OBJECT'); return o
LEVEL = {'floor.walnut': .07, 'floor.carpet-wool': .07, 'wall.brick-red': .10, 'wall.concrete': .20, 'wall.plaster-white': .24, 'sofa.two-seat': .02, 'table.coffee-industrial': .06, 'cabinet.wood-modern': .08, 'light.pendant-industrial': .2, 'stool.bar-metal': .06, 'plant.floor-tall': .08, 'art.frame-landscape': .2, 'chair.lounge-midcentury': .06, 'table.side-low': .15}
def bake(sheets, parts):
    sc = bpy.context.scene; sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'; sc.cycles.max_bounces = 5; sc.cycles.diffuse_bounces = 5; sc.cycles.sample_clamp_indirect = 6; sc.world = sc.world or bpy.data.worlds.new('w'); w = sc.world; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[1].default_value = 0
    b = sc.render.bake; b.use_pass_direct = b.use_pass_indirect = True; b.use_pass_color = False; b.margin = 6; size = 1024 if QUICK else 2048; keep = {}
    for o in sheets:
        im = bpy.data.images.new(o.name, size, size, float_buffer=True); keep[o.name] = [m for m in o.data.materials]
        for i, m in enumerate(keep[o.name]): o.data.materials[i] = grey(m.name, LEVEL.get(m['from'], .1), im)
        o['image'] = im.name
    lum = {n: min(.6, max(.01, float(np.dot(c[0], (.25, .6, .15))))) for n, c in mv.MAT.items()}; shared = {}
    for o, p in parts:
        use = sorted(set(p.m)); o.data.materials.clear()
        for k in use: v = round(lum[mv.NAMES[k]], 2); o.data.materials.append(shared.get(v) or shared.setdefault(v, grey(str(v), v)))
        o.data.polygons.foreach_set('material_index', [use.index(k) for k in p.m]); o.data.color_attributes.active_color = o.data.color_attributes.new('light', 'FLOAT_COLOR', 'CORNER'); o['l'] = 0
    got = {}
    for k in (0, 1):
        L = lights(k, ((1, 0, 0), (0, 1, 0), (0, 0, 1)))
        for o in sheets:
            t = time.time(); select(o); sc.cycles.samples = 12 if QUICK else 18; bpy.ops.object.bake(type='DIFFUSE', use_clear=True); im = bpy.data.images[o['image']]; a = np.zeros(size * size * 4, 'f'); im.pixels.foreach_get(a); np.save(os.path.join(OUT, '%s_%d.npy' % (o.name, k)), a.reshape(size, size, 4)[::-1, :, :3].astype('f2')); print(o.name, k, 'light %.0f s' % (time.time() - t), flush=True)
        t = time.time()
        for o, p in parts:
            select(o); sc.cycles.samples = 24 if QUICK else 128; bpy.ops.object.bake(type='DIFFUSE', target='VERTEX_COLORS', use_clear=True); a = np.zeros(len(o.data.loops) * 4, 'f'); o.data.color_attributes['light'].data.foreach_get('color', a); got.setdefault(o.name, []).append(a.reshape(-1, 4)[:, :3].copy())
        print('things', k, 'light %.0f s' % (time.time() - t), flush=True); [bpy.data.objects.remove(l) for l in L]
    for o in sheets: [o.data.materials.__setitem__(i, m) for i, m in enumerate(keep[o.name])]
    return got
SCALE = 4.0                                                       # the brightest light that is kept, stored as its square root
def finish(o, p, light):
    """colour as its square root; then (light group + roughness, metal), and six light layers two by two"""
    me = o.data; me.color_attributes.remove(me.color_attributes['light']); n = len(me.loops); total = np.zeros(len(me.polygons), 'i'); me.polygons.foreach_get('loop_total', total); m = np.repeat(np.array(p.m), total); T = [mv.MAT[x] for x in mv.NAMES]; c = me.color_attributes.new('Color', 'FLOAT_COLOR', 'CORNER'); me.color_attributes.active_color = c; me.color_attributes.render_color_index = 0
    # Neighbours share the light of the corner they meet at, which also takes the grain out.
    at = np.zeros(n, 'i'); me.loops.foreach_get('vertex_index', at); k = np.bincount(at, minlength=len(me.vertices)); E = np.zeros(len(me.edges) * 2, 'i'); me.edges.foreach_get('vertices', E); E = E.reshape(-1, 2)
    def even(q):
        v = np.stack([np.bincount(at, q[:, i], len(k)) for i in range(3)], 1) / np.maximum(k, 1)[:, None]
        for _ in range(2): s = v * 2.; w = np.full(len(k), 2.); [np.add.at(s, E[:, i], v[E[:, 1 - i]]) for i in (0, 1)]; w += np.bincount(E.ravel(), minlength=len(k)); v = s / w[:, None]
        return v[at]
    light = [even(q) for q in light]
    c.data.foreach_set('color', np.concatenate([np.sqrt(np.array([t[0] for t in T], 'f'))[m], np.ones((n, 1), 'f')], 1).ravel()); a, b = (np.sqrt(np.clip(q / SCALE, 0, 1)) for q in light); pair = lambda x, y: np.stack([x, 1 - y], 1).ravel().astype('f')
    for name, x, y in (('kind', np.array([t[3] + t[1] * .95 for t in T])[m], np.array([t[2] for t in T])[m]), ('l1', a[:, 0], a[:, 1]), ('l2', a[:, 2], b[:, 0]), ('l3', b[:, 1], b[:, 2])): me.uv_layers.new(name=name).data.foreach_set('uv', pair(x, y))
    me.materials.clear(); me.materials.append(bpy.data.materials.get('things') or bpy.data.materials.new('things')); me.polygons.foreach_set('material_index', [0] * len(me.polygons))

if __name__ == '__main__':
    [bpy.data.objects.remove(o) for o in list(bpy.data.objects)]; t0 = time.time(); furnish(); parts = plain(); man = him(); print('built %.0f s' % (time.time() - t0), 'furniture', {o.name: len(o.data.polygons) for o in FURN}, flush=True)
    if '--look' in sys.argv:
        os.makedirs('/tmp/home', exist_ok=True); lights(0, ((.42, .74, 1), (1, .10, .12), (.25, .8, 1))); lights(1, ((1, .62, .3), (.7, .85, 1), (.5, .62, .8)))
        look(parts, ARG('--look').split(','), int(ARG('--spp', '24'))); sys.exit()
    [bpy.data.objects.remove(o) for o, _, _ in LIB.values()]; sheets = [sheeted(SHELL, 'shell'), sheeted(FURN, 'pieces')]; light = bake(sheets, parts); [bpy.data.objects.remove(o) for o in list(bpy.data.objects) if o in man or o.type == 'ARMATURE']
    for o, p in parts: finish(o, p, light[o.name])
    # The pictures are packed separately; the model only says which one goes where.
    names = {}
    for o in sheets:
        for i, m in enumerate(o.data.materials):
            k = '%s.%d' % (m['from'], m['slot'])
            if k not in names:
                n = names[k] = bpy.data.materials.new(k); T = {l.to_socket.name: l.from_node for l in m.node_tree.links if l.to_node.type == 'BSDF_PRINCIPLED'}; find = lambda q: q if q is None or q.type == 'TEX_IMAGE' else next((find(l.from_node) for s in q.inputs for l in s.links), None)
                for key, sock in (('base', 'Base Color'), ('orm', 'Roughness'), ('normal', 'Normal')):
                    q = find(T.get(sock))
                    if q and q.image: im = q.image.copy(); im.filepath_raw = os.path.join(OUT, '%s_%s.png' % (k, key)); im.file_format = 'PNG'; im.save()
            o.data.materials[i] = names[k]
    objs = sheets + [o for o, _ in parts]; select(*objs)
    bpy.ops.export_scene.gltf(filepath=os.path.join(OUT, 'home.glb'), export_format='GLB', use_selection=True, export_yup=True, export_normals=True, export_texcoords=True, export_vertex_color='ACTIVE', export_all_vertex_colors=False, export_materials='EXPORT', export_animations=False); print('done %.0f s' % (time.time() - t0), list(names))

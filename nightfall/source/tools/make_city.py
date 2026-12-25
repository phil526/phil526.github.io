"""Pieces of the city the hunter flies through: four kinds of window bay that whole towers are covered with, roof
clutter, a covered bridge, a sign's steel frame and a hoarding. skyway.js repeats and lights them.

    /tmp/bvenv/bin/python tools/make_city.py        writes tools/raw/city/city.glb
then: gltfpack -i tools/raw/city/city.glb -o models/city.glb -cc -kn -km -kv -vtf -vpf -vc 10
A bay is 3 wide and 3.2 high, its middle at 0 and its foot at y 0, the wall at z 0, facing z. Metres."""
import bpy, math, os, random, sys
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE); OUT = os.path.join(HERE, 'raw', 'city'); os.makedirs(OUT, exist_ok=True)
import make_vault as mv
from make_vault import Part, spin, pi, sin, cos, tau
rnd = random.Random(12)
# colour (linear), roughness, metal, light group: 1 window glass, 2 red beacon, 3 warm lamp, 4 cold tube
mv.MAT.update({'wall': ((.20, .20, .195), .85, 0, 0), 'wall2': ((.13, .13, .13), .8, 0, 0), 'frame': ((.035, .037, .040), .45, .6, 0), 'pane': ((.01, .012, .015), .05, 0, 1), 'unit': ((.34, .34, .31), .6, .1, 0), 'cloth1': ((.35, .33, .30), .9, 0, 0), 'cloth2': ((.10, .13, .20), .9, 0, 0), 'cloth3': ((.30, .05, .045), .9, 0, 0), 'rust': ((.16, .075, .04), .8, .3, 0), 'zinc': ((.22, .23, .235), .45, .8, 0), 'beacon': ((1.0, .05, .03), .5, 0, 2), 'warm': ((1.0, .60, .28), .5, 0, 3), 'tube': ((.55, .90, 1.0), .5, 0, 4)})
mv.NAMES[:] = list(mv.MAT)
S = lambda p, *a, r=0: p.box(*a, r)
def shell(p, x0, x1, y0, y1, deep, wall='wall'):
    """a bay's wall with one opening, and the sides of the opening"""
    for a, b, c, d in ((-1.5, x0, 0, 3.2), (x1, 1.5, 0, 3.2), (x0, x1, 0, y0), (x0, x1, y1, 3.2)):
        if b - a > .01 and d - c > .01: p._add([(a, c, 0), (b, c, 0), (b, d, 0), (a, d, 0)], [(0, 0, 1)] * 4, [(0, 1, 2, 3)], wall)
    for q, n in ((((x0, y0, 0), (x0, y0, -deep), (x0, y1, -deep), (x0, y1, 0)), (1, 0, 0)), (((x1, y0, -deep), (x1, y0, 0), (x1, y1, 0), (x1, y1, -deep)), (-1, 0, 0)), (((x0, y0, 0), (x1, y0, 0), (x1, y0, -deep), (x0, y0, -deep)), (0, 1, 0)), (((x0, y1, -deep), (x1, y1, -deep), (x1, y1, 0), (x0, y1, 0)), (0, -1, 0))): p._add(q, [n] * 4, [(0, 1, 2, 3)], wall)
    p._add([(x0, y0, -deep), (x1, y0, -deep), (x1, y1, -deep), (x0, y1, -deep)], [(0, 0, 1)] * 4, [(0, 1, 2, 3)], 'pane')
def frame(p, x0, x1, y0, y1, z, cols, rows=(), w=.05):
    for x in (x0 + w / 2, x1 - w / 2): S(p, x, (y0 + y1) / 2, z, w, y1 - y0, .06, 'frame')
    for y in (y0 + w / 2, y1 - w / 2): S(p, (x0 + x1) / 2, y, z, x1 - x0, w, .06, 'frame')
    for i in range(1, cols): S(p, x0 + (x1 - x0) * i / cols, (y0 + y1) / 2, z, w * .8, y1 - y0, .05, 'frame')
    for y in rows: S(p, (x0 + x1) / 2, y, z, x1 - x0, w * .7, .05, 'frame')
def cooler(p, x, y, z=.0):
    S(p, x, y + .30, z + .20, .82, .58, .32, 'unit', r=.02)
    with p.at(x - .12, y + .30, z + .362, rx=pi / 2): p.lathe([(0, .002), (.22, .002)], 'frame', 16); [p.box(.11 * cos(a), .006, .11 * sin(a), .02, .006, .02, 'unit', 0) for a in np.linspace(0, tau, 6)[:-1]]
    for q in (-.3, .3): S(p, x + q, y - .02, z + .17, .04, .04, .36, 'rust')
    p.tube([(x + .41, y + .2, z + .1), (x + .52, y + .2, z + .06), (x + .52, y - .3, z + .05)], .018, 'cloth1', 5)
def office(p):
    shell(p, -1.44, 1.44, .92, 2.86, .16, 'wall2'); frame(p, -1.44, 1.44, .92, 2.86, -.12, 3, (2.36,)); S(p, 0, .88, .03, 3.0, .07, .10, 'zinc'); S(p, 0, 2.92, .02, 3.0, .06, .07, 'zinc'); S(p, 1.5, 1.6, .05, .14, 3.2, .12, 'wall'); [S(p, 0, .18 + i * .14, .015, 2.7, .03, .03, 'frame') for i in range(4)]
def flat(p):
    shell(p, -1.08, 1.08, .95, 2.55, .24); frame(p, -1.08, 1.08, .95, 2.55, -.19, 2); S(p, 0, .92, .05, 2.36, .07, .14, 'wall'); S(p, 0, 2.60, .06, 2.40, .06, .16, 'wall'); S(p, -1.5, 1.6, .06, .22, 3.2, .14, 'wall'); S(p, 0, .02, .03, 3.0, .12, .08, 'wall2'); [S(p, x, 1.75, -.10, .02, 1.6, .02, 'zinc') for x in (-.8, -.5, -.2, .2, .5, .8)] and S(p, 0, 1.2, -.08, 2.16, .03, .03, 'zinc')
def home(p):
    shell(p, -.55, .95, 1.05, 2.45, .20); frame(p, -.55, .95, 1.05, 2.45, -.15, 2, (2.1,)); S(p, .2, 1.02, .05, 1.7, .06, .14, 'wall2'); cooler(p, -.98, .62); p.tube([(-1.36, 0, .07), (-1.36, 3.2, .07)], .055, 'rust', 7); [S(p, -1.36, y, .05, .16, .04, .10, 'zinc') for y in (.5, 2.1)]; p.tube([(1.30, 0, .05), (1.30, 1.7, .05), (1.36, 1.8, .05), (1.36, 3.2, .05)], .028, 'zinc', 6); S(p, .2, 2.62, .16, 1.7, .03, .34, 'zinc'); S(p, 1.18, 2.70, .04, .16, .24, .08, 'unit'); S(p, 0, .02, .03, 3.0, .12, .08, 'wall2')
def balcony(p):
    shell(p, -1.15, 1.15, .10, 2.55, .30); frame(p, -1.15, 1.15, .10, 2.55, -.25, 3, (1.9,)); S(p, 0, .02, .48, 3.0, .16, 1.0, 'wall'); S(p, 0, 1.06, .95, 2.96, .05, .05, 'zinc'); S(p, 0, .16, .95, 2.96, .04, .04, 'zinc'); [S(p, -1.44 + i * .18, .61, .95, .022, .88, .022, 'zinc') for i in range(17)]; S(p, -1.46, 1.35, .46, .08, 2.5, .94, 'wall2'); cooler(p, .95, .14, .42)
    p.tube([(-1.4, 2.1, .72), (1.45, 2.1, .72)], .012, 'zinc', 5); x = -1.15
    while x < 1.0: w = rnd.uniform(.22, .42); S(p, x + w / 2, 2.08 - .33, .72, w, .66, .015, rnd.choice(('cloth1', 'cloth2', 'cloth3', 'cloth1'))); x += w + .06
def roof(p):
    """10 by 10 of what lives on roofs, its middle at 0"""
    for s in (-1, 1): S(p, s * 4.9, .45, 0, .22, .9, 10, 'wall'); S(p, 0, .45, s * 4.9, 10, .9, .22, 'wall'); S(p, s * 4.9, .93, 0, .34, .07, 10.1, 'zinc'); S(p, 0, .93, s * 4.9, 10.1, .07, .34, 'zinc')
    with p.at(-2.6, 0, -2.4): [S(p, a * 1.0, 1.1, b * 1.0, .10, 2.2, .10, 'rust') for a in (-1, 1) for b in (-1, 1)]; p.lathe([(0, 2.2), (1.35, 2.2), (1.35, 4.3), (.9, 4.75), (0, 4.95)], 'unit', 22); [p.lathe([(1.36, y), (1.38, y), (1.38, y + .06), (1.36, y + .06)], 'rust', 22) for y in (2.6, 3.3, 4.0)]; p.tube([(1.3, 2.5, 0), (1.7, 2.4, 0), (1.7, .1, 0), (3.2, .1, .4)], .08, 'zinc', 8)
    for i in range(3):
        with p.at(2.3, 0, -3.0 + i * 1.9): S(p, 0, .75, 0, 2.2, 1.3, 1.3, 'unit', r=.04); [p.lathe([(.36, 1.40), (.46, 1.40), (.46, 1.56), (.42, 1.56), (.40, 1.45), (0, 1.45)], 'frame', 18, x=q * .52) for q in (-1, 1)]; [S(p, -.9 + j * .15, .75, .66, .05, 1.0, .03, 'frame') for j in range(13)]
    S(p, -1.0, .5, 2.4, .7, .6, 4.4, 'zinc', r=.03); S(p, .4, .5, 3.6, 3.4, .55, .6, 'zinc', r=.03); S(p, -3.4, 1.3, 2.9, 2.0, 2.6, 2.2, 'wall2'); S(p, -3.4, 1.0, 4.02, .9, 1.9, .06, 'frame'); S(p, -3.4, 2.2, 4.1, .16, .12, .14, 'warm'); p.tube([(-3.4, 2.6, 2.9), (-3.4, 7.8, 2.9)], .05, 'zinc', 6); [S(p, -3.4, 4.2 + i * .7, 2.9, 1.5 - i * .2, .04, .04, 'zinc') for i in range(5)]; S(p, -3.4, 7.9, 2.9, .22, .22, .22, 'beacon'); p.lathe([(0, .1), (.35, .12), (.68, .30), (.70, .30), (.36, .08), (0, .05)], 'unit', 20, x=-3.9, y=2.9, z=2.4)
    for i in range(7): p.tube([(-4.6 + i * .3, .12, -.6), (-4.6 + i * .3, .12, 1.4 + i * .15), (-1.4, .12, 1.4 + i * .15)], .035, rnd.choice(('zinc', 'rust', 'frame')), 5)
def bridge(p):
    """a covered walkway, 20 long along x, its floor at 0"""
    S(p, 0, -.15, 0, 20, .3, 3.2, 'wall2'); S(p, 0, 3.0, 0, 20, .22, 3.4, 'zinc')
    for z in (-1.55, 1.55):
        n = 1 if z > 0 else -1; p._add([(-10, .5, z - n * .1), (10, .5, z - n * .1), (10, 2.75, z - n * .1), (-10, 2.75, z - n * .1)][::n], [(0, 0, n)] * 4, [(0, 1, 2, 3)], 'pane'); S(p, 0, .3, z, 20, .5, .10, 'wall2'); S(p, 0, 2.85, z, 20, .16, .14, 'zinc'); S(p, 0, .56, z, 20, .08, .16, 'zinc')
        for i in range(11): S(p, -10 + i * 2, 1.6, z, .14, 2.6, .16, 'zinc')
        for i in range(10): p.tube([(-10 + i * 2, .56 if i % 2 else 2.8, z + n * .06), (-8 + i * 2, 2.8 if i % 2 else .56, z + n * .06)], .045, 'rust', 5)
        S(p, 0, -.36, z * .9, 20, .06, .06, 'tube')
    for i in range(6): S(p, -8 + i * 3.2, -.42, 0, .2, .24, 3.0, 'rust')
def signframe(p):
    """a hanging sign's box and brackets: the face is 2.2 by 9, its middle at 0, facing z"""
    for x in (-1.16, 1.16): S(p, x, 0, 0, .12, 9.3, .34, 'frame')
    for y in (-4.6, 4.6): S(p, 0, y, 0, 2.44, .14, .34, 'frame')
    S(p, 0, 0, 0, 2.24, 9.1, .22, 'frame'); [S(p, -1.75, y, 0, 1.2, .10, .10, 'rust') for y in (-3.4, 0, 3.4)]; [p.tube([(-2.3, y + .9, 0), (-1.2, y + .05, 0)], .03, 'rust', 5) for y in (-3.4, 0, 3.4)]; p.hose((-2.3, 1.5, .1), (-1.2, 2.2, .1), .03, 'frame', .5, None, 5)
def hoarding(p):
    """a lit poster on a steel stand: the picture is 8 by 12, its foot 3 up, facing z"""
    for x in (-3.6, 0, 3.6): S(p, x, 7.5, -.5, .22, 15, .22, 'rust'); p.tube([(x, .2, -4), (x, 9, -.6)], .09, 'rust', 6); p.tube([(x, 5, -2.1), (x, 5, -.6)], .06, 'rust', 6)
    for y in (3, 6, 9, 12, 15): S(p, 0, y, -.4, 8.2, .14, .14, 'rust')
    for x in (-4.1, 4.1): S(p, x, 9, -.05, .18, 12.3, .3, 'zinc')
    for y in (2.9, 15.1): S(p, 0, y, -.05, 8.4, .18, .3, 'zinc')
    S(p, 0, 2.55, .8, 8.4, .06, 1.0, 'zinc'); [p.tube([(-3.5 + i * 1.4, 15.2, 0), (-3.5 + i * 1.4, 15.7, .5), (-3.5 + i * 1.4, 15.5, .95)], .03, 'frame', 5) for i in range(6)]; [S(p, -3.5 + i * 1.4, 15.45, 1.0, .5, .12, .16, 'warm') for i in range(6)]
PIECES = [office, flat, home, balcony, roof, bridge, signframe, hoarding]

if __name__ == '__main__':
    [bpy.data.objects.remove(o) for o in list(bpy.data.objects)]
    if not bpy.context.scene.world: bpy.context.scene.world = bpy.data.worlds.new('w')
    done = []
    for f in PIECES: p = Part(f.__name__); f(p); o = mv.mesh(p); mv.paint(o, p, 0 if f is roof else None); o.hide_render = True; done.append(o); print(p.name, sum(len(q) - 2 for q in p.f), flush=True)
    for o in done: o.hide_render = False
    bpy.ops.export_scene.gltf(filepath=os.path.join(OUT, 'city.glb'), export_format='GLB', export_yup=True, export_normals=True, export_texcoords=True, export_vertex_color='ACTIVE', export_all_vertex_colors=False, export_materials='NONE', export_animations=False)

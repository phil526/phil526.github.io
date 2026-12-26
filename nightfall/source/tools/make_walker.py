"""TETSUGUMO, the walker that holds the last door: a hull slung low between four legs, a turret on top with one eye,
a rotary gun on its right and six launch tubes on its left, and at the back the reactor that has to breathe.
Everything is modelled from numbers with the solids of make_vault.py. walker.js puts it together and walks it.

    /tmp/bvenv/bin/python tools/make_walker.py [--look V[,V]]      writes tools/raw/walker/walker.glb  (pictures: /tmp/home/walker_V.png)
then: gltfpack -i tools/raw/walker/walker.glb -o models/walker.glb -cc -kn -km -kv -vtf -vpf -vc 10 -si 0.4 -se 0.006
Space is the game's own: x right, y up, it faces +z, metres. Thighs and shins run along +z from their joint."""
import bpy, os, sys
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE); OUT = os.path.join(HERE, 'raw', 'walker'); os.makedirs(OUT, exist_ok=True)
import make_vault as mv
from make_vault import Part, spin, pi, sin, cos, tau
# colour (linear), roughness, metal, light group: 1 the eye, 2 small lamps, 3 the reactor, 4 hot barrels
mv.MAT.update({'bone': ((.40, .385, .345), .46, .12, 0), 'olive': ((.115, .120, .098), .52, .18, 0), 'frame': ((.040, .043, .048), .46, .72, 0), 'orange': ((.62, .165, .018), .48, .05, 0), 'soot': ((.020, .018, .017), .70, .3, 0),
    'eye': ((1.0, .035, .015), .22, 0, 1), 'red': ((.34, .018, .012), .42, .05, 0), 'dot': ((1.0, .16, .06), .4, 0, 2), 'heat': ((1.0, .36, .07), .5, 0, 3), 'barrel': ((.10, .10, .11), .30, 1, 4)})
mv.NAMES[:] = list(mv.MAT)
THIGH, SHIN = 1.75, 2.95

class Lean(Part):
    """the same solids with only as many corners as their size needs: small round things get few sides, small blocks sharp edges"""
    def lathe(self, prof, mat, seg=32, *a, **k): R = max(abs(q[0]) for q in prof); return super().lathe(prof, mat, min(seg, max(8, int(10 + 44 * R))), *a, **k)
    def tube(self, pts, r, mat, seg=12, *a, **k): return super().tube(pts, r, mat, min(seg, max(5, int(5 + 90 * (max(r) if hasattr(r, '__len__') else r)))), *a, **k)
    def box(self, x, y, z, w, h, d, mat, r=.006, div=.6): return super().box(x, y, z, w, h, d, mat, 0 if r <= .006 or min(w, h, d) < .045 else r, div)

def hexa(p, x, y, z, w0, h0, w1, h1, d, mat, r=.02, up=0, side=0, div=9):
    """a bevelled block that is w0 by h0 at the back and w1 by h1 at the front; up and side slide the front face over"""
    q = Part('q'); q.box(0, 0, 0, w0, h0, d, mat, r, div); v, n = np.concatenate(q.v), np.concatenate(q.n); k = v[:, 2] / d + .5; sx, sy = 1 + (w1 / w0 - 1) * k, 1 + (h1 / h0 - 1) * k
    dx, dy = v[:, 0] * (w1 / w0 - 1) / d + side / d, v[:, 1] * (h1 / h0 - 1) / d + up / d
    nx, ny = n[:, 0] / sx, n[:, 1] / sy; m = np.stack([nx, ny, n[:, 2] - nx * dx - ny * dy], 1); m /= np.linalg.norm(m, axis=1)[:, None]
    p._add(np.stack([v[:, 0] * sx + side * k + x, v[:, 1] * sy + up * k + y, v[:, 2] + z], 1), m, q.f, mat)
def slab(p, pts, mat, t=.035, gap=.012, into=(0, 0, 1.3)):
    """a flat piece of armour with these corners, cut a little small so that a dark line shows between it and the next; t thick, inwards"""
    q = np.array(pts, float); mid = q.mean(0); n = sum(np.cross(q[i] - mid, q[(i + 1) % len(q)] - mid) for i in range(len(q))); n /= np.linalg.norm(n)
    if n @ (mid - np.array(into, float)) < 0: q, n = q[::-1], -n
    d = q - mid; L = np.linalg.norm(d, axis=1)[:, None]; out = mid + d * (1 - gap / L); top = mid + d * (1 - (gap + .010) / L) + n * .010; v, m, f = [], [], []
    def face(c, w): k = len(v); v.extend(c); m.extend([w] * len(c)); f.append(list(range(k, k + len(c))))
    for i in range(len(q)): j = (i + 1) % len(q); w = np.cross(top[i] - mid, top[j] - mid); w /= np.linalg.norm(w); face([mid + n * .010, top[i], top[j]], w); e = np.cross(top[j] - top[i], n); e /= np.linalg.norm(e); face([top[i], out[i], out[j], top[j]], (e + n) / 2 ** .5); face([out[i], out[i] - n * t, out[j] - n * t, out[j]], e)
    p._add(np.array(v), np.array(m), f, mat)
def bead(p, x, y, z, r, ry=0, rx=0, seg=18):
    """a glass eye in a steel collar, looking along +z before it is turned"""
    with p.at(x, y, z, ry=ry, rx=pi / 2 + rx):
        p.lathe([(r * 1.32, -r * .7), (r * 1.36, r * .18), (r * 1.22, r * .34), (r * 1.04, r * .26), (r * 1.02, -r * .1)], 'gun', seg + 4); p.lathe([(r * cos(a), r * sin(a) * .92) for a in np.linspace(-.05, pi / 2, 6)], 'eye', seg, sharp=3)
def both(p, fn):
    for s in (1, -1): M = np.eye(4); M[0, 0] = s; p.stack.append(p.stack[-1] @ M); fn(s); p.stack.pop()
def bolts(p, pts, r=.016, way='y'): [p.bolt(*q, r, 'steel', way) for q in pts]
def ram(p, a, b, r, k=.55):
    """a hydraulic ram: a fat sleeve, a bright rod, an eye at each end"""
    a, b = np.array(a, float), np.array(b, float); m = a + (b - a) * k; p.tube([a, m], r, 'frame', 14); p.tube([m - (b - a) * .02, m + (b - a) * .03], r * 1.22, 'orange', 14); p.tube([m, b], r * .55, 'bright', 12); [p.cyl(*q, r * 1.5, r * 2.2, 'steel', 16, 'x', .006) for q in (a, b)]

def gear(p, r, w, n, mat='steel', axis='x', x=0, y=0, z=0):
    """a toothed wheel with a dished, drilled face"""
    with p.at(x, y, z, rz=pi / 2 if axis == 'x' else 0, rx=pi / 2 if axis == 'z' else 0):
        p.lathe([(0, -w * .3), (r * .30, -w * .3), (r * .34, -w * .5), (r * .5, -w * .5), (r * .55, -w * .28), (r * .78, -w * .28), (r * .82, -w * .5), (r, -w * .5), (r, w * .5), (r * .82, w * .5), (r * .78, w * .28), (r * .55, w * .28), (r * .5, w * .5), (r * .34, w * .5), (r * .30, w * .3), (0, w * .3)], mat, 30)
        for i in spin(p, n): p.box(0, 0, r + .012, r * tau / n * .52, w * .86, .034, mat, .004)
def coil(p, a, b, r, wire, turns, mat='orange', seg=6):
    a, b = np.array(a, float), np.array(b, float); d = b - a; L = np.linalg.norm(d); d /= L; u = np.cross(d, (1, 0, 0) if abs(d[0]) < .9 else (0, 1, 0)); u /= np.linalg.norm(u); w = np.cross(d, u); N = int(turns * 11)
    p.tube([a + d * L * i / N + r * (u * cos(tau * turns * i / N) + w * sin(tau * turns * i / N)) for i in range(N + 1)], wire, mat, seg)
def lattice(p, x, y, z0, z1, h, n, r=.013, mat='steel'):
    """zigzag bracing between an upper and a lower chord"""
    d = (z1 - z0) / n; [p.tube([(x, y + (h if i % 2 else -h), z0 + i * d), (x, y + (-h if i % 2 else h), z0 + (i + 1) * d)], r, mat, 6) for i in range(n)]
def fins(p, x, y, z, w, h, d, n, mat='steel'): [p.box(x, y, z + (i - (n - 1) / 2) * d / n, w, h, d / n * .42, mat, .003) for i in range(n)]

def hull(p):
    p.box(0, 0, 0, 1.44, .58, 2.44, 'frame', .05, .5); p.box(0, -.33, .05, 1.0, .16, 2.0, 'soot', .04)
    p.lathe([(.78, .28), (.80, .36), (.74, .42), (.70, .42), (.70, .36)], 'steel', 56); [p.bolt(0, .36, .77, .018, 'gun') for i in spin(p, 1)]
    for i in spin(p, 24): p.box(0, .33, .795, .05, .06, .03, 'gun', .006)
    # The head, after the sheet: a low shell of folded plates like a crab's, drawn out to a point on each side, a brow over
    # ten beady eyes, a keel between them with one thin red line in it. All of it stands on a ring in front of the hull.
    with p.at(0, .04, 1.20, rx=pi / 2): p.lathe([(.30, 0), (.50, 0), (.50, .09), (.44, .12), (.30, .12)], 'gun', 36); [p.box(0, .06, .50, .11, .11, .05, 'steel', .008) for i in spin(p, 10)]
    hexa(p, 0, .10, 1.46, 1.02, .46, .34, .20, .66, 'soot', .03, -.02); hexa(p, 0, -.10, 1.44, .60, .26, .26, .20, .52, 'frame', .02, .04)
    p.box(0, .058, 1.915, .12, .013, .02, 'eye', .003)
    def side(s):
        # Over each hip, under the armour: the slewing gear, its motor and the lines that feed them
        for z in (1.0, -1.0):
            gear(p, .33, .10, 26, 'steel', 'y', 1.05, .16, z); p.cyl(1.05, .26, z, .15, .14, 'gun', 24, 'y', .02); p.cyl(1.05, .345, z, .09, .03, 'steel', 20, 'y', .006); p.cyl(1.05, .362, z, .03, .02, 'dot', 12, 'y', .004); gear(p, .13, .09, 12, 'brass', 'y', .66, .30, z + .12); p.cyl(.66, .22, z + .12, .09, .22, 'frame', 20, 'y', .01)
            for k in range(3): p.hose((.60 + k * .05, .32, z - .30 + k * .10), (1.0 + k * .06, .30, z - .16 + k * .12), .022, ('orange', 'rubber', 'copper')[k], -.10, (.02, 0, 0), 7, 10, .06 if k == 1 else 0)
            p.tube([(1.30, .10, z - .20), (1.36, .02, z), (1.30, .10, z + .20)], .022, 'bright', 8)
            p.cyl(1.05, -.06, z, .30, .50, 'gun', 32, 'y', .03); p.cyl(1.05, -.34, z, .24, .08, 'steel', 32, 'y', .015); p.cyl(1.05, -.40, z, .10, .06, 'gun', 20, 'y', .01); p.cyl(1.05, -.43, z, .032, .03, 'dot', 12, 'y', .004)
        # Flank between the hips: an armoured door, grab rail, cable looms, cooling slots
        hexa(p, .80, .02, 0, .16, .50, .16, .50, .82, 'olive', .025); p.box(.895, .06, 0, .03, .32, .60, 'bone', .012); p.box(.915, .06, .0, .012, .02, .44, 'soot', .003); bolts(p, [(.91, y, z) for y in (-.06, .18) for z in (-.26, .26)], .014, 'x')
        p.tube([(.88, .25, -.30), (.98, .27, -.28), (.98, .27, .28), (.88, .25, .30)], .016, 'steel', 8); [p.box(.885, -.20, -.28 + i * .08, .02, .06, .045, 'soot', .003) for i in range(8)]
        for i, m in enumerate(('rubber', 'orange', 'rubber', 'copper')): p.hose((.62, -.26 - i * .03, -1.0 + i * .06), (.62, -.24 - i * .03, 1.0 - i * .07), .028 - .004 * (i % 2), m, .10 + .04 * i, (.10 + i * .02, 0, 0), 8, 14, .10 if i == 2 else 0)
        # Rear: two stacks either side of the reactor
        p.lathe([(.15, 0), (.17, .05), (.17, .44), (.20, .48), (.20, .60), (.16, .60), (.15, .52), (.12, .30), (0, .30)], 'gun', 26, x=.52, y=.16, z=-1.20); p.lathe([(.205, .50), (.212, .50), (.212, .56), (.205, .56)], 'orange', 26, x=.52, y=.16, z=-1.20)
        for i in range(4): p.lathe([(.172, .10 + i * .08), (.186, .11 + i * .08), (.186, .14 + i * .08), (.172, .15 + i * .08)], 'soot', 26, x=.52, y=.16, z=-1.20)
        hexa(p, .56, -.02, -1.46, .34, .40, .42, .56, .46, 'olive', .03); p.box(.56, .06, -1.70, .24, .03, .02, 'dot', .003)
        # Radiator, valves and gauges along the flank; under it the tanks and the pump that shakes when it runs
        fins(p, .93, .10, 0, .05, .30, .52, 13, 'gun'); p.cyl(.95, .28, .34, .045, .03, 'copper', 16, 'x', .005); p.cyl(.95, .28, -.34, .045, .03, 'dot', 16, 'x', .005)
        p.cyl(.44, -.50, .30, .135, .86, 'gun', 24, 'z', .05); [p.cyl(.44, -.50, .30 + q, .145, .035, 'steel', 24, 'z', .006) for q in (-.32, 0, .32)]; p.cyl(.44, -.50, .745, .075, .05, 'steel', 6, 'z', .008); p.cyl(.44, -.50, .772, .030, .03, 'copper', 12, 'z', .004)
        p.tube([(.30, -.46, -.28), (.30, -.62, -.40), (.30, -.62, -.70), (.46, -.44, -.86)], .040, 'copper', 10); p.tube([(.62, -.44, -.10), (.72, -.52, -.30), (.70, -.40, -.62)], .030, 'steel', 8)
        gear(p, .15, .07, 14, 'steel', 'x', .20, -.50, -.46); p.box(.60, -.44, .92, .10, .12, .30, 'orange', .015); fins(p, .60, -.52, .92, .12, .04, .28, 6, 'soot')
        # Ribs that run back round the reactor, with cable between them
        for q in range(4): p.tube([(.30 + .16 * (q % 2 == 0), .40, -.78 - q * .19), (.62 - q * .02, .30, -.86 - q * .20), (.70 - q * .05, .0, -.94 - q * .22), (.52 - q * .06, -.36, -1.0 - q * .20)], .034 - .003 * q, 'bone' if q % 2 == 0 else 'steel', 8)
        p.hose((.66, .14, -.90), (.40, .16, -1.72), .024, 'rubber', .06, (.12, 0, 0), 7, 12); p.hose((.62, -.18, -.95), (.36, -.14, -1.70), .020, 'orange', .10, (.10, 0, 0), 7, 12)
        # Two short spinnerets under the tail that drip sparks
        hexa(p, .17, -.34, -1.62, .13, .13, .06, .06, .40, 'gun', .015, .0); p.cyl(.17, -.34, -1.43, .035, .03, 'heat', 14, 'z', .004)
        # The shell: crown, shoulder and brow, then the point at the side
        P = lambda *q: slab(p, q, 'bone')
        P((0, .53, 1.16), (.36, .47, 1.14), (.31, .42, 1.55), (0, .48, 1.58)); P((0, .48, 1.58), (.31, .42, 1.55), (.13, .245, 1.93), (0, .22, 1.99)); P((.36, .47, 1.14), (.74, .30, 1.16), (.60, .27, 1.54), (.31, .42, 1.55))
        P((.74, .30, 1.16), (1.02, .075, 1.24), (.86, .085, 1.50), (.60, .27, 1.54)); P((.31, .42, 1.55), (.60, .27, 1.54), (.46, .205, 1.82), (.13, .245, 1.93)); P((.60, .27, 1.54), (.86, .085, 1.50), (.70, .10, 1.68), (.46, .205, 1.82))
        hexa(p, .11, .50, 1.36, .05, .05, .035, .03, .40, 'steel', .008, -.03, -.03); bolts(p, [(.16, .505, 1.24), (.30, .48, 1.24), (.52, .39, 1.24), (.28, .435, 1.48), (.50, .33, 1.46)], .015)
        # Its face, set back under the brow, and the cheek that runs down to the jaw
        slab(p, [(.07, .185, 1.90), (.44, .165, 1.78), (.69, .075, 1.64), (.58, -.045, 1.58), (.34, -.075, 1.70), (.08, -.03, 1.88)], 'steel', .05); slab(p, [(.08, -.03, 1.88), (.34, -.075, 1.70), (.30, -.24, 1.56), (.07, -.27, 1.72)], 'bone', .04); slab(p, [(.34, -.075, 1.70), (.58, -.045, 1.58), (.52, -.20, 1.40), (.30, -.24, 1.56)], 'steel', .04)
        slab(p, [(.69, .075, 1.64), (.86, .07, 1.48), (.72, -.05, 1.36), (.58, -.045, 1.58)], 'bone', .04); slab(p, [(0, .20, 1.985), (.055, .16, 1.93), (.045, -.05, 1.935), (0, -.24, 1.90)], 'steel', .04); slab(p, [(0, -.24, 1.90), (.045, -.05, 1.935), (.07, -.27, 1.74), (0, -.33, 1.70)], 'bone', .04)
        bead(p, .185, .075, 1.850, .092, .30, .02, 26)
        for x, y, z, q, h in ((.335, .125, 1.822, .040, .40), (.445, .100, 1.775, .044, .50), (.560, .085, 1.715, .036, .62), (.430, -.005, 1.715, .038, .50)): bead(p, x, y, z, q, h, -.05, 14)
        # What works the jaw: the gear its fang turns on, rams, red and black cable, and a short jointed feeler beside it
        gear(p, .155, .10, 16, 'brass', 'x', .25, -.20, 1.58); p.cyl(.25, -.20, 1.58, .06, .18, 'steel', 18, 'x', .008); p.box(.25, -.14, 1.42, .16, .18, .22, 'frame', .02); ram(p, (.46, .02, 1.36), (.40, -.24, 1.62), .034)
        for k in range(5): p.hose((.40 + .07 * k, .04, 1.18 + .03 * k), (.34 + .06 * k, -.16 + .02 * k, 1.52 - .03 * k), .020 - .002 * (k % 2), ('red', 'rubber', 'red', 'rubber', 'copper')[k], .16, (.05, 0, 0), 6, 9, .05 if k % 2 else 0)
        p.cyl(.56, -.14, 1.50, .062, .10, 'gun', 18, 'x', .01); ram(p, (.56, -.14, 1.50), (.66, -.36, 1.62), .036, .6); p.cyl(.66, -.36, 1.62, .052, .10, 'steel', 16, 'x', .01)
        with p.at(.66, -.36, 1.62, rx=1.32, ry=0): hexa(p, 0, 0, .13, .075, .080, .055, .055, .22, 'bone', .010); p.cyl(0, 0, .26, .036, .075, 'gun', 14, 'x', .006); hexa(p, 0, -.01, .39, .045, .050, .006, .008, .26, 'steel', .003, -.03)
    both(p, side)
    # A drive shaft down the middle of its belly, turning gears at both ends
    p.cyl(0, -.52, .06, .055, 1.80, 'bright', 18, 'z', .01); [gear(p, .20, .09, 16, 'steel', 'z', 0, -.50, q) for q in (-.72, .62)]; [p.box(0, -.46, q, .22, .16, .07, 'gun', .01) for q in (-.40, .30, .90)]
    # The reactor: a drum of coils behind five hoops, which glows harder as it heats
    with p.at(0, .02, -1.40, rx=-pi / 2):
        p.lathe([(.40, -.20), (.40, .12), (.36, .16), (.30, .16), (.30, .02), (0, .02)], 'gun', 40); p.lathe([(.285, .02), (.27, .13), (.18, .20), (0, .22)], 'heat', 36)
        for r in (.10, .19, .27): p.lathe([(r - .012, .21 - r * .32), (r + .012, .21 - r * .32), (r + .012, .27 - r * .32), (r - .012, .27 - r * .32), (r - .012, .21 - r * .32)], 'steel', 36)
        for i in spin(p, 6): p.box(0, .20, .18, .028, .05, .26, 'gun', .006); p.bolt(0, .15, .35, .016, 'steel')
    for i in range(6): p.box(0, .325, -.62 - i * .085, .62, .05, .035, 'gun' if i % 2 else 'soot', .006)
    p.box(0, .30, -.84, .80, .04, .62, 'soot', .01); p.box(0, .302, -.84, .56, .044, .46, 'heat', 0)
def guard(p):
    """shoulder armour over a hip, in two layers. It comes off when it has had enough"""
    hexa(p, 0, .03, -.04, .74, .13, .52, .10, .92, 'bone', .03, -.05, -.05); hexa(p, .02, .115, -.10, .50, .05, .34, .04, .56, 'olive', .014, -.05, -.03); p.box(.33, -.10, -.10, .05, .24, .62, 'bone', .015); p.box(.36, -.08, -.12, .02, .12, .30, 'orange', .006)
    bolts(p, [(x, .10 - .03 * (z > 0), z) for x in (-.28, .27) for z in (-.40, .22)]); [p.box(.362, -.12, -.34 - i * .04, .012, .11, .02, 'soot', .003) for i in range(3)]; p.box(0, -.05, -.02, .56, .03, .76, 'soot', .01); [p.box(-.10 + i * .07, .148, -.10, .03, .012, .30, 'soot', .003) for i in range(4)]
def fang(p):
    """hangs from its gear, swells forward and curls down and back to a point: rings of armour that overlap like a lobster's tail"""
    p.cyl(0, 0, 0, .105, .13, 'gun', 24, 'x', .012); p.cyl(0, 0, 0, .045, .17, 'steel', 6, 'x', .006)
    bend, n = .37, 7; at, h = np.array([0, .01, .03]), -.42
    for k in range(n):
        L = .185 - .010 * k; w0, w1 = .215 * (1 - k / (n + .6)) ** .85, .215 * (1 - (k + 1) / (n + .6)) ** .85; last = k == n - 1; h += bend if k else .25; d = np.array([0, -sin(h), cos(h)]); c = at + d * L / 2
        with p.at(*c, rx=h): hexa(p, 0, 0, 0, w0 * 1.10, w0 * 1.18, (w1 if not last else .006), (w1 * 1.1 if not last else .010), L * 1.18, 'bone' if k % 2 == 0 else 'steel', .010 if k < 4 else .004); p.box(0, w0 * .56, -L * .2, w0 * .24, .012, L * .6, 'gun', 0) if k < 5 else None
        at = at + d * L
    ram(p, (0, -.09, .05), (0, -.19, .24), .024)
def sleeve(p):
    """half of a ram that really moves: walker.js points it at the other half"""
    for s in (1, -1): x = .075 * s; p.cyl(x, 0, 0, .055, .07, 'steel', 18, 'x', .008); p.cyl(x, 0, .27, .046, .46, 'gun', 18, 'z', .008); p.cyl(x, 0, .49, .056, .05, 'orange', 18, 'z', .008); p.cyl(x, 0, .12, .052, .03, 'steel', 18, 'z', .004); p.tube([(x + .05 * s, 0, .10), (x + .075 * s, .02, .20), (x + .05 * s, 0, .42)], .010, 'copper', 6)
def rod(p):
    for s in (1, -1): x = .075 * s; p.cyl(x, 0, 0, .050, .07, 'steel', 18, 'x', .008); p.cyl(x, 0, .31, .025, .60, 'bright', 14, 'z')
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
    p.box(0, .24, .74, .60, .17, .22, 'soot', .02); [bead(p, x, .245 + y, .865, q, x * .8, 0, 18) for x, y, q in ((-.085, 0, .062), (.085, 0, .062), (-.19, .03, .030), (.19, .03, .030))]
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
    # A searchlight on a yoke, a tracking dish that sweeps with the head, cooling lines over the brow
    p.box(0, .545, .30, .12, .14, .12, 'gun', .015); p.box(.0, .60, .30, .34, .05, .10, 'gun', .01); both(p, lambda s: (p.box(.16, .68, .30, .03, .18, .09, 'steel', .008), p.hose((.20, .50, -.70), (.34, .40, .52), .020, 'rubber' if s > 0 else 'copper', -.10, (.05, 0, 0), 7, 14, .07), gear(p, .13, .06, 14, 'brass', 'x', .60, .02, -.40), p.tube([(.50, .06, -.62), (.70, -.02, -.52), (.72, .02, -.10), (.66, .06, .26)], .026, 'steel', 8)))
    p.cyl(0, .70, .32, .115, .17, 'gun', 28, 'z', .02); p.cyl(0, .70, .415, .092, .02, 'lens', 28, 'z', .004); p.cyl(0, .70, .424, .026, .012, 'dot', 14, 'z', .003); fins(p, 0, .72, .22, .20, .20, .10, 5, 'soot')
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
    # Two rails with bracing between them: everything that works the knee can be seen through it
    L = THIGH; p.cyl(0, 0, 0, .17, .36, 'gun', 30, 'x', .02); gear(p, .20, .07, 18, 'steel', 'x', .0, 0, 0)
    both(p, lambda s: (p.box(.115, .075, L / 2, .045, .055, L - .16, 'frame', .012), p.box(.115, -.105, L / 2, .045, .055, L - .16, 'frame', .012), lattice(p, .115, -.015, .22, L - .22, .075, 7), p.hose((.15, .05, .12), (.15, .03, L - .12), .020, 'rubber', .05, (.08, 0, 0), 7, 14, .06), p.hose((.13, -.06, .10), (.14, -.05, L - .10), .013, 'orange', .07, (.11, 0, 0), 6, 12), bolts(p, [(.142, y, z) for y in (.075, -.105) for z in (.30, .62, .94, 1.26)], .014, 'x')))
    p.cyl(0, -.01, L * .47, .062, L * .62, 'gun', 20, 'z', .01); p.cyl(0, -.01, L * .86, .030, .34, 'bright', 14, 'z'); coil(p, (0, -.01, L * .30), (0, -.01, L * .74), .082, .013, 9)
    for z in (.36, .88, 1.38): p.box(0, -.015, z, .25, .25, .05, 'gun', .012)
    # Armour on the outside only, in overlapping scales
    hexa(p, 0, .19, .46, .38, .13, .44, .16, .52, 'bone', .03, .02); hexa(p, 0, .215, .98, .46, .16, .42, .15, .46, 'bone', .03, .0); hexa(p, 0, .215, 1.40, .40, .14, .28, .11, .36, 'bone', .025, -.03); hexa(p, 0, .30, .74, .20, .035, .22, .035, .62, 'olive', .010, .02); p.box(0, .275, 1.205, .36, .05, .04, 'orange', .008); [p.box(.0, .307, 1.02 + i * .05, .14, .012, .02, 'soot', .002) for i in range(3)]
    both(p, lambda s: (bolts(p, [(.17, .285, .36), (.17, .305, .90)], .016), p.box(.232, .20, 1.0, .014, .07, .30, 'soot', .003)))
    p.cyl(0, 0, L, .19, .30, 'gun', 34, 'x', .025); both(p, lambda s: (gear(p, .235, .07, 22, 'steel', 'x', .185, 0, L), p.cyl(.235, 0, L, .13, .04, 'bone', 30, 'x', .012), p.cyl(.262, 0, L, .055, .03, 'dot', 18, 'x', .006)))
    hexa(p, 0, .20, L + .02, .26, .12, .20, .07, .40, 'olive', .025, -.04)
def shin(p):
    L = SHIN; both(p, lambda s: (hexa(p, .085, .02, L * .44, .05, .15, .035, .08, L * .84, 'frame', .012, -.01, -.045), lattice(p, .078, .0, .30, 1.75, .050, 8, .011), p.hose((.12, -.08, .10), (.06, -.05, 2.1), .017, 'rubber', .03, (.08, -.04, 0), 7, 14, .06), p.hose((.10, .02, .05), (.05, .03, 1.7), .011, 'copper', .02, (.10, 0, 0), 6, 12)))
    p.cyl(0, 0, 0, .13, .26, 'steel', 26, 'x', .015); [p.box(0, -.005, z, .20 - z * .035, .17 - z * .02, .05, 'gun', .01) for z in (.42, .95, 1.50, 2.02)]
    # Plates down the outside; the front of the knee carries a spur
    hexa(p, 0, .15, .44, .38, .18, .33, .16, .70, 'bone', .035, -.02); hexa(p, 0, .125, 1.09, .31, .15, .24, .12, .52, 'bone', .03, -.02); hexa(p, 0, .095, 1.66, .22, .11, .15, .08, .52, 'bone', .025, -.02); hexa(p, 0, .245, .42, .20, .045, .16, .035, .50, 'olive', .012, -.02); hexa(p, 0, .12, -.26, .09, .05, .27, .19, .36, 'bone', .02, .03); hexa(p, 0, .13, -.52, .02, .02, .085, .05, .18, 'steel', .004, .0)
    p.box(0, .19, .815, .27, .05, .05, 'orange', .01); p.box(0, .155, 1.375, .19, .04, .04, 'orange', .008); [p.box(0, .238 - i * .003, .58 + i * .05, .12, .012, .022, 'soot', .002) for i in range(4)]
    # The shock absorber over the foot
    p.cyl(0, 0, L - .55, .060, .50, 'gun', 20, 'z', .01); p.cyl(0, 0, L - .30, .036, .30, 'bright', 14, 'z'); coil(p, (0, 0, L - .76), (0, 0, L - .32), .088, .017, 6); p.cyl(0, 0, L - .80, .105, .05, 'steel', 22, 'z', .008); p.cyl(0, 0, L - .29, .105, .05, 'steel', 22, 'z', .008)
    p.cyl(0, 0, L - .24, .110, .26, 'gun', 24, 'x', .012); p.cyl(0, 0, L - .24, .05, .30, 'dot', 16, 'x', .006)
def foot(p):
    """stands level: origin at the ankle, sole .24 below"""
    p.lathe([(0, -.24), (.22, -.24), (.26, -.21), (.24, -.13), (.13, -.05), (.11, .05), (0, .05)], 'gun', 28); p.lathe([(.245, -.20), (.268, -.20), (.268, -.17), (.245, -.17)], 'orange', 28); gear(p, .17, .05, 16, 'steel', 'y', 0, -.05, 0)
    for i in spin(p, 4, pi / 4):
        with p.at(0, -.09, .22, rx=.26):
            p.cyl(0, 0, 0, .06, .20, 'steel', 18, 'x', .008); hexa(p, 0, .01, .19, .19, .14, .12, .09, .36, 'bone', .02); p.box(0, .085, .16, .08, .025, .22, 'olive', .006)
            with p.at(0, 0, .37, rx=.42): p.cyl(0, 0, 0, .045, .13, 'gun', 16, 'x', .006); hexa(p, 0, -.005, .15, .085, .085, .018, .020, .32, 'steel', .008, -.03)
        ram(p, (.0, .03, .10), (0, .01, .34), .024)
PIECES = [hull, cover, guard, fang, turret, barrels, hip, thigh, shin, foot, sleeve, rod]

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
    for sx in (1, -1): put('fang', B @ T(sx * .25, -.20, 1.58) @ RY(sx * .05) @ RX(.15))
    def aim(M, a, b):
        a, b = M @ Vector(a), Vector(b); z = (b - a).normalized(); x = (M.to_3x3() @ Vector((1, 0, 0))).normalized(); y = z.cross(x); return Matrix(((x.x, y.x, z.x, a.x), (x.y, y.y, z.y, a.y), (x.z, y.z, z.z, a.z), (0, 0, 0, 1)))
    for sx in (1, -1):
        for sz in (1, -1):
            put('guard', B @ T(sx * 1.04, .43, sz * 1.0) @ (RY(0) if sz > 0 else RY(pi)))
            hipy = np.arctan2(sx * 1.9, sz * 1.7); hx = B @ T(sx * 1.05, -.06, sz) @ RY(hipy); put('hip', hx); fwd, drop = 2.15, H - .06 - .24; d = np.hypot(fwd, drop); up = np.arccos((THIGH ** 2 + d * d - (SHIN - .24) ** 2) / (2 * THIGH * d)) - np.arctan2(drop, fwd); th = hx @ T(0, 0, .38) @ RX(-up); put('thigh', th)
            k = th @ T(0, 0, THIGH); foot_ = hx @ T(0, -drop, .38 + fwd); v = k.inverted() @ foot_.translation; a = np.arctan2(-v.y, v.z); S = k @ RX(a); put('shin', S); q1, q2 = th @ Vector((0, -.20, .82)), S @ Vector((0, -.17, .62)); put('sleeve', aim(th, (0, -.20, .82), q2)); put('rod', aim(S, (0, -.17, .62), q1)); q1, q2 = hx @ Vector((0, -.24, .20)), th @ Vector((0, -.19, .56)); put('sleeve', aim(hx, (0, -.24, .20), q2)); put('rod', aim(th, (0, -.19, .56), q1)); put('foot', T(*foot_.translation) @ RY(hipy))
    for o, _ in made: o.hide_render = True
    w = bpy.data.worlds.new('w2'); sc.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.10, .11, .12, 1)
    for at, e, size, col in (((5, -6, 8), 1500, 4, (1, .86, .66)), ((-7, 2, 5), 900, 3, (.6, .75, 1)), ((0, 7, 6), 900, 4, (1, .6, .4))): l = bpy.data.lights.new('l', 'AREA'); l.energy, l.size, l.color = e, size, col; q = bpy.data.objects.new('l', l); q.location = at; q.rotation_euler = (Vector((0, 0, 2)) - q.location).to_track_quat('-Z', 'Y').to_euler(); bpy.context.collection.objects.link(q)
    bpy.ops.mesh.primitive_plane_add(size=60); f = bpy.data.materials.new('f'); f.use_nodes = True; b = f.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value = (.09, .09, .085, 1); b.inputs['Roughness'].default_value = .4; bpy.context.object.data.materials.append(f)
    c = bpy.data.objects.new('c', bpy.data.cameras.new('c')); bpy.context.collection.objects.link(c); sc.camera = c
    for n in views: e, t, lens = {'front': ((-4.2, -8.2, 1.6), (0, 0, 2.2), 38), 'rear': ((5.4, 7.4, 3.4), (0, 0, 2.1), 38), 'close': ((-1.9, -4.0, 3.0), (-.1, -.8, 2.75), 40), 'eye': ((0, -7.5, 1.57), (0, 0, 2.3), 30), 'face': ((-1.4, -4.6, 2.35), (0, -1.6, 2.45), 46), 'side': ((-4.4, -2.6, 2.7), (0, -1.4, 2.45), 50)}[n]; c.location = e; c.rotation_euler = (Vector(t) - c.location).to_track_quat('-Z', 'Y').to_euler(); c.data.lens = lens; sc.render.filepath = '/tmp/home/walker_%s.png' % n; bpy.ops.render.render(write_still=True)

if __name__ == '__main__':
    [bpy.data.objects.remove(o) for o in list(bpy.data.objects)]; made = []
    if not bpy.context.scene.world: bpy.context.scene.world = bpy.data.worlds.new('w')
    for f in PIECES: p = Lean(f.__name__); f(p); made.append((mv.mesh(p), p)); print(f.__name__, sum(len(q) - 2 for q in p.f), flush=True)
    if '--look' in sys.argv: picture(made, sys.argv[sys.argv.index('--look') + 1].split(',')); sys.exit()
    for o, _ in made: o.hide_render = True
    for o, p in made: o.hide_render = False; mv.paint(o, p, None); o.hide_render = True
    for o, _ in made: o.hide_render = False
    bpy.ops.export_scene.gltf(filepath=os.path.join(OUT, 'walker.glb'), export_format='GLB', export_yup=True, export_normals=True, export_texcoords=True, export_vertex_color='ACTIVE', export_all_vertex_colors=False, export_materials='NONE', export_animations=False)

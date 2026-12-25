"""Kurogane, the mercenary on the top floor: two metres of scarred man with most of him replaced.
A photographic face, chest and sword arm (MakeHuman, CC0) with synthetic muscle, armour, pistons, cables and a
reactor built into them. Everything is modelled here and baked with Cycles to two sets of maps.

    /tmp/bvenv/bin/python tools/make_boss.py                         writes tools/raw/boss/*
    ... --save FILE.blend                                            the finished man for stills
pack_boss.sh turns the result into models/troops/kurogane.*  The moves are make_elite.py's, solved for his build."""
import sys, os, math, random
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import mhdata as mh, numpy as _np
def bulk(v):
    """a barrel of a chest: wider and deeper from the waist up, arms carried out with it, head and hips left alone (tenths of a metre, y up)"""
    step = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(_np.clip((x - a) / (b - a), 0, 1)); x = _np.abs(v[:, 0]); t = step(1.2, 3.4, v[:, 1]) * (1 - step(5.35, 6.1, v[:, 1]) * (x < 1.3)); t = _np.maximum(t, step(1.75, 2.3, x) * (v[:, 1] > -.8))
    v[:, 0] += _np.sign(v[:, 0]) * _np.minimum(x, 1.9) * .17 * t; v[:, 2] *= 1 + .13 * t * (x < 2.4)
mh.PERSON = getattr(mh, 'PERSON', None) or (dict(gender='male', race={'caucasian': 1.0}, muscle='max', weight='average', height='max', hw=.62, tall=2.08), {
    'head/head-rectangular': .5, 'head/head-square': .55, 'head/head-age-incr': .7, 'head/head-fat-decr': .8, 'cheek/l-cheek-bones-incr': .9, 'cheek/l-cheek-volume-decr': .8, 'cheek/l-cheek-inner-decr': .4,
    'chin/chin-width-incr': .6, 'chin/chin-bones-incr': .5, 'eyebrows/eyebrows-trans-forward': .9, 'eyebrows/eyebrows-trans-down': .7, 'eyebrows/eyebrows-angle-down': .9, 'forehead/forehead-temple-decr': .5, 'forehead/forehead-trans-backward': .3,
    'nose/nose-hump-incr': .5, 'nose/nose-greek-incr': .3, 'eyes/l-eye-height2-decr': .7, 'eyes/l-eye-height1-decr': .3, 'eyes/l-eye-bag-incr': .6, 'neck/neck-scale-horiz-incr': .9, 'neck/neck-scale-depth-incr': .7, 'neck/neck-back-scale-depth-incr': .6,
    'armslegs/l-upperarm-shoulder-muscle-incr': 1.0, 'armslegs/r-upperarm-shoulder-muscle-incr': 1.0, 'armslegs/l-upperarm-muscle-incr': 1.0, 'armslegs/r-upperarm-muscle-incr': 1.0, 'armslegs/l-lowerarm-muscle-incr': .9, 'armslegs/r-lowerarm-muscle-incr': .9,
    'armslegs/l-upperleg-muscle-incr': .8, 'armslegs/r-upperleg-muscle-incr': .8, 'armslegs/l-lowerleg-muscle-incr': .6, 'armslegs/r-lowerleg-muscle-incr': .6, 'armslegs/l-hand-scale-incr': .5, 'armslegs/r-hand-scale-incr': .4, **{'armslegs/%s-%s-scale-%s-incr' % (d, q, a): w for d in 'lr' for q, w in (('upperarm', .8), ('lowerarm', .6), ('upperleg', .5), ('lowerleg', .4)) for a in ('horiz', 'depth')}}, bulk)
import make_hero as he
from make_hero import vm, mp, mt, up, np, bpy, bmesh, Vector, Matrix, P, REG, VW, FV, OBJ_G, Part, joint, mt_joint, body_part, worn, M, EL, ER, load, material, S
from mathutils.bvhtree import BVHTree
he.OUT = OUT = os.path.join(HERE, 'raw', 'boss'); os.makedirs(OUT, exist_ok=True); ARG = he.ARG; V = Vector; pi = math.pi
[bpy.data.objects.remove(o) for o in list(bpy.data.objects)]

vm.MAT.update({
    'kuro': vm.surface('kuro', (.0135, .0140, .0165), .30, .82, wear=.95, wearcol=(.36, .37, .39), radius=.0030, scratch=.9, grime=.55, tone=.3),
    'kuro2': vm.surface('kuro2', (.036, .038, .043), .38, .80, wear=.9, wearcol=(.42, .43, .45), radius=.0024, scratch=.8, grime=.5),
    'steel': vm.surface('steel', (.24, .245, .255), .26, .96, wear=.8, wearcol=(.62, .63, .65), radius=.0022, scratch=1.0, grime=.75),
    'blood': vm.surface('blood', (.115, .0060, .0075), .24, .25, wear=.8, wearcol=(.20, .16, .15), radius=.0026, scratch=.7, grime=.6),
    'bonew': vm.surface('bonew', (.34, .31, .26), .42, .1, wear=.4, wearcol=(.5, .48, .42), radius=.0016, grime=.85),
    'hose': vm.surface('hose', (.010, .010, .011), .48, .0, wear=.2, wearcol=(.06, .06, .06), bump=.5, bscale=700),
    'ragged': vm.surface('ragged', (.060, .0045, .006), .9, .0, bump=1.0, bscale=520, tone=.45, grime=.6),
    'dish': vm.surface('dish', (.30, .30, .31), .18, 1.0, wear=.3, grime=.5),
    'gilt': vm.surface('gilt', (.40, .245, .085), .30, .95, wear=.6, wearcol=(.66, .47, .22), radius=.0014, grime=.7),
    'lace': vm.surface('lace', (.190, .0085, .011), .72, .0, wear=.15, wearcol=(.05, .005, .006), bump=1.0, bscale=1400, tone=.4, grime=.7),
    'strap': vm.surface('strap', (.020, .0135, .0105), .55, .0, wear=.5, wearcol=(.09, .06, .045), bump=.8, bscale=420, tone=.4, grime=.5)})
def mokume(name, of, col, freq=7.0, scale=11.0, wide=.10):
    """a copy of a metal with flowing lines of another beaten into it, like the grain of a forged blade"""
    m = vm.MAT[of].copy(); m.name = name; t = m.node_tree; N = t.nodes; link = t.links.new; b = N['Principled BSDF']; geo = N.new('ShaderNodeNewGeometry'); no = N.new('ShaderNodeTexNoise'); no.inputs['Scale'].default_value = scale; no.inputs['Detail'].default_value = 1.4; link(geo.outputs['Position'], no.inputs['Vector']); x = no.outputs[0]
    for op, k in (('MULTIPLY', freq), ('FRACT', None), ('SUBTRACT', .5), ('ABSOLUTE', None)):
        q = N.new('ShaderNodeMath'); q.operation = op; link(x, q.inputs[0]); x = q.outputs[0]
        if k is not None: q.inputs[1].default_value = k
    q = N.new('ShaderNodeMapRange'); q.interpolation_type = 'SMOOTHSTEP'; link(x, q.inputs[0]); q.inputs[1].default_value = wide; q.inputs[2].default_value = wide * .45; e = N.new('ShaderNodeMix'); e.data_type = 'RGBA'; link(q.outputs[0], e.inputs['Factor']); link(b.inputs['Base Color'].links[0].from_socket, e.inputs[6]); e.inputs[7].default_value = (*col, 1); link(e.outputs[2], b.inputs['Base Color'])
    vm.MAT[name] = m
mokume('kuroin', 'kuro', (.30, .19, .070)); mokume('bloodin', 'blood', (.36, .22, .075), 6, 13)
faces = [list(dict.fromkeys(f)) for f in FV.tolist() if max(f) < 13380]; TREE = BVHTree.FromPolygons([tuple(p) for p in P], faces)
AT = P[:13380]

# ------------------------------------------------------------------ building on a limb
PIECES = []
def piece(bm, mat, bone=None, w=None, smooth=False, ang=36, bev=0):
    """a solid piece. bone: moves with one bone; w: weights; neither: follows the body under it"""
    if bev: bmesh.ops.bevel(bm, geom=[e for e in bm.edges if len(e.link_faces) == 2 and e.calc_face_angle(0) > .6], offset=bev, segments=1, affect='EDGES')
    if not smooth: bm.normal_update(); bmesh.ops.split_edges(bm, edges=[e for e in bm.edges if len(e.link_faces) == 2 and e.calc_face_angle(0) > math.radians(ang)])
    o = vm.add('gear', bm, mat, True)
    if bone or w: PIECES.append((o, w or {bone: 1.0}))
    else: PIECES.append((o, None))
    return o
class Limb:
    """a stretch of the body seen as a tube: t runs from a (0) to b (1), the angle from the front round to his left"""
    def __init__(self, a, b, bone, front=(0, -1, 0), nt=44, na=72, cap=.30, soft=2):
        self.A, self.B = V(a), V(b); self.bone = bone; self.ax = (self.B - self.A).normalized(); self.L = (self.B - self.A).length; f = V(front); self.up = (f - self.ax * f.dot(self.ax)).normalized(); self.rt = self.ax.cross(self.up)
        if self.rt.x < 0: self.rt = -self.rt
        self.nt, self.na = nt, na; r = np.zeros((nt + 1, na))
        for i in range(nt + 1):
            c = self.A + self.ax * (self.L * (i / nt * 1.3 - .15))
            for j in range(na): h = TREE.ray_cast(c, self.way(2 * pi * j / na))[3]; r[i, j] = min(h or cap, cap)
        for _ in range(soft): r = (np.roll(r, 1, 1) + 2 * r + np.roll(r, -1, 1)) / 4; q = np.pad(r, ((1, 1), (0, 0)), 'edge'); r = (q[:-2] + 2 * r + q[2:]) / 4
        self.r = r
    def way(self, a): return self.up * math.cos(a) + self.rt * math.sin(a)
    def rad(self, t, a):
        x = min(max((t + .15) / 1.3, 0), 1) * self.nt; y = (a / (2 * pi) % 1) * self.na; i, j = min(int(x), self.nt - 1), int(y); u, v = x - i, y - j; r = self.r; j, k = j % self.na, (j + 1) % self.na
        return (r[i, j] * (1 - v) + r[i, k] * v) * (1 - u) + (r[i + 1, j] * (1 - v) + r[i + 1, k] * v) * u
    def pt(self, t, a, off=0.0): return self.A + self.ax * (self.L * t) + self.way(a) * (self.rad(t, a) + off)
    def plate(self, t0, t1, a0, a1, off=.012, thick=.010, mat='kuro', slant0=0, slant1=0, ridge=0, taper0=0, taper1=0, flare=0, notch=None, nt=9, na=12, bone=None, w=None, bev=.0016):
        """armour lying over the limb: slants cut its ends, tapers narrow them, ridge is a keel along the middle, flare lifts the far end"""
        bm = bmesh.new(); top, bot = [], []; mid, half = (a0 + a1) / 2, (a1 - a0) / 2
        for i in range(nt + 1):
            u = i / nt; r1, r2 = [], []; k = 1 - taper0 * max(0, 1 - u * 3) - taper1 * max(0, u * 3 - 2)
            for j in range(na + 1):
                v = j / na; a = mid + half * (v * 2 - 1) * k; s0, s1 = t0 + slant0 * (v - .5), t1 + slant1 * (v - .5); t = s0 + (s1 - s0) * u; o = off + ridge * math.exp(-((v - .5) / .16) ** 2) + flare * u * u
                if notch and notch[0] < u < notch[1] and notch[2] < v < notch[3]: o -= notch[4]
                r1.append(bm.verts.new(self.pt(t, a, o))); r2.append(bm.verts.new(self.pt(t, a, o - thick)))
            top.append(r1); bot.append(r2)
        for i in range(nt):
            for j in range(na): bm.faces.new((top[i][j], top[i][j + 1], top[i + 1][j + 1], top[i + 1][j])); bm.faces.new((bot[i][j], bot[i + 1][j], bot[i + 1][j + 1], bot[i][j + 1]))
            for j in (0, na): bm.faces.new((top[i][j], top[i + 1][j], bot[i + 1][j], bot[i][j]))
        for j in range(na):
            for i in (0, nt): bm.faces.new((top[i][j], bot[i][j], bot[i][j + 1], top[i][j + 1]))
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces); return piece(bm, mat, bone or (None if w else self.bone), w, bev=bev)
    def band(self, t0, t1, off, thick, mat, n=44, nt=3, **k): return self.plate(t0, t1, -pi, pi, off=off, thick=thick, mat=mat, nt=nt, na=n, bev=0, **k)
    def piston(self, a, t0, t1, off=.012, r=.011, bone=None):
        p, q = self.pt(t0, a, off), self.pt(t1, a, off); d = q - p; b = bone or self.bone
        piece(vm.rod(p, p + d * .58, r, None, 18), 'kuro2', b); piece(vm.rod(p + d * .5, q, r * .52, None, 14), 'dish', b, smooth=True)
        for u, l, g in ((.0, .06, 1.25), (.16, .03, 1.18), (.50, .09, 1.22), (.96, .06, 1.1)): piece(vm.rod(p + d * u, p + d * (u + l), r * g, None, 18), 'steel', b)
    def bolt(self, t, a, off, r=.0052):
        c = self.pt(t, a, off); n = self.way(a); o = piece(vm.rod(c - n * .003, c + n * .0032, r, r * .86, 12), 'steel', self.bone); piece(vm.rod(c + n * .003, c + n * .0036, r * .5, None, 6), 'dark', self.bone)
    def lamp(self, t0, t1, a, off, wide=.05, n=8, mat='red', bone=None):
        bm = bmesh.new(); q = [(bm.verts.new(self.pt(t0 + (t1 - t0) * i / n, a - wide, off)), bm.verts.new(self.pt(t0 + (t1 - t0) * i / n, a + wide, off))) for i in range(n + 1)]
        for x, y in zip(q, q[1:]): bm.faces.new((x[0], x[1], y[1], y[0]))
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
        if next(iter(bm.faces)).normal.dot(self.way(a)) < 0: bmesh.ops.reverse_faces(bm, faces=bm.faces[:])
        return piece(bm, mat, bone or self.bone, smooth=True)
def hose(points, r, bone=None, mat='hose', rings=0, w=None):
    piece(vm.tube(points, r, 9, 7), mat, bone, w, smooth=True)
    if rings:
        q = [V(p) for p in points]
        for k in (0, -1): d = (q[1] - q[0] if k == 0 else q[-1] - q[-2]).normalized(); piece(vm.rod(q[k] - d * r * 1.1, q[k] + d * r * 1.6, r * 1.45, None, 14), 'steel', bone, w)
def disc(c, n, r, h, mat, bone=None, seg=32, inner=0, w=None):
    c, n = V(c), V(n).normalized()
    bm = vm.rod(c, c + n * h, r, r * .95, seg)
    return piece(bm, mat, bone, w)
def cord(points, r=.0026, mat='lace', bone=None, w=None): return piece(vm.tube(points, r, 5, 2), mat, bone, w, smooth=True)
def glyph(words, c, n, up, size, mat, bone=None, w=None, bare=False):
    """a character cut out of flat metal, facing n"""
    cu = bpy.data.curves.new('t', 'FONT'); cu.body = words; cu.size = size; cu.align_x = 'CENTER'; cu.align_y = 'CENTER'; cu.resolution_u = 2; cu.offset = .012 * size; cu.font = bpy.data.fonts.load(vm.FONT, check_existing=True)
    ob = bpy.data.objects.new('t', cu); bpy.context.scene.collection.objects.link(ob); me = bpy.data.meshes.new_from_object(ob.evaluated_get(bpy.context.evaluated_depsgraph_get())); bpy.data.objects.remove(ob); bm = bmesh.new(); bm.from_mesh(me); bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=size * .004)
    n = V(n).normalized(); up = V(up); up = (up - n * up.dot(n)).normalized(); x = up.cross(n); bm.transform(Matrix.Translation(V(c)) @ Matrix((x, up, n)).transposed().to_4x4()); bm.normal_update(); bmesh.ops.reverse_faces(bm, faces=[f for f in bm.faces if f.normal.dot(n) < 0]); bm.normal_update()
    return bm if bare else piece(bm, mat, bone, w)
def lay(x, z, front=True):
    """a point on the chest or back"""
    h = TREE.ray_cast(V((x, -1 if front else 1, z)), V((0, 1 if front else -1, 0)))
    return h[0], h[1]
def sheet(rows, thick, mat, out, bone=None, w=None, bev=0, smooth=False):
    """a plate through a grid of points, thickened away from the side that faces `out`"""
    q = np.array([[tuple(p) for p in r] for r in rows]); du = np.gradient(q, axis=0); dv = np.gradient(q, axis=1); n = np.cross(du, dv); n /= np.linalg.norm(n, axis=2, keepdims=True) + 1e-9
    if (n * np.array(tuple(out))).sum() < 0: n = -n
    return skin_over(q.reshape(-1, 3), (q - n * thick).reshape(-1, 3), [[i * q.shape[1] + j, i * q.shape[1] + j + 1, (i + 1) * q.shape[1] + j + 1, (i + 1) * q.shape[1] + j] for i in range(q.shape[0] - 1) for j in range(q.shape[1] - 1)], n.reshape(-1, 3), mat, bone, w, bev, smooth)
def skin_over(top, bot, fs, n, mat, bone, w, bev, smooth):
    """two copies of a surface joined round the open edges"""
    f = fs[0]; c = np.cross(top[f[1]] - top[f[0]], top[f[-1]] - top[f[0]]); fs = [g[::-1] for g in fs] if c @ n[f[0]] < 0 else fs
    bm = bmesh.new(); A = [bm.verts.new(tuple(p)) for p in top]; B = [bm.verts.new(tuple(p)) for p in bot]; seen = {}
    for g in fs:
        for i, j in zip(g, g[1:] + g[:1]): seen[i, j] = 1
    for g in fs:
        bm.faces.new([A[i] for i in g]); bm.faces.new([B[i] for i in g[::-1]])
        for i, j in zip(g, g[1:] + g[:1]):
            if (j, i) not in seen: bm.faces.new((A[j], A[i], B[i], B[j]))
    return piece(bm, mat, bone, w, bev=bev, smooth=smooth)
def shell(name, test, off, thick, mat, bone=None, w=None, relief=None, bev=0):
    """a hard shell grown from the body's own faces"""
    b = body_part(name, test); n = b.normals(); used = sorted({i for f in b.faces for i in f}); at = {i: k for k, i in enumerate(used)}; n = n[used]; top = P[used] + n * (off + np.array([relief(P[i]) if relief else 0 for i in used]))[:, None]
    return skin_over(top, top - n * abs(thick), [[at[i] for i in f] for f in b.faces], n, mat, bone, w, bev, False)

J = joint; pel = J('pelvis'); sp1, sp2, sp3 = J('spine-1'), J('spine-2'), J('spine-3'); neck = J('neck'); hd = J('head')
sL, sR, eL, eR, hL, hR = (J(k) for k in ('l-shoulder', 'r-shoulder', 'l-elbow', 'r-elbow', 'l-hand', 'r-hand'))
def arms():
    for sd, sx, Sx, E, H in (('l', 1, sL, eL, hL), ('r', -1, sR, eR, hR)):
        big = 1.0 if sd == 'l' else .55; f = Limb(E, H, 'lowerarm_' + sd, (0, -.35, 1)); s = sx; T = lambda t0, t1, a0, a1, **k: f.plate(t0, t1, *((a0, a1) if s > 0 else (-a1, -a0)), **k)
        # forearm: a heavy blade on top, flanks that open like gills, pistons underneath
        T(.10, .90, -.62, .62, off=.026 * big + .008, thick=.016, ridge=.010, taper1=.45, slant0=.05, notch=(.30, .78, .42, .58, .006), nt=16, na=16, flare=-.006)
        T(.16, .84, .74, 1.55, off=.022 * big + .006, thick=.013, mat='kuro2', slant0=-.08, slant1=.06); T(.16, .84, -1.55, -.74, off=.022 * big + .006, thick=.013, mat='kuro2', slant0=.08, slant1=-.06)
        for k in range(4): T(.24 + .13 * k, .33 + .13 * k, .86, 1.44, off=.031 * big + .008, thick=.010, mat='kuro', slant0=-.05, slant1=-.05, flare=.006, nt=3, na=6); T(.24 + .13 * k, .33 + .13 * k, -1.44, -.86, off=.031 * big + .008, thick=.010, mat='kuro', slant0=.05, slant1=.05, flare=.006, nt=3, na=6)
        f.lamp(.33, .72, 0, .026 * big + .0135, .055)
        for a in (2.0, 2.55, -2.0, -2.55): f.piston(a, .10, .86, .010, .0105)
        f.band(.90, .97, .012, .016, 'steel'); f.band(.965, .985, .016, .018, 'kuro'); f.band(.0, .075, .016, .02, 'kuro2'); f.lamp(.918, .952, .9 * s, .0135, .30); f.lamp(.918, .952, -.9 * s, .0135, .30)
        for t in (.20, .80): [f.bolt(t, a, .022 * big + .0075) for a in (.86, 1.42, -.86, -1.42)]
        # elbow: a big hub either side and a spike behind
        ax = V(H - E).normalized().cross(V(E - Sx).normalized()); ax = ax.normalized() if ax.length > .05 else V((0, 0, 1))
        for q in (-1, 1):
            c = V(E) + ax * q * .050; disc(c, ax * q, .040, .014, 'kuro', 'lowerarm_' + sd); disc(c + ax * q * .013, ax * q, .029, .006, 'steel', 'lowerarm_' + sd); disc(c + ax * q * .018, ax * q, .012, .004, 'red', 'lowerarm_' + sd)
        back = (V(E) * 2 - V(H) - V(Sx)).normalized(); piece(vm.rod(V(E) + back * .035, V(E) + back * (.115 if sd == 'l' else .09), .024, .002, 8), 'steel', 'lowerarm_' + sd); piece(vm.rod(V(E) + back * .022, V(E) + back * .05, .034, .026, 14), 'kuro', 'lowerarm_' + sd)
        u = Limb(Sx, E, 'upperarm_' + sd, (0, -.6, .8)); U = lambda t0, t1, a0, a1, **k: u.plate(t0, t1, *((a0, a1) if s > 0 else (-a1, -a0)), **k)
        if sd == 'l':
            U(.36, .90, -.55, .75, off=.020, thick=.013, ridge=.008, slant0=.10, slant1=-.08, nt=12, notch=(.35, .75, .4, .6, .005)); U(.40, .86, .88, 1.75, off=.016, thick=.011, mat='kuro2', slant0=-.08); U(.42, .86, -1.7, -.68, off=.016, thick=.011, mat='blood', slant0=-.06)
            for a in (2.2, 2.8, -2.4): u.piston(a, .30, .95, .012, .013)
            u.lamp(.50, .78, .1, .024, .05); u.band(.88, .95, .010, .014, 'steel')
            for k in range(3): hose([u.pt(.30, 1.9 + .25 * k, .012), u.pt(.55, 2.0 + .22 * k, .026), u.pt(.80, 1.9 + .3 * k, .018), u.pt(1.0, 1.9 + .3 * k, .012)], .0065, 'upperarm_l', rings=1)
        else:                                                                       # flesh, with bands screwed round it and ports let in
            u.band(.80, .95, .010, .014, 'kuro'); u.band(.83, .85, .013, .008, 'steel'); u.band(.90, .92, .013, .008, 'steel'); u.band(.60, .625, .003, .006, 'steel')
            for a in (-.9, -.45, 0, .45, .9): c = u.pt(.72, a, 0); n = u.way(a); disc(c - n * .004, n, .011, .009, 'steel', 'upperarm_r', 18); disc(c + n * .004, n, .0058, .003, 'red' if abs(a) < .2 else 'dark', 'upperarm_r', 14); hose([c + n * .004, u.pt(.76, a * .96, .016), u.pt(.81, a * .93, .010)], .0036, 'upperarm_r')
        # shoulders: lapped plates standing well off the arm, the left ones huge
        n = 5 if sd == 'l' else 3; top = V((sx * .30, 0, .95)).normalized(); fwd = V((0, -1, 0)); C = V(Sx) + V((sx * .012, 0, .010))
        before = None
        for k in range(n):
            R0 = (.128 if sd == 'l' else .112) - .003 * k; tilt = -.25 + .36 * k; rows = []
            for i in range(8):
                e = tilt + (.44 if k else .75) * (i / 7) - (.35 if k == 0 else 0); row = []
                for j in range(19):
                    g = (j / 18 - .5) * (2.75 - .12 * k); lift = 1 + .10 * (i / 7) ** 2 + .05 * math.exp(-((j - 9) / 3.) ** 2); d = V((sx * math.sin(e) * math.cos(g), -math.sin(g), math.cos(e) * math.cos(g * .72)))
                    row.append(C + V((d.x * R0 * 1.06, d.y * R0 * 1.12, d.z * R0)) * lift + V((sx * .006 * k, 0, -.012 * k)))
                rows.append(row)
            w = {'upperarm_' + sd: .35 + .13 * k, 'clavicle_' + sd: .65 - .13 * k}; sheet(rows, .011, ('kuroin', 'kuro', 'bloodin', 'kuroin', 'bloodin')[k], (sx, 0, .6), w=w, bev=.0018); lift_ = lambda p, h: C + (p - C) * (1 + h / (p - C).length)
            piece(vm.tube([lift_(p, .001) for p in rows[-1][::2]], .0042, 8, 3), 'gilt', w=w, smooth=True); piece(vm.tube([lift_(p, .0005) for p in rows[0][::2]], .0026, 6, 2), 'steel', w=w, smooth=True)
            for j in range(1, 18, 2): p = lift_(rows[6][j].lerp(rows[5][j], .4), .0); d = (p - C).normalized(); piece(vm.rod(p - d * .002, p + d * .0030, .0046, .0030, 10), 'gilt', w=w)
            if before:
                for j in range(1, 18, 2):
                    for e in (-.0042, .0042): a, b_, g_ = before[7][j], before[6][j], rows[4][j]; t_ = (rows[4][min(18, j + 1)] - rows[4][max(0, j - 1)]).normalized() * e; cord([lift_(b_, .003) + t_, lift_(a, .0065) + t_, lift_(a.lerp(g_, .55), .0050) + t_, lift_(g_, .0035) + t_], .0024, w=w)
            if sd == 'l' and k == 1: p = lift_(rows[4][9].lerp(rows[3][9], .5), .0046); glyph('鬼', p, p - C, rows[1][9] - rows[6][9], .062, 'gilt', w=w)
            before = rows
        w = {'upperarm_' + sd: .35, 'clavicle_' + sd: .65}
        for g in ((-.55, 0, .55) if sd == 'l' else (0,)):
            d = V((sx * .22 * math.cos(g), -math.sin(g), math.cos(g))).normalized(); b = C + V((d.x * .13, d.y * .145, d.z * .13)); piece(vm.rod(b, b + (d + V((sx * .5, .15, .15))).normalized() * (.085 if g == 0 else .060), .015, .0015, 10), 'steel', w=w); piece(vm.rod(b - d * .004, b + d * .012, .021, .016, 14), 'kuro2', w=w); z_ = (d + V((sx * .5, .15, .15))).normalized(); [piece(vm.rod(b + z_ * q, b + z_ * (q + .004), .0165 * (1 - q / .10) + .0015, None, 14), 'gilt' if q < .03 else 'kuro', w=w) for q in (.014, .024, .034)]
        # hand: plates over every finger bone, talons on the left
        for fn in ('thumb', 'index', 'middle', 'ring', 'pinky'):
            js = [V(mt_joint('%s_0%d_%s' % (fn, k, sd))) for k in (1, 2, 3)]; js.append(js[2] + (js[2] - js[1]) * .9)
            for k in range(3):
                a, b = js[k], js[k + 1]; z = (b - a).normalized(); bk = V((sx * .45, 0, .9)); bk = (bk - z * bk.dot(z)).normalized() if fn != 'thumb' else (V((sx * .2, -.8, .5)) - z * V((sx * .2, -.8, .5)).dot(z)).normalized(); x = z.cross(bk); Q = Matrix((x, z, bk)).transposed(); L = (b - a).length; wd = (.0225, .020, .017)[k] * (1.08 if fn == 'thumb' else .86 if fn == 'pinky' else 1)
                bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1.0); [setattr(v, 'co', V((v.co.x * (1 - .25 * (v.co.z > 0)), v.co.y * (1 - .15 * (v.co.z > 0)), v.co.z))) for v in bm.verts]
                bm.transform(Matrix.Translation(a + z * L * .5 + bk * .0085) @ Q.to_4x4() @ Matrix.Diagonal((wd, L * .78, .010, 1))); piece(bm, 'kuro2' if k == 1 else 'kuro', '%s_0%d_%s' % (fn, k + 1, sd), bev=.0014)
                piece(vm.rod(a - x * wd * .52, a + x * wd * .52, .0088, None, 14), 'steel', '%s_0%d_%s' % (fn, k + 1, sd))
            if sd == 'l': z = (js[3] - js[2]).normalized(); piece(vm.rod(js[2] + z * .012, js[3] + z * .016, .0085, .0010, 10), 'steel', '%s_03_%s' % (fn, sd))
        kn = [V(mt_joint(q + '_01_' + sd)) for q in ('index', 'pinky')]; c = (kn[0] + kn[1] + V(H) * 1.0) / 3; z = ((kn[0] + kn[1]) / 2 - V(H)).normalized(); x = (kn[0] - kn[1]).normalized(); n_ = z.cross(x); n_ = n_ if n_.z > 0 else -n_
        for q, wd, ln, m in ((.30, .070, .040, 'kuro'), (.72, .082, .036, 'kuro2')):
            bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1.0); [setattr(v, 'co', V((v.co.x * (1 - .2 * (v.co.z > 0)), v.co.y, v.co.z))) for v in bm.verts]; o = V(H) + ((kn[0] + kn[1]) / 2 - V(H)) * q + n_ * .020; bm.transform(Matrix.Translation(o) @ Matrix((z.cross(n_), z, n_)).transposed().to_4x4() @ Matrix.Diagonal((wd, ln, .016, 1))); piece(bm, m, 'hand_' + sd, bev=.003)
        o = V(H) + ((kn[0] + kn[1]) / 2 - V(H)) * .5 + n_ * .024; disc(o, n_, .010, .006, 'red', 'hand_' + sd, 18)
def cannon():
    """twin barrels riding on the left forearm"""
    f = Limb(eL, hL, 'lowerarm_l', (0, -.35, 1)); b = 'lowerarm_l'; z, n, x = f.ax, f.way(0), f.rt; at = lambda t, h, s=0: f.A + z * f.L * t + n * (f.rad(.5, 0) + h) + x * s; Q = Matrix((x, z, n)).transposed()
    def box(t, h, s, size, mat, bev=.003): bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1.0); bm.transform(Matrix.Translation(at(t, h, s)) @ Q.to_4x4() @ Matrix.Diagonal((*size, 1))); piece(bm, mat, b, bev=bev)
    box(.42, .058, 0, (.074, .150, .036), 'kuro'); box(.34, .080, 0, (.046, .100, .016), 'kuro2'); box(.70, .058, 0, (.060, .050, .030), 'steel')
    for k in range(5): box(.24 + .06 * k, .0905, 0, (.034, .006, .008), 'red' if k % 2 else 'dark', .0008)
    for s in (-.017, .017):
        piece(vm.rod(at(.70, .060, s), at(1.10, .060, s), .0112, None, 18), 'kuro2', b)
        for k in range(4): piece(vm.rod(at(.78 + .07 * k, .060, s), at(.80 + .07 * k, .060, s), .0145, None, 18), 'steel', b)
        piece(vm.rod(at(1.085, .060, s), at(1.125, .060, s), .0135, .0145, 18), 'steel', b); piece(vm.rod(at(1.12, .060, s), at(1.1265, .060, s), .0085, None, 16), 'red', b)
    hose([at(.10, .046, .03), at(.0, .075, .035), at(-.12, .060, .02)], .008, b, rings=1); return at(1.18, .060)
def legs():
    for sd, sx in (('l', 1), ('r', -1)):
        H, K, A = J(sd + '-upper-leg'), J(sd + '-knee'), J(sd + '-ankle'); th = Limb(H, K, 'thigh_' + sd, cap=.13); ca = Limb(K, A, 'calf_' + sd, cap=.11)
        T = lambda q, t0, t1, a0, a1, **k: q.plate(t0, t1, *((a0, a1) if sx > 0 else (-a1, -a0)), **k)
        T(th, .30, .84, -.62, .56, off=.024, thick=.014, ridge=.010, slant0=.10, slant1=-.05, taper1=.25, nt=14, na=14, notch=(.2, .7, .42, .58, .005)); T(th, .24, .80, .68, 1.75, off=.022, thick=.013, mat='kuro2', slant0=-.12, slant1=.06, nt=12); T(th, .34, .60, .82, 1.6, off=.031, thick=.010, mat='blood', slant0=-.10, slant1=-.04)
        T(th, .42, .82, -1.3, -.74, off=.016, thick=.011, mat='kuro2', slant0=.06); th.lamp(.40, .68, 0, .0285, .045)
        for a in (2.15, 2.75, -2.75): th.piston(a * sx, .34, .94, .014, .014)
        th.band(.86, .92, .010, .014, 'steel'); th.band(.20, .235, .010, .014, 'kuro2')
        for k in range(3): hose([th.pt(.24, (1.95 + .2 * k) * sx, .012), th.pt(.5, (2.05 + .2 * k) * sx, .024), th.pt(.86, (1.95 + .2 * k) * sx, .012)], .0060, 'thigh_' + sd)
        for t, a in ((.40, -.42), (.40, .40), (.78, -.40), (.76, .38), (.34, .84), (.72, 1.6)): th.bolt(t, a * sx, .0235)
        # knee: a wedge with a horn, hubs at the sides
        kc = V(K); front = (V((0, -1, 0)) - ca.ax * V((0, -1, 0)).dot(ca.ax)).normalized()
        for r, h, m, dz in (((.066, .040, .085), .052, 'kuro', .0), ((.046, .030, .060), .078, 'blood', .008)): bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=20, v_segments=14, radius=1); bm.transform(Matrix.Translation(kc + front * (h - .028) + V((0, 0, dz))) @ Matrix.Diagonal((*r, 1))); piece(bm, m, 'calf_' + sd)
        piece(vm.rod(kc + front * .072 + V((0, 0, .02)), kc + front * .128 + V((0, 0, .062)), .017, .0015, 10), 'steel', 'calf_' + sd)
        for q in (-1, 1): c = kc + V((q * .060, .010, 0)); disc(c, (q, 0, 0), .040, .014, 'kuro2', 'calf_' + sd); disc(c + V((q * .013, 0, 0)), (q, 0, 0), .026, .006, 'steel', 'calf_' + sd); disc(c + V((q * .018, 0, 0)), (q, 0, 0), .010, .004, 'red', 'calf_' + sd)
        T(ca, .16, .90, -.72, .72, off=.022, thick=.015, ridge=.016, taper0=.15, taper1=.3, nt=16, na=16, notch=(.25, .6, .44, .56, .006)); T(ca, .18, .78, .84, 1.7, off=.018, thick=.012, mat='kuro2', slant0=-.06, slant1=.05); T(ca, .18, .78, -1.7, -.84, off=.018, thick=.012, mat='kuro2', slant0=.06, slant1=-.05)
        for k in range(4): T(ca, .26 + .11 * k, .33 + .11 * k, 1.0, 1.56, off=.026, thick=.008, slant0=-.04, slant1=-.04, flare=.005, nt=2, na=5)
        ca.lamp(.36, .56, 0, .0325, .05); [ca.piston(a, .12, .92, .010, .013) for a in (2.4, pi, -2.4)]; ca.band(.90, .97, .012, .018, 'steel')
        # boot
        shell('boot', lambda f: all(REG[i] in ('foot', 'calf') for i in f) and P[f].mean(0)[0] * sx > 0 and P[f].mean(0)[2] < A[2] + .015, .013, -.008, 'kuro', w=None)
        ft = V(mt_joint('ball_' + sd)); an = V(A)
        for k in range(4):
            q = k / 3; c = an.lerp(ft, .42 + .62 * q); hit = TREE.ray_cast(V((c.x, c.y, .4)), V((0, 0, -1)))[0]; z = (hit.z if hit else .06); bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1.0); [setattr(v, 'co', V((v.co.x * (1 - .35 * (v.co.z > 0)), v.co.y, v.co.z))) for v in bm.verts]
            bm.transform(Matrix.Translation((c.x, c.y, z + .012)) @ Matrix.Rotation(.45 - .25 * q, 4, 'X') @ Matrix.Diagonal((.100 + .012 * q, .046, .020, 1))); piece(bm, 'kuro2' if k % 2 else 'kuro', 'foot_' + sd if k < 3 else 'ball_' + sd, bev=.004)
        for q in (-.03, 0, .03): piece(vm.rod(ft + V((q * 1.1, -.045, -.012)), ft + V((q * 1.35, -.110, -.030)), .014, .003, 10), 'steel', 'ball_' + sd)
        disc(an + V((sx * .042, .004, 0)), (sx, 0, 0), .030, .012, 'steel', 'foot_' + sd); piece(vm.cube(an.x, an.y + .060, .035, .070, .030, .050), 'kuro2', 'foot_' + sd, bev=.004)
def torso():
    B = 'spine_03'; z0 = sp1[2] - .055                                               # the heart of him
    c, n = lay(0, z0); n = V((0, -1, .12)).normalized(); c = V((0, c.y - .006, z0))
    for r, h, o, m in ((.066, .014, -.004, 'kuro'), (.056, .008, .010, 'steel'), (.046, .003, .0145, 'dark'), (.030, .006, .0145, 'steel'), (.022, .004, .0190, 'red')): disc(c + n * o, n, r, h, m, B, 40)
    u = V((1, 0, 0)); v = n.cross(u)
    for k in range(8): a = (k + .5) * pi / 4; d = u * math.cos(a) + v * math.sin(a); q = d.cross(n); sheet([[c + n * (.0175 - .010 * e) + d * (.055 + .026 * e) + q * w_ * (.016 - .007 * e) for w_ in (-1, 0, 1)] for e in (0, .5, 1)], .006, 'kuroin', n, B, bev=.0012); piece(vm.rod(c + n * .0185 + d * .060, c + n * .0135 + d * .074, .0022, None, 8), 'red', B)
    disc(c + n * .0150, n, .0585, .0040, 'gilt', B, 48); disc(c + n * .0152, n, .0535, .0045, 'dark', B, 48)
    for k in range(12):
        a = k * pi / 6; d = u * math.cos(a) + v * math.sin(a); piece(vm.rod(c + n * .0165 + d * .033, c + n * .0165 + d * .044, .0034, None, 8), 'red' if k % 3 else 'copper', B)
        if k % 2: piece(vm.rod(c + n * .012 + d * .052, c + n * .020 + d * .052, .0042, None, 6), 'steel', B)
    def over(pts, wide, thick, mat, off=.010, bone=None, bev=.0018, ridge=0, n=14):
        """a strap of armour through points on the front (x, z) or, with a third value, the back"""
        Q = []; f = [len(p) < 3 for p in pts]
        for i in range(n + 1):
            t = i / n * (len(pts) - 1); k = min(int(t), len(pts) - 2); q = t - k; x, z = (pts[k][j] + (pts[k + 1][j] - pts[k][j]) * q for j in (0, 1)); Q.append((x, z))
        rows = []
        for i, (x, z) in enumerate(Q):
            a, b = Q[max(0, i - 1)], Q[min(n, i + 1)]; d = V((b[0] - a[0], b[1] - a[1])).normalized(); s = V((-d.y, d.x)); wd = wide(i / n) if callable(wide) else wide; row = []
            for j in range(5): e = (j / 4 - .5) * 2; h, m = lay(x + s.x * e * wd, z + s.y * e * wd, f[0]); row.append((h or V((x, 0, z))) + V((0, (-1 if f[0] else 1) * (off + ridge * (1 - abs(e))), 0)))
            rows.append(row)
        return sheet(rows, thick, mat, (0, -1 if f[0] else 1, 0), bone, bev=bev)
    zs = sL[2]; T = Limb((0, sp1[1] - .02, pel[2] + .05), (0, sp1[1] - .02, neck[2]), B, cap=.21)
    # his left breast armoured, plates running up over the shoulder; the right one is skin
    lame = lambda x, z, off: (lambda h, m: (h or V((x, 0, z))) + V((m.x * .55 if m else 0, -1, .0)).normalized() * off)(*lay(x, z)); drop = lambda x: .034 * ((x - .02) / .155) ** 1.3; last = None
    for k in range(7):
        zc = z0 + .124 - .035 * k; x0 = max(.024, math.sqrt(max(0, .080 ** 2 - (zc - z0) ** 2))); x1 = (.128, .166, .172, .174, .172, .166, .156)[k]; xs = [x0 + (x1 - x0) * i / 32 for i in range(33)]
        rows = [[lame(x, zc + drop(x) + .020 - .0135 * j, .017 + .0048 * j + .0020 * abs(math.sin((x - .024) / .0135 * pi))) for x in xs] for j in range(4)]; sheet(rows, .008, 'bloodin' if k in (2, 5) else 'kuroin' if k == 0 else 'kuro', (0, -1, 0), B, bev=.0010); piece(vm.tube([p + V((0, -.0006, 0)) for p in rows[-1][::3]], .0026, 7, 3), 'gilt', B, smooth=True)
        if last:
            for x in [.040 + .0200 * i for i in range(8)]:
                if x < max(x0, last[0]) + .004 or x > min(x1, last[1]) - .004: continue
                zt = zc + .035 + drop(x)
                for e in (-.0030, .0030): cord([lame(x + e, zt - .0110, .0345), lame(x + e, zt - .0215, .0365), lame(x + e, zt - .0300, .0265)], .0021, bone=B)
        last = (x0, x1)
        for x in (x0 + .010, x1 - .010): p = lame(x, zc + drop(x) + .006, .0255); disc(p, (0, -1, 0), .0048, .0044, 'gilt', B, 12)
    for sx in (1, -1):                                                              # a harness from the heart up over the shoulders and round the ribs
        
        for wide, pts in ((.0125, ((.034, z0 + .060), (.050, z0 + .105), (.066, zs - .040), (.080, zs - .005), (.090, zs + .022))), (.0105, ((.044, z0 - .050), (.080, z0 - .080), (.115, z0 - .092), (.150, z0 - .088)))):
            rows = []; m_ = 6 * (len(pts) - 1)
            for i in range(m_ + 1):
                k = min(i // 6, len(pts) - 2); e = i / 6 - k; a, b_ = V(pts[k]), V(pts[k + 1]); at_ = a.lerp(b_, e); d = (b_ - a).normalized(); row = []
                for j in (-1, 0, 1): h, m = lay(sx * (at_.x - d.y * j * wide), at_.y + d.x * j * wide); h, m = (h, m) if h else (V((sx * at_.x, 0, at_.y)), V((0, -1, 0))); row.append(h + V(m) * (.0085 + .0015 * (j == 0)))
                rows.append(row)
            sheet(rows, .006, 'strap', (0, -1, .2), B, bev=.0010); [piece(vm.rod(q[1] - V((0, .002, 0)), q[1] - V((0, .0045, 0)), .0032, .0022, 8), 'gilt', B) for q in rows[2::5]]
        for x, z, a in ((.055, zs - .050, .35), (.090, z0 - .088, 1.25)):
            h, _ = lay(sx * x, z); c_ = h + V((0, -.0205, 0)); bm = vm.cube(0, 0, 0, .034, .006, .017); bm.transform(Matrix.Translation(c_) @ Matrix.Rotation(sx * a, 4, 'Y')); piece(bm, 'steel', B, bev=.0025); bm = vm.cube(0, 0, 0, .022, .004, .008); bm.transform(Matrix.Translation(c_ + V((0, -.0035, 0))) @ Matrix.Rotation(sx * a, 4, 'Y')); piece(bm, 'dark', B); bm = vm.cube(0, 0, 0, .004, .007, .020); bm.transform(Matrix.Translation(c_ + V((0, -.002, 0))) @ Matrix.Rotation(sx * a, 4, 'Y')); piece(bm, 'gilt', B, bev=.0010)
    # ribs: metal let into the flesh on both sides, wires running to the heart
    for sx in (1, -1):
        for k in range(3): z = z0 - .115 - .042 * k; over([(sx * (.050 + .004 * k), z), (sx * .095, z + .010), (sx * .135, z + .028)], .0095, .014, 'kuro2', .010, bone='spine_02', ridge=.004); [disc(lay(sx * q, z + e)[0] + V((0, -.011, 0)), (0, -1, 0), .0048, .005, 'steel', 'spine_02', 10) for q, e in ((.058, .002), (.128, .025))]
        for k in range(3): a = lay(sx * .055, z0 - .115 - .042 * k)[0] + V((0, -.012, 0)); hose([c + V((sx * .055, 0, -.030)), V((sx * .056, a.y - .010, z0 - .075 - .02 * k)), a], .0042, w={'spine_03': .6, 'spine_02': .4}, mat=('hose', 'red_w', 'hose')[k])
    for x, z in ((-.105, z0 + .055), (-.135, z0 + .030), (-.080, z0 + .020), (-.070, z0 + .085)):   # ports in the bare side
        h, q = lay(x, z); q = V(q); disc(h - q * .003, q, .0125, .008, 'steel', B, 20); disc(h + q * .0045, q, .0068, .003, 'red' if x < -.1 else 'dark', B, 14); hose([h + q * .004, h + q * .026 + V((.012, 0, -.004)), V((x * .62, (h.y + c.y) / 2 - .016, z0 + (z - z0) * .55)), c + V((-.052, .002, .012))], .0036, B)
    # belly: a segmented guard down the middle
    for k in range(4): z = z0 - .150 - .046 * k; over([(-.034 + .002 * k, z), (0, z - .010), (.034 - .002 * k, z)], .019, .012, 'kuro' if k % 2 == 0 else 'kuro2', .012, bone='spine_02' if k < 2 else 'spine_01', ridge=.004); piece(vm.cube(0, lay(0, z - .008)[0].y - .0195, z - .008, .016, .003, .004), 'red', 'spine_02' if k < 2 else 'spine_01')
    # back: vertebrae, heat stacks standing up behind the shoulders
    for k in range(9):
        z = neck[2] + .015 - .062 * k; h, _ = lay(0, z, False); bn = 'neck_01' if k == 0 else 'spine_03' if k < 5 else 'spine_02' if k < 7 else 'spine_01'; y = h.y; s = 1.15 - .05 * abs(k - 3)
        bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1.0); [setattr(v_, 'co', V((v_.co.x * (1 - .45 * (v_.co.y > 0)), v_.co.y, v_.co.z * (1 - .3 * (v_.co.y > 0)) - .25 * (v_.co.y > 0)))) for v_ in bm.verts]; bm.transform(Matrix.Translation((0, y + .020, z)) @ Matrix.Diagonal((.074 * s, .058, .048, 1))); piece(bm, 'kuro' if k % 2 else 'steel', bn, bev=.004); piece(vm.cube(0, y + .0505, z - .012, .012, .004, .022), 'red', bn)
        for sx in (1, -1): piece(vm.rod((sx * .030, y + .010, z), (sx * .070, y + .004, z + .012), .0085, .005, 10), 'steel', bn)
    for sx in (1, -1):
        b = V((sx * .092, sp1[1] + .165, sp1[2] - .02)); t = V((sx * .128, sp1[1] + .185, neck[2] + .155)); d = (t - b).normalized(); L = (t - b).length
        piece(vm.rod(b, b + d * L * .5, .040, .036, 22), 'kuro', B); piece(vm.rod(b + d * L * .5, t, .026, None, 20), 'kuro2', B); piece(vm.rod(t - d * .004, t + d * .012, .031, .028, 20), 'steel', B); piece(vm.rod(t + d * .004, t + d * .0135, .0215, None, 20), 'red', B)
        for k in range(7): q = b + d * L * (.52 + .062 * k); piece(vm.rod(q, q + d * .0062, .039, None, 22), 'steel' if k % 2 else 'kuro2', B)
        piece(vm.cube(sx * .085, sp1[1] + .125, sp1[2] + .005, .085, .060, .130), 'kuro2', B, bev=.008); piece(vm.cube(sx * .085, sp1[1] + .157, sp1[2] - .055, .055, .014, .050), 'kuro', B, bev=.004)
        for k in range(4): piece(vm.cube(sx * .085, sp1[1] + .166, sp1[2] - .072 + .011 * k, .040, .004, .005), 'red', B)
        for k in range(2): hose([b + V((sx * (.02 + .02 * k), -.01, -.01)), V((sx * (.16 + .02 * k), sp1[1] + .16, sp1[2] - .06)), V((sx * (.205 + .012 * k), sL[1] + .10, zs - .06)), V((sx * (.225 + .012 * k), sL[1] + .055, zs - .02))], .0095 - .002 * k, B, rings=1)
        over([(sx * .16, zs - .015, 1), (sx * .125, zs - .07, 1), (sx * .10, zs - .15, 1)], .036, .013, 'kuro', .012)
        for k in range(3): hose([V((sx * (.030 + .012 * k), hd[1] + .085, hd[2] + .010 - .012 * k)), V((sx * (.045 + .02 * k), neck[1] + .125, neck[2] + .06)), V((sx * (.055 + .02 * k), sp1[1] + .155, sp1[2] + .055))], .0062, w={'neck_01': .5, 'spine_03': .5}, mat=('hose', 'red_w', 'hose')[k], rings=1)
    # collar: a broken ring of plates round the back of the neck
    for k in range(7):
        a = (k - 3) * .50; d = V((math.sin(a), math.cos(a) * .92, 0)); r = .098; bm = bmesh.new(); x = V((math.cos(a), -math.sin(a), 0)); up_ = (V((0, 0, 1)) + d * .34).normalized(); hgt = .078 - .008 * abs(k - 3)
        for p in ((-1, 0), (1, 0), (.78, 1), (-.78, 1)): bm.verts.new(V((0, neck[1] + .020, neck[2] - .018)) + d * r + x * .026 * p[0] + up_ * hgt * p[1])
        q = [v.co.copy() for v in bm.verts]; bm.free(); sheet([[q[0], q[0].lerp(q[1], .5) + d * .006, q[1]], [q[3], q[3].lerp(q[2], .5) + d * .010, q[2]]], .009, 'kuro' if k % 2 else 'blood', d, B, bev=.002)
    # belt, plates over the hips, torn cloth
    Bt = Limb((0, pel[1] - .012, pel[2] + .13), (0, pel[1] - .012, pel[2] - .10), 'pelvis', cap=.23); Bt.band(.10, .42, .020, .016, 'kuro', n=60); Bt.band(.20, .32, .026, .008, 'kuro2', n=60)
    for a in (-1.9, -1.35, -.8, .8, 1.35, 1.9, 2.6, -2.6): Bt.plate(.06, .50, a - .17, a + .17, off=.040, thick=.022, mat='kuro2', nt=4, na=4, bev=.004); Bt.bolt(.28, a, .0400, .006)
    q = Bt.pt(.26, 0, .024); disc(q, (0, -1, 0), .046, .012, 'steel', 'pelvis', 6); disc(q + V((0, -.011, 0)), (0, -1, 0), .034, .005, 'blood', 'pelvis', 6); disc(q + V((0, -.016, 0)), (0, -1, 0), .012, .004, 'red', 'pelvis', 6)
    for sx, sd in ((1, 'l'), (-1, 'r')):
        w = {'pelvis': .45, 'thigh_' + sd: .55}
        for k in range(3): Bt.plate(.46 + .30 * k, .82 + .30 * k, sx * 1.05 - .62 + .03 * k, sx * 1.05 + .62 - .03 * k, off=.034 + .006 * (2 - k), thick=.012, mat=('kuroin', 'bloodin', 'kuro')[k], flare=.010, nt=5, na=12, w=w)
        for k in range(3):
            t1 = .82 + .30 * k; o_ = .034 + .006 * (2 - k) + .010; a0, a1 = sx * 1.05 - .60 + .03 * k, sx * 1.05 + .60 - .03 * k; piece(vm.tube([Bt.pt(t1 - .012, a0 + (a1 - a0) * i / 10, o_ + .0006) for i in range(11)], .0030, 7, 3), 'gilt', w=w, smooth=True)
            if k < 2:
                for i in range(8):
                    for e in (-.013, .013): a = a0 + (a1 - a0) * (i + .5) / 8 + e; cord([Bt.pt(t1 - .07, a, o_ + .0015), Bt.pt(t1 - .005, a, o_ + .0050), Bt.pt(t1 + .055, a, o_ - .0005)], .0023, w=w)
        for back in (0, 1):
            rows = []; r_ = random.Random(3 + back + sx)
            for k in range(11):
                t = k / 10; row = []
                for j in range(9):
                    a = (sx * (.05 + .062 * j)) if not back else (pi - sx * (.06 + .11 * j)); base = Bt.pt(.40, a, .018); fall = (.52 if back else .40) * t; tear = (.05 * r_.random() + .05 * (j % 3 == 1)) * (k == 10)
                    row.append(base + V((sx * .02 * t + .010 * t * math.sin(j * 1.7 + 2 * t), (.05 if back else -.035) * t + .012 * t * math.sin(j * 1.3 + 3 * t + 1), -fall + tear)))
                rows.append(row)
            o = sheet(rows, .005, 'ragged', (0, 1 if back else -1, 0), smooth=True); zt = Bt.pt(.40, 0).z; PIECES[-1] = (o, lambda co, sd=sd, zt=zt, back=back: (lambda m: {'pelvis': 1 - m, 'thigh_' + sd: m})(min(.8, max(0, (zt - co.z) * 2.6)) * (.55 if back else 1)))
def head():
    """an iron jaw with fangs, a plate over half the skull, a lens for the left eye and swept horns"""
    B = 'head'; d = lambda p: p - M; mouth = np.array((0, J('mouth')[1] - M[1], -.0705)); hface = lambda f: all(REG[i] in ('head', 'neck') for i in f)
    def low(f): q = P[f].mean(0) - M; return hface(f) and q[2] < -.030 - .35 * max(0, q[1] - .02) + .0 and q[2] > -.128 + .35 * max(0, q[1]) and q[1] < .072 and np.linalg.norm(q - mouth) > .012 and not (abs(q[0]) < .0215 and q[2] > -.0585)
    keel = lambda p: (lambda q: .006 * math.exp(-(q[0] / .012) ** 2) + .006 * math.exp(-((abs(q[0]) - .045) / .010) ** 2) * (q[2] < -.05) - .0035 * math.exp(-((q[2] - mouth[2]) / .004) ** 2))(p - M)
    shell('jaw', low, .0075, -.006, 'kuro', B, relief=keel)
    tree = BVHTree.FromPolygons([tuple(p) for p in P], [f for f in faces if hface(f)])
    def on(x, z, off=.0): h = tree.ray_cast(V((M[0] + x, M[1] - .3, M[2] + z)), V((0, 1, 0))); return (h[0] + V(h[1]) * off, V(h[1])) if h[0] else (V((M[0] + x, M[1], M[2] + z)), V((0, -1, 0)))
    for i in range(13):                                                             # teeth: two rows meeting over a lit slot
        x = (i - 6) * .0072; p, n = on(x, mouth[2], .0135); big = abs(i - 6) == 3
        for s in (1, -1): q = p + V((.0036 * (s < 0), 0, s * (.0085 if not big else .013))); piece(vm.rod(q, q + n * .003 + V((0, 0, -s * (.0095 if not big else .0165))), .0038 if not big else .0050, .0006, 8), 'bonew', B)
    for x in (-.036, -.024, -.012, 0, .012, .024, .036): p, n = on(x, mouth[2], .0092); piece(vm.rod(p - V((.006, 0, 0)), p + V((.006, 0, 0)), .0022, None, 6), 'red', B)
    for s in (1, -1):
        for k in range(4): p, n = on(s * (.030 + .008 * k), mouth[2] - .026 + .002 * k, .010); q = p + n * .002; piece(vm.rod(q + V((s * -.004, 0, .010)), q + V((s * .004, 0, -.010)), .0022, None, 8), 'dark', B)
        e = V((s * .066, M[1] + .030, M[2] - .072)); disc(e, (s, -.45, -.1), .023, .012, 'kuro2', B, 24); disc(e + V((s, -.45, -.1)).normalized() * .011, (s, -.45, -.1), .017, .005, 'steel', B, 24); disc(e + V((s, -.45, -.1)).normalized() * .0155, (s, -.45, -.1), .0085, .003, 'red', B, 18)
        hose([e + V((0, .012, -.012)), V((s * .080, M[1] + .075, M[2] - .115)), V((s * .070, neck[1] + .055, neck[2] + .045)), V((s * .085, neck[1] + .075, neck[2] - .02))], .0085, w={'head': .5, 'neck_01': .3, 'spine_03': .2}, rings=1, mat='hose')
        # horns: a banded socket at the temple, a ribbed sweep back over the skull and a bare tip
        b = V((s * .064, hd[1] - .030, M[2] + .050)); way = [b, b + V((s * .030, -.020, .028)), b + V((s * .058, -.018, .076)), b + V((s * .066, .022, .134)), b + V((s * .050, .076, .176)), b + V((s * .030, .128, .186))]; disc(b - V((s * .010, 0, .008)), (s, -.2, .5), .0245, .016, 'kuro2', B, 20); disc(b - V((s * .002, 0, .001)), (s, -.2, .5), .0215, .008, 'gilt', B, 20)
        def curve(t): t *= len(way) - 1; i = min(int(t), len(way) - 2); q = t - i; p0, p1, p2, p3 = way[max(0, i - 1)], way[i], way[i + 1], way[min(len(way) - 1, i + 2)]; return .5 * ((2 * p1) + (p2 - p0) * q + (2 * p0 - 5 * p1 + 4 * p2 - p3) * q * q + (-p0 + 3 * p1 - 3 * p2 + p3) * q ** 3)
        for k in range(26):
            t0, t1 = k / 26, (k + 1) / 26; g = lambda t: .0010 + .0190 * (1 - t) ** .72; m = 'bonew' if k > 20 else 'gilt' if k in (5, 13, 20) else 'red' if k in (6, 14) else 'kuro' if k % 2 else 'kuro2'; a_, b_ = curve(t0), curve(t1); z_ = (b_ - a_).normalized(); piece(vm.rod(a_ - z_ * .001, b_ + z_ * .001, g(t0) * (1.10 if m == 'gilt' else .93 if m == 'red' else 1.05 if k < 21 else 1), g(t1) * (1.10 if m == 'gilt' else .93 if m == 'red' else .96), 16), m, B, smooth=k > 20)
        # the snarl beaten into the mask: ridges from the nose out round the fangs, and a cheek plate swept back
        for rr, m, pts in ((.0050, 'kuro', ((.013, -.030), (.030, -.036), (.047, -.050), (.056, -.074), (.050, -.100))), (.0024, 'gilt', ((.012, -.0225), (.031, -.0285), (.051, -.044), (.0625, -.070), (.056, -.104))), (.0040, 'kuro2', ((.016, -.044), (.030, -.049), (.040, -.060)))):
            q = [on(s * x, z, .0135 if m != 'gilt' else .0120)[0] for x, z in pts]; piece(vm.tube([tuple(v) for v in q], rr, 9, 5), m, B, smooth=True)
        p = [on(s * x, z, .0115)[0] for x, z in ((.052, -.020), (.060, -.052))]; sheet([[p[0], p[1]], [p[0] + V((s * .016, .045, .006)), p[1] + V((s * .018, .048, -.004))], [p[0] + V((s * .030, .092, .020)), p[0] + V((s * .032, .094, .004))]], .006, 'bloodin', (s, -.2, 0), B, bev=.0012)
    # a steel brow band with his mark burning in it
    band = [[on(x, z, .0060 + .004 * math.exp(-(x / .018) ** 2))[0] for x in np.linspace(-.066, .066, 17)] for z in (.034, .046, .058)]; sheet(band, .005, 'kuroin', (0, -1, 0), B, bev=.0010); [piece(vm.tube([tuple(p + V((0, -.0006, 0))) for p in q[::2]], .0019, 7, 3), 'gilt', B, smooth=True) for q in (band[0], band[2])]
    p, n = on(0, .046, .0125); disc(p - V(n) * .003, n, .0150, .0050, 'gilt', B, 6); disc(p - V(n) * .001, n, .0125, .0040, 'dark', B, 6); glyph('鬼', p + V(n) * .0036, n, (0, 0, 1), .0185, 'red', B)
    # half a skull: left temple and brow down to the cheekbone
    def left(f): q = P[f].mean(0) - M; return hface(f) and q[0] > .012 + .10 * max(0, .03 - q[2]) and q[2] > -.026 and q[1] < .115 and q[2] < .080 - .1 * max(0, q[1]) and np.linalg.norm(q - (EL - M)) > .0225 and not (q[1] > .055 and q[2] < .012)
    shell('skull', left, .0045, -.004, 'kuroin', B, relief=lambda p: .004 * math.exp(-((p[2] - M[2] - .020) / .006) ** 2) * (p[1] < M[1] + .04))
    for q in ((.030, .040), (.055, .050), (.030, .062), (.062, .022), (.058, -.012)): p, n = on(*q, .0045); disc(p, n, .0036, .0028, 'dark', B, 8)
    for k in range(3): p0, _ = on(.026 + .016 * k, .046 + .002 * k, .0062); p1, _ = on(.030 + .016 * k, .066, .0062); piece(vm.rod(p0, p1, .0014, None, 6), 'red', B)
    e = V(EL) + V((.001, -.0085, 0)); n = V((.10, -1, .02)).normalized()
    for r, h, o, m in ((.0225, .010, -.004, 'kuro'), (.0185, .005, .005, 'steel'), (.0145, .003, .0085, 'dark'), (.0088, .0045, .0095, 'red')): disc(e + n * o, n, r, h, m, B, 28)
    q = V(ER) + V((.0010, -.0128, 0)); disc(q, (-.05, -1, 0), .0048, .0008, 'red', B, 18)                  # the eye that is still an eye
    for k in range(4): a = .8 + k * pi / 2; q = e + n * .008 + V((math.cos(a), 0, math.sin(a))) * .0200; disc(q, n, .0024, .0034, 'steel', B, 8)
def sword(arm, palms):
    """an odachi in the right hand's own space, wide as a palm, with its edge burning"""
    hf = mt.hand_frames(arm, palms)['r']; R = hf['R0'] @ hf['G']; at = lambda q: hf['ML'] @ (hf['o'] + hf['G'] @ V(q)); W = Matrix.Translation(at((0, 0, 0))) @ R.to_4x4(); b = 'hand_r'
    def put(bm, mat, bev=0): bm.transform(W); return piece(bm, mat, b, bev=bev)
    def box(c, s, rx=0): bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1.0); bm.transform(Matrix.Translation(c) @ Matrix.Rotation(rx, 4, 'X') @ Matrix.Diagonal((*s, 1))); return bm
    put(box((0, 0, -.060), (.027, .036, .34)), 'hose', .006)
    for k in range(11): put(box((0, 0, -.205 + k * .028), (.030, .040, .007), .55 * (-1) ** k), 'blood', .001)
    put(box((0, 0, -.240), (.034, .046, .030)), 'steel', .005); put(vm.rod((0, 0, .108), (0, 0, .122), .052, .050, 6), 'kuro', .003); put(vm.rod((0, 0, .121), (0, 0, .127), .040, None, 6), 'steel'); put(box((0, -.004, .160), (.022, .060, .070)), 'kuro2', .004); put(box((.0115, -.004, .160), (.002, .010, .046)), 'red'); put(box((-.0115, -.004, .160), (.002, .010, .046)), 'red')
    def blade(y0, y1, th, z1, cutin=0, edge=0):
        bm = bmesh.new(); n = 26; rows = []
        for k in range(n + 1):
            t = k / n; z = .13 + (z1 - .13) * t; bow = -.075 * t * t; tip = max(0, (t - .90) / .10); a, c = bow + y0, bow + y1 * (1 - tip) + (y0 * .2) * tip; m = (a + c) / 2
            rows.append([bm.verts.new(q) for q in ((-th, a, z), (th, a, z), (th * 1.0, m, z), (th * (.12 if edge else .75), c, z), (-th * (.12 if edge else .75), c, z), (-th, m, z))])
        for p, q in zip(rows, rows[1:]):
            for j in range(6): bm.faces.new((p[j], p[(j + 1) % 6], q[(j + 1) % 6], q[j]))
        bm.faces.new(rows[0][::-1]); bm.faces.new(rows[-1]); bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:]); return bm
    put(blade(-.026, .014, .0050, 1.18), 'kuro2'); put(blade(.0135, .0225, .0026, 1.165, edge=1), 'steel'); put(blade(.0085, .0140, .0056, 1.12), 'red')
    for k in range(5): put(box((0, -.0145 - .075 * ((k * .17 + .12)) ** 2 * .9, .26 + .15 * k), (.0106, .012, .070)), 'dark', .001)
    for z, q in ((.335, '黒'), (.485, '鉄'), (.635, '鬼')):
        for sx in (-1, 1): put(glyph(q, (sx * .0058, -.0055 - .075 * ((z - .13) / 1.05) ** 2, z), (sx, 0, 0), (0, 0, 1), .027, 'red', bare=True), 'red')
    put(vm.rod((0, 0, .1055), (0, 0, .1085), .0545, None, 6), 'gilt', .001); put(vm.rod((0, 0, .1215), (0, 0, .1235), .0520, None, 6), 'gilt'); put(box((0, 0, -.2235), (.036, .048, .004)), 'gilt', .001); put(box((0, -.004, .1935), (.0235, .0615, .005)), 'gilt', .001)
    return at((0, 0, .13)), at((0, -.055, 1.17))

# ------------------------------------------------------------------ flesh and muscle
def bare(q, reg):
    """is this part of the body still his own?"""
    d = q - M
    if reg <= {'head', 'neck'}: return True
    if reg & {'hand', 'forearm', 'foot', 'calf', 'leg'}: return False
    if q[0] < -.12 and reg & {'arm', 'torso'}: return True
    return bool(reg & {'torso', 'neck', 'arm'}) and q[2] > pel[2] + .10 and q[0] < .055 + .05 * (q[2] < sp2[2]) and not (q[1] > sp1[1] + .10 and abs(q[0]) < .05)
def flesh(photo):
    m = he.cloth_material(99, photo, None); m.name = 'flesh'; t = m.node_tree; N = t.nodes; b = N['Principled BSDF']; link = t.links.new
    geo = N.new('ShaderNodeNewGeometry'); u = N.new('ShaderNodeUVMap'); u.uv_map = 'old'; pic = N.new('ShaderNodeTexImage'); pic.image = photo; link(u.outputs[0], pic.inputs[0])
    def f(op, *a):
        q = N.new('ShaderNodeMath'); q.operation = op
        for i, x in enumerate(a): (link(x, q.inputs[i]) if hasattr(x, 'links') else setattr(q.inputs[i], 'default_value', x))
        return q.outputs[0]
    def step(x, a, c): q = N.new('ShaderNodeMapRange'); q.interpolation_type = 'SMOOTHSTEP'; link(x, q.inputs[0]); q.inputs[1].default_value = a; q.inputs[2].default_value = c; return q.outputs[0]
    def noise(sc, det=4, warp=None): q = N.new('ShaderNodeTexNoise'); q.inputs['Scale'].default_value = sc; q.inputs['Detail'].default_value = det; link(geo.outputs['Position'], q.inputs['Vector']); return q.outputs[0]
    def mix(t_, a, c, kind='MIX'):
        q = N.new('ShaderNodeMix'); q.data_type = 'RGBA'; q.blend_type = kind
        for x, i in ((t_, q.inputs['Factor']), (a, q.inputs[6]), (c, q.inputs[7])): (link(x, i) if hasattr(x, 'links') else setattr(i, 'default_value', x))
        return q.outputs[2]
    hsv = N.new('ShaderNodeHueSaturation'); hsv.inputs['Saturation'].default_value = .52; hsv.inputs['Value'].default_value = .74; link(pic.outputs[0], hsv.inputs['Color']); c = mix(1.0, hsv.outputs[0], (.80, .74, .72, 1), 'MULTIPLY')
    c = mix(f('MULTIPLY', step(noise(26, 5), .42, .70), .35), c, (.30, .19, .19, 1), 'MULTIPLY') if 0 else mix(f('MULTIPLY', step(noise(26, 5), .42, .70), .30), c, (.24, .13, .125, 1))
    # veins stand up blue under it, darker towards the metal
    ridge = lambda sc, w: step(f('ABSOLUTE', f('SUBTRACT', noise(sc, 3), .5)), w, .0); vein = f('MULTIPLY', f('MAXIMUM', ridge(8, .030), f('MULTIPLY', ridge(17, .030), .6)), step(noise(5, 2), .40, .62)); c = mix(f('MULTIPLY', vein, .34), c, (.115, .10, .165, 1))
    ao = N.new('ShaderNodeAmbientOcclusion'); ao.samples = 10; ao.inputs['Distance'].default_value = .03; near = f('SUBTRACT', 1, ao.outputs['AO']); c = mix(f('MULTIPLY', step(near, .12, .60), .75), c, (.075, .018, .018, 1)); c = mix(f('MULTIPLY', step(near, .55, .95), .8), c, (.006, .003, .003, 1))
    at = N.new('ShaderNodeAttribute'); at.attribute_name = 'marks'; sp = N.new('ShaderNodeSeparateColor'); link(at.outputs['Color'], sp.inputs[0]); c = mix(f('MULTIPLY', sp.outputs[0], .90), c, (.0035, .003, .0035, 1)); scar = sp.outputs[1]; c = mix(f('MULTIPLY', scar, .7), c, (.42, .24, .22, 1))
    ink = N.new('ShaderNodeTexImage'); ink.image = irezumi(); ink.projection = 'BOX'; ink.projection_blend = .25; q = N.new('ShaderNodeVectorMath'); q.operation = 'SCALE'; q.inputs['Scale'].default_value = 1 / .17; link(geo.outputs['Position'], q.inputs[0]); link(q.outputs[0], ink.inputs[0]); si = N.new('ShaderNodeSeparateColor'); link(ink.outputs[0], si.inputs[0])
    held = step(f('ADD', sp.outputs[2], f('MULTIPLY', f('SUBTRACT', noise(15, 3), .5), .55)), .44, .52); c = mix(f('MULTIPLY', f('MULTIPLY', held, si.outputs[1]), .90), c, (.150, .0125, .0125, 1)); c = mix(f('MULTIPLY', f('MULTIPLY', held, si.outputs[0]), .90), c, (.0075, .0095, .0135, 1))
    bw = N.new('ShaderNodeRGBToBW'); link(pic.outputs[0], bw.inputs[0])
    def bump(h, dist, prev=None): q = N.new('ShaderNodeBump'); q.inputs['Distance'].default_value = dist; link(h, q.inputs['Height']); (link(prev, q.inputs['Normal']) if prev else None); return q.outputs[0]
    n = bump(bw.outputs[0], .0035); n = bump(vein, .0011, n); n = bump(noise(900, 3), .0004, n); n = bump(scar, .002, n)
    link(c, b.inputs['Base Color']); link(n, b.inputs['Normal']); link(f('SUBTRACT', .54, f('MULTIPLY', step(noise(40, 4), .4, .7), .20)), b.inputs['Roughness']); b.inputs['Metallic'].default_value = 0
    for l in list(b.inputs['Metallic'].links): t.links.remove(l)
    return m
def irezumi(size=1024):
    """a tile of waves and scales for the ink on his sword arm: black in red, crimson in green"""
    if bpy.data.images.get('irezumi'): return bpy.data.images['irezumi']
    y, x = np.mgrid[0:size, 0:size] / size; n, rows = 5, 10; ink, red, done = np.zeros((size, size)), np.zeros((size, size)), np.zeros((size, size), bool); R = 1 / n * .5 * 1.02; rnd = np.random.RandomState(9).rand(rows, n)
    for k in range(-1, rows + 3):                                                   # nearest row first: each fan hides the one behind it
        cy = k / rows
        for i in range(-1, n + 1):
            cx = (i + .5 * (k % 2) + .25) / n; d = np.hypot(x - cx, y - cy) / R; on = (d < 1) & ~done & (y >= cy - .002); tone = rnd[k % rows, i % n]
            line = lambda at, w: np.clip(1.4 - np.abs(d - at) / w, 0, 1); q = np.maximum.reduce([line(a, w) for a, w in ((.97, .045), (.76, .030), (.55, .030), (.34, .030), (.12, .06))]); shade = np.clip((d - .28) * 1.7, 0, 1) * (tone < .72)
            ink[on] = np.maximum(q, shade)[on]; red[on] = ((tone > .72) * .9 * np.ones_like(d))[on]; done |= on
    im = bpy.data.images.new('irezumi', size, size, alpha=False); im.colorspace_settings.name = 'Non-Color'; im.pixels.foreach_set(np.stack([ink, red, 0 * ink, 0 * ink + 1], 2).astype('f4').ravel()); im.pack(); return im
def sinew():
    """twisted synthetic muscle, dark red over black"""
    m = bpy.data.materials.new('sinew'); m.use_nodes = True; t = m.node_tree; N = t.nodes; b = N['Principled BSDF']; link = t.links.new; u = N.new('ShaderNodeUVMap'); u.uv_map = 'flow'; w = N.new('ShaderNodeTexWave'); w.bands_direction = 'X'; w.inputs['Scale'].default_value = .62; w.inputs['Distortion'].default_value = 1.6; w.inputs['Detail'].default_value = 2; w.inputs['Detail Scale'].default_value = .6; link(u.outputs[0], w.inputs['Vector'])
    geo = N.new('ShaderNodeNewGeometry'); no = N.new('ShaderNodeTexNoise'); no.inputs['Scale'].default_value = 16; link(geo.outputs['Position'], no.inputs['Vector']); r = N.new('ShaderNodeMix'); r.data_type = 'RGBA'; link(w.outputs['Fac'], r.inputs['Factor']); r.inputs[6].default_value = (.0035, .0030, .0032, 1); r.inputs[7].default_value = (.046, .0055, .0070, 1); q = N.new('ShaderNodeMix'); q.data_type = 'RGBA'; q.blend_type = 'MULTIPLY'; q.inputs['Factor'].default_value = .6; link(r.outputs[2], q.inputs[6]); link(no.outputs[0], q.inputs[7]); link(q.outputs[2], b.inputs['Base Color'])
    bp = N.new('ShaderNodeBump'); bp.inputs['Distance'].default_value = .0038; link(w.outputs['Fac'], bp.inputs['Height']); link(bp.outputs[0], b.inputs['Normal']); b.inputs['Roughness'].default_value = .36; b.inputs['Metallic'].default_value = .15; return m
def body():
    """the man himself: skin where he is still skin, muscle where he is not"""
    boot = lambda f: all(REG[i] in ('foot',) for i in f) and P[f].mean(0)[2] < .05
    p = body_part('body', lambda f: not boot(f)); own = [bare(P[f].mean(0), {REG[i] for i in f}) for f in p.faces]; mats = [he.bpy.data.materials.new('a'), he.bpy.data.materials.new('b')]
    push = p.normals(); hard = np.zeros(len(P)); cnt = np.zeros(len(P))
    for f, o in zip(p.faces, own): hard[f] += not o; cnt[f] += 1
    p.co = p.co - push * (np.where(cnt > 0, hard / np.maximum(1, cnt), 0) * .004)[:, None]
    edges = {}
    for f, o in zip(p.faces, own):
        for i, j in zip(f, f[1:] + f[:1]): edges.setdefault((min(i, j), max(i, j)), []).append(o)
    near = {}
    for (i, j), o in edges.items():
        if len(o) == 2 and o[0] != o[1]: near.setdefault(i, []).append(j); near.setdefault(j, []).append(i)
    while near:
        k = next((i for i, q in near.items() if len(q) == 1), next(iter(near))); chain = [k]
        while near.get(chain[-1]):
            n = near[chain[-1]].pop(); near[n].remove(chain[-1]); chain.append(n)
        near = {i: q for i, q in near.items() if q}
        if len(chain) < 8: continue
        q = P[chain] + push[chain] * .001; loop = chain[0] == chain[-1]
        for _ in range(5): m = (np.roll(q, 1, 0) + 2 * q + np.roll(q, -1, 0)) / 4 if loop else np.concatenate([q[:1], (q[:-2] + 2 * q[1:-1] + q[2:]) / 4, q[-1:]]); q = m
        piece(vm.tube([tuple(x) for x in q[::2]], .0062, 8, 3), 'kuro2', smooth=True)
        for i in range(2, len(chain) - 2, 3): c, n = V(q[i]), V(push[chain[i]]); d = V(q[i + 1] - q[i - 1]).normalized().cross(n); piece(vm.rod(c - d * .013 + n * .002, c + d * .013 + n * .002, .0028, None, 8), 'steel')
    # run the muscle along the limbs: angle round the bone, distance down it
    segs = [(Vector(J(a)), Vector(J(b))) for a, b in (('l-shoulder', 'l-elbow'), ('l-elbow', 'l-hand'), ('r-shoulder', 'r-elbow'), ('r-elbow', 'r-hand'), ('l-upper-leg', 'l-knee'), ('l-knee', 'l-ankle'), ('r-upper-leg', 'r-knee'), ('r-knee', 'r-ankle'), ('pelvis', 'neck'))]
    flow = {}
    for f in p.faces:
        c = Vector(P[f].mean(0)); best = min(segs, key=lambda s: (c - s[0] - (s[1] - s[0]) * min(1, max(0, (c - s[0]).dot(s[1] - s[0]) / (s[1] - s[0]).length_squared))).length); a, b = best; ax = (b - a).normalized(); u = ax.orthogonal().normalized(); v = ax.cross(u); q = [Vector(P[i]) - a for i in f]; an = [math.atan2(x.dot(v), x.dot(u)) for x in q]; an = [x + 2 * pi * round((an[0] - x) / (2 * pi)) for x in an]; flow[id(f)] = [((x + .9 * y.dot(ax) / (b - a).length) * 4.2, y.dot(ax) * 1.2) for x, y in zip(an, q)]
    o = p.object(mats[0]); me = o.data; me.uv_layers[0].name = 'old'; fl = me.uv_layers.new(name='flow'); fl.data.foreach_set('uv', [c for f in p.faces for q in flow[id(f)] for c in q]); me.uv_layers.new(name='UVMap'); me.uv_layers.active = me.uv_layers['UVMap']; me.uv_layers['UVMap'].active_render = True
    # black paint across the eyes and old scars
    at = me.attributes.new('marks', 'FLOAT_COLOR', 'POINT'); d = np.array([v.co for v in me.vertices]) - M; eye = np.exp(-((d[:, 2] - .000 + .10 * np.abs(d[:, 0])) / .0135) ** 4) * (d[:, 1] < .055) * (np.abs(d[:, 0]) < .075); low = up.step(-.024, -.036, d[:, 2]) * (d[:, 1] < .09) * (d[:, 2] > -.14) * .8 * (1 - .75 * (np.abs(d[:, 0]) < .0225) * (d[:, 2] > -.0565))
    scar = np.zeros(len(d))
    for a, b, w in (((-.030, -.02, .070), (-.048, .0, -.020), .0035), ((-.02, -.10, -.02), (0, 0, -.09), .004)): a, b = np.array(a), np.array(b); t = np.clip(((d - a) @ (b - a)) / ((b - a) @ (b - a)), 0, 1); scar = np.maximum(scar, np.exp(-(np.linalg.norm(d - (a + (b - a) * t[:, None]), axis=1) / w) ** 2))
    co = d + M; arm_ = (np.linalg.norm(co - np.array(tuple(sR)), axis=1)); held = np.clip(1.62 - arm_ / .175, 0, 1); held = np.where(co[:, 0] < sR[0] + .01, np.maximum(held, .9 * (co[:, 0] < sR[0] - .01)), held)
    at.data.foreach_set('color', np.stack([np.clip(eye + low, 0, 1), scar, held, 0 * scar + 1], 1).ravel())
    photo = load(mh.texture('skin_middleage_caucasian_male.jpg')); me.materials.clear(); me.materials.append(flesh(photo)); me.materials.append(sinew()); me.polygons.foreach_set('material_index', [0 if q else 1 for q in own])
    # give the face four times the room on the sheet
    bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o; old = np.empty(len(me.loops) * 2); me.uv_layers['old'].data.foreach_get('uv', old); old = old.reshape(-1, 2); isface = np.zeros(len(me.loops), bool)
    for f in me.polygons:
        c = np.array(f.center) - M
        if c[2] > -.15 and abs(c[0]) < .12: isface[list(f.loop_indices)] = True
    new = old.copy(); me.uv_layers['UVMap'].data.foreach_set('uv', new.ravel()); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.select_all(action='SELECT'); bpy.ops.uv.average_islands_scale(); bpy.ops.object.mode_set(mode='OBJECT')
    q = np.empty(len(me.loops) * 2); me.uv_layers['UVMap'].data.foreach_get('uv', q); q = q.reshape(-1, 2); q[isface] *= 2.4; me.uv_layers['UVMap'].data.foreach_set('uv', q.ravel()); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.select_all(action='SELECT'); bpy.ops.uv.pack_islands(rotate=True, margin=.002, shape_method='CONCAVE'); bpy.ops.object.mode_set(mode='OBJECT'); return o
def mane():
    """white hair, long on top and swept straight back"""
    old = he.SCALP
    he.SCALP = lambda p: old(p) * (1 - up.step(.004, .020, (p - M)[..., 0]) * up.step(.10, .03, (p - M)[..., 1]) * up.step(.085, .070, (p - M)[..., 2])); r = random.Random(4); h = he.hair(BVHTree.FromPolygons([tuple(p) for p in P], faces), None); he.SCALP = old
    def paint(): c, a = he.strand_sheet(); g = c.mean(-1, keepdims=True); return np.clip(g * 3.7 * np.array((1.0, .985, .965)) - .02, 0, 1) * np.linspace(1.05, .30, len(g))[:, None, None] ** .8, a
    he.cached('hair', paint, 'base', 'alpha'); co = h.co.reshape(-1, 3); d = co - M; top = up.step(.03, .08, d[:, 2]); k = np.array([u[1] for u in h.uv]); co[:, 1] += (.35 + .65 * top) * (.45 + .55 * up.step(-.02, .06, d[:, 1])) * (k ** 1.3) * (.105 - .03 * up.step(0, .1, d[:, 1])); co[:, 2] += top * (k * (1 - k)) * .030 - top * k * .016 - (1 - top) * k * .012; h.co = co; return h

# ------------------------------------------------------------------ all together
def bind(o, w):
    if w is None:
        kd = bind.kd
        for v in o.data.vertices:
            g = {}
            for q, i, dist in kd.find_n(v.co, 4):
                for b, x in VW.get(i, {}).items(): g[b] = g.get(b, 0) + x / (dist + 1e-3)
            t = sum(g.values()) or 1
            for b, x in g.items(): (o.vertex_groups.get(b) or o.vertex_groups.new(name=b)).add([v.index], x / t, 'REPLACE')
    elif callable(w):
        for v in o.data.vertices:
            for b, x in w(v.co).items(): (o.vertex_groups.get(b) or o.vertex_groups.new(name=b)).add([v.index], x, 'REPLACE')
    else:
        for b, x in w.items(): o.vertex_groups.new(name=b).add(list(range(len(o.data.vertices))), x, 'REPLACE')
def together():
    from mathutils.kdtree import KDTree
    kd = bind.kd = KDTree(len(AT)); [kd.insert(p, i) for i, p in enumerate(AT)]; kd.balance()
    shim = type('P', (), {'cube': staticmethod(lambda n: Vector(P[sorted({i for f in OBJ_G[n] for i in f})].mean(0)))})(); arm = mt.make_rig(shim, 'kurogane'); palms = {sd: he.PALM * mt.rest_palm(arm, sd) for sd in 'lr'}; back = {sd: -p for sd, p in palms.items()}
    vm.PARTS.clear(); b = body(); arms(); muzzle = cannon(); legs(); torso(); head(); hilt, tip = sword(arm, back)
    for o, w in PIECES:
        bind(o, w)
    bpy.ops.object.select_all(action='DESELECT'); [o.select_set(True) for o, _ in PIECES]; g = PIECES[0][0]; bpy.context.view_layer.objects.active = g; bpy.ops.object.join(); g.name = 'gear'; print('gear', sum(len(q.vertices) - 2 for q in g.data.polygons), 'body', sum(len(q.vertices) - 2 for q in b.data.polygons), flush=True)
    marks = dict(muzzle=(muzzle, 'lowerarm_l'), hilt=(hilt, 'hand_r'), tip=(tip, 'hand_r'), aura=(Vector((0, M[1] - .02, M[2])), 'head')); return arm, back, b, g, marks
def maps(o, name, size):
    m = material(o.name + '_done', load(f'{OUT}/{name}_base.png'), load(f'{OUT}/{name}_normal.png', False)); N = m.node_tree.nodes; t = N.new('ShaderNodeTexImage'); t.image = load(f'{OUT}/{name}_orm.png', False); sp = N.new('ShaderNodeSeparateColor'); m.node_tree.links.new(t.outputs[0], sp.inputs[0]); m.node_tree.links.new(sp.outputs[1], N['Principled BSDF'].inputs['Roughness']); m.node_tree.links.new(sp.outputs[2], N['Principled BSDF'].inputs['Metallic']); return m
if __name__ == '__main__':
    arm, palms, b, g, marks = together(); size = int(ARG('--size', '2048'))
    if '--raw' not in sys.argv:
        he.baked(b, 'body', size)
        bpy.ops.object.select_all(action='DESELECT'); g.select_set(True); bpy.context.view_layer.objects.active = g
        while g.data.uv_layers: g.data.uv_layers.remove(g.data.uv_layers[0])
        g.data.uv_layers.new(name='UVMap'); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=math.radians(60), island_margin=.0008, area_weight=.2); bpy.ops.object.mode_set(mode='OBJECT'); he.baked(g, 'gear', size)
        glow = [i for i, m in enumerate(g.data.materials) if m and m.name.startswith('red') and not m.name.startswith('red_w')]; flags = [p.material_index in glow for p in g.data.polygons]; g.data.materials.clear(); g.data.materials.append(maps(g, 'gear', size)); led = bpy.data.materials.new('led'); led.use_nodes = True; e = led.node_tree.nodes['Principled BSDF']; e.inputs['Emission Color'].default_value = (1, .05, .03, 1); e.inputs['Emission Strength'].default_value = 7; g.data.materials.append(led); g.data.polygons.foreach_set('material_index', [int(x) for x in flags])
        for n in ('old', 'flow'): b.data.uv_layers.remove(b.data.uv_layers[n])
        b.data.materials.clear(); b.data.materials.append(maps(b, 'body', size)); b.data.polygons.foreach_set('material_index', [0] * len(b.data.polygons)); b.data.attributes.remove(b.data.attributes['marks'])
    h = mane().object(material('hair', load(f'{OUT}/hair_base.png'), None, .5, alpha=load(f'{OUT}/hair_alpha.png', False), spec=.3)); eq = worn('eyes_high-poly'); eq.w = [{'head': 1.0}] * len(eq.w); eq.keep(lambda i, f: eq.co[f].mean(0)[0] < 0); eye = eq.object(material('eyes', load(he.toned(mh.texture('eyes_ice.png'), (1.0, .10, .06), 1.0)), None, .05)); obs = dict(body=b, gear=g, hair=h, eyes=eye)
    for n, o in obs.items():
        o.hide_render = False; o.name = o.data.name = n; o.parent = arm; o.modifiers.new('arm', 'ARMATURE').object = arm
        for q in o.data.polygons: q.use_smooth = True
    for k, (at, bn) in marks.items():
        e = bpy.data.objects.new('kurogane_' + k, None); bpy.context.scene.collection.objects.link(e); e.parent = arm; e.parent_type = 'BONE'; e.parent_bone = bn; bpy.context.view_layer.update(); e.matrix_world = Matrix.Translation(at)
    import make_elite as me
    if ARG('--clips'): me.WANTED = ARG('--clips').split(',')
    me.merc_clips(arm, palms, dict(stride=1.05))
    if '--save' in sys.argv: bpy.ops.wm.save_as_mainfile(filepath=ARG('--save')); sys.exit()
    for o in obs.values():
        for sl in o.material_slots:
            if sl.material.name != 'led': sl.material = bpy.data.materials.get('p_' + o.name) or bpy.data.materials.new('p_' + o.name)
    bpy.ops.object.select_all(action='DESELECT'); arm.select_set(True); [c.select_set(True) for c in arm.children_recursive]
    bpy.ops.export_scene.gltf(filepath=os.path.join(OUT, 'kurogane.glb'), export_format='GLB', use_selection=True, export_yup=True, export_materials='EXPORT', export_vertex_color='NONE', export_skins=True, export_animations=True, export_animation_mode='NLA_TRACKS', export_def_bones=False, export_optimize_animation_size=True)

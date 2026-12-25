"""What the hunter wears over the leather: shoulder armour, a cross strap of power cells, a belt, a thigh holster,
knee and shin guards, a wrist computer, the unit on his spine and the implants in his neck and temple.

make_hero.py calls build() with the dressed man standing in his rest pose; every piece is laid on him by firing
rays at his clothes. Pieces are shaded per corner like the machinery in make_vault.py (colour, roughness, metal, light
group, ambient occlusion) and each knows which bones carry it.
Space while modelling: x to his left, y up, z the way he faces, metres."""
import math, random
import numpy as np, bpy
from mathutils import Vector
from mathutils.bvhtree import BVHTree
import make_vault as mv
pi, sin, cos, tau = math.pi, math.sin, math.cos, 2 * math.pi
mv.MAT.update({'plate': ((.050, .054, .062), .34, .80, 0), 'plate2': ((.022, .024, .028), .46, .55, 0), 'edge': ((.40, .42, .45), .28, 1, 0), 'web': ((.0135, .0130, .0125), .88, 0, 0), 'hide': ((.022, .016, .012), .55, 0, 0), 'cell': ((.30, .31, .32), .25, 1, 0), 'accent': ((.42, .030, .018), .40, .1, 0), 'cyan': ((.16, .84, 1.0), .5, 0, 1), 'red': ((1.0, .06, .03), .5, 0, 4)})
mv.NAMES[:] = list(mv.MAT)
A = lambda *v: np.array(v, float)
unit = lambda v: v / max(np.linalg.norm(v), 1e-9)


class Kit:
    def __init__(self, cloth, skin, weights):
        """cloth, skin: lists of (points, faces) in this file's space; weights: (points, list of {bone: weight})"""
        tree = lambda parts: BVHTree.FromPolygons([tuple(c) for p, _ in parts for c in p], [[i + b for i in f] for (p, fs), b in zip(parts, np.cumsum([0] + [len(p) for p, _ in parts[:-1]])) for f in fs])
        self.cloth, self.skin = tree(cloth), tree(skin); self.wp, self.w = weights; self.out = []
    def near(self, c):
        d = np.linalg.norm(self.wp - c, axis=1); k = np.argpartition(d, 6)[:6]; v = 1 / (d[k] + 2e-3) ** 2; g = {}
        for i, a in zip(k, v):
            for b, x in self.w[i].items(): g[b] = g.get(b, 0) + x * a
        t = sorted(g.items(), key=lambda q: -q[1])[:4]; s = sum(x for _, x in t); return {b: x / s for b, x in t}
    def hit(self, o, d, tree=None, far=3.0):
        h = (tree or self.cloth).ray_cast(Vector(o), Vector(d), far); return (A(*h[0]), A(*h[1])) if h[0] else (None, None)
    def piece(self, how):
        """how: a dict of bones for a rigid piece, a point to take them from, or None to bend with the cloth"""
        p = mv.Part('g'); self.out.append((p, how)); return p
    # ---- shapes laid on him
    def sheet(self, origins, dirs, lift, thick, mat, how, tree=None, smooth=3, edge='edge', rim=.0022):
        """an armour plate: a grid of rays, eased into one curve, with a thickness and a bevelled bright rim"""
        O, D = np.asarray(origins, float), np.asarray(dirs, float); n, m = O.shape[:2]; R = np.full((n, m), np.nan)
        for i in range(n):
            for j in range(m):
                h, _ = self.hit(O[i, j], D[i, j], tree)
                if h is not None: R[i, j] = np.linalg.norm(h - O[i, j])
        md = np.nanmedian(R); R = np.where(np.isnan(R) | (abs(R - md) > .09), md, R)
        for _ in range(smooth): q = np.pad(R, 1, mode='edge'); R = np.minimum(R, (q[:-2, 1:-1] + q[2:, 1:-1] + q[1:-1, :-2] + q[1:-1, 2:] + 2 * R) / 6) if _ == 0 else (q[:-2, 1:-1] + q[2:, 1:-1] + q[1:-1, :-2] + q[1:-1, 2:] + 2 * R) / 6
        P = O + D * (R - lift)[..., None]; gu, gv = np.gradient(P, axis=0), np.gradient(P, axis=1); N = np.cross(gu, gv); N /= np.maximum(np.linalg.norm(N, axis=2), 1e-9)[..., None]
        if (N * D).sum() > 0: N = -N
        # the rim: pull the first ring in from the border by the same width everywhere
        T = P + N * thick; B = P.copy(); top = T.copy()
        def pull(a, b): d = b - a; L = np.linalg.norm(d, axis=-1, keepdims=True); return a + d / np.maximum(L, 1e-9) * np.minimum(rim, L * .45)
        top[0], top[-1] = pull(top[0], top[1]), pull(top[-1], top[-2]); top[:, 0], top[:, -1] = pull(top[:, 0], top[:, 1]), pull(top[:, -1], top[:, -2]); p = self.piece(how if how is not None else None)
        idx = np.arange(n * m).reshape(n, m); F = [(idx[i, j], idx[i, j + 1], idx[i + 1, j + 1], idx[i + 1, j]) for i in range(n - 1) for j in range(m - 1)]
        def add(V, NN, F, mat):
            a, b, c = (np.asarray(V).reshape(-1, 3)[[f[k] for f in F]] for k in range(3)); t = np.cross(b - a, c - a); s = (t * np.asarray(NN).reshape(-1, 3)[[f[0] for f in F]]).sum(1); p._add(np.asarray(V).reshape(-1, 3), np.asarray(NN).reshape(-1, 3), [tuple(int(i) for i in (f if q > 0 else f[::-1])) for f, q in zip(F, s)], mat)
        add(top, N, F, mat); add(B, -N, F, mat)
        ring = [(0, j) for j in range(m)] + [(i, m - 1) for i in range(1, n)] + [(n - 1, j) for j in range(m - 2, -1, -1)] + [(i, 0) for i in range(n - 2, 0, -1)]; k = len(ring); mid = P.mean((0, 1))
        a = np.array([top[r] for r in ring]); b = np.array([B[r] for r in ring]); nn = np.array([unit(unit(B[r] - mid) + N[r] * .8) for r in ring]); add(np.concatenate([a, b]), np.concatenate([nn, nn]), [(i, (i + 1) % k, (i + 1) % k + k, i + k) for i in range(k)], edge)
        return p, T, N
    def band(self, pts, nrm, width, thick, mat, how=None, side=None, bow=0):
        """a strap along points, lying on him; side: the direction across it at each point"""
        P, N = np.asarray(pts, float), np.asarray(nrm, float); T = np.gradient(P, axis=0); T /= np.linalg.norm(T, axis=1)[:, None]; S = np.cross(N, T) if side is None else np.asarray(side, float); S /= np.linalg.norm(S, axis=1)[:, None]; p = self.piece(how); w, k = width / 2, len(P); prof = [(-w, 0, -1, -.2), (-w, thick * .7, -.8, .6), (-w + .0022, thick, -.2, 1), (0, thick + bow, 0, 1), (w - .0022, thick, .2, 1), (w, thick * .7, .8, .6), (w, 0, 1, -.2)]
        V = np.concatenate([P + S * x + N * y for x, y, _, _ in prof]); NN = np.concatenate([S * a + N * b for _, _, a, b in prof]); F = [(q * k + i, q * k + i + 1, (q + 1) * k + i + 1, (q + 1) * k + i) for q in range(len(prof) - 1) for i in range(k - 1)]
        a, b, c = (V[[f[j] for f in F]] for j in range(3)); s = (np.cross(b - a, c - a) * NN[[f[0] for f in F]]).sum(1); p._add(V, NN, [f if q > 0 else f[::-1] for f, q in zip(F, s)], mat)
        # stitching: a fine raised line inside each edge
        for x in (-w + .0045, w - .0045):
            for i in range(0, k - 1): a, b = P[i] + S[i] * x + N[i] * (thick + .0002), P[i + 1] + S[i + 1] * x + N[i + 1] * (thick + .0002); p.tube([a + (b - a) * .1, a + (b - a) * .7], .0006, 'hide', 4)
        return p, P, N, S
    def frame(self, p, c, up, out):
        """stand on a point of him: local y along up, z away from him"""
        z = unit(out); y = unit(up - z * (up @ z)); x = np.cross(y, z); M = np.eye(4); M[:3, 0], M[:3, 1], M[:3, 2], M[:3, 3] = x, y, z, c
        class F:
            def __enter__(s): p.stack.append(p.stack[-1] @ M); return p
            def __exit__(s, *_): p.stack.pop()
        return F()


def dress(k, J):
    """J: joints by name in this space"""
    r = random.Random(4)
    for sd, s in (('l', 1), ('r', -1)):
        S, E, H = J['shoulder_' + sd], J['elbow_' + sd], J['hand_' + sd]; d = unit(E - S); w = A(0, 0, 1); w = unit(w - d * (w @ d)); o = unit(np.cross(w, d)) * 1.0
        if o[1] < 0: o = -o
        clav, arm = 'clavicle_' + sd, 'upperarm_' + sd
        # ---- three plates over the shoulder, each under the last
        def plate(t0, t1, a0, a1, lift, thick, mat, how, n=12, m=17, taper=.0, cut=.0):
            u = np.concatenate([[0, .03], np.linspace(.1, .9, n - 4), [.97, 1]]); v = np.concatenate([[0, .025], np.linspace(.08, .92, m - 4), [.975, 1]]); O, D = [], []
            for x in u:
                row, dr = [], []
                for q in v: a = (a0 + (a1 - a0) * q) * (1 - taper * x); t = t0 + (t1 - t0) * x - cut * abs(2 * q - 1) ** 2 * (1 - x); e = o * cos(a) + w * sin(a); row.append(S + d * t + e * .32); dr.append(-e)
                O.append(row); D.append(dr)
            return k.sheet(O, D, lift, thick, mat, how)
        heavy = sd == 'r'
        plate(.118, .205, -1.25, 1.25, .004, .0040, 'plate2', {arm: 1}); plate(.055, .145, -1.35, 1.35, .010, .0045, 'plate2' if heavy else 'plate', {arm: .88, clav: .12}); _, T, N = plate(-.070, .085, -1.22, 1.22, .017, .0055, 'plate', {arm: .55, clav: .45}, n=16, m=21, cut=.028)
        q = k.piece({arm: .55, clav: .45}); n, m = T.shape[:2]; at = lambda i, j: T[int(round(i * (n - 1))), int(round(j * (m - 1)))]; nt = lambda i, j: N[int(round(i * (n - 1))), int(round(j * (m - 1)))]
        # a line of light across it, let into a dark channel, bolts at the corners, a raised rib
        path = np.array([T[int(n * .66), j] for j in range(3, m - 3)]); pn = np.array([N[int(n * .66), j] for j in range(3, m - 3)]); q.tube(path + pn * .0006, .0042, 'plate2', 8); q.tube(path[1:-1] + pn[1:-1] * .0040, .0019, 'cyan', 6)
        for i, j in ((.14, .10), (.14, .90), (.88, .08), (.88, .92), (.3, .5)):
            with k.frame(q, at(i, j), d, nt(i, j)) as g: g.cyl(0, 0, .0010, .0055, .0030, 'edge', 14, 'z', .0008); g.box(0, 0, .0028, .0068, .0014, .0012, 'black', 0)
        for j in (.32, .68): pp = np.array([T[i, int(round(j * (m - 1)))] + N[i, int(round(j * (m - 1)))] * .0012 for i in range(2, int(n * .58))]); q.tube(pp, .0030, 'edge', 6)
        with k.frame(q, at(.42, .5), d, nt(.42, .5)) as g:                              # his mark: a small red chevron
            for z in (0, .012): g.box(-.0065, z, .0012, .016, .0042, .0018, 'accent', 0); g.box(.0065, z, .0012, .016, .0042, .0018, 'accent', 0)
        # ---- strap that holds it under the arm
        a = np.linspace(-pi * .98, pi * .98, 40); P_, N_ = [], []
        for x in a:
            e = o * cos(x) + w * sin(x); h, _ = k.hit(S + d * .165 + e * .3, -e)
            P_.append(np.linalg.norm(h - S - d * .165) if h is not None else np.nan); N_.append(e)
        R = np.array(P_); md = np.nanmedian(R); R = np.where(np.isnan(R), md, np.clip(R, md * .8, md * 1.15)); P_ = S + d * .165 + np.array(N_) * (R + .0012)[:, None]
        for _ in range(2): P_[1:-1] = (P_[:-2] + P_[1:-1] * 2 + P_[2:]) / 4
        k.band(P_, N_, .024, .0026, 'web', side=[d] * len(a))
    # ---- wrist computer on the right forearm, over the sleeve
    S, E, H = J['shoulder_r'], J['elbow_r'], J['hand_r']; d = unit(H - E); o = A(-.45, 1, .1); o = unit(o - d * (o @ d)); w = np.cross(d, o); L = np.linalg.norm(H - E)
    def guard(t0, t1, a, lift, thick, mat, n=12, m=13, off=0):
        u = np.concatenate([[0, .03], np.linspace(.1, .9, n - 4), [.97, 1]]); v = np.concatenate([[0, .03], np.linspace(.1, .9, m - 4), [.97, 1]]); O, D = [], []
        for x in u: e = [o * cos(off + a * (2 * q - 1)) + w * sin(off + a * (2 * q - 1)) for q in v]; O.append([E + d * L * (t0 + (t1 - t0) * x) + f * .25 for f in e]); D.append([-f for f in e])
        return k.sheet(O, D, lift, thick, mat, {'lowerarm_r': 1})
    _, T, N = guard(.30, .80, 1.05, .006, .0045, 'plate'); q = k.piece({'lowerarm_r': 1}); c, nn = T[6, 6], N[6, 6]
    with k.frame(q, c + nn * .004, d, nn) as g:
        g.box(0, 0, .002, .046, .072, .010, 'plate2', .003); g.box(0, .004, .0075, .038, .052, .0012, 'black', .0004); g.box(0, .004, .0083, .034, .048, .0006, 'screen', 0)
        for i in range(7): g.box(-.008 + .004 * (i % 3), .024 - i * .0066, .0089, .012 + .006 * ((i * 5) % 3), .0016, .0004, 'cyan', 0)
        for x in (-.012, 0, .012): g.cyl(x, -.029, .0078, .0034, .003, 'edge' if x else 'red', 10, 'z')
    for t in (.36, .74):
        a = np.linspace(-pi, pi, 34); P_ = []
        for x in a: e = o * cos(x) + w * sin(x); h, _ = k.hit(E + d * L * t + e * .25, -e); P_.append((h if h is not None else E + d * L * t + e * .045) + e * .001)
        k.band(P_, [o * cos(x) + w * sin(x) for x in a], .017, .0024, 'web', side=[d] * len(a))
    # ---- the strap across his chest, front and back, with power cells on it
    def across(p0, p1, z, n=44):
        t = np.linspace(0, 1, n); q = np.array(p0) + (np.array(p1) - np.array(p0)) * t[:, None]; pts = []
        for x, y in q: h, _ = k.hit((x, y, z * 1.5), (0, 0, -z)); pts.append(h[2] * z if h is not None else np.nan)
        pts = np.array(pts); g = np.where(np.isnan(pts), np.nanmin(pts), pts)
        for _ in range(14): f = np.pad(g, 1, mode='edge'); g = np.maximum(g, (f[:-2] + f[2:]) / 2)                       # pulled tight: it bridges hollows
        P = np.stack([q[:, 0], q[:, 1], g * z], 1); s = unit(np.append(q[-1] - q[0], 0)); side = np.cross(s, (0, 0, 1)); T = np.gradient(P, axis=0); N = np.cross(T, side); N = N / np.linalg.norm(N, axis=1)[:, None]; N *= np.sign(N[:, 2:3]) * z; return P + N * .0015, N, np.array([side] * n)
    P1, N1, S1 = across((.100, 1.548), (-.158, 1.105), 1); k.band(P1, N1, .046, .0036, 'web', side=S1, bow=.0006)
    P2, N2, S2 = across((.100, 1.548), (-.158, 1.105), -1); k.band(P2, N2, .046, .0036, 'web', side=S2, bow=.0006)
    run = unit(P1[-1] - P1[0])
    for i in (8, 13, 18, 30, 35):                                                       # cells in their loops
        q = k.piece(k.near(P1[i]))
        with k.frame(q, P1[i] + N1[i] * .004, S1[i], N1[i]) as g:
            g.box(0, 0, .004, .024, .040, .006, 'hide', .002); g.cyl(0, 0, .011, .0088, .062, 'plate2', 18, 'y', .0015); g.cyl(0, .026, .011, .0092, .010, 'cell', 18, 'y', .001); g.cyl(0, -.026, .011, .0092, .010, 'cell', 18, 'y', .001); g.box(0, 0, .0198, .0034, .030, .0012, 'cyan' if i != 30 else 'red', 0); g.box(0, .012, .0125, .021, .005, .017, 'web', .001); g.box(0, -.012, .0125, .021, .005, .017, 'web', .001)
    i = 24; q = k.piece(k.near(P1[i]))                                                  # the buckle
    with k.frame(q, P1[i] + N1[i] * .003, -run, N1[i]) as g:
        g.box(0, 0, .004, .060, .040, .009, 'plate', .003); g.box(0, 0, .0092, .044, .024, .003, 'edge', .001); g.box(0, 0, .0112, .030, .0035, .0012, 'cyan', 0)
        for x in (-.024, .024):
            for y in (-.014, .014): g.cyl(x, y, .0088, .0028, .002, 'edge', 8, 'z')
    # ---- the vest under the open jacket: five narrow plates down the middle, a lamp at the top
    for i in range(6):
        y = 1.405 - i * .046; u = np.array([0, .06, .3, .7, .94, 1]); v = np.array([0, .05, .25, .5, .75, .95, 1]); hw = .036 - .001 * i
        O = [[(hw * (2 * b - 1), y - .042 * a + .010 * abs(2 * b - 1), .5) for b in v] for a in u]; D = [[(0, 0, -1)] * len(v)] * len(u); w_ = k.near(k.hit((0, y - .02, .5), (0, 0, -1))[0]); _, T, N = k.sheet(O, D, .008, .0045, 'plate', w_, smooth=4); q = k.piece(w_)
        with k.frame(q, T[2, 3], A(0, 1, 0), N[2, 3]) as g:
            if i == 0: g.cyl(0, -.004, .002, .0135, .006, 'edge', 28, 'z', .001); g.cyl(0, -.004, .0046, .0100, .003, 'black', 28, 'z')
            if i == 0:
                with g.at(0, -.004, .0062, rx=pi / 2): g.lathe([(.0088, 0), (.0088, .0010), (.0060, .0010), (.0060, 0)], 'cyan', 28); g.cyl(0, .0003, 0, .0032, .0012, 'cyan', 14)
            else: g.box(0, 0, .0010, .026, .0022, .0012, 'cyan' if i in (2, 4) else 'edge', 0)
    # ---- belt, over the jacket
    y = 1.092; a = np.linspace(-pi, pi, 72); P_, N_ = [], []; cz = .0
    for x in a: e = A(sin(x), 0, cos(x)); h, _ = k.hit(A(0, y, cz) + e * .6, -e); P_.append(np.linalg.norm(h[[0, 2]] - (0, cz)) if h is not None else .16); N_.append(e)
    R = np.array(P_)
    for _ in range(10): f = np.concatenate([R[-2:-1], R, R[1:2]]); R = np.maximum(R, (f[:-2] + f[2:]) / 2)
    P_ = A(0, y, cz) + np.array(N_) * (R + .002)[:, None]; T_ = np.gradient(P_, axis=0); T_[0] = T_[-1] = P_[1] - P_[-2]; Nn = np.cross(T_, (0, -1, 0)); Nn /= np.linalg.norm(Nn, axis=1)[:, None]; Nn *= np.sign((Nn * np.array(N_)).sum(1))[:, None]; k.band(P_, Nn, .050, .0045, 'web', side=[(0, 1, 0)] * len(a))
    def on_belt(x): i = int(round((x + pi) / tau * 71)); return P_[i] + Nn[i] * .0045, Nn[i]
    c, nn = on_belt(0); q = k.piece(k.near(c))
    with k.frame(q, c, A(0, 1, 0), nn) as g:
        g.box(0, 0, .005, .078, .060, .010, 'plate', .004); g.box(0, 0, .0108, .058, .040, .003, 'edge', .001); g.box(0, 0, .0126, .050, .032, .0012, 'plate2', .0004); g.box(0, .006, .0134, .034, .0030, .001, 'cyan', 0); g.box(-.008, -.005, .0134, .018, .0030, .001, 'accent', 0)
    for x in (.62, .84, 1.06):
        c, nn = on_belt(x); q = k.piece(k.near(c))
        with k.frame(q, c, A(0, 1, 0), nn) as g: g.box(0, .002, .012, .032, .064, .022, 'hide', .005); g.box(0, .024, .0135, .034, .022, .025, 'plate2', .004); g.box(0, .022, .0268, .010, .006, .002, 'edge', .0006); g.box(0, -.018, .0236, .018, .0022, .001, 'cyan', 0)
    for x in (-.78, -1.12):
        c, nn = on_belt(x); q = k.piece(k.near(c))
        with k.frame(q, c, A(0, 1, 0), nn) as g: g.box(0, -.006, .016, .054, .070, .030, 'hide', .008); g.box(0, .018, .0185, .057, .028, .034, 'hide', .006); g.box(0, .006, .0365, .012, .014, .003, 'edge', .001)
    for x in (1.9, -1.9, 2.5, -2.5):
        c, nn = on_belt(x); q = k.piece(k.near(c))
        with k.frame(q, c, A(0, 1, 0), nn) as g: g.box(0, 0, .009, .044, .056, .018, 'plate2', .005); g.box(0, .010, .0185, .026, .004, .002, 'edge', 0); [g.box(0, -.004 - .006 * j, .0185, .026, .0022, .001, 'black', 0) for j in range(3)]
    # ---- the unit on his back: a flat pack between the shoulder blades and plates down the spine
    back = lambda x, y: k.hit((x, y, -.6), (0, 0, 1))
    c, _ = back(0, 1.44); nn = unit(A(0, .10, -1)); w_ = {'spine_03': 1}; q = k.piece(w_)
    with k.frame(q, c, A(0, 1, 0), nn) as g:
        g.box(0, 0, .010, .150, .140, .024, 'plate', .008); g.box(0, .010, .0235, .104, .088, .006, 'plate2', .003); g.box(0, -.056, .0228, .120, .010, .003, 'edge', .001)
        for i in range(5): g.box(0, .040 - i * .0125, .0275, .080, .0058, .004, 'black', .001); g.box(0, .0368 - i * .0125, .0282, .080, .0012, .001, 'edge', 0)
        for x in (-1, 1):
            g.box(x * .061, .010, .0245, .0060, .078, .004, 'cyan', 0); g.cyl(x * .050, -.056, .026, .0075, .010, 'edge', 14, 'z', .001)
            for y in (-.058, .058): g.cyl(x * .066, y, .0225, .0045, .003, 'edge', 10, 'z')
    for i in range(8):
        y = 1.352 - i * .031; c, n_ = back(0, y); c = c if c is not None else A(0, y, -.13); w_ = k.near(c); q = k.piece(w_); s = 1 - .045 * i
        with k.frame(q, c, A(0, 1, 0), A(0, 0, -1)) as g:
            for x in (-1, 1):
                with g.at(x * .016 * s, 0, .006, rz=x * .42): g.box(0, 0, 0, .040 * s, .021, .010, 'plate', .003)
            g.box(0, .001, .010, .014, .023, .012, 'edge', .003); g.box(0, .001, .0166, .0050, .011, .0014, 'cyan', 0)
    # cables: from the pack over each shoulder to the arm, following the cloth
    for s, sd in ((1, 'l'), (-1, 'r')):
        for j, (mat, rad) in enumerate((('rubber', .0052), ('edge', .0032))):
            pts = [];  S = J['shoulder_' + sd]
            for t in np.linspace(0, 1, 26): x = s * (.050 + (.150 - .006 * j) * t); y = 1.415 + .012 * j - .040 * sin(t * pi) + .02 * t; h, _ = back(x, y); pts.append(h + A(0, 0, -rad * .8) if h is not None else pts[-1])
            pts = np.array(pts)
            for _ in range(3): pts[1:-1] = (pts[:-2] + 2 * pts[1:-1] + pts[2:]) / 4
            q = k.piece(None); q.tube(pts, rad * (1 + .16 * (np.arange(26) % 2)) if j == 0 else rad, mat, 8)
    # ---- a thin light along the top of the collar
    nk = J['neck']; rim = []
    for x in np.linspace(-1.95, 1.95, 44): f = abs(x / 2.52); lean = .010 + .020 * f; R_ = .072 + .010 * f + lean + .004 * sin(x * 7 + 2); up_ = min(1, max(0, (f - .45) / .5)); up_ = up_ * up_ * (3 - 2 * up_); cy = cos(x); rim.append((sin(x) * R_ * 1.05, nk[1] + .006 - .075 * f ** 1.7 + .052 + .020 * up_ + .004 * sin(x * 5) + .0004, -(-nk[2] + .018 + cy * R_ * (.86 if cy > 0 else 1.02) - .030 * f ** 3)))
    q = k.piece({'spine_03': .72, 'neck_01': .28}); q.tube(rim, .0032, 'plate2', 8); q.tube(np.array(rim) + A(0, .0022, 0), .0016, 'cyan', 6)
    # ---- implants. Both temples: a slim port ahead of the ear, a line of lights along the cheekbone, cables behind
    ey = J['eye']
    for s in (-1, 1):
        def skin(y, z): h, n_ = k.hit((s * .4, y, z), (-s, 0, 0), k.skin); return h, n_
        u = np.array([0, .08, .35, .65, .92, 1]); v = np.array([0, .04, .2, .4, .6, .8, .96, 1]); z0, z1 = ey[2] - .076, ey[2] - .034
        O = [[(s * .4, ey[1] + .004 + .010 * b + (.0085 - .004 * b) * (1 - 2 * a), z0 + (z1 - z0) * b) for b in v] for a in u]; D = [[(-s, 0, 0)] * len(v)] * len(u); _, T, N = k.sheet(O, D, .0002, .0016, 'plate', {'head': 1}, tree=k.skin, smooth=0, rim=.0010); q = k.piece({'head': 1})
        q.tube(T[3, 1:-1] + N[3, 1:-1] * .0002, .0008, 'cyan', 6)
        with k.frame(q, T[2, 1], A(0, 1, 0), N[2, 1]) as g: g.cyl(0, 0, .0010, .0060, .0030, 'edge', 20, 'z', .0006); g.cyl(0, 0, .0027, .0038, .0010, 'black', 16, 'z'); g.cyl(0, 0, .0034, .0018, .0006, 'cyan', 12, 'z')
        for i in range(5):                                                            # seams of the implant running down the jaw
            h, n_ = skin(ey[1] - .018 - .013 * i, ey[2] - .068 + .0035 * i)
            if h is None: continue
            with k.frame(q, h, A(0, 1, .2), n_) as g: g.box(0, 0, .0003, .0042, .0085, .0012, 'plate', .0004); g.box(0, 0, .0010, .0012, .0040, .0004, 'cyan' if i % 2 == 0 else 'edge', 0)
        # neck: two cables from under the ear into the collar
        for j in range(3):
            pts = []
            for t in np.linspace(0, 1, 18):
                h, n_ = k.hit((s * .4, ey[1] - .058 - .105 * t, ey[2] - .098 - .009 * j + .010 * sin(t * 3)), (-s, 0, 0), k.skin); pts.append(h + A(s * .0018, 0, 0) if h is not None else pts[-1])
            pts = np.array(pts)
            for _ in range(2): pts[1:-1] = (pts[:-2] + 2 * pts[1:-1] + pts[2:]) / 4
            q = k.piece(('run', pts[0], pts[-1], {'head': 1}, {'neck_01': .8, 'spine_03': .2})); q.tube(pts, .0028 if j != 1 else .0022, ('rubber', 'cell', 'accent')[j], 7)
            if j == 0:
                for t in (3, 8): q.tube([pts[t] - A(0, .003, 0), pts[t] + A(0, .003, 0)], .0040, 'edge', 10)
    # ---- right thigh: two straps, the holster and the hand cannon in it
    H_, K_ = J['hip_r'], J['knee_r']; d = unit(K_ - H_)
    def loop(H_, d, t, wid, bones, side_):
        a = np.linspace(-pi, pi, 40); f = unit(A(0, 0, 1) - d * d[2]); u = np.cross(d, f); P_, N_ = [], []; c = H_ + d * t
        for x in a:
            e = u * cos(x) + f * sin(x); h, _ = k.hit(c + e * .2, -e, far=.16); P_.append(np.linalg.norm(h - c) if h is not None else np.nan); N_.append(e)
        R = np.array(P_); md = np.nanmedian(R); R = np.where(np.isnan(R), md, np.minimum(R, md * 1.16))
        for _ in range(8): q = np.concatenate([R[-2:-1], R, R[1:2]]); R = np.maximum(R, (q[:-2] + q[2:]) / 2 - .0002)
        k.band(c + np.array(N_) * (R + .0012)[:, None], N_, wid, .0032, 'web', bones, side=[d] * len(a))
    for t in (.185, .285): loop(H_, d, t, .034, {'thigh_r': 1}, -1)
    o = unit(A(-1, 0, .12) - d * (A(-1, 0, .12) @ d)); h, _ = k.hit(H_ + d * .235 + o * .3, -o); q = k.piece({'thigh_r': 1})
    with k.frame(q, h, -d, o) as g:
        g.box(0, 0, .006, .100, .170, .010, 'plate2', .005); g.box(.004, -.012, .024, .052, .150, .034, 'hide', .010); g.box(.004, .046, .0245, .058, .020, .038, 'plate', .004); g.box(.004, -.080, .024, .046, .012, .036, 'edge', .003); g.box(.030, -.01, .0255, .0035, .100, .010, 'cyan', 0)
        # what shows of the pistol: the back of the slide, the hammer, the grip raked back
        g.box(.004, .090, .024, .030, .070, .026, 'edge', .004); g.box(.004, .098, .0375, .020, .040, .002, 'plate2', .0006); g.box(.004, .126, .024, .022, .010, .020, 'plate2', .003); g.box(.004, .100, .0388, .004, .026, .001, 'cyan', 0)
        with g.at(-.036, .104, .024, rz=1.18): g.box(0, 0, 0, .034, .086, .026, 'plate2', .007); [g.box(0, -.028 + .011 * j, .0135, .024, .0040, .002, 'black', 0) for j in range(6)]; g.box(0, .044, 0, .038, .010, .028, 'edge', .003)
        for x in (-.040, .046):
            for y in (-.070, .070): g.cyl(x, y, .0115, .0042, .003, 'edge', 10, 'z')
    # ---- left thigh: one strap and a flat case; knees and shins
    H_, K_ = J['hip_l'], J['knee_l']; d = unit(K_ - H_); loop(H_, d, .235, .034, {'thigh_l': 1}, 1); o = unit(A(1, 0, .15) - d * (A(1, 0, .15) @ d)); h, _ = k.hit(H_ + d * .235 + o * .3, -o); q = k.piece({'thigh_l': 1})
    with k.frame(q, h, -d, o) as g: g.box(0, 0, .016, .080, .108, .026, 'hide', .009); g.box(0, .034, .0185, .084, .040, .031, 'hide', .008); g.box(0, .018, .0345, .018, .022, .004, 'edge', .0014); g.box(0, -.034, .0295, .050, .0026, .001, 'accent', 0)
    for sd, s in (('l', 1), ('r', -1)):
        K_, F_ = J['knee_' + sd], J['ankle_' + sd]
        def front(y0, y1, hw0, hw1, lift, thick, mat, how, n=11, m=11, point=0):
            u = np.concatenate([[0, .04], np.linspace(.12, .88, n - 4), [.96, 1]]); v = np.concatenate([[0, .04], np.linspace(.12, .88, m - 4), [.96, 1]]); O, D = [], []
            for a in u:
                y = y0 + (y1 - y0) * a; t = (K_[1] - y) / (K_[1] - F_[1]); c = K_ + (F_ - K_) * max(-.2, t); row, dr = [], []
                for b in v: g_ = (hw0 + (hw1 - hw0) * a) * (2 * b - 1); e = A(sin(g_), 0, cos(g_)); row.append(A(c[0], y - point * (1 - abs(2 * b - 1)) * (a - .5) * 2, c[2]) + e * .25); dr.append(-e)
                O.append(row); D.append(dr)
            return k.sheet(O, D, lift, thick, mat, how, smooth=6)
        knee = {'thigh_' + sd: .42, 'calf_' + sd: .58}; front(.462, .415, 1.0, .9, .006, .004, 'plate2', {'calf_' + sd: 1}, n=8); _, T, N = front(.600, .455, .95, 1.0, .012, .0065, 'plate', knee, point=.014); q = k.piece(knee)
        with k.frame(q, T[5, 5], A(0, 1, 0), N[5, 5]) as g: g.box(0, .006, .0016, .044, .056, .005, 'plate2', .002); g.box(0, .006, .0044, .030, .0028, .0012, 'cyan', 0); [g.cyl(x, y, .0040, .0036, .003, 'edge', 10, 'z') for x in (-.016, .016) for y in (-.014, .026)]
        _, T, N = front(.408, .205, .80, .70, .005, .0045, 'plate', {'calf_' + sd: 1}, n=14); q = k.piece({'calf_' + sd: 1}); q.tube(T[2:-2, 5] + N[2:-2, 5] * .001, .0034, 'edge', 6)
        for j in (2, 8): q.tube(T[3:-3, j] + N[3:-3, j] * .0006, .0014, 'plate2' if j == 2 else 'cyan', 6)
        for y in (.36, .25):
            c = K_ + (F_ - K_) * ((K_[1] - y) / (K_[1] - F_[1])); loop(c, unit(F_ - K_), 0, .022, {'calf_' + sd: 1}, s)


def build(clothes, head, J, weights):
    """one object, 'gear', with vertex groups"""
    k = Kit(clothes, head, weights); dress(k, J); V, F, M, W, N = [], [], [], [], []; b = 0
    for p, how in k.out:
        if not p.v: continue
        v = np.concatenate(p.v)
        if how is None: w = [k.near(c) for c in v]
        elif isinstance(how, tuple):
            _, a, e, wa, we = how; t = np.clip(((v - a) @ (e - a)) / ((e - a) @ (e - a)), 0, 1); w = [{q: wa.get(q, 0) * (1 - x) + we.get(q, 0) * x for q in {*wa, *we}} for x in t]
        else: w = [how] * len(v)
        V.append(v); n = np.concatenate(p.n); N.append(n / np.maximum(np.linalg.norm(n, axis=1), 1e-9)[:, None]); F += [tuple(i + b for i in f) for f in p.f]; M += p.m; W += w; b += len(v)
    V, N = np.concatenate(V), np.concatenate(N); q = mv.Part('gear'); q.v, q.n, q.f, q.m, q.count = [V], [N], F, M, b; o = mv.mesh(q); me = o.data
    # how open the air is at each point: rays against himself and everything he wears
    solid = BVHTree.FromPolygons([tuple(c) for c in V] + [tuple(c) for p, _ in clothes for c in p], [list(f) for f in F] + [[i + b + e for i in f] for (p, fs), e in zip(clothes, np.cumsum([0] + [len(p) for p, _ in clothes[:-1]])) for f in fs]); g = np.random.default_rng(3); D = g.normal(size=(20, 3)); D /= np.linalg.norm(D, axis=1)[:, None]; open_ = np.zeros(b)
    for i in range(b):
        n = N[i]; s = 0; o_ = Vector(V[i] + n * .0012)
        for d in D:
            e = d if d @ n > 0 else -d; h = solid.ray_cast(o_, Vector(e), .07); c = float(e @ n); s += c * (1 if h[0] is None else h[3] / .07 * .6)
        open_[i] = s / max(1e-6, sum(abs(float(d @ n)) for d in D))
    loops = np.zeros(len(me.loops), 'i'); me.loops.foreach_get('vertex_index', loops); total = np.zeros(len(me.polygons), 'i'); me.polygons.foreach_get('loop_total', total); m = np.repeat(np.array(M), total); T = [mv.MAT[x] for x in mv.NAMES]
    c = me.color_attributes.new('Color', 'FLOAT_COLOR', 'CORNER'); me.color_attributes.active_color = c; me.color_attributes.render_color_index = 0; c.data.foreach_set('color', np.concatenate([np.sqrt(np.array([t[0] for t in T], 'f'))[m], np.ones((len(m), 1), 'f')], 1).ravel())
    for name, x, y in (('kind', np.array([t[3] + t[1] * .95 for t in T])[m], np.array([t[2] for t in T])[m]), ('shade', np.clip(.12 + .95 * open_, 0, 1)[loops], np.array([1. if mv.NAMES[i] in ('plate', 'plate2', 'edge', 'cell') else 0. for i in range(len(T))])[m])): me.uv_layers.new(name=name).data.foreach_set('uv', np.stack([x, 1 - y], 1).ravel().astype('f'))
    groups = {}
    for i, w in enumerate(W):
        for bone, x in w.items():
            if x > .01: groups.setdefault(bone, []).append((i, x))
    for bone, l in groups.items():
        vg = o.vertex_groups.new(name=bone)
        for i, x in l: vg.add([i], x, 'REPLACE')
    print('gear', len(V), sum(len(f) - 2 for f in F), flush=True); return o
def painted(o):
    """for Blender's own previews: a material that reads the corners like the game does"""
    m = bpy.data.materials.new('gear'); m.use_nodes = True; N, L = m.node_tree.nodes, m.node_tree.links.new; b = N['Principled BSDF']; c = N.new('ShaderNodeVertexColor'); c.layer_name = 'Color'; sq = N.new('ShaderNodeMix'); sq.data_type = 'RGBA'; sq.blend_type = 'MULTIPLY'; sq.inputs[0].default_value = 1; L(c.outputs[0], sq.inputs[6]); L(c.outputs[0], sq.inputs[7]); L(sq.outputs[2], b.inputs['Base Color']); L(sq.outputs[2], b.inputs['Emission Color'])
    u = N.new('ShaderNodeUVMap'); u.uv_map = 'kind'; s = N.new('ShaderNodeSeparateXYZ'); L(u.outputs[0], s.inputs[0])
    def f(op, a, q): n = N.new('ShaderNodeMath'); n.operation = op; L(a, n.inputs[0]); n.inputs[1].default_value = q; return n.outputs[0]
    L(f('DIVIDE', f('FRACT', s.outputs[0], 0), .95), b.inputs['Roughness']); one = N.new('ShaderNodeMath'); one.operation = 'SUBTRACT'; one.inputs[0].default_value = 1; L(s.outputs[1], one.inputs[1]); L(one.outputs[0], b.inputs['Metallic']); L(f('MULTIPLY', f('GREATER_THAN', s.outputs[0], .99), 5), b.inputs['Emission Strength'])
    o.data.materials.clear(); o.data.materials.append(m); return m

"""The machinery of the top floor: the vault in the floor and what comes up out of it, the cold computer hanging
over it, three scanner arms, benches, racks, desks, stasis pods, pillar services, hidden guns and window shutters.
Everything is modelled here from numbers, shaded per corner (roughness, metal, light group, ambient occlusion) and
written as one file whose parts vault.js and summit.js place and move.

    /tmp/bvenv/bin/python tools/make_vault.py [--only part,part]     writes tools/raw/vault/vault.glb
pack_vault.sh turns it into models/vault.glb, and make_chip.py paints the microchip.
Space here is the game's own: x right, y up, z towards the viewer, metres."""
import bpy, math, os, random, sys
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.join(HERE, 'raw', 'vault'); os.makedirs(OUT, exist_ok=True)
pi, sin, cos, tau = math.pi, math.sin, math.cos, 2 * math.pi
ONLY = sys.argv[sys.argv.index('--only') + 1].split(',') if '--only' in sys.argv else None
# colour (linear), roughness, metal, light group. Groups: 1 vault light, 2 small lamps always on, 3 warning amber,
# 4 trap red, 5 working light, 6 instrument screens
MAT = {
    'steel': ((.36, .37, .385), .30, 1, 0), 'bright': ((.62, .63, .65), .18, 1, 0), 'gun': ((.075, .080, .088), .38, .95, 0), 'black': ((.018, .019, .021), .50, .35, 0),
    'white': ((.56, .575, .58), .40, .05, 0), 'grey': ((.20, .215, .23), .45, .25, 0), 'dark': ((.045, .050, .056), .52, .45, 0), 'rubber': ((.012, .012, .013), .72, 0, 0),
    'gold': ((.86, .52, .17), .20, 1, 0), 'brass': ((.62, .40, .15), .32, 1, 0), 'copper': ((.72, .29, .14), .26, 1, 0), 'yellow': ((.72, .42, .015), .46, .05, 0), 'red': ((.38, .018, .012), .42, .05, 0),
    'blue': ((.03, .12, .24), .45, .05, 0), 'foil': ((.70, .70, .72), .24, 1, 0), 'lens': ((.01, .012, .018), .05, .6, 0),
    'cyan': ((.25, .92, 1.0), .5, 0, 1), 'led': ((.30, 1.0, .62), .5, 0, 2), 'ledb': ((.25, .70, 1.0), .5, 0, 2), 'ledr': ((1.0, .10, .05), .5, 0, 2), 'amber': ((1.0, .48, .06), .5, 0, 3), 'trap': ((1.0, .05, .025), .5, 0, 4), 'lamp': ((.92, .97, 1.0), .5, 0, 5), 'screen': ((.20, .75, .95), .3, 0, 6)}
NAMES = list(MAT)


class Part:
    """points, normals and faces collected from simple solids"""
    def __init__(self, name): self.name = name; self.v, self.n, self.f, self.m, self.count = [], [], [], [], 0; self.stack = [np.eye(4)]
    def _add(self, v, n, f, mat):
        M = self.stack[-1]; v = np.asarray(v, float); n = np.asarray(n, float); R = M[:3, :3]
        self.v.append(v @ R.T + M[:3, 3]); self.n.append(n @ np.linalg.inv(R)); f = [tuple(i + self.count for i in q) for q in f]
        if np.linalg.det(R) < 0: f = [q[::-1] for q in f]
        self.f += f; self.m += [NAMES.index(mat)] * len(f); self.count += len(v)
    def at(self, x=0, y=0, z=0, rx=0, ry=0, rz=0, s=1): return _At(self, x, y, z, rx, ry, rz, s)
    def box(self, x, y, z, w, h, d, mat, r=.006, div=.6):
        """a block with rounded edges; r=0 leaves it sharp"""
        c = np.array([x, y, z]); H = np.array([w, h, d]) / 2; r = min(r, H.min() * .8)
        if r <= 0:
            V, N, F = [], [], []
            for a in range(3):
                for s in (-1, 1):
                    u, w_ = (a + 1) % 3, (a + 2) % 3; i = len(V)
                    for p, q in ((-1, -1), (1, -1), (1, 1), (-1, 1)): t = np.zeros(3); t[a] = s * H[a]; t[u] = p * H[u]; t[w_] = q * H[w_]; V.append(t + c); e = np.zeros(3); e[a] = s; N.append(e)
                    F.append((i, i + 1, i + 2, i + 3) if s > 0 else (i + 3, i + 2, i + 1, i))
            return self._add(V, N, F, mat)
        L = []
        for a in range(3): k = max(1, int(math.ceil((2 * H[a] - 2 * r) / div))); L.append(np.concatenate([[-H[a]], np.linspace(-H[a] + r, H[a] - r, k + 1), [H[a]]]))
        V, N, F = [], [], []
        for a in range(3):
            u, w_ = (a + 1) % 3, (a + 2) % 3
            for s in (-1, 1):
                A, B = np.meshgrid(L[u], L[w_], indexing='ij'); p = np.zeros(A.shape + (3,)); p[..., a] = s * H[a]; p[..., u] = A; p[..., w_] = B; p = p.reshape(-1, 3); q = np.clip(p, -H + r, H - r); d = p - q; d /= np.linalg.norm(d, axis=1)[:, None]
                i = len(V) and sum(len(t) for t in V); V.append(q + d * r + c); N.append(d); nu, nw = len(L[u]), len(L[w_])
                for j in range(nu - 1):
                    for k in range(nw - 1):
                        t = (i + j * nw + k, i + (j + 1) * nw + k, i + (j + 1) * nw + k + 1, i + j * nw + k + 1); F.append(t if s > 0 else t[::-1])
        self._add(np.concatenate(V), np.concatenate(N), F, mat)
    def lathe(self, prof, mat, seg=32, a0=0, a1=tau, sharp=.5, x=0, y=0, z=0):
        """turns a profile of (radius, height) round the upright; the outside is on the right going up"""
        whole = abs(a1 - a0 - tau) < 1e-6; P = np.array(prof, float); d = np.diff(P, axis=0); keep = np.linalg.norm(d, axis=1) > 1e-7; n = np.stack([d[:, 1], -d[:, 0]], 1); n /= np.maximum(np.linalg.norm(n, axis=1), 1e-9)[:, None]
        V, N, F = [], [], []; ang = np.linspace(a0, a1, seg + 1); S, C = np.sin(ang), np.cos(ang); rows = []
        def row(p, m):
            rows.append(len(rows)); V.append(np.stack([p[0] * S + x, np.full(seg + 1, p[1] + y), p[0] * C + z], 1)); N.append(np.stack([m[0] * S, np.full(seg + 1, m[1]), m[0] * C], 1)); return rows[-1]
        def smooth(i, j): return i >= 0 and j < len(n) and float(n[i] @ n[j]) > cos(sharp)
        for i in range(len(d)):
            if not keep[i]: continue
            s = n[i] + n[i - 1] if smooth(i - 1, i) else n[i]; e = n[i] + n[i + 1] if smooth(i, i + 1) else n[i]
            a = row(P[i], s / np.linalg.norm(s)); b = row(P[i + 1], e / np.linalg.norm(e)); w = seg + 1
            for k in range(seg): F.append((a * w + k, a * w + k + 1, b * w + k + 1, b * w + k))
        self._add(np.concatenate(V), np.concatenate(N), F, mat)
    def cyl(self, x, y, z, r, h, mat, seg=16, axis='y', bev=.0):
        b = min(bev, r * .4, h * .4); p = [(0, -h / 2), (r - b, -h / 2)] + ([(r, -h / 2 + b), (r, h / 2 - b)] if b else [(r, h / 2)]) + [(r - b, h / 2), (0, h / 2)]
        with self.at(x, y, z, rx=pi / 2 if axis == 'z' else 0, rz=-pi / 2 if axis == 'x' else 0): self.lathe(p, mat, seg)
    def tube(self, pts, r, mat, seg=8, close=False):
        P = np.array(pts, float); n = len(P); T = np.roll(P, -1, 0) - np.roll(P, 1, 0)
        if not close: T[0], T[-1] = P[1] - P[0], P[-1] - P[-2]
        T /= np.maximum(np.linalg.norm(T, axis=1), 1e-9)[:, None]; u = np.cross(T[0], (0, 1, 0) if abs(T[0][1]) < .9 else (1, 0, 0)); u /= np.linalg.norm(u); V, N, F = [], [], []; a = np.linspace(0, tau, seg, endpoint=False)
        for i in range(n):
            u = u - T[i] * (u @ T[i]); u /= np.linalg.norm(u); w = np.cross(T[i], u); d = np.cos(a)[:, None] * u + np.sin(a)[:, None] * w; V.append(P[i] + d * (r[i] if hasattr(r, '__len__') else r)); N.append(d)
        for i in range(n if close else n - 1):
            for k in range(seg): j = (i + 1) % n; F.append((i * seg + k, i * seg + (k + 1) % seg, j * seg + (k + 1) % seg, j * seg + k))
        self._add(np.concatenate(V), np.concatenate(N), F, mat)
    def hose(self, a, b, r, mat, sag=.2, out=None, seg=7, n=12, rib=0):
        """a cable from a to b: sag hangs it, out pushes its middle that way"""
        a, b = np.array(a, float), np.array(b, float); o = np.array(out if out is not None else (0, 0, 0), float); t = np.linspace(0, 1, n * (3 if rib else 1) + 1); k = 4 * t * (1 - t)
        self.tube(a + (b - a) * t[:, None] + k[:, None] * (o + np.array([0, -sag, 0])), r * (1 + rib * (np.arange(len(t)) % 2)) if rib else r, mat, seg)
    def bolt(self, x, y, z, r, mat='steel', way='y', h=None):
        h = h or r * .7
        with self.at(x, y, z, rx={'z': pi / 2, '-z': -pi / 2}.get(way, 0), rz={'x': -pi / 2, '-x': pi / 2}.get(way, 0)): self.lathe([(r * 1.35, 0), (r * 1.35, h * .25), (r, h * .25), (r, h), (r * .45, h), (r * .45, h * .5), (0, h * .5)], mat, 6)


class _At:
    def __init__(self, p, x, y, z, rx, ry, rz, s): self.p = p; X = np.array([[1, 0, 0], [0, cos(rx), -sin(rx)], [0, sin(rx), cos(rx)]]); Y = np.array([[cos(ry), 0, sin(ry)], [0, 1, 0], [-sin(ry), 0, cos(ry)]]); Z = np.array([[cos(rz), -sin(rz), 0], [sin(rz), cos(rz), 0], [0, 0, 1]]); self.M = np.eye(4); self.M[:3, :3] = Y @ X @ Z * s; self.M[:3, 3] = (x, y, z)
    def __enter__(self): self.p.stack.append(self.p.stack[-1] @ self.M); return self.p
    def __exit__(self, *_): self.p.stack.pop()
def spin(p, n, a0=0):
    for i in range(n):
        with p.at(ry=a0 + tau * i / n): yield i
PARTS = {}
def part(f): PARTS[f.__name__] = f; return f
rnd = random.Random(9)


# ------------------------------------------------------------------ the vault
@part
def well(p):
    """what stands under the glass floor round the vault, and the collar of the vault itself"""
    R, Q = 3.3, 4.0
    # The floor plate: a square of steel with a round window
    n = 96; a = np.linspace(0, tau, n + 1); sq = lambda t: (lambda s, c: (Q / max(abs(s), abs(c)) * s, Q / max(abs(s), abs(c)) * c))(sin(t), cos(t)); V, F = [], []
    for t in a: x, z = sq(t); V += [(R * sin(t), 0, R * cos(t)), (x, 0, z)]
    for i in range(n): F.append((2 * i, 2 * i + 1, 2 * i + 3, 2 * i + 2))
    p._add(V, [(0, 1, 0)] * len(V), F, 'grey'); p.lathe([(R, 0), (R, -.62)], 'dark', 96); p.lathe([(R - .07, -.012), (R + .16, -.012), (R + .16, .008), (R + .13, .012), (R - .05, .012), (R - .07, .008), (R - .07, -.05)][::1], 'steel', 96)
    for i in spin(p, 48): p.bolt(0, .012, R + .055, .014, 'gun')
    p.lathe([(R, -.60), (.5, -.60)][::-1], 'black', 64)
    # Ribs that carry the glass
    for i in spin(p, 12):
        p.box(0, -.075, 2.32, .06, .13, 1.96, 'steel', .008); p.box(0, -.33, 1.42, .09, .54, .09, 'gun'); p.box(0, -.33, 3.12, .09, .54, .12, 'gun')
        for q in (1.7, 2.3, 2.9): p.bolt(0, -.012, q, .012, 'gun')
        p.box(0, -.15, 2.3, .012, .012, 1.5, 'cyan', 0)
    for r in (1.75, 2.55): p.lathe([(r - .03, -.10), (r + .03, -.10), (r + .03, -.012), (r - .03, -.012), (r - .03, -.10)], 'steel', 96)
    # Magnet coils, wound in copper, with feed pipes and looms of cable between them
    for r, k in ((1.62, .10), (2.16, .115), (2.78, .10)):
        a = np.linspace(0, tau, 24 * 8, endpoint=False); p.tube(np.stack([r * np.sin(a), np.full(len(a), -.40), r * np.cos(a)], 1), k * (1 + .07 * (np.arange(len(a)) % 2)), 'copper', 10, True)
        for i in spin(p, 12, .13): p.box(0, -.40, r, .07, k * 2.35, k * 2.35, 'gun', .012); p.box(0, -.40 + k * 1.2, r, .03, .012, .05, 'led' if i % 3 else 'amber', 0)
    for j, r in enumerate((1.36, 1.44, 1.90, 2.42, 2.50, 3.02, 3.10)): a = np.linspace(0, tau, 120, endpoint=False); p.tube(np.stack([(r + .02 * np.sin(a * 9 + j)) * np.sin(a), -.50 + .02 * np.sin(a * 7 + 2 * j), (r + .02 * np.sin(a * 9 + j)) * np.cos(a)], 1), .028 if j % 3 else .04, ['foil', 'red', 'rubber', 'blue', 'rubber', 'foil', 'rubber'][j], 7, True)
    for i in spin(p, 12, .26): p.box(0, -.53, 1.98, .34, .10, .16, 'dark'); p.box(0, -.472, 1.98, .26, .01, .03, 'ledb', 0); p.hose((.1, -.50, 2.05), (.05, -.46, 2.95), .018, 'rubber', 0, (.12, .06, 0)); p.hose((-.1, -.50, 2.05), (-.06, -.44, 2.92), .014, 'yellow', 0, (-.10, .08, 0)); p.cyl(0, -.45, 2.98, .06, .28, 'foil', 14, bev=.01); p.cyl(0, -.29, 2.98, .035, .06, 'brass', 10)
    # The collar
    p.lathe([(1.34, 0), (1.34, .05), (1.30, .07), (1.24, .07), (1.24, .10), (1.20, .13), (1.20, .25), (1.16, .30), (1.08, .345), (.84, .372)], 'gun', 96)
    p.lathe([(.84, .372), (.82, .385), (.60, .392), (.585, .385), (.585, .345), (.52, .345), (.52, .30)], 'steel', 96); p.lathe([(.52, .30), (.52, -1.5)], 'dark', 48)
    for y in (.20, -.05, -.30, -.55, -.80): p.lathe([(.518, y - .012), (.505, y - .012), (.505, y + .012), (.518, y + .012)], 'cyan', 48)
    for i in range(36):
        t = tau * i / 36
        with p.at(ry=t): p.box(0, .368, .985, .009 if i % 3 else .016, .008, .05 if i % 3 else .09, 'bright', 0)
    for i in range(24): p.lathe([(.80, .3868), (.625, .3925)][::-1], 'yellow' if i % 2 else 'black', 3, tau * i / 24, tau * (i + 1) / 24)
    for i in spin(p, 24): p.bolt(0, .37, .895, .017, 'steel')
    p.lathe([(1.2005, .185), (1.2065, .185), (1.2065, .200), (1.2005, .200)], 'cyan', 96)
    for i in spin(p, 12, pi / 12):
        p.box(0, .185, 1.215, .34, .10, .05, 'dark', .010); p.box(0, .185, 1.243, .26, .055, .008, 'grey', .004)
        for q in (-1, 1): p.bolt(q * .145, .185, 1.24, .008, 'steel', 'z')
        for q in range(5): p.box(-.08 + q * .028, .195, 1.249, .014, .010, .004, 'led' if q < 4 else 'amber', 0)
        for q in range(4): p.box(.07 + q * .014, .183, 1.249, .006, .036, .004, 'black', 0)
    for i in spin(p, 6): p.box(0, .325, 1.02, .22, .075, .34, 'dark', .014); p.box(0, .366, 1.02, .16, .012, .26, 'steel', .004); p.cyl(0, .335, .84, .034, .06, 'bright', 14, 'z')
    # Feeds that climb out of the floor into the collar
    for i in spin(p, 6, pi / 6):
        for q, m in ((-.10, 'rubber'), (0, 'foil'), (.10, 'rubber')): p.hose((q, .20, 1.22), (q * 1.3, .005, 1.66), .026, m, -.05, (0, .03, .04), 9, 8, .12 if q == 0 else 0); p.cyl(q * 1.3, .012, 1.66, .042, .03, 'steel', 12)
        p.box(0, .012, 1.66, .38, .022, .13, 'gun', .006)
@part
def blade(p):
    """one of the eight doors over the shaft; closed, its point is at the middle"""
    a = pi / 8 - .012; r = .575; pts = [(.012, 0)] + [(r, t) for t in np.linspace(-a, a, 9)]; top = [(q * sin(t), .013, q * cos(t)) for q, t in pts]; n = len(top); low = [(x, -.013, z) for x, _, z in top]
    p._add(top, [(0, 1, 0)] * n, [tuple(range(n))], 'steel'); p._add(low, [(0, -1, 0)] * n, [tuple(range(n))[::-1]], 'gun')
    for i in range(n):
        j = (i + 1) % n; e = np.array(top[j]) - top[i]; m = np.cross((0, 1, 0), e); m = -m / np.linalg.norm(m); p._add([low[i], low[j], top[j], top[i]], [m] * 4, [(0, 1, 2, 3)], 'bright')
    for s in (-1, 1):
        with p.at(ry=s * (a - .028)): p.box(0, .016, .33, .014, .008, .42, 'gun', .003)
    p.box(0, .017, .43, .10, .012, .10, 'gun', .004); p.box(0, .016, .27, .008, .006, .14, 'amber', 0)
    for z in (.39, .47):
        for s in (-1, 1): p.bolt(s * .038, .022, z, .008, 'bright')
@part
def lock(p):
    """a bar that holds the collar shut and draws back; it lies along z"""
    p.box(0, 0, 0, .13, .05, .30, 'bright', .010); p.box(0, .028, .02, .07, .014, .20, 'yellow', .004); p.box(0, .030, -.12, .09, .012, .03, 'black', .002)
    for z in (-.07, .10): p.bolt(0, .034, z, .012, 'gun')
    p.cyl(0, 0, -.19, .026, .10, 'bright', 14, 'z', .006)
@part
def sleeve(p):
    """the outer stage of the lift; its top is at 0"""
    p.lathe([(.25, -1.5), (.25, -.05), (.262, -.045), (.262, 0), (.19, 0), (.19, -.05)], 'steel', 40)
    for i in spin(p, 6): p.box(0, -.75, .255, .03, 1.3, .016, 'gun', .004); p.bolt(0, 0, .226, .011, 'gun')
    for i in spin(p, 3, .5): p.box(0, -.42, .252, .012, .60, .006, 'cyan', 0)
    for i in range(12): p.lathe([(.2508, -.12 - i * .1), (.2508, -.112 - i * .1)], 'black', 40)
@part
def mast(p):
    """the inner stage and the cradle on top; the middle of the chip rides .30 above 0"""
    p.lathe([(.165, -1.5), (.165, -.10), (.175, -.09), (.175, -.055), (.14, -.03), (.14, 0), (.055, 0), (.055, .03), (0, .03)], 'bright', 40)
    for i in spin(p, 4): p.box(0, -.8, .168, .018, 1.3, .010, 'gun', .003)
    for i in spin(p, 12): p.bolt(0, -.055 + .02, .155, .007, 'gun')
    p.lathe([(.1405, -.022), (.1445, -.022), (.1445, -.010), (.1405, -.010)], 'cyan', 40)
    # Yoke
    p.box(0, .045, 0, .30, .035, .085, 'gun', .010); p.box(0, .072, 0, .22, .022, .058, 'steel', .006); p.cyl(0, .062, .048, .013, .02, 'brass', 12, 'z')
    for s in (-1, 1): p.cyl(s * .148, .052, 0, .024, .098, 'bright', 18, 'z', .004); p.hose((s * .06, .01, -.05), (s * .13, .04, -.05), .006, 'rubber', .03, (0, 0, -.05)); p.hose((s * .04, .01, -.05), (s * .10, .05, -.045), .005, 'copper', .03, (0, 0, -.07)); p.box(s * .075, .088, 0, .045, .016, .020, 'rubber', .003); p.box(s * .075, .084, .031, .03, .006, .004, 'led', 0)
    p.box(0, .094, -.004, .030, .026, .014, 'gold', .002)
@part
def finger(p):
    """one of the two hands that hold the chip by its edge; hinged at 0, the right one"""
    p.cyl(0, 0, 0, .020, .064, 'gun', 18, 'z', .003); p.bolt(0, 0, .032, .010, 'brass', 'z')
    for z in (-.021, .021): p.tube([(0, 0, z), (.035, .055, z), (.048, .12, z), (.044, .19, z)], .0085, 'bright', 8)
    p.cyl(.036, .058, 0, .011, .058, 'steel', 12, 'z'); p.cyl(.047, .125, 0, .009, .054, 'steel', 12, 'z'); p.tube([(.004, .01, 0), (.040, .10, 0)], .006, 'brass', 8); p.tube([(.018, .042, 0), (.047, .125, 0)], .0036, 'bright', 8)
    p.box(.036, .222, 0, .030, .085, .058, 'gun', .006); p.box(.0205, .222, 0, .008, .070, .036, 'rubber', .002)
    for y in (.200, .222, .244): p.box(.0520, y, 0, .003, .012, .030, 'steel', 0)
    p.box(.036, .222, .030, .016, .050, .003, 'cyan', 0); p.hose((.0, .0, -.034), (.040, .20, -.030), .0035, 'copper', 0, (.03, 0, -.012), 6, 10)


# ------------------------------------------------------------------ the cold computer over it
@part
def fridge(p):
    """a dilution refrigerator, hung from 0 downwards: gold plates, coax by the hundred, and the read head"""
    p.lathe([(1.18, -.06), (1.22, -.03), (1.22, .06), (1.18, .09), (0, .09)], 'gun', 72); p.lathe([(0, -.06), (1.18, -.06)][::1], 'gun', 72)
    for i in spin(p, 24): p.bolt(0, -.062, 1.10, .020, 'steel', 'y', .02); p.box(0, -.075, 1.10, .03, .02, .03, 'steel', 0)
    for i in spin(p, 4, pi / 4): p.cyl(0, .30, .85, .07, .5, 'foil', 18); p.cyl(0, .07, .85, .11, .05, 'steel', 18, bev=.008)
    plates = [(-.75, 1.04, 'gold'), (-1.45, .95, 'gold'), (-2.08, .85, 'gold'), (-2.66, .73, 'gold'), (-3.16, .60, 'gold')]; prev = (-.06, 1.1)
    for j, (y, r, m) in enumerate(plates):
        p.lathe([(.10, y - .018), (r - .006, y - .018), (r, y - .012), (r, y + .012), (r - .006, y + .018), (.10, y + .018)], m, 72)
        for i in spin(p, 6, j * .1): p.cyl(0, (y + prev[0]) / 2, r - .07, .017, prev[0] - y, 'foil', 12); p.cyl(0, y + .035, r - .07, .032, .03, 'brass', 12, bev=.004); p.cyl(0, y - .032, r - .07, .032, .026, 'brass', 6); p.cyl(0, prev[0] - .035, r - .07, .030, .03, 'brass', 12, bev=.004)
        for i in spin(p, 30 - 3 * j, .05): p.bolt(0, y + .018, r - .025, .008, 'brass')
        # Coax: a rank of thin lines dropping through each plate with a bend to take up the cold
        n = 40 - 5 * j; h = prev[0] - y
        for i in range(n):
            t = tau * i / n + .03 * j; q = r * (.80 if i % 2 else .68); b = .05 + .035 * (i % 3); y0, y1 = prev[0] - .02, y + .02; s = np.linspace(0, 1, 15); bulge = np.where((s > .3) & (s < .7), np.sin((s - .3) / .4 * pi) ** 2, 0) * b; ang = t + np.where((s > .3) & (s < .7), np.sin((s - .3) / .4 * tau), 0) * .035
            p.tube(np.stack([(q + bulge) * np.sin(ang), y0 + (y1 - y0) * s, (q + bulge) * np.cos(ang)], 1), .0052, 'copper' if i % 5 == 0 else 'foil', 5)
            with p.at(ry=t): p.box(0, y + .034, q, .018, .032, .018, 'gold', .003); p.box(0, y - .030, q, .015, .024, .015, 'brass', 0)
        # Hung on each plate: exchangers, amplifiers, a coil or two
        for i in spin(p, 5, .4 * j):
            if i % 2: p.box(0, y - .10, r * .42, .15, .13, .09, 'gold', .008); p.box(0, y - .10, r * .42 + .047, .11, .09, .004, 'gun', 0); [p.bolt(a * .06, y - .10 + b * .05, r * .42 + .046, .006, 'steel', 'z') for a in (-1, 1) for b in (-1, 1)]
            else:
                s = np.linspace(0, 1, 60); a = s * tau * 6; p.tube(np.stack([.045 * np.cos(a), y - .05 - s * .19, r * .42 + .045 * np.sin(a)], 1), .009, 'copper', 6); p.cyl(0, y - .15, r * .42, .022, .24, 'foil', 12)
        prev = (y, r)
    p.cyl(0, -1.6, 0, .085, 3.0, 'foil', 24)
    a = np.linspace(0, tau * 9, 260); p.tube(np.stack([(.13) * np.cos(a), -.8 - a / (tau * 9) * 1.2, (.13) * np.sin(a)], 1), .014, 'copper', 7)
    # The can at the bottom, and the eye that reads the chip
    p.lathe([(0, -3.92), (.30, -3.92), (.33, -3.89), (.33, -3.30), (.36, -3.29), (.36, -3.18), (.33, -3.17)], 'gold', 56)
    for y in (-3.42, -3.56, -3.70, -3.82): p.lathe([(.331, y - .008), (.338, y - .008), (.338, y + .008), (.331, y + .008)], 'brass', 56)
    for i in spin(p, 18): p.bolt(0, -3.292 + .115, .345, .009, 'steel')
    for i in spin(p, 8): p.hose((0, -3.19, .50), (0, -3.88, .20), .010, 'copper', 0, (0, .05, .20), 6, 14)
    p.lathe([(.0, -4.34), (.055, -4.34), (.085, -4.30), (.085, -4.20), (.13, -4.14), (.16, -4.02), (.20, -3.95), (.20, -3.92)], 'bright', 40); p.lathe([(.0, -4.345), (.045, -4.345), (.050, -4.335)], 'cyan', 28)
    for y in (-4.00, -4.08): p.lathe([(.205 - (y < -4.05) * .035, y - .007), (.215 - (y < -4.05) * .035, y - .007), (.215 - (y < -4.05) * .035, y + .007), (.205 - (y < -4.05) * .035, y + .007)], 'cyan', 40)


# ------------------------------------------------------------------ scanner arms: post, two links, head
@part
def armpost(p):
    """hangs from the ceiling; the shoulder is at 0"""
    p.cyl(0, 1.55, 0, .10, 2.8, 'grey', 24); p.lathe([(.26, 2.9), (.26, 3.0)], 'gun', 24); p.lathe([(.10, .30), (.17, .30), (.19, .26), (.19, .10), (.17, .06), (0, .06)][::-1], 'gun', 28)
    for i in spin(p, 8): p.bolt(0, .30, .145, .012, 'steel')
    for s in (-1, 1): p.box(s * .15, 0, 0, .06, .30, .22, 'grey', .02); p.cyl(s * .185, 0, 0, .085, .03, 'gun', 20, 'x', .006); p.bolt(s * .2, 0, 0, .025, 'steel', 'x' if s > 0 else '-x')
    for q, m in ((-.05, 'rubber'), (0, 'rubber'), (.05, 'yellow')): p.tube([(q, 2.9, -.13), (q, 1.6, -.135), (q, .5, -.14), (q * .8, .2, -.21), (q * .6, 0, -.17)], .017, m, 7)
    for y in (.8, 1.5, 2.2): p.box(0, y, -.12, .19, .04, .07, 'steel', .006)
    p.lathe([(.192, .17), (.196, .17), (.196, .19), (.192, .19)], 'amber', 28)
def _link(p, L, w, body):
    p.cyl(0, 0, 0, w * 1.25, w * 2.0, body, 26, 'x', .014); p.box(0, 0, L / 2, w * 1.15, w * 1.35, L - w * 1.4, body, .035, .3); p.box(0, w * .70, L / 2, w * .7, .02, L * .62, 'gun', .006); p.cyl(0, 0, L, w * .95, w * 1.7, 'gun', 24, 'x', .010)
    for s in (-1, 1): p.box(s * w * .6, 0, L * .5, .012, w * .55, L * .55, 'gun', .003); p.bolt(s * w * 1.0, 0, 0, w * .42, 'steel', 'x' if s > 0 else '-x', .02); p.bolt(s * w * .85, 0, L, w * .32, 'steel', 'x' if s > 0 else '-x', .02); p.box(s * w * .61, w * .1, L * .5, .004, .010, L * .4, 'amber', 0)
    p.tube([(w * .3, w * .95, -.02), (w * .35, w * 1.35, L * .25), (w * .25, w * 1.15, L * .6), (w * .2, w * .9, L)], w * .16, 'rubber', 8); p.tube([(-w * .3, w * .95, -.02), (-w * .3, w * 1.5, L * .3), (-w * .25, w * 1.1, L * .7), (-w * .2, w * .9, L)], w * .13, 'yellow', 8)
    p.cyl(0, -w * .95, L * .42, w * .22, L * .5, 'gun', 14, 'z', .006); p.cyl(0, -w * .95, L * .75, w * .11, L * .3, 'bright', 12, 'z'); p.box(0, -w * .85, L * .17, w * .3, w * .3, .05, 'steel', .006); p.box(0, -w * .85, L * .9, w * .3, w * .3, .05, 'steel', .006)
@part
def armupper(p): _link(p, 1.45, .13, 'white')
@part
def armfore(p): _link(p, 1.30, .095, 'white')
@part
def armhead(p):
    p.cyl(0, 0, .05, .075, .12, 'gun', 24, 'z', .01); p.box(0, 0, .19, .17, .15, .18, 'white', .02); p.box(0, .085, .19, .12, .03, .14, 'gun', .006); p.cyl(0, 0, .32, .062, .10, 'gun', 28, 'z', .006); p.cyl(0, 0, .372, .050, .014, 'lens', 28, 'z'); p.cyl(0, 0, .381, .017, .006, 'trap', 18, 'z')
    for s in (-1, 1): p.cyl(s * .10, -.01, .27, .020, .20, 'steel', 14, 'z', .004); p.cyl(s * .10, -.01, .372, .013, .006, 'cyan', 12, 'z'); p.box(s * .088, .03, .19, .006, .03, .10, 'amber', 0)
    for i in range(8):
        with p.at(0, 0, .345, rz=tau * i / 8): p.box(0, .055, 0, .010, .012, .03, 'steel', 0)


# ------------------------------------------------------------------ the laboratory round it
@part
def rack(p):
    """one bay of servers, .62 wide, facing x"""
    p.box(-.26, 1.15, 0, .50, 2.28, .612, 'dark', .012, 2); p.box(-.24, .05, 0, .54, .10, .62, 'black', .008, 2); p.box(-.24, 2.29, 0, .56, .05, .62, 'gun', .008, 2)
    for s in (-1, 1): p.box(.012, 1.17, s * .29, .035, 2.12, .030, 'gun', .005, 2)
    y = .15; j = 0
    while y < 2.18:
        h = (.085, .085, .13, .085, .175)[(j * 7) % 5]; h = min(h, 2.22 - y); m = 'gun' if j % 3 else 'dark'; p.box(-.002, y + h / 2, 0, .03, h - .012, .545, m, 0)
        p.box(.0145, y + h / 2, .045, .003, h * .55, .22, 'black', 0)
        for s in (-1, 1): p.box(.026, y + h / 2, s * .245, .022, h * .62, .010, 'steel', 0)
        for q in range(3): c = rnd.random(); p.box(.0145, y + h / 2 + .012, -.20 + q * .026, .004, .010, .010, 'ledr' if c < .08 else 'led' if c < .55 else 'ledb', 0)
        p.box(.0145, y + h / 2 - .016, -.165, .004, .006, .07, 'ledb' if j % 2 else 'led', 0)
        if h > .15: p.box(.016, y + h / 2, .215, .006, h * .55, .045, 'screen', 0)
        y += h; j += 1
    for q in range(5): p.tube([(.03, .25 + q * .4, .272), (.055, .33 + q * .4, .285), (.04, .60 + q * .4, .276)], .008, ['yellow', 'blue', 'rubber', 'red', 'yellow'][q], 5)
@part
def bench(p):
    """an optical bench, 2.6 long and .9 deep, chest high: lasers, mirrors, a microscope"""
    p.box(0, 1.035, 0, 2.60, .17, .90, 'gun', .012); p.box(0, 1.122, 0, 2.56, .012, .86, 'steel', .004); p.box(0, .50, 0, 2.30, .78, .64, 'white', .015); p.box(0, .06, 0, 2.34, .12, .68, 'black', .01)
    for z in (-1, 1):
        for i in range(4): p.box(-.84 + i * .56, .52, z * .325, .52, .66, .02, 'white', .008); p.box(-.84 + i * .56, .74, z * .342, .22, .018, .022, 'steel', .005); [p.box(-.84 + i * .56, .28 + q * .035, z * .337, .30, .012, .004, 'black', 0) for q in range(4)]
        p.box(0, .915, z * .325, 2.2, .010, .006, 'cyan', 0)
        for i in range(2): p.box(-.84 + i * 1.12, .62, z * .338, .03, .012, .004, 'led', 0)
    for x in (-1.15, 1.15):
        for z in (-.34, .34): p.cyl(x, .47, z, .075, .94, 'foil', 18, bev=.01); p.cyl(x, .90, z, .10, .07, 'rubber', 18, bev=.01)
    for i in range(25):
        for k in range(7): p.box(-1.2 + i * .1, 1.1285, -.36 + k * .12, .010, .002, .010, 'black', 0)
    # A laser head, its beam folded by four mirrors into a small chamber
    p.box(-.95, 1.195, -.24, .52, .12, .15, 'gun', .010); p.box(-.95, 1.262, -.24, .40, .012, .08, 'steel', .003); [p.box(-1.12 + i * .05, 1.20, -.163, .02, .08, .004, 'black', 0) for i in range(6)]; p.box(-.80, 1.262, -.20, .03, .014, .03, 'amber', 0); p.cyl(-.67, 1.20, -.24, .026, .06, 'brass', 14, 'x')
    M = [(-.10, -.24), (-.10, .20), (.42, .20), (.42, -.12)]; q = (-.64, -.24)
    for i, (x, z) in enumerate(M):
        d = math.hypot(x - q[0], z - q[1]); a = math.atan2(x - q[0], z - q[1])
        with p.at((x + q[0]) / 2, 1.20, (z + q[1]) / 2, ry=a): p.box(0, 0, 0, .005, .005, d, 'trap' if 0 else 'cyan', 0)
        with p.at(x, 0, z, ry=(-pi / 4, pi / 4 + pi, -pi / 4 + pi, pi / 4)[i]): p.cyl(0, 1.135, 0, .035, .014, 'black', 16); p.cyl(0, 1.165, 0, .011, .06, 'steel', 10); p.box(0, 1.205, -.012, .062, .062, .014, 'black', .004); p.cyl(0, 1.205, 0, .024, .010, 'bright', 18, 'z'); p.cyl(.02, 1.225, -.028, .006, .02, 'brass', 8, 'z'); p.cyl(-.02, 1.185, -.028, .006, .02, 'brass', 8, 'z')
        q = (x, z)
    p.cyl(.62, 1.21, -.12, .10, .16, 'foil', 26, bev=.01); p.cyl(.62, 1.30, -.12, .075, .02, 'steel', 26); [p.bolt(.62 + .085 * sin(tau * i / 8), 1.29, -.12 + .085 * cos(tau * i / 8), .007, 'gun') for i in range(8)]; p.cyl(.50, 1.20, -.12, .03, .06, 'brass', 16, 'x'); p.hose((.62, 1.31, -.12), (.95, 1.13, -.36), .014, 'rubber', -.10, None, 7, 10)
    # Microscope
    p.box(.98, 1.145, .14, .20, .035, .26, 'white', .010); p.box(.98, 1.27, .06, .07, .24, .06, 'white', .015); p.box(.98, 1.385, .11, .08, .06, .20, 'white', .015); p.cyl(.98, 1.32, .19, .034, .06, 'gun', 18); [p.cyl(.98 + .016 * a, 1.275, .19 + .016 * b, .010, .05, 'bright', 12) for a, b in ((-1, 0), (1, 0), (0, 1))]; p.box(.98, 1.215, .18, .14, .014, .14, 'gun', .003); p.box(.98, 1.225, .19, .05, .004, .05, 'cyan', 0)
    with p.at(.98, 1.43, .02, rx=-.7): p.cyl(-.025, .035, 0, .015, .09, 'black', 12); p.cyl(.025, .035, 0, .015, .09, 'black', 12)
    # Wafer carrier and a reader
    p.box(.10, 1.142, -.33, .26, .03, .16, 'black', .006); [p.box(.0 + i * .022, 1.205, -.33, .003, .11, .13, 'foil' if i % 2 else 'copper', 0) for i in range(10)]
    with p.at(-.55, 1.13, .22, rx=-.35): p.box(0, .10, 0, .34, .22, .022, 'black', .006); p.box(0, .10, .0125, .31, .19, .003, 'screen', 0)
    p.box(-.55, 1.137, .20, .16, .016, .12, 'gun', .004)
@part
def desk(p):
    """a control desk, 2.1 wide, its screens towards z"""
    p.box(0, .50, -.05, 2.0, .96, .55, 'dark', .02); p.box(0, .05, 0, 2.06, .10, .66, 'black', .01); p.box(0, .30, .24, 1.7, .012, .006, 'cyan', 0)
    with p.at(0, 1.00, .14, rx=.22):
        p.box(0, 0, 0, 2.1, .06, .62, 'grey', .016); p.box(0, .034, .06, 1.98, .008, .40, 'gun', .003)
        for b in (-.62, .10, .66): p.box(b, .042, .10, .46, .010, .16, 'black', .003); [p.box(b - .20 + i * .033, .049, .05 + k * .033, .026, .008, .026, 'grey' if (i * k) % 7 else 'ledb', 0) for i in range(13) for k in range(4)]
        for i in range(9): p.cyl(-.26 + i * .03 - .04, .046, .10, .009, .02, 'steel' if i % 3 else 'red', 10)
        for i in range(10): p.box(-.86 + i * .19, .042, -.10, .03, .010, .014, ['led', 'amber', 'led', 'ledb'][i % 4], 0)
    for x, a in ((-.66, .22), (0, 0), (.66, -.22)):
        with p.at(x, 1.42, -.16 + abs(a) * .3, ry=a, rx=-.08): p.box(0, 0, -.015, .64, .40, .035, 'black', .010); p.box(0, -.26, -.05, .05, .20, .04, 'steel', .006); [p.box(-.2 + i * .1, 0, -.036, .05, .25, .004, 'gun', 0) for i in range(5)]
    for i in range(6): p.hose((-.7 + i * .28, .95, -.33), (-.6 + i * .24, .12, -.34), .012, ['rubber', 'rubber', 'yellow', 'blue', 'rubber', 'red'][i], .05, (.05 * (-1) ** i, 0, -.05))
@part
def pod(p):
    """a stasis pod that nobody is in yet: base and head, the glass between them is drawn by the game"""
    p.lathe([(0, 0), (.66, 0), (.66, .10), (.62, .14), (.62, .30), (.58, .38), (.50, .42), (.44, .42), (.44, .36), (0, .36)], 'white', 48); p.lathe([(.621, .20), (.628, .20), (.628, .225), (.621, .225)], 'cyan', 48)
    p.lathe([(0, 2.44), (.44, 2.44), (.44, 2.38), (.50, 2.38), (.58, 2.42), (.62, 2.50), (.62, 2.70), (.56, 2.80), (.30, 2.88), (0, 2.88)], 'white', 48); p.lathe([(.40, 2.436), (.30, 2.436)][::1], 'lamp', 40); p.lathe([(.30, .364), (.40, .364)], 'lamp', 40)
    for i in spin(p, 16): p.bolt(0, .42, .545, .010, 'steel')
    for i in spin(p, 6, .52): p.box(0, 1.40, .545 - 1.09, .05, 1.96, .035, 'steel', .008) if i in (0, 1, 5) else None
    p.box(0, 1.40, -.60, .52, 2.3, .16, 'gun', .02); [p.hose((-.2 + i * .1, 2.62, -.55), (-.2 + i * .1, .28, -.55), .022, ['foil', 'rubber', 'red', 'rubber', 'foil'][i], 0, (0, 0, -.16), 8, 14) for i in range(5)]
    # The harness: a spine rest, straps, clamps for wrists and ankles
    p.box(0, 1.30, -.30, .16, 1.50, .05, 'black', .02); p.box(0, 2.02, -.27, .22, .20, .06, 'rubber', .03); p.box(0, 1.52, -.27, .42, .34, .045, 'rubber', .02); p.box(0, 1.05, -.27, .34, .14, .045, 'rubber', .02)
    for s in (-1, 1):
        for y, x in ((1.12, .27), (.56, .14)):
            with p.at(s * x, y, -.20, rx=pi / 2 * 0): p.lathe([(.050, -.03), (.062, -.03), (.062, .03), (.050, .03), (.050, -.03)], 'steel', 20); p.box(0, 0, -.075, .05, .05, .05, 'gun', .006); p.box(0, 0, .064, .02, .02, .006, 'amber', 0)
        p.tube([(s * .12, 2.05, -.22), (s * .19, 2.18, -.12), (s * .20, 2.32, -.1), (s * .16, 2.44, -.1)], .012, 'rubber', 7)
    p.tube([(0, 1.98, -.10), (0, 2.12, -.02), (.02, 2.30, 0), (.02, 2.44, 0)], .022, 'foil', 9); p.lathe([(0, 1.89), (.06, 1.90), (.07, 1.95), (.045, 1.99), (0, 1.995)], 'rubber', 18, z=-.10)
    p.box(.0, .86, .60, .34, .26, .06, 'gun', .012); p.box(0, .87, .633, .29, .19, .004, 'screen', 0); p.box(0, .63, .60, .05, .22, .04, 'steel', .006)
@part
def services(p):
    """what climbs the pillars: facing z, 1.5 wide, from the floor to the ceiling"""
    for i, (x, r, m) in enumerate(((-.62, .055, 'foil'), (-.50, .035, 'red'), (.50, .05, 'foil'), (.62, .035, 'blue'))):
        p.cyl(x, 5, .07, r, 9.9, m, 14)
        for y in (.9, 2.6, 4.9, 7.2): p.cyl(x, y, .07, r * 1.45, .07, 'steel', 14, bev=.006); p.box(x, y + .3, .03, r * 3, .05, .06, 'gun', .006)
    p.box(0, 1.55, .055, .72, 1.70, .11, 'grey', .015); p.box(0, 1.55, .112, .64, 1.62, .012, 'dark', .006); p.box(-.02, 2.05, .124, .46, .30, .008, 'screen', 0); p.box(0, 2.05, .119, .54, .38, .012, 'black', .004)
    for i in range(3):
        with p.at(-.19 + i * .19, 1.66, .118, rx=pi / 2): p.lathe([(.070, 0), (.070, .03), (.062, .035), (.060, .022), (0, .022)][::1], 'steel', 26); p.lathe([(.058, .023), (0, .023)][::1], 'white', 26)
        with p.at(-.19 + i * .19, 1.66, .144, rz=(-.7, .5, 1.3)[i]): p.box(0, .020, 0, .006, .045, .003, 'red', 0)
    for i in range(8): p.box(-.245 + i * .07, 1.47, .122, .030, .030, .012, ['led', 'led', 'amber', 'led', 'ledb', 'ledr', 'led', 'ledb'][i], .003)
    for i in range(6): p.box(-.225 + i * .09, 1.32, .124, .05, .13, .016, 'black', .004); p.box(-.225 + i * .09, 1.34 - .03 * (i % 2), .140, .03, .035, .02, 'steel' if i % 3 else 'red', .004)
    for i in range(9): p.box(0, .84 + i * .04, .120, .50, .016, .008, 'black', 0)
    for i in range(5): p.hose((-.24 + i * .12, .72, .10), (-.30 + i * .15, .05, .12), .020, ['rubber', 'yellow', 'rubber', 'blue', 'rubber'][i], 0, (.03 * (-1) ** i, 0, .06), 7, 10)
    for i in range(5): p.hose((-.24 + i * .12, 2.42, .08), (-.24 + i * .12, 3.62, .08), .020, ['rubber', 'rubber', 'yellow', 'rubber', 'red'][i], 0, (.05 * (-1) ** i, 0, .06), 7, 12)
    for s in (-1, 1): p.cyl(s * .56, 1.30, .16, .020, .10, 'steel', 12, 'z'); [p.tube([(s * .56 + .075 * sin(tau * k / 20), 1.30 + .075 * cos(tau * k / 20), .21) for k in range(20)], .011, 'red', 7, True)]; p.box(s * .56, 1.30, .21, .13, .014, .012, 'red', .003); p.box(s * .56, 1.30, .21, .014, .13, .012, 'red', .003)
    # The hatch the gun comes out of
    p.box(0, 4.02, .06, .82, .74, .12, 'gun', .02); p.box(0, 4.02, .10, .66, .56, .06, 'black', .01); [p.bolt(a * .37, 4.02 + b * .32, .12, .014, 'steel', 'z') for a in (-1, 1) for b in (-1, 1)]; p.box(0, 4.44, .12, .5, .03, .012, 'trap', 0)
    for i in range(10): p.box(-.36 + i * .08, 3.62, .124, .04, .05, .005, 'yellow' if i % 2 else 'black', 0)
@part
def gun(p):
    """the gun behind the hatch; it turns about 0 and points along z"""
    p.lathe([(0, -.13), (.10, -.13), (.12, -.10), (.12, .10), (.10, .13), (0, .13)], 'grey', 26); p.box(0, 0, .16, .19, .17, .30, 'gun', .02); p.box(0, .10, .13, .12, .05, .22, 'dark', .012); p.box(0, -.10, .10, .10, .08, .16, 'dark', .012)
    for s in (-1, 1): p.cyl(s * .052, -.01, .52, .022, .50, 'gun', 16, 'z', .004); p.cyl(s * .052, -.01, .76, .031, .10, 'black', 16, 'z', .006); [p.box(s * .052, -.01, .38 + i * .045, .052, .052, .014, 'steel', .004) for i in range(6)]
    p.cyl(0, .115, .26, .036, .05, 'black', 20, 'z', .005); p.cyl(0, .115, .288, .026, .010, 'trap', 20, 'z'); p.box(0, .13, .05, .05, .01, .10, 'trap', 0); p.hose((.10, -.06, .02), (.05, -.10, .16), .018, 'rubber', .08, None, 7, 8)
@part
def shutter(p):
    """armour that drops over one window: 5 wide, 7.4 high, its foot at 0, facing z"""
    for i in range(13): p.box(0, .29 + i * .565, 0, 4.98, .545, .09, 'grey', .022, 5); p.box(0, .29 + i * .565, .05, 4.6, .10, .03, 'gun', 0)
    for x in (-2.40, 0, 2.40): p.box(x, 3.7, .055, .14, 7.3, .05, 'gun', .012, 2)
    for i in range(20): p.box(-2.37 + i * .25, .07, .052, .125, .13, .012, 'yellow' if i % 2 else 'black', 0)
    for i in range(7):
        for x in (-2.40, 2.40): p.bolt(x, .5 + i * 1.1, .08, .030, 'steel', 'z')
    p.box(-1.2, 1.9, .068, .9, .02, .01, 'trap', 0); p.box(1.2, 1.9, .068, .9, .02, .01, 'trap', 0)


# ------------------------------------------------------------------ the chip, mapped flat onto one picture
def chip():
    """.30 square, face to z. Its picture covers it from -.16 to .16 both ways; the back uses the lower half's twin"""
    p = Part('chip'); mats = []
    p.box(0, 0, 0, .300, .300, .010, 'black', .0015, .05); p.box(0, 0, .0085, .150, .150, .007, 'bright', .0015); p.box(0, 0, .0140, .092, .092, .004, 'lens', .0006)
    for s in (-1, 1):
        for i in range(4): p.box(s * .098, -.0645 + i * .043, .0095, .030, .036, .009, 'black', .0010); p.box(-.0645 + i * .043, s * .098, .0095, .036, .030, .009, 'black', .0010)
    for a in (-1, 1):
        for b in (-1, 1): p.box(a * .1335, b * .1335, .0075, .024, .024, .005, 'steel', .0012); p.cyl(a * .1335, b * .1335, .0115, .0066, .005, 'gold', 14, 'z', .001); p.box(a * .098, b * .098, .0075, .018, .012, .005, 'brass', .0008)
    for s in (-1, 1):
        for i in range(17): p.box(s * .1235, -.104 + i * .013, .0072, .0056, .0036, .0044, 'brass' if i % 4 else 'black', .0004); p.box(-.104 + i * .013, s * .1235, .0072, .0036, .0056, .0044, 'brass' if (i + 2) % 4 else 'black', .0004)
    for i in range(6): p.cyl(-.055 + i * .022, .0, -.0065, .006, .003, 'gold', 12, 'z')
    return p


def mesh(p):
    v = np.concatenate(p.v); n = np.concatenate(p.n); me = bpy.data.meshes.new(p.name); me.from_pydata([(a, -c, b) for a, b, c in v.tolist()], [], p.f); me.polygons.foreach_set('use_smooth', [True] * len(p.f)); n = n / np.maximum(np.linalg.norm(n, axis=1), 1e-9)[:, None]
    me.validate(clean_customdata=False)
    assert len(me.polygons) == len(p.f), (p.name, len(me.polygons), len(p.f))
    me.normals_split_custom_set_from_vertices([(a, -c, b) for a, b, c in n.tolist()]); o = bpy.data.objects.new(p.name, me); bpy.context.collection.objects.link(o); return o
def paint(o, p, floor):
    """colour as its square root, roughness and metal in one set of coordinates, light group and shade in the other"""
    me = o.data; bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o; ao = me.color_attributes.new('ao', 'FLOAT_COLOR', 'CORNER'); me.color_attributes.active_color = ao; plane = None
    if floor is not None: bpy.ops.mesh.primitive_plane_add(size=30, location=(0, 0, floor)); plane = bpy.context.object; bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o
    sc = bpy.context.scene; sc.render.engine = 'CYCLES'; sc.cycles.samples = 32; sc.cycles.device = 'CPU'; sc.world.light_settings.distance = .45
    if not o.data.materials: o.data.materials.append(bpy.data.materials.new('m'))
    bpy.ops.object.bake(type='AO', target='VERTEX_COLORS'); k = len(me.loops); a = np.zeros(k * 4, 'f'); me.color_attributes['ao'].data.foreach_get('color', a); shade = np.clip(a[::4], 0, 1); print(p.name, 'mean shade %.2f, black %.2f' % (shade.mean(), (shade < .02).mean()))
    if plane: bpy.data.objects.remove(plane)
    me.color_attributes.remove(me.color_attributes['ao']); total = np.zeros(len(me.polygons), 'i'); me.polygons.foreach_get('loop_total', total); m = np.repeat(np.array(p.m), total); T = [MAT[x] for x in NAMES]
    c = me.color_attributes.new('Color', 'FLOAT_COLOR', 'CORNER'); me.color_attributes.active_color = c; me.color_attributes.render_color_index = 0; rgb = np.sqrt(np.array([t[0] for t in T], 'f'))[m]; c.data.foreach_set('color', np.concatenate([rgb, np.ones((k, 1), 'f')], 1).ravel())
    for name, x, y in (('a', [t[1] for t in T], [t[2] for t in T]), ('b', [t[3] / 8 for t in T], None)): u = me.uv_layers.new(name=name); u.data.foreach_set('uv', np.stack([np.array(x, 'f')[m], 1 - (np.array(y, 'f')[m] if y is not None else shade)], 1).ravel().astype('f'))

if __name__ == '__main__':
    [bpy.data.objects.remove(o) for o in list(bpy.data.objects)]; FLOOR = {'rack': 0, 'bench': 0, 'desk': 0, 'pod': 0}
    if not bpy.context.scene.world: bpy.context.scene.world = bpy.data.worlds.new('w')
    done = []
    for name, f in PARTS.items():
        if ONLY and name not in ONLY: continue
        p = Part(name); f(p); o = mesh(p); paint(o, p, FLOOR.get(name)); o.hide_render = True; done.append(o); print(name, sum(len(q) - 2 for q in p.f), flush=True)
    if not ONLY or 'chip' in ONLY:
        p = chip(); o = mesh(p); paint(o, p, None); u = o.data.uv_layers['a']; L = np.zeros(len(o.data.loops), 'i'); o.data.loops.foreach_get('vertex_index', L); q = np.concatenate(p.v)[L]; nz = np.concatenate(p.n)[L][:, 2]; back = nz < -.5
        # The front fills the top half of the picture, the back the bottom half.
        u.data.foreach_set('uv', np.stack([q[:, 0] / .32 + .5, np.where(back, .5 * (q[:, 1] / .32 + .5), .5 + .5 * (q[:, 1] / .32 + .5))], 1).ravel().astype('f')); done.append(o); print('chip', sum(len(q) - 2 for q in p.f))
    for o in done: o.hide_render = False
    bpy.ops.export_scene.gltf(filepath=os.path.join(OUT, 'vault.glb'), export_format='GLB', export_yup=True, export_normals=True, export_texcoords=True, export_vertex_color='ACTIVE', export_all_vertex_colors=False, export_materials='NONE', export_animations=False)
    if '--save' in sys.argv: bpy.ops.wm.save_as_mainfile(filepath=sys.argv[sys.argv.index('--save') + 1])

"""The combat android's machinery, used by make_troops.py: a thin black frame with ball and disc joints, pistons and
cable runs, and separate armour plates standing off it, each one bolted to a single bone so that nothing bends that
should not. Everything is drawn round the person's own joints, so the clips made for the troops fit unchanged."""
import bpy, bmesh, math
from mathutils import Vector, Matrix

def droid(p, arm, tk):
    """tk: hexcol, mpiece, cyl, TRS, OBJ_G, freg from make_troops.py"""
    hexcol, mpiece, cyl, TRS, OBJ_G, freg = tk
    C = p.spec['cols']; W = hexcol(C['white']); W2 = hexcol(0xb9bfc5); K = hexcol(0x0e1013); G = hexcol(0x2b2f35); G2 = hexcol(0x41474e); ST = hexcol(0x868d94); R = hexcol(C['led']); OR = hexcol(0xc8641a)
    X, Y, Z = Vector((1, 0, 0)), Vector((0, 1, 0)), Vector((0, 0, 1)); FR = -Y; I = Matrix.Identity(4)
    J = lambda n: p.cube('joint-' + n)
    put = lambda fn, col, bone, glow=0.0, metal=0.3: mpiece(p, fn, col, I, bone, glow=glow, metal=metal)

    # -------------------------------------------------------------- shapes
    def form(A, B, front, st, n=2.7):
        """(angle in degrees from front, 0-1 along A-B) -> point on a lofted, squared-off tube; st: (t, half width, half depth, shift to the front)"""
        ax = (B - A).normalized(); f = (front - ax * front.dot(ax)).normalized(); s = ax.cross(f); L = (B - A).length
        def at(a, t, d=0.0):
            i = next((i for i in range(len(st) - 1) if t <= st[i + 1][0]), len(st) - 2); (t0, *u), (t1, *v) = st[i], st[i + 1]; k = 0 if t1 == t0 else (t - t0) / (t1 - t0)
            hw, hd, of = (a0 + (b0 - a0) * k for a0, b0 in zip(u, v)); r = math.radians(a); q = lambda c: math.copysign(abs(c) ** (2 / n), c)
            return A + ax * (L * t) + s * ((hw + d) * q(math.sin(r))) + f * ((hd + d) * q(math.cos(r)) + of)
        at.L = L; return at
    def plate(at, a0, a1, t0, t1, col, bone, th=.007, up=0.0, seg=None, rows=None, glow=0.0, metal=0.3, edge=.005, cut=None, lined=False):
        """a piece of armour cut from a form, with thickness and a bevelled rim. up: how far it stands off. lined: its inside can be seen. cut(u, v) moves the outline: 0-1 across and along -> (angle, t)"""
        seg = seg or max(2, round(abs(a1 - a0) / 21)); rows = rows or max(2, round((t1 - t0) * at.L / .075)); e = min(edge / at.L, (t1 - t0) * .3); ea = min(3.2, abs(a1 - a0) * .2) * (1 if a1 > a0 else -1)
        us = [a0, a0 + ea] + [a0 + (a1 - a0) * i / seg for i in range(1, seg)] + [a1 - ea, a1]; vs = [t0, t0 + e] + [t0 + (t1 - t0) * i / rows for i in range(1, rows)] + [t1 - e, t1]
        def fn(b):
            grid = []
            for lay in (0, 1):
                g = []
                for j, v in enumerate(vs):
                    row = []
                    for i, u in enumerate(us):
                        rim = i in (0, len(us) - 1) or j in (0, len(vs) - 1); a, t = (cut((u - a0) / (a1 - a0), (v - t0) / (t1 - t0)) if cut else (u, v)); row.append(b.verts.new(at(a, t, up + (0 if lay else th * (.35 if rim else 1)))))
                    g.append(row)
                grid.append(g)
            o, n = grid; m, k = len(vs), len(us); back = []
            for j in range(m - 1):
                for i in range(k - 1):
                    b.faces.new((o[j][i], o[j][i + 1], o[j + 1][i + 1], o[j + 1][i])); back.append(b.faces.new((n[j][i], n[j + 1][i], n[j + 1][i + 1], n[j][i + 1])))
            ring = [(0, i) for i in range(k)] + [(j, k - 1) for j in range(1, m)] + [(m - 1, i) for i in range(k - 2, -1, -1)] + [(j, 0) for j in range(m - 2, 0, -1)]
            for (a, c), (d, e_) in zip(ring, ring[1:] + ring[:1]): b.faces.new((o[a][c], o[d][e_], n[d][e_], n[a][c]))
            bmesh.ops.recalc_face_normals(b, faces=b.faces[:])
            if not lined: bmesh.ops.delete(b, geom=back, context='FACES_ONLY')
        return put(fn, col, bone, glow, metal)
    def rod(a, b, r, col, bone, r2=None, seg=12, glow=0.0, metal=.8):
        a, b = Vector(a), Vector(b); d = b - a; M = Matrix.Translation((a + b) / 2) @ Z.rotation_difference(d.normalized()).to_matrix().to_4x4() @ Matrix.Diagonal((1, 1, d.length, 1))
        return mpiece(p, cyl(seg, r, r if r2 is None else r2, 1.0), col, M, bone, glow=glow, metal=metal)
    def disc(c, ax, r, h, col, bone, **k): ax = Vector(ax).normalized(); c = Vector(c); return rod(c - ax * h / 2, c + ax * h / 2, r, col, bone, **k)
    def ball(c, r, col, bone, metal=.8, sc=(1, 1, 1)):
        return mpiece(p, lambda b: bmesh.ops.create_uvsphere(b, u_segments=12, v_segments=8, radius=r), col, Matrix.Translation(Vector(c)) @ Matrix.Diagonal((*sc, 1)), bone, metal=metal)
    def block(c, s, col, bone, rot=None, bev=.004, glow=0.0, metal=.3):
        def fn(b):
            bmesh.ops.create_cube(b, size=1.0)
            for v in b.verts: v.co = Vector((v.co.x * s[0], v.co.y * s[1], v.co.z * s[2]))
            if min(s) > .0125: bmesh.ops.bevel(b, geom=b.edges[:], offset=min(bev, min(s) * .3), segments=1, affect='EDGES')
        return mpiece(p, fn, col, Matrix.Translation(Vector(c)) @ (rot.to_4x4() if rot else I), bone, glow=glow, metal=metal)
    def cable(pts, r, col, bone, seg=6, n=8):
        P = [Vector(q) for q in pts]; P = [P[0] * 2 - P[1]] + P + [P[-1] * 2 - P[-2]]; path = []
        for i in range(1, len(P) - 2):
            for k in range(n // (len(P) - 3) + (1 if i == len(P) - 3 else 0)):
                t = k / (n // (len(P) - 3)); a, b, c, d = P[i - 1:i + 3]; path.append(.5 * ((2 * b) + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3))
        p.tube(path, r, col, bone, seg=seg, metal=.4)
    def piston(a, b, r, bone, split=.55):
        a, b = Vector(a), Vector(b); m = a.lerp(b, split); rod(a, m, r, G, bone); rod(m, b, r * .55, ST, bone, metal=.95); rod(m - (b - a).normalized() * .006, m + (b - a).normalized() * .004, r * 1.16, G2, bone); ball(a, r * 1.25, G2, bone); ball(b, r * 1.0, G2, bone)
    def joint(c, ax, r, h, bone, lit=False):
        """a disc bearing: hub, bolted cover on both sides and a bright pin"""
        ax = Vector(ax).normalized(); c = Vector(c); disc(c, ax, r, h, G, bone, seg=16); disc(c, ax, r * 1.1, h * .34, K, bone, seg=16, metal=.6); u = ax.orthogonal().normalized(); v = ax.cross(u)
        for s in (-1, 1):
            o = c + ax * s * h / 2; disc(o + ax * s * .003, ax, r * .74, .006, G2, bone, seg=14); disc(o + ax * s * .007, ax, r * .34, .006, ST, bone, seg=12, metal=.95)
            for i in range(6): a = i * math.pi / 3; disc(o + ax * s * .0068 + (u * math.cos(a) + v * math.sin(a)) * r * .54, ax, r * .085, .005, ST, bone, seg=6, metal=.95)
            if lit: disc(o + ax * s * .0106, ax, r * .16, .002, R, bone, seg=10, glow=1.0)
    def bolts(at, spots, bone, r=.0038, up=.007):
        for a, t in spots: q = at(a, t, up); n = (at(a, t, up + .01) - q).normalized(); disc(q + n * .0008, n, r, .0024, G2, bone, seg=5, metal=.9)
    def letters(text, at, a, t, h, col, bone, up=.0078, flip=1):
        cu = bpy.data.curves.new('txt', 'FONT'); cu.body = text; cu.size = h; cu.align_x = 'CENTER'; cu.align_y = 'CENTER'; cu.resolution_u = 1; o = bpy.data.objects.new('txt', cu); bpy.context.scene.collection.objects.link(o); bpy.context.view_layer.update()
        me = bpy.data.meshes.new_from_object(o.evaluated_get(bpy.context.evaluated_depsgraph_get())); bpy.data.objects.remove(o); w = (at(a + 1, t) - at(a, t)).length
        def fn(b):
            b.from_mesh(me); bmesh.ops.subdivide_edges(b, edges=[e for e in b.edges if e.calc_length() > h * .5], cuts=2); bmesh.ops.triangulate(b, faces=b.faces[:])
            for v in b.verts: v.co = at(a + flip * v.co.x / w, t - v.co.y / at.L, up)
        put(fn, col, bone, metal=.1)

    # -------------------------------------------------------------- frame: hands kept, the rest a lean ribbed core
    pel, sp1, sp2, neck, hj = J('pelvis'), J('spine-1'), J('spine-2'), J('neck'), J('head')
    for f in OBJ_G['body']:
        if freg(f)[0] == 'hand': p.face(f, K, keep=True, metal=.5)
    for f in OBJ_G['helper-tights']:
        r, _ = freg(f); c = p.centroid(f)
        if r in ('head', 'hand'): continue
        push = {'neck': -.012, 'foot': -.006, 'arm': -.013, 'forearm': -.011, 'leg': -.036, 'calf': -.024}.get(r, -.02 if c.z > pel.z + .05 else -.012)
        p.face(f, K, grp='helper-tights', push=push, metal=.3)

    # -------------------------------------------------------------- torso, measured off the body itself
    TP = [p.centroid(f) for f in OBJ_G['helper-tights'] if freg(f)[0] not in ('head', 'hand', 'arm', 'forearm', 'leg', 'calf', 'foot')]
    def span(z, w=.03):
        q = [c for c in TP if abs(c.z - z) < w and abs(c.x) < .2] or TP; y0, y1 = min(c.y for c in q), max(c.y for c in q); return max(abs(c.x) for c in q), y0, y1
    top, bot = Vector((0, 0, sp1.z + .075)), Vector((0, 0, sp1.z - .19)); st = []
    for t in (0, .22, .5, .78, 1):
        z = top.z + (bot.z - top.z) * t; hw, y0, y1 = span(z); hw = min(hw, (.115, .15, .163, .15, .128)[(0, .22, .5, .78, 1).index(t)]); st.append((t, hw, (y1 - y0) / 2 + .004, -(y0 + y1) / 2))
    ch = form(top, bot, FR, st)
    for s in (1, -1):
        # Breast plates in two layers with a black seam, collar wings and side frames
        plate(ch, s * 7, s * 76, .12, .74, W, 'spine_03', th=.013, up=.016, cut=lambda u, v, s=s: (s * (7 + 69 * u), .12 + .62 * v + .11 * u * v - .05 * (1 - u) * (1 - v)))
        plate(ch, s * 16, s * 62, .24, .58, W2, 'spine_03', th=.004, up=.030, cut=lambda u, v, s=s: (s * (16 + 46 * u), .24 + .30 * v + .10 * u * (v - .3)))
        plate(ch, s * 9, s * 58, .82, .98, G, 'spine_03', th=.010, up=.008, metal=.7); plate(ch, s * 84, s * 128, .32, .95, G, 'spine_03', th=.009, up=.006, metal=.7)
        for i in range(4): plate(ch, s * 88, s * 122, .40 + i * .13, .455 + i * .13, W2, 'spine_03', th=.005, up=.016)
        plate(ch, s * 12, s * 172, .015, .085, G2, 'spine_03', th=.012, up=.010, metal=.7)
        for i in range(3): plate(ch, s * (24 + i * 9), s * (29 + i * 9), .66, .76, K, 'spine_03', th=.002, up=.0285, seg=2, rows=2)      # vents
        plate(ch, s * 66, s * 72, .30, .64, R if s > 0 else OR, 'spine_03', th=.002, up=.0285, seg=2, glow=1.0 if s > 0 else 0)
        bolts(ch, [(s * 12, .16), (s * 70, .20), (s * 13, .64), (s * 64, .74)], 'spine_03', up=.029)
        # Back: shoulder blades, a power pack between them, exhausts
        plate(ch, s * 112, s * 160, .10, .62, W, 'spine_03', th=.012, up=.014); plate(ch, s * 120, s * 152, .66, .94, W2, 'spine_03', th=.008, up=.010); bolts(ch, [(s * 118, .16), (s * 154, .16), (s * 118, .56), (s * 154, .56)], 'spine_03', up=.026)
        q = ch(s * 158, .38, .034); rod(q + Z * .085, q - Z * .075, .021, G, 'spine_03', seg=16); rod(q + Z * .098, q + Z * .085, .016, ST, 'spine_03', r2=.021, seg=16); rod(q - Z * .075, q - Z * .092, .015, K, 'spine_03', seg=14)
        for k in range(4): rod(q + Z * (.05 - k * .030), q + Z * (.040 - k * .030), .0236, G2, 'spine_03', seg=16)
        cable([q - Z * .09, q + Vector((s * .03, .012, -.15)), Vector((s * .085, sp2.y + .075, sp2.z - .06)), Vector((s * .07, pel.y + .085, pel.z + .06))], .0078, K, 'spine_02')
    letters('07', ch, 39, .335, .058, G, 'spine_03', up=.0346); letters('SANEI', ch, -39, .32, .020, G, 'spine_03', up=.0346); letters('K-SERIES // 07', ch, -39, .39, .0105, OR, 'spine_03', up=.0346)
    # The core: a caged lamp set in the breastbone
    q = ch(0, .40, .012); disc(q, FR, .042, .024, G, 'spine_03', seg=18); disc(q + FR * .013, FR, .034, .006, ST, 'spine_03', seg=18, metal=.95); disc(q + FR * .0165, FR, .027, .004, K, 'spine_03', seg=24); disc(q + FR * .0185, FR, .019, .003, R, 'spine_03', seg=14, glow=1.0)
    for i in range(6): a = i * math.pi / 3 + .3; block(q + FR * .021 + X * math.cos(a) * .024 + Z * math.sin(a) * .024, (.006, .008, .016), G2, 'spine_03', rot=Matrix.Rotation(-a + math.pi / 2, 3, 'Y'), metal=.8)
    for i in range(3): block(ch(0, .62 + i * .1, .006), (.030 - i * .004, .016, .019), G2 if i % 2 else G, 'spine_03', metal=.7)
    # Spine: stacked vertebrae with a lamp in each
    for bn, z in (('spine_03', sp1.z + .035), ('spine_03', sp1.z - .035), ('spine_03', sp1.z - .105), ('spine_02', sp2.z + .055), ('spine_02', sp2.z + .0), ('spine_01', sp2.z - .055), ('spine_01', sp2.z - .11)):
        y = span(z)[2] - .004; block((0, y, z), (.052, .034, .046), G, bn, metal=.7); block((0, y + .017, z), (.030, .010, .034), W2, bn); block((0, y + .023, z), (.007, .004, .022), R, bn, glow=1.0)
        for s in (1, -1): block((s * .036, y - .006, z - .004), (.026, .014, .014), ST, bn, metal=.9)
    # Belly: sliding bands over the core, side rams
    for i, bn in enumerate(('spine_02', 'spine_02', 'spine_01', 'spine_01')):
        z = sp2.z + .055 - i * .047; hw, y0, y1 = span(z); at = form(Vector((0, 0, z + .021)), Vector((0, 0, z - .021)), FR, [(0, hw * .86, (y1 - y0) / 2 * .92, -(y0 + y1) / 2), (1, hw * .84, (y1 - y0) / 2 * .90, -(y0 + y1) / 2)])
        plate(at, -64, 64, .05, .93, G, bn, th=.009, up=.0, metal=.7); plate(at, -26, 26, .16, .82, W, bn, th=.007, up=.008); bolts(at, [(-52, .5), (52, .5)], bn, up=.0095)
        for s in (1, -1): plate(at, s * 78, s * 118, .12, .86, G2, bn, th=.007, metal=.7)
    for s in (1, -1): hw, y0, y1 = span(sp2.z); piston((s * (hw * .72 + .012), y0 + .022, sp2.z + .075), (s * (hw * .62 + .012), y0 + .030, pel.z + .075), .0105, 'spine_02')
    # Pelvis: girdle, front guard, hip skirts, tail plate
    hw, y0, y1 = span(pel.z + .02); at = form(Vector((0, 0, pel.z + .085)), Vector((0, 0, pel.z - .085)), FR, [(0, hw * .84, (y1 - y0) / 2 * .92, -(y0 + y1) / 2), (.5, hw * .90, (y1 - y0) / 2 * .98, -(y0 + y1) / 2), (1, hw * .62, (y1 - y0) / 2 * .8, -(y0 + y1) / 2)])
    plate(at, -178, 178, .02, .24, G, 'pelvis', th=.012, metal=.7, seg=30)
    plate(at, -30, 30, .20, .98, W, 'pelvis', th=.012, up=.008, cut=lambda u, v: ((u * 2 - 1) * (30 - 16 * v), .20 + .78 * v)); plate(at, -10, 10, .34, .66, G2, 'pelvis', th=.004, up=.020, metal=.7)
    plate(at, 150, 210, .22, .86, W, 'pelvis', th=.011, up=.008)
    for s in (1, -1):
        plate(at, s * 36, s * 66, .22, .60, W2, 'pelvis', th=.009, up=.007); bolts(at, [(s * 41, .28), (s * 61, .28)], 'pelvis', up=.017); plate(at, s * 112, s * 146, .24, .72, W2, 'pelvis', th=.009, up=.006); block(at(s * 51, .12, .016), (.036, .014, .026), K, 'pelvis')

    # -------------------------------------------------------------- limbs
    for sd, s in (('l', 1), ('r', -1)):
        S, E, H, HP, KN, A = J(f'{sd}-shoulder'), J(f'{sd}-elbow'), J(f'{sd}-hand'), J(f'{sd}-upper-leg') if f'joint-{sd}-upper-leg' in OBJ_G else arm.data.bones['thigh_' + sd].head_local.copy(), J(f'{sd}-knee'), J(f'{sd}-ankle')
        ua, la, th, ca, ft, hd = (n + sd for n in ('upperarm_', 'lowerarm_', 'thigh_', 'calf_', 'foot_', 'hand_')); out = X * s
        # Hip and thigh
        joint(HP + out * .052 - Z * .012, X, .046, .034, th, lit=True)
        T = form(HP, KN, FR, [(0, .064, .072, .004), (.25, .070, .078, .004), (.6, .058, .066, .002), (1, .046, .052, 0)])
        plate(T, -58, 58, .17, .84, W, th, th=.011, up=.006, cut=lambda u, v: (-58 + 116 * u, .17 + .67 * v - .06 * (1 - v) * math.sin(math.pi * u) + .035 * v * math.sin(math.pi * u)))
        plate(T, -30, 30, .28, .52, W2, th, th=.004, up=.018); bolts(T, [(-46, .24), (46, .24), (-44, .76), (44, .76)], th, up=.0172)
        sg = 1 if T(90, .5).x * s > T(-90, .5).x * s else -1
        plate(T, sg * 66, sg * 122, .20, .76, W, th, th=.010, up=.005); plate(T, sg * 80, sg * 106, .30, .60, G, th, th=.004, up=.016, metal=.7); plate(T, sg * 91, sg * 95, .33, .57, R, th, th=.002, up=.0195, seg=2, glow=1.0)
        plate(T, -sg * 66, -sg * 112, .34, .80, G, th, th=.007, up=.002, metal=.7)
        for k in (-1, 1): piston(T(180 + k * 24, .12, .004), T(180 + k * 20, .88, -.002), .0115, th)
        for k in range(4): plate(T, 158, 202, .30 + k * .11, .355 + k * .11, G2, th, th=.006, up=-.004, metal=.7)
        # Knee and shin
        joint(KN + Y * .004, X, .043, .086, ca, lit=True)
        kn = form(KN + Z * .062, KN - Z * .070, FR, [(0, .030, .050, .004), (.45, .043, .064, .006), (1, .034, .052, .004)]); plate(kn, -62, 62, .02, .98, W, ca, th=.011, up=.004); plate(kn, -26, 26, .24, .72, G, ca, th=.004, up=.0155, metal=.7); bolts(kn, [(0, .34), (0, .62)], ca, up=.020)
        Q = form(KN, A, FR, [(0, .046, .050, -.002), (.28, .057, .064, -.010), (.62, .046, .052, -.006), (1, .036, .040, 0)])
        plate(Q, -64, 64, .20, .90, W, ca, th=.011, up=.006, cut=lambda u, v: (-64 + 128 * u, .20 + .70 * v + .05 * (1 - v) * abs(2 * u - 1) - .04 * v * abs(2 * u - 1)))
        plate(Q, -5, 5, .30, .80, W2, ca, th=.006, up=.017, seg=2); plate(Q, sg * 72, sg * 124, .24, .74, W, ca, th=.009, up=.004); plate(Q, -sg * 72, -sg * 118, .24, .74, G, ca, th=.008, up=.003, metal=.7)
        for k in range(3): plate(Q, sg * 84, sg * 114, .32 + k * .10, .37 + k * .10, K, ca, th=.003, up=.0125)
        plate(Q, sg * 40, sg * 46, .32, .70, R, ca, th=.002, up=.0165, seg=2, glow=1.0); bolts(Q, [(-50, .30), (50, .30), (-46, .82), (46, .82)], ca, up=.0172)
        for k in (-1, 1): piston(Q(180 + k * 30, .10, .0), Q(180 + k * 16, .96, .004), .0118, ca, split=.62)
        rod(Q(180, .20, -.004), Q(180, .62, -.006), .020, G2, ca, seg=14)
        for k in range(5): rod(Q(180, .25 + k * .075, -.0045), Q(180, .28 + k * .075, -.0048), .0232, K, ca, seg=14, metal=.6)
        # Ankle and foot: sole, split toes, instep and heel blocks
        joint(A - Z * .004, X, .029, .078, ft); by = arm.data.bones['ball_' + sd].head_local; toe = by.y - .078; heel = A.y + .062; fx = (A.x + by.x) / 2; yaw = Matrix.Rotation(math.atan2(by.x - A.x, A.y - by.y), 3, 'Z')
        block((fx, (heel + by.y) / 2, .016), (.088, heel - by.y, .030), K, ft, rot=yaw, metal=.4); block((fx, heel - .012, .050), (.066, .046, .062), G, ft, rot=yaw, metal=.7); block((fx, heel + .010, .052), (.050, .012, .044), W2, ft, rot=yaw)
        F = form(Vector((A.x, A.y - .012, A.z - .012)), Vector((by.x, by.y - .004, .046)), Z, [(0, .040, .034, 0), (.5, .046, .026, .004), (1, .047, .018, 0)]); plate(F, -82, 82, .04, 1.0, W, ft, th=.010, up=.006); plate(F, -20, 20, .30, .74, G, ft, th=.004, up=.016, metal=.7)
        for k in (-1, 1): block((by.x + k * .024, (by.y + toe) / 2 - .004, .026), (.043, by.y - toe + .010, .044), W, 'ball_' + sd, rot=yaw, bev=.010); block((by.x + k * .024, (by.y + toe) / 2 - .002, .007), (.046, by.y - toe + .014, .012), K, 'ball_' + sd, rot=yaw); block((by.x + k * .024, by.y - .006, .051), (.026, .026, .008), G2, 'ball_' + sd, rot=yaw, metal=.8)

        # Shoulder: ball, two nested pauldrons with a hazard edge
        ax = (E - S).normalized(); ball(S, .050, G2, ua); od = (out - ax * out.dot(ax)).normalized()
        P = form(S - ax * .052, S + ax * .125, od, [(0, .044, .040, -.002), (.18, .062, .052, .002), (.55, .068, .054, .005), (1, .055, .046, .005)])
        plate(P, -98, 98, .06, .60, W, ua, th=.012, up=.010, cut=lambda u, v: (-98 + 196 * u, .06 + .54 * v - .05 * v * abs(2 * u - 1)), lined=True); plate(P, -80, 80, .52, 1.0, W2, ua, th=.009, up=.002, lined=True); plate(P, -78, 78, .955, 1.0, OR, ua, th=.003, up=.011, rows=2)
        plate(P, -40, 40, .14, .30, G, ua, th=.004, up=.0225, metal=.7); bolts(P, [(-74, .16), (74, .16), (-70, .46), (70, .46)], ua, up=.0225)
        cp = P(0, .02, .004); block(cp, (.05, .05, .016), G, ua, rot=Z.rotation_difference(-ax).to_matrix(), metal=.7)
        if s > 0: plate(P, -30, 30, .19, .245, R, ua, th=.002, up=.0268, glow=1.0, rows=2)
        else: letters('07', P, 0, .40, .034, G, ua, up=.0228, flip=-1)
        U = form(S, E, od, [(0, .046, .046, 0), (.6, .043, .044, 0), (1, .036, .038, 0)])
        plate(U, -100, 100, .56, .87, W, ua, th=.008, up=.004); plate(U, 128, 232, .42, .86, G, ua, th=.007, up=.001, metal=.7); piston(U(180, .30, .010), U(180, .94, .010), .0095, ua); bolts(U, [(-84, .62), (84, .62), (0, .62)], ua, up=.0122)
        # Elbow, forearm with an outer bracer and an open underside
        fo = (H - E).normalized(); hinge = fo.cross(FR).normalized(); hinge = hinge if hinge.length > .1 else Z; joint(E, hinge, .033, .070, la, lit=True)
        V = form(E, H, od, [(0, .036, .036, 0), (.28, .046, .046, .002), (.7, .040, .040, .001), (1, .030, .028, 0)])
        plate(V, -84, 84, .16, .90, W, la, th=.011, up=.006, cut=lambda u, v: (-84 + 168 * u, .16 + .74 * v + .07 * (1 - v) * abs(2 * u - 1))); plate(V, 102, 258, .22, .84, G, la, th=.007, up=.002, metal=.7)
        plate(V, -24, 24, .28, .74, W2, la, th=.005, up=.0172); plate(V, -3.5, 3.5, .32, .70, R, la, th=.002, up=.0222, seg=2, glow=1.0)
        for k in range(4): plate(V, 160, 200, .32 + k * .11, .375 + k * .11, K, la, th=.003, up=.009)
        for k in (-1, 1): bolts(V, [(k * 62, .30), (k * 60, .80)], la, up=.0172); cable([V(k * 94, .05, .006), V(k * 94, .4, .010), V(k * 94, .98, .004)], .0052, K, la, n=8)
        if s > 0:                                                               # the striking arm carries a ram along the bracer
            a, b = V(-58, .06, .024), V(-58, .84, .022); rod(a, b, .0135, G, la, seg=14); rod(b, V(-58, 1.06, .020), .0085, ST, la, metal=.95); [rod(a.lerp(b, k), a.lerp(b, k + .05), .0158, G2, la, seg=14) for k in (.1, .5, .85)]
        disc(H, fo, .029, .022, G2, la, seg=18); disc(H + fo * .012, fo, .0245, .010, ST, hd, seg=18, metal=.95)
        # Hand: plates on the back and on every finger bone
        B = arm.data.bones; mid = B['middle_01_' + sd].head_local; bk = (mid - H); nb = bk.cross(B['index_01_' + sd].head_local - B['pinky_01_' + sd].head_local).normalized(); nb = nb if nb.dot(od) > 0 else -nb
        r3 = lambda f, n_: Matrix((f.cross(n_).normalized(), f, n_)).transposed(); f_ = bk.normalized(); block(H + bk * .55 + nb * .017, (.066, bk.length * .78, .012), W, hd, rot=r3(f_, (nb - f_ * nb.dot(f_)).normalized())); block(H + bk * .52 + nb * .024, (.030, bk.length * .4, .006), G, hd, rot=r3(f_, (nb - f_ * nb.dot(f_)).normalized()), metal=.7)
        for fn_ in ('index', 'middle', 'ring', 'pinky', 'thumb'):
            for k in ('01', '02', '03'):
                b = B.get(f'{fn_}_{k}_{sd}')
                if not b: continue
                a0, a1 = b.head_local, b.tail_local; d = a1 - a0
                if d.length < .012: continue
                f1 = d.normalized(); n1 = nb - f1 * nb.dot(f1)
                if n1.length < .2: continue
                n1.normalize(); w = {'01': .0175, '02': .0155, '03': .0135}[k]; block(a0 + d * .5 + n1 * .0085, (w, d.length * .72, .008), W if k == '01' else G2, b.name, rot=r3(f1, n1), metal=.3 if k == '01' else .8)

        # Collar armour over the top of the shoulder, and the ram that lifts it
        nk = Vector((s * .040, neck.y + .008, neck.z + .010)); tp = S + Z * .030 - out * .016; L_ = form(nk, tp, Z, [(0, .046, .026, .004), (.45, .060, .030, .002), (1, .058, .026, 0)]); cl = 'clavicle_' + sd
        plate(L_, -104, 104, .10, .92, W2, cl, th=.010, up=.0); plate(L_, -46, 46, .22, .80, W, cl, th=.007, up=.009); plate(L_, -9, 9, .30, .70, G, cl, th=.003, up=.0165, metal=.7); bolts(L_, [(-36, .30), (36, .30), (-36, .72), (36, .72)], cl, up=.0165)
        piston(L_(-96 * sg, .1, .012), L_(-92 * sg, .95, .004), .0085, cl)
    # -------------------------------------------------------------- neck and head
    rod(neck - Z * .015, Vector((0, hj.y, hj.z + .03)), .026, G, 'neck_01', seg=16)
    for k in range(5): q = (neck - Z * .008).lerp(Vector((0, hj.y, hj.z + .02)), k / 5); disc(q, Vector((0, hj.y, hj.z)) - neck, .0315, .008, K if k % 2 else G2, 'neck_01', seg=18, metal=.7)
    for s in (1, -1):
        piston((s * .046, neck.y - .038, neck.z - .012), (s * .030, hj.y - .034, hj.z + .025), .0075, 'neck_01')
        for k in (0, 1): cable([(s * (.034 + .012 * k), hj.y + .038 + .012 * k, hj.z + .05), (s * (.050 + .012 * k), neck.y + .050, neck.z + .035), (s * (.056 + .016 * k), neck.y + .046, neck.z - .045)], .0062, K if k else OR, 'neck_01')
    c = Vector((0, hj.y + .002, 0)); lo, hi = c + Z * (p.M.z - .100), c + Z * (p.M.z + .118)
    D = form(lo, hi, FR, [(0, .040, .056, .010), (.14, .056, .078, .006), (.36, .071, .096, .002), (.60, .078, .103, .0), (.80, .070, .094, -.004), (.93, .050, .066, -.008), (1, .022, .028, -.010)], n=2.5)
    HB = 'head'
    plate(D, -180, 180, .02, .90, K, HB, th=.004, up=-.010, seg=18, metal=.6); disc(D(0, .97) * 0 + c + Z * (p.M.z + .098) + Y * .008, Z, .040, .02, K, HB, seg=16)
    for s in (1, -1):
        plate(D, s * 58, s * 176, .30, .86, W, HB, th=.010, up=.0, cut=lambda u, v, s=s: (s * (58 + 118 * u + 10 * (1 - u) * (1 - v)), .30 + .56 * v)); plate(D, s * 64, s * 168, .06, .275, W2, HB, th=.009, up=-.003); plate(D, s * 6, s * 172, .875, .985, W, HB, th=.009, up=.0)
        plate(D, s * 100, s * 104, .36, .80, K, HB, th=.002, up=.0095, seg=2); plate(D, s * 120, s * 160, .44, .50, K, HB, th=.002, up=.0095); plate(D, s * 120, s * 160, .54, .60, K, HB, th=.002, up=.0095)
        # Cheek guards and jaw rams
        plate(D, s * 34, s * 60, .16, .50, W, HB, th=.010, up=.003, cut=lambda u, v, s=s: (s * (34 + 26 * u + 8 * v * (1 - u)), .16 + .34 * v - .06 * (1 - u) * (1 - v))); piston(D(s * 78, .10, .006), D(s * 44, .13, .008), .0052, HB)
        # Ear: bearing, lamp and a pair of aerials
        e = D(s * 92, .52, .008); disc(e, X, .030, .016, G, HB, seg=16); disc(e + X * s * .009, X, .023, .006, W, HB, seg=14); disc(e + X * s * .013, X, .010, .004, R, HB, seg=12, glow=1.0)
        for i in range(6): a = i * math.pi / 3; disc(e + X * s * .0125 + (Y * math.cos(a) + Z * math.sin(a)) * .0165, X, .0024, .003, ST, HB, seg=6)
        block(e + X * s * .006 + Y * .026 + Z * .048, (.006, .018, .088), G2, HB, rot=Matrix.Rotation(-.42, 3, 'X'), metal=.8); block(e + X * s * .008 + Y * .050 + Z * .092, (.004, .006, .030), OR, HB, rot=Matrix.Rotation(-.42, 3, 'X'))
        plate(D, s * 9, s * 30, .80, .87, OR if s > 0 else G, HB, th=.004, up=.0085)
    plate(D, -52, 52, .285, .70, K, HB, th=.005, up=-.004, metal=.95)                                 # black glass face
    plate(D, -62, 62, .665, .855, W, HB, th=.013, up=.004, cut=lambda u, v: (-62 + 124 * u, .665 + .19 * v - .045 * (1 - v) * (1 - abs(2 * u - 1)) ** 1.5)); plate(D, -6, 6, .70, .985, G, HB, th=.006, up=.016, metal=.7, seg=2)
    for i in range(9): a = -44 + i * 11; plate(D, a - 4.6, a + 4.6, .535, .575, R, HB, th=.002, up=.0018, seg=2, rows=2, glow=1.0)     # visor: nine lamps in a row
    q = D(-24, .43, .001); n = (D(-24, .43, .02) - q).normalized(); disc(q, n, .0165, .010, G2, HB, seg=14); disc(q + n * .0052, n, .0125, .004, K, HB, seg=18); disc(q + n * .0074, n, .007, .002, R, HB, seg=14, glow=1.0)
    for k in (0, 1): q = D(20 + k * 13, .43, .001); n = (D(20 + k * 13, .43, .02) - q).normalized(); disc(q, n, .0075, .008, G2, HB, seg=14); disc(q + n * .0046, n, .0048, .002, R if k else ST, HB, seg=10, glow=1.0 if k else 0)
    plate(D, -34, 34, .015, .25, W, HB, th=.012, up=.004, cut=lambda u, v: ((u * 2 - 1) * (24 + 12 * v), .015 + .235 * v))
    for i in range(5): a = -20 + i * 10; plate(D, a - 2.4, a + 2.4, .09, .19, K, HB, th=.002, up=.0152, seg=2, rows=2)
    plate(D, 166, 194, .20, .86, G, HB, th=.012, up=.004, metal=.7); [plate(D, 172, 188, .28 + k * .13, .35 + k * .13, R if k == 3 else K, HB, th=.003, up=.0165, seg=2, rows=2, glow=1.0 if k == 3 else 0) for k in range(4)]

"""The people of the upper floors, built with the parts in make_people.py and make_troops.py: the cybernetic mercenary
who guards the chip, the owner of Sanei, and the laboratory staff. Each gets painted maps like the troops.
Clips: legs, backs and heads from the recordings (human_clips.py); sword work and gestures are keyed here.

/tmp/bvenv/bin/python tools/make_elite.py --only NAME [--render NAME clip frames [--q] [--face] [--strip]]
pack_troops.sh packs them with the soldiers (names: mercenary owner chemist analyst)."""
import sys, os, math, random, textwrap
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import bpy, bmesh
import make_troops as mt, make_people as mp, soldier_detail as sd_
from make_troops import mpiece, TRS, box, cyl, cap, TP, D, legs, torso, shell, surface, hexcol, scale, OBJ_G, TF, freg, tris, chamfered
from human_clips import Bench, turn, frame, window, ease, W2, ID
from mathutils import Vector, Matrix, Quaternion

SK = mp.SK
MERC = dict(gender='male', race={'caucasian': 0.6, 'asian': 0.4}, weight='min', muscle='max', height='max', hw=0.6, tall=1.90, seed=11, budget=30000, kind='merc', gun='none',
    cols=dict(skin=SK['pale'], hair=0xd9dde2, brow=0xb8bcc2, plate=0x24272d, trim=0x5b1420, under=0x0d0e11, led=0xff2a4a, iris=0xff2a4a), style=dict(stride=1.05))
OWNER = dict(gender='male', age='old', race={'caucasian': 1.0}, weight='min', muscle='average', height='max', hw=0.6, tall=1.86, seed=4, budget=22000, kind='coat', gun='none',
    cols=dict(skin=0xf0dac8, hair=0xd5d8dc, brow=0xa5a7aa, top=0xe9e9e6, legs=0xdcdcd8, shoes=0xc4c2bc, outer=0xe6e6e2, skirt=0xe6e6e2, shirt=0xf2f2ef, tie=0xb9bcc0, eyeglow=0xff2a1e, eyeside='l', iris=0x4a5a66),
    look=dict(outer='suit', skirt='coat', flare=.020, closed=1, hair='short'), style=dict(stride=0.95))
CHEMIST = dict(gender='female', race={'asian': 0.7, 'caucasian': 0.3}, weight='min', height='max', hw=0.4, tall=1.68, seed=7, budget=15000, kind='coat', gun='none',
    cols=dict(skin=SK['asian'], hair=0x17120f, top=0x6f8a94, legs=0x23262c, shoes=0x17181a, outer=0xe4e7e8, skirt=0xe4e7e8, lips=0x9a5048, badge=0x2ad4ff),
    look=dict(outer='coat', skirt='coat', flare=.020, closed=1, hair='bob', volume=0.004), gear=('glasses', 'bun', 'collar_up'), style=dict(stride=0.92, spread=0.02))
ANALYST = dict(gender='male', race={'african': 0.6, 'caucasian': 0.4}, weight='average', height='max', hw=0.3, tall=1.79, seed=9, budget=15000, kind='coat', gun='none',
    cols=dict(skin=SK['brown'], hair=0x120e0c, top=0x8a8f7c, legs=0x33363d, shoes=0x1a1613, outer=0xdfe3e4, skirt=0xdfe3e4, shirt=0x9fb4c4, tie=0x27324a, stubble=0x1a1414, badge=0xffb03a),
    look=dict(outer='suit', skirt='coat', flare=.020, closed=1, hair='buzz'), gear=('glasses',), style=dict(stride=1.0))
PEOPLE = {'mercenary': MERC, 'owner': OWNER, 'chemist': CHEMIST, 'analyst': ANALYST}
mt.GUNS['none'] = dict(butt=(0, 0, 0), fore=(0, 0, 0), muzzle=(0, 0, 0), parts=[])

# ------------------------------------------------------------------ materials
def fabric(name, weave=300, fold=.004, dirt=.12):
    """plain tailored cloth in whatever colour it was painted: long soft drapes, a few creases at the joints, a fine weave"""
    N = sd_.Net(name); p = N.pos(); v = N.col(); limb = N.attr('limb', 'Vector'); long = N.noise(N.scale(limb, (13, 13, 2.2)), 1.0, 2, .5, .6); joint = N.math('MULTIPLY', N.folds(), N.ramp(N.attr('crease'), .62, 1.15))
    h = N.math('ADD', long, N.math('MULTIPLY', joint, .8)); col = N.shade(v, N.math('MULTIPLY_ADD', long, .32, .80)); col = N.shade(col, N.math('MULTIPLY_ADD', joint, -.10, 1.0))
    col = N.mix(N.math('MULTIPLY', N.ramp(N.noise(p, 9, 4), .45, .8), dirt), col, sd_.lin(0x57524a)); seam = N.attr('seam'); col = N.mix(N.math('MULTIPLY', seam, .3), col, (0, 0, 0, 1))
    n = N.bump(h, fold * 3); n = N.bump(seam, .003, 1, n); return N.done(col, N.bump(N.noise(p, weave, 2), .0006, .5, n), .85)

def strands(name):
    N = sd_.Net(name); p = N.pos(); s = N.noise(N.scale(p, (420, 60, 160)), 1.0, 3, .6); col = N.shade(N.col(), N.math('MULTIPLY_ADD', s, .9, .5)); return N.done(col, N.bump(s, .002), .5)

def materials(name, spec):
    C = spec['cols']
    return {'skin': sd_.flesh(name + '_skin', bool(C.get('stubble'))), 'cloth': fabric(name + '_cloth'), 'leather': sd_.leather(name + '_leather'), 'hair': strands(name + '_hair'),
            'hard': sd_.armour(name + '_hard', 'hard', 0x8b9198), 'metal': sd_.armour(name + '_metal', 'metal', 0xb8bec4), 'plate': sd_.armour(name + '_plate', 'plate', 0x7a828c), 'rubber': sd_.webbing(name + '_rubber', None, rows=False, wear=.1)}

def like(c, h):
    """is c a lighter or darker version of h"""
    r = [c[i] / max(1e-5, h[i]) for i in range(3)]; return .5 < r[0] < 1.8 and max(r) - min(r) < .02 * r[0] + 1e-3

def chooser(spec):
    C = spec['cols']; hx = {k: hexcol(v) for k, v in C.items() if isinstance(v, int)}
    def merc(c, metal, glow, at, body):
        if glow: return 'hard'
        if metal > .55: return 'metal'
        if metal > .2: return 'plate'
        if like(c, hx['hair']): return 'hair'
        return 'rubber' if metal > .05 else 'skin' if body else 'hard'
    def coat(c, metal, glow, at, body):
        if glow or metal > .2: return 'metal' if metal > .5 else 'hard'
        if like(c, hx['hair']): return 'hair'
        if like(c, hx['shoes']) and at.z < .2: return 'leather'
        for k in ('outer', 'skirt', 'top', 'legs', 'shirt', 'tie'):
            if k in hx and like(c, hx[k]): return 'cloth'
        return 'skin' if body else 'hard'
    return merc if spec['kind'] == 'merc' else coat

# ------------------------------------------------------------------ dress
def tufts(p, colour, count, long=.030, short=.016, lift=.12, seed=7, style='short', width=.0085, part=0.0):
    """hair as swept tufts that lie along the skull; lift stands them off it, part pushes them away from a parting"""
    rnd = random.Random(seed); hy = p.cube('joint-head').y + .01; mid = Vector((0, hy + .012, p.M.z + .015)); hair = hexcol(colour)
    spots = [p.centroid(f) for f in OBJ_G['body'] if all(x in ('head', 'neck') for x in freg(f)[1]) and mp.hair_mask(p, p.centroid(f), style)]
    rnd.shuffle(spots)
    for c in (spots * 12)[:count]:
        n = (c - mid).normalized(); high = max(0, min(1, (c.z - p.M.z - .01) / .07)); flow = Vector((n.x * .35 + part * high + rnd.uniform(-.16, .16), .35 + .65 * high, -1 + 1.05 * high + 1.6 * max(0, -n.y - .15))); flow = (flow - n * flow.dot(n)).normalized()
        d = (flow + n * lift * (.25 + high) * rnd.uniform(.5, 1.5)).normalized(); c = c + Vector((rnd.uniform(-.005, .005), rnd.uniform(-.005, .005), rnd.uniform(-.004, .004))) + n * .002; L = (short + (long - short) * high) * rnd.uniform(.75, 1.3)
        z = d; x = z.cross(n).normalized(); R = Matrix((x, z.cross(x), z)).transposed()
        mpiece(p, cyl(4, width, width * .25, 1.0, False), scale(hair, rnd.uniform(.62, 1.35)), TRS(c + d * L * .42, R, (1, .45, L)), 'head')

def panels(p):
    """flat pieces of cloth laid on the front of the body: fn(sheet edges) follows the chest"""
    from mathutils.bvhtree import BVHTree
    tree = BVHTree.FromPolygons([tuple(v) for v in p.P], [tuple(f) for f in TF])
    def lay(x, z): hit = tree.ray_cast(Vector((x, -1, z)), Vector((0, 1, 0)))[0]; return hit.y if hit else p.cube('joint-pelvis').y - .1
    def sheet(col, left, right, z0, z1, off, thick=.004, bone=None, rows=16, cols=4, **k):
        """left(t), right(t): x of either edge from the top (0) to the bottom (1)"""
        def fn(b):
            g = []
            for i in range(rows + 1):
                t = i / rows; z = z0 + (z1 - z0) * t; a, c = left(t), right(t); g.append([b.verts.new((a + (c - a) * j / cols, sum(lay(a + (c - a) * j / cols, z + q) for q in (-.012, 0, .012)) / 3 - off, z)) for j in range(cols + 1)])
            for i in range(rows):
                for j in range(cols): b.faces.new((g[i][j], g[i + 1][j], g[i + 1][j + 1], g[i][j + 1]))
            bmesh.ops.recalc_face_normals(b, faces=b.faces[:]); bmesh.ops.solidify(b, geom=b.faces[:], thickness=thick)
        sp2 = p.cube('joint-spine-2').z; o = p.piece(fn, col, (0, 0, 0), bone='spine_03', **k); o.vertex_groups.clear()
        for bn, lo, hi in (('spine_03', sp2 + .03, 9), ('spine_02', sp2 - .09, sp2 + .03), ('spine_01', -9, sp2 - .09)):
            ids = [v.index for v in o.data.vertices if lo <= v.co.z < hi]
            if ids: o.vertex_groups.new(name=bn).add(ids, 1, 'REPLACE')
        return o
    return sheet, lay

def eyes(p, iris, glow=0.0):
    for eye, E in (('helper-l-eye', p.El), ('helper-r-eye', p.Er)):
        for f in OBJ_G[eye]:
            c = p.centroid(f); fwd = -(c - E).normalized().y
            if fwd > .93: p.face(f, hexcol(0x050505) if fwd > .985 and not glow else hexcol(iris), keep=True, glow=glow if fwd > .945 else 0)
            else: p.face(f, hexcol(0xd8d4cc, .8), keep=True)

def merc_dress(p):
    """black segmented armour over a ribbed undersuit, red light in the seams, a bare pale face above a breathing mask"""
    C = p.spec['cols']; W = hexcol(C['plate']); T = hexcol(C['trim']); K = hexcol(C['under']); K2 = hexcol(0x1b1d22); L = hexcol(C['led'])
    pel = p.cube('joint-pelvis').z; sp1 = p.cube('joint-spine-1'); sp2 = p.cube('joint-spine-2'); neck = p.cube('joint-neck'); sh = p.cube('joint-l-shoulder').z
    J = {n: p.cube('joint-' + n) for n in ('l-shoulder', 'r-shoulder', 'l-elbow', 'r-elbow', 'l-hand', 'r-hand', 'l-knee', 'r-knee', 'l-ankle', 'r-ankle')}
    face = mp.skin_face_colour(p, p.spec, C); rib = lambda c, w=.013: K2 if int(c.z / w) % 2 else K
    for f in OBJ_G['body']:
        r, rs = freg(f); c = p.centroid(f)
        if all(x in ('head', 'neck') for x in rs):
            dz, dy, ax = c.z - p.M.z, c.y - p.M.y, abs(c.x)
            if r == 'neck' or (dz < -.045 and dy < .085): p.face(f, rib(c, .010), keep=True, grp='body', push=.003, metal=.1); continue
            if mp.hair_mask(p, c, 'short'): p.face(f, scale(hexcol(C['hair']), .55), keep=True, grp='body', push=.002); continue
            p.face(f, face, keep=True); continue
        if r == 'hand':
            sd = 'l' if c.x > 0 else 'r'; back = (c - J[sd + '-hand']).length < .07 and c.y < J[sd + '-hand'].y + .008
            p.face(f, W if back else K, keep=True, grp='body', push=.004 if back else .002, metal=.35 if back else .6)
    layer = {}
    for fi, f in enumerate(TF):
        r, rs = freg(f); c = p.centroid(f); ax = abs(c.x); sd = 'l' if c.x > 0 else 'r'
        if r in ('head', 'hand'): continue
        soft = lambda w=.013: (rib(c, w), .004, 0, .1)
        if r == 'neck': layer[fi] = soft(.010); continue
        if r == 'foot': layer[fi] = (K, .032, 0, .1) if c.z < .035 else (W, .024, 0, .35); continue
        if r in ('arm', 'forearm'):
            S, E, H = J[sd + '-shoulder'], J[sd + '-elbow'], J[sd + '-hand']; v = (H - S).normalized(); t = (c - S).dot(v) / (H - S).length
            if (c - E).length < .05 or (c - H).length < .035: layer[fi] = soft(); continue
            out = (c - S - v * (c - S).dot(v)); inner = out.x * (1 if sd == 'l' else -1) < -.012
            line = abs(t - .30) < .010 or abs(t - .74) < .009
            layer[fi] = soft() if inner and r == 'arm' else (L if line else W, .012 if line else .021, .8 if line else 0, .35); continue
        if r in ('leg', 'calf'):
            Kn, A = J[sd + '-knee'], J[sd + '-ankle']
            if (c - Kn).length < .058 or (c - A).length < .045: layer[fi] = soft(); continue
            if r == 'leg':
                if c.z > pel - .06 or c.y > Kn.y + .055 or (c.x - Kn.x) * (1 if sd == 'l' else -1) < -.035: layer[fi] = soft(.016); continue
                line = abs(c.z - (Kn.z + .17)) < .008; layer[fi] = (L if line else W, .013 if line else .024, .8 if line else 0, .35); continue
            if c.y > Kn.y + .03: layer[fi] = (rib(c, .02), .008, 0, .6); continue
            layer[fi] = (W, .024, 0, .35); continue
        front = c.y < sp2.y - .03; back = c.y > sp2.y + .05
        if ax > .14 and c.z < sh - .03: layer[fi] = soft(); continue
        if c.z > sp1.z - .15:
            if c.z > neck.z - .035 and ax < .075: layer[fi] = soft(.010); continue
            vee = front and abs(ax - max(0, (c.z - (sp1.z - .15)) * .55)) < .008
            if back and ax < .035: layer[fi] = (K, .004, 0, .6); continue
            layer[fi] = (L, .020, .8, 0) if vee else (W, .036 if front and ax < .11 else .030, 0, .35); continue
        if front and ax < .085:                                                    # belly in four overlapping plates
            k = (c.z - pel) / .045; layer[fi] = (W if (k % 1) > .22 else K, .017 if (k % 1) > .22 else .008, 0, .35); continue
        if c.z < pel + .075 and ax > .05: layer[fi] = (W if ax > .09 else T, .026, 0, .35); continue
        layer[fi] = soft()
    shell(p, layer, wallk=.5); eyes(p, C['iris'], .9)

def merc_gear(p, arm):
    C = p.spec['cols']; W = hexcol(C['plate']); T = hexcol(C['trim']); K = hexcol(0x101114); L = hexcol(C['led']); S9 = hexcol(0x8d949c); pc = p.piece; M = p.M
    hc = p.cube('joint-head'); hy = hc.y + .01; neck = p.cube('joint-neck'); sp1, sp2, pel = p.cube('joint-spine-1'), p.cube('joint-spine-2'), p.cube('joint-pelvis')
    tufts(p, C['hair'], 1100, long=.052, short=.024, lift=.42, width=.0080, part=.25)
    # breathing mask: a wedge over nose and jaw with vents, side canisters and a lit slot
    def wedge(b):
        bmesh.ops.create_uvsphere(b, u_segments=28, v_segments=18, radius=1.0)
        for v in b.verts:
            if v.co.y < 0: v.co.y *= 1.0 + .22 * max(0, 1 - abs(v.co.x) * 1.8)
        bmesh.ops.delete(b, geom=[v for v in b.verts if v.co.y > .28 or v.co.z > .62 or v.co.z < -.92], context='VERTS')
    pc(wedge, W, (0, M.y + .055, M.z - .073), (.064, .088, .060), metal=.35)
    for sx in (-1, 1):
        pc(cyl(16, .5, .5, 1.0), K, (sx * .052, M.y + .012, M.z - .088), (.036, .036, .024), rot=(math.pi / 2, 0, sx * .75), metal=.6)
        pc(cyl(12, .5, .5, 1.0), L, (sx * .0565, M.y + .0035, M.z - .088), (.016, .016, .016), rot=(math.pi / 2, 0, sx * .75), glow=1.0)
        for k in range(3): pc(box, K, (sx * (.020 + .007 * k), M.y - .036 + .006 * k, M.z - .083), (.0035, .010, .026), rot=(0, sx * .2, sx * .5), metal=.6)
        pc(box, W, (sx * .074, hy - .012, M.z - .030), (.010, .060, .014), rot=(-.25, 0, sx * .12), metal=.35)                    # strap to the ear
        pc(cyl(14, .5, .5, 1.0), S9, (sx * .080, hy + .012, M.z - .018), (.034, .034, .012), rot=(0, math.pi / 2, 0), metal=.7)
        pc(cyl(10, .5, .5, 1.0), L, (sx * .087, hy + .012, M.z - .018), (.012, .012, .004), rot=(0, math.pi / 2, 0), glow=1.0)
        for k in (0, 1): p.tube([(sx * (.022 + .020 * k), neck.y - .02 + .035 * k, neck.z + .07), (sx * (.032 + .02 * k), neck.y - .028 + .035 * k, neck.z), (sx * (.055 + .02 * k), neck.y - .02 + .035 * k, neck.z - .07)], .006, K if k else T, 'neck_01', metal=.6)
    # high collar, chest core, spine
    pc(cyl(24, .112, .090, .06, caps=False), W, (0, neck.y + .014, neck.z - .022), (1.05, .95, 1), rot=(-.16, 0, 0), bone='spine_03', metal=.35)
    pc(cyl(24, .091, .091, .004, caps=False), L, (0, neck.y + .009, neck.z + .007), (1.05, .95, 1), rot=(-.16, 0, 0), bone='spine_03', glow=.9)
    zc = sp1.z - .085; yc = surface(p, 0, zc) - .036
    pc(chamfered((.085, .022, .070), .006), K, (0, yc - .004, zc), rot=(-.08, 0, 0), bone='spine_03', metal=.6); pc(cyl(6, .5, .5, 1.0), L, (0, yc - .016, zc), (.046, .046, .008), rot=(math.pi / 2, 0, 0), bone='spine_03', glow=1.0)
    for k, (bn, z) in enumerate((('spine_03', sp1.z + .03), ('spine_03', sp1.z - .04), ('spine_03', sp1.z - .11), ('spine_02', sp2.z + .04), ('spine_02', sp2.z - .03), ('spine_01', sp2.z - .10))):
        yb = surface(p, 0, z, 'back'); pc(chamfered((.052, .030, .050), .005), W, (0, yb + .014, z), rot=(.12, 0, 0), bone=bn, metal=.35); pc(box, L, (0, yb + .031, z), (.010, .004, .030), bone=bn, glow=1.0)
    # shoulders: three lapped plates on the left, a single cap on the sword arm
    for sd, sx, n in (('l', 1, 3), ('r', -1, 1)):
        S = p.cube(f'joint-{sd}-shoulder')
        for k in range(n): pc(cap(.5, -.10, 20, 12), W if k % 2 == 0 else T, (S.x + sx * (.022 + .016 * k), S.y, S.z + .016 - .030 * k), (.165 - .010 * k, .155, .105), rot=(0, sx * (.42 + .16 * k), 0), bone='upperarm_' + sd, metal=.35)
        pc(box, L, (S.x + sx * .086, S.y - .012, S.z + .004), (.005, .085, .006), rot=(0, sx * .5, 0), bone='upperarm_' + sd, glow=1.0)
        E = p.cube(f'joint-{sd}-elbow'); pc(cyl(14, .5, .5, 1.0), S9, E, (.058, .058, .060), rot=(0, math.pi / 2, 0), bone='lowerarm_' + sd, metal=.8)
        Kn = p.cube(f'joint-{sd}-knee'); pc(cap(.5, -.05, 16, 10), W, (Kn.x, Kn.y - .050, Kn.z + .004), (.088, .125, .056), rot=(math.pi / 2, 0, 0), bone='calf_' + sd, metal=.35)
        pc(box, L, (Kn.x, Kn.y - .080, Kn.z + .004), (.030, .005, .006), bone='calf_' + sd, glow=1.0); pc(cyl(12, .5, .5, 1.0), S9, (Kn.x, Kn.y + .052, Kn.z - .13), (.020, .020, .21), bone='calf_' + sd, metal=.8)
    # wrist cannon on the left forearm
    E, H = p.cube('joint-l-elbow'), p.cube('joint-l-hand'); v = (H - E).normalized(); side = v.cross(Vector((0, 1, 0))).normalized(); up = Vector((0, -1, 0)); up = (up - v * up.dot(v)).normalized(); R = Matrix((v.cross(up), v, up)).transposed()
    at = lambda t, h, s=0: E + v * ((H - E).length * t) + up * h + v.cross(up) * s
    mpiece(p, chamfered((.058, .165, .040), .006), W, TRS(at(.52, .052), R), 'lowerarm_l', metal=.35); mpiece(p, chamfered((.036, .10, .020), .004), K, TRS(at(.45, .078), R), 'lowerarm_l', metal=.6)
    for s in (-.014, .014): mpiece(p, lambda b: bmesh.ops.create_cone(b, cap_ends=True, segments=12, radius1=.009, radius2=.009, depth=.13), S9, TRS(at(.92, .056, s), R @ Matrix.Rotation(math.pi / 2, 3, 'X')), 'lowerarm_l', metal=.8)
    for k in range(3): mpiece(p, box, L, TRS(at(.36 + .14 * k, .0735 if k else .090), R, (.040 if k else .024, .008, .003)), 'lowerarm_l', glow=1.0)
    p.cannon = at(1.12, .056)
    # sheath across the small of the back, short split tails from the belt
    R2 = Matrix.Rotation(1.12, 3, 'Y') @ Matrix.Rotation(.1, 3, 'X'); yb = surface(p, 0, pel.z + .12, 'back') + .055
    mpiece(p, chamfered((.044, .022, .80), .006), K, TRS((.05, yb, pel.z + .11), R2), 'pelvis', metal=.35)
    for z in (-.38, .06, .36): mpiece(p, chamfered((.050, .028, .030), .004), T if z else S9, TRS(Vector((.05, yb, pel.z + .11)) + R2 @ Vector((0, 0, z)), R2), 'pelvis', metal=.6)
    for sx, sd in ((1, 'l'), (-1, 'r')):
        for back in (0, 1):
            def tail(b, sx=sx, back=back):
                rows = []
                for k in range(6):
                    t = k / 5; row = []
                    for j in range(5):
                        a = math.radians((-8 + j * 14) if not back else (52 + j * 8)); a = a if sx > 0 else math.pi - a; r = .158 + .05 * t
                        row.append(b.verts.new((r * 1.05 * math.cos(a) + sx * .012 * t, pel.y + .012 + (r - .02) * math.sin(a), pel.z + .055 - t * (.34 if back else .26) + (.03 * abs(j - 2) if k == 5 else 0))))
                    rows.append(row)
                for k in range(5):
                    for j in range(4): b.faces.new((rows[k][j], rows[k][j + 1], rows[k + 1][j + 1], rows[k + 1][j]))
                bmesh.ops.solidify(b, geom=b.faces[:], thickness=.007)
            o = pc(tail, scale(W, .8) if not back else T, (0, 0, 0), bone='pelvis', metal=.12, weights={'pelvis': 1.0}); g = o.vertex_groups.new(name='thigh_' + sd)
            for q in o.data.vertices:
                t = max(0, min(1, (pel.z + .055 - q.co.z) / .34)); w = min(.8, t * 1.3) * (.5 if back else 1); o.vertex_groups['pelvis'].add([q.index], 1 - w, 'REPLACE'); g.add([q.index], w, 'REPLACE')

def katana(p, arm, palms, into):
    """in the right hand's own space: the blade runs out past the thumb, edge forward"""
    hf = mt.hand_frames(arm, palms)['r']; R = hf['R0'] @ hf['G']; at = lambda q: hf['ML'] @ (hf['o'] + hf['G'] @ Vector(q)); L = hexcol(p.spec['cols']['led']); K = hexcol(0x111215); S9 = hexcol(0xb9c0c8)
    mpiece(p, chamfered((.024, .034, .27), .006), K, TRS(at((0, 0, -.045)), R), 'hand_r', metal=.12, into=into)
    for k in range(9): mpiece(p, box, hexcol(p.spec['cols']['trim']), TRS(at((0, 0, -.155 + k * .026)), R @ Matrix.Rotation(.5 * (-1) ** k, 3, 'X'), (.027, .037, .006)), 'hand_r', metal=.12, into=into)
    mpiece(p, chamfered((.062, .074, .012), .004), S9, TRS(at((0, 0, .098)), R), 'hand_r', metal=.8, into=into)
    def blade(w0, w1, y0, y1, thick):
        def fn(b):
            n = 14; rows = []
            for k in range(n + 1):
                t = k / n; z = .105 + .80 * t; bow = -.050 * t * t; w = 1 if k < n else .25
                rows.append([b.verts.new((s * thick * (.5 if e else 1), bow + (y1 if e else y0) * w + (0 if k < n else -.012), z)) for s, e in ((-1, 0), (1, 0), (1, 1), (-1, 1))])
            for k in range(n):
                for j in range(4): b.faces.new((rows[k][j], rows[k][(j + 1) % 4], rows[k + 1][(j + 1) % 4], rows[k + 1][j]))
            b.faces.new(rows[0][::-1]); b.faces.new(rows[-1]); bmesh.ops.recalc_face_normals(b, faces=b.faces[:])
        return fn
    base = Matrix.Translation(at((0, 0, 0))) @ R.to_4x4()
    mpiece(p, blade(0, 0, -.016, .010, .0040), hexcol(0x2a2d33), base, 'hand_r', metal=.8, into=into); mpiece(p, blade(0, 0, .009, .018, .0022), L, base, 'hand_r', glow=1.0, into=into)
    return at((0, 0, .12)), at((0, -.045, .90))

def pistol(p, arm, palms, into):
    hf = mt.hand_frames(arm, palms)['r']; R = hf['R0'] @ hf['G']; at = lambda q: hf['ML'] @ (hf['o'] + hf['G'] @ Vector(q)); S9 = hexcol(0xb4bac0); K = hexcol(0x15161a)
    for s, c, col, tilt in (((.026, .215, .034), (0, .065, .062), S9, 0), ((.024, .16, .022), (0, .045, .035), hexcol(0x8b9198), 0), ((.028, .046, .115), (0, -.012, -.018), K, -.3), ((.006, .05, .004), (0, .045, .004), K, 0), ((.010, .010, .012), (0, -.03, .084), K, 0), ((.006, .010, .010), (0, .16, .083), K, 0)):
        mpiece(p, chamfered(s, .003), col, TRS(at(c), R @ Matrix.Rotation(tilt, 3, 'X')), 'hand_r', metal=.8 if col != K else .3, into=into)
    mpiece(p, cyl(12, .5, .5, 1.0), K, TRS(at((0, .175, .064)), R @ Matrix.Rotation(math.pi / 2, 3, 'X'), (.014, .014, .006)), 'hand_r', metal=.6, into=into); return at((0, .18, .064))

def coat_gear(p, arm):
    """shirt, tie, lapels, collar, pockets and buttons over the plain coat; a badge and pens for the staff"""
    C = p.spec['cols']; mp.gear(p); O = hexcol(C['outer']); neck = p.cube('joint-neck'); pel = p.cube('joint-pelvis').z; sheet, lay = panels(p); top = neck.z - .040; deep = p.cube('joint-spine-2').z + (.05 if p.name == 'owner' else .09); base = {'suit': .024, 'coat': .032}[p.spec['look']['outer']]
    v = lambda t: .050 * (1 - t) ** .85; under = hexcol(C.get('shirt', C['top'])); vee = lambda t: v(t) + .002
    sheet(under, lambda t: -vee(t), vee, top + .012, deep, base + .002, rows=20)
    if 'tie' in C: sheet(hexcol(C['tie']), lambda t: -.010 - .010 * t, lambda t: .010 + .010 * t, top - .004, deep + .02, base + .006, rows=16, cols=2); p.piece(chamfered((.026, .014, .024), .004), scale(hexcol(C['tie']), .85), (0, lay(0, top) - base - .008, top + .002), bone='spine_03')
    for sx in (-1, 1):                                                              # lapels fold back from the opening
        notch = lambda t: .030 + .034 * min(1, t * 5) if t < .2 else .064 * (1 - t) ** .7 + .012
        sheet(scale(O, .94), lambda t: sx * v(t), lambda t: sx * (v(t) + notch(t)), top + .014, deep - .004, base + .004, thick=.005, rows=24)
        sheet(scale(O, .95), lambda t: sx * .070, lambda t: sx * .135, pel + .055, pel + .035 if p.name == 'owner' else pel - .06, base + .004, rows=5)
    sheet(scale(O, .55), lambda t: -.0025, lambda t: .0025, deep - .004, pel + .02, base + .0015, thick=.002, cols=1)
    sk = p.cube('joint-l-knee').z                                                      # the front edge of the coat below the waist
    from mathutils.bvhtree import BVHTree
    hem = BVHTree.FromPolygons([tuple(v) for v in p.P], [tuple(f) for f in OBJ_G['helper-skirt']]); front = lambda z: (hem.ray_cast(Vector((.004, -1, z)), Vector((0, 1, 0)))[0] or Vector((0, -.15, 0))).y
    pts = [(.004, front(pel + .05 - k * .04) - .034, pel + .05 - k * .04) for k in range(int((pel + .05 - sk + .06) / .04))]; p.tube(pts, .0032, scale(O, .5), 'pelvis', seg=5)
    for k in range(3): z = deep - .035 - .075 * k; p.piece(cyl(12, .0085, .0085, .004), hexcol(0x8f9296 if p.name == 'owner' else 0xb9bcbc), (.014, lay(.014, z) - base - .004, z), rot=(math.pi / 2, 0, 0), bone='spine_02' if k < 2 else 'spine_01', metal=.3)
    p.piece(cyl(28, .094, .079, .052, caps=False), scale(O, .97), (0, neck.y + .016, neck.z - .004), (1.0, .98, 1), rot=(-.24, 0, 0), bone='neck_01', weights={'neck_01': .5, 'spine_03': .5}); p.piece(cyl(28, .078, .070, .044, caps=False), under, (0, neck.y + .010, neck.z + .008), rot=(-.20, 0, 0), bone='neck_01')
    if p.name == 'owner':
        tufts(p, C['hair'], 2900, long=.050, short=.020, lift=-.02, width=.0064, part=-.2); p.piece(chamfered((.016, .016, .022), .002), hexcol(0x2a0c0c), (p.El.x + .021, p.El.y + .012, p.El.z + .002), metal=.6); return
    if p.name == 'analyst': tufts(p, C['hair'], 700, long=.010, short=.008, lift=.3, style='buzz')
    else: tufts(p, C['hair'], 1500, long=.050, short=.030, lift=.0, width=.0095, part=.2)
    x, z = .092, p.cube('joint-spine-1').z - .075; y = lay(x, z) - base; p.piece(chamfered((.060, .004, .085), .001), hexcol(0xdfe3e6), (x, y - .008, z), rot=(-.10, 0, .22), bone='spine_03'); p.piece(box, hexcol(C['badge']), (x, y - .0105, z + .028), (.054, .002, .014), rot=(-.10, 0, .22), bone='spine_03', glow=.7)
    x = -.092; y = lay(x, z) - base; sheet(scale(O, .95), lambda t: -.128, lambda t: -.062, z + .03, z - .055, base + .004, rows=5)
    for k in (0, 1): p.piece(cyl(8, .0035, .0035, .07), hexcol((0x2a4a9a, 0x9a2a2a)[k]), (x + .012 * k, y - .010, z + .035), rot=(-.10, 0, 0), bone='spine_03')

# ------------------------------------------------------------------ build
def make(name, spec):
    random.seed(spec['seed']); p = mp.Person(name, spec); arm = mt.make_rig(p, name); merc = spec['kind'] == 'merc'
    (merc_dress if merc else mp.dress)(p); a, b = mt.to_object(p, name, None); spec = dict(spec, name=name); mats = materials(name, spec); pick = chooser(spec)
    for o in (a, b): o['rig'] = arm.name; sd_.tag(o, mats, lambda c, m, g, at: pick(c, m, g, at, True))
    if not merc:
        for o in (a, b):                                                            # tailored cloth hangs clear of the body
            me = o.data; cloth = [i for i, m in enumerate(me.materials) if m == mats['cloth']]; mine = {v for f in me.polygons if f.material_index in cloth for v in f.vertices}; ns = [v.normal.copy() for v in me.vertices]
            for v in mine:
                q = me.vertices[v]; z = q.co.z; q.co += ns[v] * ((.012 if z < .55 else .004) + .006 * sd_.noise.noise(Vector((q.co.x * 14, q.co.y * 14, z * 3))))
    p.gear = []; (merc_gear if merc else coat_gear)(p, arm); palms = {sd: mt.rest_palm(arm, sd) for sd in 'lr'}; held = []; marks = {}
    if merc: marks['hilt'], marks['tip'] = katana(p, arm, palms, held); marks['muzzle'] = p.cannon
    elif name == 'owner': marks['muzzle'] = pistol(p, arm, palms, held)
    for o in p.gear + held: sd_.tag(o, mats, lambda c, m, g, at: pick(c, m, g, at, False))
    fixed = sum(tris(o) for o in p.gear + held); room = spec['budget'] - min(fixed, spec['budget'] * .6); print(name, 'clothes', tris(a), 'skin', tris(b), 'gear', fixed)
    for o, share in ((a, .62), (b, .38)):
        if tris(o) > room * share: md = o.modifiers.new('dec', 'DECIMATE'); md.ratio = room * share / tris(o); bpy.context.view_layer.objects.active = o; bpy.ops.object.modifier_apply(modifier='dec')
    ob = mt.join([b] + p.gear + held, a); ob.name = name + '_body'; ob.parent = arm; ob.modifiers.new('arm', 'ARMATURE').object = arm
    for f in ob.data.polygons: f.use_smooth = True
    mt.sharpen(ob); marks['aura'] = Vector((0, p.M.y - .02, p.M.z)); marks.setdefault('muzzle', Vector((0, -.3, 1.2)))
    for k, at in marks.items():
        e = bpy.data.objects.new(name + '_' + k, None); bpy.context.scene.collection.objects.link(e); e.parent = arm; e.parent_type = 'BONE'
        e.parent_bone = 'head' if k == 'aura' else 'lowerarm_l' if merc and k == 'muzzle' else 'hand_r'; bpy.context.view_layer.update(); e.matrix_world = Matrix.Translation(at)
    print(name, 'tris', tris(ob), flush=True)
    if '--render' in sys.argv: sd_.store(ob)
    if '--nobake' not in sys.argv: sd_.bake_maps(ob, name, os.path.join(mt.ROOT, 'tools/raw/troops'), size=1024, head=2.3, shadow=.4)
    return arm, palms

# ------------------------------------------------------------------ movement
WANTED = sys.argv[sys.argv.index('--render') + 2].split(',') if '--render' in sys.argv else None      # stills only need their own clips
_bench = Bench.bake
def bench_bake(self, name, *a, **k):
    if not WANTED or name in WANTED: _bench(self, name, *a, **k)
Bench.bake = bench_bake

def sword_hand(hr, blade, edge):
    """the hand's frame for a blade pointing one way with its edge towards another"""
    up = blade.normalized(); f = (edge - up * edge.dot(up)).normalized(); return Matrix((f.cross(up), f, up)).transposed() @ hr['G'].transposed()

class Fighter:
    """poses keyed by hand, feet always on the ground, sword hand solved to where the blade should be"""
    def __init__(self, arm, palms, st): self.arm, self.palms, self.st = arm, palms, st; self.HF = mt.hand_frames(arm, palms); self.floor = {b: arm.data.bones[b].head_local.z for b in ('foot_l', 'foot_r', 'ball_l', 'ball_r')}
    def apply(self, P):
        arm, pb = self.arm, self.arm.pose.bones; mp.apply_pose(arm, P, self.palms); bpy.context.view_layer.update()
        if not getattr(P, 'free', 0): low = min(pb[b].head.z - z for b, z in self.floor.items()); P.hip.z += getattr(P, 'air', 0) - low; mp.apply_pose(arm, P, self.palms); bpy.context.view_layer.update()
        if getattr(P, 'sword', None):
            pos, blade, edge = P.sword; hr = self.HF['r']; mt.ik(arm, 'r', pb['upperarm_r'].head + Vector(pos), Vector((-.8, .5, -.6))); mt.set_rot(arm, 'hand_r', sword_hand(hr, Vector(blade), Vector(edge)))
        mp.curl(arm, 'r', .86, thumb=.5, palm=self.palms['r']) if getattr(P, 'sword', None) or getattr(P, 'fist', 0) else None
    def bake(self, name, keys, loop=False):
        """keys: (frame, pose); a loop comes back to the first at the last frame given"""
        if WANTED and name not in WANTED: return
        arm = self.arm; act = bpy.data.actions.new(name); arm.animation_data_create(); arm.animation_data.action = act; last = {}
        for b in arm.pose.bones: b.rotation_mode = 'QUATERNION'
        for fr, P in keys:
            hip = P.hip.copy(); self.apply(P); P.hip = hip
            for b in arm.pose.bones:
                q = b.rotation_quaternion.copy()
                if b.name in last and q.dot(last[b.name]) < 0: q.negate(); b.rotation_quaternion = q
                last[b.name] = q; b.keyframe_insert('rotation_quaternion', frame=1 + fr)
            arm.pose.bones['pelvis'].keyframe_insert('location', frame=1 + fr)
        trk = arm.animation_data.nla_tracks.new(); trk.name = arm.name + '|' + name; trk.strips.new(name, 1, act); arm.animation_data.action = None
        for b in arm.pose.bones: b.rotation_quaternion = (1, 0, 0, 0); b.location = (0, 0, 0)

def cut(lean, twist, lead, sink, sword, left=None, head=(0, 0), air=0, wide=.13):
    """one moment of a sword stroke. lead: 1 left foot forward .. -1 right foot forward; sink: how deep the knees go"""
    P = TP(); torso(P, lean, twist=twist, head=(head[0] - twist * .7, head[1]))
    for sd, sx, k in (('l', 1, lead), ('r', -1, -lead)): legs(P, sd, sx, 30 * k + 34 * sink, 14 + 62 * sink + (18 if k < 0 else 0), 6 * k + 16 * sink + (-14 if k < 0 else 0), spread=wide, toe=.16 if k > 0 else .5)
    ua, la = left or (D(.55, .12, -.8), D(.25, -.8, -.25)); P.d('upperarm_l', ua); P.d('lowerarm_l', la); P.d('hand_l', la); P.grip['l'] = .55
    P.turns.append(('pelvis', (0, 0, 1), twist * .35)); P.sword = sword; P.air = air; return P

def merc_clips(arm, palms, st):
    F = Fighter(arm, palms, st); s = math.sin; low = ((-.16, .02, -.46), (-.35, .15, -.75), (-.2, -1, -.2)); guard = ((.03, -.36, -.17), (.32, -.42, .85), (0, -1, -.4))
    P = cut(.1, 0, .3, .1, low); F.apply(P); grips = {b.name: b.matrix_basis.to_quaternion() for b in arm.pose.bones if b.name.startswith(('index', 'middle', 'ring', 'pinky', 'thumb'))}
    B = Bench(arm, palms, F.HF, None, grips, st)
    def hold(pos, blade, edge, left=None, wob=.02):
        def fn(rig, t, chest):
            W = rig.world; c = ID.slerp(chest, .7); S = W['clavicle_r'] @ rig.rel['upperarm_r'].translation; w = s(W2 * t) * wob; b = Vector(blade) + Vector((w * 2, w, w * 2))
            rig.reach('r', S + c @ (Vector(pos) + Vector((0, w, w * .5))), c @ Vector((-.8, .5, -.6)), sword_hand(F.HF['r'], c @ b, c @ Vector(edge)))
            if left: rig.aim_arm('l', c @ (Vector(left[0]) + Vector((0, w * 2, 0))), c @ (Vector(left[1]) + Vector((0, w * 2, w))))
        return fn
    easy = ((.42, .10, -.9), (.10, -.45, -.85)); fists = ((.50, .05, -.8), (-.10, -.9, .20))
    B.bake('idle', 'shift', None, core=.9, extra=hold(*low, left=easy), free=True)
    B.bake('ready', 'ready', None, core=.5, lean=6, extra=hold(*guard, left=fists), free=True)
    B.bake('patrol', 'march', None, core=.9, extra=hold(*low, wob=.05), free=True)
    B.bake('jog', 'jog', None, core=.8, lean=10, extra=hold((-.24, .10, -.36), (-.30, .75, -.25), (0, -.4, -1), wob=.04), free=True, ground='clip')
    B.bake('sprint', 'sprint', None, core=1, lean=16, extra=hold((-.22, .20, -.34), (-.25, .92, -.05), (0, 0, -1), wob=.04), free=True, ground='clip')
    B.bake('strafeL', 'strafeL', None, core=.3, lean=8, extra=hold(*guard, left=fists), free=True); B.bake('strafeR', 'strafeR', None, core=.3, lean=8, extra=hold(*guard, left=fists), free=True)
    B.bake('back', 'back', None, core=.3, lean=6, extra=hold(*guard, left=fists), free=True)
    B.bake('die1', 'die1', None, loop=False, ground='body', free=True)
    C = cut
    F.bake('slashA', [(0, C(.12, 0, .5, .15, guard)), (5, C(.05, -.75, .6, .25, ((-.36, .12, .12), (-.35, .80, .55), (-1, -.2, 0)))), (8, C(.30, .05, 1, .42, ((-.06, -.52, -.02), (-.45, -.95, .10), (1, -.3, -.1)))),
        (10, C(.34, .70, 1, .46, ((.36, -.40, -.16), (.95, -.30, -.10), (.3, 1, 0)))), (14, C(.26, .80, 1, .40, ((.34, -.20, -.22), (.75, .60, -.25), (.2, .8, .4)))), (20, C(.12, 0, .5, .15, guard))])
    F.bake('slashB', [(0, C(.12, .2, .5, .2, guard)), (5, C(.20, .85, .4, .35, ((.34, -.16, -.30), (.70, .62, -.40), (1, .2, 0)))), (8, C(.16, .10, -.4, .30, ((.05, -.54, -.02), (.50, -.90, .15), (-1, -.2, .5)))),
        (10, C(.06, -.55, -1, .30, ((-.34, -.34, .20), (-.85, -.25, .55), (-.4, 1, .5)))), (14, C(.04, -.70, -1, .26, ((-.38, -.06, .26), (-.60, .55, .70), (-.6, .6, .3)))), (20, C(.12, 0, .4, .15, guard))])
    F.bake('heavy', [(0, C(.2, 0, .3, .55, guard)), (5, C(-.10, -.2, .4, .30, ((-.02, .02, .42), (-.10, .75, .65), (0, .5, 1)), air=.0)), (9, C(-.16, -.2, .8, .80, ((.02, .05, .50), (-.05, .92, .30), (0, .2, 1)), air=.0)),
        (13, C(.55, .1, 1, .75, ((.10, -.50, -.05), (.05, -.98, .10), (0, -.2, -1)), head=(0, .3))), (16, C(.80, .1, 1, .95, ((.12, -.42, -.42), (.05, -.95, -.30), (0, .2, -1)), head=(0, .45))), (24, C(.75, .1, 1, .92, ((.12, -.42, -.42), (.05, -.95, -.28), (0, .2, -1)), head=(0, .45))), (34, C(.12, 0, .5, .15, guard))])
    F.bake('lunge', [(0, C(.55, -.45, 1, .75, ((-.22, -.05, -.10), (-.05, -1, .02), (0, 0, -1)), head=(.1, .25))), (3, C(.62, .35, 1, .80, ((.06, -.60, -.04), (.02, -1, .02), (0, 0, -1)), head=(0, .3))), (30, C(.62, .35, 1, .80, ((.06, -.60, -.04), (.02, -1, .03), (0, 0, -1)), head=(0, .3)))])
    aimed = (D(.20, -1, .02), D(-.06, -1, .06))
    F.bake('shoot', [(k * 6, C(.16 + .01 * s(k * 2.1), -.55, .8, .28, ((-.26, .16, -.38), (-.55, .55, -.55), (-.3, -.6, -.6)), left=aimed, head=(.05, 0))) for k in range(5)])
    F.bake('deflect', [(k * 5, C(.20, -.15, .6, .40, ((.10, -.40, .02 + .02 * (k % 2)), (.75, -.12, .62), (0, -1, 0)), left=(D(.35, -.9, .1), D(-.75, -.55, .35)))) for k in range(5)])
    F.bake('salute', [(0, C(.02, 0, .1, .02, low)), (8, C(.0, -.1, .1, .02, ((-.02, -.38, -.06), (.05, -.10, 1), (0, -1, 0)), head=(0, -.05))), (22, C(.0, -.1, .1, .02, ((-.02, -.38, -.06), (.05, -.10, 1), (0, -1, 0)), head=(0, -.05))),
        (28, C(.08, -.25, .5, .12, ((-.12, -.56, -.05), (-.04, -1, .06), (0, 0, -1)))), (48, C(.08, -.25, .5, .12, ((-.12, -.56, -.05), (-.04, -1, .06), (0, 0, -1))))])
    F.bake('hit', [(0, C(.12, 0, .4, .2, guard)), (2, C(-.25, -.45, .4, .30, ((-.30, -.10, .05), (-.70, .2, .7), (0, -1, 0)), head=(.3, .3))), (9, C(.12, 0, .4, .2, guard))])
    F.bake('stunned', [(k * 2, C(.35 + .08 * (-1) ** k, .15 * (-1) ** k, .3, .55, ((-.20, -.12, -.42), (-.3, -.35, -.85), (0, -1, 0)), head=(.2 * (-1) ** k, -.3))) for k in range(9)])
    kn = []
    for k in range(5):
        P = TP(); b = .02 * s(k * math.pi / 2); torso(P, .42 + b, head=(0, -.15 - b)); P.d('thigh_l', D(.14, -.98, -.18)); P.d('calf_l', D(.04, .08, -1)); P.d('foot_l', D(.15, -1, -.12)); P.d('thigh_r', D(-.12, .10, -1)); P.d('calf_r', D(-.04, 1, -.05)); P.d('foot_r', D(-.05, .35, -1))
        P.hip = Vector((0, .02, -.44)); P.d('upperarm_l', D(.35, -.5, -.8)); P.d('lowerarm_l', D(-.35, -.75, -.35)); P.d('hand_l', D(-.2, -.8, -.4)); P.grip['l'] = .7; P.sword = ((.04, -.44, -.16 - b), (.02, .10, -1), (0, -1, 0)); P.free = 1; kn.append((k * 14, P))
    F.bake('kneel', kn)

def people_clips(arm, palms, st, name):
    F = Fighter(arm, palms, st); s = math.sin; armed = name == 'owner'
    P = TP(); torso(P, .05); legs(P, 'l', 1, 2, 4, 0); legs(P, 'r', -1, 2, 4, 0); P.grip = {'l': .3, 'r': .3}; P.fist = armed; F.apply(P); grips = {b.name: b.matrix_basis.to_quaternion() for b in arm.pose.bones if b.name.startswith(('index', 'middle', 'ring', 'pinky', 'thumb'))}
    B = Bench(arm, palms, F.HF, None, grips, st); D3 = lambda *v: Vector(v)
    def point(rig, s_, chest, tgt, k):                                               # the pistol, or a hand, held out level
        rig.aim_arm(s_, tgt[0], tgt[1])
    if armed:
        def pocket(rig, t, c): rig.aim_arm('r', c @ D3(-.26, .06, -1), c @ D3(-.06, -.24, -1)); rig.aim_arm('l', c @ D3(.52, .22, -.85), c @ D3(-.30, -.62, -.55))
        def levelled(rig, t, c):
            pocket(rig, t, c); S = rig.world['clavicle_r'] @ rig.rel['upperarm_r'].translation; hr = F.HF['r']; G = mt.gun_axes(-3 + .6 * s(W2 * t), 3, 0); rig.reach('r', S + D3(.10, -.60, -.02), D3(-.6, .3, -1), G @ hr['G'].transposed())
        def offer(rig, t, c):                                                        # the chip held up between finger and thumb
            S = rig.world['clavicle_l'] @ rig.rel['upperarm_l'].translation; rig.reach('l', S + D3(-.06, -.40, .04 + .01 * s(W2 * t)), D3(.7, .2, -1), None)
        def speak(rig, t, c):
            u = t * W2; k = .5 + .5 * s(u * 2); rig.aim_arm('r', c @ D3(-.26, .06, -1), c @ D3(-.06, -.24, -1)); rig.aim_arm('l', c @ D3(.40, -.20 - .15 * k, -.9), c @ D3(.05 + .3 * s(u * 2), -.9, .10 + .25 * s(u * 3)))
        B.bake('idle', 'shift', None, core=.9, extra=pocket, free=True); B.bake('patrol', 'patrol', None, core=1, lean=-2, extra=pocket, free=True); B.bake('talk', 'shift', None, core=1, extra=speak, free=True)
        B.bake('level', 'shift', None, core=.8, extra=levelled, free=True); B.bake('offer', 'shift', None, core=.9, extra=offer, free=True); return
    def typing(rig, t, c):
        for sd, sx, o in (('l', 1, 0), ('r', -1, 1.7)):
            S = rig.world['clavicle_' + sd] @ rig.rel['upperarm_' + sd].translation; w = W2 * t; rig.reach(sd, S + D3(-sx * (.05 + .03 * s(w * 3 + o)), -.40 + .025 * s(w * 5 + o), -.30 + .012 * s(w * 17 + o * 3)), D3(sx * .6, .3, -1), None)
    def tablet(rig, t, c):
        S = rig.world['clavicle_l'] @ rig.rel['upperarm_l'].translation; rig.reach('l', S + c @ D3(-.10, -.32, -.20), D3(.8, .2, -1), None); S = rig.world['clavicle_r'] @ rig.rel['upperarm_r'].translation; w = W2 * t
        rig.reach('r', S + c @ D3(.13 + .03 * s(w * 3), -.36, -.14 + .03 * s(w * 4 + 1)), D3(-.8, .2, -1), None)
    def speak(rig, t, c):
        u = t * W2; k = .5 + .5 * s(u * 2)
        rig.aim_arm('r', c @ D3(-.38, -.18 - .15 * k, -.9), c @ D3(-.05 - .3 * s(u * 2), -.9, .08 + .25 * s(u * 3))); rig.aim_arm('l', c @ D3(.42, -.10, -.9), c @ D3(-.45, -.8, -.05 + .1 * s(u)))
    def hands_up(rig, t, c):
        w = W2 * t
        for sd, sx in (('l', 1), ('r', -1)): rig.aim_arm(sd, D3(sx * .75, -.35, -.35 + .05 * s(w * 2)), D3(sx * .05, -.35, 1))
    B.bake('idle', 'shift', None, core=1, free=True); B.bake('look', 'idle', None, core=1, free=True); B.bake('patrol', 'patrol', None, core=1, free=True); B.bake('jog', 'jog', None, core=1, lean=8, free=True, ground='clip'); B.bake('sprint', 'sprint', None, core=1, lean=8, free=True, ground='clip')
    B.bake('type', 'shift', None, core=.45, lean=14, extra=typing, free=True); B.bake('tablet', 'shift', None, core=.7, lean=6, extra=tablet, free=True); B.bake('talk', 'shift', None, core=1, extra=speak, free=True); B.bake('yield', 'ready', None, core=.6, lean=-6, extra=hands_up, free=True)
    mp.USE = {'cower'}; mp.clips(arm, st, palms); mp.USE = None

if __name__ == '__main__':
    mp.reset(); want = sys.argv[sys.argv.index('--render') + 1].split(',') if '--render' in sys.argv else [sys.argv[sys.argv.index('--only') + 1]]; rigs = []; only = want
    for name in want:
        spec = PEOPLE[name]; arm, palms = make(name, spec)
        if '--noanim' not in sys.argv: merc_clips(arm, palms, spec['style']) if spec['kind'] == 'merc' else people_clips(arm, palms, spec['style'], name)
        rigs.append(arm)
    # Material, stills and export are the same as for the troops.
    tail = open(os.path.join(HERE, 'make_troops.py')).read().split("if __name__ == '__main__':", 1)[1]; tail = textwrap.dedent('    ' + tail[tail.index("mt = bpy.data"):])
    tail = tail.replace('/tmp/nft/troop_', '/tmp/nft/' + '_'.join(want) + '_').replace('/tmp/nft/strip_%s', '/tmp/nft/strip_%s')
    scope = dict(vars(mt)); scope.update(rigs=rigs, only=only); exec(compile(tail, 'make_troops export', 'exec'), scope)

"""The people of the upper floors, built with the parts in make_people.py and make_troops.py: the owner of
Sanei and the laboratory staff. Each gets painted maps like the troops.
Clips: legs, backs and heads from the recordings (human_clips.py); gestures are keyed here, and so is the
sword work of the man on the top floor (merc_clips), who is built in make_boss.py.

/tmp/bvenv/bin/python tools/make_elite.py --only NAME [--render NAME clip frames [--q] [--face] [--strip]]
pack_troops.sh packs them with the soldiers (names: owner chemist analyst)."""
import sys, os, math, random, textwrap
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import bpy, bmesh
import make_troops as mt, make_people as mp, soldier_detail as sd_
from make_troops import mpiece, TRS, box, cyl, cap, TP, D, legs, torso, shell, surface, hexcol, scale, OBJ_G, TF, freg, tris, chamfered
from human_clips import Bench, turn, frame, window, ease, W2, ID
from mathutils import Vector, Matrix, Quaternion

SK = mp.SK
OWNER = dict(gender='male', age='old', race={'caucasian': 1.0}, weight='min', muscle='average', height='max', hw=0.6, tall=1.86, seed=4, budget=22000, kind='coat', gun='none',
    cols=dict(skin=0xf0dac8, hair=0xd5d8dc, brow=0xa5a7aa, top=0xe9e9e6, legs=0xdcdcd8, shoes=0xc4c2bc, outer=0xe6e6e2, skirt=0xe6e6e2, shirt=0xf2f2ef, tie=0xb9bcc0, eyeglow=0xff2a1e, eyeside='l', iris=0x4a5a66),
    look=dict(outer='suit', skirt='coat', flare=.020, closed=1, hair='short'), style=dict(stride=0.95))
CHEMIST = dict(gender='female', race={'asian': 0.7, 'caucasian': 0.3}, weight='min', height='max', hw=0.4, tall=1.68, seed=7, budget=15000, kind='coat', gun='none',
    cols=dict(skin=SK['asian'], hair=0x17120f, top=0x6f8a94, legs=0x23262c, shoes=0x17181a, outer=0xe4e7e8, skirt=0xe4e7e8, lips=0x9a5048, badge=0x2ad4ff),
    look=dict(outer='coat', skirt='coat', flare=.020, closed=1, hair='bob', volume=0.004), gear=('glasses', 'bun', 'collar_up'), style=dict(stride=0.92, spread=0.02))
ANALYST = dict(gender='male', race={'african': 0.6, 'caucasian': 0.4}, weight='average', height='max', hw=0.3, tall=1.79, seed=9, budget=15000, kind='coat', gun='none',
    cols=dict(skin=SK['brown'], hair=0x120e0c, top=0x8a8f7c, legs=0x33363d, shoes=0x1a1613, outer=0xdfe3e4, skirt=0xdfe3e4, shirt=0x9fb4c4, tie=0x27324a, stubble=0x1a1414, badge=0xffb03a),
    look=dict(outer='suit', skirt='coat', flare=.020, closed=1, hair='buzz'), gear=('glasses',), style=dict(stride=1.0))
PEOPLE = {'owner': OWNER, 'chemist': CHEMIST, 'analyst': ANALYST}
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
    def coat(c, metal, glow, at, body):
        if glow or metal > .2: return 'metal' if metal > .5 else 'hard'
        if like(c, hx['hair']): return 'hair'
        if like(c, hx['shoes']) and at.z < .2: return 'leather'
        for k in ('outer', 'skirt', 'top', 'legs', 'shirt', 'tie'):
            if k in hx and like(c, hx[k]): return 'cloth'
        return 'skin' if body else 'hard'
    return coat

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
    random.seed(spec['seed']); p = mp.Person(name, spec); arm = mt.make_rig(p, name)
    mp.dress(p); a, b = mt.to_object(p, name, None); spec = dict(spec, name=name); mats = materials(name, spec); pick = chooser(spec)
    for o in (a, b): o['rig'] = arm.name; sd_.tag(o, mats, lambda c, m, g, at: pick(c, m, g, at, True))
    if not merc:
        for o in (a, b):                                                            # tailored cloth hangs clear of the body
            me = o.data; cloth = [i for i, m in enumerate(me.materials) if m == mats['cloth']]; mine = {v for f in me.polygons if f.material_index in cloth for v in f.vertices}; ns = [v.normal.copy() for v in me.vertices]
            for v in mine:
                q = me.vertices[v]; z = q.co.z; q.co += ns[v] * ((.012 if z < .55 else .004) + .006 * sd_.noise.noise(Vector((q.co.x * 14, q.co.y * 14, z * 3))))
    p.gear = []; coat_gear(p, arm); palms = {sd: mt.rest_palm(arm, sd) for sd in 'lr'}; held = []; marks = {}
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
        e.parent_bone = 'head' if k == 'aura' else 'hand_r'; bpy.context.view_layer.update(); e.matrix_world = Matrix.Translation(at)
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
        if '--noanim' not in sys.argv: people_clips(arm, palms, spec['style'], name)
        rigs.append(arm)
    # Material, stills and export are the same as for the troops.
    tail = open(os.path.join(HERE, 'make_troops.py')).read().split("if __name__ == '__main__':", 1)[1]; tail = textwrap.dedent('    ' + tail[tail.index("mt = bpy.data"):])
    tail = tail.replace('/tmp/nft/troop_', '/tmp/nft/' + '_'.join(want) + '_').replace('/tmp/nft/strip_%s', '/tmp/nft/strip_%s')
    scope = dict(vars(mt)); scope.update(rigs=rigs, only=only); exec(compile(tail, 'make_troops export', 'exec'), scope)

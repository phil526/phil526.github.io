"""The two people of the opening scene, built with the parts in make_people.py:
the hunter himself, and the hooded go-between who calls him.

/tmp/bvenv/bin/python tools/make_cast.py                 -> tools/raw/cast.glb
/tmp/bvenv/bin/python tools/make_cast.py --render NAME CLIP FRAMES   -> /tmp/nft/*.png
then: gltfpack -i tools/raw/cast.glb -o models/cast.glb -cc -kn -km -af 15 -at 12 -ar 10
"""
import sys, os, math, random, textwrap
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import make_troops as mt, make_people as mp
from make_troops import mpiece, TRS, box, cyl
from make_people import Pose, D, Vector, stand_base, leg_dirs, bake, hexcol, scale
import bpy, bmesh

SK = mp.SK
HUNTER = dict(gender='male', race={'caucasian': 0.7, 'asian': 0.3}, weight='average', muscle='max', height='max', hw=0.6, tall=1.86, seed=5, budget=17000,
    cols=dict(skin=SK['light'], hair=0x120d0a, brow=0x17110d, glove=0x23272b, boots=0x101011, strap=0x3a2a1c, vest=0x1d2023, light=0x40e8ff, helmet=0x111111,
              led=0x40e8ff, chrome=0x8d979e, camo=(0x26282b, 0x1f2123, 0x2b2d30, 0x191a1c)),
    head='bare', vest='light', gun='none', holster=True, style=dict(stride=1.05, out=0.05, spread=0.05))
BROKER = dict(gender='male', race={'caucasian': 1.0}, weight='min', height='max', hw=0.6, budget=9000,
    cols=dict(skin=0x020202, hair=0x020202, top=0x888888, legs=0x888888, shoes=0x888888, outer=0x888888, skirt=0x888888),
    look=dict(outer='coat', skirt='coat', hair='buzz'), gear=('collar_up',), style=dict())
mt.GUNS['none'] = dict(butt=(0, 0, 0), fore=(0, 0, 0), muzzle=(0, 0, 0), parts=[])

def hunter():
    """the trooper pattern in plain dark cloth, with his own chrome left arm, hair and collar"""
    plain = mt.camo
    def cloth(tones, cell=0.034, seed=0):
        base = plain(tones, 0.012, seed)
        def fn(c):
            S = PERSON[0].cube('joint-l-shoulder')
            if c.x > S.x + 0.015 and c.z > PERSON[0].cube('joint-l-knee').z + 0.2: return mp.chrome_fn(PERSON[0], 'l', 'forearm' if (c - S).length > 0.3 else 'arm')(c)
            return base(c)
        return fn
    PERSON = []
    class Keep(mp.Person):
        def __init__(self, *a): super().__init__(*a); PERSON.append(self)
    old = mt.Person, mt.camo, mt.soldier_gear
    def gear(p, arm):
        old[2](p, arm)
        C = p.spec['cols']; hc = p.cube('joint-head'); neck = p.cube('joint-neck'); hy = hc.y + 0.01; top = Vector((0, hy + 0.01, p.M.z + 0.02))
        # Hair: tufts that follow the skull and sweep back
        rnd = random.Random(7); hair = hexcol(C['hair'])
        spots = [p.centroid(f) for f in mp.OBJ_G['body'] if all(x in ('head', 'neck') for x in mp.freg(f)[1]) and mp.hair_mask(p, p.centroid(f), 'short')]
        rnd.shuffle(spots)
        for c in (spots * 5)[:620]:
            n = (c - top).normalized(); back = Vector((n.x * 0.5 + rnd.uniform(-.25, .25), 0.9, 0.15 + rnd.uniform(-.2, .3)))
            front = c.y < hy - 0.05
            d = (n * (0.42 if front else 0.12) + back * (0.65 if front else 0.9) + Vector((0, 0, 0.12 if c.z > p.M.z + 0.05 else -0.45))).normalized()
            c = c + Vector((rnd.uniform(-.006, .006), rnd.uniform(-.006, .006), 0)); L = (0.017 if c.z > p.M.z + 0.05 else 0.009) * rnd.uniform(.8, 1.25)
            R = d.to_track_quat('Z', 'Y').to_matrix()
            mpiece(p, cyl(4, 0.0095, 0.003, 1.0, False), scale(hair, rnd.uniform(.7, 1.5)), TRS(c + d * L * 0.4, R, (1, 1, L)), 'head')
        p.piece(cyl(20, 0.1, 0.088, 0.085, caps=False), hexcol(0x232527), (0, neck.y + 0.016, neck.z + 0.0), (0.92, 0.95, 1), rot=(-0.12, 0, 0), bone='neck_01')
        S = p.cube('joint-l-shoulder')
        p.piece(mt.cap(0.075, -0.01), hexcol(0x8e979e), (S.x + 0.03, S.y, S.z + 0.012), (1.15, 1.1, 0.75), rot=(0, 0.35, 0), bone='upperarm_l', metal=1.0)
        p.piece(cyl(16, 0.081, 0.081, 0.007, caps=False), hexcol(C['led']), (S.x + 0.03, S.y, S.z + 0.006), (1.15, 1.1, 1), rot=(0, 0.35, 0), bone='upperarm_l', glow=1.0)
        # Coat tails, split at the back and open in front, hung from the hips
        for sx, sd in ((1, 'l'), (-1, 'r')):
            K = p.cube(f'joint-{sd}-knee'); H = p.cube('joint-pelvis')
            def tail(b, sx=sx):
                rows = []
                for k in range(7):
                    t = k / 6; z = H.z + 0.05 - t * 0.5; row = []
                    for j in range(9):
                        a = math.radians(-28 + j * 26) if sx > 0 else math.radians(180 + 28 - j * 26)
                        rx = 0.185 + 0.075 * t; ry = 0.15 + 0.07 * t
                        row.append(b.verts.new((rx * math.cos(a) + sx * 0.012 * t, H.y + 0.015 + ry * math.sin(a), z)))
                    rows.append(row)
                for k in range(6):
                    for j in range(8): b.faces.new((rows[k][j], rows[k][j + 1], rows[k + 1][j + 1], rows[k + 1][j]))
                bmesh.ops.solidify(b, geom=b.faces[:], thickness=0.008)
            o = p.piece(tail, hexcol(0x121010), (0, 0, 0), bone='pelvis', weights={'pelvis': 1.0})
            g = o.vertex_groups.new(name='thigh_' + sd)
            for v in o.data.vertices:
                t = max(0.0, min(1.0, (H.z + 0.05 - v.co.z) / 0.5)); w = min(0.92, t * 1.7) * (1.0 if v.co.y < H.y + 0.1 else 0.45)
                o.vertex_groups['pelvis'].add([v.index], 1 - w, 'REPLACE'); g.add([v.index], w, 'REPLACE')
    mt.Person, mt.camo, mt.soldier_gear = Keep, cloth, gear
    arm, ob, palms = mt.build_troop('hunter', HUNTER, 'soldier')
    mt.Person, mt.camo, mt.soldier_gear = old
    return arm, palms

def low_seat(P, lean, look, elbows=1.0, turn=0.0, breath=0.0):
    """on a low sofa: knees apart, forearms resting on the thighs. look > 0 lifts the face"""
    P.d('spine_01', D(0, -0.10 - lean * 0.8, 1)); P.d('spine_02', D(0, -0.2 - lean, 1)); P.d('spine_03', D(0, -0.26 - lean * 1.1 - breath, 1))
    P.d('neck_01', D(0, -0.55 + 0.35 * look, 1)); P.d('head', D(0, -0.75 + 0.85 * look, 1))
    P.turns.append(('head', (0, 0, 1), turn)); P.turns.append(('neck_01', (0, 0, 1), turn * 0.5))
    for sd, sx in (('l', 1), ('r', -1)):
        P.d('clavicle_' + sd, D(sx, -0.1, -0.12))
        P.d('thigh_' + sd, D(sx * 0.34, -1, 0.02)); P.d('calf_' + sd, D(sx * 0.02, 0.1 if sd == 'l' else -0.12, -1)); P.d('foot_' + sd, D(sx * 0.2, -1, -0.4)); P.d('ball_' + sd, D(sx * 0.15, -1, 0))
        P.d('upperarm_' + sd, D(sx * 0.22, -0.72 * elbows, -0.8)); P.d('lowerarm_' + sd, D(-sx * 0.42, -1, -0.22 + 0.1 * elbows)); P.d('hand_' + sd, D(-sx * 0.4, -0.8, -0.65))
    P.hip = Vector((0, 0.05, -0.43)); P.grip = {'l': 0.5, 'r': 0.42}

def car_seat(P, k=0.0):
    P.d('spine_01', D(0, 0.12, 1)); P.d('spine_02', D(0, 0.04, 1)); P.d('spine_03', D(0, -0.04, 1)); P.d('neck_01', D(0, -0.12, 1)); P.d('head', D(0, -0.05, 1))
    for sd, sx in (('l', 1), ('r', -1)):
        P.d('clavicle_' + sd, D(sx, -0.02, -0.12))
        P.d('thigh_' + sd, D(sx * 0.16, -1, 0.16)); P.d('calf_' + sd, D(sx * 0.02, -0.75, -0.75)); P.d('foot_' + sd, D(sx * 0.1, -1, 0.2))
        P.d('upperarm_' + sd, D(sx * 0.12, -0.7, -0.75)); P.d('lowerarm_' + sd, D(-sx * 0.12, -1, 0.12 + 0.05 * k * sx)); P.d('hand_' + sd, D(-sx * 0.05, -1, 0.15))
    P.hip = Vector((0, 0, -0.52)); P.grip = {'l': 0.85, 'r': 0.85}

def scene_clips(arm, st, palms):
    def loop(name, n, step, fn):
        poses = []
        for k in range(n):
            P = Pose(); fn(P, k / n); poses.append(P)
        bake(arm, name, poses, step, palms)
    s = lambda t: math.sin(t * 2 * math.pi)
    loop('slump', 4, 26, lambda P, t: low_seat(P, 0.36, 0.0 + 0.03 * s(t), breath=0.015 * s(t)))
    loop('look', 4, 26, lambda P, t: low_seat(P, 0.2, 0.92 + 0.02 * s(t), turn=0.03 * s(t), breath=0.015 * s(t)))
    loop('refuse', 6, 14, lambda P, t: low_seat(P, 0.24, 0.62, turn=0.45 + 0.1 * s(t), breath=0.012 * s(t)))
    loop('drive', 4, 22, lambda P, t: car_seat(P, s(t)))
    # stepOut: he sits sideways, plants both boots, leans out from under the door and straightens up.
    keys = []
    P = Pose(); car_seat(P); keys.append(P)
    P = Pose(); low_seat(P, 0.1, 0.7, elbows=0.6); P.hip = Vector((0, 0.02, -0.5)); keys.append(P)
    P = Pose(); low_seat(P, 0.42, 0.8, elbows=0.8); P.hip = Vector((0, 0.0, -0.44))
    for sd, sx in (('l', 1), ('r', -1)): P.d('calf_' + sd, D(sx * 0.02, 0.32, -1)); P.d('thigh_' + sd, D(sx * 0.3, -1, -0.12))
    keys.append(P)
    for lift, lean in ((-0.27, 0.55), (-0.1, 0.3)):
        P = Pose(); stand_base(P, st, 0)
        P.d('spine_01', D(0, -lean * 0.9, 1)); P.d('spine_02', D(0, -lean, 1)); P.d('spine_03', D(0, -lean * 1.1, 1)); P.d('neck_01', D(0, -0.35, 1)); P.d('head', D(0, -0.05, 1))
        for sd, sx, f in (('l', 1, 1.0), ('r', -1, 0.55)):
            b = -lift * 200; th, ca, ft = leg_dirs(b * (0.9 if f == 1 else 0.7), b * 1.7, b * 0.5, sx, spread=0.12); P.d('thigh_' + sd, th); P.d('calf_' + sd, ca); P.d('foot_' + sd, ft)
            P.d('upperarm_' + sd, D(sx * 0.35, 0.05 - lean * 0.5, -1)); P.d('lowerarm_' + sd, D(sx * 0.02, -0.5 - lean, -0.8)); P.d('hand_' + sd, D(0, -0.6, -0.8))
        P.hip = Vector((0, 0, lift)); keys.append(P)
    P = Pose(); stand_base(P, st, 0); keys.append(P)
    P = Pose(); stand_base(P, st, 0.25); keys.append(P)
    bake(arm, 'stepOut', keys, 9, palms)

mp.reset(); rigs = []
want = sys.argv[sys.argv.index('--render') + 1].split(',') if '--render' in sys.argv else ['hunter', 'broker']
if 'hunter' in want:
    arm, palms = hunter()
    mp.USE = {'idle', 'walk'}; mp.clips(arm, HUNTER['style'], palms); mp.USE = None
    scene_clips(arm, HUNTER['style'], palms); rigs.append(arm)
if 'broker' in want:
    # A deep hood that leaves only a black opening where the face should be.
    old_gear = mp.gear
    def hooded(p):
        old_gear(p); hy = p.cube('joint-head').y + 0.01; col = hexcol(BROKER['cols']['outer'])
        def hood(b):
            bmesh.ops.create_uvsphere(b, u_segments=64, v_segments=48, radius=0.158)
            bmesh.ops.delete(b, geom=[v for v in b.verts if v.co.z < -0.135 or (v.co.y < -0.085 and -0.135 < v.co.z < 0.075 + 0.02 * (1 - abs(v.co.x) / 0.1) and abs(v.co.x) < 0.082)], context='VERTS')
            for v in b.verts:
                if v.co.y < 0: v.co.y *= 1.16
                if v.co.z > 0.1: v.co.y += 0.012
        p.piece(hood, col, (0, hy - 0.004, p.M.z + 0.012), (0.93, 1.0, 1.12))
        p.piece(cyl(24, 0.19, 0.12, 0.12, False), col, (0, p.cube('joint-neck').y + 0.012, p.M.z - 0.17), (1.0, 0.86, 1), bone='neck_01')
    mp.gear = hooded
    arm, ob, p = mp.build('broker', BROKER)
    # Eyes and teeth go black too, so nothing shows inside the hood.
    middle = Vector((0, p.cube('joint-head').y + 0.006, p.M.z + 0.012)); paint = ob.data.color_attributes[0]
    def inside(c): d = c - middle; return (d.x / 0.137) ** 2 + (d.y / (0.17 if d.y < 0 else 0.146)) ** 2 + (d.z / 0.165) ** 2 < 0.97
    dark = [inside(ob.matrix_world @ v.co) for v in ob.data.vertices]
    for i, at in enumerate(paint.data):
        if dark[i if paint.domain == 'POINT' else ob.data.loops[i].vertex_index]: at.color = (0, 0, 0, 1)
    palms = {sd: mp.rest_palm(arm, sd) for sd in ('l', 'r')}
    mp.USE = {'idle', 'talk', 'listen'}; mp.clips(arm, {}, palms); mp.USE = None; rigs.append(arm)
# Material, render and export are the same as for the troops.
tail = open(os.path.join(HERE, 'make_troops.py')).read().split("if __name__ == '__main__':", 1)[1]
tail = textwrap.dedent('    ' + tail[tail.index("mt = bpy.data"):]).replace('raw/troops.glb', 'raw/cast.glb').replace('troop_%s', 'cast_%s')
scope = dict(vars(mt)); scope['rigs'] = rigs
exec(compile(tail, 'make_troops export', 'exec'), scope)

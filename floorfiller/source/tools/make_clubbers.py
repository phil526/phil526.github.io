# FLOORFILLER crowd: London clubbers built from the MakeHuman base mesh (CC0 assets from makehumancommunity/mpfb2)
# with the person builder from make_people.py, then dance clips for the shared MakeHuman game_engine rig.
# The game draws every clubber with instanced GPU skinning, so this exports, per body:
#   mesh (positions, normals, vertex colour, 4 bone indices + weights over the 22 main bones)
#   for each clip, 16 frames per bar of 3x4 bone matrices (one bar = 4 beats, the game plays it locked to the beat)
# Crowd mix asked for by Philip (27 Dec 2026): about 60% Black, 20% white, 5% Asian, the rest mixed / other
# backgrounds; about 60% women, 40% men. The 16 bodies below follow that, the game weights the picks to the exact mix.
# Run: /tmp/bvenv/bin/python tools/make_clubbers.py [--render clip frame] [--only a,b]
import sys, os, math, json, struct, random
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
sys.path.insert(0, HERE)
sys.argv = [sys.argv[0]] + [a for a in sys.argv[1:]]
import bpy, bmesh
from mathutils import Vector, Matrix
import make_people as mp
from make_people import Pose, D, leg_dirs, arm_pose, stand_base, apply_pose, rest_palm

mp.EXACT_COLOUR = True
FR = 16          # frames per bar
BONES = mp.ORDER # 22 main bones

# skin tones (sRGB hex)
SK = dict(b1=0x3d241a, b2=0x4b2d21, b3=0x5c3a29, b4=0x6e4632, b5=0x7f5239, b6=0x8e5e40,
          w1=0xe6c4a8, w2=0xd9b294, w3=0xcda083, a1=0xc49470, m1=0xa8724c, m2=0xb07a55)

def F(name, race, skin, **kw):
    d = dict(gender='female', race=race, weight=kw.pop('weight', 'min'), muscle=kw.pop('muscle', 'average'),
             height=kw.pop('height', None), hw=kw.pop('hw', 0.4), budget=9000, ao=0.55)
    d.update(kw); d['cols']['skin'] = skin; return name, d
def M(name, race, skin, **kw):
    d = dict(gender='male', race=race, weight=kw.pop('weight', 'average'), muscle=kw.pop('muscle', 'average'),
             height=kw.pop('height', None), hw=kw.pop('hw', 0.4), budget=9000, ao=0.55)
    d.update(kw); d['cols']['skin'] = skin; return name, d


# ------------------------------------------------------------------ extra hairstyles (afro, puffs, locs, braids, durag, headwrap)
_orig_gear = mp.gear
def extra_hair(p):
    spec = p.spec; C = spec['cols']; M = p.M; hc = p.cube('joint-head'); hy = hc.y + 0.01
    hairc = mp.hexcol(C.get('hair', 0x15110e))
    rnd = random.Random(hash(p.name) & 0xffff)
    def rough(b, amt):
        for v in b.verts:
            n = v.co.normalized() if v.co.length > 1e-6 else Vector((0, 0, 1))
            v.co += n * (rnd.random() - 0.5) * amt
    def cap(rad=0.113, cut=-0.01, amt=0.004, front=0.0):
        def fn(b):
            bmesh.ops.create_uvsphere(b, u_segments=22, v_segments=14, radius=rad)
            bmesh.ops.delete(b, geom=[v for v in b.verts if v.co.z < cut or (v.co.y < -0.06 and v.co.z < 0.045 + front)], context='VERTS')
            rough(b, amt)
        return fn
    for g in spec.get('hair2', ()):
        if g == 'afro':
            def afro(b):
                bmesh.ops.create_uvsphere(b, u_segments=30, v_segments=20, radius=0.165)
                bmesh.ops.delete(b, geom=[v for v in b.verts if (v.co.y < -0.085 and v.co.z < 0.045) or v.co.z < -0.13], context='VERTS')
                rough(b, 0.03)
            p.piece(cap(amt=0.003), hairc, (0, hy + 0.012, M.z + 0.02))
            p.piece(afro, hairc, (0, hy + 0.03, M.z + 0.025), (1.12, 1.04, 0.98))
        elif g == 'puffs':
            p.piece(cap(), hairc, (0, hy + 0.012, M.z + 0.02))
            for sx in (-1, 1):
                def puff(b):
                    bmesh.ops.create_uvsphere(b, u_segments=14, v_segments=10, radius=0.062); rough(b, 0.01)
                p.piece(puff, hairc, (sx * 0.072, hy + 0.035, M.z + 0.1))
        elif g in ('locs', 'braids'):
            p.piece(cap(amt=0.003), hairc, (0, hy + 0.012, M.z + 0.02))
            n = 18 if g == 'locs' else 24; L = 0.27 if g == 'locs' else 0.4; r = 0.011 if g == 'locs' else 0.0075
            for k in range(n):
                a = -2.3 + 4.6 * k / (n - 1)                     # around the sides and back of the head
                x0 = math.sin(a) * 0.1; y0 = hy + 0.012 + math.cos(a) * 0.095
                z0 = M.z + 0.06 - abs(math.sin(a)) * 0.03
                out = Vector((math.sin(a), math.cos(a), 0)) * 0.03
                ln = L * (0.85 + 0.3 * rnd.random())
                pts = [(x0, y0, z0), (x0 + out.x, y0 + out.y, z0 - 0.06), (x0 + out.x * 1.3, y0 + out.y * 1.4, z0 - ln * 0.6), (x0 + out.x * 1.4, y0 + out.y * 1.7, z0 - ln)]
                p.tube(pts, r, mp.scale(hairc, 0.8 + 0.4 * rnd.random()) if hasattr(mp, 'scale') else hairc, 'head', seg=5)
        elif g == 'durag':
            dc = mp.hexcol(C.get('durag', 0x111114))
            p.piece(cap(0.114, -0.03, 0.001, front=0.01), dc, (0, hy + 0.012, M.z + 0.02), (1.0, 1.04, 1.0))
            p.tube([(0, hy + 0.1, M.z - 0.02), (0.01, hy + 0.13, M.z - 0.1), (0.015, hy + 0.12, M.z - 0.22)], 0.018, dc, 'head', seg=5)
        elif g == 'headwrap':
            wc = mp.hexcol(C.get('wrap', 0xb8862a))
            p.piece(cap(0.117, -0.02, 0.006, front=0.02), wc, (0, hy + 0.015, M.z + 0.02))
            def tall(b):
                bmesh.ops.create_uvsphere(b, u_segments=18, v_segments=12, radius=0.1); rough(b, 0.012)
            p.piece(tall, wc, (0, hy + 0.01, M.z + 0.11), (0.95, 1.0, 1.25), rot=(0.15, 0, 0))
def _gear(p):
    _orig_gear(p); extra_hair(p)
mp.gear = _gear

AF = {'african': 1.0}
CAST = dict([
 # ---- women (10)
 F('amara', AF, SK['b2'], height='max', hw=0.3,
   cols=dict(hair=0x0d0a09, top=0x0e0e10, legs=0x0e0e10, skirt=0x0e0e10, shoes=0x0a0a0a, lips=0x5a2a2a),
   look=dict(sleeves='none', skirt='midi', bare='calf', hair='long', volume=0.012, sole=0.012), gear=('long',), ethnic='black'),
 F('zainab', AF, SK['b4'],
   cols=dict(hair=0x120d0b, top=0xf2f0ea, legs=0x34476a, shoes=0xf0f0ee, belt=0x2a1c14),
   look=dict(sleeves='short', hair='bun', volume=0.006, baggy_legs=1), gear=('bun',), ethnic='black'),
 F('kemi', AF, SK['b3'], weight='average',
   cols=dict(hair=0x1a1210, top=0xb4893a, legs=0xb4893a, skirt=0xb4893a, shoes=0x2a2018, lips=0x6a2e2a),
   look=dict(sleeves='none', skirt='mini', bare='all', hair='short', volume=0.014, sole=0.012), hair2=('braids',), ethnic='black'),
 F('tasha', AF, SK['b1'], muscle='max',
   cols=dict(hair=0x0c0a09, top=0x101012, legs=0x5c5a3e, shoes=0xe8e8e4, cap=0x111111, belt=0x111111),
   look=dict(sleeves='short', hair='ponytail', baggy_legs=1, cargo=1), gear=('ponytail', 'cap'), ethnic='black'),
 F('precious', AF, SK['b5'], height='max', hw=0.5,
   cols=dict(hair=0x2a1a12, top=0x9a1a22, legs=0x111113, skirt=0x111113, nylon=0x24181a, boots=0x0e0e0e, shoes=0x0e0e0e, lips=0x8a1e2a),
   look=dict(sleeves='long', skirt='mini', bare='calf', hair='long', volume=0.01, sole=0.02), gear=('long',), ethnic='black'),
 F('jade', AF, SK['b6'], weight='average',
   cols=dict(hair=0x1a120e, top=0x9c8ac4, legs=0x9c8ac4, shoes=0xf2f2f0, stripe=0xf2f2f2, outer=0x9c8ac4),
   look=dict(outer='jacket', hair='bun', volume=0.006), gear=('bun',), ethnic='black'),
 F('ellie', {'caucasian': 1.0}, SK['w1'],
   cols=dict(hair=0xc9a868, top=0x141416, legs=0x2c3a58, shoes=0x101010, outer=0x18171a, lips=0xb0485a),
   look=dict(outer='jacket', hair='long', volume=0.006), gear=('long',), ethnic='white'),
 F('sophie', {'caucasian': 1.0}, SK['w3'], height='max', hw=0.3,
   cols=dict(hair=0x4a2e1c, top=0xb8bac2, legs=0x111114, shoes=0x111111, lips=0x9a4040),
   look=dict(sleeves='none', hair='long', volume=0.008), gear=('long', 'ponytail'), ethnic='white'),
 F('mei', {'asian': 1.0}, SK['a1'],
   cols=dict(hair=0x0c0b0b, top=0xeeeeea, legs=0x111113, skirt=0x111113, shoes=0x0f0f0f, lips=0xa83a48),
   look=dict(sleeves='long', skirt='mini', bare='all', hair='long', sole=0.02), gear=('long',), ethnic='asian'),
 F('layla', {'african': 0.45, 'caucasian': 0.55}, SK['m1'],
   cols=dict(hair=0x2a1a12, top=0x2e6a4a, legs=0x2e6a4a, skirt=0x2e6a4a, shoes=0x1a1a1a, lips=0x7a3a36),
   look=dict(sleeves='none', skirt='midi', bare='calf', hair='long', volume=0.02, sole=0.025), gear=('long',), ethnic='mixed'),
 # ---- men (6)
 M('kwame', AF, SK['b3'], height='max', hw=0.5, muscle='max',
   cols=dict(hair=0x0c0a09, top=0xf2f2ee, legs=0x141416, shoes=0xf2f2f0, stubble=0x1a1210),
   look=dict(sleeves='short', hair='buzz', baggy_legs=1), ethnic='black'),
 M('dion', AF, SK['b1'],
   cols=dict(hair=0x0c0a09, top=0x121214, legs=0x6a6448, shoes=0x111111, cap=0x0e0e10, belt=0x111111),
   look=dict(sleeves='short', hair='short', cargo=1, baggy_legs=1), gear=('cap',), ethnic='black'),
 M('tunde', AF, SK['b5'], weight='max', hw=0.3,
   cols=dict(hair=0x0d0b0a, top=0x2a3a62, legs=0xb8a684, shoes=0x5a3a22, belt=0x2a1a10, stubble=0x1e1410),
   look=dict(sleeves='short', hair='short', volume=0.01, baggy_legs=1), gear=('glasses',), ethnic='black'),
 M('marcus', AF, SK['b2'], muscle='max', height='max', hw=0.4,
   cols=dict(hair=0x0c0a09, top=0x0f0f11, legs=0x0f0f11, shoes=0xeeeeec, stripe=0xeeeeec, outer=0x101012, stubble=0x140e0c),
   look=dict(outer='jacket', hair='buzz', baggy_legs=1), ethnic='black'),
 M('josh', {'caucasian': 1.0}, SK['w2'],
   cols=dict(hair=0x5a3a22, top=0x1a1a1c, legs=0x34476a, shoes=0xe6e6e2, outer=0x8a8c90, stubble=0x6a4a30),
   look=dict(outer='hoodie', hair='short', volume=0.008, baggy_legs=1), gear=('hood_down',), ethnic='white'),
 M('karim', {'caucasian': 0.7, 'asian': 0.3}, SK['m2'],
   cols=dict(hair=0x110e0c, top=0x101012, legs=0x18181c, shoes=0x0e0e0e, stubble=0x1a1410),
   look=dict(sleeves='long', hair='short', volume=0.006, baggy_legs=1), ethnic='mixed'),
 # ---- second wave (27 Dec): more hair and outfit variety, an Asian man, more mixed-heritage clubbers
 F('nia', AF, SK['b3'], cols=dict(hair=0x110c0a, top=0xd8c3a0, legs=0x2a2a20, shoes=0x111111, lips=0x6a2a2a),
   look=dict(sleeves='none', hair='short', cargo=1, baggy_legs=1), hair2=('afro',), ethnic='black'),
 F('adaeze', AF, SK['b2'], height='max', hw=0.3, cols=dict(hair=0x1a120c, top=0x6a1420, legs=0x6a1420, skirt=0x6a1420, shoes=0x0e0e0e, lips=0x5a2028),
   look=dict(sleeves='none', skirt='midi', bare='calf', hair='short', sole=0.03), hair2=('locs',), ethnic='black'),
 F('tolu', AF, SK['b4'], cols=dict(hair=0x0e0b0a, top=0x101012, legs=0x101012, skirt=0x101012, shoes=0x0e0e0e, lips=0x7a3030),
   look=dict(sleeves='long', skirt='mini', bare='all', hair='short', sole=0.02), hair2=('braids',), ethnic='black'),
 F('shanice', AF, SK['b5'], weight='average', cols=dict(hair=0x110c0a, top=0x0e5a5a, legs=0x0e5a5a, shoes=0xd8c090, wrap=0xc89a2a, lips=0x6a2a2a),
   look=dict(sleeves='short', hair='short', baggy_legs=1), hair2=('headwrap',), ethnic='black'),
 F('ama', AF, SK['b1'], cols=dict(hair=0x0c0a09, top=0xc0c4cc, legs=0xc0c4cc, skirt=0xc0c4cc, shoes=0x111111, lips=0x5a2a2a),
   look=dict(sleeves='none', skirt='mini', bare='all', hair='short', sole=0.02), hair2=('puffs',), ethnic='black'),
 F('chloe', {'caucasian': 1.0}, SK['w2'], cols=dict(hair=0x7a5a34, top=0x1a1a40, legs=0x111114, shoes=0x111111, lips=0xa04048),
   look=dict(sleeves='none', hair='ponytail', baggy_legs=1), gear=('ponytail',), ethnic='white'),
 F('priya', {'asian': 0.6, 'caucasian': 0.4}, SK['m2'], cols=dict(hair=0x0c0a09, top=0xa8781c, legs=0x111113, shoes=0x111111, lips=0x8a3040),
   look=dict(sleeves='none', hair='long', volume=0.006, baggy_legs=1), gear=('long',), ethnic='asian'),
 F('yasmin', {'caucasian': 0.6, 'african': 0.4}, SK['m1'], height='max', hw=0.3, cols=dict(hair=0x1a120c, top=0x0e0e10, legs=0x0e0e10, skirt=0x0e0e10, shoes=0x0e0e0e, lips=0x8a3a3a),
   look=dict(sleeves='long', skirt='midi', bare='calf', hair='short', sole=0.03), hair2=('afro',), ethnic='mixed'),
 M('jun', {'asian': 1.0}, SK['a1'], cols=dict(hair=0x0c0b0b, top=0x2a2a2e, legs=0x111114, shoes=0xe8e8e4, outer=0x2a2a2e),
   look=dict(outer='jacket', hair='short', volume=0.01, baggy_legs=1), ethnic='asian'),
 M('kofi', AF, SK['b4'], muscle='max', cols=dict(hair=0x120d0a, top=0x2e3a22, legs=0x111114, shoes=0x111111, stubble=0x1a1210),
   look=dict(sleeves='none', hair='short', baggy_legs=1), hair2=('locs',), ethnic='black'),
 M('jerome', AF, SK['b2'], height='max', hw=0.5, cols=dict(hair=0x0c0a09, top=0x1e2a44, legs=0x1e2a44, shoes=0xeeeeec, stripe=0xeeeeec, outer=0x1e2a44, durag=0x101014, stubble=0x140e0c),
   look=dict(outer='jacket', hair='buzz', baggy_legs=1), hair2=('durag',), ethnic='black'),
 M('luis', {'caucasian': 0.7, 'african': 0.3}, SK['m2'], cols=dict(hair=0x1a120c, top=0x5a1a1e, legs=0x2a2a30, shoes=0x111111, cap=0x111113, belt=0x111111),
   look=dict(sleeves='short', hair='short', baggy_legs=1), gear=('cap',), ethnic='mixed'),
 M('tom', {'caucasian': 1.0}, SK['w1'], cols=dict(hair=0xa07a4a, top=0x3a4a5a, legs=0x2a2a30, shoes=0x4a3020, stubble=0x8a6a4a),
   look=dict(sleeves='short', hair='short', volume=0.008, baggy_legs=1), ethnic='white'),
])

# ------------------------------------------------------------------ dance clips (phase 0..1 over one bar)
def ease(x): return x * x * (3 - 2 * x)
def legs(P, drop, st, wL=0.5, stepL=0.0, stepR=0.0, spread=0.08):
    """knees bend so the hips can drop by `drop` metres with the feet flat; step lifts a foot"""
    for sd, sx, stp in (('l', 1, stepL), ('r', -1, stepR)):
        d = max(0.0, drop + (0.03 * (wL - 0.5) * (1 if sd == 'l' else -1)))
        k = math.degrees(2 * math.acos(max(-1, min(1, 1 - d / 0.9)))) + stp * 40
        h = k / 2 + stp * 18
        th, ca, ft = leg_dirs(h, k, h - k, sx, spread=spread, toe_out=0.16)
        P.d('thigh_' + sd, th); P.d('calf_' + sd, ca); P.d('foot_' + sd, ft)

def groove(st, k):
    """two-step groove: dip on every beat, weight rolls side to side over two beats, elbows bent, head nods"""
    ph = k / FR; b = ph * 4; bf = b % 1
    P = Pose(); stand_base(P, st, ph)
    a = st.get('amp', 1.0)
    dip = 0.035 * a * (0.5 + 0.5 * math.cos(bf * 2 * math.pi))      # lowest on the beat
    side = math.sin(ph * 2 * math.pi * 2)                               # left on 1, right on 2 ...
    P.hip = Vector((0.03 * side * a, 0.01, -dip - 0.005))
    legs(P, dip, st, wL=0.5 + 0.5 * side)
    P.turns.append(('pelvis', (0, 0, 1), 0.08 * side * a)); P.turns.append(('spine_02', (0, 0, 1), -0.14 * side * a))
    P.turns.append(('spine_03', (0, 1, 0), -0.05 * side * a))
    nod = 0.5 + 0.5 * math.cos(bf * 2 * math.pi)
    P.d('neck_01', D(0, -0.12 - 0.05 * nod * a, 1)); P.d('head', D(0.04 * side, -0.05 - 0.22 * nod * a, 1))
    for sd, sx, sg in (('l', 1, 1), ('r', -1, -1)):
        sw = 18 + 10 * a * math.sin(b * math.pi + (0 if sd == 'l' else math.pi))
        ua, la = arm_pose(sd, sw, 70 + 15 * nod * a, out=0.2)
        P.d('upperarm_' + sd, ua); P.d('lowerarm_' + sd, la); P.d('hand_' + sd, (la + Vector((0, 0, -0.3))).normalized())
    P.grip = {'l': 0.55, 'r': 0.55}
    return P

def bounce(st, k):
    """garage skank: step-touch on the 2-step, fists pump on 2 and 4, shoulders roll"""
    ph = k / FR; b = ph * 4; bf = b % 1; bar_half = (b // 2) % 2
    P = Pose(); stand_base(P, st, ph)
    a = st.get('amp', 1.0)
    up = abs(math.sin(bf * math.pi))                        # airborne between beats
    dip = 0.055 * a * (1 - up)
    side = math.sin(ph * 2 * math.pi * 2)
    P.hip = Vector((0.04 * side * a, 0.0, -dip + 0.012 * up * a))
    stepL = max(0.0, math.sin(b * math.pi)) * 0.35 * a; stepR = max(0.0, -math.sin(b * math.pi)) * 0.35 * a
    legs(P, dip, st, wL=0.5 + 0.5 * side, stepL=stepL, stepR=stepR)
    P.turns.append(('spine_02', (0, 0, 1), -0.2 * side * a)); P.turns.append(('pelvis', (0, 0, 1), 0.1 * side * a))
    P.d('neck_01', D(0, -0.14, 1)); P.d('head', D(0.05 * side, -0.08 - 0.25 * (1 - up) * a, 1))
    pump = 0.5 + 0.5 * math.cos((b - 1) * math.pi)       # peaks on beats 2 and 4
    for sd, sx in (('l', 1), ('r', -1)):
        lead = (sd == 'r') == (bar_half == 0)
        if lead:
            ua = D(sx * 0.35, -0.55 - 0.3 * pump * a, -0.6 + 1.2 * pump * a); la = D(sx * 0.1, -0.3, 1.0)
        else:
            ua, la = arm_pose(sd, 25, 80, out=0.22)
        P.d('upperarm_' + sd, ua); P.d('lowerarm_' + sd, la); P.d('hand_' + sd, la)
        P.d('clavicle_' + sd, D(sx, 0.06, -0.1 + 0.08 * pump * a * (1 if lead else 0)))
    P.grip = {'l': 0.9, 'r': 0.9}
    return P

def hands(st, k):
    """drop: both hands up, waving across two beats, bouncing on every beat"""
    ph = k / FR; b = ph * 4; bf = b % 1
    P = Pose(); stand_base(P, st, ph)
    a = st.get('amp', 1.0)
    up = abs(math.sin(bf * math.pi)); dip = 0.05 * (1 - up)
    wave = math.sin(ph * 2 * math.pi * 2)
    P.hip = Vector((0.025 * wave, 0, -dip + 0.02 * up * a))
    legs(P, dip, st, wL=0.5 + 0.3 * wave)
    P.d('spine_03', D(0.05 * wave, 0.06, 1)); P.d('neck_01', D(0, 0.02, 1)); P.d('head', D(0.08 * wave, -0.02 + 0.12 * up, 1))
    for sd, sx in (('l', 1), ('r', -1)):
        ua = D(sx * 0.3 + 0.35 * wave, -0.15, 1.0); la = D(sx * 0.15 + 0.55 * wave, -0.1, 1.0)
        P.d('clavicle_' + sd, D(sx, 0.04, 0.25)); P.d('upperarm_' + sd, ua); P.d('lowerarm_' + sd, la); P.d('hand_' + sd, (la + Vector((0.3 * wave, 0, 0.2))).normalized())
    P.grip = {'l': 0.1 + 0.4 * (st.get('fist', 0)), 'r': 0.1 + 0.4 * (st.get('fist', 0))}
    return P

def idle(st, k):
    """standing on the edge: drink in one hand at the chest, half-time sway, small nod"""
    ph = k / FR; b = ph * 4; bf = b % 1
    P = Pose(); stand_base(P, st, ph)
    sway = math.sin(ph * 2 * math.pi)
    nod = 0.5 + 0.5 * math.cos(bf * 2 * math.pi)
    P.hip = Vector((0.02 * sway, 0, -0.008 - 0.006 * nod))
    legs(P, 0.008 + 0.006 * nod, st, wL=0.5 + 0.4 * sway)
    P.d('head', D(0.03 * sway, -0.06 - 0.08 * nod, 1)); P.turns.append(('head', (0, 0, 1), 0.2 * math.sin(ph * 2 * math.pi * 0.5 + 1)))
    P.d('upperarm_r', D(-0.2, -0.2, -1)); P.d('lowerarm_r', D(0.35, -0.7, 0.62)); P.d('hand_r', D(0.3, -0.6, 0.6)); P.grip['r'] = 0.75
    ua, la = arm_pose('l', 6 + 4 * sway, 14, out=0.14); P.d('upperarm_l', ua); P.d('lowerarm_l', la); P.d('hand_l', la)
    return P


def sway(st, k):
    """late-night sway: weight shifts over two beats, shoulders roll, arms loose, eyes half closed"""
    ph = k / FR; b = ph * 4; bf = b % 1
    P = Pose(); stand_base(P, st, ph)
    a = st.get('amp', 1.0)
    side = math.sin(ph * 2 * math.pi * 2); nod = 0.5 + 0.5 * math.cos(bf * 2 * math.pi)
    P.hip = Vector((0.045 * side * a, 0, -0.015 - 0.012 * nod))
    legs(P, 0.015 + 0.012 * nod, st, wL=0.5 + 0.6 * side)
    P.turns.append(('spine_02', (0, 1, 0), 0.08 * side * a)); P.turns.append(('spine_03', (0, 0, 1), -0.1 * side * a))
    P.d('head', D(0.06 * side, -0.1 - 0.1 * nod, 1))
    for sd, sx in (('l', 1), ('r', -1)):
        roll = 0.5 + 0.5 * math.sin(ph * 2 * math.pi * 2 + (0 if sd == 'l' else math.pi))
        ua, la = arm_pose(sd, 10 + 12 * roll * a, 35 + 25 * roll, out=0.16)
        P.d('upperarm_' + sd, ua); P.d('lowerarm_' + sd, la); P.d('hand_' + sd, la)
        P.d('clavicle_' + sd, D(sx, 0.05, -0.12 + 0.1 * roll))
    P.grip = {'l': 0.4, 'r': 0.4}
    return P

def shuffle(st, k):
    """garage two-step shuffle: feet cross and kick on the off-beats, elbows driving, chest pops on 2 and 4"""
    ph = k / FR; b = ph * 4; bf = b % 1
    P = Pose(); stand_base(P, st, ph)
    a = st.get('amp', 1.0)
    side = math.sin(b * math.pi)                           # changes every beat
    dip = 0.045 * a * (0.5 + 0.5 * math.cos(bf * 2 * math.pi))
    P.hip = Vector((0.05 * side * a, 0.01, -dip))
    legs(P, dip, st, wL=0.5 + 0.5 * side, stepL=max(0.0, -side) * 0.45 * a, stepR=max(0.0, side) * 0.45 * a, spread=0.05)
    pop = max(0.0, math.cos((b - 1) * math.pi)) ** 3
    P.turns.append(('spine_02', (0, 0, 1), 0.22 * side * a)); P.d('spine_03', D(0, 0.04 * pop, 1))
    P.d('head', D(-0.04 * side, -0.06 - 0.18 * (1 - bf) * a, 1))
    for sd, sx in (('l', 1), ('r', -1)):
        drive = math.sin(b * math.pi + (0 if sd == 'l' else math.pi))
        ua, la = arm_pose(sd, 12 + 18 * drive * a, 72, out=0.26)
        P.d('upperarm_' + sd, ua); P.d('lowerarm_' + sd, la); P.d('hand_' + sd, la)
    P.grip = {'l': 0.85, 'r': 0.85}
    return P

def point(st, k):
    """one hand up in the air, pumping on the beat (garage 'gun fingers'), the other at the chest"""
    ph = k / FR; b = ph * 4; bf = b % 1
    P = Pose(); stand_base(P, st, ph)
    a = st.get('amp', 1.0)
    up = abs(math.sin(bf * math.pi)); dip = 0.045 * (1 - up)
    side = math.sin(ph * 2 * math.pi * 2)
    P.hip = Vector((0.03 * side, 0, -dip + 0.01 * up))
    legs(P, dip, st, wL=0.5 + 0.4 * side)
    pump = 0.5 + 0.5 * math.cos(bf * 2 * math.pi)
    P.d('head', D(0.03 * side, -0.02 - 0.15 * pump, 1)); P.d('spine_03', D(-0.03, 0.04, 1))
    P.d('clavicle_r', D(-1, 0.04, 0.3)); P.d('upperarm_r', D(-0.25, -0.35 + 0.1 * pump, 1.0)); P.d('lowerarm_r', D(-0.08, -0.4 - 0.25 * pump * a, 1.0)); P.d('hand_r', D(-0.05, -0.7, 0.7))
    ua, la = arm_pose('l', 25, 95, out=0.25); P.d('upperarm_l', ua); P.d('lowerarm_l', la); P.d('hand_l', la)
    P.grip = {'l': 0.8, 'r': 0.95}
    return P

CLIPS = [('idle', idle), ('groove', groove), ('bounce', bounce), ('hands', hands), ('sway', sway), ('shuffle', shuffle), ('point', point)]

# ------------------------------------------------------------------ export helpers
C = Matrix(((1, 0, 0, 0), (0, 0, 1, 0), (0, -1, 0, 0), (0, 0, 0, 1)))   # blender z-up -> three y-up
CI = C.inverted()
def vt(v): return (v.x, v.z, -v.y)

def bone_map(arm):
    """every bone -> nearest ancestor among the 22 main bones (fingers fold into the hand)"""
    out = {}
    for b in arm.data.bones:
        x = b
        while x and x.name not in BONES: x = x.parent
        out[b.name] = BONES.index(x.name) if x else 0
    return out

def mesh_data(ob, arm):
    bm = bone_map(arm)
    me = ob.data
    me.calc_loop_triangles()
    vg = {g.index: g.name for g in ob.vertex_groups}
    ncol = [[0.0, 0.0, 0.0, 0] for _ in me.vertices]
    col = me.color_attributes['Col']
    for li, loop in enumerate(me.loops):
        c = col.data[li].color; n = ncol[loop.vertex_index]
        n[0] += c[0]; n[1] += c[1]; n[2] += c[2]; n[3] += 1
    pos, nrm, cols, si, sw = [], [], [], [], []
    for v in me.vertices:
        pos += vt(v.co); nrm += vt(v.normal)
        n = ncol[v.index]; k = max(1, n[3])
        # linear -> sRGB bytes (the game converts back)
        def s(x): x = max(0.0, x / k); return int(round(255 * (x * 12.92 if x <= 0.0031308 else 1.055 * x ** (1 / 2.4) - 0.055)))
        cols += [min(255, s(n[0])), min(255, s(n[1])), min(255, s(n[2]))]
        acc = {}
        for g in v.groups:
            nm = vg.get(g.group)
            if nm is None or nm not in bm or g.weight <= 0: continue
            acc[bm[nm]] = acc.get(bm[nm], 0) + g.weight
        top = sorted(acc.items(), key=lambda kv: -kv[1])[:4]
        if not top: top = [(0, 1.0)]
        tot = sum(w for _, w in top)
        ws = [int(round(255 * w / tot)) for _, w in top]
        ws[0] += 255 - sum(ws)
        idx = [i for i, _ in top]
        while len(idx) < 4: idx.append(0); ws.append(0)
        si += idx; sw += ws
    tri = []
    for t in me.loop_triangles: tri += [t.vertices[0], t.vertices[1], t.vertices[2]]
    return pos, nrm, cols, si, sw, tri

def clip_mats(arm, st, palms, fn):
    out = []
    rest_inv = {bn: arm.data.bones[bn].matrix_local.inverted() for bn in BONES}
    for k in range(FR):
        apply_pose(arm, fn(st, k), palms)
        for bn in BONES:
            m = C @ (arm.pose.bones[bn].matrix @ rest_inv[bn]) @ CI
            for r in range(3):
                out += [m[r][0], m[r][1], m[r][2], m[r][3]]
    for pb in arm.pose.bones: pb.rotation_quaternion = (1, 0, 0, 0); pb.location = (0, 0, 0)
    return out

def finish(arm, ob, target_tris=3800):
    if ob.data.shape_keys: ob.shape_key_clear()
    for md in list(ob.modifiers):
        if md.type == 'ARMATURE': ob.modifiers.remove(md)
    nt = mp.tris(ob)
    if nt > target_tris:
        md = ob.modifiers.new('dec', 'DECIMATE'); md.ratio = target_tris / nt
        bpy.ops.object.select_all(action='DESELECT'); ob.select_set(True); bpy.context.view_layer.objects.active = ob
        bpy.ops.object.modifier_apply(modifier='dec')
    mo = ob.modifiers.new('arm', 'ARMATURE'); mo.object = arm
    return mp.tris(ob)

if __name__ == '__main__':
    mp.reset()
    only = None
    if '--only' in sys.argv: only = sys.argv[sys.argv.index('--only') + 1].split(',')
    render = '--render' in sys.argv
    bodies = []; blob = bytearray(); manifest = dict(frames=FR, bones=BONES, clips=[c[0] for c in CLIPS], bodies=[])
    def put(arr, fmt):
        off = len(blob); blob.extend(struct.pack('<%d%s' % (len(arr), fmt), *arr));
        while len(blob) % 4: blob.append(0)
        return [off, len(arr)]
    for i, (nm, sp) in enumerate(CAST.items()):
        if only and nm not in only: continue
        random.seed(hash(nm) & 0xffff)
        arm, ob, p = mp.build(nm, sp)
        palms = {sd: rest_palm(arm, sd) for sd in ('l', 'r')}
        nt = finish(arm, ob)
        st = dict(amp=0.85 + 0.3 * random.random(), fist=random.random() < 0.5)
        bodies.append((nm, sp, arm, ob, palms, st))
        ob.hide_render = True; arm.hide_render = True    # keep it out of the next body's AO bake
        if render: continue
        pos, nrm, cols, si, sw, tri = mesh_data(ob, arm)
        ent = dict(name=nm, gender=sp['gender'], ethnic=sp['ethnic'], verts=len(pos) // 3, tris=len(tri) // 3,
                   height=round(p.top, 3),
                   pos=put(pos, 'f'), nrm=put([int(max(-127, min(127, round(x * 127)))) for x in nrm], 'b'),
                   col=put(cols, 'B'), si=put(si, 'B'), sw=put(sw, 'B'), idx=put(tri, 'H'), clips={})
        for cn, fn in CLIPS:
            ent['clips'][cn] = put(clip_mats(arm, st, palms, fn), 'f')
        manifest['bodies'].append(ent)
        print('body', nm, ent['verts'], 'verts', ent['tris'], 'tris', flush=True)
    if render:
        clip = sys.argv[sys.argv.index('--render') + 1]; frame = int(sys.argv[sys.argv.index('--render') + 2])
        fn = dict(CLIPS)[clip]
        sc = bpy.context.scene; sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'; sc.cycles.samples = 24
        mt = bpy.data.materials.new('people'); mt.use_nodes = True
        bsdf = mt.node_tree.nodes['Principled BSDF']
        vc = mt.node_tree.nodes.new('ShaderNodeVertexColor'); vc.layer_name = 'Col'
        mt.node_tree.links.new(vc.outputs['Color'], bsdf.inputs['Base Color']); bsdf.inputs['Roughness'].default_value = 0.55
        n = len(bodies)
        for j, (nm, sp, arm, ob, palms, st) in enumerate(bodies):
            ob.hide_render = False; arm.hide_render = False
            ob.data.materials.clear(); ob.data.materials.append(mt)
            arm.location = ((j % 8 - 3.5) * 0.72, (j // 8) * 1.4, 0)
            apply_pose(arm, fn(st, frame), palms)
        sc.render.resolution_x, sc.render.resolution_y = 1800, 1100
        cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); sc.collection.objects.link(cam); sc.camera = cam
        cam.location = (0, -7.2, 1.7); cam.rotation_euler = (math.radians(86), 0, 0); cam.data.lens = 32
        for loc, e, col in (((2, -4, 4), 1400, (1, 0.9, 0.85)), ((-4, -2, 2.5), 500, (0.6, 0.7, 1)), ((0, 5, 4), 1600, (1, 0.3, 0.4))):
            l = bpy.data.objects.new('l', bpy.data.lights.new('l', 'AREA')); l.data.energy = e; l.data.size = 2.5; l.data.color = col; sc.collection.objects.link(l); l.location = loc
            l.rotation_euler = (Vector((0, 0.7, 1.0)) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
        w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[1].default_value = 0.15
        sc.render.filepath = '/tmp/ffc/lineup_%s_%d.png' % (clip, frame); bpy.ops.render.render(write_still=True)
        print('rendered', sc.render.filepath)
    else:
        out = os.path.join(ROOT, 'public', 'crowd'); os.makedirs(out, exist_ok=True)
        open(os.path.join(out, 'crowd.bin'), 'wb').write(blob)
        json.dump(manifest, open(os.path.join(out, 'crowd.json'), 'w'))
        print('wrote', len(blob), 'bytes', flush=True)

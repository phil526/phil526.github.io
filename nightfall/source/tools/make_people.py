# Neo Tokyo street people for NIGHTFALL: ordinary people and cyber humans going about their business.
# Bodies are the MakeHuman base mesh with real proportions from the macro targets (CC0 assets from
# makehumancommunity/mpfb2: base.obj, macro targets, the game_engine rig + weights; the GPL code is not used).
# Each person gets painted face detail (brows, lips, eye sockets, stubble), eyes, hair, layered clothes
# grown out of the tight helper (shirts, jackets, coats, hoodies, skirts from the skirt helper), rigid
# accessories on the bones (umbrella hands, hoods, caps, headphones, visors, backpacks) and, for the
# cyber humans, chrome limbs, face plates, glowing implants and LED lines.
# Vertex colours carry the paint; UV.x = glow (LEDs, visors, implants), UV.y = metal (chrome parts).
# Every rig gets procedural clips (walk, walkPhone, walkUmbrella, walkCarry, run, idle, phone, talk,
# smoke, lean, cook, lookUp). Output: models/people.glb.
# Run: /tmp/bvenv/bin/python tools/make_people.py [--render name clip frame]
#   needs: pip install bpy (5.x) and a sparse clone of mpfb2 at /tmp/ext/mpfb2 (src/mpfb/data/{3dobjs,targets/macrodetails,rigs/standard})
import sys, os, math, gzip, json, random
import bpy, bmesh
from mathutils import Vector, Matrix, Quaternion

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
MH = os.environ.get('MPFB_DATA', '/tmp/ext/mpfb2/src/mpfb/data')
S = 0.1   # MakeHuman units are decimetres
FPS = 24

def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.context.scene.render.fps = FPS

def hexcol(h, k=1.0):
    def ch(v):
        v = v / 255.0
        v = v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4
        return min(1.0, v * k)
    return (ch((h >> 16) & 255), ch((h >> 8) & 255), ch(h & 255), 1.0)

def mix(a, b, t): return tuple(a[i] * (1 - t) + b[i] * t for i in range(3)) + (1.0,)
def scale(a, k): return (a[0] * k, a[1] * k, a[2] * k, 1.0)

EXACT_COLOUR = False

# ------------------------------------------------------------------ MakeHuman data
OBJ_V, OBJ_G = [], {}
def load_obj():
    cur = None
    for ln in open(MH + '/3dobjs/base.obj'):
        if ln.startswith('v '): OBJ_V.append([float(t) for t in ln.split()[1:4]])
        elif ln.startswith('g '): cur = ln.split()[1]
        elif ln.startswith('f '): OBJ_G.setdefault(cur, []).append([int(t.split('/')[0]) - 1 for t in ln.split()[1:]])
load_obj()
_tcache = {}
def target(name):
    if name not in _tcache:
        d = []
        with gzip.open(MH + '/targets/macrodetails/' + name + '.target.gz', 'rt') as f:
            for ln in f:
                if not ln.strip() or ln.startswith('#'): continue
                p = ln.split(); d.append((int(p[0]), float(p[1]), float(p[2]), float(p[3])))
        _tcache[name] = d
    return _tcache[name]
def apply_target(vs, name, w):
    if w == 0: return
    for i, x, y, z in target(name): vs[i][0] += x * w; vs[i][1] += y * w; vs[i][2] += z * w

def body(spec):
    vs = [list(v) for v in OBJ_V]
    g = spec['gender']; age = spec.get('age', 'young')
    for race, rw in spec['race'].items(): apply_target(vs, f'{race}-{g}-{age}', rw)
    m = spec.get('muscle', 'average'); wt = spec.get('weight', 'average')
    apply_target(vs, f'universal-{g}-{age}-{m}muscle-{wt}weight', 1.0)
    if spec.get('height') and age == 'young':
        apply_target(vs, f'height/{g}-young-{m}muscle-{wt}weight-{spec["height"]}height', spec.get('hw', 0.6))
    return vs

def to_b(v): return Vector((v[0] * S, -v[2] * S, v[1] * S + 0.845))   # obj y-up facing +z -> Blender z-up facing -y

RIG = json.load(open(MH + '/rigs/standard/rig.game_engine.json'))
WTS = json.load(open(MH + '/rigs/standard/weights.game_engine.json'))['weights']
VW = {}
for _b, _lst in WTS.items():
    for _i, _w in _lst: VW.setdefault(_i, {})[_b] = _w
HANDS = ('hand_', 'thumb', 'index', 'middle', 'ring', 'pinky')

def region(i):
    wd = VW.get(i)
    if not wd: return 'torso'
    top = max(wd.items(), key=lambda kv: kv[1])[0]
    if top == 'head': return 'head'
    if top == 'neck_01': return 'neck'
    if any(top.startswith(h) for h in HANDS): return 'hand'
    if top.startswith('foot') or top.startswith('ball'): return 'foot'
    if top.startswith('calf'): return 'calf'
    if top.startswith('thigh') or top == 'pelvis': return 'leg'
    if top.startswith('lowerarm'): return 'forearm'
    if top.startswith('upperarm'): return 'arm'
    return 'torso'
REG = {i: region(i) for i in range(len(OBJ_V))}
def freg(f):
    rs = [REG[i] for i in f]; return max(set(rs), key=rs.count), rs

# ------------------------------------------------------------------ person builder
class Person:
    def __init__(self, name, spec):
        self.name, self.spec = name, spec
        vs = body(spec)
        self.P = [to_b(v) for v in vs]
        self.bm = bmesh.new()
        # Byte colours come out far darker than they were mixed; the street crowd was tuned to that, the troops use exact ones.
        self.col = (self.bm.loops.layers.float_color if EXACT_COLOUR else self.bm.loops.layers.color).new('Col')
        self.uv = self.bm.loops.layers.uv.new('UVMap')
        self.vmap = {}
        self.keep = set()      # bmesh verts protected from decimation (face, hands)
        self.gear = []
        P = self.P
        def cube(n):
            idx = sorted({i for f in OBJ_G.get(n, []) for i in f})
            return sum((P[i] for i in idx), Vector()) / len(idx)
        self.cube = cube
        self.El, self.Er = cube('joint-l-eye'), cube('joint-r-eye')
        self.M = (self.El + self.Er) / 2
        self.top = max(P[i].z for f in OBJ_G['body'] for i in f)
        nrm = {}
        for grp in ('helper-tights', 'helper-skirt', 'helper-hair', 'body'):
            for f in OBJ_G[grp]:
                a, b, c = P[f[0]], P[f[1]], P[f[2]]; n = (b - a).cross(c - a)
                for i in f: nrm.setdefault(grp, {}); nrm[grp][i] = nrm[grp].get(i, Vector()) + n
        self.N = {g: {i: v.normalized() for i, v in d.items()} for g, d in nrm.items()}

    def vert(self, i, off):
        key = (i, round(off.x, 4), round(off.y, 4), round(off.z, 4))
        if key not in self.vmap: self.vmap[key] = (self.bm.verts.new(self.P[i] + off), i)
        return self.vmap[key][0]

    def face(self, idx, col, grp=None, push=0.0, glow=0.0, metal=0.0, keep=False, offfn=None):
        """add a face from base vertex indices; col is an rgba tuple or a fn(centroid)->(rgba, glow, metal)"""
        offs = []
        for i in idx:
            o = Vector()
            if push and grp: o = self.N[grp].get(i, Vector()) * push
            if offfn: o = o + offfn(i)
            offs.append(o)
        vv = [self.vert(i, o) for i, o in zip(idx, offs)]
        if len(set(vv)) < 3: return
        try: f = self.bm.faces.new(vv)
        except ValueError: return
        if callable(col):
            c = sum((self.P[i] for i in idx), Vector()) / len(idx)
            col, glow, metal = col(c)
        for l in f.loops: l[self.col] = col; l[self.uv].uv = (glow, metal)
        if not keep: self.keep.update(vv)

    def centroid(self, f): return sum((self.P[i] for i in f), Vector()) / len(f)

    def piece(self, fn, col, loc, scale=(1, 1, 1), rot=(0, 0, 0), bone='head', glow=0.0, metal=0.0, weights=None):
        b2 = bmesh.new(); fn(b2)
        m2 = bpy.data.meshes.new('g'); b2.to_mesh(m2); b2.free()
        o2 = bpy.data.objects.new('g', m2); bpy.context.scene.collection.objects.link(o2)
        o2.location = loc; o2.scale = scale; o2.rotation_euler = rot
        ca = m2.color_attributes.new('Col', 'FLOAT_COLOR', 'CORNER')
        cols = col if isinstance(col, list) else None
        for k, d in enumerate(ca.data): d.color = col if not cols else cols[k % len(cols)]
        uvl = m2.uv_layers.new(name='UVMap')
        for d in uvl.data: d.uv = (glow, metal)
        if weights:
            for bn, w in weights.items():
                vg = o2.vertex_groups.new(name=bn); vg.add(list(range(len(m2.vertices))), w, 'REPLACE')
        else:
            vg = o2.vertex_groups.new(name=bone); vg.add(list(range(len(m2.vertices))), 1.0, 'REPLACE')
        self.gear.append(o2)
        return o2

    def tube(self, pts, r, col, bone, glow=0.0, metal=0.0, seg=6):
        """a bent tube through world points, weighted to one bone"""
        def fn(b):
            rings = []
            for k, p in enumerate(pts):
                p = Vector(p)
                d = (Vector(pts[min(k + 1, len(pts) - 1)]) - Vector(pts[max(k - 1, 0)])).normalized()
                u = d.orthogonal().normalized(); v = d.cross(u)
                rings.append([b.verts.new(p + (u * math.cos(a) + v * math.sin(a)) * r) for a in [2 * math.pi * j / seg for j in range(seg)]])
            for k in range(len(rings) - 1):
                for j in range(seg):
                    b.faces.new((rings[k][j], rings[k][(j + 1) % seg], rings[k + 1][(j + 1) % seg], rings[k + 1][j]))
        return self.piece(fn, col, (0, 0, 0), bone=bone, glow=glow, metal=metal)

# ------------------------------------------------------------------ painting
def skin_face_colour(p, spec, C):
    """face detail painted into the full-resolution face by position relative to the eyes: brows with hair-like
    breaks, lash lines and lid creases, eye sockets, nostrils, lips with a lighter lower lip, cheek and nose warmth,
    stubble, age lines, freckles, make-up; plus a faint per-face tone jitter so skin never reads as plastic"""
    skin = hexcol(C['skin']); M = p.M; ey = M.y
    lips = hexcol(C.get('lips', 0)) if C.get('lips') else mix(skin, hexcol(0x9a4a48), 0.45)
    brow = hexcol(C.get('brow', C.get('hair', 0x201812)))
    warm = mix(skin, hexcol(0xc0504a), 0.5)
    lash = mix(brow, hexcol(0x050505), 0.6)
    shadow = hexcol(C['eyeshadow']) if C.get('eyeshadow') else None
    rnd = random.Random(hash(p.name) & 0xffff)
    def h(c): return ((int(c.x * 3000) * 73856093) ^ (int(c.y * 3000) * 19349663) ^ (int(c.z * 3000) * 83492791)) % 1000 / 1000.0
    def fn(c):
        dx, dz, dy = c.x - M.x, c.z - M.z, c.y - ey
        ax = abs(dx); front = dy < 0.035
        col = scale(skin, 0.97 + 0.06 * h(c)); glow = 0.0; metal = 0.0
        E = p.El if dx > 0 else p.Er; o = c - E; de = o.length
        if front:
            # sockets, lid crease, lash line, lower lid
            if de < 0.024: col = scale(col, 0.84 + 0.16 * min(1, de / 0.024))
            if 0.0115 < de < 0.0165 and o.z > 0.002 and o.y < 0.004: col = mix(col, lash, 0.85)
            if 0.018 < de < 0.021 and o.z > 0.006 and o.y < 0.008: col = scale(col, 0.86)
            if 0.0115 < de < 0.0145 and o.z < -0.004 and o.y < 0.0: col = scale(col, 0.88)
            if shadow and 0.012 < de < 0.022 and o.z > 0.004: col = mix(col, shadow, 0.45)
            # nose: bridge and tip catch light, nostrils dark, warmth at the tip and wings
            if ax < 0.008 and -0.042 < dz < 0.0: col = scale(col, 1.06)
            if 0.005 < ax < 0.013 and -0.054 < dz < -0.044 and dy < -0.02: col = scale(col, 0.45)
            if ax < 0.022 and -0.05 < dz < -0.03 and dy < -0.03: col = mix(col, warm, 0.18)
            # cheeks
            if 0.03 < ax < 0.06 and -0.055 < dz < -0.02: col = mix(col, warm, 0.1 + (0.12 if spec.get('gender') == 'female' else 0.0))
        # brows with breaks so they read as hair
        arch = 0.023 + 0.006 * max(0.0, 1 - ((ax - 0.03) / 0.026) ** 2)
        if front and 0.012 < ax < 0.054 and abs(dz - arch) < 0.0042 + 0.0012 * (ax < 0.026):
            col = mix(col, brow, 0.5 + 0.3 * h(c))
        # lips: darker upper lip, lighter lower lip, dark parting line, philtrum
        lw = 0.024 - 6 * max(0.0, abs(dz + 0.066) - 0.003)
        if front and ax < lw and -0.075 < dz < -0.057:
            col = scale(lips, 0.9) if dz > -0.0625 else mix(lips, hexcol(0xffffff), 0.08)
            if abs(dz + 0.0625) < 0.0013: col = scale(lips, 0.42)
        if front and ax < 0.005 and -0.057 < dz < -0.048: col = scale(col, 0.93)
        # stubble / beard shadow
        if C.get('stubble') and front and dz < -0.052 and not (ax < lw + 0.002 and -0.076 < dz < -0.056):
            if dz > -0.125 and ax < 0.075: col = mix(col, hexcol(C['stubble']), 0.22 + 0.1 * h(c))
        # ageing: bags, nasolabial folds, forehead lines
        if spec.get('age') == 'old' and front:
            if 0.012 < ax < 0.05 and -0.03 < dz < -0.016: col = scale(col, 0.86)
            if abs(ax - (0.026 + (-0.03 - dz) * 0.3)) < 0.003 and -0.07 < dz < -0.03: col = scale(col, 0.84)
            if ax < 0.045 and dz > 0.045 and (dz * 1000) % 9 < 1.2: col = scale(col, 0.9)
        if spec.get('freckles') and front and ax < 0.06 and -0.06 < dz < 0.0 and h(c) > 0.86: col = scale(col, 0.78)
        for fx in spec.get('facefx', ()):
            r = fx(p, c, dx, dz, dy, ax, front)
            if r: col, glow, metal = r
        return col, glow, metal
    return fn

def hair_mask(p, c, style):
    """True if a scalp/neck point is under hair for this style"""
    dz, dy, ax = c.z - p.M.z, c.y - p.M.y, abs(c.x - p.M.x)
    if style in (None, 'bald'): return False
    if style == 'buzz': return dz > 0.055 or (dy > 0.06 and dz > -0.035)
    if style == 'mohawk': return ax < 0.022 and (dz > 0.04 or dy > 0.05)
    base = dz > 0.045 + 0.012 * max(0, ax - 0.05) / 0.03 or (dy > 0.07 and dz > -0.06) or (ax > 0.067 and dz > 0.0 and dy > -0.02)
    if style in ('long', 'bob', 'ponytail', 'bun'): base = base or (dy > 0.05 and dz > -0.11)
    return base

# ------------------------------------------------------------------ clothing layers
def dress(p):
    spec = p.spec; C = spec['cols']; L = spec['look']
    P = p.P
    eye_z = p.M.z
    pelvis_z = p.cube('joint-pelvis').z
    knee_z = p.cube('joint-l-knee').z
    side = lambda c: 'l' if c.x > 0 else 'r'
    chrome = set(spec.get('chrome', ()))   # e.g. {'arm_l', 'hand_r', 'calf_l'}
    # -------- skin parts of the body (head, neck, hands, bare arms / legs)
    face_fn = skin_face_colour(p, spec, C)
    sleeves = L.get('sleeves', 'long')      # long, short, none
    bare_leg = L.get('bare', None)          # None, 'calf' (skirt / shorts), 'all'
    hairstyle = L.get('hair')
    hairc = hexcol(C.get('hair', 0x15110e))
    for f in OBJ_G['body']:
        r, rs = freg(f); c = p.centroid(f); sd = side(c)
        part = None
        if all(x in ('head', 'neck') for x in rs):
            if hairstyle and hair_mask(p, c, hairstyle):
                p.face(f, scale(hairc, 0.85 + 0.3 * random.random()), keep=True, grp='body', push=0.007 if hairstyle == 'short' else 0.002); continue
            if r == 'neck' and L.get('collar'): continue
            p.face(f, face_fn, keep=not (c.y < p.M.y + 0.03 and p.M.z - 0.14 < c.z < p.M.z + 0.07 and abs(c.x) < 0.075)); continue
        if r == 'hand': part = 'hand_' + sd
        elif r in ('arm', 'forearm'): part = 'arm_' + sd
        elif r == 'calf' or r == 'foot': part = 'calf_' + sd
        if part and part in chrome or (r == 'hand' and 'arm_' + sd in chrome):
            p.face(f, chrome_fn(p, sd, r), keep=(r == 'hand'), push=0.004, grp='body'); continue
        if r == 'hand' and not C.get('glove'):
            p.face(f, hexcol(C['skin']), keep=True); continue
        if r == 'hand' and C.get('glove'):
            p.face(f, hexcol(C['glove']), push=0.003, grp='body', keep=True); continue
        if r in ('arm', 'forearm') and (sleeves == 'none' or (sleeves == 'short' and r == 'forearm') or (sleeves == 'short' and r == 'arm' and c.z < p.cube('joint-l-shoulder').z - 0.14)):
            tat = spec.get('tattoo')
            if tat and sd == tat[0]: p.face(f, tat[1](p, sd)); continue
            p.face(f, hexcol(C['skin'])); continue
        if bare_leg and r in ('calf',) or (bare_leg == 'all' and r == 'leg' and c.z < pelvis_z - 0.16):
            p.face(f, hexcol(C.get('nylon', C['skin']))); continue
    # -------- the tight helper becomes the base layer: shirt/top on the torso and arms, trousers on the legs
    tf = OBJ_G['helper-tights']
    shoulder_z = p.cube('joint-l-shoulder').z
    for f in tf:
        r, rs = freg(f); c = p.centroid(f); sd = side(c)
        if r in ('head', 'hand'): continue
        if r in ('arm', 'forearm') and ('arm_' + sd in chrome): continue
        if r in ('calf', 'foot') and ('calf_' + sd in chrome) and r != 'foot': continue
        if r == 'foot':
            p.face(f, hexcol(C['shoes']), grp='helper-tights', push=0.018 + L.get('sole', 0.0)); continue
        if r in ('leg', 'calf'):
            if bare_leg == 'calf' and r == 'calf': continue
            if bare_leg == 'all' and c.z < pelvis_z - 0.16: continue
            col = hexcol(C['legs'])
            if r == 'calf' and C.get('boots') and c.z < knee_z - 0.14: col = hexcol(C['boots'])
            if C.get('stripe') and abs(c.z - (knee_z - 0.12)) < 0.018: col = hexcol(C['stripe'])
            if abs(c.z - (pelvis_z + 0.065)) < 0.018 and C.get('belt'): col = hexcol(C['belt'])
            if L.get('cargo') and r == 'leg' and abs(c.z - (pelvis_z - 0.3)) < 0.06 and abs(abs(c.x) - 0.15) < 0.04: col = scale(col, 0.75)
            p.face(f, col, grp='helper-tights', push=0.014 + (0.008 if L.get('baggy_legs') else 0)); continue
        if r == 'neck':
            if L.get('collar'): p.face(f, hexcol(C.get('collar', C['top'])), grp='helper-tights', push=0.016)
            continue
        if r in ('arm', 'forearm'):
            if sleeves == 'none': continue
            if sleeves == 'short' and (r == 'forearm' or c.z < shoulder_z - 0.14): continue
        if L.get('outer') in ('suit', 'coat', 'hoodie', 'jacket', 'cardigan', 'poncho') and r in ('torso', 'arm', 'forearm') and not (L.get('cropped') and c.z < pelvis_z + 0.14):
            continue          # hidden under the outer layer
        col = hexcol(C['top'])
        top_fx = spec.get('topfx')
        if top_fx:
            r2 = top_fx(p, c, r)
            if r2:
                p.face(f, r2[0], grp='helper-tights', push=0.011, glow=r2[1], metal=r2[2]); continue
        if abs(c.z - (pelvis_z + 0.065)) < 0.016 and C.get('belt') and r == 'torso': col = hexcol(C['belt'])
        p.face(f, col, grp='helper-tights', push=0.011)
    # -------- outer layer: jacket / coat / hoodie / apron (torso and arms pushed further out)
    outer = L.get('outer')
    if outer:
        oc = hexcol(C['outer']); push = {'suit': 0.024, 'coat': 0.032, 'hoodie': 0.034, 'jacket': 0.028, 'cardigan': 0.024, 'vest': 0.03, 'apron': 0.036, 'poncho': 0.04}[outer]
        sp3 = p.cube('joint-spine-3')
        for f in tf:
            r, rs = freg(f); c = p.centroid(f); sd = side(c)
            if r not in ('torso', 'arm', 'forearm', 'neck'): continue
            if r in ('arm', 'forearm') and ('arm_' + sd in chrome): continue
            if outer in ('vest', 'apron') and r != 'torso': continue
            if outer == 'apron' and (c.y > sp3.y - 0.02 or c.z > sp3.z + 0.08): continue
            if r == 'neck' and outer not in ('coat', 'hoodie', 'jacket'): continue
            if outer == 'jacket' and L.get('cropped') and c.z < pelvis_z + 0.12: continue
            col = oc
            front = c.y < sp3.y - 0.02
            if outer == 'suit' and front and r == 'torso':
                # open front: shirt and tie in a V down the chest
                w = 0.008 + max(0.0, c.z - (sp3.z - 0.02)) * 0.3
                if abs(c.x) < w and c.z > pelvis_z + 0.1:
                    col = hexcol(C['tie']) if abs(c.x) < 0.012 and c.z < sp3.z + 0.1 else hexcol(C['shirt'])
                    p.face(f, col, grp='helper-tights', push=0.013); continue
            if outer in ('coat', 'poncho', 'jacket', 'hoodie') and front and r == 'torso' and abs(c.x) < 0.006:
                col = scale(oc, 0.6)    # zip / button line
            if outer == 'hoodie' and front and r == 'torso' and abs(c.x) < 0.09 and pelvis_z + 0.04 < c.z < pelvis_z + 0.16:
                col = scale(oc, 0.82)   # front pocket
            if C.get('reflect') and (abs(c.z - (sp3.z - 0.12)) < 0.018 or (r == 'forearm' and abs(c.z - (pelvis_z + 0.05)) < 0.03)):
                p.face(f, hexcol(0xe0e6dc), grp='helper-tights', push=push + 0.002, glow=0.35); continue
            tfx = spec.get('topfx')
            if tfx:
                r2 = tfx(p, c, r)
                if r2:
                    p.face(f, r2[0], grp='helper-tights', push=push + 0.002, glow=r2[1], metal=r2[2]); continue
            if r == 'forearm' and C.get('cuff') and c.z < pelvis_z + 0.02:
                p.face(f, hexcol(C['cuff']), grp='helper-tights', push=push, glow=C.get('cuffglow', 0.0)); continue
            p.face(f, col, grp='helper-tights', push=push + (0.006 if r == 'neck' else 0))
        if outer in ('coat', 'poncho', 'apron', 'cardigan') or L.get('skirt'):
            pass
    # -------- skirt helper: coat hems, skirts, aprons
    sk = L.get('skirt')
    if sk:
        skc = hexcol(C['skirt'])
        sp3 = p.cube('joint-spine-3')
        for f in OBJ_G['helper-skirt']:
            c = p.centroid(f)
            if sk == 'mini' and c.z < pelvis_z - 0.2: continue
            if sk in ('coat', 'apron') and c.z < knee_z - 0.08: continue
            if sk == 'midi' and c.z < knee_z - 0.18: continue
            if sk == 'apron' and c.y > sp3.y - 0.0: continue
            if sk == 'coat' and not L.get('closed') and c.y < sp3.y - 0.07 and abs(c.x) < 0.012: continue   # open split at the front
            col = skc
            if sk == 'coat' and abs(c.x) < 0.02 and c.y < sp3.y: col = scale(skc, 0.7)
            if C.get('hem') and c.z < knee_z + 0.02: col = hexcol(C['hem'])
            p.face(f, col, grp='helper-skirt', push=(0.012 if sk != 'apron' else 0.03) + L.get('flare', 0))
    # -------- eyes
    for eye, E in (('helper-l-eye', p.El), ('helper-r-eye', p.Er)):
        for f in OBJ_G[eye]:
            c = p.centroid(f); d = (c - E).normalized()
            fwd = -d.y
            if fwd > 0.93:
                col = hexcol(C.get('eyeglow', C.get('iris', 0x2a1a10))); g = 1.0 if C.get('eyeglow') and (not C.get('eyeside') or side(c) == C['eyeside']) else 0.0
                if not g and C.get('eyeglow'): col = hexcol(C.get('iris', 0x2a1a10))
                if fwd > 0.985 and not g: col = hexcol(0x050505)
                p.face(f, col, glow=g, metal=0.3 if not g else 0.0)
            else: p.face(f, hexcol(0xd8d4cc, 0.85), metal=0.3)
    # -------- eyelashes
    for grp in ('helper-l-eyelashes-1', 'helper-l-eyelashes-2', 'helper-r-eyelashes-1', 'helper-r-eyelashes-2'):
        for f in OBJ_G.get(grp, []):
            p.face(f, hexcol(0x0a0806))
    # -------- hair volume from the hair helper
    if hairstyle and hairstyle not in ('bald', 'buzz', 'short'):
        for f in OBJ_G['helper-hair']:
            c = p.centroid(f)
            dz, dy = c.z - p.M.z, c.y - p.M.y
            if hairstyle == 'mohawk' and abs(c.x) > 0.02: continue
            if dy < 0.03 and dz < 0.035: continue                       # never over the face
            if hairstyle in ('short', 'bun') and dz < (-0.02 if dy > 0.05 else (0.07 if dy < 0.04 else 0.03)): continue
            if hairstyle in ('bob',) and dz < -0.1: continue
            if hairstyle in ('long', 'ponytail') and dz < (-0.3 if dy > 0.06 else -0.05): continue
            if hairstyle == 'ponytail' and dz < -0.04: continue
            p.face(f, scale(hairc, 0.9 + 0.2 * random.random()), grp='helper-hair', push=0.004 + L.get('volume', 0.0))

def chrome_fn(p, sd, r):
    spec = p.spec; C = spec['cols']
    S_ = p.cube(f'joint-{sd}-shoulder'); E_ = p.cube(f'joint-{sd}-elbow'); H_ = p.cube(f'joint-{sd}-hand')
    K_ = p.cube(f'joint-{sd}-knee'); A_ = p.cube(f'joint-{sd}-ankle')
    metal = hexcol(C.get('chrome', 0xa8b0b6)); dark = hexcol(0x1a1d22); led = hexcol(C.get('led', 0x40e8ff))
    def fn(c):
        if r in ('calf', 'foot'):
            if (c - K_).length < 0.045: return led, 1.0, 0.0
            if (c - A_).length < 0.035: return dark, 0.0, 0.6
            t = (c - K_).dot((A_ - K_).normalized())
            if abs((t % 0.07) - 0.035) < 0.004: return dark, 0.0, 0.4
            return metal, 0.0, 1.0
        for J, rad in ((E_, 0.034), (H_, 0.026)):
            if abs((c - J).length - rad * 0.9) < 0.008 and r != 'hand': return led, 1.0, 0.0
        if (c - S_).length < 0.06 and r == 'arm': return dark, 0.0, 0.7
        ax = (H_ - S_).normalized(); t = (c - S_).dot(ax)
        if r != 'hand':
            if abs((t % 0.065) - 0.032) < 0.0035: return dark, 0.0, 0.5
            # LED strip along the top of the forearm
            perp = (c - S_) - ax * t
            if r == 'forearm' and perp.z > 0.028 and abs(perp.x) < 0.012: return led, 1.0, 0.0
        if r == 'hand':
            return (dark, 0.0, 0.7) if ((c - H_).length < 0.03) else (metal, 0.0, 1.0)
        return metal, 0.0, 1.0
    return fn

# ------------------------------------------------------------------ face fx for cyber humans
def fx_cheek_lines(colhex, side_='both'):
    def fx(p, c, dx, dz, dy, ax, front):
        if not front: return None
        if side_ != 'both' and (dx > 0) != (side_ == 'l'): return None
        # three thin circuit lines from the outer eye corner down the cheek
        for k in range(3):
            x0 = 0.048 + k * 0.007
            if abs(ax - (x0 - (dz + 0.005) * 0.25)) < 0.0028 and -0.065 < dz < -0.008: return hexcol(colhex), 1.0, 0.0
        if abs(dz + 0.066) < 0.0026 and 0.048 < ax < 0.068: return hexcol(colhex), 1.0, 0.0
        return None
    return fx
def fx_temple(colhex):
    def fx(p, c, dx, dz, dy, ax, front):
        if ax > 0.062 and -0.01 < dz < 0.05 and dy > -0.02 and dy < 0.06:
            if any(abs(dz - z0) < 0.0035 for z0 in (0.0, 0.016, 0.032)) and dy < 0.04: return hexcol(colhex), 1.0, 0.0
            if abs(dy - 0.04) < 0.004: return hexcol(colhex), 1.0, 0.0
        return None
    return fx
def fx_plate(sd):
    """chrome half-face plate over one cheek and jaw"""
    def fx(p, c, dx, dz, dy, ax, front):
        if (dx > 0) != (sd == 'l'): return None
        if ax > 0.012 and -0.11 < dz < -0.012 and dy < 0.05:
            seam = abs(dz + 0.05) < 0.0025 or abs(ax - 0.04) < 0.0022
            return (hexcol(0x22262c), 0.0, 0.6) if seam else (hexcol(0x8e979e), 0.0, 1.0)
        return None
    return fx
def fx_mask(colhex, ledhex=None):
    def fx(p, c, dx, dz, dy, ax, front):
        if front and dz < -0.035 and dz > -0.115 and ax < 0.07:
            if ledhex and dz < -0.05 and ax < 0.045:
                # LED grille: a smile of lit pixels
                if (int((c.x + 1) / 0.008) + int((c.z + 1) / 0.008)) % 2 == 0 and abs(dz + 0.075 + (ax ** 2) * 6) < 0.009:
                    return hexcol(ledhex), 1.0, 0.0
            return hexcol(colhex), 0.0, 0.0
        return None
    return fx
def tattoo_lines(colhex):
    def make(p, sd):
        S_ = p.cube(f'joint-{sd}-shoulder'); H_ = p.cube(f'joint-{sd}-hand'); ax = (H_ - S_).normalized()
        skin = hexcol(p.spec['cols']['skin'])
        def fn(c):
            t = (c - S_).dot(ax); perp = (c - S_) - ax * t
            ang = math.atan2(perp.y, perp.x)
            if abs(((ang * 3 + t * 40) % 1.6) - 0.8) < 0.07: return hexcol(colhex), 1.0, 0.0
            return skin, 0.0, 0.0
        return fn
    return make
def top_led_seams(colhex):
    def fx(p, c, r):
        sp3 = p.cube('joint-spine-3')
        if r == 'torso' and abs(abs(c.x) - 0.11) < 0.007 and c.y < sp3.y and c.z > p.cube('joint-pelvis').z + 0.05:
            return hexcol(colhex), 1.0, 0.0
        if r in ('arm', 'forearm') and abs(c.z - (p.cube(f'joint-{"l" if c.x > 0 else "r"}-elbow').z)) < 0.01:
            return hexcol(colhex), 1.0, 0.0
        return None
    return fx

# ------------------------------------------------------------------ rigid gear
def gear(p):
    spec = p.spec; C = spec['cols']; G = spec.get('gear', ())
    M = p.M; top = p.top; hc = p.cube('joint-head')
    hy = hc.y + 0.01
    def sphere_cap(rad, cut):
        def fn(b):
            bmesh.ops.create_uvsphere(b, u_segments=20, v_segments=12, radius=rad)
            bmesh.ops.delete(b, geom=[v for v in b.verts if v.co.z < cut], context='VERTS')
        return fn
    def box(b): bmesh.ops.create_cube(b, size=1.0)
    def cyl(seg=12, r1=0.5, r2=0.5, d=1.0, caps=True):
        return lambda b: bmesh.ops.create_cone(b, cap_ends=caps, segments=seg, radius1=r1, radius2=r2, depth=d)
    sp3 = p.cube('joint-spine-3'); sp2 = p.cube('joint-spine-2'); neck = p.cube('joint-neck')
    hairc = hexcol(C.get('hair', 0x15110e))
    for g in G:
        if g == 'bob':
            def bob(b):
                bmesh.ops.create_uvsphere(b, u_segments=22, v_segments=14, radius=0.118)
                for v in b.verts:
                    if v.co.y < -0.06 and v.co.z < 0.03: v.co.y = -0.06 + (v.co.y + 0.06) * 0.2   # open the face
                bmesh.ops.delete(b, geom=[v for v in b.verts if v.co.z < -0.085 or (v.co.y < -0.05 and v.co.z < 0.04 and abs(v.co.x) < 0.075)], context='VERTS')
            p.piece(bob, hairc, (0, hy + 0.012, M.z + 0.012), (0.94, 1.02, 1.0))
        elif g == 'ponytail':
            p.tube([(0, hy + 0.1, M.z + 0.05), (0, hy + 0.15, M.z - 0.02), (0, hy + 0.16, M.z - 0.12), (0, hy + 0.14, M.z - 0.2)], 0.028, hairc, 'head')
        elif g == 'bun':
            p.piece(lambda b: bmesh.ops.create_uvsphere(b, u_segments=12, v_segments=8, radius=0.045), hairc, (0, hy + 0.09, M.z + 0.075))
        elif g == 'long':
            def back(b):
                bmesh.ops.create_uvsphere(b, u_segments=18, v_segments=12, radius=0.12)
                bmesh.ops.delete(b, geom=[v for v in b.verts if v.co.y < -0.02], context='VERTS')
            p.piece(back, hairc, (0, hy + 0.035, M.z - 0.02), (1.0, 0.8, 1.7), weights={'head': 0.6, 'neck_01': 0.4})
        elif g == 'mohawk':
            for k in range(9):
                a = -0.9 + k * 0.28
                z = M.z + 0.06 + 0.055 * math.cos(a); y = hy - 0.02 + 0.1 * math.sin(a)
                p.piece(cyl(6, 0.016, 0.003, 0.09), [hexcol(C['hair'])], (0, y, z + 0.04), rot=(a - 0.1, 0, 0), glow=C.get('hairglow', 0.0))
        elif g == 'fibre':
            # fibre-optic dreads falling from the back of the head, glowing tips
            for k in range(10):
                x = -0.06 + 0.0133 * k
                y0 = hy + 0.06; z0 = M.z + 0.06 - abs(x) * 0.4
                pts = [(x, y0, z0), (x * 1.3, y0 + 0.07, z0 - 0.05), (x * 1.5, y0 + 0.08, z0 - 0.16), (x * 1.6, y0 + 0.06, z0 - 0.26)]
                p.tube(pts, 0.008, hexcol(0x101216), 'head', seg=5)
                p.piece(lambda b: bmesh.ops.create_uvsphere(b, u_segments=6, v_segments=4, radius=0.011), hexcol(C['led']), pts[-1], glow=1.0, weights={'head': 0.5, 'neck_01': 0.5})
        elif g == 'hood_up':
            def hood(b):
                bmesh.ops.create_uvsphere(b, u_segments=22, v_segments=14, radius=0.135)
                bmesh.ops.delete(b, geom=[v for v in b.verts if v.co.z < -0.1 or (v.co.y < -0.035 and v.co.z < 0.075 and abs(v.co.x) < 0.1)], context='VERTS')
            p.piece(hood, hexcol(C['outer']), (0, hy + 0.035, M.z + 0.0), (1.02, 1.08, 1.12), rot=(-0.1, 0, 0))
        elif g == 'hood_down':
            p.piece(cyl(16, 0.11, 0.085, 0.07, caps=False), hexcol(C['outer'], 0.85), (0, neck.y + 0.06, neck.z - 0.02), (1.0, 0.8, 1.0), rot=(0.9, 0, 0), bone='spine_03')
        elif g == 'cap':
            p.piece(sphere_cap(0.112, 0.0), hexcol(C['cap']), (0, hy + 0.005, M.z + 0.045), (1.0, 1.05, 0.95))
            p.piece(box, hexcol(C['cap'], 0.8), (0, hy - 0.125, M.z + 0.045), (0.15, 0.09, 0.012), rot=(-0.12, 0, 0))
        elif g == 'headband':
            p.piece(cyl(18, 0.106, 0.106, 0.028, caps=False), hexcol(C['band']), (0, hy + 0.012, M.z + 0.055), (0.95, 1.07, 1), rot=(-0.12, 0, 0))
        elif g == 'headphones':
            p.piece(cyl(18, 0.118, 0.118, 0.02, caps=False), hexcol(0x1c1d22), (0, hy + 0.012, M.z + 0.02), (1, 1, 1), rot=(0, math.pi / 2, 0))
            for sx in (-1, 1):
                p.piece(cyl(14, 0.04, 0.04, 0.035), hexcol(C.get('phones', 0xe8e8e8)), (sx * 0.085, hy + 0.012, M.z - 0.03), rot=(0, math.pi / 2, 0))
                p.piece(cyl(14, 0.022, 0.022, 0.004), hexcol(C.get('led', 0x40e8ff)), (sx * 0.104, hy + 0.012, M.z - 0.03), rot=(0, math.pi / 2, 0), glow=1.0 if C.get('led') else 0.0)
        elif g == 'glasses':
            for sx in (-1, 1):
                p.piece(cyl(12, 0.017, 0.017, 0.004, caps=True), hexcol(0x111111), (sx * 0.031, M.y - 0.03, M.z), rot=(math.pi / 2, 0, 0))
            p.piece(box, hexcol(0x111111), (0, M.y - 0.03, M.z + 0.004), (0.11, 0.004, 0.004))
        elif g == 'visor':
            def band(b):
                bmesh.ops.create_cone(b, cap_ends=False, segments=24, radius1=0.112, radius2=0.108, depth=0.026)
                bmesh.ops.delete(b, geom=[v for v in b.verts if v.co.y > 0.03], context='VERTS')
            vy = (M.y - 0.024 - (hy)) / -0.112
            p.piece(band, hexcol(C['led']), (0, hy + 0.0, M.z + 0.002), (1.0, vy, 1), glow=1.0)
            p.piece(band, hexcol(0x16181c), (0, hy + 0.003, M.z + 0.021), (1.01, vy * 1.01, 0.35), metal=1.0)
        elif g == 'eyepiece':
            sd = C.get('eyeside', 'l'); sx = 1 if sd == 'l' else -1; E = p.El if sd == 'l' else p.Er
            p.piece(cyl(14, 0.02, 0.016, 0.012), hexcol(0x30353c), (E.x + sx * 0.002, E.y - 0.012, E.z), rot=(math.pi / 2, 0, 0), metal=1.0)
            p.piece(cyl(12, 0.011, 0.011, 0.004), hexcol(C['eyeglow']), (E.x + sx * 0.002, E.y - 0.019, E.z), rot=(math.pi / 2, 0, 0), glow=1.0)
        elif g == 'neckports':
            for k in range(3):
                p.piece(cyl(8, 0.008, 0.008, 0.01), hexcol(C['led']), (0, neck.y + 0.045, neck.z + 0.03 - k * 0.022), rot=(math.pi / 2, 0, 0), glow=1.0, bone='neck_01')
        elif g == 'spineled':
            for k, (bn, z) in enumerate((('spine_03', sp3.z + 0.08), ('spine_03', sp3.z + 0.0), ('spine_02', sp2.z + 0.04), ('spine_02', sp2.z - 0.03), ('spine_01', sp2.z - 0.1))):
                p.piece(box, hexcol(C['led']), (0, sp2.y + 0.105 + 0.01 * (k < 2), z), (0.022, 0.012, 0.03), glow=1.0, bone=bn)
        elif g == 'backpack':
            p.piece(box, hexcol(C['pack']), (0, sp2.y + 0.17, sp2.z + 0.06), (0.3, 0.16, 0.36), bone='spine_03')
            p.piece(box, hexcol(C['pack'], 0.7), (0, sp2.y + 0.255, sp2.z + 0.05), (0.24, 0.02, 0.2), bone='spine_03')
            if C.get('packled'): p.piece(box, hexcol(C['packled']), (0, sp2.y + 0.252, sp2.z + 0.2), (0.22, 0.012, 0.018), glow=1.0, bone='spine_03')
        elif g == 'deliverybox':
            p.piece(box, hexcol(C['pack']), (0, sp2.y + 0.24, sp2.z + 0.08), (0.42, 0.3, 0.42), bone='spine_03')
            p.piece(box, hexcol(C['packled']), (0, sp2.y + 0.391, sp2.z + 0.08), (0.3, 0.008, 0.08), glow=1.0, bone='spine_03')
            for sx in (-1, 1): p.piece(box, hexcol(0x1a1a1a), (sx * 0.1, sp2.y - 0.07, sp2.z + 0.06), (0.04, 0.02, 0.34), bone='spine_03')
        elif g == 'collar_up':
            p.piece(cyl(18, 0.075, 0.085, 0.07, caps=False), hexcol(C['outer']), (0, neck.y + 0.012, neck.z - 0.01), (1.0, 1.0, 1), bone='neck_01')
        elif g == 'scarf':
            p.piece(cyl(16, 0.075, 0.08, 0.06, caps=True), hexcol(C['scarf']), (0, neck.y + 0.005, neck.z - 0.03), bone='neck_01')
        elif g == 'shoulderplate':
            sd = spec.get('plate_side', 'l'); Sj = p.cube(f'joint-{sd}-shoulder'); sx = 1 if sd == 'l' else -1
            p.piece(sphere_cap(0.075, -0.01), hexcol(0x8e979e), (Sj.x + sx * 0.02, Sj.y, Sj.z + 0.005), (1.1, 1.0, 0.7), rot=(0, sx * 0.35, 0), bone=f'upperarm_{sd}', metal=1.0)
            p.piece(cyl(14, 0.077, 0.077, 0.008, caps=False), hexcol(C['led']), (Sj.x + sx * 0.02, Sj.y, Sj.z - 0.0), (1.1, 1.0, 1), rot=(0, sx * 0.35, 0), bone=f'upperarm_{sd}', glow=1.0)
        elif g == 'straps':
            for sx in (-1, 1):
                p.piece(box, hexcol(0x18191c), (sx * 0.075, sp2.y - 0.1, sp2.z + 0.06), (0.03, 0.02, 0.36), rot=(0.12, sx * 0.0, sx * 0.25), bone='spine_03')
            p.piece(box, hexcol(C['led']), (0, sp2.y - 0.118, sp2.z + 0.03), (0.04, 0.01, 0.025), glow=1.0, bone='spine_02')

# ------------------------------------------------------------------ assemble
def bake_ao(ob, strength):
    """bake ambient occlusion into the paint: folds, armpits, under collars and hair read like real cloth"""
    sc = bpy.context.scene; sc.render.engine = 'CYCLES'; sc.cycles.samples = 40; sc.cycles.device = 'CPU'
    if not sc.world: sc.world = bpy.data.worlds.new('w')
    sc.world.light_settings.distance = 0.11
    me = ob.data
    if not me.materials:
        m = bpy.data.materials.get('_bake') or bpy.data.materials.new('_bake'); me.materials.append(m)
    ao = me.color_attributes.new('AO', 'FLOAT_COLOR', 'CORNER')
    me.color_attributes.active_color = ao
    bpy.ops.object.select_all(action='DESELECT'); ob.select_set(True); bpy.context.view_layer.objects.active = ob
    sc.render.bake.target = 'VERTEX_COLORS'
    bpy.ops.object.bake(type='AO')
    col = me.color_attributes['Col']
    for a, c in zip(ao.data, col.data):
        k = 1.0 - strength * (1.0 - a.color[0])
        c.color = (c.color[0] * k, c.color[1] * k, c.color[2] * k, 1.0)
    me.color_attributes.remove(me.color_attributes['AO'])
    me.color_attributes.active_color = me.color_attributes['Col']
    me.materials.clear()

BODY_IDX = {i for f in OBJ_G['body'] for i in f}
EYE_IDX = {i for g in ('helper-l-eye', 'helper-r-eye') for f in OBJ_G[g] for i in f}

def split_objects(p, name):
    """two mesh objects from the person's bmesh: the protected half (face, eyes, clothes) and the half that gets
    decimated (back of the head, hands, skin). Rig weights from the MakeHuman base vertex of each vertex.
    The protected half also gets a 'blink' shape key that closes the upper lids over the eyeballs."""
    bm = p.bm; bm.verts.index_update()
    basei = {v.index: i for key, (v, i) in p.vmap.items()}
    prot = {v.index for v in p.keep}
    obs = []
    for half in (True, False):
        b2 = bm.copy(); b2.verts.index_update(); b2.verts.ensure_lookup_table()
        lay = b2.verts.layers.int.new('base')
        for j, v in enumerate(b2.verts): v[lay] = basei.get(j, -1)
        kill = [f for f in b2.faces if all(v.index in prot for v in f.verts) != half]
        bmesh.ops.delete(b2, geom=kill, context='FACES')
        me = bpy.data.meshes.new(name + ('_a' if half else '_b')); b2.to_mesh(me); b2.free()
        ob = bpy.data.objects.new(me.name, me); bpy.context.scene.collection.objects.link(ob)
        base = [d.value for d in me.attributes['base'].data]
        groups = {}
        for vi, bi in enumerate(base):
            for bn, w in VW.get(bi, {}).items(): groups.setdefault(bn, []).append((vi, w))
        for bn, lst in groups.items():
            vg = ob.vertex_groups.new(name=bn)
            for vi, w in lst: vg.add([vi], w, 'REPLACE')
        if half: blink_key(p, ob, base)
        me.attributes.remove(me.attributes['base'])
        obs.append(ob)
    return obs

def blink_key(p, ob, base):
    ob.shape_key_add(name='Basis'); k = ob.shape_key_add(name='blink'); k.slider_max = 1.0
    moved = 0
    for vi, bi in enumerate(base):
        if bi < 0 or bi in EYE_IDX: continue
        co = ob.data.vertices[vi].co
        for E in (p.El, p.Er):
            o = co - E; d = o.length
            if d > 0.022 or d < 0.009 or o.y > 0.006 or o.z < -0.0015 or abs(o.x) > 0.019: continue
            w = 1.0 if d < 0.0155 else max(0.0, (0.022 - d) / 0.0065)
            r = math.hypot(o.y, o.z); ph = math.atan2(o.z, -o.y)
            ph2 = ph + w * (-0.12 - ph)
            k.data[vi].co = E + Vector((o.x, -r * math.cos(ph2), r * math.sin(ph2)))
            moved += 1
    return moved

def tris(ob): return sum(len(q.vertices) - 2 for q in ob.data.polygons)

def build(name, spec):
    random.seed(hash(name) & 0xffff)
    p = Person(name, spec)
    dress(p)
    a, b = split_objects(p, name)
    gear(p)
    budget = spec.get('budget', 13500)
    fixed = tris(a) + sum(tris(o) for o in p.gear); nb = tris(b)
    print(name, 'protected', tris(a), 'gear', sum(tris(o) for o in p.gear), 'rest', nb, flush=True)
    if nb:
        md = b.modifiers.new('dec', 'DECIMATE'); md.ratio = min(1.0, max(0.15, (budget - fixed) / nb))
        bpy.context.view_layer.objects.active = b; bpy.ops.object.modifier_apply(modifier='dec')
    bpy.ops.object.select_all(action='DESELECT')
    for o2 in [b] + p.gear: o2.select_set(True)
    a.select_set(True); bpy.context.view_layer.objects.active = a
    bpy.ops.object.join()
    ob = a; ob.name = name + '_body'
    bake_ao(ob, spec.get('ao', 0.6))
    # armature
    ad = bpy.data.armatures.new(name + '_rig'); arm = bpy.data.objects.new(name, ad); bpy.context.scene.collection.objects.link(arm)
    bpy.context.view_layer.objects.active = arm; bpy.ops.object.mode_set(mode='EDIT')
    def jpos(d):
        n = d.get('cube_name')
        if n and n in OBJ_G: return p.cube(n)
        return Vector(d['default_position'])
    for bn, d in RIG.items():
        eb = ad.edit_bones.new(bn); eb.head = jpos(d['head']); eb.tail = jpos(d['tail'])
        if (eb.tail - eb.head).length < 1e-3: eb.tail = eb.head + Vector((0, 0, 0.05))
        eb.roll = d.get('roll', 0.0)
    for bn, d in RIG.items():
        if d.get('parent'): ad.edit_bones[bn].parent = ad.edit_bones[d['parent']]; ad.edit_bones[bn].use_connect = False
    bpy.ops.object.mode_set(mode='OBJECT')
    ob.parent = arm; mo = ob.modifiers.new('arm', 'ARMATURE'); mo.object = arm
    for poly in ob.data.polygons: poly.use_smooth = True
    print(name, 'tris', tris(ob), flush=True)
    return arm, ob, p

# ------------------------------------------------------------------ animation
ORDER = ['pelvis', 'spine_01', 'spine_02', 'spine_03', 'neck_01', 'head', 'clavicle_l', 'clavicle_r', 'upperarm_l', 'upperarm_r',
         'lowerarm_l', 'lowerarm_r', 'hand_l', 'hand_r', 'thigh_l', 'thigh_r', 'calf_l', 'calf_r', 'foot_l', 'foot_r', 'ball_l', 'ball_r']
FINGERS = ['index', 'middle', 'ring', 'pinky']

def rest_palm(arm, sd):
    """palm normal at rest (pointing out of the palm), from the knuckle line and the hand direction"""
    b = arm.data.bones
    h = b['hand_' + sd]; i1 = b['index_01_' + sd].head_local; p1 = b['pinky_01_' + sd].head_local
    fwd = (h.tail_local - h.head_local).normalized(); across = (i1 - p1).normalized()
    n = fwd.cross(across) if sd == 'l' else across.cross(fwd)
    # the palm faces the thumb side's opposite: make sure it points away from the back of the hand (the knuckle bulge)
    return n.normalized()

def set_dir(arm, bn, d):
    pb = arm.pose.bones[bn]; bpy.context.view_layer.update()
    Mx = pb.matrix.copy(); cur = (Mx.to_3x3() @ Vector((0, 1, 0))).normalized()
    q = cur.rotation_difference(Vector(d).normalized()); loc = Mx.translation.copy()
    N = (q.to_matrix() @ Mx.to_3x3().normalized()).to_4x4(); N.translation = loc; pb.matrix = N; pb.scale = (1, 1, 1)
def turn(arm, bn, axis, ang):
    """rotate a bone (and so its children) by a world-space axis/angle about its head"""
    pb = arm.pose.bones[bn]; bpy.context.view_layer.update()
    Mx = pb.matrix.copy(); loc = Mx.translation.copy()
    N = (Quaternion(Vector(axis).normalized(), ang).to_matrix() @ Mx.to_3x3().normalized()).to_4x4(); N.translation = loc; pb.matrix = N; pb.scale = (1, 1, 1)

def curl(arm, sd, amount, thumb=0.3, palm=None):
    """curl the fingers toward the palm (0 open, 1 fist)"""
    bpy.context.view_layer.update()
    hb = arm.pose.bones['hand_' + sd]
    R = hb.matrix.to_3x3() @ hb.bone.matrix_local.to_3x3().inverted()
    n = (R @ palm).normalized()
    f = (hb.matrix.to_3x3() @ Vector((0, 1, 0))).normalized()
    for k, fn in enumerate(FINGERS):
        a = amount * (1.0 + 0.08 * k)
        for j, part in enumerate(('01', '02', '03')):
            ang = min(1.55, a * (0.55 + 0.6 * j)) * (j + 1) / 1.6 if j else a * 0.6
            ang = [a * 0.75, a * 1.6, a * 2.3][j]
            d = f * math.cos(ang) - n * math.sin(ang)
            set_dir(arm, f'{fn}_{part}_{sd}', d)
    for j, part in enumerate(('01', '02', '03')):
        tb = arm.pose.bones[f'thumb_{part}_{sd}']
        cur = (tb.matrix.to_3x3() @ Vector((0, 1, 0))).normalized()
        set_dir(arm, f'thumb_{part}_{sd}', (cur * (1 - thumb) + (f - n * 0.6) * thumb).normalized())

def interp(table, t):
    """periodic linear-smooth interpolation of [(phase 0..1, value)]"""
    t %= 1.0
    for k in range(len(table)):
        a, va = table[k]; b, vb = table[(k + 1) % len(table)]
        if b <= a: b += 1.0
        tt = t if t >= a else t + 1.0
        if a <= tt <= b:
            u = (tt - a) / (b - a); u = u * u * (3 - 2 * u)
            return va + (vb - va) * u
    return table[0][1]

HIP = [(0.0, 24), (0.12, 20), (0.3, 4), (0.5, -11), (0.6, -6), (0.75, 18), (0.88, 27)]
KNEE = [(0.0, 4), (0.15, 17), (0.38, 4), (0.55, 22), (0.7, 58), (0.85, 30), (0.96, 6)]
ANKLE = [(0.0, -2), (0.1, -8), (0.45, 9), (0.6, -16), (0.72, 2), (0.9, 4)]
RHIP = [(0.0, 34), (0.2, 10), (0.4, -26), (0.55, 10), (0.75, 58), (0.9, 50)]
RKNEE = [(0.0, 18), (0.15, 38), (0.35, 22), (0.55, 85), (0.75, 105), (0.92, 40)]

def D(x, y, z): return Vector((x, y, z)).normalized()
def leg_dirs(hip_deg, knee_deg, ankle_deg, sx, spread=0.06, toe_out=0.12):
    h = math.radians(hip_deg); k = math.radians(knee_deg); a = math.radians(ankle_deg)
    thigh = D(sx * spread, -math.sin(h), -math.cos(h))
    ca = h - k
    calf = D(sx * spread * 0.4, -math.sin(ca), -math.cos(ca))
    fa = ca - a
    foot = D(sx * toe_out, -math.cos(fa), -0.38 + math.sin(fa) * 0.9)
    return thigh, calf, foot

def arm_pose(sd, swing_deg, elbow_deg, out=0.12, twist=0.0):
    """upper arm swinging forward by swing_deg from hanging, forearm bending forward by elbow_deg more"""
    sx = 1 if sd == 'l' else -1
    s = math.radians(swing_deg); e = math.radians(swing_deg + elbow_deg)
    ua = D(sx * out, -math.sin(s), -math.cos(s))
    la = D(sx * (out * 0.5 - twist), -math.sin(e), -math.cos(e))
    return ua, la

class Pose:
    def __init__(self): self.dirs = {}; self.turns = []; self.hip = Vector((0, 0, 0)); self.grip = {'l': 0.25, 'r': 0.25}
    def d(self, bn, v): self.dirs[bn] = v

def apply_pose(arm, pose, palms):
    for pb in arm.pose.bones: pb.rotation_quaternion = (1, 0, 0, 0); pb.location = (0, 0, 0); pb.scale = (1, 1, 1)
    bpy.context.view_layer.update()
    pbp = arm.pose.bones['pelvis']
    pbp.location = pbp.bone.matrix_local.to_3x3().inverted() @ pose.hip
    for bn in ORDER:
        for (tb, axis, ang) in pose.turns:
            if tb == bn: turn(arm, bn, axis, ang)
        if bn in pose.dirs: set_dir(arm, bn, pose.dirs[bn])
    for sd in ('l', 'r'): curl(arm, sd, pose.grip[sd], palm=palms[sd])
    bpy.context.view_layer.update()

USE = None   # clips this person needs (None = all)
BASE_CLIPS = {'walk', 'run', 'runCover', 'cower', 'idle', 'talk', 'listen'}
CLIPS = {
 'salaryman': {'walkUmbrella', 'walkCarry', 'walkPhone', 'phoneCall', 'smoke', 'watch', 'sit', 'eat'},
 'officeworker': {'walkUmbrella', 'walkPhone', 'phone', 'watch', 'sit', 'eat'},
 'student': {'walkPhone', 'lean', 'phone', 'lookUp'},
 'courier': {'phoneCall', 'watch'},
 'grandma': {'walkUmbrella', 'walkCarry', 'lookUp'},
 'vendor': {'cook'},
 'clubber': {'walkPhone', 'walkUmbrella', 'smoke', 'lean', 'phoneCall'},
 'chromearm': {'walkCarry', 'smoke', 'lean'},
 'visor': {'walkUmbrella', 'lookUp', 'phoneCall'},
 'bruiser': {'smoke', 'lean', 'watch'},
 'netrunner': {'walkPhone', 'lean', 'phone', 'lookUp'},
 'executive': {'walkUmbrella', 'walkPhone', 'phoneCall', 'watch'},
}
def bake(arm, name, poses, step, palms):
    if USE is not None and name not in USE: return
    act = bpy.data.actions.new(name); arm.animation_data_create(); arm.animation_data.action = act
    for pb in arm.pose.bones: pb.rotation_mode = 'QUATERNION'
    n = len(poses)
    for k in range(n + 1):
        apply_pose(arm, poses[k % n], palms)
        fr = 1 + k * step
        for pb in arm.pose.bones: pb.keyframe_insert('rotation_quaternion', frame=fr)
        arm.pose.bones['pelvis'].keyframe_insert('location', frame=fr)
    trk = arm.animation_data.nla_tracks.new(); trk.name = arm.name + '|' + name; trk.strips.new(name, 1, act); arm.animation_data.action = None
    for pb in arm.pose.bones: pb.rotation_quaternion = (1, 0, 0, 0); pb.location = (0, 0, 0)

def stand_base(P, st, t=0.0):
    """relaxed standing: weight shift, breathing, natural arms"""
    lean = st.get('lean', 0.0); hunch = st.get('hunch', 0.0)
    breath = math.sin(t * 2 * math.pi)
    P.d('spine_01', D(0, -0.03 - lean * 0.3, 1)); P.d('spine_02', D(0, -0.04 - lean * 0.5 - hunch * 0.3, 1))
    P.d('spine_03', D(0, -0.05 - 0.012 * breath - lean * 0.6 - hunch * 0.8, 1))
    P.d('neck_01', D(0, -0.12 - hunch * 0.6, 1)); P.d('head', D(0, -0.06 + hunch * 0.5, 1))
    for sd, sx in (('l', 1), ('r', -1)):
        P.d('clavicle_' + sd, D(sx, 0.08 + hunch * -0.25, -0.12 - 0.02 * breath))
        ua, la = arm_pose(sd, 4, 14, out=0.13); P.d('upperarm_' + sd, ua); P.d('lowerarm_' + sd, la); P.d('hand_' + sd, la)
        th, ca, ft = leg_dirs(2, 3 + st.get('knee', 0), 0, sx, spread=0.07); P.d('thigh_' + sd, th); P.d('calf_' + sd, ca); P.d('foot_' + sd, ft)
    P.grip = {'l': 0.3, 'r': 0.3}

def walk_cycle(st, kind, frames):
    poses = []
    stride = st.get('stride', 1.0); swing = st.get('swing', 1.0); lean = st.get('lean', 0.0); hunch = st.get('hunch', 0.0)
    for k in range(frames):
        ph = k / frames
        P = Pose()
        run = kind == 'run'
        H, K = (RHIP, RKNEE) if run else (HIP, KNEE)
        hipL = interp(H, ph) * stride; hipR = interp(H, ph + 0.5) * stride
        kL = interp(K, ph); kR = interp(K, ph + 0.5)
        aL = interp(ANKLE, ph); aR = interp(ANKLE, ph + 0.5)
        if run: aL *= 1.3; aR *= 1.3
        for sd, sx, hh, kk, aa in (('l', 1, hipL, kL, aL), ('r', -1, hipR, kR, aR)):
            th, ca, ft = leg_dirs(hh, kk, aa, sx, spread=st.get('spread', 0.05), toe_out=st.get('toe', 0.12))
            P.d('thigh_' + sd, th); P.d('calf_' + sd, ca); P.d('foot_' + sd, ft)
            # toe roll: the toes stay on the ground as the heel lifts at push-off
            P.d('ball_' + sd, D(sx * st.get('toe', 0.12) * 0.6, -1, -0.08) if ft.z < -0.5 else ft)
        # pelvis: drops at double support, rises mid-stance; yaws with the stride, rolls toward the swing leg
        bob = math.cos(ph * 4 * math.pi)
        P.hip = Vector((0.012 * math.sin(ph * 2 * math.pi) * st.get('sway', 1.0), 0, (-0.018 if not run else -0.05) - (0.012 if not run else 0.025) * bob))
        yaw = math.radians(5 if not run else 9) * math.sin(ph * 2 * math.pi) * stride
        roll = math.radians(3) * math.sin(ph * 2 * math.pi + math.pi / 2) * st.get('sway', 1.0)
        P.turns.append(('pelvis', (0, 0, 1), yaw)); P.turns.append(('pelvis', (0, 1, 0), roll))
        L0 = lean + (0.22 if run else 0.0)
        P.d('spine_01', D(0, -0.04 - L0 * 0.4, 1)); P.d('spine_02', D(0, -0.05 - L0 * 0.6 - hunch * 0.3, 1))
        P.d('spine_03', D(0, -0.06 - L0 * 0.8 - hunch * 0.8, 1))
        P.turns.append(('spine_02', (0, 0, 1), -yaw * 1.4))
        P.d('neck_01', D(0, -0.12 - hunch * 0.5 - L0 * 0.3, 1))
        look = st.get('look', 0.0)
        hd = D(0.0, -0.04 + hunch * 0.45 - (0.55 if kind == 'walkPhone' else 0) + L0 * 0.4, 1)
        P.d('head', hd)
        P.turns.append(('head', (0, 0, 1), -yaw * 0.35 + look * math.sin(ph * 2 * math.pi * 0.5)))   # the head steadies against the hips
        for sd, sx in (('l', 1), ('r', -1)):
            P.d('clavicle_' + sd, D(sx, 0.06 - hunch * 0.25, -0.12))
        # arms swing against the legs
        for sd, sx, opp in (('l', 1, hipR), ('r', -1, hipL)):
            lag = interp(H, ph - 0.08 + (0.5 if sd == 'l' else 0.0)) * stride       # the forearm follows a beat behind
            if run:
                ua, _ = arm_pose(sd, opp * 0.7, 80 + opp * 0.3, out=0.14); _, la = arm_pose(sd, lag * 0.7, 80 + lag * 0.3, out=0.14); hd = la
            else:
                ua, _ = arm_pose(sd, opp * 0.65 * swing, 12, out=0.12 + st.get('out', 0.0))
                _, la = arm_pose(sd, lag * 0.65 * swing, 12 + max(0, lag) * 0.7 * swing, out=0.12 + st.get('out', 0.0))
                hd = (la + Vector((0, 0.2, 0))).normalized()                             # relaxed wrist trails
            P.d('upperarm_' + sd, ua); P.d('lowerarm_' + sd, la); P.d('hand_' + sd, hd)
            P.d('clavicle_' + sd, D(sx, 0.06 - hunch * 0.25 + 0.0022 * opp * swing, -0.12))
        P.grip = {'l': 0.35, 'r': 0.35}
        if run: P.grip = {'l': 0.8, 'r': 0.8}
        if st.get('pockets'):
            for sd, sx in (('l', 1), ('r', -1)):
                P.d('upperarm_' + sd, D(sx * 0.32, 0.04, -1)); P.d('lowerarm_' + sd, D(sx * -0.05, -0.55, -0.85)); P.d('hand_' + sd, D(sx * -0.3, -0.4, -0.85))
        if kind == 'walkPhone':
            P.d('upperarm_r', D(-0.18, -0.12, -1)); P.d('lowerarm_r', D(0.42, -1, 0.42)); P.d('hand_r', D(0.35, -1, 0.15)); P.grip['r'] = 0.65
        if kind == 'walkUmbrella':
            P.d('upperarm_r', D(-0.12, -0.32, -1)); P.d('lowerarm_r', D(0.2, -0.9, 0.5)); P.d('hand_r', D(0.1, -0.9, 0.3)); P.grip['r'] = 1.0
        if kind == 'walkCarry':
            ua, la = arm_pose('r', hipL * 0.15, 4, out=0.16); P.d('upperarm_r', ua); P.d('lowerarm_r', la); P.d('hand_r', la); P.grip['r'] = 1.0
        poses.append(P)
    return poses

def clips(arm, st, palms):
    out = []
    W = st.get('walkframes', 26)
    for kind in ('walk', 'walkPhone', 'walkUmbrella', 'walkCarry'):
        bake(arm, kind, walk_cycle(st, kind, 13), W // 13, palms)
    bake(arm, 'run', walk_cycle(st, 'run', 8), 2, palms)
    # idle: a slow weight shift and look round
    poses = []
    for k in range(6):
        t = k / 6; P = Pose(); stand_base(P, st, t)
        P.hip = Vector((0.018 * math.sin(t * 2 * math.pi), 0, -0.006))
        P.turns.append(('head', (0, 0, 1), 0.35 * math.sin(t * 2 * math.pi)))
        th, ca, ft = leg_dirs(3, 8 + 6 * max(0, math.sin(t * 2 * math.pi)), 2, -1, spread=0.1); P.d('thigh_r', th); P.d('calf_r', ca); P.d('foot_r', ft)
        poses.append(P)
    bake(arm, 'idle', poses, 16, palms)
    # phone: standing, texting with both thumbs, glancing up now and then
    poses = []
    for k in range(6):
        t = k / 6; P = Pose(); stand_base(P, st, t)
        for sd, sx in (('l', 1), ('r', -1)):
            P.d('upperarm_' + sd, D(sx * 0.12, -0.18, -1)); P.d('lowerarm_' + sd, D(sx * -0.55, -1, 0.5)); P.d('hand_' + sd, D(sx * -0.5, -1, 0.3))
        P.grip = {'l': 0.6, 'r': 0.55 + 0.1 * (k % 2)}
        P.d('head', D(0, -0.7 if k != 3 else -0.15, 0.8))
        poses.append(P)
    bake(arm, 'phone', poses, 12, palms)
    # talk: weight on one leg, hand gestures
    poses = []
    for k in range(8):
        t = k / 8; P = Pose(); stand_base(P, st, t)
        g = math.sin(t * 2 * math.pi); g2 = math.sin(t * 4 * math.pi + 1)
        P.d('upperarm_r', D(-0.22, -0.25 - 0.2 * max(0, g), -1)); P.d('lowerarm_r', D(0.1 - 0.4 * g2, -1, 0.15 + 0.35 * max(0, g))); P.d('hand_r', D(0.3, -1, 0.4))
        P.d('upperarm_l', D(0.2, -0.12, -1)); P.d('lowerarm_l', D(-0.2 + 0.2 * g, -0.8, -0.3 + 0.4 * max(0, -g))); P.d('hand_l', D(-0.1, -1, 0.1))
        P.grip = {'l': 0.2, 'r': 0.15}
        P.turns.append(('head', (0, 0, 1), 0.15 * g)); P.turns.append(('head', (1, 0, 0), 0.06 * g2))
        P.hip = Vector((0.025, 0, -0.008))
        poses.append(P)
    bake(arm, 'talk', poses, 10, palms)
    # smoke: hand to mouth, hold, lower, exhale
    poses = []
    seq = [0, 0, 1, 1, 0.3, 0, 0, 0]
    for k, up in enumerate(seq):
        t = k / len(seq); P = Pose(); stand_base(P, st, t)
        P.d('upperarm_r', D(-0.2, -0.1 - 0.35 * up, -1 + 0.4 * up)); P.d('lowerarm_r', D(0.2 + 0.55 * up, -0.6 - 0.2 * up, -0.2 + 1.2 * up)); P.d('hand_r', D(0.4 * up, -1, 0.6 * up))
        P.d('upperarm_l', D(0.15, 0.1, -1)); P.d('lowerarm_l', D(-0.6, -0.6, 0.1)); P.d('hand_l', D(-0.8, -0.3, 0))
        P.grip = {'l': 0.4, 'r': 0.55}
        P.d('head', D(0, 0.05 + 0.1 * (k == 4), 1))
        poses.append(P)
    bake(arm, 'smoke', poses, 12, palms)
    # lean: back against a wall, arms folded, one foot up behind
    poses = []
    for k in range(4):
        t = k / 4; P = Pose(); stand_base(P, st, t)
        P.d('spine_01', D(0, 0.12, 1)); P.d('spine_02', D(0, 0.06, 1)); P.d('spine_03', D(0, 0.02, 1)); P.d('head', D(0.1 * math.sin(t * 6.28), -0.1, 1))
        for sd, sx in (('l', 1), ('r', -1)):
            P.d('upperarm_' + sd, D(sx * 0.2, -0.3, -1)); P.d('lowerarm_' + sd, D(sx * -1, -0.25, 0.1)); P.d('hand_' + sd, D(sx * -0.6, -0.1, 0.4))
        th, ca, ft = leg_dirs(30, 95, 10, -1, spread=0.05); P.d('thigh_r', th); P.d('calf_r', ca); P.d('foot_r', ft)
        th, ca, ft = leg_dirs(-8, 2, -8, 1, spread=0.07); P.d('thigh_l', th); P.d('calf_l', ca); P.d('foot_l', ft)
        P.hip = Vector((0, 0.06, -0.01)); P.grip = {'l': 0.4, 'r': 0.4}
        poses.append(P)
    bake(arm, 'lean', poses, 20, palms)
    # cook: at a stall, stirring with the right hand, shaking a pan with the left
    poses = []
    for k in range(8):
        t = k / 8; P = Pose(); stand_base(P, dict(st, lean=0.15), t)
        a = t * 2 * math.pi
        P.d('upperarm_r', D(-0.25, -0.45, -1)); P.d('lowerarm_r', D(0.25 * math.cos(a), -1, -0.25 + 0.15 * math.sin(a))); P.d('hand_r', D(0, -1, -0.5))
        P.d('upperarm_l', D(0.2, -0.4, -1)); P.d('lowerarm_l', D(-0.25, -1, -0.15 + 0.12 * math.sin(a * 2))); P.d('hand_l', D(-0.1, -1, -0.2))
        P.d('head', D(0.05 * math.sin(a), -0.6, 0.8)); P.grip = {'l': 0.9, 'r': 0.9}
        poses.append(P)
    bake(arm, 'cook', poses, 6, palms)
    # lookUp: hands in pockets, looking up at the signs
    poses = []
    for k in range(4):
        t = k / 4; P = Pose(); stand_base(P, st, t)
        for sd, sx in (('l', 1), ('r', -1)):
            P.d('upperarm_' + sd, D(sx * 0.3, 0.05, -1)); P.d('lowerarm_' + sd, D(sx * -0.05, -0.5, -0.85)); P.d('hand_' + sd, D(sx * -0.3, -0.4, -0.85))
        P.d('neck_01', D(0, 0.05, 1)); P.d('head', D(0.25 * math.sin(t * 6.28), -0.45, 0.9))
        P.grip = {'l': 0.7, 'r': 0.7}
        poses.append(P)
    bake(arm, 'lookUp', poses, 24, palms)
    # sit: on a stool at the stall, forearms on the counter
    def seated(P, t, lean=0.12):
        P.d('spine_01', D(0, -0.02 - lean, 1)); P.d('spine_02', D(0, -0.05 - lean, 1)); P.d('spine_03', D(0, -0.08 - lean * 1.2 - 0.01 * math.sin(t * 6.28), 1))
        P.d('neck_01', D(0, -0.15, 1)); P.d('head', D(0, -0.12, 1))
        for sd, sx in (('l', 1), ('r', -1)):
            P.d('clavicle_' + sd, D(sx, 0.02, -0.1))
            P.d('thigh_' + sd, D(sx * 0.3, -1, -0.28)); P.d('calf_' + sd, D(sx * 0.06, 0.28, -1)); P.d('foot_' + sd, D(sx * 0.15, -1, -0.45))
            P.d('ball_' + sd, D(sx * 0.1, -1, -0.1))
            P.d('upperarm_' + sd, D(sx * 0.16, -0.55, -1)); P.d('lowerarm_' + sd, D(-sx * 0.3, -1, 0.08)); P.d('hand_' + sd, D(-sx * 0.35, -1, 0.0))
        P.hip = Vector((0, 0.03, -0.26)); P.grip = {'l': 0.35, 'r': 0.35}
    poses = []
    for k in range(4):
        t = k / 4; P = Pose(); seated(P, t); P.turns.append(('head', (0, 0, 1), 0.3 * math.sin(t * 6.28))); poses.append(P)
    bake(arm, 'sit', poses, 24, palms)
    # eat: seated, bowl in the left hand, chopsticks to the mouth, head dipping to meet them
    poses = []
    for k, up in enumerate((0, 0.5, 1, 1, 0.4, 0, 0, 0)):
        t = k / 8; P = Pose(); seated(P, t, 0.2)
        P.d('upperarm_l', D(0.2, -0.5, -1)); P.d('lowerarm_l', D(-0.45, -1, 0.35)); P.d('hand_l', D(-0.5, -0.8, 0.3)); P.grip['l'] = 0.6
        P.d('upperarm_r', D(-0.25, -0.5 + 0.2 * up, -1 + 0.3 * up)); P.d('lowerarm_r', D(0.3 + 0.2 * up, -1 + 0.4 * up, 0.25 + 0.9 * up)); P.d('hand_r', D(0.3, -1, 0.3 + 0.5 * up)); P.grip['r'] = 0.7
        P.d('head', D(0, -0.35 - 0.25 * up, 1)); poses.append(P)
    bake(arm, 'eat', poses, 5, palms)
    # cower: crouched with arms over the head (the first instant after gunfire)
    poses = []
    for k in range(4):
        P = Pose(); j = 0.01 * (1 if k % 2 else -1)
        P.d('spine_01', D(0, -0.4, 1)); P.d('spine_02', D(0, -0.7, 1)); P.d('spine_03', D(j, -0.9, 1)); P.d('neck_01', D(0, -1, 0.6)); P.d('head', D(0, -1, 0.2))
        for sd, sx in (('l', 1), ('r', -1)):
            P.d('clavicle_' + sd, D(sx, -0.2, 0.15))
            P.d('upperarm_' + sd, D(sx * 0.55, -0.55, 0.65)); P.d('lowerarm_' + sd, D(-sx * 0.85, 0.1, 0.35 + j * 3)); P.d('hand_' + sd, D(-sx * 0.6, 0.3, 0.2))
            th, ca, ft = leg_dirs(70, 125, 30, sx, spread=0.12); P.d('thigh_' + sd, th); P.d('calf_' + sd, ca); P.d('foot_' + sd, ft)
        P.hip = Vector((0, 0.08, -0.38)); P.grip = {'l': 0.5, 'r': 0.5}; poses.append(P)
    bake(arm, 'cower', poses, 3, palms)
    # runCover: running with the arms over the head
    poses = walk_cycle(dict(st, lean=st.get('lean', 0) + 0.15), 'run', 8)
    for P in poses:
        for sd, sx in (('l', 1), ('r', -1)):
            P.d('upperarm_' + sd, D(sx * 0.5, -0.45, 0.72)); P.d('lowerarm_' + sd, D(-sx * 0.8, 0.05, 0.38)); P.d('hand_' + sd, D(-sx * 0.6, 0.25, 0.2))
        P.d('head', D(0, -0.5, 1))
    bake(arm, 'runCover', poses, 2, palms)
    # listen: weight on one hip, arms folded, nodding now and then
    poses = []
    for k in range(8):
        t = k / 8; P = Pose(); stand_base(P, st, t)
        for sd, sx in (('l', 1), ('r', -1)):
            P.d('upperarm_' + sd, D(sx * 0.2, -0.32, -1)); P.d('lowerarm_' + sd, D(sx * -1, -0.3, 0.12)); P.d('hand_' + sd, D(sx * -0.6, -0.1, 0.4))
        P.turns.append(('head', (1, 0, 0), (0.12 if k in (2, 5) else 0.0) - 0.04)); P.turns.append(('head', (0, 0, 1), 0.08 * math.sin(t * 6.28)))
        P.hip = Vector((-0.025, 0, -0.008)); P.grip = {'l': 0.4, 'r': 0.4}
        th, ca, ft = leg_dirs(4, 12, 2, 1, spread=0.1); P.d('thigh_l', th); P.d('calf_l', ca); P.d('foot_l', ft)
        poses.append(P)
    bake(arm, 'listen', poses, 10, palms)
    # phoneCall: phone at the right ear, free hand gesturing, shifting weight
    poses = []
    for k in range(8):
        t = k / 8; P = Pose(); stand_base(P, st, t); g = math.sin(t * 6.28)
        P.d('upperarm_r', D(-0.32, -0.28, -0.75)); P.d('lowerarm_r', D(0.32, -0.25, 1)); P.d('hand_r', D(0.35, -0.1, 1)); P.grip['r'] = 0.6
        P.d('upperarm_l', D(0.22, -0.2 - 0.15 * max(0, g), -1)); P.d('lowerarm_l', D(-0.2 + 0.3 * g, -0.9, -0.2 + 0.45 * max(0, g))); P.d('hand_l', D(-0.1, -1, 0.2)); P.grip['l'] = 0.25
        P.d('head', D(-0.12, -0.08, 1)); P.turns.append(('head', (0, 0, 1), 0.25 * math.sin(t * 3.14)))
        P.hip = Vector((0.02 * g, 0, -0.006)); poses.append(P)
    bake(arm, 'phoneCall', poses, 12, palms)
    # watch: lifts the left wrist and checks the time
    poses = []
    for k, up in enumerate((0, 1, 1, 1, 0.3, 0)):
        t = k / 6; P = Pose(); stand_base(P, st, t)
        P.d('upperarm_l', D(0.25, -0.35 * up, -1 + 0.25 * up)); P.d('lowerarm_l', D(-0.75 * up, -0.6 * up - 0.1, -1 + 1.2 * up)); P.d('hand_l', D(-0.8 * up, -0.3, -1 + 1.0 * up)); P.grip['l'] = 0.5
        P.d('head', D(0.15 * up, -0.1 - 0.45 * up, 1)); poses.append(P)
    bake(arm, 'watch', poses, 10, palms)

# ------------------------------------------------------------------ the cast
SK = dict(light=0xd8b090, asian=0xd4a882, tan=0xb8855e, brown=0x8a5a3c, dark=0x5a3a28, pale=0xe2c0a2)
CAST = {
 # ----- ordinary people
 'salaryman': dict(gender='male', race={'asian': 0.9, 'caucasian': 0.1}, weight='average', height='max', hw=0.3,
     cols=dict(skin=SK['asian'], hair=0x121010, top=0xd8dade, legs=0x1b2030, shoes=0x0c0c0e, outer=0x1d2333, shirt=0xe4e6ea, tie=0x7a1622, belt=0x111111, stubble=0x3a3a40),
     look=dict(outer='suit', hair='short', volume=0.004), gear=('glasses',), style=dict(stride=1.05, swing=0.8)),
 'officeworker': dict(gender='female', race={'asian': 0.85, 'caucasian': 0.15}, weight='min', height='max', hw=0.4,
     cols=dict(skin=SK['pale'], hair=0x1a1210, top=0xe8e4dc, legs=0x2a2420, nylon=0x8e6c58, shoes=0x101010, outer=0xb89a72, skirt=0xb89a72, lips=0xa83a44, belt=0x5a4430),
     look=dict(outer='coat', skirt='coat', bare='calf', hair='bob', sole=0.006, volume=0.008), gear=('collar_up',), style=dict(stride=0.92, swing=0.7, spread=0.02, sway=1.4)),
 'student': dict(gender='male', race={'asian': 0.7, 'african': 0.3}, weight='min', height='min', hw=0.4,
     cols=dict(skin=SK['tan'], hair=0x1c1410, top=0x6a6e72, legs=0x16171b, shoes=0xe8e8e4, outer=0x7a7f86, phones=0xf2f2f2, led=0x40e8ff),
     look=dict(outer='hoodie', hair='short', volume=0.012, baggy_legs=1), gear=('hood_down', 'headphones'), style=dict(stride=0.95, swing=0.5, pockets=0, hunch=0.35, out=0.05)),
 'courier': dict(gender='male', race={'caucasian': 0.5, 'asian': 0.5}, weight='average', muscle='max',
     cols=dict(skin=SK['light'], hair=0x2a1c12, top=0x26282c, legs=0x202226, shoes=0x2a2a2a, outer=0xd8c41c, reflect=1, cap=0x1c2228, pack=0x1f6a5a, packled=0x4dffc4, boots=0x1a1a1a, stubble=0x4a3a30),
     look=dict(outer='poncho', hair='short'), gear=('cap', 'deliverybox'), style=dict(stride=1.15, swing=1.0)),
 'grandma': dict(gender='female', age='old', race={'asian': 1.0}, weight='average',
     cols=dict(skin=SK['asian'], hair=0xb8b4ae, top=0x6a2a34, legs=0x3a3838, shoes=0x2a2220, outer=0x5a2430, skirt=0x48464a, iris=0x1a1410),
     look=dict(outer='cardigan', skirt='long', hair='bun', bare='calf'), gear=('bun',), style=dict(stride=0.6, swing=0.45, hunch=0.9, lean=0.12, walkframes=34, spread=0.07)),
 'vendor': dict(gender='male', race={'asian': 1.0}, weight='max', muscle='average',
     cols=dict(skin=SK['tan'], hair=0x151515, top=0xe6e6e0, legs=0x1e1e22, shoes=0x222222, outer=0x1a2a4a, skirt=0x1a2a4a, band=0xf2f2f2, stubble=0x2a2a2e),
     look=dict(outer='apron', skirt='apron', sleeves='short', hair='buzz'), gear=('headband',), style=dict(stride=0.9, swing=0.8)),
 'clubber': dict(gender='female', race={'caucasian': 0.4, 'asian': 0.6}, weight='min', muscle='average', height='max', hw=0.2,
     cols=dict(skin=SK['light'], hair=0xff3c9a, top=0x111114, legs=0x101012, nylon=0x2a2226, shoes=0x0e0e10, boots=0x0e0e10, outer=0x9a1426, skirt=0x1c1c20, lips=0xd0306a, led=0xff3c9a, cuff=0xff3c9a, cuffglow=0.6),
     look=dict(outer='jacket', cropped=1, skirt='mini', bare='all', hair='long', sole=0.02), gear=('ponytail',), style=dict(stride=0.95, swing=0.8, spread=0.015, sway=1.6)),
 # ----- cyber humans
 'chromearm': dict(gender='male', race={'african': 0.7, 'caucasian': 0.3}, weight='average', muscle='max', height='max', hw=0.5,
     cols=dict(skin=SK['brown'], hair=0x0e0c0c, top=0x4a5a3a, legs=0x3c3a30, shoes=0x1a1814, boots=0x1a1814, belt=0x141414, led=0x38e8ff, chrome=0xb0b8be, stubble=0x1a1414),
     look=dict(sleeves='none', hair='buzz', cargo=1), chrome=('arm_l', 'hand_l'), tattoo=('r', tattoo_lines(0x38e8ff)), gear=('spineled', 'shoulderplate', 'neckports'), plate_side='l',
     style=dict(stride=1.1, swing=0.9, out=0.03)),
 'visor': dict(gender='female', race={'asian': 0.8, 'caucasian': 0.2}, weight='min', height='max', hw=0.5,
     cols=dict(skin=SK['pale'], hair=0xe8eef2, top=0x101216, legs=0x1a1c22, shoes=0xe8eaec, outer=0xd8dce0, led=0x3cf0ff, lips=0x6a4a5a),
     look=dict(outer='jacket', hair='bob', volume=0.008), gear=('visor', 'neckports'), facefx=(fx_cheek_lines(0x3cf0ff),), topfx=top_led_seams(0x3cf0ff),
     style=dict(stride=1.0, swing=0.7, spread=0.02, sway=1.2)),
 'bruiser': dict(gender='male', race={'caucasian': 0.6, 'african': 0.4}, weight='max', muscle='max', height='max', hw=0.8,
     cols=dict(skin=SK['light'], hair=0x2a2420, top=0x2a2c2e, legs=0x2c2a28, shoes=0x101010, outer=0x4a2e1e, skirt=0x4a2e1e, eyeglow=0xff2a1a, eyeside='l', led=0xff3a1a, chrome=0x8e979e, stubble=0x3a3028),
     look=dict(outer='coat', skirt='coat', hair='buzz'), chrome=('hand_l', 'hand_r'), facefx=(fx_plate('l'),), gear=('eyepiece', 'collar_up'),
     style=dict(stride=1.0, swing=0.7, out=0.08, spread=0.08, sway=0.7, walkframes=30)),
 'netrunner': dict(gender='female', race={'african': 0.5, 'asian': 0.5}, weight='min', muscle='average',
     cols=dict(skin=SK['dark'], hair=0x0e0e10, top=0x1a1c1e, legs=0x2a2c26, shoes=0x26282c, outer=0x4a4e3a, led=0xc04cff),
     look=dict(outer='hoodie', baggy_legs=1), gear=('hood_up', 'fibre', 'straps'), facefx=(fx_mask(0x141418, 0xc04cff), fx_cheek_lines(0xc04cff, 'r')),
     style=dict(stride=0.95, swing=0.5, hunch=0.3, pockets=0)),
 'executive': dict(gender='male', race={'asian': 0.6, 'caucasian': 0.4}, weight='average', height='max', hw=0.4,
     cols=dict(skin=SK['light'], hair=0x6a6a6e, top=0xe0e0e4, legs=0x3a3c42, shoes=0x0a0a0a, outer=0x3e4048, shirt=0x15151a, tie=0xc8a040, eyeglow=0xffb43a, eyeside='r', led=0xffb43a, chrome=0xc8ccd0),
     look=dict(outer='suit', hair='short'), chrome=('hand_r',), facefx=(fx_temple(0xffb43a),), gear=(),
     style=dict(stride=1.05, swing=0.6)),
}

if __name__ == '__main__':
    reset()
    only = None
    if '--render' in sys.argv:
        k = sys.argv.index('--render'); only = sys.argv[k + 1].split(',')
    rigs = []
    for nm, sp in CAST.items():
        if only and nm not in only and only != ['all']: continue
        arm, ob, p = build(nm, sp)
        palms = {sd: rest_palm(arm, sd) for sd in ('l', 'r')}
        USE = None if '--render' in sys.argv else (BASE_CLIPS | CLIPS.get(nm, set()))
        if '--noanim' not in sys.argv: clips(arm, sp.get('style', {}), palms)
        rigs.append(arm)
    mt = bpy.data.materials.new('people'); mt.use_nodes = True
    bsdf = mt.node_tree.nodes['Principled BSDF']
    vc = mt.node_tree.nodes.new('ShaderNodeVertexColor'); vc.layer_name = 'Col'
    mt.node_tree.links.new(vc.outputs['Color'], bsdf.inputs['Base Color'])
    mt.node_tree.links.new(vc.outputs['Color'], bsdf.inputs['Emission Color'])
    uvn = mt.node_tree.nodes.new('ShaderNodeUVMap'); sep = mt.node_tree.nodes.new('ShaderNodeSeparateXYZ')
    mt.node_tree.links.new(uvn.outputs['UV'], sep.inputs['Vector'])
    mul = mt.node_tree.nodes.new('ShaderNodeMath'); mul.operation = 'MULTIPLY'; mul.inputs[1].default_value = 6.0
    mt.node_tree.links.new(sep.outputs['X'], mul.inputs[0]); mt.node_tree.links.new(mul.outputs[0], bsdf.inputs['Emission Strength'])
    mt.node_tree.links.new(sep.outputs['Y'], bsdf.inputs['Metallic'])
    bsdf.inputs['Roughness'].default_value = 0.6
    for o in bpy.data.objects:
        if o.type == 'MESH':
            o.data.materials.clear(); o.data.materials.append(mt)
            ca = o.data.color_attributes
            for a in [a for a in ca if a.name != 'Col']: ca.remove(a)
            if 'Col' in ca: ca.active_color = ca['Col']; ca.render_color_index = ca.active_color_index
            for u in [u for u in o.data.uv_layers if u.name != 'UVMap']: o.data.uv_layers.remove(u)
    if '--render' in sys.argv:
        k = sys.argv.index('--render'); clipname = sys.argv[k + 2] if len(sys.argv) > k + 2 else 'idle'
        sc = bpy.context.scene; sc.render.engine = 'CYCLES'; sc.cycles.samples = 16; sc.cycles.device = 'CPU'
        closeup = '--face' in sys.argv
        sc.render.resolution_x, sc.render.resolution_y = (1400, 700) if not closeup else (1200, 500)
        n = len(rigs)
        for i, a in enumerate(rigs):
            a.location = ((i - (n - 1) / 2) * 0.75, 0, 0) if '--side' not in sys.argv else (0, (i - (n - 1) / 2) * 1.1, 0)
            if a.animation_data:
                for t in a.animation_data.nla_tracks: t.mute = not t.name.endswith('|' + clipname)
        frames = [int(x) for x in sys.argv[k + 3].split(',')] if len(sys.argv) > k + 3 else [1]
        sc.frame_set(frames[0])
        cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); sc.collection.objects.link(cam); sc.camera = cam
        if closeup:
            cam.location = (0, -2.4, 1.62); cam.rotation_euler = (math.radians(90), 0, 0); cam.data.type = 'ORTHO'; cam.data.ortho_scale = max(1.0, n * 0.75)
        else:
            cam.location = (1.2, -7.5, 1.1); cam.rotation_euler = (math.radians(89), 0, math.radians(9)); cam.data.lens = 38
            if '--side' in sys.argv: cam.location = (7.5, 0, 1.0); cam.rotation_euler = (math.radians(89), 0, math.radians(90)); cam.data.lens = 30
        for loc, e in (((2, -3, 4), 900), ((-3, -2, 2), 300), ((0, 3, 3), 500), ((5, 1, 3), 700)):
            l = bpy.data.objects.new('l', bpy.data.lights.new('l', 'AREA')); l.data.energy = e; l.data.size = 2; sc.collection.objects.link(l); l.location = loc
            l.rotation_euler = (Vector((0, 0, 1.0)) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
        w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[1].default_value = 0.25
        sc.cycles.samples = 8
        for fr in frames:
            sc.frame_set(fr)
            sc.render.filepath = '/tmp/nft/render_%s_%s%s.png' % (clipname, fr, '_face' if closeup else ''); bpy.ops.render.render(write_still=True)
            print('rendered', sc.render.filepath)
    else:
        bpy.ops.object.select_all(action='DESELECT')
        for a in rigs:
            a.select_set(True)
            for c in a.children_recursive: c.select_set(True)
        os.makedirs(os.path.join(ROOT, 'tools/raw'), exist_ok=True)
        bpy.ops.export_scene.gltf(filepath=os.path.join(ROOT, 'tools/raw/people.glb'), export_format='GLB', use_selection=True, export_yup=True,
            export_materials='EXPORT', export_vertex_color='ACTIVE', export_normals=True, export_texcoords=True, export_skins=True, export_animations=True,
            export_animation_mode='NLA_TRACKS', export_extras=False, export_def_bones=False, export_optimize_animation_size=True)
        print('exported people', flush=True)

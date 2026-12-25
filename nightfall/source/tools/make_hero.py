"""The hunter for the opening film: the man from the storyboards with photographic skin, hair and worn leather.

Body, skin, hair, eyes and clothes start from the MakeHuman data (CC0, see mhdata.py); the leather is Poly Haven's
"brown_leather" (CC0, out of the npm package fitout-assets); the forearm is the one from make_viewmodel.py.
    /tmp/bvenv/bin/python tools/make_hero.py                      writes tools/raw/hero/*
    ... --look face|body [--clip NAME --frame N]                  a Cycles still in /tmp/hero instead
pack_hero.sh turns the result into models/hero.*"""
import sys, os, math, random, json
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import numpy as np, bpy, bmesh
from mathutils import Vector, Matrix
import mhdata as mh, uvpaint as up
import make_viewmodel as vm                                 # empties the scene, so first
import make_troops as mt, make_people as mp
from make_people import VW, OBJ_G, S

OUT = os.path.join(HERE, 'raw', 'hero'); FIT = os.environ.get('FITOUT', '/tmp/ext2/fitt')
ARG = lambda k, d=None: sys.argv[sys.argv.index(k) + 1] if k in sys.argv else d
SPEC = dict(gender='male', race={'caucasian': 1.0}, muscle='max', weight='average', height='max', hw=0.5, tall=1.86)
FACE = {'head/head-rectangular': .35, 'head/head-square': .25, 'head/head-age-incr': .45, 'head/head-fat-decr': .55, 'cheek/l-cheek-bones-incr': .55, 'cheek/l-cheek-volume-decr': .5, 'cheek/l-cheek-inner-decr': .2,
        'chin/chin-width-incr': .35, 'chin/chin-prominent-incr': .35, 'chin/chin-jaw-drop-incr': .3, 'chin/chin-height-incr': .15, 'chin/chin-bones-incr': .4, 'chin/chin-cleft-incr': .25,
        'eyebrows/eyebrows-trans-forward': .55, 'eyebrows/eyebrows-trans-down': .45, 'eyebrows/eyebrows-angle-down': .15, 'forehead/forehead-trans-backward': .15, 'forehead/forehead-temple-decr': .3,
        'nose/nose-hump-incr': .35, 'nose/nose-scale-vert-incr': .1, 'nose/nose-point-width-decr': .2, 'nose/nose-greek-incr': .15,
        'eyes/l-eye-height2-decr': .45, 'eyes/l-eye-height1-decr': .15, 'eyes/l-eye-scale-decr': .15, 'eyes/l-eye-bag-incr': .4, 'eyes/l-eye-corner2-down': .15,
        'mouth/mouth-scale-horiz-incr': .15, 'mouth/mouth-upperlip-height-decr': .3, 'mouth/mouth-lowerlip-height-decr': .2, 'mouth/mouth-laugh-lines-in': .5, 'mouth/mouth-angles-down': .15, 'neck/neck-scale-horiz-incr': .3}
WARP = None
if getattr(mh, 'PERSON', None): SPEC, FACE, WARP = mh.PERSON                                # make_boss.py borrows this file for a man of its own
EXPR = {'blink': {'eye-left-closure': 1, 'eye-right-closure': 1}, 'frown': {'eyebrows-left-down': 1, 'eyebrows-right-down': 1, 'eye-left-slit': .35, 'eye-right-slit': .35}, 'open': {'mouth-open': .42, 'mouth-part-later': .2}, 'press': {'mouth-compression': .8, 'mouth-elevation': .4}, 'wide': {'mouth-retraction': .5, 'mouth-open': .22}, 'narrow': {'mouth-pursing': .5, 'mouth-open': .16}}

# ------------------------------------------------------------------ body
_, BASE, FV, FU, UV = mh.base()
def shaped(spec, extra=None):
    vs = np.array(_body(dict(spec, tall=None)), float); mh.shape(vs, FACE)
    if extra: mh.shape(vs, {'expression/units/caucasian/' + k: w for k, w in extra.items()})
    if WARP: WARP(vs)
    return vs
_body = mp.body
RAW = shaped(SPEC); FLOOR = RAW[:, 1].min(); SCALE = SPEC['tall'] / ((max(RAW[i][1] for f in OBJ_G['body'] for i in f) - FLOOR) * S)
def grown(vs): o = vs.copy(); o[:, [0, 2]] *= SCALE; o[:, 1] = FLOOR + (o[:, 1] - FLOOR) * SCALE; return o
def world(vs): return np.stack([vs[:, 0] * S, -vs[:, 2] * S, vs[:, 1] * S + .845], 1)
BODY = grown(RAW); mp.body = lambda spec: BODY.tolist()
P = world(BODY)

def weights_of(refs, w):
    out = []
    for r, k in zip(refs, w):
        d = {}
        for i, a in zip(r, k):
            for b, v in VW.get(int(i), {}).items(): d[b] = d.get(b, 0) + v * max(0, a)
        top = sorted(d.items(), key=lambda t: -t[1])[:4]; s = sum(v for _, v in top) or 1; out.append({b: v / s for b, v in top})
    return out
class Part:
    """points (metres, z up), faces, their picture coordinates and bone weights"""
    def __init__(self, name, co, faces, fuv, uv, w): self.name, self.co, self.faces, self.fuv, self.uv, self.w, self.keys = name, np.array(co, float), faces, fuv, np.array(uv, float), w, {}
    def keep(self, test):
        k = [i for i, f in enumerate(self.faces) if test(i, f)]; self.faces = [self.faces[i] for i in k]; self.fuv = [self.fuv[i] for i in k]; return self
    def tris(self, extra=()):
        t = up.tri_faces(self.faces); a = np.array([[self.fuv[i][j] for j in c] for i, c in t]); b = np.array([[self.faces[i][j] for j in c] for i, c in t]); return self.uv[a], b
    def normals(self):
        n = np.zeros_like(self.co); t = np.array([[f[j] for j in c] for i, c in up.tri_faces(self.faces) for f in [self.faces[i]]]); q = np.cross(self.co[t[:, 1]] - self.co[t[:, 0]], self.co[t[:, 2]] - self.co[t[:, 0]])
        for k in range(3): np.add.at(n, t[:, k], q)
        return n / (np.linalg.norm(n, axis=1, keepdims=True) + 1e-12)
    def map(self, size):
        uv, b = self.tris(); a = np.concatenate([self.co, self.normals()], 1)[b]; return up.raster(uv, a, size)
    def object(self, material, smooth=True):
        used = sorted({i for f in self.faces for i in f}); at = {v: k for k, v in enumerate(used)}; me = bpy.data.meshes.new(self.name); me.from_pydata([tuple(self.co[i]) for i in used], [], [[at[i] for i in f] for f in self.faces])
        l = me.uv_layers.new(name='UVMap'); l.data.foreach_set('uv', [c for f in self.fuv for i in f for c in self.uv[i]]); o = bpy.data.objects.new(self.name, me); bpy.context.scene.collection.objects.link(o); me.materials.append(material)
        me.polygons.foreach_set('use_smooth', [smooth] * len(me.polygons)); g = {}
        for k, i in enumerate(used):
            for b, w in self.w[i].items(): g.setdefault(b, []).append((k, w))
        for b, l in g.items():
            vg = o.vertex_groups.new(name=b)
            for k, w in l: vg.add([k], w, 'REPLACE')
        if self.keys:
            o.shape_key_add(name='Basis')
            for n, c in self.keys.items():
                sk = o.shape_key_add(name=n, from_mix=False); sk.value = 0; sk.data.foreach_set('co', c[used].ravel())
        return o
def body_part(name, test):
    k = [i for i, f in enumerate(FV) if max(f) < 13380 and test(f)]; return Part(name, P, [list(dict.fromkeys(FV[i].tolist())) for i in k], [[int(FU[i][FV[i].tolist().index(v)]) for v in dict.fromkeys(FV[i].tolist())] for i in k], UV, [VW.get(i, {}) for i in range(len(P))])
def worn(name):
    q = mh.Proxy(name); p = Part(name, world(q.fit(BODY)), q.faces, q.fuv, q.uv, weights_of(q.refs, q.w)); p.q = q; return p
J = {}
def joint(n):
    if n not in J: idx = sorted({i for f in OBJ_G['joint-' + n] for i in f}); J[n] = P[idx].mean(0)
    return J[n]
EL, ER = joint('l-eye'), joint('r-eye'); M = (EL + ER) / 2; REG = mp.REG

# ------------------------------------------------------------------ skin
SKIN = 2048
BOXES = [((1262, 340, 2048, 1740), 1.44, (6, 6)), ((676, 1490, 1146, 2048), 1.70, (1220, 6)), ((190, 20, 1260, 420), .75, (1220, 960)), ((0, 0, 2048, 2048), .37, (1220, 1280))]    # box in MakeHuman's picture, enlargement, place on ours
def resheet(p, only=None):
    """move a part's picture coordinates to the new sheet, face by face"""
    uv, at = [], {}; fuv = []
    for f in p.fuv:
        q = p.uv[f] * 2048; q[:, 1] = 2048 - q[:, 1]; c = q.mean(0); k = next(i for i, (b, *_) in enumerate(BOXES) if ((q > b[:2]) & (q < b[2:])).all()); (x0, y0, _, _), s, o = BOXES[k]; row = []
        for i in f:
            if (i, k) not in at: at[i, k] = len(uv); x, y = p.uv[i] * 2048; uv.append(((o[0] + (x - x0) * s) / SKIN, 1 - (o[1] + (2048 - y - y0) * s) / SKIN))
            row.append(at[i, k])
        fuv.append(row)
    p.uv, p.fuv = np.array(uv), fuv; return p
def skin():
    """head and hands on a sheet of their own, the photograph enlarged and given pores, stubble and a scar"""
    from PIL import Image
    nz = joint('neck')[2]; rh, re = joint('r-hand'), joint('r-elbow')
    head = resheet(body_part('skin', lambda f: all(REG[i] in ('head', 'neck', 'torso') for i in f) and P[f].mean(0)[2] > nz - .13 and abs(P[f].mean(0)[0]) < .14))
    hand = resheet(body_part('hand', lambda f: all(REG[i] in ('hand', 'forearm') for i in f) and P[f].mean(0)[0] < 0 and (P[f].mean(0) - rh) @ (rh - re) > -.012))
    photo = Image.open(mh.texture('skin_middleage_caucasian_male.jpg')); sheet = Image.new('RGB', (SKIN, SKIN), (190, 140, 112))
    for box, s, o in BOXES[::-1]: q = photo.crop(box); sheet.paste(q.resize((int(q.width * s), int(q.height * s)), Image.LANCZOS), o)
    c = np.asarray(sheet, 'f4') / 255; pos = np.zeros((SKIN, SKIN, 6), 'f4'); hit = np.zeros((SKIN, SKIN), bool)
    for p in (head, hand): a, h = p.map(SKIN); pos[h] = a[h]; hit |= h
    p = pos[..., :3]; n = pos[..., 3:]; d = p - M; x, y, z = np.abs(d[..., 0]), d[..., 1], d[..., 2]; isface = up.step(nz - .14, nz - .12, p[..., 2]) * (np.abs(p[..., 0]) < .2)
    mouth = joint('mouth') - M; L = c.mean(-1)
    # tone: weathered, a little ruddy, darker round the eyes; MakeHuman's man is pale and pink
    fine = L - up.blur(L, 9); mid = up.blur(L, 9) - up.blur(L, 40); c = c + (fine * .9 + mid * .35)[..., None]; g = np.array((.86, .74, .655)); c = np.clip(c, 0, 1) ** 1.18 * g / g.max() * .96
    mott = up.noise(p, 90, 1, 3); c *= (.90 + .20 * mott)[..., None]; warm = up.near(d, (0, -.005, -.035), (.026, .05, .02)) * .8 + sum(up.near(d, (s * .052, .02, -.040), (.030, .05, .026)) for s in (1, -1)) * .55 + sum(up.near(d, (s * .078, .10, -.02), (.03, .04, .04)) for s in (1, -1)) * .5
    c = c * (1 - warm[..., None] * np.array((.02, .16, .17)))
    for s, e in ((1, EL - M), (-1, ER - M)): k = up.near(d, (e[0], e[1] - .01, e[2] - .012), (.026, .04, .019)) * isface; c = c * (1 - k[..., None] * np.array((.24, .30, .26)))
    # stubble: thousands of short dark hairs, thickest on the chin and lip
    lips = up.step(.035, .085, up.blur((c[..., 0] - c[..., 1]) - .62 * c[..., 0] * .5, 2)) * up.near(d, mouth * (0, 1, 1), (.040, .05, .018)) ** .4
    jaw = up.step(-.030, -.066, z - .30 * np.maximum(0, y - .02) + .006 * (up.noise(p, 160, 3, 2) - .5)) * up.step(.122, .085, y); lipband = up.near(d, (0, mouth[1] - .012, mouth[2] + .014), (.040, .05, .013)); burns = up.step(.050, .066, x) * up.step(.086, .066, y) * up.step(.030, .058, y) * up.step(.034, .004, z)
    beard = np.clip(np.maximum(np.maximum(jaw, lipband ** .6), burns * .8), 0, 1) * up.step(-.150, -.105, z) * (1 - np.clip(lips * 1.3, 0, 1)) * isface; beard *= .65 + .5 * up.noise(p, 55, 9, 2)
    r = np.random.default_rng(3); dots = np.zeros((SKIN, SKIN), 'f4')
    big = np.zeros_like(hit); big[:, :1210] = True; ys, xs = np.nonzero((beard > .05) & hit & big); pick = r.random(len(ys)) < beard[ys, xs] * .085; ys, xs = ys[pick], xs[pick]; ln = r.integers(2, 6, len(ys)); an = r.normal(0, .5, len(ys)) + (.0); dk = r.uniform(.30, .80, len(ys))
    for t in range(6): m = ln > t; yy = np.clip((ys + np.sin(an) * t).astype(int), 0, SKIN - 1); xx = np.clip((xs + np.cos(an) * t).astype(int), 0, SKIN - 1); np.maximum.at(dots, (yy[m], xx[m]), dk[m] * (1 - t / 9))
    dots = np.maximum(dots, up.blur(dots, .6) * 1.1); hair = np.array((.115, .078, .056)); shade = np.clip(beard, 0, 1) * .62; grey = c.mean(-1, keepdims=True); c = grey + (c - grey) * .80; c = c * (1 - shade[..., None] * np.array((.60, .52, .44))); c = c + (hair - c) * (np.clip(dots, 0, 1) * .78)[..., None]
    # scalp under the hair, brows' shadow, a fresh cut on the cheek, an old scar through the brow, grime
    scalp = SCALP(p); fuzz = scalp * (.72 + .28 * up.noise(p, 900, 5)); c = c + (hair * .9 - c) * (fuzz * .86)[..., None]
    def cut_(a, b, w): a, b = np.array(a), np.array(b); t = np.clip(((d - a) @ (b - a)) / ((b - a) @ (b - a)), 0, 1); return 1 - up.step(w * .35, w, np.linalg.norm(d - (a + (b - a) * t[..., None]), axis=-1) + .0010 * (up.noise(p, 700, 2) - .5))
    fresh = cut_((.050, -.006, -.018), (.066, .008, -.040), .0016); halo = cut_((.050, -.006, -.018), (.066, .008, -.040), .008); old = cut_((-.034, -.03, .034), (-.040, -.03, .006), .0014)
    c = c * (1 - halo[..., None] * np.array((.04, .22, .20))); c = c + (np.array((.16, .012, .012)) - c) * (fresh * .92)[..., None]; c = c + (np.array((.78, .60, .53)) - c) * (old * .55)[..., None]
    dirt = up.step(.50, .85, up.noise(p, 60, 21, 4)) * isface; c *= (1 - .16 * dirt)[..., None]; ishand = hit & (p[..., 0] < -.2); c[ishand] *= .86
    # relief: pores from the photograph's own fine detail plus creases; hairs and the cut stand proud
    pores = up.noise(p, 1500, 11) - .5; crease = up.noise(p * np.array((1, 1, 2.6)), 260, 12, 2) - .5; h = fine * 7 + pores * .55 + crease * .30 + dots * 1.0 - fresh * 1.6 + old * .8
    forehead = up.near(d, (0, -.03, .055), (.055, .05, .030)); h += forehead * .9 * np.sin((z + .0022 * np.sin(d[..., 0] * 60)) * 2 * math.pi / .0125) ** 3 * -.55; nrm = up.normal(up.blur(h, .7), .55); nrm[~hit] = (0, 0, 1)
    oil = up.near(d, (0, -.02, -.02), (.020, .05, .040)) + up.near(d, (0, -.03, .045), (.045, .05, .030)); rough = .56 - .14 * np.clip(oil, 0, 1) + .10 * (mott - .5) - .10 * np.clip(lips, 0, 1) + .16 * np.clip(beard, 0, 1) + .22 * scalp + .5 * pores * .2
    c, rough = up.spread(c, hit), up.spread(rough, hit); return (head, hand), c, nrm, rough
def SCALP(p):
    """1 where his hair grows: a high, slightly receding line, short round the ears"""
    d = p - M; x, y, z = np.abs(d[..., 0]), d[..., 1], d[..., 2]; line = .066 + .010 * up.step(.010, .042, x) - .030 * up.step(.044, .062, x) - .060 * up.step(.030, .075, y) - .040 * up.step(.085, .125, y); w = .006 * (up.noise(p, 300, 8, 2) - .5) * 2
    ear = up.near(d, (.080, .098, -.015), (.026, .030, .046)); return up.step(-.004, .009, z - line + w) * (1 - up.step(.05, .4, ear)) * up.step(-.095, -.080, z)

# ------------------------------------------------------------------ clothes
def subdivide(p, times=1):
    """smooth subdivision of a part: points, pictures and weights together"""
    for _ in range(times):
        me = bpy.data.meshes.new('t'); me.from_pydata([tuple(c) for c in p.co], [], p.faces); l = me.uv_layers.new(name='UVMap'); l.data.foreach_set('uv', [c for f in p.fuv for i in f for c in p.uv[i]]); o = bpy.data.objects.new('t', me); bpy.context.scene.collection.objects.link(o)
        names = sorted({b for d in p.w for b in d}); [o.vertex_groups.new(name=b) for b in names]; at = {b: k for k, b in enumerate(names)}
        for i, d in enumerate(p.w):
            for b, w in d.items(): o.vertex_groups[at[b]].add([i], w, 'REPLACE')
        m = o.modifiers.new('s', 'SUBSURF'); m.levels = m.render_levels = 1; m.boundary_smooth = 'PRESERVE_CORNERS'; dg = bpy.context.evaluated_depsgraph_get(); e = o.evaluated_get(dg).to_mesh(); co = np.empty(len(e.vertices) * 3); e.vertices.foreach_get('co', co)
        q = Part(p.name, co.reshape(-1, 3), [list(f.vertices) for f in e.polygons], [list(f.loop_indices) for f in e.polygons], [tuple(x.uv) for x in e.uv_layers[0].data], [{names[g.group]: g.weight for g in v.groups if g.weight > .004} for v in e.vertices]); q.tag = np.repeat(p.tag, [len(f) for f in p.faces]) if hasattr(p, 'tag') else None
        o.evaluated_get(dg).to_mesh_clear(); bpy.data.objects.remove(o); p = q
    return p
def repack(p, margin=.004):
    """spread the picture islands over a sheet of their own; p.old keeps where each corner was"""
    o = p.object(bpy.data.materials.new('t')); bpy.context.view_layer.objects.active = o; bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); old = np.array([p.uv[i] for f in p.fuv for i in f]); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.select_all(action='SELECT')
    bpy.ops.uv.average_islands_scale(); bpy.ops.uv.pack_islands(rotate=False, margin=margin, shape_method='CONCAVE'); bpy.ops.object.mode_set(mode='OBJECT'); uv = np.empty(len(old) * 2); o.data.uv_layers[0].data.foreach_get('uv', uv); k = 0; fuv = []
    for f in p.fuv: fuv.append(list(range(k, k + len(f)))); k += len(f)
    p.uv, p.fuv, p.old = uv.reshape(-1, 2), fuv, old; bpy.data.objects.remove(o); return p
def limb(p):
    """for every point: how far down the arm (0 shoulder, 1 elbow, 2 wrist), else -1"""
    t = np.full(p.shape[:-1], -1.0, 'f4')
    for s in 'lr':
        a, e, h = joint(s + '-shoulder'), joint(s + '-elbow'), joint(s + '-hand'); u = ((p - a) @ (e - a)) / ((e - a) @ (e - a)); v = ((p - e) @ (h - e)) / ((h - e) @ (h - e)); arm = (p[..., 0] * (1 if s == 'l' else -1)) > abs(a[0]) - .015; t = np.where(arm, np.where(v > 0, 1 + v, np.clip(u, 0, 1)), t)
    return t
def folds(p, seed=0):
    """height of the creases in heavy leather, metres: rings where the arms bend and stack, long pulls across the body"""
    t = limb(p); arm = t >= 0; w = up.noise(p * np.array((1, 1, 1)), 9, 40 + seed, 2) - .5; ring = np.sin((t * 21 + w * 5.0 + 1.2 * np.sin(p[..., 1] * 45)) * 1.0); sharp = np.sign(ring) * np.abs(ring) ** .7; elbow = np.exp(-((t - 1.02) / .22) ** 2) + .75 * np.exp(-((t - 1.75) / .30) ** 2) + .25
    a = (sharp * .0034 * elbow + (up.noise(p, 26, 3 + seed, 3) - .5) * .008) * arm; q = p * np.array((1, 1, .62)) + np.stack([p[..., 2] * .25 * np.sign(p[..., 0]), 0 * p[..., 0], 0 * p[..., 0]], -1); r = np.abs(up.noise(q, 11, 7 + seed, 3) - .5) * 2; b = (r ** .8 * .010 + (up.noise(p, 30, 9, 2) - .5) * .003) * ~arm; return a + b
CLOTH = 2048
def coat():
    """the jacket out of MakeHuman's suit, in leather, collar up, left sleeve pushed back off the metal forearm"""
    p = worn('outfit_male_casualsuit05'); photo = up.read(mh.texture('outfit_male_casualsuit05.jpg')); c = np.array([photo[int(np.clip(1 - p.uv[f][:, 1].mean(), 0, .999) * 2048), int(np.clip(p.uv[f][:, 0].mean(), 0, .999) * 2048)] for f in p.fuv]); tag = np.where((c[:, 2] > c[:, 0] * 1.18) & (p.co[[f[0] for f in p.faces]][:, 2] < 1.12), 2, 0)
    # shirt or jacket: decided for a whole loose piece at once, by how much red there is in it
    uf = list(range(len(p.uv)))
    def find(i):
        while uf[i] != i: uf[i] = uf[uf[i]]; i = uf[i]
        return i
    for f in p.fuv:
        for i in f[1:]: uf[find(i)] = find(f[0])
    red = {}
    for f, q in zip(p.fuv, c): red.setdefault(find(f[0]), []).append(q)
    for k, f in enumerate(p.fuv):
        q = np.array(red[find(f[0])]); s = (q.max(1) - q.min(1)).mean(); tag[k] = 2 if tag[k] == 2 or q[:, 2].mean() > q[:, 0].mean() * 1.18 else 1 if (q[:, 0] - q[:, 1]).mean() > .035 else 0
    p.tag = tag; return p
class Sew:
    """extra pieces cut from the same hide: collar, straps, cuffs, gloves, zip"""
    def __init__(self, p): self.p = p; self.co = [tuple(c) for c in p.co]; self.at = np.array(p.co); self.uv = [tuple(u) for u in p.uv]; self.plain = tuple(p.uv[p.fuv[0][0]])
    def add(self, co, faces, tag, uv=None, fuv=None, w=None):
        co = np.array([tuple(c) for c in co], float); b = len(self.co); self.co += [tuple(c) for c in co]; self.p.faces += [[i + b for i in f] for f in faces]
        if w is None:
            w = []
            for c in co:
                d = np.linalg.norm(self.at - c, axis=1); k = np.argsort(d)[:4]; v = 1 / (d[k] + 1e-3); v /= v.sum(); g = {}
                for i, a in zip(k, v):
                    for bn, x in self.p.w[i].items(): g[bn] = g.get(bn, 0) + x * a
                w.append(g)
        self.p.w += list(w); u0 = len(self.uv)
        if uv is None:                                                              # each face laid flat in metres
            fuv = []; me = bpy.data.meshes.new('t'); me.from_pydata([tuple(c) for c in co], [], faces); me.uv_layers.new(); o = bpy.data.objects.new('t', me); bpy.context.scene.collection.objects.link(o); bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o
            bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=1.2, island_margin=.02); bpy.ops.object.mode_set(mode='OBJECT'); uv = [tuple(l.uv) for l in o.data.uv_layers[0].data]; fuv = [list(f.loop_indices) for f in o.data.polygons]; bpy.data.objects.remove(o)
        self.uv += [tuple(u) for u in uv]; self.p.fuv += [[i + u0 for i in f] for f in fuv]; self.p.tag = np.concatenate([self.p.tag, np.full(len(faces), tag)])
    def grid(self, rows, thick, tag, closed=False, w=None):
        """a sheet through rows of points, given thickness"""
        b = bmesh.new(); v = [[b.verts.new(c) for c in r] for r in rows]; n = len(rows[0])
        for a, c in zip(v, v[1:]):
            for j in range(n if closed else n - 1): b.faces.new((a[j], a[(j + 1) % n], c[(j + 1) % n], c[j]))
        bmesh.ops.recalc_face_normals(b, faces=b.faces[:]); bmesh.ops.solidify(b, geom=b.faces[:], thickness=thick); e = [x for x in b.edges if len(x.link_faces) == 2 and x.calc_face_angle(0) > 1.0]; bmesh.ops.bevel(b, geom=e, offset=thick * .3, segments=1, affect='EDGES'); self.solid(b, tag, w)
    def solid(self, b, tag, w=None):
        b.verts.index_update(); co = [v.co.copy() for v in b.verts]; f = [[v.index for v in x.verts] for x in b.faces]; b.free(); self.add(co, f, tag, w=[w] * len(co) if w else None)
    def done(self): self.p.co = np.array(self.co); self.p.uv = np.array(self.uv); return self.p
ROLL = 1.36                                                 # where the left sleeve ends, on limb()'s scale
def tailor(p):
    from mathutils.bvhtree import BVHTree
    t = limb(p.co); left = p.co[:, 0] > 0; k = [i for i, f in enumerate(p.faces) if not (p.tag[i] in (0, 1) and left[f[0]] and t[f].mean() > ROLL)]; p.faces = [p.faces[i] for i in k]; p.fuv = [p.fuv[i] for i in k]; p.tag = p.tag[k]
    jacket = BVHTree.FromPolygons([tuple(c) for c in p.co], [f for f, g in zip(p.faces, p.tag) if g == 0]); s = Sew(p); neck = joint('neck'); V = lambda *a: Vector(a)
    # the raised collar: from the opening on one side round the back to the other, flaring out, points at the front
    rows = [[] for _ in range(7)]
    for j in range(41):
        a = (j / 40 - .5) * 2 * 2.52; f = abs(j / 40 - .5) * 2; sx = math.sin(a); cy = math.cos(a); top = .052 + .020 * up.step(.45, .95, f); lean = .010 + .020 * f
        for k in range(7):
            h = k / 6; r = .072 + .010 * f + lean * h ** 1.4 + .004 * math.sin(a * 7 + 2 * h) * h; rows[k].append(V(sx * r * 1.05, neck[1] + .018 + cy * r * (.86 if cy > 0 else 1.02) - .030 * f ** 3, neck[2] + .006 - .075 * f ** 1.7 + top * h + .004 * math.sin(a * 5) * h))
    s.grid(rows, .0045, 3, w={'spine_03': .72, 'neck_01': .28})
    # shoulder straps with a stud
    for sd in (1, -1):
        S_ = joint('l-shoulder' if sd > 0 else 'r-shoulder'); r = [[], [], [], [], []]
        for j in range(12):
            q = j / 11; x = sd * (.088 + (abs(S_[0]) - .075) * q); y = S_[1] + .004 + .010 * (1 - q)
            for k in range(5):
                hit = jacket.ray_cast(V(x, y + (k - 2) * .0095 * (1 - .10 * (q > .95)), 2), V(0, 0, -1))[0]; r[k].append((hit or V(x, y, 1.6)) + V(0, 0, .0045 + .0015 * math.sin(q * 3.1)))
        s.grid(r, .004, 3)
        for q, rad in ((.10, .0052),):
            x = sd * (.088 + (abs(S_[0]) - .075) * q); h = jacket.ray_cast(V(x, S_[1] + .013, 2), V(0, 0, -1))[0]
            if h: b = bmesh.new(); bmesh.ops.create_cone(b, cap_ends=True, segments=16, radius1=rad, radius2=rad * .7, depth=.004); bmesh.ops.translate(b, verts=b.verts, vec=h + V(0, 0, .0095)); s.solid(b, 4)
    # cuffs: a strap on the right wrist, the pushed back roll above the metal arm on the left
    def band(sd, t0, t1, grow, thick, tag, waves=0, n=36):
        a, e, h = (Vector(joint(sd + '-' + k)) for k in ('shoulder', 'elbow', 'hand')); ax = (h - e).normalized(); u = ax.cross(V(0, 1, 0)).normalized(); v = ax.cross(u); rows = []; m = 5
        for k in range(m):
            c = e + (h - e) * (t0 - 1 + (t1 - t0) * k / (m - 1)); row = []
            for j in range(n):
                g = 2 * math.pi * j / n; d = u * math.cos(g) + v * math.sin(g); hit = jacket.ray_cast(c + d * .25, -d); rr = (hit[0] - c).length if hit[0] and hit[3] < .24 else .055; row.append((rr, c, d))
            rows.append(row)
        for r in rows: R = [x[0] for x in r]; md = sorted(R)[n // 2]; r[:] = [c + d * (min(max(x, md * .8), md * 1.2) + grow + waves * (math.sin(j * 1.9 + i) * .5 + math.sin(j * .7))) for j, (x, c, d) in enumerate(r) for i in [0]]
        s.grid(rows, thick, tag, closed=True)
    band('l', ROLL - .16, ROLL - .055, .0065, .005, 3, .0014); band('l', ROLL - .075, ROLL + .015, .0035, .006, 3, .0022); band('r', 1.74, 1.86, .0032, .0035, 3, .0004)
    # zip teeth down both front edges
    # gloves: the right one stops at the first finger joint, the left covers the hand
    for sd, sx in (('r', -1), ('l', 1)):
        h, e = joint(sd + '-hand'), joint(sd + '-elbow'); ax = (h - e) / np.linalg.norm(h - e); fs = []; base = body_part('g', lambda f: all(REG[i] in ('hand', 'forearm') for i in f) and P[f].mean(0)[0] * sx > 0 and (P[f].mean(0) - h) @ ax > -.030); n = base.normals(); cut = {}
        for i in {i for f in base.faces for i in f}:
            g = VW.get(i, {}); tip = sum(v for b, v in g.items() if b.startswith(('index', 'middle', 'ring', 'pinky')) and '_01' not in b) + sum(v for b, v in g.items() if b.startswith('thumb_03')); cut[i] = tip
        fs = [k for k, f in enumerate(base.faces) if sd == 'l' or max(cut[i] for i in f) < .55]; used = sorted({i for k in fs for i in base.faces[k]}); at = {i: k for k, i in enumerate(used)}; u = sorted({i for k in fs for i in base.fuv[k]}); ua = {i: k for k, i in enumerate(u)}
        near = lambda i: 1 + .8 * math.exp(-(((P[i] - h) @ ax + .012) / .012) ** 2)
        s.add([P[i] + n[i] * .0021 * near(i) for i in used], [[at[i] for i in base.faces[k]] for k in fs], 5 if sd == 'r' else 6, [base.uv[i] for i in u], [[ua[i] for i in base.fuv[k]] for k in fs], [VW.get(i, {}) for i in used])
        # knuckle guards
        for f in ('index', 'middle', 'ring', 'pinky'):
            a = Vector(mt_joint(f + '_01_' + sd)); b_ = Vector(mt_joint(f + '_02_' + sd)); z = (b_ - a).normalized(); k = min(used, key=lambda i: (Vector(P[i]) - a).length - .03 * max(0, n[i][2])); up_ = Vector((0, 0, 1)); up_ = (up_ - z * up_.z).normalized(); x = z.cross(up_)
            b = bmesh.new(); bmesh.ops.create_uvsphere(b, u_segments=12, v_segments=8, radius=1); bmesh.ops.transform(b, matrix=Matrix.Translation(a + up_ * .0105 + z * .001) @ Matrix((x, z, up_)).transposed().to_4x4() @ Matrix.Diagonal((.0082, .0115, .0052, 1)), verts=b.verts); s.solid(b, 3, {'hand_' + sd: .55, f + '_01_' + sd: .45})
    # belt line and jacket hem need no extra pieces; jeans, shirt and jacket share the sheet
    return s.done()
def mt_joint(bone):
    d = mp.RIG[bone]['head']; n = d.get('cube_name'); return P[sorted({i for f in OBJ_G[n] for i in f})].mean(0) if n in OBJ_G else np.array(d['default_position'])
# ------------------------------------------------------------------ leather, denim and boots, baked
def cloth_material(tag, photo, nmap):
    """one stuff: procedural colour and relief in the world, with the seams of the photographed garment under it"""
    m = bpy.data.materials.new('cloth%d' % tag); m.use_nodes = True; N = m.node_tree.nodes; link = m.node_tree.links.new; b = N['Principled BSDF']; geo = N.new('ShaderNodeNewGeometry')
    def val(x, i): (link(x, i) if hasattr(x, 'links') or hasattr(x, 'is_output') else setattr(i, 'default_value', x))
    def f(op, *a):
        q = N.new('ShaderNodeMath'); q.operation = op; [val(x, q.inputs[i]) for i, x in enumerate(a)]; return q.outputs[0]
    def step(x, a, c): q = N.new('ShaderNodeMapRange'); q.interpolation_type = 'SMOOTHSTEP'; link(x, q.inputs[0]); q.inputs[1].default_value = a; q.inputs[2].default_value = c; return q.outputs[0]
    def noise(sc, det=4, stretch=(1, 1, 1), seed=0):
        k = N.new('ShaderNodeMapping'); k.inputs['Scale'].default_value = stretch; k.inputs['Location'].default_value = (seed, seed * .7, 0); link(geo.outputs['Position'], k.inputs[0]); q = N.new('ShaderNodeTexNoise'); q.inputs['Scale'].default_value = sc; q.inputs['Detail'].default_value = det; link(k.outputs[0], q.inputs['Vector']); return q.outputs[0]
    def mix(t, a, c, kind='MIX'): q = N.new('ShaderNodeMix'); q.data_type = 'RGBA'; q.blend_type = kind; val(t, q.inputs['Factor']); val(a, q.inputs[6]); val(c, q.inputs[7]); return q.outputs[2]
    def pic(im, uv='old'): u = N.new('ShaderNodeUVMap'); u.uv_map = uv; q = N.new('ShaderNodeTexImage'); q.image = im; link(u.outputs[0], q.inputs[0]); return q.outputs[0]
    def grey(c): q = N.new('ShaderNodeRGBToBW'); link(c, q.inputs[0]); return q.outputs[0]
    def bump(h, dist, prev=None, strength=1.0): q = N.new('ShaderNodeBump'); q.inputs['Strength'].default_value = strength; q.inputs['Distance'].default_value = dist; link(h, q.inputs['Height']); (link(prev, q.inputs['Normal']) if prev else None); return q.outputs[0]
    bev = N.new('ShaderNodeBevel'); bev.samples = 6; bev.inputs[0].default_value = .0045; dot = N.new('ShaderNodeVectorMath'); dot.operation = 'DOT_PRODUCT'; link(bev.outputs[0], dot.inputs[0]); link(geo.outputs['Normal'], dot.inputs[1]); sharp = f('SUBTRACT', 1, dot.outputs['Value'])
    convex = step(geo.outputs['Pointiness'], .505, .56); hollow = step(geo.outputs['Pointiness'], .495, .43)
    ao = N.new('ShaderNodeAmbientOcclusion'); ao.samples = 8; ao.inputs['Distance'].default_value = .05; shade = f('SUBTRACT', 1, ao.outputs['AO']); n = None; C = lambda *c: tuple(c) + (1,)
    if tag in (0, 1, 2) and nmap: q = N.new('ShaderNodeNormalMap'); q.uv_map = 'old'; q.inputs['Strength'].default_value = {0: .75, 1: .8, 2: 1.0}[tag]; link(pic(nmap), q.inputs['Color']); n = q.outputs[0]
    if tag in (0, 3, 5, 6):
        im = bpy.data.images.load(os.path.join(FIT, 'fabric.leather_0.webp'), check_existing=True); t = N.new('ShaderNodeTexImage'); t.image = im; t.projection = 'BOX'; t.projection_blend = .3; k = N.new('ShaderNodeMapping'); k.inputs['Scale'].default_value = (2.6,) * 3; link(geo.outputs['Position'], k.inputs[0]); link(k.outputs[0], t.inputs[0]); hide = grey(t.outputs[0])
        rub = f('MULTIPLY', step(noise(7, 5, seed=3), .47, .66), .55); edge = f('MULTIPLY', step(sharp, .02, .16), step(noise(55, 5), .30, .62)); worn = f('MINIMUM', 1, f('ADD', f('MULTIPLY', f('MAXIMUM', edge, f('MULTIPLY', convex, step(noise(30, 5, seed=9), .35, .65))), .85 if tag in (0, 3) else .35), f('MULTIPLY', rub, .34 if tag in (0, 3) else .1)))
        dark, tan = (C(.0135, .0105, .0085), C(.105, .058, .030)) if tag in (0, 3) else (C(.010, .0098, .0095), C(.050, .044, .038))
        c = mix(worn, dark, tan); c = mix(.75, c, mix(step(hide, .05, .45), C(.45, .43, .42), C(1.75, 1.6, 1.45)), 'MULTIPLY'); c = mix(f('MULTIPLY', hollow, .7), c, C(.0035, .003, .0028))
        cr = N.new('ShaderNodeTexVoronoi'); cr.feature = 'DISTANCE_TO_EDGE'; cr.inputs['Scale'].default_value = 420; wob = N.new('ShaderNodeVectorMath'); link(geo.outputs['Position'], cr.inputs['Vector']); crack = step(cr.outputs['Distance'], .0, .16)
        n = bump(hide, .0016, n, .9); n = bump(noise(95, 5, (1, 1, .45), 4), .0011, n, .8); n = bump(crack, .00028, n, .6); rough = f('ADD', f('SUBTRACT', .47, f('MULTIPLY', hide, .28)), f('ADD', f('MULTIPLY', worn, .13), f('MULTIPLY', noise(160, 3), .12))); metal = 0.0
    elif tag == 1:
        w = N.new('ShaderNodeTexWave'); w.inputs['Scale'].default_value = 260; w.inputs['Distortion'].default_value = .6; w.bands_direction = 'X'; link(geo.outputs['Position'], w.inputs['Vector']); c = mix(noise(14, 5), C(.020, .022, .025), C(.040, .043, .047)); c = mix(f('MULTIPLY', w.outputs['Fac'], .35), c, C(.008, .009, .010)); n = bump(w.outputs['Fac'], .0006, n); n = bump(noise(22, 4, (1, 1, .35)), .008, n, .7); rough, metal = .92, 0.0
    elif tag == 2:
        g = grey(pic(photo)); c = mix(step(g, .10, .55), C(.0085, .0100, .0135), C(.042, .050, .064)); c = mix(f('MULTIPLY', step(noise(420, 3, (1, 1, .22), 0), .50, .85), .28), c, C(.046, .054, .068)); c = mix(f('MULTIPLY', f('MULTIPLY', step(noise(6, 4, seed=5), .5, .7), .35), step(noise(40, 5), .3, .7)), c, C(.035, .030, .026))
        w = N.new('ShaderNodeTexWave'); w.inputs['Scale'].default_value = 330; w.bands_direction = 'DIAGONAL'; link(geo.outputs['Position'], w.inputs['Vector']); n = bump(w.outputs['Fac'], .0005, n); n = bump(noise(26, 5, (1, 1, .55), 2), .010, n, .75); rough, metal = .84, 0.0
    elif tag == 7:
        g = grey(pic(photo)); c = mix(step(g, .0, .5), C(.006, .0055, .005), C(.055, .044, .035)); n = bump(g, .002); n = bump(noise(220, 4), .0006, n); rough, metal = f('SUBTRACT', .62, f('MULTIPLY', noise(30, 4), .25)), 0.0
    else: c, rough, metal = mix(noise(220, 3), C(.20, .19, .18), C(.36, .34, .32)), .34, 1.0
    c = mix(f('MULTIPLY', step(shade, .2, .9), .55), c, C(.003, .003, .003)); val(c, b.inputs['Base Color']); val(rough, b.inputs['Roughness']); val(metal, b.inputs['Metallic'])
    if n: link(n, b.inputs['Normal'])
    return m
def clothes():
    """the finished garments as one object on one sheet; bakes tools/raw/hero/cloth_*.png when they are missing"""
    raw = coat(); tags = raw.tag; n0 = [len(f) for f in raw.faces]; p = subdivide(raw); p.tag = np.repeat(tags, n0); n = p.normals(); lift = folds(p.co)
    on = np.zeros(len(p.co)); 
    for f, g in zip(p.faces, p.tag):
        if g == 0: on[f] = 1
        elif g == 2: on[f] = np.maximum(on[f], .55)
    p.co = p.co + n * (lift * on)[:, None]; p = tailor(p)
    boots = worn('shoes_shoes03'); u0, v0 = len(p.co), len(p.uv); p.co = np.concatenate([p.co, boots.co]); p.uv = np.concatenate([p.uv, boots.uv]); p.faces += [[i + u0 for i in f] for f in boots.faces]; p.fuv += [[i + v0 for i in f] for f in boots.fuv]; p.w = list(p.w) + list(boots.w); p.tag = np.concatenate([p.tag, np.full(len(boots.faces), 7)])
    o = p.object(bpy.data.materials.new('t')); o.name = 'cloth'; me = o.data; me.uv_layers[0].name = 'old'; me.uv_layers.new(name='UVMap'); me.uv_layers.active = me.uv_layers['UVMap']; me.uv_layers['UVMap'].active_render = True
    bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o; bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.select_all(action='SELECT'); bpy.ops.uv.average_islands_scale(); bpy.ops.uv.pack_islands(rotate=True, margin=.0022, shape_method='CONCAVE'); bpy.ops.object.mode_set(mode='OBJECT')
    photo = bpy.data.images.load(mh.texture('outfit_male_casualsuit05.jpg'), check_existing=True); nm = bpy.data.images.load(mh.texture('outfit_male_casualsuit05_normal.jpg'), check_existing=True); nm.colorspace_settings.name = 'Non-Color'; shoe = bpy.data.images.load(mh.texture(boots_picture()), check_existing=True)
    me.materials.clear(); kinds = sorted(set(p.tag.tolist())); [me.materials.append(cloth_material(k, shoe if k == 7 else photo, nm)) for k in kinds]; me.polygons.foreach_set('material_index', [kinds.index(k) for k in p.tag.tolist()])
    me.update(); return o
def boots_picture(): return next(f for f in os.listdir(mh.texture('')) if f.startswith('outfit_shoes03') and f.endswith(('.jpg', '.png')) and 'norm' not in f)
def baked(o, name, size):
    """colour, occlusion/roughness/metal and relief of an object on its own sheet, kept between runs"""
    f = [os.path.join(OUT, f'{name}_{k}.png') for k in ('base', 'orm', 'normal')]
    if not (all(map(os.path.exists, f)) and ARG('--fresh') not in (name, 'all')):
        vm.SC = bpy.context.scene; vm.RAW = OUT; vm.SIZE = size; vm.bake(name, [o], keep=True)
    return f
def chrome_arm():
    """the metal forearm, over the left forearm bone"""
    h, e = joint('l-hand'), joint('l-elbow'); vm.SC = bpy.context.scene; vm.PARTS.clear(); vm.MAT['armour'] = vm.surface('steel', (.27, .285, .30), .27, .96, wear=.9, wearcol=(.62, .64, .66), radius=.0014, scratch=1.0, grime=.6); vm.MAT['armour2'] = vm.surface('steel2', (.085, .09, .098), .34, .9, wear=.9, wearcol=(.45, .47, .5), radius=.0014, scratch=.7); back = np.cross(e - h, joint('l-hand') * 0 + (0, 1, 0)); back = back if back[2] > 0 else -back
    vm.forearm('metal', tuple(h), tuple(e), tuple(back), -1); obs = vm.PARTS['metal']
    for o in obs:
        bpy.context.view_layer.objects.active = o
        for md in list(o.modifiers): bpy.ops.object.modifier_apply(modifier=md.name)
    bpy.ops.object.select_all(action='DESELECT'); [o.select_set(True) for o in obs]; bpy.context.view_layer.objects.active = obs[0]; bpy.ops.object.join(); o = bpy.context.view_layer.objects.active; o.name = 'metal'; o.vertex_groups.new(name='lowerarm_l').add(list(range(len(o.data.vertices))), 1.0, 'REPLACE'); return o
# ------------------------------------------------------------------ hair, brows, lashes, eyes
def strand_sheet(size=1024):
    """a sheet of hair cards: 8 locks side by side, root at the bottom, each a few dozen tapering strands"""
    from PIL import Image, ImageDraw
    k = 2; W = size * k; col = Image.new('RGB', (W, W), (24, 17, 13)); al = Image.new('L', (W, W), 0); dc, da = ImageDraw.Draw(col), ImageDraw.Draw(al); r = random.Random(4); n = 8; cw = W / n
    for c in range(n):
        x0 = cw * c; dense = (150, 130, 110, 95, 80, 62, 46, 30)[c]
        for i in range(dense):
            a = x0 + cw * (.5 + r.uniform(-.36, .36)); b = x0 + cw * (.5 + r.gauss(0, .20) + (a - x0 - cw * .5) / cw * .4); L = r.uniform(.52, .985) * W; bow = r.uniform(-.12, .12) * cw; wd = r.uniform(3.2, 6.8); v = r.uniform(.55, 1.5); tone = tuple(int(q * v) for q in r.choice(((62, 43, 30), (50, 35, 25), (80, 57, 39), (40, 28, 21)))); last = None
            for s in range(27):
                t = s / 26; x = a + (b - a) * t ** 1.4 + bow * math.sin(t * 3); y = W - t * L; x = min(max(x, x0 + 5), x0 + cw - 5)
                if last:
                    w = max(1, wd * (1 - t ** 2.2)); f = .72 + .5 * t; dc.line((last, (x, y)), fill=tuple(int(q * f) for q in tone), width=int(w)); da.line((last, (x, y)), fill=int(255 * min(1, t * 9 + .35)), width=int(w))
                last = (x, y)
    al = al.resize((size, size), Image.LANCZOS); col = col.resize((size, size), Image.LANCZOS); a = np.asarray(al, 'f4') / 255; c = np.asarray(col, 'f4') / 255; c = up.spread(c * 1.0, a > .35, 12); return c, a
def hair(tree, nrm):
    """locks rooted on the scalp: short at the sides, swept up and forward on top, a few falling over the forehead"""
    r = random.Random(12); hc = Vector((0, M[1] + .098, M[2] + .02)); co, faces, fuv, uv, w = [], [], [], [], []; head = {'head': 1.0}; spots = []
    tri = [(P[f[0]], P[f[j]], P[f[j + 1]]) for f in FV.tolist() if max(f) < 13380 and all(REG[i] in ('head', 'neck') for i in f) for j in (1, 2)]; tri = np.array(tri); c = tri.mean(1); s = SCALP(c); ok = s > .05; tri, s = tri[ok], s[ok]
    area = np.linalg.norm(np.cross(tri[:, 1] - tri[:, 0], tri[:, 2] - tri[:, 0]), axis=1) * s; pick = random.Random(5).choices(range(len(tri)), weights=area.tolist(), k=2300)
    for t in pick:
        a, b = sorted((r.random(), r.random())); p = Vector(tri[t][0] * a + tri[t][1] * (b - a) + tri[t][2] * (1 - b)); n = (p - hc).normalized(); d = p - Vector(M)
        if r.random() > SCALP(np.array(p)): continue
        top = up.step(.045, .085, d.z); front = top * up.step(.075, .0, d.y); back = up.step(.10, .16, d.y); side = 1 - top
        sx = 1 if p.x > 0 else -1; flow = Vector((sx * .10 + r.gauss(0, .16) + front * .18, (.45 if d.y > .06 else -.15) * side + (-.62 + .1 * back) * top + .5 * back * side, -1.0 * side + .10 * top)); flow = (flow - n * flow.dot(n)).normalized()
        L = (.017 + .013 * r.random() + .012 * back) * side + (.042 + .026 * r.random() + .012 * front) * top; lift = (.20 + .14 * r.random()) * side + (.62 + .45 * r.random() + .25 * front) * top; L *= 1 - .62 * float(up.near(np.array(d) * (1, 1, 1) if p.x > 0 else np.array(d) * (-1, 1, 1), (.080, .092, .006), (.030, .036, .050))) ** .5; wd = (.0085 + .004 * r.random()) * (1 + .35 * top); curl = r.uniform(.05, .75) * (.9 * top + .35)
        d0 = (flow + n * lift).normalized(); x = d0.cross(n).normalized(); x = (x + n * r.uniform(-.55, .55)).normalized(); q = p - n * .0012; seg = 5 if top > .4 else 3; base = len(co); card = r.choices(range(8), weights=(3, 3, 3, 3, 2.5, 2, 1.5, 1))[0]; u0, u1 = (card + .04) / 8, (card + .96) / 8
        if r.random() < .5: u0, u1 = u1, u0
        dr = d0; u = len(uv)
        for k in range(seg + 1):
            t_ = k / seg; wk = wd * (1 - .25 * t_)
            for sd in (-1, 1): co.append(q + x * sd * wk); uv.append((u0 if sd < 0 else u1, .02 + .96 * t_)); w.append(head)
            dr = (dr + (flow * .55 - n * .35 * curl) * (1 / seg) * 1.1).normalized(); q = q + dr * (L / seg)
            hit = tree.find_nearest(q)                                              # keep clear of the head
            if hit[0] and (q - hit[0]).dot(hit[1]) < .0018: q = hit[0] + hit[1] * .0018
        for k in range(seg): i = base + k * 2; faces.append([i, i + 1, i + 3, i + 2]); fuv.append([u + k * 2, u + k * 2 + 1, u + k * 2 + 3, u + k * 2 + 2])
    return Part('hair', np.array([tuple(c) for c in co]), faces, fuv, uv, w)

# ------------------------------------------------------------------ stills
def image(a, name, colour=True):
    path = os.path.join(OUT, name + '.png'); up.save(a, path); im = bpy.data.images.load(path, check_existing=False); im.colorspace_settings.name = 'sRGB' if colour else 'Non-Color'; return im
def material(name, base, nrm=None, rough=None, metal=0.0, alpha=None, sss=0.0, spec=.5, coat=0.0):
    m = bpy.data.materials.new(name); m.use_nodes = True; N = m.node_tree.nodes; lk = m.node_tree.links.new; b = N['Principled BSDF']
    def tex(im): t = N.new('ShaderNodeTexImage'); t.image = im; return t
    if isinstance(base, tuple): b.inputs['Base Color'].default_value = base
    else: t = tex(base); lk(t.outputs[0], b.inputs['Base Color'])
    if nrm: q = N.new('ShaderNodeNormalMap'); lk(tex(nrm).outputs[0], q.inputs['Color']); lk(q.outputs[0], b.inputs['Normal'])
    if isinstance(rough, float): b.inputs['Roughness'].default_value = rough
    elif rough: lk(tex(rough).outputs[0], b.inputs['Roughness'])
    if isinstance(metal, float): b.inputs['Metallic'].default_value = metal
    else: lk(tex(metal).outputs[0], b.inputs['Metallic'])
    if alpha: lk(tex(alpha).outputs[0], b.inputs['Alpha'])
    if sss: b.inputs['Subsurface Weight'].default_value = sss; b.inputs['Subsurface Radius'].default_value = (.012, .004, .002); b.inputs['Subsurface Scale'].default_value = 1
    b.inputs['Coat Weight'].default_value = coat; return m
def cached(name, fn, *names):
    """painted maps are kept between runs; --fresh NAME paints them again"""
    from PIL import Image
    f = [os.path.join(OUT, f'{name}_{n}.png') for n in names]
    if all(map(os.path.exists, f)) and ARG('--fresh') not in (name, 'all'): return [np.asarray(Image.open(q), 'f4') / 255 for q in f]
    r = fn(); [up.save(a, q) for a, q in zip(r, f)]; return r

# ------------------------------------------------------------------ bones and movement
from make_people import Pose, D, stand_base, leg_dirs, bake as bake_clip
def low_seat(P, lean, look, elbows=1.0, turn=0.0, breath=0.0):
    """on a low sofa: knees apart, forearms resting on the thighs. look > 0 lifts the face"""
    P.d('spine_01', D(0, -0.10 - lean * 0.8, 1)); P.d('spine_02', D(0, -0.2 - lean, 1)); P.d('spine_03', D(0, -0.26 - lean * 1.1 - breath, 1))
    P.d('neck_01', D(0, -0.55 + 0.35 * look, 1)); P.d('head', D(0, -0.75 + 0.85 * look, 1))
    P.turns.append(('head', (0, 0, 1), turn)); P.turns.append(('neck_01', (0, 0, 1), turn * 0.5))
    for sd, sx in (('l', 1), ('r', -1)):
        P.d('clavicle_' + sd, D(sx, -0.1, -0.12))
        P.d('thigh_' + sd, D(sx * 0.34, -1, 0.02)); P.d('calf_' + sd, D(sx * 0.02, 0.1 if sd == 'l' else -0.12, -1)); P.d('foot_' + sd, D(sx * 0.2, -1, -0.4)); P.d('ball_' + sd, D(sx * 0.15, -1, 0))
        P.d('upperarm_' + sd, D(sx * 0.30, -0.72 * elbows, -0.86)); P.d('lowerarm_' + sd, D(-sx * (.62 if sd == 'l' else .50), -.86, -0.26 + 0.12 * elbows)); P.d('hand_' + sd, D(-sx * 0.42, -0.62, -0.78))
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
        bake_clip(arm, name, poses, step, palms)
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
    bake_clip(arm, 'stepOut', keys, 9, palms)


def recorded(arm, palms, st):
    """standing and walking come from motion capture, like everybody else in the building"""
    import make_elite as me; from human_clips import W2
    F = me.Fighter(arm, palms, st); R = me.TP(); me.torso(R, .05); me.legs(R, 'l', 1, 2, 4, 0); me.legs(R, 'r', -1, 2, 4, 0); R.grip = {'l': .34, 'r': .30}; F.apply(R)
    grips = {b.name: b.matrix_basis.to_quaternion() for b in arm.pose.bones if b.name.startswith(('index', 'middle', 'ring', 'pinky', 'thumb'))}; B = me.Bench(arm, palms, F.HF, None, grips, st); s = math.sin; V = lambda *a: Vector(a)
    def hang(rig, t, c): rig.aim_arm('l', c @ V(.26, .05 + .02 * s(W2 * t), -1), c @ V(.02, -.24, -1)); rig.aim_arm('r', c @ V(-.26, .06, -1), c @ V(-.03, -.28 + .03 * s(W2 * t), -1))
    B.bake('idle', 'shift', None, core=.85, extra=hang, free=True); B.bake('walk', 'patrol', None, core=1, lean=2, free=True)
PALM = -1
def toned(path, tint, power):
    """a darker copy of one of MakeHuman's pictures: its eyes and brows are bright enough to glow at night"""
    from PIL import Image
    out = os.path.join(OUT, os.path.basename(path)); a = np.asarray(Image.open(path).convert('RGBA'), 'f4') / 255; a = a.copy(); a[..., :3] = a[..., :3] ** power * np.array(tint); Image.fromarray((a * 255).astype('u1')).save(out); return out
def person():
    """every piece of him, bound to the skeleton"""
    [bpy.data.objects.remove(o) for o in list(bpy.data.objects)]; shim = type('P', (), {'cube': staticmethod(lambda n: Vector(P[sorted({i for f in OBJ_G[n] for i in f})].mean(0)))})(); arm = mt.make_rig(shim, 'hunter'); palms = {sd: PALM * mt.rest_palm(arm, sd) for sd in 'lr'}; obs = {}
    faces = {k: world(grown(shaped(SPEC, e))) for k, e in EXPR.items()}; got = {}
    def paint(): r = got['r'] = skin(); return r[1], r[2] * .5 + .5, r[3]
    cached('skin', paint, 'base', 'normal', 'rough'); (head, hand) = got['r'][0] if got else skin_parts()
    for k, c in faces.items(): head.keys[k] = c
    img = lambda f, colour=True: load(os.path.join(OUT, f), colour)
    ms = material('skin', img('skin_base.png'), img('skin_normal.png', False), img('skin_rough.png', False), sss=.2); obs['skin'] = head.object(ms); obs['hand'] = hand.object(ms)
    bf = [f for f in FV.tolist() if max(f) < 13380]; from mathutils.bvhtree import BVHTree; tree = BVHTree.FromPolygons([tuple(p) for p in P], [list(dict.fromkeys(f)) for f in bf]); cached('hair', strand_sheet, 'base', 'alpha'); obs['hair'] = hair(tree, None).object(material('hair', img('hair_base.png'), None, .62, alpha=img('hair_alpha.png', False), spec=.2))
    for name, tex, rough in (('eyes_high-poly', 'eyes_grey.png', .05), ('eyebrows_eyebrow012', 'eyebrows_eyebrow012.png', .7), ('eyelashes_eyelashes01', 'eyelashes_eyelashes01.png', .6)):
        q = worn(name); q.name = name.split('_')[0]; im = load(toned(mh.texture(tex), *((.50, .50, .52), 1.05) if 'eyes_' in tex else ((.55, .46, .40), 1.0))); m = material(q.name, im, None, rough); N = m.node_tree.nodes; t = next(x for x in N if x.type == 'TEX_IMAGE'); m.node_tree.links.new(t.outputs[1], N['Principled BSDF'].inputs['Alpha'])
        for i in range(len(q.w)): q.w[i] = {'head': 1.0}
        if q.name != 'eyes':
            for k, e in EXPR.items(): q.keys[k] = world(q.q.fit(grown(shaped(SPEC, e))))
        obs[q.name] = q.object(m)
    cl = clothes(); f = baked(cl, 'cloth', 2048); cl.data.uv_layers.remove(cl.data.uv_layers['old']); ar = chrome_arm(); g = baked_arm(ar)
    for o, (b, orm, n) in ((cl, f), (ar, g)):
        m = material(o.name, load(b), load(n, False)); N = m.node_tree.nodes; t = N.new('ShaderNodeTexImage'); t.image = load(orm, False); sp = N.new('ShaderNodeSeparateColor'); m.node_tree.links.new(t.outputs[0], sp.inputs[0]); m.node_tree.links.new(sp.outputs[1], N['Principled BSDF'].inputs['Roughness']); m.node_tree.links.new(sp.outputs[2], N['Principled BSDF'].inputs['Metallic'])
        glow = [i for i, x in enumerate(o.data.materials) if x and x.name.startswith('cyan')]; flags = [p.material_index in glow for p in o.data.polygons]; o.data.materials.clear(); o.data.materials.append(m)
        if o is ar: led = bpy.data.materials.new('led'); led.use_nodes = True; e = led.node_tree.nodes['Principled BSDF']; e.inputs['Emission Color'].default_value = (.16, .93, 1, 1); e.inputs['Emission Strength'].default_value = 6; o.data.materials.append(led); o.data.polygons.foreach_set('material_index', [int(x) for x in flags])
        obs[o.name] = o
    if not WARP: obs['gear'] = geared(arm, obs)
    for n, o in obs.items():
        o.hide_render = False; o.name = o.data.name = n; o.parent = arm; o.modifiers.new('arm', 'ARMATURE').object = arm
        for q in o.data.polygons: q.use_smooth = True
    return arm, palms, obs
def geared(arm, obs):
    """the armour and implants of hero_gear.py, laid over him as he stands"""
    import hero_gear as hg
    def grab(o): v = np.zeros(len(o.data.vertices) * 3); o.data.vertices.foreach_get('co', v); v = v.reshape(-1, 3); return np.stack([v[:, 0], v[:, 2], -v[:, 1]], 1), [list(p.vertices) for p in o.data.polygons]
    cl = obs['cloth']; c = grab(cl); w = [{cl.vertex_groups[g.group].name: g.weight for g in v.groups} for v in cl.data.vertices]; Y = lambda b: np.array([b[0], b[2], -b[1]]); B = arm.data.bones; e = grab(obs['eyes'])[0]
    J = {a + '_' + sd: Y(B[b + '_' + sd].head_local) for sd in 'lr' for a, b in (('shoulder', 'upperarm'), ('elbow', 'lowerarm'), ('hand', 'hand'), ('hip', 'thigh'), ('knee', 'calf'), ('ankle', 'foot'))}; J['neck'] = Y(B['neck_01'].head_local); J['eye'] = np.array([0, (e[:, 1].min() + e[:, 1].max()) / 2, e[:, 2].max() - .012])
    o = hg.build([c, grab(obs['metal'])], [grab(obs['skin'])], J, (c[0], w)); hg.painted(o); return o
def load(path, colour=True): im = bpy.data.images.load(path, check_existing=True); im.colorspace_settings.name = 'sRGB' if colour else 'Non-Color'; return im
def skin_parts():
    nz = joint('neck')[2]; rh, re = joint('r-hand'), joint('r-elbow')
    return (resheet(body_part('skin', lambda f: all(REG[i] in ('head', 'neck', 'torso') for i in f) and P[f].mean(0)[2] > nz - .13 and abs(P[f].mean(0)[0]) < .14)), resheet(body_part('hand', lambda f: all(REG[i] in ('hand', 'forearm') for i in f) and P[f].mean(0)[0] < 0 and (P[f].mean(0) - rh) @ (rh - re) > -.012)))
def baked_arm(o):
    bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o
    while o.data.uv_layers: o.data.uv_layers.remove(o.data.uv_layers[0])
    o.data.uv_layers.new(name='UVMap'); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=math.radians(62), island_margin=.0016, area_weight=.2); bpy.ops.object.mode_set(mode='OBJECT'); return baked(o, 'metal', 1024)
def still(arm, clip, frame, views, out, spp=24):
    """a picture from Blender: views are (angle, distance, height, lens)"""
    sc = bpy.context.scene; [setattr(t, 'mute', not t.name.endswith('|' + clip)) for t in arm.animation_data.nla_tracks]; sc.frame_set(frame); sc.render.engine = 'CYCLES'; sc.cycles.samples = spp; sc.cycles.use_denoising = True; sc.render.resolution_x, sc.render.resolution_y = 600, 760; sc.view_settings.view_transform = 'AgX'; sc.view_settings.look = 'AgX - Medium High Contrast'
    w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.20, .28, .36, 1); w.node_tree.nodes['Background'].inputs[1].default_value = .35
    for loc, e, col, size in (((1.5, -1.7, 2.5), 75, (.75, .88, 1), .8), ((-1.7, 1.0, 2.1), 70, (1, .35, .4), .6), ((-1.1, -1.8, 1.5), 16, (1, .82, .62), .9)):
        l = bpy.data.lights.new('l', 'AREA'); l.energy, l.size, l.color = e, size, col; q = bpy.data.objects.new('l', l); q.location = loc; q.rotation_euler = (Vector((0, 0, 1.3)) - q.location).to_track_quat('-Z', 'Y').to_euler(); sc.collection.objects.link(q)
    c = bpy.data.objects.new('c', bpy.data.cameras.new('c')); sc.collection.objects.link(c); sc.camera = c
    for i, (a, d, h, lens) in enumerate(views): a = math.radians(a); at = Vector((0, -.05, h)); c.data.lens = lens; c.location = at + Vector((math.sin(a) * d, -math.cos(a) * d, .06)); c.rotation_euler = (at - c.location).to_track_quat('-Z', 'Y').to_euler(); sc.render.filepath = '%s%d.png' % (out, i); bpy.ops.render.render(write_still=True)

if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True); arm, palms, obs = person(); st = dict(stride=1.05, out=.05, spread=.05); print({n: len(o.data.polygons) for n, o in obs.items()}, flush=True)
    scene_clips(arm, st, palms); recorded(arm, palms, st)
    if '--save' in sys.argv: bpy.ops.wm.save_as_mainfile(filepath=ARG('--save')); sys.exit()
    if '--look' in sys.argv:
        clip, frame = ARG('--look'), int(ARG('--frame', '1')); still(arm, clip, frame, [tuple(map(float, v.split(','))) for v in ARG('--views', '25,2.6,1.1,45').split('/')], ARG('--to', '/tmp/hero/still'))
    else:
        for o in obs.values():
            for sl in o.material_slots:                                             # the game loads the pictures itself
                if sl.material.name != 'led': m = bpy.data.materials.get('p_' + sl.material.name) or bpy.data.materials.new('p_' + sl.material.name); sl.material = m
        bpy.ops.object.select_all(action='DESELECT'); arm.select_set(True); [o.select_set(True) for o in obs.values()]
        bpy.ops.export_scene.gltf(filepath=os.path.join(OUT, 'hero.glb'), export_format='GLB', use_selection=True, export_yup=True, export_materials='EXPORT', export_vertex_color='ACTIVE', export_all_vertex_colors=False, export_skins=True, export_morph=True, export_morph_normal=True, export_animations=True, export_animation_mode='NLA_TRACKS', export_def_bones=False, export_optimize_animation_size=True)

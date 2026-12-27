"""DYNAMIC ENTRY hostages, adapted from Nightfall's make_doctors.py (the doctors of the military laboratory: an old surgeon in a long white coat, a geneticist in a coat over scrubs
and an anaesthetist in theatre dress. Real faces, not painted ones: skin, eyes, brows, hair and the cut of the
clothes start from MakeHuman data (CC0, see mhdata.py); the long tails of the coats, caps, masks, gloves, glasses,
stethoscopes and badges are modelled here. Everything a doctor wears is baked with Cycles to one set of maps, hair,
brows and lashes to a second, so each is two draws. The head keeps two shapes, `open` and `blink`, for talking.

    /tmp/bvenv/bin/python tools/make_doctors.py NAME                     writes tools/raw/NAME/*
    ... NAME --raw --look clip,frame [--views a,d,h,lens/...] --to FILE   an unbaked still
pack_doctors.sh turns the results into models/troops/NAME.*  Their moves are make_elite.py's."""
import sys, os, math, random
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE); sys.path.insert(1, os.environ.get('NF_TOOLS', '/home/user/site/nightfall/source/tools'))
import mhdata as mh

LINES = {'mouth/mouth-laugh-lines-in': .5}
# DYNAMIC ENTRY's hostages: bank staff and customers caught in the robbery. Same body, skin, eye and hair pipeline as
# Nightfall's doctors; no white coats. Without a coat the clothes are a T-shirt and trousers in the colours given
# (under 'scrubs'); the manager keeps the coat route, in a dark overcoat over a shirt and tie.
DOCTORS = {
    # Mr Hale, the branch manager: fifties, an overcoat he had not taken off, shirt and tie
    'hale': dict(person=(dict(gender='male', age='old', race={'caucasian': 1.0}, muscle='average', weight='average', height='max', hw=.5, tall=1.80), {
            'head/head-square': .25, 'head/head-age-incr': .25, 'head/head-fat-incr': .15, 'cheek/l-cheek-volume-incr': .2, 'eyes/l-eye-bag-incr': .4, 'nose/nose-hump-incr': .15, 'chin/chin-width-incr': .15, **LINES}),
        skin='skin_middleage_caucasian_male', tone=(.92, .82, .76), sat=.88, eyes='eyes_blue', hair='hair_short02', tint=(.18, .16, .15), brow=('eyebrows_eyebrow006', (.2, .18, .16)),
        coat=(.032, .036, .045), under='shirt', shirt=(.55, .62, .72), tie=(.11, .02, .035), legs=(.035, .038, .046), shoes='shoes_shoes01', gear=('watch', 'glasses'), rim='onyx', band=(.1, .2, .5)),
    # Dana, a teller: the bank's navy polo and grey trousers
    'dana': dict(person=(dict(gender='female', age='young', race={'caucasian': .7, 'african': .3}, muscle='average', weight='average', height='max', hw=.45, tall=1.66), {
            'head/head-oval': .4, 'head/head-age-incr': .2, 'cheek/l-cheek-bones-incr': .3, 'nose/nose-width2-decr': .15, 'chin/chin-width-decr': .15}),
        skin='skin_young_caucasian_female2', tone=(.86, .74, .66), sat=.95, eyes='eyes_brown', hair='hair_ponytail01', tint=(.07, .05, .04), brow=('eyebrows_eyebrow010', (.12, .09, .07)),
        coat=None, under='scrubs', scrubs=(.028, .045, .11), legs=(.11, .115, .12), shoes='shoes_shoes01', gear=('badge', 'watch'), band=(.1, .2, .5)),
    # Marcus, a customer who came in to pay a cheque: grey-green tee, jeans
    'marcus': dict(person=(dict(gender='male', age='young', race={'african': 1.0}, muscle='average', weight='average', height='max', hw=.45, tall=1.83), {
            'head/head-oval': .3, 'head/head-age-incr': .25, 'cheek/l-cheek-bones-incr': .25, 'chin/chin-width-incr': .15}),
        skin='skin_young_african_male', tone=(.86, .80, .76), sat=.95, eyes='eyes_darkbrown', hair='hair_short01', tint=(.03, .025, .02), brow=('eyebrows_eyebrow012', (.06, .05, .045)),
        coat=None, under='scrubs', scrubs=(.11, .125, .095), legs=(.045, .07, .13), shoes='shoes_shoes05', gear=('watch',), band=(.1, .2, .5)),
    # Ruth, a customer: burgundy top, black trousers, glasses
    'ruth': dict(person=(dict(gender='female', age='old', race={'caucasian': 1.0}, muscle='average', weight='average', height='max', hw=.45, tall=1.64), {
            'head/head-oval': .35, 'head/head-age-incr': .3, 'cheek/l-cheek-volume-decr': .2, 'eyes/l-eye-bag-incr': .25, 'nose/nose-point-width-decr': .2, **LINES}),
        skin='skin_middleage_caucasian_female', tone=(.93, .84, .79), sat=.86, eyes='eyes_green', hair='hair_toigo_curled_under_bob', tint=(.25, .17, .12), brow=('eyebrows_eyebrow010', (.25, .18, .13)),
        coat=None, under='scrubs', scrubs=(.24, .035, .055), legs=(.025, .025, .03), shoes='shoes_shoes01', gear=('glasses', 'watch'), rim='gold', band=(.1, .2, .5)),
    # Kenji, back-office clerk: pale shirt-grey tee, charcoal trousers, ID badge
    'kenji': dict(person=(dict(gender='male', age='young', race={'asian': 1.0}, muscle='average', weight='min', height='max', hw=.4, tall=1.74), {
            'head/head-oval': .25, 'head/head-age-incr': .2, 'eyes/l-eye-bag-incr': .2, 'nose/nose-width2-decr': .1}),
        skin='skin_young_asian_male', tone=(.92, .83, .76), sat=.92, eyes='eyes_darkbrown', hair='hair_culturalibre_hair_02', tint=(.03, .026, .025), brow=('eyebrows_eyebrow006', (.10, .085, .08)),
        coat=None, under='scrubs', scrubs=(.42, .44, .46), legs=(.06, .062, .07), shoes='shoes_shoes01', gear=('badge', 'glasses'), rim='onyx', band=(.1, .2, .5)),
    # the robbers: dark clothes, gloves, a knit cap pulled to the brows and a mask over nose and mouth (a balaclava
    # with only the eyes showing). They carry their guns as separate props, so the clips here are never used.
    'vic': dict(person=(dict(gender='male', age='young', race={'caucasian': 1.0}, muscle='average', weight='average', height='max', hw=.5, tall=1.84), {
            'head/head-square': .3, 'head/head-age-incr': .3, 'chin/chin-width-incr': .2}),
        skin='skin_middleage_caucasian_male', tone=(.92, .82, .76), sat=.88, eyes='eyes_grey', hair=None, tint=(.1, .1, .1), brow=('eyebrows_eyebrow006', (.15, .13, .12)),
        coat=(.022, .022, .025), under='shirt', shirt=(.05, .05, .055), tie=None, legs=(.03, .03, .035), shoes='shoes_shoes01', gear=('cap', 'mask', 'gloves'), robber=True, capc=(.016, .016, .018), maskc=(.02, .02, .022), glovec=(.02, .02, .022), band=(.1, .2, .5)),
    'cole': dict(person=(dict(gender='male', age='young', race={'african': 1.0}, muscle='average', weight='average', height='max', hw=.45, tall=1.82), {
            'head/head-oval': .3, 'head/head-age-incr': .2, 'chin/chin-width-incr': .2}),
        skin='skin_young_african_male', tone=(.86, .80, .76), sat=.95, eyes='eyes_darkbrown', hair=None, tint=(.03, .025, .02), brow=('eyebrows_eyebrow012', (.06, .05, .045)),
        coat=None, under='scrubs', scrubs=(.034, .035, .04), legs=(.03, .04, .07), shoes='shoes_shoes05', gear=('cap', 'mask', 'gloves'), robber=True, capc=(.016, .016, .018), maskc=(.018, .018, .02), glovec=(.02, .02, .022), band=(.1, .2, .5)),
    'reyes': dict(person=(dict(gender='male', age='young', race={'caucasian': .6, 'african': .4}, muscle='average', weight='average', height='max', hw=.45, tall=1.77), {
            'head/head-square': .2, 'head/head-age-incr': .25}),
        skin='skin_young_caucasian_male2', tone=(.86, .74, .64), sat=.95, eyes='eyes_brown', hair=None, tint=(.03, .025, .02), brow=('eyebrows_eyebrow006', (.08, .065, .06)),
        coat=None, under='scrubs', scrubs=(.02, .03, .055), legs=(.025, .025, .03), shoes='shoes_shoes05', gear=('cap', 'mask', 'gloves'), robber=True, capc=(.016, .016, .018), maskc=(.02, .02, .022), glovec=(.02, .02, .022), band=(.1, .2, .5)),
}
WHO = sys.argv[1]; D = DOCTORS[WHO]; mh.PERSON = (*D['person'], None)
import make_boss as bo, make_hero as he
from make_boss import vm, mt, up, np, bpy, bmesh, Vector, Matrix, P, REG, OBJ_G, Part, body_part, worn, M, EL, ER, load, material, V, pi, J, neck, sL, hL, hR, eL, eR, piece, disc, cord, sheet, PIECES, ARG, BVHTree
he.OUT = bo.OUT = OUT = os.path.join(HERE, 'raw', WHO); os.makedirs(OUT, exist_ok=True); RAW = '--raw' in sys.argv; HAS = lambda k: k in D['gear']; S = up.step
vm.MAT.update({
    'gold': vm.surface('gold', (.55, .36, .14), .22, 1.0, tone=.08, grime=.3), 'onyx': vm.surface('onyx', (.014, .013, .014), .18, .0, grime=.2),
    'steel': vm.surface('steel', (.52, .53, .55), .20, 1.0, wear=.3, wearcol=(.7, .7, .72), tone=.06, grime=.4), 'tubing': vm.surface('tubing', (.016, .017, .020), .34, .0, grime=.3, tone=.2),
    'card': vm.surface('card', (.66, .67, .68), .22, .0, grime=.2, tone=.03), 'band': vm.surface('band', D['band'], .25, .0, grime=.2, tone=.05), 'face': vm.surface('face', (.40, .27, .20), .3, .0, grime=.1), 'grey': vm.surface('grey', (.16, .19, .22), .3, .0, grime=.1),
    'ink': vm.surface('ink', (.012, .03, .12), .25, .0), 'red': vm.surface('red', (.32, .012, .014), .25, .0), 'pearl': vm.surface('pearl', (.62, .62, .60), .22, .0, tone=.05), 'glove': vm.surface('glove', (.045, .19, .42), .36, .0, tone=.12, grime=.35)})

if D.get('glovec'): vm.MAT['glove'] = vm.surface('glove', D['glovec'], .55, .0, tone=.1, grime=.3)
if D.get('robber'): vm.MAT['card'] = vm.surface('card', (.02, .02, .022), .6, .0, grime=.2)

# ------------------------------------------------------------------ cloth and skin
class Net:
    """a material written as sums rather than as boxes and wires"""
    def __init__(self, name):
        self.m = bpy.data.materials.new(name); self.m.use_nodes = True; t = self.m.node_tree; self.N, self.link = t.nodes, t.links.new; self.b = self.N['Principled BSDF']; g = self.N.new('ShaderNodeNewGeometry'); self.pos = g.outputs['Position']; self.xyz = self.apart(self.pos, 'ShaderNodeSeparateXYZ')
    def put(self, x, i): self.link(x, i) if hasattr(x, 'links') else setattr(i, 'default_value', x)
    def apart(self, x, kind='ShaderNodeSeparateColor'): q = self.N.new(kind); self.link(x, q.inputs[0]); return q.outputs
    def f(self, op, *a):
        q = self.N.new('ShaderNodeMath'); q.operation = op; [self.put(x, q.inputs[i]) for i, x in enumerate(a)]; return q.outputs[0]
    def step(self, x, a, c): q = self.N.new('ShaderNodeMapRange'); q.interpolation_type = 'SMOOTHSTEP'; self.put(x, q.inputs[0]); q.inputs[1].default_value = a; q.inputs[2].default_value = c; return q.outputs[0]
    def noise(self, sc, det=4, stretch=(1, 1, 1)): k = self.N.new('ShaderNodeMapping'); k.inputs['Scale'].default_value = stretch; self.link(self.pos, k.inputs[0]); q = self.N.new('ShaderNodeTexNoise'); q.inputs['Scale'].default_value = sc; q.inputs['Detail'].default_value = det; self.link(k.outputs[0], q.inputs['Vector']); return q.outputs[0]
    def mix(self, t, a, c, how='MIX'):
        q = self.N.new('ShaderNodeMix'); q.data_type = 'RGBA'; q.blend_type = how; full = lambda x: x if hasattr(x, 'links') else (*x[:3], 1); self.put(t, q.inputs['Factor']); self.put(full(a), q.inputs[6]); self.put(full(c), q.inputs[7]); return q.outputs[2]
    def bump(self, h, dist, prev=None): q = self.N.new('ShaderNodeBump'); q.inputs['Distance'].default_value = dist; self.link(h, q.inputs['Height']); (self.link(prev, q.inputs['Normal']) if prev else None); return q.outputs[0]
    def picture(self, im): u = self.N.new('ShaderNodeUVMap'); u.uv_map = 'old'; q = self.N.new('ShaderNodeTexImage'); q.image = im; self.link(u.outputs[0], q.inputs[0]); return q
    def grey(self, c): q = self.N.new('ShaderNodeRGBToBW'); self.link(c, q.inputs[0]); return q.outputs[0]
    def corner(self, d): a = self.N.new('ShaderNodeAmbientOcclusion'); a.samples = 10; a.inputs['Distance'].default_value = d; return self.f('SUBTRACT', 1, a.outputs['AO'])
    def done(self, c, rough, n, metal=0): self.put(c, self.b.inputs['Base Color']); self.put(rough, self.b.inputs['Roughness']); self.put(metal, self.b.inputs['Metallic']); self.link(n, self.b.inputs['Normal']); return self.m
def cloth(name, colour, photo=None, span=(.10, .19), rough=.82, soft=1.0, stiff=1.0, tie=None, collar=False):
    """washed cotton in one colour. photo: the picture the garment came with, for its seams and creases"""
    n = Net(name); weave = n.noise(1500, 2); dark = tuple(c * .80 for c in colour); c = n.mix(n.step(n.noise(8, 4), .35, .7), tuple(x * .93 for x in colour), colour); c = n.mix(n.f('MULTIPLY', weave, .22), c, dark)
    pull = n.noise(7, 2, (1, 1, .42)); crease = n.noise(30, 3, (1, 1, .55)); b = n.bump(pull, .016 * stiff); b = n.bump(crease, .0045 * soft, b); drape = n.noise(13, 3, (1.6, 1.6, .28)); b = n.bump(drape, .010 * soft, b)
    if photo:
        g = n.step(n.grey(n.picture(photo).outputs[0]), *span); c = n.mix(n.f('MULTIPLY', n.f('SUBTRACT', 1, g), .34), c, tuple(x * .45 for x in colour)); b = n.bump(g, .0016, b)
    if tie:                                                                          # collar and silk tie as the picture has them, in our colours
        m = n.grey(n.picture(necktie()).outputs[0]); lum = n.grey(n.picture(load(mh.texture('outfit_male_elegantsuit01.jpg'))).outputs[0]); c = n.mix(1, c, n.mix(n.step(lum, .15, .75), (.45, .45, .45), (1, 1, 1)), 'MULTIPLY'); c = n.mix(m, c, n.mix(n.step(lum, .16, .50), tie, (.40, .38, .36))); b = n.bump(m, .0022, b); rough = n.f('SUBTRACT', rough, n.f('MULTIPLY', m, .3))
    if collar:                                                                       # a V cut into the front, piped, over a white tee
        z0 = neck[2] - .135; v = n.f('SUBTRACT', n.f('MULTIPLY', n.f('ABSOLUTE', n.xyz[0]), 1.75), n.f('SUBTRACT', n.xyz[2], z0)); front = n.step(n.xyz[1], neck[1] + .01, neck[1] - .01); inside = n.f('MULTIPLY', n.step(v, 0, -.0012), front); pipe = n.f('MULTIPLY', n.f('MULTIPLY', n.step(v, .015, .0138), n.step(v, -.0012, 0)), front)
        c = n.mix(pipe, c, tuple(x * .62 for x in colour)); c = n.mix(inside, c, (.62, .64, .66)); b = n.bump(n.f('MULTIPLY', n.step(v, -.001, .001), front), .0030, b)
        seam = n.f('ABSOLUTE', n.f('SUBTRACT', n.f('ABSOLUTE', n.xyz[0]), .118)); b = n.bump(n.step(seam, 0, .0016), .0010, b)
    c = n.mix(n.f('MULTIPLY', n.step(n.corner(.045), .10, .75), .62), c, tuple(x * .22 for x in colour)); b = n.bump(weave, .00028, b); return n.done(c, n.f('ADD', n.f('SUBTRACT', rough, .06), n.f('MULTIPLY', crease, .12)), b)
def plain(name, photo, dim=1.0, rough=.55): n = Net(name); c = n.mix(1.0, n.picture(photo).outputs[0], (dim,) * 3, 'MULTIPLY'); c = n.mix(n.f('MULTIPLY', n.step(n.corner(.02), .2, .8), .6), c, (.01, .01, .01)); return n.done(c, rough, n.bump(n.noise(400, 2), .0002))
def flesh(photo, eye):
    """0 skin, 1 nitrile gloves, 2 the eyes. Vertex colours: r where hair grows, g round the eyes, b lips"""
    n = Net('flesh'); pic = n.picture(photo).outputs[0]; at = n.N.new('ShaderNodeAttribute'); at.attribute_name = 'marks'; r, g, l = n.apart(at.outputs['Color'])[:3]; hsv = n.N.new('ShaderNodeHueSaturation'); hsv.inputs['Saturation'].default_value = D['sat']; n.link(pic, hsv.inputs['Color'])
    c = n.mix(1.0, hsv.outputs[0], D['tone'], 'MULTIPLY'); blotch = n.step(n.noise(34, 5), .45, .72); c = n.mix(n.f('MULTIPLY', blotch, .14), c, (.42, .15, .11)); c = n.mix(n.f('MULTIPLY', n.step(n.noise(170, 2), .64, .72), .16), c, (.16, .07, .045))
    c = n.mix(n.f('MULTIPLY', g, .26), c, (.20, .085, .075)); c = n.mix(n.f('MULTIPLY', r, .80), c, tuple(x * .55 for x in D['tint'])); c = n.mix(n.f('MULTIPLY', n.step(n.corner(.013), .12, .65), .62), c, (.10, .026, .018))
    lum = n.grey(pic); b = n.bump(lum, .0036); b = n.bump(n.noise(1100, 3), .00030, b); b = n.bump(n.noise(320, 2, (1, 1, 2.2)), .00035, b); rough = n.f('SUBTRACT', .54, n.f('MULTIPLY', n.step(n.noise(45, 4), .4, .7), .14)); n.done(c, n.f('SUBTRACT', rough, n.f('MULTIPLY', l, .14)), b)
    q = Net('nitrile'); w = q.noise(60, 4, (1, 1, 1)); c = q.mix(q.step(w, .3, .7), (.038, .165, .38), (.055, .215, .46)); c = q.mix(q.f('MULTIPLY', q.step(q.corner(.012), .1, .7), .7), c, (.008, .035, .09)); b = q.bump(w, .0030); q.done(c, .34, q.bump(q.noise(220, 2), .0004, b))
    e = Net('eye'); c = e.mix(1.0, e.picture(eye).outputs[0], (.82, .80, .79), 'MULTIPLY'); e.done(c, .06, e.bump(e.noise(3, 0), .000001)); return [n.m, q.m, e.m]

# ------------------------------------------------------------------ garments
def DRAPE(p):
    """the hang of loose cotton: long soft pulls downwards, more of them low on the garment"""
    q = p * np.array((1, 1, .22)); return (up.noise(q, 17, 4, 2) - .5) * .016 + (up.noise(p * np.array((1, 1, .5)), 9, 8, 2) - .5) * .012
def necktie():
    """where the picture of the suit shows the tie"""
    from PIL import Image, ImageDraw
    m = Image.new('L', (2048, 2048), 0); ImageDraw.Draw(m).polygon([((.33 + x / 900 * .18) * 2048, y / 1000 * .2 * 2048) for x, y in ((258, 480), (285, 428), (352, 402), (400, 420), (405, 500), (388, 548), (356, 592), (302, 745), (165, 930), (140, 905), (193, 650), (258, 545))], 255); m.save(f'{OUT}/tie.png'); return load(f'{OUT}/tie.png', False)
def object_of(p, kinds, mats):
    """a part as a mesh that remembers where each corner was in the picture it came with"""
    o = p.object(bpy.data.materials.new('t')); me = o.data; me.uv_layers[0].name = 'old'; me.materials.clear(); [me.materials.append(m) for m in mats]; me.polygons.foreach_set('material_index', [int(k) for k in kinds]); me.uv_layers.new(name='UVMap'); me.uv_layers.active = me.uv_layers['UVMap']; me.uv_layers['UVMap'].active_render = True; return o
def joined(parts):
    """several parts as one: (part, kind of each face)"""
    co, uv, faces, fuv, w, kind = [], [], [], [], [], []
    for p, k in parts:
        a, b = sum(map(len, co)), sum(map(len, uv)); co.append(p.co); uv.append(p.uv); faces += [[i + a for i in f] for f in p.faces]; fuv += [[i + b for i in f] for f in p.fuv]; w += list(p.w); kind += list(np.broadcast_to(k, len(p.faces)))
    return Part('p', np.concatenate(co), faces, fuv, np.concatenate(uv), w), np.array(kind)
def tidy(p, kind):
    """drop points no face uses"""
    used = sorted({i for f in p.faces for i in f}); at = {i: k for k, i in enumerate(used)}; p.co = p.co[used]; p.w = [p.w[i] for i in used]; p.faces = [[at[i] for i in f] for f in p.faces]; return p, kind
def pick(p, kind, ok): k = np.flatnonzero(ok); p.faces = [p.faces[i] for i in k]; p.fuv = [p.fuv[i] for i in k]; return tidy(p, kind[k])
def islands(p):
    """a number for every face: which loose piece of the pattern it belongs to"""
    uf = list(range(len(p.uv)))
    def find(i):
        while uf[i] != i: uf[i] = uf[uf[i]]; i = uf[i]
        return i
    for f in p.fuv:
        for i in f[1:]: uf[find(i)] = find(f[0])
    return np.array([find(f[0]) for f in p.fuv])
COAT, SHIRT, LEGS, BUTTON, SHOE, SCRUB = range(6)
def suit():
    """MakeHuman's lounge suit taken apart: jacket, shirt and collar, tie, trousers, buttons"""
    p = worn('outfit_male_elegantsuit01'); ph = up.read(mh.texture('outfit_male_elegantsuit01.jpg')); c = np.array([p.uv[f].mean(0) for f in p.fuv]); px = ph[np.clip(((1 - c[:, 1]) * len(ph)).astype(int), 0, len(ph) - 1), np.clip((c[:, 0] * ph.shape[1]).astype(int), 0, ph.shape[1] - 1)]
    isl = islands(p); kind = np.full(len(c), COAT); y = 1 - c[:, 1]; kind[(y > .47) & (c[:, 0] < .745)] = LEGS; light = {i: px[isl == i].mean() for i in set(isl.tolist())}
    for i, l in light.items():
        m = isl == i
        if l > .3: kind[m] = SHIRT
        elif m.sum() < 40: kind[m] = BUTTON
    return p, kind
def tails(tree, zc, zh, gap, colour):
    """the long skirts of the coat, hung from where the jacket is cut off at zc down to zh; open at the front"""
    nu, nv = 60, 16; legs = worn('outfit_male_elegantsuit01').co; cy = J('pelvis')[1]; ang = lambda j, t: (gap[0] + (gap[1] - gap[0]) * S(.05, .9, t)) + (2 * pi - 2 * (gap[0] + (gap[1] - gap[0]) * S(.05, .9, t))) * j / nu
    def hull(z):
        q = legs[np.abs(legs[:, 2] - z) < .022][:, :2]; q = q[np.abs(q[:, 0]) < .30]; q = q[np.lexsort((q[:, 1], q[:, 0]))]
        def half(s):
            h = []
            for a in s:
                while len(h) > 1 and (h[-1][0] - h[-2][0]) * (a[1] - h[-2][1]) - (h[-1][1] - h[-2][1]) * (a[0] - h[-2][0]) <= 0: h.pop()
                h.append(a)
            return h[:-1]
        return np.array(half(q) + half(q[::-1]))
    def out(h, d):
        best = 0
        for a, b in zip(h, np.roll(h, -1, 0)):
            e = b - a; den = d[0] * e[1] - d[1] * e[0]
            if abs(den) < 1e-12: continue
            a_ = a - np.array((0, cy)); t = (a_[0] * e[1] - a_[1] * e[0]) / den; s = (a_[0] * d[1] - a_[1] * d[0]) / den
            if t > 0 and -1e-6 <= s <= 1 + 1e-6: best = max(best, t)
        return best
    top = None; rows = []
    for i in range(nv + 1):
        t = i / nv; z = zc + (zh - zc) * t; h = hull(z); r = []
        for j in range(nu + 1):
            a = ang(j, t); d = np.array((math.sin(a), -math.cos(a)))
            if i == 0: k = tree.ray_cast(V((d[0] * .6, cy + d[1] * .6, z + .004)), V((-d[0], -d[1], 0)))[0]; r.append(np.hypot(k.x, k.y - cy) if k else out(h, d) + .012)
            else: r.append(max(out(h, d) + .010 + .030 * t, 0))
        r = np.array(r); r = np.convolve(np.pad(r, 2, 'edge'), np.array((1, 2, 3, 2, 1)) / 9, 'valid') if i else r; top = r if i == 0 else top; b = S(0, .30, t); r = top * (1 + .10 * t) * (1 - b) + np.maximum(r, top * (1 + .05 * t)) * b; row = []
        for j in range(nu + 1):
            a = ang(j, t); wave = (.010 * math.sin(a * 7 + 1.1 * math.sin(a * 2.3)) + .005 * math.sin(a * 17 + 3 * t)) * S(.04, .9, t); q = r[j] + wave; row.append((math.sin(a) * q, cy - math.cos(a) * q, z + .004 * (i == 0)))
        rows.append(row)
    q = np.array(rows); du, dv = np.gradient(q, axis=0), np.gradient(q, axis=1); n = np.cross(du, dv); n /= np.linalg.norm(n, axis=2, keepdims=True) + 1e-9
    if (n[:, nu // 2] @ np.array((0, 1, 0))).mean() < 0: n = -n
    th = .0030; co = np.concatenate([q.reshape(-1, 3), (q - n * th).reshape(-1, 3)]); K = (nu + 1) * (nv + 1); uv, faces, fuv = [], [], []; at = lambda i, j: i * (nu + 1) + j
    for off in (0, 1.6):
        for i in range(nv + 1):
            for j in range(nu + 1): uv.append((off + j / nu * 1.5, 1 - i / nv * .6))
    for i in range(nv):
        for j in range(nu): f = [at(i, j), at(i + 1, j), at(i + 1, j + 1), at(i, j + 1)]; faces += [f, [K + k for k in f[::-1]]]; fuv += [f, [K + k for k in f[::-1]]]
    rim = [at(i, 0) for i in range(nv + 1)] + [at(nv, j) for j in range(1, nu + 1)] + [at(i, nu) for i in range(nv - 1, -1, -1)]
    for a, b in zip(rim, rim[1:]): faces.append([b, a, K + a, K + b]); fuv.append([b, a, a, b])
    return Part('tails', co, faces, fuv, uv, [dict(TAIL_W(c, zc, zh)) for c in co]), q, n
def TAIL_W(c, zc, zh):
    """below the waist a coat follows whichever leg is under it, and both a little at the back"""
    t = float(np.clip((zc - c[2]) / (zc - zh), 0, 1)); l = float(S(-.09, .09, c[0])); k = .10 + .78 * float(S(0, .45, t)); return {'pelvis': 1 - k, 'thigh_l': k * l, 'thigh_r': k * (1 - l)}
def puff(p, k=1.0):
    """loose cotton: hangs off the body, more so low down"""
    n = p.normals(); low = S(neck[2] - .10, J('pelvis')[2] - .05, p.co[:, 2]); p.co = p.co + n * ((0 + .004 + .012 * low) * k)[:, None]; return p
def scrubs(whole, coat=None):
    """a T-shirt and jeans cut again as theatre dress. Under a coat only the piece that shows between the lapels is kept"""
    p = worn('outfit_male_casualsuit04'); c = np.array([p.uv[f].mean(0) for f in p.fuv]); y = 1 - c[:, 1]; kind = np.where(y < .40, SCRUB, LEGS); n0 = [len(f) for f in p.faces]; q = he.subdivide(p, 1); kind = np.repeat(kind, n0)
    if whole:
        top = np.zeros(len(q.co), bool); [top.__setitem__(f, True) for f, k in zip(q.faces, kind) if k == SCRUB]; n = q.normals(); z = q.co[:, 2]; pel = J('pelvis')[2]
        loose = np.where(top, .003 + .012 * S(neck[2] - .10, pel, z), .004 + .010 * S(pel, pel - .25, z) * S(.05, .30, z)); q.co = q.co + n * (loose + DRAPE(q.co))[:, None]; return q, kind
    m = np.array([q.co[f].mean(0) for f in q.faces]); behind = np.zeros(len(q.co), bool)
    for i in {i for f, k in zip(q.faces, kind) if k == SCRUB for i in f}:
        x, y, z = q.co[i]; h = coat.ray_cast(V((x, -1, z)), V((0, 1, 0)))[0]
        if h and h.y < y + .012: behind[i] = True; q.co[i][1] = max(y, h.y + .009)
    hid = np.array([behind[f].all() for f in q.faces]); keep = (kind == LEGS) | (~hid & (np.abs(m[:, 0]) < .080) & (m[:, 1] < neck[1] - .01) & (m[:, 2] > neck[2] - .34)); return pick(q, kind, keep)
def dressed():
    """everything cut from cloth, and the coat it hangs in for things laid on top"""
    parts = []; ph = lambda n: load(mh.texture(n)); shoes = worn(D['shoes']); tail = None
    if D['coat']:
        p, kind = suit(); m = np.array([p.co[f].mean(0) for f in p.faces]); zc = J('pelvis')[2] + .055; zh = he.joint('l-knee')[2] - .035; jacket = [f for f, k in zip(p.faces, kind) if k == COAT]; tree = BVHTree.FromPolygons([tuple(c) for c in p.co], jacket); t, grid, nrm = tails(tree, zc, zh, (.035, .30) if D['under'] == 'shirt' else (.05, .46), None)
        ok = ~((kind == COAT) & (m[:, 2] < zc)) & ~((kind == BUTTON) & (m[:, 2] < zc)); ok &= ~((kind == LEGS) & (m[:, 2] > zc + .03))
        if D['under'] == 'scrubs': ok &= (kind == COAT) | (kind == BUTTON); q, k2 = scrubs(False, tree); parts.append((q, k2))
        p, kind = pick(p, kind, ok); parts += [(p, kind), (t, COAT)]; tail = (t, grid, nrm, zc, zh)
    else: parts.append(scrubs(True))
    parts.append((shoes, SHOE)); p, kind = joined(parts); up_ = [f for f, k in zip(p.faces, kind) if k in (COAT, SHIRT, SCRUB, LEGS)]; tree = BVHTree.FromPolygons([tuple(c) for c in p.co], up_)
    s = ph('outfit_male_elegantsuit01.jpg'); top = D.get('scrubs', (.5, .5, .5)); mats = [cloth('coat', D['coat'] or (.5, .5, .5), None, stiff=1.1, soft=.8), cloth('shirt', D.get('shirt', top), None, rough=.7, stiff=.4, tie=D.get('tie')), cloth('legs', D['legs'], None if D['under'] == 'scrubs' else s, (.08, .17), rough=.86), vm.MAT['pearl'], plain('shoe', ph(D['shoes'].replace('shoes_', 'outfit_') + '.jpg'), .30 if D['shoes'].endswith('01') else .85), cloth('scrub', top, None, collar=True)]
    return object_of(p, kind, mats), tree, tail

# ------------------------------------------------------------------ what they carry
HEADF = [f for f in bo.faces if all(REG[i] in ('head', 'neck') for i in f)]; SKULL = BVHTree.FromPolygons([tuple(p) for p in P], HEADF)
def face_at(x, z, off=0): h = SKULL.ray_cast(V((M[0] + x, M[1] - .3, M[2] + z)), V((0, 1, 0))); return h[0] + V(h[1]) * off if h[0] else V((M[0] + x, M[1], M[2] + z))
def side_at(y, z, s, off=0): h = SKULL.ray_cast(V((s * .3, M[1] + y, M[2] + z)), V((-s, 0, 0))); return h[0] + V((s * off, 0, 0)) if h[0] else V((s * .07, M[1] + y, M[2] + z))
def around(axis_y, z, a, off=0):
    d = V((math.sin(a), -math.cos(a), 0)); c = V((0, axis_y, z)); h = SKULL.ray_cast(c + d * .3, -d); return (h[0] - c).dot(d) + off if h[0] else 0
def glasses():
    m = D['rim']; thin = m == 'gold'; y = min(face_at(0, -.010).y - .004, face_at(0, .012).y - .003, M[1] - .020); w, h = (.0235, .0165) if thin else (.0235, .0168); r = .0011 if thin else .0014; z = M[2] - .003
    for s in (1, -1):
        cx = s * (abs(EL[0]) + .0015); ring = []
        for k in range(29): a = 2 * pi * k / 28; e = .62; x = math.copysign(abs(math.cos(a)) ** e, math.cos(a)) * w; v = math.copysign(abs(math.sin(a)) ** e, math.sin(a)) * h; ring.append(V((cx + x, y + .011 * ((cx + x) / .055) ** 2, z + v + v * v * 6 * (-1 if v < 0 else 0))))
        cord(ring, r, m, 'head'); o = V((cx + s * w, ring[0].y, z + .006)); ear = side_at(.088, .010, s, .003); mid = V((max(abs(ear.x), abs(o.x) + .002) * s, M[1] + .040, M[2] + .010)); cord([o, o + V((s * .004, .004, .001)), mid, ear, side_at(.104, -.018, s, .002)], r * 1.15, m, 'head')
        nose = V((s * .0095, y + .003, z - .004)); cord([ring[14] if s > 0 else ring[0], nose], .0008, m, 'head')
    cord([V((-abs(EL[0]) + w - .001, y + .003, z + .005)), V((0, y - .001, z + .008)), V((abs(EL[0]) - w + .001, y + .003, z + .005))], r * 1.1, m, 'head')
def stethoscope(tree):
    """worn round the neck, bell on the left of the chest"""
    front = lambda x, z, off=.007: (lambda h: V((x, h[0].y - off, z)) if h[0] else V((x, neck[1] - .12, z)))(tree.ray_cast(V((x, -1, z)), V((0, 1, 0)))); top = lambda x, y: (lambda h: V((x, y, h[0].z + .007)) if h[0] else V((x, y, neck[2] - .02)))(tree.ray_cast(V((x, y, neck[2] + .05)), V((0, 0, -1)))); z = sL[2]
    back = lambda x, dz: V((x, max(neck[1] + .050, (BACK(tree, x, neck[2] - .012 + dz)) + .008), neck[2] - .012 + dz)); left = [front(.088, z - .235, .010), front(.090, z - .19), front(.084, z - .12), front(.078, z - .05), top(.076, neck[1] - .040), top(.074, neck[1]), back(.052, 0), back(0, .008)]
    right = [back(-.052, 0), top(-.074, neck[1]), top(-.076, neck[1] - .040), front(-.078, z - .05), front(-.082, z - .10), front(-.080, z - .145)]; cord(left + right, .0042, 'tubing')
    j = right[-1]
    for s in (1, -1): a = front(-.080 + s * .016, z - .185); b = front(-.080 + s * .024, z - .235); c = front(-.080 + s * .013, z - .272, .012); cord([j, a, b, c], .0024, 'steel'); piece(vm.rod(c, c + V((-s * .004, -.004, -.008)), .0046, .0034, 12), 'onyx', None)
    b = left[0]; d = V((0, -1, .08)).normalized(); disc(b - d * .001, d, .0215, .0065, 'steel', None, 32); disc(b + d * .006, d, .0185, .0012, 'card', None, 32); disc(b + V((0, 0, .026)) - d * .001, d, .0070, .008, 'steel', None, 16)
def BACK(tree, x, z): h = tree.ray_cast(V((x, 1, z)), V((0, -1, 0))); return h[0].y if h[0] else neck[1] + .05
WIDE = min(1, abs(sL[0]) / .175)
def badge(tree):
    x, z = (.098 * WIDE, sL[2] - .150) if D['coat'] else (-.088, sL[2] - .165); h = tree.ray_cast(V((x, -1, z)), V((0, 1, 0))); n = V(h[1]); n = V((n.x * .6, n.y, n.z * .4)).normalized(); up_ = V((0, 0, 1)); up_ = (up_ - n * up_.dot(n)).normalized(); r = up_.cross(n); c = h[0] + n * .006; c = V(c)
    def plate(u, v, w, t, mat, lift): bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1.0); bm.transform(Matrix.Translation(c + r * u + up_ * v + n * lift) @ Matrix((r, up_, n)).transposed().to_4x4() @ Matrix.Diagonal((w, t, .0014, 1))); piece(bm, mat, 'spine_03')
    plate(0, 0, .056, .084, 'card', 0); plate(0, .033, .056, .018, 'band', .0004); plate(-.012, .004, .024, .030, 'grey', .0005); disc(c + r * -.012 + up_ * .008 + n * .0010, n, .0068, .0008, 'face', 'spine_03', 16); plate(-.012, -.0055, .018, .010, 'ink', .0009)
    for k in range(4): plate(.0135, .012 - .0075 * k, .018 - .004 * (k % 2), .0026, 'grey', .0005)
    for k in range(12): plate(-.022 + .0040 * k, -.028, .0008 + .0012 * (k * 7 % 3 == 0), .013, 'onyx', .0005)
    plate(0, .052, .010, .020, 'steel', .0008)
def pens(tree):
    x, z = -.098 * WIDE, sL[2] - .135; at = lambda u, v, off: (lambda h: V((u, (h[0].y if h[0] else sL[1] - .06) - off, v)))(tree.ray_cast(V((u, -1, v)), V((0, 1, 0)))); rows = [[at(x + (j / 5 - .5) * .092 * WIDE, z - .105 * i / 5, .0024) for j in range(6)] for i in range(6)]; sheet(rows, .0022, 'pocket', V((0, -1, 0)), 'spine_03', smooth=True)
    for k, m in enumerate(('ink', 'red', 'steel')): a = at(x - .020 + .012 * k, z + .020, .005); piece(vm.rod(a, V((a.x, a.y + .003, z - .02)), .0038, None, 10), m, 'spine_03'); cord([a + V((0, -.004, .001)), a + V((0, -.0052, -.012)), V((a.x, a.y - .005, z - .008))], .0010, 'steel', 'spine_03')
def pockets(tail):
    """patch pockets on the skirts of the coat, with a welt along the top"""
    t, grid, nrm, zc, zh = tail; tree = BVHTree.FromPolygons([tuple(c) for c in t.co], t.faces); w = lambda c: TAIL_W(c, zc, zh); cy = J('pelvis')[1]
    for s in (1, -1):
        def on(a, z, off): d = V((s * math.sin(a), -math.cos(a), 0)); h = tree.ray_cast(V((0, cy, z)) + d * .7, -d); return (h[0] + d * off) if h[0] else V((0, cy, z)) + d * .18
        a0, a1 = .50, 1.22; d = V((s * math.sin(.86), -math.cos(.86), 0)); sheet([[on(a0 + (a1 - a0) * j / 8, zc - .045 - .165 * i / 7, .0030) for j in range(9)] for i in range(8)], .0025, 'pocket', d, w=w, smooth=True); sheet([[on(a0 - .008 + (a1 - a0 + .016) * j / 8, zc - .043 - .026 * i / 2, .0052) for j in range(9)] for i in range(3)], .0022, 'pocket', d, w=w, smooth=True)
def ring_round(c, ax, r, thick, mat, bone, tree=None):
    """a rolled edge round a limb"""
    ax = V(ax).normalized(); u = ax.orthogonal().normalized(); v = ax.cross(u); pts = []
    for k in range(25):
        a = 2 * pi * k / 24; d = u * math.cos(a) + v * math.sin(a); h = tree.ray_cast(V(c) + d * .12, -d) if tree else (None,); pts.append((h[0] if h[0] else V(c) + d * r) + d * thick * .55)
    cord(pts, thick, mat, bone)
def gloves():
    arms = [f for f in bo.faces if all(REG[i] in ('hand', 'forearm') for i in f)]
    for h, e, s in ((hL, eL, 'l'), (hR, eR, 'r')): tree = BVHTree.FromPolygons([tuple(p) for p in P], [f for f in arms if (P[f].mean(0)[0] > 0) == (s == 'l')]); d = V(e) - V(h); d.normalize(); ring_round(V(h) + d * CUFF, d, .032, .0020, 'glove', 'lowerarm_' + s, tree)
CUFF = .050
def watch():
    arms = [f for f in bo.faces if all(REG[i] in ('hand', 'forearm') for i in f) and P[f].mean(0)[0] > 0]; tree = BVHTree.FromPolygons([tuple(p) for p in P], arms); d = (V(eL) - V(hL)).normalized(); c = V(hL) + d * .006; ring_round(c, d, .030, .0034, 'onyx', 'hand_l', tree); u = V((0, 0, 1)); u = (u - d * u.dot(d)).normalized(); h = tree.ray_cast(c + u * .1, -u)[0] or c + u * .025; disc(h - u * .001, u, .0165, .0075, 'steel', 'hand_l', 28); disc(h + u * .0062, u, .0138, .0010, 'card', 'hand_l', 28)
def mask():
    """a pleated surgical mask drawn tight from the bridge of the nose to under the chin"""
    ay = M[1] + .062; nu, nv = 26, 18; z0, z1 = M[2] - .024, he.joint('mouth')[2] - .056; R = np.zeros((nv + 1, nu + 1)); A = lambda j, i: (j / nu - .5) * 2 * (1.18 - .10 * abs(i / nv - .55) - .12 * S(.75, 1, i / nv)); Z = lambda j, i: z0 + (z1 - z0) * i / nv - .010 * (abs(j / nu - .5) * 2) ** 2 * (1 - i / nv) + .024 * (abs(j / nu - .5) * 2) ** 2 * (i / nv)
    for i in range(nv + 1):
        for j in range(nu + 1): R[i, j] = around(ay, Z(j, i), A(j, i)) or .055
    base = R.copy()
    for _ in range(26): q = np.pad(R, 1, 'edge'); R = np.maximum(base, .96 * (q[:-2, 1:-1] + q[2:, 1:-1] + q[1:-1, :-2] + q[1:-1, 2:]) / 4 + .04 * R)
    k = np.abs(np.arange(nu + 1) / nu - .5) * 2; i_ = np.arange(nv + 1) / nv; R += .0032 + .0020 * (1 - k ** 4)[None] * np.clip(np.sin(i_ * pi), 0, 1)[:, None] ** .4; pleat = np.zeros(nv + 1)
    for c in (.36, .52, .68): pleat += np.where((i_ > c - .07) & (i_ <= c + .001), .0022 * (i_ - c + .07) / .07, 0)
    R += pleat[:, None] * (1 - k ** 6)[None]; g = [[V((math.sin(A(j, i)) * R[i, j], ay - math.cos(A(j, i)) * R[i, j], Z(j, i))) for j in range(nu + 1)] for i in range(nv + 1)]; sheet(g, .0016, 'mask', V((0, -1, 0)), 'head', smooth=True)
    cord([p + V((0, -.0007, 0)) for p in g[0]], .0011, 'mask', 'head'); cord(g[-1], .0011, 'mask', 'head'); piece(vm.tube([tuple(g[0][j] + V((0, -.0006, -.005))) for j in range(8, 19)], .0016, 6, 2), 'mask', 'head', smooth=True)
    for s, j in ((1, nu), (-1, 0)): cord([g[1][j], side_at(.060, .004, s, .003), side_at(.100, .012, s, .004), side_at(.108, -.012, s, .003), side_at(.095, -.036, s, .003), g[-2][j]], .0011, 'card', 'head')
def cap():
    """a theatre cap: a band above the brows, gathered cloth over the crown, tied behind"""
    c = V((0, M[1] + .088, M[2] + .030)); nu, nv = 48, 14; rows = []; brim = lambda a: .052 - .040 * S(.6, 1.7, abs(a)) - .034 * S(1.9, 2.9, abs(a))
    for i in range(nv + 1):
        t = i / nv; r = []
        for j in range(nu + 1):
            a = (j / nu) * 2 * pi - pi; z0 = brim(a) - .030; el0 = math.atan2(z0, .095); el = el0 + (pi / 2 - el0) * t; d = V((math.sin(a) * math.cos(el), -math.cos(a) * math.cos(el), math.sin(el))); h = SKULL.ray_cast(c + d * .35, -d); rad = (h[0] - c).dot(d) if h[0] else .105
            back = S(.8, 2.6, abs(a)); loose = .0050 + (.012 + .012 * back) * math.sin(min(1, t * 1.9) * pi / 2) * (1 - .5 * t); g = .0026 * math.sin(a * 15 + 2 * math.sin(a * 4)) * S(.10, .30, t) * (1 - S(.55, .95, t)); r.append(c + d * (rad + loose + g))
        rows.append(r)
    q = np.array([[tuple(p) for p in r] for r in rows]); q[:, -1] = q[:, 0]; bm = bmesh.new(); g = [[bm.verts.new(tuple(q[i, j])) for j in range(nu)] for i in range(nv)]; tip = bm.verts.new(tuple(q[nv].mean(0)))
    for i in range(nv - 1):
        for j in range(nu): k = (j + 1) % nu; bm.faces.new((g[i][j], g[i][k], g[i + 1][k], g[i + 1][j]))
    for j in range(nu): bm.faces.new((g[nv - 1][j], g[nv - 1][(j + 1) % nu], tip))
    piece(bm, 'cap', 'head', smooth=True); band = [V(p) for p in q[0]]; cord(band, .0030, 'cap', 'head'); band = [V(p) for p in q[1]]; cord([p + (p - c).normalized() * .001 for p in band], .0016, 'cap', 'head')
    k = V(q[0, 0]) + V((0, .004, 0)); disc(k, (0, 1, 0), .0075, .008, 'cap', 'head', 10)
    for s in (1, -1): cord([k, k + V((s * .014, .012, -.012)), k + V((s * .020, .010, -.040)), k + V((s * .016, .004, -.066))], .0026, 'cap', 'head')
def theatre(tree):
    """a breast pocket on the scrubs and the tie of the trousers"""
    at = lambda x, z, off: (lambda h: V((x, h[0].y - off, z)) if h[0] else V((x, -.13, z)))(tree.ray_cast(V((x, -1, z)), V((0, 1, 0)))); z = sL[2] - .150
    sheet([[at(.088 + (j / 6 - .5) * .096, z - .105 * i / 5, .0022) for j in range(7)] for i in range(6)], .0022, 'pocket', V((0, -1, 0)), 'spine_03', smooth=True)

# ------------------------------------------------------------------ the person
def shape_of(e): return he.world(he.grown(he.shaped(he.SPEC, e)))
KEYS = {'open': {'mouth-open': .55, 'mouth-part-later': .15}, 'blink': {'eye-left-closure': 1, 'eye-right-closure': 1}}
def scalp(p):
    if HAS('cap'): return 0 * p[..., 0]
    return 0 * p[..., 0]
def body():
    """head, neck and whatever of the arms the clothes leave bare"""
    nz = neck[2]; bare = not D['coat']; wrist = {1: (hL, eL), -1: (hR, eR)}
    def along(c): h, e = wrist[1 if c[0] > 0 else -1]; h, e = np.array(h), np.array(e); d = e - h; return (c - h) @ d / np.linalg.norm(d)
    def limb(f):
        c = P[f].mean(0); r = [REG[i] for i in f]
        if not all(x in ('hand', 'forearm', 'arm') for x in r): return False
        return along(c) < (.40 if bare else .035)
    head = body_part('body', lambda f: all(REG[i] in ('head', 'neck', 'torso') for i in f) and P[f].mean(0)[2] > nz - .10 and abs(P[f].mean(0)[0]) < .13); keys = {k: shape_of(e) for k, e in KEYS.items()}; fine = head; moved = {k: c - head.co for k, c in keys.items()}
    arms = body_part('arms', limb); arms, _ = tidy(arms, np.zeros(len(arms.faces))); fine, _ = (fine, 0); g = np.array([1 if HAS('gloves') and along(arms.co[f].mean(0)) < CUFF else 0 for f in arms.faces]); on = np.zeros(len(arms.co)); [on.__setitem__(f, 1) for f, k in zip(arms.faces, g) if k]; arms.co = arms.co + arms.normals() * (on * .0009)[:, None]
    eq = worn('eyes_high-poly'); eq.w = [{'head': 1.0}] * len(eq.w); eq.keep(lambda i, f: not (eq.uv[eq.fuv[i]].mean(0)[0] > .86 and eq.uv[eq.fuv[i]].mean(0)[1] < .14)); n = len(fine.co); p, kind = joined([(fine, 0), (arms, g), (eq, 2)])
    for k, d in moved.items(): c = p.co.copy(); c[:n] += d * (S(M[2] - .16, M[2] - .10, fine.co[:, 2]))[:, None]; p.keys[k] = c
    photo = load(mh.texture(D['skin'] + '.jpg')); o = object_of(p, kind, flesh(photo, load(mh.texture(D['eyes'] + '.png')))); me = o.data; used = np.array(sorted({i for f in p.faces for i in f})); co = p.co[used]; at = me.attributes.new('marks', 'FLOAT_COLOR', 'POINT'); d = co - M
    tired = sum(up.near(d, (e[0], e[1] - .01, e[2] - .012), (.024, .04, .018)) for e in (EL - M, ER - M)); mo = he.joint('mouth') - M; lips = up.near(d, (0, mo[1], mo[2]), (.028, .05, .012)); at.data.foreach_set('color', np.stack([np.clip(scalp(co), 0, 1), np.clip(tired, 0, 1), np.clip(lips, 0, 1), 0 * lips + 1], 1).ravel()); return o
def hair():
    """hair, brows and lashes on one sheet: hair above, brows and lashes in the strip below"""
    from PIL import Image
    size = 1024; pic = Image.new('RGBA', (size, size), (0, 0, 0, 0)); parts = []; rows = [('hair', D['hair'], D['tint'], (0, 0, 1024, 768)), ('brow', D['brow'][0], D['brow'][1], (0, 768, 512, 256)), ('lash', 'eyelashes_eyelashes01', (.03, .025, .025), (512, 768, 512, 256))]
    for kind, name, tint, (x, y, w, h) in rows:
        if not name: continue
        q = worn(name); q.w = [{'head': 1.0}] * len(q.w); f = mh.texture(name + ('_dye' if os.path.exists(mh.texture(name + '_dye.png')) else '') + '.png'); a = np.asarray(Image.open(f).convert('RGBA'), 'f4') / 255; g = a[..., :3].mean(-1); m = g[a[..., 3] > .5].mean(); a = a.copy(); a[..., :3] = np.clip((g / max(m, 1e-3))[..., None] ** (.9 if kind == 'hair' else .5) * np.array(tint), 0, 1) ** (1 / 2.2); pic.paste(Image.fromarray((a * 255).astype('u1')).resize((w, h), Image.LANCZOS), (x, y))
        u = np.clip(q.uv, .002, .998); q.uv = np.stack([(x + u[:, 0] * w) / size, 1 - (y + (1 - u[:, 1]) * h) / size], 1); q.name = kind
        if kind != 'hair': q.co = q.co + np.array((0, -.0006, 0))
        parts.append((q, 0, name))
    a = np.asarray(pic).copy(); a[:768, :, 3] = np.clip((a[:768, :, 3].astype('f4') - 85) * 1.9, 0, 255).astype('u1'); hit = a[..., 3] > 60; rgb = up.spread(a[..., :3].astype('f4') / 255, hit, 10); up.save(rgb, f'{OUT}/hair_base.png'); up.save(a[..., 3].astype('f4') / 255, f'{OUT}/hair_alpha.png'); p, _ = joined([(q, k) for q, k, _ in parts])
    for key, e in KEYS.items():
        vs = he.grown(he.shaped(he.SPEC, e)); c = []
        for q, _, name in parts: c.append(q.co if q.name == 'hair' else he.world(q.q.fit(vs)) + np.array((0, -.0006, 0)))
        p.keys[key] = np.concatenate(c)
    return p
def pack(o, sizes):
    """one sheet for the lot; sizes: how much more than their share of it some things get"""
    me = o.data; both = lambda fn: (bpy.ops.object.mode_set(mode='EDIT'), bpy.ops.mesh.select_all(action='SELECT'), bpy.ops.uv.select_all(action='SELECT'), fn(), bpy.ops.object.mode_set(mode='OBJECT')); bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o; me.uv_layers.active = me.uv_layers['UVMap']; me.uv_layers['UVMap'].active_render = True; both(bpy.ops.uv.average_islands_scale)
    q = np.empty(len(me.loops) * 2); me.uv_layers['UVMap'].data.foreach_get('uv', q); q = q.reshape(-1, 2); co = np.empty(len(me.vertices) * 3); me.vertices.foreach_get('co', co); co = co.reshape(-1, 3); li = np.empty(len(me.loops), int); me.loops.foreach_get('vertex_index', li); k = np.repeat([sizes.get(me.materials[f.material_index].name.split('.')[0], 1.3) for f in me.polygons], [len(f.loop_indices) for f in me.polygons]); isface = np.repeat([me.materials[f.material_index].name.startswith('flesh') for f in me.polygons], [len(f.loop_indices) for f in me.polygons]) & (np.abs(co[li, 0]) < .14); q *= np.where(isface, 2.3, k)[:, None]
    me.uv_layers['UVMap'].data.foreach_set('uv', q.ravel()); both(lambda: bpy.ops.uv.pack_islands(rotate=True, margin=.0012, shape_method='CONCAVE'))
def together():
    from mathutils.kdtree import KDTree
    kd = bo.bind.kd = KDTree(len(bo.AT)); [kd.insert(p, i) for i, p in enumerate(bo.AT)]; kd.balance(); shim = type('P', (), {'cube': staticmethod(lambda n: Vector(P[sorted({i for f in OBJ_G[n] for i in f})].mean(0)))})(); arm = mt.make_rig(shim, WHO); palms = {sd: -he.PALM * mt.rest_palm(arm, sd) for sd in 'lr'}
    vm.MAT['pocket'] = cloth('pocket', tuple(c * .97 for c in (D['coat'] or D['scrubs'])), None, stiff=.2, soft=.4); vm.MAT['cap'] = cloth('cap', D.get('capc', D.get('scrubs', (.1, .2, .3))), None, stiff=.3, soft=.8); vm.MAT['mask'] = cloth('mask', D.get('maskc', (.33, .52, .62)), None, stiff=.05, soft=.15, rough=.9)
    vm.PARTS.clear(); PIECES.clear(); b = body(); c, tree, tail = dressed()
    if HAS('glasses'): glasses()
    if HAS('stethoscope'): stethoscope(tree)
    if HAS('badge'): badge(tree)
    if HAS('pens'): pens(tree)
    if HAS('gloves'): gloves()
    if HAS('watch'): watch()
    if HAS('mask'): mask()
    if HAS('cap'): cap()
    if tail: pockets(tail)
    else: theatre(tree)
    for o, w in PIECES: bo.bind(o, w)
    bpy.ops.object.select_all(action='DESELECT'); g = PIECES[0][0]; [o.select_set(True) for o, _ in PIECES]; bpy.context.view_layer.objects.active = g; bpy.ops.object.join(); g.data.uv_layers.new(name='UVMap') if not g.data.uv_layers else None
    if not RAW: g.data.uv_layers[0].name = 'UVMap'; bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=math.radians(62), island_margin=.001, area_weight=.2); bpy.ops.object.mode_set(mode='OBJECT')
    print(WHO, 'body', *[sum(len(f.vertices) - 2 for f in o.data.polygons) for o in (b, c, g)], flush=True)
    c.select_set(True); g.select_set(True); b.select_set(True); bpy.context.view_layer.objects.active = b; bpy.ops.object.join(); b.name = 'body'
    if not RAW: pack(b, {'flesh': 1.0, 'nitrile': .9, 'eye': 2.4, 'coat': .92, 'legs': .62, 'shoe': .7, 'scrub': 1.0, 'shirt': 1.5, 'mask': 1.5, 'cap': 1.0, 'pocket': .9})
    return arm, palms, b
def look(arm, out):
    sc = bpy.context.scene; clip, frame = ARG('--look').split(','); [setattr(t, 'mute', not t.name.endswith('|' + clip)) for t in arm.animation_data.nla_tracks]; sc.frame_set(int(frame)); sc.render.engine = 'CYCLES'; sc.cycles.samples = int(ARG('--spp', '20')); sc.cycles.use_denoising = True; sc.render.resolution_x, sc.render.resolution_y = 560, 760; sc.view_settings.view_transform = 'AgX'
    w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.55, .68, .74, 1); w.node_tree.nodes['Background'].inputs[1].default_value = .42
    for loc, e, col, size in (((1.3, -1.8, 2.6), 60, (.88, .96, 1), .9), ((-1.6, .9, 2.2), 45, (.45, .9, .95), .7), ((-1.4, -1.8, 1.6), 14, (1, .88, .74), 1.0)):
        l = bpy.data.lights.new('l', 'AREA'); l.energy, l.size, l.color = e, size, col; q = bpy.data.objects.new('l', l); q.location = loc; q.rotation_euler = (Vector((0, 0, 1.3)) - q.location).to_track_quat('-Z', 'Y').to_euler(); sc.collection.objects.link(q)
    c = bpy.data.objects.new('c', bpy.data.cameras.new('c')); sc.collection.objects.link(c); sc.camera = c; e = M[2]
    for i, v in enumerate(ARG('--views', f'18,3.0,{e * .52:.2f},52/14,.95,{e - .04:.2f},62').split('/')): a, d, h, lens = map(float, v.split(',')); a = math.radians(a); at = Vector((0, -.03, h)); c.data.lens = lens; c.location = at + Vector((math.sin(a) * d, -math.cos(a) * d, .04)); c.rotation_euler = (at - c.location).to_track_quat('-Z', 'Y').to_euler(); sc.render.filepath = '%s%d.png' % (out, i); bpy.ops.render.render(write_still=True)
def more_clips(arm, palms):
    """at rest with the arms down, hands folded in front, and pointing something out"""
    import make_elite as me
    F = me.Fighter(arm, palms, dict(stride=.95)); Q = me.TP(); me.torso(Q, .05); me.legs(Q, 'l', 1, 2, 4, 0); me.legs(Q, 'r', -1, 2, 4, 0); Q.grip = {'l': .32, 'r': .32}; F.apply(Q); grips = {b.name: b.matrix_basis.to_quaternion() for b in arm.pose.bones if b.name.startswith(('index', 'middle', 'ring', 'pinky', 'thumb'))}; B = me.Bench(arm, palms, F.HF, None, grips, dict(stride=.95)); s = math.sin; W = 2 * pi
    def hang(rig, t, c): rig.aim_arm('l', c @ V((.24, .06 + .02 * s(W * t), -1)), c @ V((.05, -.26, -1))); rig.aim_arm('r', c @ V((-.24, .05, -1)), c @ V((-.05, -.30 + .03 * s(W * t), -1)))
    def folded(rig, t, c):
        for sd, sx in (('l', 1), ('r', -1)): S_ = rig.world['clavicle_' + sd] @ rig.rel['upperarm_' + sd].translation; rig.reach(sd, S_ + c @ V((-sx * (.155 - .012 * (sd == 'r')), -.225 - .022 * (sd == 'r'), -.40 + .006 * s(W * t))), V((sx * .9, .5, -.5)), None)
    def point(rig, t, c): k = me.window(t, .08, .80, .12); hang(rig, t, c); rig.aim_arm('r', c @ V((-.24 + .02 * k, .05 - .95 * k, -1 + .62 * k)), c @ V((-.05 + .12 * k, -.30 - .70 * k, -1 + 1.02 * k)))
    B.bake('stand', 'shift', None, core=.8, extra=hang, free=True); B.bake('folded', 'shift', None, core=.7, extra=folded, free=True); B.bake('point', 'shift', None, core=.8, extra=point, free=True)
if __name__ == '__main__':
    arm, palms, b = together()
    if not RAW:
        size = int(ARG('--size', '2048')); he.baked(b, 'body', size); b.data.uv_layers.remove(b.data.uv_layers['old']); b.data.attributes.remove(b.data.attributes['marks']); b.data.materials.clear(); b.data.materials.append(bo.maps(b, 'body', size)); b.data.polygons.foreach_set('material_index', [0] * len(b.data.polygons))
    h = hair().object(material('hair', load(f'{OUT}/hair_base.png'), None, .5, alpha=load(f'{OUT}/hair_alpha.png', False), spec=.3)); obs = dict(body=b, hair=h)
    for n, o in obs.items():
        o.hide_render = False; o.name = o.data.name = n; o.parent = arm; o.modifiers.new('arm', 'ARMATURE').object = arm
        for q in o.data.polygons: q.use_smooth = True
    e = bpy.data.objects.new(WHO + '_aura', None); bpy.context.scene.collection.objects.link(e); e.parent = arm; e.parent_type = 'BONE'; e.parent_bone = 'head'; bpy.context.view_layer.update(); e.matrix_world = Matrix.Translation((0, M[1] - .02, M[2]))
    import make_elite as me
    me.people_clips(arm, palms, dict(stride=.95), WHO)
    more_clips(arm, palms)
    if '--open' in sys.argv: [setattr(o.data.shape_keys.key_blocks['open'], 'value', 1) for o in obs.values()]
    if '--look' in sys.argv: look(arm, ARG('--to', '/tmp/doc/' + WHO)); sys.exit()
    for o in obs.values():
        for sl in o.material_slots: sl.material = bpy.data.materials.get('p_' + o.name) or bpy.data.materials.new('p_' + o.name)
    bpy.ops.object.select_all(action='DESELECT'); arm.select_set(True); [c.select_set(True) for c in arm.children_recursive]
    bpy.ops.export_scene.gltf(filepath=os.path.join(OUT, WHO + '.glb'), export_format='GLB', use_selection=True, export_yup=True, export_materials='EXPORT', export_vertex_color='NONE', export_skins=True, export_morph=True, export_morph_normal=False, export_animations=True, export_animation_mode='NLA_TRACKS', export_def_bones=False, export_optimize_animation_size=True)

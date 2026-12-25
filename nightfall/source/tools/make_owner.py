"""The owner of Sanei: an old man in a white double-breasted suit with a black mantle over his shoulders. What age has
cracked has been mended in gold, and one eye, his jaw, his throat and his left hand are Sanei's own work.
Skin, suit, shoes and eye start from MakeHuman data (CC0, see mhdata.py); the rest is modelled here with the
parts in make_boss.py and baked with Cycles to two sets of maps.

    /tmp/bvenv/bin/python tools/make_owner.py                        writes tools/raw/owner/*
    ... --raw --clips level --save FILE.blend                        the unbaked man for stills
pack_owner.sh turns the result into models/troops/owner.*  His moves are make_elite.py's."""
import sys, os, math, random
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import mhdata as mh
mh.PERSON = (dict(gender='male', age='old', race={'caucasian': 1.0}, muscle='average', weight='min', height='max', hw=.56, tall=1.90), {
    'head/head-rectangular': .45, 'head/head-oval': .2, 'head/head-age-incr': .55, 'head/head-fat-decr': .7, 'cheek/l-cheek-bones-incr': .8, 'cheek/l-cheek-volume-decr': .7, 'cheek/l-cheek-inner-decr': .4,
    'chin/chin-prominent-incr': .3, 'chin/chin-height-incr': .3, 'chin/chin-bones-incr': .4, 'eyebrows/eyebrows-trans-forward': .45, 'eyebrows/eyebrows-trans-down': .3, 'eyebrows/eyebrows-angle-down': .45, 'forehead/forehead-temple-decr': .3,
    'nose/nose-hump-incr': .55, 'nose/nose-scale-vert-incr': .2, 'nose/nose-point-width-decr': .35, 'nose/nose-greek-incr': .3, 'eyes/l-eye-height2-decr': .35, 'eyes/l-eye-bag-incr': .5, 'mouth/mouth-upperlip-height-decr': .4, 'mouth/mouth-lowerlip-height-decr': .3,
    'mouth/mouth-laugh-lines-in': .5, 'mouth/mouth-angles-down': .35}, None)
import make_boss as bo, make_hero as he
from make_boss import vm, mp, mt, up, np, bpy, bmesh, Vector, Matrix, P, REG, VW, FV, OBJ_G, Part, joint, mt_joint, body_part, worn, M, EL, ER, load, material, V, pi, J, neck, sL, sR, hL, eL, piece, disc, cord, glyph, sheet, shell, PIECES, ARG, BVHTree
he.OUT = bo.OUT = OUT = os.path.join(HERE, 'raw', 'owner'); os.makedirs(OUT, exist_ok=True)
vm.MAT.update({
    'gild': vm.surface('gild', (.56, .345, .105), .24, 1.0, wear=.5, wearcol=(.80, .60, .30), radius=.0010, grime=.55, tone=.12),
    'ivory': vm.surface('ivory', (.52, .485, .42), .26, .0, wear=.0, grime=.55, tone=.06),
    'onyx': vm.surface('onyx', (.012, .012, .014), .16, .2, wear=.25, wearcol=(.4, .28, .11), radius=.0010, grime=.2),
    'satin': vm.surface('satin', (.010, .0098, .011), .30, .0, bump=.25, bscale=1500, tone=.2, grime=.2)})

# ------------------------------------------------------------------ cloth
def cloth(tag, photo):
    """0 suit wool, 1 shirt silk, 2 the tie's brocade, 3 mantle, 4 its lining"""
    m = bpy.data.materials.new('cloth%d' % tag); m.use_nodes = True; t = m.node_tree; N = t.nodes; link = t.links.new; b = N['Principled BSDF']; geo = N.new('ShaderNodeNewGeometry')
    def put(x, i): link(x, i) if hasattr(x, 'links') else setattr(i, 'default_value', x)
    def f(op, *a):
        q = N.new('ShaderNodeMath'); q.operation = op; [put(x, q.inputs[i]) for i, x in enumerate(a)]; return q.outputs[0]
    def step(x, a, c): q = N.new('ShaderNodeMapRange'); q.interpolation_type = 'SMOOTHSTEP'; link(x, q.inputs[0]); q.inputs[1].default_value = a; q.inputs[2].default_value = c; return q.outputs[0]
    def noise(sc, det=4, stretch=(1, 1, 1)): k = N.new('ShaderNodeMapping'); k.inputs['Scale'].default_value = stretch; link(geo.outputs['Position'], k.inputs[0]); q = N.new('ShaderNodeTexNoise'); q.inputs['Scale'].default_value = sc; q.inputs['Detail'].default_value = det; link(k.outputs[0], q.inputs['Vector']); return q.outputs[0]
    def mix(t_, a, c): q = N.new('ShaderNodeMix'); q.data_type = 'RGBA'; put(t_, q.inputs['Factor']); put(a, q.inputs[6]); put(c, q.inputs[7]); return q.outputs[2]
    def bump(h, dist, prev=None): q = N.new('ShaderNodeBump'); q.inputs['Distance'].default_value = dist; link(h, q.inputs['Height']); (link(prev, q.inputs['Normal']) if prev else None); return q.outputs[0]
    u = N.new('ShaderNodeUVMap'); u.uv_map = 'old'; ao = N.new('ShaderNodeAmbientOcclusion'); ao.samples = 10; ao.inputs['Distance'].default_value = .035; near = f('SUBTRACT', 1, ao.outputs['AO'])
    sx = N.new('ShaderNodeSeparateXYZ'); link(u.outputs[0], sx.inputs[0]); weave = noise(1100, 2); n = bump(noise(9, 3, (1, 1, .45)), .012); n = bump(noise(38, 3, (1, 1, .6)), .0022, n)
    if tag == 0:                                                                     # chalk stripes of gold thread down the cut of the cloth
        st = f('ABSOLUTE', f('SUBTRACT', f('FRACT', f('MULTIPLY', sx.outputs[0], 62)), .5)); line = f('MULTIPLY', step(st, .060, .034), .85); c = mix(step(noise(9, 4), .35, .7), (.47, .45, .415, 1), (.57, .55, .515, 1)); c = mix(f('MULTIPLY', weave, .25), c, (.33, .31, .28, 1)); c = mix(line, c, (.27, .165, .055, 1)); rough, metal = .74, 0
        c = mix(f('MULTIPLY', step(near, .10, .60), .80), c, (.060, .046, .042, 1)); n = bump(weave, .00045, n)
    elif tag == 1: c = mix(step(noise(9, 4), .3, .7), (.0085, .0085, .010, 1), (.016, .016, .019, 1)); rough, metal = .38, 0; n = bump(weave, .0002, n)
    elif tag == 2:
        pic = N.new('ShaderNodeTexImage'); pic.image = photo; link(u.outputs[0], pic.inputs[0]); bw = N.new('ShaderNodeRGBToBW'); link(pic.outputs[0], bw.inputs[0]); g = step(bw.outputs[0], .25, .42); c = mix(g, (.115, .006, .008, 1), (.44, .27, .085, 1)); rough = f('SUBTRACT', .5, f('MULTIPLY', g, .2)); metal = f('MULTIPLY', g, .85); n = bump(g, .0006, n)
    elif tag == 3:                                                                   # fans woven black on black, seen where the light slides over them
        im = bo.irezumi(); w = N.new('ShaderNodeTexImage'); w.image = im; w.projection = 'BOX'; w.projection_blend = .2; q = N.new('ShaderNodeVectorMath'); q.operation = 'SCALE'; q.inputs['Scale'].default_value = 1 / .26; link(geo.outputs['Position'], q.inputs[0]); link(q.outputs[0], w.inputs[0]); s = N.new('ShaderNodeSeparateColor'); link(w.outputs[0], s.inputs[0])
        c = mix(s.outputs[0], (.0075, .0075, .009, 1), (.030, .028, .030, 1)); rough = f('SUBTRACT', .82, f('MULTIPLY', s.outputs[0], .46)); metal = 0; n = bump(s.outputs[0], .0005, n)
    else: c = mix(step(noise(9, 4), .3, .7), (.115, .0050, .0065, 1), (.170, .0080, .0095, 1)); rough, metal = .34, 0
    if tag != 0: c = mix(f('MULTIPLY', step(near, .2, .8), .6), c, (.002, .002, .002, 1))
    put(c, b.inputs['Base Color']); put(rough, b.inputs['Roughness']); put(metal, b.inputs['Metallic']); link(n, b.inputs['Normal']); return m
def suit():
    """MakeHuman's double-breasted suit, cut again in white with black facings, pressed but lived in"""
    p = worn('outfit_toigo_male_double-breasted_suit'); c = np.array([p.uv[f].mean(0) for f in p.fuv]); x, y = c[:, 0], 1 - c[:, 1]; kind = np.zeros(len(c), int)
    kind[(x > .42) & (x < .78) & (y < .20)] = 1; kind[(x > .47) & (x < .56) & (y > .18) & (y < .31)] = 2; kind[(x > .80) & (y < .20)] = 5; kind[(x > .45) & (x < .56) & (y > .32) & (y < .60)] = 6; kind[(x > .57) & (x < .83) & (y > .27) & (y < .305)] = 6
    n0 = [len(f) for f in p.faces]; q = he.subdivide(p, 1); kind = np.repeat(kind, n0); n = q.normals(); on = np.zeros(len(q.co))
    for f, k in zip(q.faces, kind): on[f] = np.maximum(on[f], 1.0 if k == 0 else 0)
    q.co = q.co + n * (he.folds(q.co, 5) * .85 * on)[:, None]
    shoes = worn('shoes_shoes01'); a, b = len(q.co), len(q.uv); q.co = np.concatenate([q.co, shoes.co]); q.uv = np.concatenate([q.uv, shoes.uv]); q.faces += [[i + a for i in f] for f in shoes.faces]; q.fuv += [[i + b for i in f] for f in shoes.fuv]; q.w = q.w + shoes.w; kind = np.concatenate([kind, np.full(len(shoes.faces), 7)])
    photo = load(mh.texture('outfit_toigo_male_double-breasted_suit.jpg')); o = q.object(bpy.data.materials.new('t')); me = o.data; me.uv_layers[0].name = 'old'; me.materials.clear(); [me.materials.append(m) for m in (cloth(0, photo), cloth(1, photo), cloth(2, photo), vm.MAT['gild'], vm.MAT['satin'], vm.MAT['onyx'])]
    me.polygons.foreach_set('material_index', [{0: 0, 1: 1, 2: 2, 5: 3, 6: 4, 7: 5}[int(k)] for k in kind]); return o, q
def mantle():
    """worn over the shoulders like a cape, open at the front: a stiff raised collar, gold down the edges, red inside"""
    nu, nv = 44, 34; rows = []; top = sL[2] + .055; low = joint('l-knee')[2] - .20; cy = J('spine-1')[1] - .005
    for i in range(nv + 1):
        t = i / nv; z = top + (low - top) * t; r = []
        for j in range(nu + 1):
            a = (j / nu - .5) * 2 * 1.94; s, k = math.sin(a), math.cos(a); drop = min(1, t / .16); wide = .100 + (.236 - .100) * math.sin(drop * pi / 2) ** .8 + .075 * t; deep = .070 + (.118 - .070) * math.sin(drop * pi / 2) + .095 * t
            f = .010 * math.sin(a * 11 + .8 * math.sin(a * 3)) * up.step(.10, .55, t) * (1 + t) + .004 * math.sin(a * 23 + 5 * t) * t; side = abs(s) ** 1.0
            x = s * (wide + f) * 1.08; y = cy + (k * (deep + f) if k > 0 else k * (.080 + .05 * drop - .02 * t)); zz = z - .105 * drop * side ** 2 * (1 - t) + .03 * (1 - t) * (1 - drop); r.append(V((x, y, zz)))
        rows.append(r)
    knee = joint('l-knee')[2]; pz = J('pelvis')[2]
    def w(c):
        s = 'l' if c.x > 0 else 'r'; t = float(np.clip((top - c.z) / (top - pz), 0, 1)); legs = float(up.step(pz - .02, low + .1, c.z)) * .55 * min(1, abs(c.x) / .06); up_ = 1 - float(up.step(.25, .9, t)); clav = .30 * up_ * min(1, abs(c.x) / .15)
        g = {'spine_03': up_ - clav, 'clavicle_' + s: clav, 'spine_01': (1 - up_) * .45 * (1 - legs), 'pelvis': (1 - up_) * .55 * (1 - legs), 'thigh_' + s: legs * .55 * (1 - up_), 'calf_' + s: legs * .45 * (1 - up_)}; q = sum(g.values()); return {b: v / q for b, v in g.items() if v > .004}
    q = np.array([[tuple(p) for p in r] for r in rows]); du, dv = np.gradient(q, axis=0), np.gradient(q, axis=1); n = np.cross(du, dv); n /= np.linalg.norm(n, axis=2, keepdims=True) + 1e-9
    if (n[nv // 2, nu // 2] @ np.array((0, 1, 0))) < 0: n = -n
    def skin(off, mat, flip, sub=1):
        bm = bmesh.new(); g = [[bm.verts.new(tuple(q[i, j] + n[i, j] * off)) for j in range(nu + 1)] for i in range(nv + 1)]
        for i in range(nv):
            for j in range(nu): bm.faces.new((g[i][j], g[i][j + 1], g[i + 1][j + 1], g[i + 1][j]))
        bm.normal_update(); mid = min(bm.faces, key=lambda f: (f.calc_center_median() - V(q[nv // 2, nu // 2])).length); wrong = mid.normal.y < 0
        if wrong != flip: bmesh.ops.reverse_faces(bm, faces=bm.faces[:])
        o = vm.add('gear', bm, 'onyx', True); o.data.materials.clear(); o.data.materials.append(mat); PIECES.append((o, w))
    skin(.0018, cloth(3, None), False); skin(-.0018, cloth(4, None), True)
    for j in (0, nu): cord([V(q[i, j]) for i in range(nv + 1)], .0062, 'gild', w=w)
    cord([V(q[nv, j]) for j in range(nu + 1)], .0060, 'gild', w=w)
    for inset in (1.6,):                                                             # a second line of thread beside the edge
        for j in (inset, nu - inset): k = int(j); f = j - k; cord([V(q[i, k] * (1 - f) + q[i, k + 1] * f + n[i, k] * .003) for i in range(nv + 1)], .0022, 'gild', w=w)
    # the raised collar
    col = {'spine_03': .8, 'neck_01': .2}; hi = []; m = 7
    for i in range(m + 1):
        h = i / m; r = []
        for j in range(nu + 1):
            a = (j / nu - .5) * 2 * 1.94; s, k = math.sin(a), math.cos(a); f = abs(j / nu - .5) * 2; tall = .112 - .050 * f ** 2.2; b = V(q[0, j]); r.append(b + V((s * (.010 + .040 * h ** 1.5), (k if k > 0 else k * .35) * (.004 + .032 * h ** 1.5), tall * h)))
        hi.append(r)
    out = V((0, 1, 0)); o = sheet(hi, .0045, 'satin', out, w=col, smooth=True); cord(hi[-1], .0040, 'gild', w=col); red = [[p - V((math.sin((j / nu - .5) * 3.88), math.cos((j / nu - .5) * 3.88), 0)) * .0052 for j, p in enumerate(r)] for r in hi[:-1]]
    o = sheet(red, .0008, 'lacquer', -out, w=col, smooth=True); [cord([hi[i][j] for i in range(m + 1)], .0044, 'gild', w=col) for j in (0, nu)]
    return q
# ------------------------------------------------------------------ what Sanei replaced
def metalwork(coat, edge):
    B = 'head'; hface = lambda f: all(REG[i] in ('head', 'neck') for i in f); fs = [list(f) for f in bo.faces if hface(f)]; tree = BVHTree.FromPolygons([tuple(p) for p in P], fs)
    def on(x, z, off=.0): h = tree.ray_cast(V((M[0] + x, M[1] - .3, M[2] + z)), V((0, 1, 0))); return (h[0] + V(h[1]) * off, V(h[1])) if h[0] else (V((M[0] + x, M[1], M[2] + z)), V((0, -1, 0)))
    def side(y, z, off=.0, s=1): h = tree.ray_cast(V((s * .3, M[1] + y, M[2] + z)), V((-s, 0, 0))); return (h[0] + V(h[1]) * off, V(h[1])) if h[0] else (V((s * .07, M[1] + y, M[2] + z)), V((s, 0, 0)))
    # the left eye: a jeweller's lens set in ivory and gold
    e = V(EL) + V((.001, -.0060, 0)); n = V((.10, -1, .02)).normalized()
    for r, h, o, m in ((.0205, .0070, -.006, 'ivory'), (.0195, .0022, .0006, 'gild'), (.0168, .0040, .0010, 'onyx'), (.0125, .0024, .0042, 'gild'), (.0104, .0026, .0046, 'dark'), (.0052, .0022, .0064, 'red')): disc(e + n * o, n, r, h, m, B, 36)
    for k in range(12): a = k * pi / 6; d = V((math.cos(a), 0, math.sin(a))); piece(vm.rod(e + n * .0050 + d * .0135, e + n * .0050 + d * .0158, .0006, None, 6), 'gild' if k % 3 else 'red', B)
    # plates of ivory from the temple round the ear to the jaw, seams of gold between them
    def patch(pts, off=.0030, thick=.0035, mat='ivory', nu=9, nv=6, trim=True, dome=.0016):
        """a plate through four corners given as (depth, height) on the side of his head"""
        a, b, c, d = (np.array(p) for p in pts); rows = []
        for i in range(nv + 1):
            v = i / nv; r = []
            for j in range(nu + 1): u = j / nu; y, z = (a * (1 - u) + b * u) * (1 - v) + (d * (1 - u) + c * u) * v; r.append(side(y, z, off + dome * math.sin(u * pi) * math.sin(v * pi))[0])
            rows.append(r)
        sheet(rows, thick, mat, V((1, 0, 0)), B, bev=.0008)
        if trim: ring = rows[0] + [r[-1] for r in rows[1:]] + rows[-1][-2::-1] + [r[0] for r in rows[-2:0:-1]]; cord(ring + ring[:1], .0011, 'gild', B)
    patch(((.024, .040), (.072, .052), (.078, .024), (.034, .016))); patch(((.036, .012), (.066, .018), (.066, -.006), (.030, -.010))); patch(((.030, -.014), (.066, -.010), (.066, -.050), (.022, -.040))); patch(((.020, -.045), (.066, -.055), (.054, -.078), (.012, -.066)))
    for y, z in ((.030, .034), (.066, .045), (.040, .007), (.030, -.018), (.024, -.050), (.054, -.066)): p, m = side(y, z, .0036); disc(p, m, .0017, .0014, 'gild', B, 10)
    q = [side(y, z, .0042)[0] for y, z in ((.032, .014), (.044, .0165), (.058, .0205), (.070, .022))]; cord(q, .0012, 'red', B); q = [side(y, z, .0040)[0] for y, z in ((.032, -.012), (.044, -.0095), (.060, -.0085))]; cord(q, .0010, 'red', B)
    ear = side(.092, -.004, .003)[0]; disc(ear, (1, .1, 0), .0150, .006, 'onyx', B, 28); disc(ear + V((.005, 0, 0)), (1, .1, 0), .0120, .003, 'gild', B, 28); disc(ear + V((.0072, 0, 0)), (1, .1, 0), .0082, .002, 'onyx', B, 24); disc(ear + V((.0090, 0, 0)), (1, .1, 0), .0030, .0012, 'red', B, 14)
    # his throat: ribbed onyx and gold inside the collar, a lamp for the voice
    c = V(neck); ax = V((0, -.22, 1)).normalized(); z0 = M[2] - .152
    for k in range(5):
        z = z0 + k * .0105; r = .0; ring = []
        for j in range(33):
            a = 2 * pi * j / 32; d = V((math.sin(a), -math.cos(a), 0)); h = tree.ray_cast(V((0, neck[1] + .012, z)) + d * .25, -d); p = h[0] if h[0] else V((0, neck[1], z)) + d * .06; ring.append(p + d * .0030 + V((0, 0, .010 * math.cos(a) * -1)))
        cord(ring, .0047 if k % 2 == 0 else .0036, 'onyx' if k % 2 == 0 else 'gild', w={'neck_01': .75, 'spine_03': .25})
    ring = []
    for j in range(49):
        a = 2 * pi * j / 48; d = V((math.sin(a), -math.cos(a), 0)); y = neck[1]
        for _ in range(4): h = tree.ray_cast(V((0, neck[1] + .012, COLLAR(y))) + d * .25, -d); y = h[0].y if h[0] else y
        ring.append((h[0] or V((0, neck[1], COLLAR(y))) + d * .06) + d * .0012)
    cord(ring, .0046, 'gild')
    p, m = on(0, z0 + .030 - M[2], .005); disc(p, m, .0078, .004, 'gild', 'neck_01', 20); disc(p + V(m) * .003, m, .0052, .0022, 'red', 'neck_01', 16)
    # brooch and chains across the chest from edge to edge of the mantle, tie pin, watch chain, handkerchief
    def chest(x, z, off=.0): h = coat.ray_cast(V((x, -1, z)), V((0, 1, 0))); return (h[0] + V((0, -off, 0))) if h[0] else V((x, -.15, z))
    C = 'spine_03'; zc = sL[2] - .070; ends = []
    for s, j in ((1, -1), (-1, 0)):
        k = int(np.argmin(np.abs(edge[:, j, 2] - zc))); p = V(edge[k, j]); y = min(p.y - .010, chest(p.x * .9, zc).y - .012); a = V((p.x, y, p.z)); ends.append(a)
        disc(a, (s * .25, -1, .1), .0225, .0060, 'gild', C, 8); disc(a + V((s * .0014, -.0055, 0)), (s * .25, -1, .1), .0185, .0025, 'onyx', C, 8); glyph('三' if s < 0 else '栄', a + V((s * .0022, -.0088, 0)), (s * .25, -1, .1), (0, 0, 1), .0215, 'gild', C)
    for sag in (.050, .098):
        L = 34; line = []
        for i in range(L + 1): t = i / L; b = ends[1].lerp(ends[0], t); z = b.z - sag * 4 * t * (1 - t); line.append(V((b.x, min(b.y, chest(b.x, z).y - .0065), z)))
        for i in range(L): a, b = line[i], line[i + 1]; d = (b - a).normalized(); a, b = a - d * .0022, b + d * .0022; o = V((0, -1, 0)) if i % 2 else d.cross(V((0, -1, 0))).normalized(); h = (b - a).length; w_ = .0034; pts = [a, a + d * h * .3 + o * w_, a + d * h * .7 + o * w_, b, b - d * h * .3 - o * w_, b - d * h * .7 - o * w_, a]; piece(vm.tube([tuple(x) for x in pts], .00125, 5, 2), 'gild', C, smooth=True)
    z = sL[2] - .115; p = chest(0, z, .004); piece(vm.rod(p - V((.014, 0, 0)), p + V((.014, 0, 0)), .0022, None, 8), 'gild', C); disc(p + V((0, -.001, 0)), (0, -1, 0), .0040, .0026, 'red', C, 12)
    x0, z = .088, sL[2] - .115; sheet([[chest(x0 + .040 * (j / 6 - .5), z + .020 * i / 4 * (1 + .55 * j / 6), .0045 + .0015 * math.sin(i * 1.4 + j)) for j in range(7)] for i in range(5)], .0025, 'lacquer', V((0, -1, 0)), C, smooth=True)
    # the left hand
    for f in ('thumb', 'index', 'middle', 'ring', 'pinky'):
        js = [Vector(mt_joint(f'{f}_0{k}_l')) for k in (1, 2, 3)]
        for k in range(1, 3):
            d = (js[k] - js[k - 1]).normalized(); r = {'thumb': .0116, 'pinky': .0082}.get(f, .0097) * (1 - .10 * (k - 1)); b = f'{f}_0{k + 1}_l'; piece(vm.rod(js[k] - d * .0022, js[k] + d * .0022, r, None, 18), 'gild', b, bev=.0006); piece(vm.rod(js[k] - d * .0008, js[k] + d * .0008, r * 1.06, None, 18), 'onyx', b)
        if f != 'thumb': d = (js[1] - js[0]).normalized(); up_ = (V((0, 0, 1)) - d * d.z).normalized(); disc(js[0] + up_ * .0085, up_, .0066, .0030, 'gild', f'{f}_01_l', 16); disc(js[0] + up_ * .0112, up_, .0036, .0012, 'red', f'{f}_01_l', 12)
    d = (V(hL) - V(eL)).normalized()
    for r, o, h, m in ((.0375, -.018, .013, 'gild'), (.0355, -.004, .010, 'onyx'), (.0368, .007, .004, 'gild')): c = V(hL) + d * o; piece(vm.tube([tuple(c + d * h * .5 + (d.orthogonal().normalized() * math.cos(a) + d.cross(d.orthogonal().normalized()) * math.sin(a)) * (r - .006)) for a in np.linspace(0, 2 * pi, 25)], .0062, 8, 2), m, 'hand_l' if o > -.01 else 'lowerarm_l', smooth=True)
    j = Vector(mt_joint('ring_01_r')); k = Vector(mt_joint('ring_02_r')); d = (k - j).normalized(); u = (V((0, 0, 1)) - d * d.z).normalized(); c = j.lerp(k, .45); piece(vm.rod(c - d * .003, c + d * .003, .0102, None, 18), 'gild', 'ring_01_r', bev=.0008); disc(c + u * .0085, u, .0072, .0036, 'gild', 'ring_01_r', 8); disc(c + u * .0118, u, .0052, .0010, 'lacquer', 'ring_01_r', 8)
def pistol(arm, palms):
    """long, white and gold: ivory grips, an engraved slide, a lamp in the frame"""
    hf = mt.hand_frames(arm, palms)['r']; R = hf['R0'] @ hf['G']; at = lambda q: hf['ML'] @ (hf['o'] + hf['G'] @ V(q)); W = Matrix.Translation(at((0, 0, 0))) @ R.to_4x4(); b = 'hand_r'
    def put(bm, mat, bev=0, smooth=False): bm.transform(W); return piece(bm, mat, b, bev=bev, smooth=smooth)
    def box(c, s, rx=0): bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1.0); bm.transform(Matrix.Translation(c) @ Matrix.Rotation(rx, 4, 'X') @ Matrix.Diagonal((*s, 1))); return bm
    put(box((0, .070, .064), (.0250, .235, .0300)), 'titan', .0035); put(box((0, .052, .0415), (.0220, .165, .0160)), 'onyx', .002); put(box((0, -.014, -.016), (.0245, .044, .112), -.28), 'onyx', .004)
    for s in (1, -1):
        put(box((s * .0128, -.014, -.018), (.0050, .036, .092), -.28), 'ivory', .0022); put(vm.rod((s * .0150, -.010, -.004), (s * .0162, -.010, -.004), .0085, None, 20), 'gild'); put(glyph('栄', (s * .0164, -.010, -.004), (s, 0, 0), (0, -.27, 1), .0125, 'onyx', bare=True), 'onyx')
        put(box((s * .0126, .090, .0640), (.0012, .150, .0170)), 'gild', .0004); put(box((s * .0131, .090, .0640), (.0012, .144, .0125)), 'onyx', .0004); put(box((s * .0116, .060, .0415), (.0014, .080, .0024)), 'red')
        way = [(s * .0139, .022 + .136 * k / 40, .0640 + .0040 * math.sin(k * .785)) for k in range(41)]; put(vm.tube(way, .00085, 5, 2), 'gild', smooth=True); way = [(s * .0139, .022 + .136 * k / 40, .0640 - .0040 * math.sin(k * .785)) for k in range(41)]; put(vm.tube(way, .00085, 5, 2), 'gild', smooth=True)
        for k in range(6): put(box((s * .0126, -.036 + .0066 * k, .0640), (.0016, .0030, .0240), .18), 'edge', .0004)
    put(vm.rod((0, .184, .064), (0, .212, .064), .0088, .0088, 24), 'gild'); put(vm.rod((0, .196, .064), (0, .2125, .064), .0056, None, 20), 'dark'); put(box((0, .165, .0815), (.0040, .012, .0070)), 'gild', .0008)
    for s in (1, -1): put(box((s * .0052, -.034, .0820), (.0038, .010, .0080)), 'onyx', .0006)
    put(vm.tube([(0, .064, .0360), (0, .062, .0130), (0, .046, .0020), (0, .022, .0040), (0, .012, .012)], .0032, 8, 5), 'gild', smooth=True); put(vm.tube([(0, .036, .034), (0, .030, .022), (0, .034, .011)], .0026, 7, 4), 'gild', smooth=True); put(box((0, -.043, .072), (.0085, .012, .018), .5), 'gild', .0015)
    return at((0, .214, .064))
# ------------------------------------------------------------------ the man
COLLAR = lambda y: M[2] - .118 + (y - M[1]) * .22               # where his own neck ends
def flesh(photo, eyes):
    """0 skin with gold in its cracks, 1 the left hand, 2 the eye he was born with"""
    out = []
    for kind in (0, 1, 2):
        m = bpy.data.materials.new('flesh%d' % kind); m.use_nodes = True; t = m.node_tree; N = t.nodes; link = t.links.new; b = N['Principled BSDF']; geo = N.new('ShaderNodeNewGeometry'); u = N.new('ShaderNodeUVMap'); u.uv_map = 'old'; pic = N.new('ShaderNodeTexImage'); pic.image = eyes if kind == 2 else photo; link(u.outputs[0], pic.inputs[0]); out.append(m)
        if kind == 2: link(pic.outputs[0], b.inputs['Base Color']); b.inputs['Roughness'].default_value = .06; continue
        def put(x, i): link(x, i) if hasattr(x, 'links') else setattr(i, 'default_value', x)
        def f(op, *a):
            q = N.new('ShaderNodeMath'); q.operation = op; [put(x, q.inputs[i]) for i, x in enumerate(a)]; return q.outputs[0]
        def step(x, a, c): q = N.new('ShaderNodeMapRange'); q.interpolation_type = 'SMOOTHSTEP'; link(x, q.inputs[0]); q.inputs[1].default_value = a; q.inputs[2].default_value = c; return q.outputs[0]
        def noise(sc, det=4): q = N.new('ShaderNodeTexNoise'); q.inputs['Scale'].default_value = sc; q.inputs['Detail'].default_value = det; link(geo.outputs['Position'], q.inputs['Vector']); return q.outputs[0]
        def mix(t_, a, c, how='MIX'): q = N.new('ShaderNodeMix'); q.data_type = 'RGBA'; q.blend_type = how; put(t_, q.inputs['Factor']); put(a, q.inputs[6]); put(c, q.inputs[7]); return q.outputs[2]
        def bump(h, dist, prev=None): q = N.new('ShaderNodeBump'); q.inputs['Distance'].default_value = dist; link(h, q.inputs['Height']); (link(prev, q.inputs['Normal']) if prev else None); return q.outputs[0]
        # cracks: the edges of a few big wandering cells, only where the mask lets them
        wob = N.new('ShaderNodeTexNoise'); wob.inputs['Scale'].default_value = 60; wob.inputs['Detail'].default_value = 3; link(geo.outputs['Position'], wob.inputs['Vector']); v1 = N.new('ShaderNodeVectorMath'); v1.operation = 'MULTIPLY_ADD'; link(wob.outputs['Color'], v1.inputs[0]); v1.inputs[1].default_value = (.016,) * 3; link(geo.outputs['Position'], v1.inputs[2]); vo = N.new('ShaderNodeTexVoronoi'); vo.feature = 'DISTANCE_TO_EDGE'; vo.inputs['Scale'].default_value = 26 if kind == 0 else 40; link(v1.outputs[0], vo.inputs['Vector'])
        at = N.new('ShaderNodeAttribute'); at.attribute_name = 'marks'; sp = N.new('ShaderNodeSeparateColor'); link(at.outputs['Color'], sp.inputs[0]); mask = step(f('ADD', sp.outputs[0], f('MULTIPLY', f('SUBTRACT', noise(34, 2), .5), .7)), .42, .52); wide = .030 if kind == 0 else .022; gold = f('MULTIPLY', step(vo.outputs['Distance'], wide, wide * .55), mask); lip = f('MULTIPLY', step(vo.outputs['Distance'], wide * 2.6, wide), mask)
        ao = N.new('ShaderNodeAmbientOcclusion'); ao.samples = 10; ao.inputs['Distance'].default_value = .014; near = f('SUBTRACT', 1, ao.outputs['AO']); bw = N.new('ShaderNodeRGBToBW'); link(pic.outputs[0], bw.inputs[0])
        if kind == 0:
            hsv = N.new('ShaderNodeHueSaturation'); hsv.inputs['Saturation'].default_value = .78; hsv.inputs['Value'].default_value = .80; link(pic.outputs[0], hsv.inputs['Color']); c = mix(1.0, hsv.outputs[0], (.86, .72, .64, 1), 'MULTIPLY'); c = mix(f('MULTIPLY', step(noise(30, 5), .45, .7), .22), c, (.30, .13, .10, 1)); spots = step(noise(150, 2), .66, .73); c = mix(f('MULTIPLY', spots, .45), c, (.17, .085, .05, 1))
            c = mix(f('MULTIPLY', sp.outputs[1], .55), c, (.17, .075, .075, 1)); c = mix(f('MULTIPLY', sp.outputs[2], .60), c, (.30, .285, .27, 1)); c = mix(f('MULTIPLY', step(near, .10, .60), .75), c, (.075, .022, .018, 1)); rough = f('SUBTRACT', .56, f('MULTIPLY', step(noise(40, 4), .4, .7), .16)); n = bump(bw.outputs[0], .0050); n = bump(noise(900, 3), .0003, n)
            c = mix(f('MULTIPLY', lip, .35), c, (.12, .05, .04, 1))
        else: c = mix(step(noise(20, 3), .3, .7), (.47, .44, .385, 1), (.56, .53, .47, 1)); c = mix(f('MULTIPLY', step(near, .2, .7), .8), c, (.03, .024, .018, 1)); rough = .22; n = bump(noise(30, 2), .0002)
        c = mix(gold, c, (.60, .375, .115, 1)); n = bump(gold, .0010, n); put(c, b.inputs['Base Color']); link(n, b.inputs['Normal']); put(f('ADD', f('MULTIPLY', f('SUBTRACT', 1, gold), rough), f('MULTIPLY', gold, .24)), b.inputs['Roughness']); link(gold, b.inputs['Metallic'])
    return out
def body():
    """head, neck and hands: all of him the suit leaves showing"""
    nz = J('neck')[2]; hand = lambda s: (lambda f: all(REG[i] in ('hand', 'forearm') for i in f) and P[f].mean(0)[0] * s > 0 and (P[f].mean(0) - J('l-hand' if s > 0 else 'r-hand')) @ (J('l-hand' if s > 0 else 'r-hand') - J('l-elbow' if s > 0 else 'r-elbow')) > -.012)
    p = he.subdivide(body_part('body', lambda f: all(REG[i] in ('head', 'neck', 'torso') for i in f) and P[f].mean(0)[2] > nz - .10 and abs(P[f].mean(0)[0]) < .13), 1); kind = np.array([3 if c[2] < COLLAR(c[1]) else 0 for c in (p.co[f].mean(0) for f in p.faces)])
    for q in (body_part('hand', hand(1)), body_part('hand', hand(-1))): a, b = len(p.co), len(p.uv); p.co = np.concatenate([p.co, q.co]); p.uv = np.concatenate([p.uv, q.uv]); p.faces += [[i + a for i in f] for f in q.faces]; p.fuv += [[i + b for i in f] for f in q.fuv]; p.w = p.w + q.w; kind = np.concatenate([kind, np.full(len(q.faces), int(q.co[q.faces[0][0]][0] > 0))])
    eq = worn('eyes_high-poly'); eq.w = [{'head': 1.0}] * len(eq.w); eq.keep(lambda i, f: eq.co[f].mean(0)[0] < 0 and not (eq.uv[eq.fuv[i]].mean(0)[0] > .86 and eq.uv[eq.fuv[i]].mean(0)[1] < .14)); a, b = len(p.co), len(p.uv); p.co = np.concatenate([p.co, eq.co]); p.uv = np.concatenate([p.uv, eq.uv]); p.faces += [[i + a for i in f] for f in eq.faces]; p.fuv += [[i + b for i in f] for f in eq.fuv]; p.w = p.w + eq.w; kind = np.concatenate([kind, np.full(len(eq.faces), 2)])
    o = p.object(bpy.data.materials.new('t')); me = o.data; me.uv_layers[0].name = 'old'; me.materials.clear(); [me.materials.append(m) for m in flesh(load(mh.texture('skin_old_caucasian_male.jpg')), load(he.toned(mh.texture('eyes_ice.png'), (.80, .84, .90), 1.0))) + [vm.MAT['onyx']]]; me.polygons.foreach_set('material_index', kind.tolist())
    co = np.array([v.co for v in me.vertices]); d = co - M; at = me.attributes.new('marks', 'FLOAT_COLOR', 'POINT')
    crack = up.step(-.004, .016, d[:, 0]) * (d[:, 1] < .10) * up.step(-.13, -.07, d[:, 2]) * up.step(.085, .05, d[:, 2]) * (.35 + .65 * up.step(-.03, .0, d[:, 0] + d[:, 2] * .4)) + (co[:, 0] > .2) * .9; tired = sum(up.near(d, (e[0], e[1] - .01, e[2] - .012), (.024, .04, .018)) for e in (EL - M, ER - M)); scalp = he.SCALP(co)
    at.data.foreach_set('color', np.stack([np.clip(crack, 0, 1), np.clip(tired, 0, 1), scalp, 0 * scalp + 1], 1).ravel()); me.uv_layers.new(name='UVMap'); me.uv_layers.active = me.uv_layers['UVMap']; me.uv_layers['UVMap'].active_render = True
    q = np.empty(len(me.loops) * 2); bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o; edit = lambda *fs: (bpy.ops.object.mode_set(mode='EDIT'), bpy.ops.mesh.select_all(action='SELECT'), bpy.ops.uv.select_all(action='SELECT'), [g() for g in fs], bpy.ops.object.mode_set(mode='OBJECT')); edit(bpy.ops.uv.average_islands_scale)
    me.uv_layers['UVMap'].data.foreach_get('uv', q); q = q.reshape(-1, 2); k = np.repeat(kind, [len(f.loop_indices) for f in me.polygons]); hd = np.array([co[l.vertex_index][0] for l in me.loops]); q[np.abs(hd) < .2] *= 1.7; q[k == 2] *= 1.8; me.uv_layers['UVMap'].data.foreach_set('uv', q.ravel()); edit(lambda: bpy.ops.uv.pack_islands(rotate=True, margin=.003, shape_method='CONCAVE')); return o
def silver():
    """swept back hair, heavy brows, a trimmed beard"""
    old = he.SCALP; he.SCALP = lambda p: old(p) * (1 - up.step(.030, .045, (p - M)[..., 0]) * up.step(.085, .060, (p - M)[..., 1]) * up.step(.060, .045, (p - M)[..., 2])); r = random.Random(8); fs = [list(f) for f in bo.faces]; tree = BVHTree.FromPolygons([tuple(p) for p in P], fs); h = he.hair(tree, None); he.SCALP = old
    def paint(): c, a = he.strand_sheet(); g = c.mean(-1, keepdims=True); return np.clip(g * 5.6 * np.array((1.0, .99, .97)) - .02, 0, 1) * np.linspace(1.0, .70, len(g))[:, None, None] ** .8, a
    he.cached('hair', paint, 'base', 'alpha'); co = h.co.reshape(-1, 3); k = np.array([u[1] for u in h.uv]); first = 0
    for i in range(len(co)):                                                         # every lock on top laid straight back from its root
        if k[i] < .03 and (i == 0 or k[i - 1] > .5): first = i
        root = (co[first] + co[first + 1]) / 2; d = root - M; top = float(up.step(.028, .062, d[2])); L = .034 + .034 * top
        if i % 2 == 0: mid_ = (co[i] + co[i + 1]) / 2; sd = co[i] - mid_; way_ = np.array((d[0] * 1.2, .9, .35 * top - .55 * (1 - top))); way_ /= np.linalg.norm(way_); new = root + way_ * L * k[i]; m_ = mid_ * (1 - top) + new * top; co[i], co[i + 1] = m_ + sd, m_ - sd
    top = up.step(.03, .08, (co - M)[:, 2])
    for i in range(len(co)):                                                         # combed close to the skull
        if k[i] > .1:
            hit = tree.find_nearest(V(co[i])); g = (V(co[i]) - hit[0]).dot(hit[1]); lim = .004 + .013 * top[i] * math.sin(min(1, k[i]) * pi) ** .5
            if g > lim or g < .0015: co[i] = hit[0] + hit[1] * min(max(g, .0022), lim)
    h.co = co; C, F, U, FU, W = [tuple(c) for c in co], h.faces, list(h.uv), h.fuv, h.w; mouth = J('mouth') - M + np.array((0, 0, -.0385)); face = BVHTree.FromPolygons([tuple(p) for p in P], [f for f in fs if all(REG[i] in ('head', 'neck') for i in f)])
    def tuft(x, z, flow, L, wd, lift):
        hit = face.ray_cast(V((M[0] + x, M[1] - .3, M[2] + z)), V((0, 1, 0)))
        if not hit[0]: return
        p, n = hit[0], hit[1]; f = V(flow); f = (f - n * f.dot(n)).normalized(); dr = (f + n * lift).normalized(); sd = dr.cross(n).normalized(); sd = (sd + n * r.uniform(-.4, .4)).normalized(); b, u = len(C), len(U); c = r.randrange(0, 6); q = p - n * .0008
        for s in range(4):
            t = s / 3
            for e in (-1, 1): C.append(tuple(q + sd * e * wd * (1 - .3 * t))); U.append(((c + .5 + e * .46) / 8, .02 + .96 * t)); W.append({'head': 1.0})
            dr = (dr + f * .5 - n * .10).normalized(); q = q + dr * L / 3
        for s in range(3): i = s * 2; F.append([b + i, b + i + 1, b + i + 3, b + i + 2]); FU.append([u + i, u + i + 1, u + i + 3, u + i + 2])
    for s in (1, -1):
        for k_ in range(130): t = r.random(); x = .013 + .040 * t; z = .0165 + .0085 * math.sin(t * 2.3) + r.uniform(-.0035, .0035) * (1 - .5 * t); tuft(s * x, z, (s * (.5 + .8 * t), 0, .75 - 1.1 * t), r.uniform(.009, .014), .0024, .30)
    for k_ in range(620):                                                            # chin and lip
        if k_ % 3: x = r.gauss(0, .013); z = mouth[2] - .014 - r.random() * .034; ok = abs(x) < .024; fl = (x * 8, -.1, -1)
        else: x = r.uniform(-.030, .030); z = mouth[2] + .0135 - .014 * (abs(x) / .03) ** 2 * 1.4 + r.uniform(-.002, .002); ok = abs(x) > .002; fl = (math.copysign(.9, x), 0, -.75)
        if ok: tuft(x, z, fl, r.uniform(.008, .013) + (.006 if k_ % 3 and z < mouth[2] - .034 else 0), .0026, .22)
    return Part('hair', np.array(C), F, FU, U, W)

# ------------------------------------------------------------------ all together
def together():
    from mathutils.kdtree import KDTree
    kd = bo.bind.kd = KDTree(len(bo.AT)); [kd.insert(p, i) for i, p in enumerate(bo.AT)]; kd.balance()
    shim = type('P', (), {'cube': staticmethod(lambda n: Vector(P[sorted({i for f in OBJ_G[n] for i in f})].mean(0)))})(); arm = mt.make_rig(shim, 'owner'); palms = {sd: he.PALM * mt.rest_palm(arm, sd) for sd in 'lr'}; back = {sd: -p for sd, p in palms.items()}
    vm.PARTS.clear(); PIECES.clear(); b = body(); s, q = suit(); coat = BVHTree.FromPolygons([tuple(c) for c in q.co], q.faces); edge = mantle(); metalwork(coat, edge); muzzle = pistol(arm, back)
    for o, w in PIECES: bo.bind(o, w)
    bpy.ops.object.select_all(action='DESELECT'); g = PIECES[0][0]; [o.select_set(True) for o, _ in PIECES]; bpy.context.view_layer.objects.active = g; bpy.ops.object.join()
    if '--raw' not in sys.argv:                                                      # metal and mantle laid out by themselves, the suit keeps its own pattern
        while g.data.uv_layers: g.data.uv_layers.remove(g.data.uv_layers[0])
        g.data.uv_layers.new(name='UVMap'); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=math.radians(62), island_margin=.0006, area_weight=.2); bpy.ops.object.mode_set(mode='OBJECT')
        me = s.data; me.uv_layers.new(name='UVMap'); me.uv_layers.active = me.uv_layers['UVMap']; me.uv_layers['UVMap'].active_render = True
    s.select_set(True); g.select_set(True); bpy.context.view_layer.objects.active = s; bpy.ops.object.join(); g = s; g.name = 'gear'
    if '--raw' not in sys.argv:
        me = g.data; me.uv_layers.active = me.uv_layers['UVMap']; me.uv_layers['UVMap'].active_render = True; both = lambda fn: (bpy.ops.object.mode_set(mode='EDIT'), bpy.ops.mesh.select_all(action='SELECT'), bpy.ops.uv.select_all(action='SELECT'), fn(), bpy.ops.object.mode_set(mode='OBJECT')); both(bpy.ops.uv.average_islands_scale); q = np.empty(len(me.loops) * 2); me.uv_layers['UVMap'].data.foreach_get('uv', q); q = q.reshape(-1, 2)
        big = {'cloth3': .62, 'cloth4': .22, 'cloth0': 1.0, 'cloth1': 1.2, 'cloth2': 2.0, 'satin': 1.0}; size = np.repeat([big.get(me.materials[f.material_index].name.split('.')[0], 2.2) for f in me.polygons], [len(f.loop_indices) for f in me.polygons]); q *= size[:, None]; me.uv_layers['UVMap'].data.foreach_set('uv', q.ravel()); both(lambda: bpy.ops.uv.pack_islands(rotate=True, margin=.0008, shape_method='AABB'))
    print('gear', sum(len(f.vertices) - 2 for f in g.data.polygons), 'body', sum(len(f.vertices) - 2 for f in b.data.polygons), flush=True)
    return arm, back, b, g, dict(muzzle=(muzzle, 'hand_r'), aura=(Vector((0, M[1] - .02, M[2])), 'head'))
if __name__ == '__main__':
    arm, palms, b, g, marks = together(); size = int(ARG('--size', '2048'))
    if '--raw' not in sys.argv:
        he.baked(b, 'body', size); he.baked(g, 'gear', size); glow = [i for i, m in enumerate(g.data.materials) if m and m.name.split('.')[0] == 'red']; flags = [p.material_index in glow for p in g.data.polygons]; g.data.materials.clear(); g.data.materials.append(bo.maps(g, 'gear', size)); led = bpy.data.materials.new('led'); led.use_nodes = True; e = led.node_tree.nodes['Principled BSDF']; e.inputs['Emission Color'].default_value = (1, .05, .03, 1); e.inputs['Emission Strength'].default_value = 7; g.data.materials.append(led); g.data.polygons.foreach_set('material_index', [int(x) for x in flags])
        for o in (b, g): o.data.uv_layers.remove(o.data.uv_layers['old'])
        b.data.materials.clear(); b.data.materials.append(bo.maps(b, 'body', size)); b.data.polygons.foreach_set('material_index', [0] * len(b.data.polygons)); b.data.attributes.remove(b.data.attributes['marks'])
    h = silver().object(material('hair', load(f'{OUT}/hair_base.png'), None, .5, alpha=load(f'{OUT}/hair_alpha.png', False), spec=.3)); obs = dict(body=b, gear=g, hair=h)
    for n, o in obs.items():
        o.hide_render = False; o.name = o.data.name = n; o.parent = arm; o.modifiers.new('arm', 'ARMATURE').object = arm
        for q in o.data.polygons: q.use_smooth = True
    for k, (at, bn) in marks.items():
        e = bpy.data.objects.new('owner_' + k, None); bpy.context.scene.collection.objects.link(e); e.parent = arm; e.parent_type = 'BONE'; e.parent_bone = bn; bpy.context.view_layer.update(); e.matrix_world = Matrix.Translation(at)
    import make_elite as me
    if ARG('--clips'): me.WANTED = ARG('--clips').split(',')
    me.people_clips(arm, palms, dict(stride=.95), 'owner')
    if '--save' in sys.argv: bpy.ops.wm.save_as_mainfile(filepath=ARG('--save')); sys.exit()
    for o in obs.values():
        for sl in o.material_slots:
            if sl.material.name != 'led': sl.material = bpy.data.materials.get('p_' + o.name) or bpy.data.materials.new('p_' + o.name)
    bpy.ops.object.select_all(action='DESELECT'); arm.select_set(True); [c.select_set(True) for c in arm.children_recursive]
    bpy.ops.export_scene.gltf(filepath=os.path.join(OUT, 'owner.glb'), export_format='GLB', use_selection=True, export_yup=True, export_materials='EXPORT', export_vertex_color='NONE', export_skins=True, export_animations=True, export_animation_mode='NLA_TRACKS', export_def_bones=False, export_optimize_animation_size=True)

"""Cloth, webbing, leather, skin and armour for the troops: every surface gets a material of its own, loose cloth is
pushed out into folds, and the lot is baked into one colour map and one normal map per person. Used by make_troops.py."""
import bpy, math, os
from mathutils import Vector, noise

KINDS = ('cloth', 'vest', 'web', 'leather', 'skin', 'hard', 'metal', 'plate', 'rubber')

# ------------------------------------------------------------------ node helpers
class Net:
    def __init__(self, name):
        self.m = bpy.data.materials.new(name); self.m.use_nodes = True; self.t = self.m.node_tree; self.n = self.t.nodes; self.b = self.n['Principled BSDF']
    def add(self, kind, **props):
        node = self.n.new(kind)
        for k, v in props.items(): setattr(node, k, v)
        return node
    def put(self, sock, v):
        if isinstance(v, bpy.types.NodeSocket): self.t.links.new(v, sock)
        elif v is not None: sock.default_value = v
    def math(self, op, a, b=None, c=None, clamp=False):
        n = self.add('ShaderNodeMath', operation=op, use_clamp=clamp)
        for s, v in zip(n.inputs, (a, b, c)): self.put(s, v)
        return n.outputs[0]
    def attr(self, name, out='Fac'): return self.add('ShaderNodeAttribute', attribute_name=name).outputs[out]
    def col(self): return self.add('ShaderNodeVertexColor', layer_name='Col').outputs[0]
    def pos(self): return self.add('ShaderNodeTexCoord').outputs['Object']
    def scale(self, v, s):
        n = self.add('ShaderNodeVectorMath', operation='MULTIPLY'); self.put(n.inputs[0], v); n.inputs[1].default_value = s if isinstance(s, tuple) else (s, s, s); return n.outputs[0]
    def noise(self, v, scale, detail=3, rough=.55, dist=0.0, out='Fac'):
        n = self.add('ShaderNodeTexNoise'); self.put(n.inputs['Vector'], v); n.inputs['Scale'].default_value = scale; n.inputs['Detail'].default_value = detail
        n.inputs['Roughness'].default_value = rough; n.inputs['Distortion'].default_value = dist; return n.outputs[out]
    def ramp(self, f, a, b): return self.math('DIVIDE', self.math('SUBTRACT', f, a), b - a, clamp=True)
    def mix(self, f, a, b, mode='MIX'):
        n = self.add('ShaderNodeMix', data_type='RGBA', blend_type=mode); self.put(n.inputs[0], f); self.put(n.inputs[6], a); self.put(n.inputs[7], b); return n.outputs[2]
    def shade(self, col, k):
        n = self.add('ShaderNodeVectorMath', operation='SCALE'); self.put(n.inputs[0], col); self.put(n.inputs['Scale'], k); return n.outputs[0]
    def split(self, v):
        n = self.add('ShaderNodeSeparateXYZ'); self.put(n.inputs[0], v); return n.outputs
    def bump(self, h, dist, strength=1.0, on=None):
        n = self.add('ShaderNodeBump'); n.inputs['Strength'].default_value = strength; n.inputs['Distance'].default_value = dist; self.put(n.inputs['Height'], h)
        if on is not None: self.put(n.inputs['Normal'], on)
        return n.outputs[0]
    def done(self, colour, normal=None, rough=.8):
        self.put(self.b.inputs['Base Color'], colour); self.put(self.b.inputs['Normal'], normal); self.put(self.b.inputs['Roughness'], rough); return self.m
    def folds(self):
        """creases that run round a limb, deepest at the joints"""
        v = self.attr('limb', 'Vector'); k = self.attr('crease')
        big = self.noise(self.scale(v, (6, 6, 17)), 1.0, 1, .4, 1.0); fine = self.noise(self.scale(v, (15, 15, 38)), 1.0, 1, .5, 1.2)
        ridge = self.math('SUBTRACT', 1.0, self.math('ABSOLUTE', self.math('MULTIPLY_ADD', big, 4.0, -2.0))); ridge = self.math('POWER', self.math('MAXIMUM', ridge, 0.0), 1.4)
        r2 = self.math('SUBTRACT', 1.0, self.math('ABSOLUTE', self.math('MULTIPLY_ADD', fine, 4.0, -2.0))); r2 = self.math('MAXIMUM', r2, 0.0)
        return self.math('MULTIPLY', self.math('MULTIPLY_ADD', r2, .32, ridge), k)

def lin(h, k=1.0):
    f = lambda c: (c / 12.92 if c <= .04045 else ((c + .055) / 1.055) ** 2.4) * k
    return (f((h >> 16 & 255) / 255), f((h >> 8 & 255) / 255), f((h & 255) / 255), 1)

def cloth(name, tones, seed):
    """camouflage in small squares, with folds, seams and dust"""
    N = Net(name); p = N.pos()
    cells = N.add('ShaderNodeVectorMath', operation='SNAP'); N.put(cells.inputs[0], p); cells.inputs[1].default_value = (.0095,) * 3
    off = N.add('ShaderNodeVectorMath', operation='ADD'); N.put(off.inputs[0], cells.outputs[0]); off.inputs[1].default_value = (seed * 3.7, seed, 0); q = off.outputs[0]
    a = N.noise(N.scale(q, (1, 1, 1.6)), 11, 4, .66); b = N.noise(N.scale(q, (1, 1, 1.7)), 17, 4, .68, out='Fac'); c = N.noise(N.scale(q, (.9, 1, 1.5)), 27, 3, .65)
    col = N.mix(N.math('GREATER_THAN', a, .52), lin(tones[0]), lin(tones[1])); col = N.mix(N.math('GREATER_THAN', b, .585), col, lin(tones[2])); col = N.mix(N.math('GREATER_THAN', c, .645), col, lin(tones[3]))
    f = N.folds(); col = N.shade(col, N.math('MULTIPLY_ADD', f, .55, .72))
    col = N.mix(N.math('MULTIPLY', N.noise(p, 5, 4), .2), col, lin(0x4a463c)); seam = N.attr('seam'); col = N.mix(N.math('MULTIPLY', seam, .5), col, (0, 0, 0, 1))
    n = N.bump(f, .017); n = N.bump(seam, .003, 1, n); n = N.bump(N.noise(p, 260, 2), .0008, .6, n)
    return N.done(col, n, .9)

def webbing(name, base, rows=True, wear=.25):
    """nylon: rows of stitched tape on the carrier, plain weave on straps and pouches"""
    N = Net(name); p = N.pos(); xyz = N.split(p); v = N.col()
    col = N.mix(N.math('MULTIPLY', N.noise(p, 38, 4), wear), v, N.shade(v, 1.9)); h = N.noise(p, 210, 2)
    if rows:
        z = N.math('FRACT', N.math('MULTIPLY', xyz[2], 1 / .036)); tape = N.ramp(N.math('ABSOLUTE', N.math('SUBTRACT', z, .5)), .34, .28)
        x = N.math('FRACT', N.math('MULTIPLY', N.math('ADD', xyz[0], 10.0), 1 / .038)); stitch = N.ramp(N.math('ABSOLUTE', N.math('SUBTRACT', x, .5)), .10, .04)
        sag = N.math('MULTIPLY', tape, N.math('SUBTRACT', 1.0, N.math('MULTIPLY', stitch, .75)))
        col = N.shade(col, N.math('MULTIPLY', N.math('MULTIPLY_ADD', tape, .5, .66), N.math('SUBTRACT', 1.0, N.math('MULTIPLY', stitch, .4))))
        n = N.bump(sag, .004); n = N.bump(N.folds(), .004, .5, n)
    else: n = N.bump(N.noise(N.scale(p, (1, 1, 3)), 26, 3), .004)
    return N.done(col, N.bump(h, .0007, .6, n), .85)

def leather(name):
    N = Net(name); p = N.pos(); v = N.col(); f = N.folds(); grain = N.add('ShaderNodeTexVoronoi'); N.put(grain.inputs['Vector'], p); grain.inputs['Scale'].default_value = 240
    scuff = N.ramp(N.noise(p, 30, 5, .7), .56, .7); col = N.mix(N.math('MULTIPLY', scuff, .3), v, lin(0x5c564c)); col = N.shade(col, N.math('MULTIPLY_ADD', f, .4, .8))
    z = N.split(p)[2]; lace = N.math('MULTIPLY', N.ramp(N.math('ABSOLUTE', N.math('SUBTRACT', N.math('FRACT', N.math('MULTIPLY', z, 52)), .5)), .22, .12), 0.0); col = N.mix(lace, col, lin(0x77715f))
    n = N.bump(f, .004); n = N.bump(lace, .004, 1, n); n = N.bump(grain.outputs[0], .0007, .5, n)
    return N.done(col, n, .55)

def flesh(name, stubble):
    N = Net(name); p = N.pos(); v = N.mix(1.0, N.col(), lin(0xdcb8a2), 'MULTIPLY'); mott = N.noise(p, 34, 4, .6); col = N.mix(N.math('MULTIPLY', N.math('SUBTRACT', mott, .35), .3, clamp=True), v, N.mix(1.0, v, lin(0xffb8a4), 'MULTIPLY'))
    pores = N.noise(p, 620, 2, .5); col = N.mix(N.math('MULTIPLY', N.ramp(pores, .5, .7), .16), col, (0, 0, 0, 1))
    if stubble: col = N.mix(N.math('MULTIPLY', N.math('MULTIPLY', N.ramp(N.noise(p, 900, 1), .5, .62), N.attr('beard')), .62), col, lin(0x1a1614))
    n = N.bump(pores, .0006, .5); n = N.bump(N.noise(N.scale(p, (1, 1, 2.6)), 60, 3), .0014, .7, n)
    return N.done(col, n, .5)

def armour(name, kind, edge=0x9aa0a6):
    """painted plates and gun parts: chipped along the edges, scratched, grimy in the corners"""
    N = Net(name); p = N.pos(); v = N.col(); bev = N.add('ShaderNodeBevel', samples=6); bev.inputs['Radius'].default_value = .0026 if kind != 'plate' else .006
    geo = N.add('ShaderNodeNewGeometry').outputs['Normal']; d = N.add('ShaderNodeVectorMath', operation='DOT_PRODUCT'); N.put(d.inputs[0], bev.outputs[0]); N.put(d.inputs[1], geo)
    rim = N.ramp(d.outputs['Value'], .985, .90); chip = N.math('MULTIPLY', rim, N.ramp(N.noise(p, 70, 4, .7), .42, .56), clamp=True)
    scr = N.ramp(N.noise(N.scale(p, (90, 12, 26)), 1.0, 3, .7), .63, .70); grime = N.noise(p, 14, 5, .65)
    col = N.mix(N.math('MULTIPLY', N.ramp(grime, .42, .75), .42), v, lin(0x14130f)); col = N.mix(N.math('MULTIPLY', scr, .2), col, lin(edge)); col = N.mix(N.math('MULTIPLY', chip, .85), col, lin(edge))
    n = bev.outputs[0]
    if kind == 'plate':                              # seams, bolts and printed marks for the androids
        br = N.add('ShaderNodeTexBrick'); N.put(br.inputs['Vector'], N.scale(N.attr('limb', 'Vector'), (1, 1, 1))); xz = N.add('ShaderNodeCombineXYZ'); s = N.split(p); N.put(xz.inputs[0], N.math('ADD', s[0], N.math('MULTIPLY', s[1], .6))); N.put(xz.inputs[1], s[2]); N.put(br.inputs['Vector'], xz.outputs[0])
        br.inputs['Scale'].default_value = 1.0; br.inputs['Brick Width'].default_value = .115; br.inputs['Row Height'].default_value = .082; br.inputs['Mortar Size'].default_value = .0016; br.inputs['Mortar Smooth'].default_value = .2; br.offset = .37
        seam = br.outputs['Fac']; col = N.mix(N.math('MULTIPLY', seam, .8), col, lin(0x0b0c0e)); n = N.bump(N.math('SUBTRACT', 1.0, seam), .004, 1, n)
    n = N.bump(N.math('SUBTRACT', 1.0, chip), .0012, .8, n); n = N.bump(N.noise(p, 190, 3), .0005, .5, n)
    return N.done(col, n, .4)

def palette(spec, android=False):
    """the materials one person is made of"""
    nm = spec['name']; C = spec['cols']
    m = {'web': webbing(nm + '_web', C.get('strap'), rows=False), 'leather': leather(nm + '_leather'), 'skin': flesh(nm + '_skin', bool(C.get('stubble'))), 'hard': armour(nm + '_hard', 'hard', 0x8b9198),
         'metal': armour(nm + '_metal', 'metal', 0xb8bec4), 'rubber': webbing(nm + '_rubber', None, rows=False, wear=.12)}
    m['vest'] = webbing(nm + '_vest', C.get('vest')); m['cloth'] = cloth(nm + '_cloth', C['camo'], spec.get('seed', 1)) if 'camo' in C else m['rubber']; m['plate'] = armour(nm + '_plate', 'plate', 0x6a7078) if android else m['hard']
    return m

def tag(ob, mats, pick):
    """gives each face the material pick(colour, metal, glow, centre) names"""
    me = ob.data; me.materials.clear(); order = list(dict.fromkeys(mats.values()))
    for m in order: me.materials.append(m)
    at = {k: order.index(m) for k, m in mats.items()}; col = me.color_attributes['Col'].data; uv = me.uv_layers['UVMap'].data
    for f in me.polygons:
        l = f.loop_start; f.material_index = at[pick(col[l].color, uv[l].uv[1], uv[l].uv[0], f.center)]

def loosen(ob, mats, amount):
    """cloth stands off the body and falls in folds, so the outline is a uniform's and not a wetsuit's"""
    me = ob.data; idx = {i for i, m in enumerate(me.materials) if m == mats['cloth']}; mine = set()
    for f in me.polygons:
        if f.material_index in idx: mine.update(f.vertices)
    others = {v for f in me.polygons if f.material_index not in idx for v in f.vertices}
    limb, crease, _, _, _ = fields(ob); N = [v.normal.copy() for v in me.vertices]
    for v in mine:
        q = Vector(limb[v]); k = crease[v]; n = noise.noise(Vector((q.x * 7, q.y * 7, q.z * 21))) + .5 * noise.noise(Vector((q.x * 15, q.y * 15, q.z * 40 + 9)))
        me.vertices[v].co += N[v] * (amount(me.vertices[v].co) + .017 * k * n) * (.3 if v in others else 1)

def fields(ob):
    """for each point: a frame that runs along its limb, how much it creases, side seams, boot laces, beard"""
    me = ob.data; arm = ob.parent or bpy.data.objects[ob['rig']]; B = arm.data.bones; names = {g.index: g.name for g in ob.vertex_groups}; J = {b.name: b.head_local for b in B}
    limb, crease, seam, lace, beard = [], [], [], [], []
    joints = [(J['lowerarm_l'], .13, 1), (J['lowerarm_r'], .13, 1), (J['calf_l'], .16, 1), (J['calf_r'], .16, 1), (J['foot_l'] + Vector((0, 0, .16)), .11, 1.1), (J['foot_r'] + Vector((0, 0, .16)), .11, 1.1),
              (J['upperarm_l'], .12, .9), (J['upperarm_r'], .12, .9), (J['thigh_l'], .15, .8), (J['thigh_r'], .15, .8), (J['hand_l'], .08, .8), (J['hand_r'], .08, .8)]
    q = {s: (J['hand_' + s] - J['upperarm_' + s]).rotation_difference(Vector((0, 0, -1))) for s in 'lr'}; H = J['head']
    for v in me.vertices:
        p = v.co; g = max(v.groups, key=lambda g: g.weight, default=None); n = names[g.group] if g else ''; s = 'l' if p.x > 0 else 'r'
        if n.startswith(('upperarm', 'lowerarm', 'hand', 'thumb', 'index', 'middle', 'ring', 'pinky')): o = q[s] @ (p - J['upperarm_' + s])
        else: o = p.copy()
        limb.append(tuple(o)); crease.append(min(1.3, .42 + sum(w * math.exp(-((p - c).length / r) ** 2) for c, r, w in joints)))
        k = J['calf_' + s]; out = (p.x - k.x) * (1 if s == 'l' else -1); se = 0
        if n.startswith(('thigh', 'calf')) and out > .02: se = max(0, 1 - abs(p.y - k.y + .01) / .006)
        seam.append(se); f = J['foot_' + s]; lace.append(1.0 if n.startswith(('foot', 'calf')) and p.y < f.y - .02 and abs(p.x - f.x) < .034 and p.z > .06 else 0.0)
        beard.append(max(0, min(1, (H.z + .035 - p.z) / .02)) * max(0, min(1, (p.z - H.z + .1) / .05)) if p.y < H.y + .02 else 0.0)
    return limb, crease, seam, lace, beard

def store(ob):
    """hands those fields to the materials"""
    me = ob.data
    for nm, kind, data in zip(('limb', 'crease', 'seam', 'lace', 'beard'), ('FLOAT_VECTOR',) + ('FLOAT',) * 4, fields(ob)):
        a = me.attributes.get(nm) or me.attributes.new(nm, kind, 'POINT')
        for d, v in zip(a.data, data):
            if kind == 'FLOAT': d.value = v
            else: d.vector = v

def repeats(me, models=48, few=300):
    """hair is hundreds of copies of one small piece: returns {polygon: polygon it can share paint with}, so that a
    few dozen of them take up room on the maps instead of all of them"""
    top = list(range(len(me.vertices)))
    def root(a):
        while top[a] != a: top[a] = top[top[a]]; a = top[a]
        return a
    for e in me.edges:
        a, b = root(e.vertices[0]), root(e.vertices[1])
        if a != b: top[a] = b
    parts, kinds, share = {}, {}, {}
    for f in me.polygons: parts.setdefault(root(f.vertices[0]), []).append(f)
    for fs in parts.values():
        if len(fs) < 14: kinds.setdefault((fs[0].material_index, tuple(f.loop_total for f in fs)), []).append(fs)
    for group in kinds.values():
        if len(group) < few: continue
        mid = sum((fs[0].center for fs in group), Vector()) / len(group); group.sort(key=lambda fs: -(fs[0].center - mid).length)  # the outermost ones: not in shadow
        for i, fs in enumerate(group[models:]):
            for f, g in zip(fs, group[i % models]): share[f.index] = g.index
    return share

def bake_maps(ob, name, out, size=1024, head=1.9, gun=1.0, shadow=.65):
    """unwraps the finished person on a second UV set and bakes paint (with soft shadows in the corners) and relief"""
    store(ob); me = ob.data
    uv = me.uv_layers.new(name='Paint'); me.uv_layers.active = uv
    bpy.ops.object.select_all(action='DESELECT'); ob.select_set(True); bpy.context.view_layer.objects.active = ob
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=math.radians(72), island_margin=.0, area_weight=.4, scale_to_bounds=False); bpy.ops.uv.average_islands_scale(); bpy.ops.object.mode_set(mode='OBJECT')
    uv = me.uv_layers['Paint']; hz = (ob.parent or bpy.data.objects[ob['rig']]).data.bones['head'].head_local
    for f in me.polygons:
        k = head if (Vector(f.center) - hz).length < .19 and f.center.y < hz.y + .04 else gun if me.materials[f.material_index].name.endswith('_metal') else 1.0
        if k != 1:
            for l in f.loop_indices: uv.data[l].uv *= k
    share = repeats(me)
    bpy.context.tool_settings.mesh_select_mode = (False, False, True)
    for v in me.vertices: v.select = False
    for e in me.edges: e.select = False
    for f in me.polygons: f.select = f.index not in share
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.uv.select_all(action='SELECT'); bpy.ops.uv.pack_islands(rotate=True, margin_method='FRACTION', margin=.0022, shape_method='AABB'); bpy.ops.object.mode_set(mode='OBJECT')
    uv = me.uv_layers['Paint'].data; pol = me.polygons
    for a, b in share.items():
        for i, j in zip(pol[a].loop_indices, pol[b].loop_indices): uv[i].uv = uv[j].uv
    print(ob.name, 'shared paint', len(share), 'of', len(pol))
    sc = bpy.context.scene; sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'; sc.cycles.use_denoising = False
    if not sc.world: sc.world = bpy.data.worlds.new('w')
    sc.world.light_settings.distance = .10; B = sc.render.bake; B.margin = 5; B.target = 'IMAGE_TEXTURES'; B.use_pass_direct = B.use_pass_indirect = False; B.use_pass_color = True
    got = {}
    for pas, kw, samples in (('base', dict(type='DIFFUSE'), 6), ('normal', dict(type='NORMAL'), 6), ('ao', dict(type='AO'), 24)):
        im = bpy.data.images.new(name + '_' + pas, size, size, float_buffer=False); im.colorspace_settings.name = 'sRGB' if pas == 'base' else 'Non-Color'
        for m in me.materials:
            t = m.node_tree.nodes.get('BAKE') or m.node_tree.nodes.new('ShaderNodeTexImage'); t.name = 'BAKE'; t.image = im; m.node_tree.nodes.active = t; t.select = True
        sc.cycles.samples = samples; bpy.ops.object.bake(**kw); got[pas] = im
    import numpy as np
    g = lambda im: np.array(im.pixels[:], np.float32).reshape(size, size, 4)
    a, ao = g(got['base']), g(got['ao'])[..., :1]; a[..., :3] *= 1 - shadow + shadow * np.clip(ao * 1.05, 0, 1); a[..., 3] = 1; got['base'].pixels = a.ravel().tolist()
    os.makedirs(out, exist_ok=True)
    for pas in ('base', 'normal'): got[pas].filepath_raw = os.path.join(out, name + '_' + pas + '.png'); got[pas].file_format = 'PNG'; got[pas].save()
    for m in me.materials: m.node_tree.nodes.remove(m.node_tree.nodes['BAKE'])
    return got

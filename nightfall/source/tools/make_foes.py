"""The four specialists: sniper, breaker, blade and husk.

Each began as a ChatGPT drawing from four sides that became one still model standing with its arms out. This gives
them the same 53-bone skeleton as everybody else, moved to fit their own joints, so they can use the soldiers' and
Kurogane's motion clips. The still model is weighted where it stands, then bent back to the clips' rest pose.

  python make_foes.py NAME IN.blend OUT.glb [pictures folder]
IN.blend holds one object called NAME, feet at 0, facing -Y, in metres. The sniper gets a long rifle and the
blade a sword; the breaker keeps the cannon that is his right forearm.
"""
import bpy, bmesh, sys, math, os
import numpy as np
from mathutils import Matrix, Vector, Quaternion
from mathutils.kdtree import KDTree

NAME, SRC, OUT = sys.argv[sys.argv.index('--') + 1:][:3] if '--' in sys.argv else sys.argv[1:4]
PICS = sys.argv[-1] if os.path.isdir(sys.argv[-1]) else None
HERE = os.path.dirname(os.path.abspath(__file__))
V = lambda *a: np.array(a, float)

# Joints, measured off front and side views. Left side; the right is its mirror unless given.
FIT = {
 'sniper': dict(motion='scout', pelvis=(0,.0,.95), spine=[(0,.03,1.03),(0,.02,1.12),(0,.01,1.23)], clav=(.03,.0,1.41), neck=(0,.03,1.46), head=(0,.02,1.55),
   arm=[(.165,.02,1.385),(.245,.04,1.13),(.33,-.01,.94),(.35,-.03,.80)], leg=[(.09,.0,.92),(.115,-.01,.53),(.155,.025,.11),(.165,-.09,.03)]),
 'breaker': dict(motion='scout', pelvis=(0,.02,1.27), spine=[(0,.03,1.38),(0,.03,1.50),(0,.02,1.65)], clav=(.07,.02,1.92), neck=(0,.0,2.05), head=(0,-.03,2.11),
   arm=[(.30,.05,1.93),(.55,.07,1.67),(.635,-.11,1.385),(.62,-.17,1.12)], armR=[(-.30,.05,1.93),(-.49,.05,1.68),(-.557,-.19,1.43),(-.61,-.39,1.24)],
   leg=[(.20,.0,1.20),(.28,.01,.81),(.365,.05,.19),(.38,-.18,.05)]),
 'blade': dict(motion='mercenary', pelvis=(0,.02,.98), spine=[(0,.03,1.07),(0,.03,1.17),(0,.02,1.29)], clav=(.03,.03,1.50), neck=(0,.05,1.56), head=(0,.02,1.65),
   arm=[(.19,.06,1.49),(.31,.06,1.22),(.385,.0,.985),(.39,-.03,.86)], leg=[(.10,.02,.95),(.135,.0,.59),(.20,.045,.15),(.21,-.08,.03)]),
 'husk': dict(motion='mercenary', pelvis=(0,.02,1.17), spine=[(0,.02,1.26),(0,.0,1.36),(0,-.01,1.48)], clav=(.04,.02,1.60), neck=(0,.05,1.68), head=(0,.0,1.80),
   arm=[(.215,.03,1.56),(.33,.02,1.30),(.425,-.04,1.05),(.43,-.06,.84)], leg=[(.10,.0,1.12),(.118,-.03,.725),(.17,.04,.19),(.185,-.08,.03)]),
}[NAME]
LEG = ['thigh', 'calf', 'foot', 'ball']; ARM = ['upperarm', 'lowerarm', 'hand']

bpy.ops.wm.read_factory_settings(use_empty=True)
src = FIT['motion']
bpy.ops.import_scene.gltf(filepath=f'{HERE}/raw/troops/{src}.glb')
rig = next(o for o in bpy.data.objects if o.type == 'ARMATURE')
rig.data.pose_position = 'REST'; bpy.context.view_layer.update()
empty = {o.name.split('_', 1)[1]: (o.parent_bone, o.matrix_world.copy()) for o in bpy.data.objects if o.type == 'EMPTY' and o.parent_bone}
rig.data.pose_position = 'POSE'
for o in [o for o in bpy.data.objects if o is not rig]: bpy.data.objects.remove(o)
rest = {b.name: b.matrix_local.copy() for b in rig.data.bones}
up = {b.name: b.parent.name if b.parent else None for b in rig.data.bones}
order = [b.name for b in rig.data.bones]
P0 = {n: np.array(m.translation) for n, m in rest.items()}
unit = lambda v: v / np.linalg.norm(v)
def frame(d, side):
    d = unit(d); s = unit(side - d * np.dot(side, d)); return np.column_stack([d, s, np.cross(d, s)])

# ---------------------------------------------------------------- where the joints are, standing (J) and at rest (H)
mirror = lambda p: (-p[0], p[1], p[2])
J = {'pelvis': V(*FIT['pelvis']), 'neck_01': V(*FIT['neck']), 'head': V(*FIT['head'])}
for i, p in enumerate(FIT['spine']): J[f'spine_0{i+1}'] = V(*p)
for s in 'lr':
    side = (lambda p: p) if s == 'l' else mirror
    J['clavicle_' + s] = V(*side(FIT['clav']))
    arm = FIT['armR'] if s == 'r' and 'armR' in FIT else [side(p) for p in FIT['arm']]
    for n, p in zip(ARM + ['tip'], arm): J[f'{n}_{s}'] = V(*p)
    for n, p in zip(LEG, FIT['leg']): J[f'{n}_{s}'] = V(*side(p))
H = {n: J[n].copy() for n in ['pelvis', 'spine_01', 'spine_02', 'spine_03', 'neck_01', 'head', 'clavicle_l', 'clavicle_r', 'upperarm_l', 'upperarm_r', 'thigh_l', 'thigh_r']}
H['Root'] = P0['Root'].copy()
Q = {n: np.eye(3) for n in order}     # how far each bone is turned from rest in the model's stance
long = lambda a, b: np.linalg.norm(J[a] - J[b]) / np.linalg.norm(P0[a] - P0[b])
for s in 'lr':
    for a, b in [('upperarm', 'lowerarm'), ('lowerarm', 'hand'), ('thigh', 'calf'), ('calf', 'foot'), ('foot', 'ball')]:
        a, b = f'{a}_{s}', f'{b}_{s}'; H[b] = H[a] + (P0[b] - P0[a]) * long(a, b)
    # Elbows bend forwards; the thumb leads.
    ahead = V(.35 * (-1 if s == 'l' else 1), -1, 0)
    up0, fore0 = P0['lowerarm_' + s] - P0['upperarm_' + s], P0['hand_' + s] - P0['lowerarm_' + s]
    up1, fore1 = J['lowerarm_' + s] - J['upperarm_' + s], J['hand_' + s] - J['lowerarm_' + s]
    Q['upperarm_' + s] = frame(up1, ahead) @ frame(up0, fore0).T
    Q['lowerarm_' + s] = frame(fore1, ahead) @ frame(fore0, -up0).T
    mid, thumb = P0['middle_01_' + s] - P0['hand_' + s], P0['thumb_02_' + s] - P0['hand_' + s]
    Q['hand_' + s] = frame(J['tip_' + s] - J['hand_' + s], ahead) @ frame(mid, thumb).T
    for a, b in [('thigh', 'calf'), ('calf', 'foot'), ('foot', 'ball')]:
        d0, d1 = unit(P0[f'{b}_{s}'] - P0[f'{a}_{s}']), unit(J[f'{b}_{s}'] - J[f'{a}_{s}'])
        Q[f'{a}_{s}'] = np.array(Vector(d0).rotation_difference(Vector(d1)).to_matrix())
    Q['ball_' + s] = Q['foot_' + s]
    if NAME == 'breaker' and s == 'r': Q['hand_r'] = Q['lowerarm_r']
hand = {s: np.linalg.norm(J['tip_' + s] - J['hand_' + s]) / .14 for s in 'lr'}
for n in order:
    if n not in H: H[n] = H[up[n]] + (P0[n] - P0[up[n]]) * min(1.3, max(.8, hand[n[-1]]))
legs = H['thigh_l'][2] / P0['thigh_l'][2]

# ---------------------------------------------------------------- weights, worked out where it stands
bpy.context.view_layer.objects.active = None
with bpy.data.libraries.load(SRC) as (a, b): b.objects = [NAME]
body = b.objects[0]; body.name = body.data.name = NAME + '_body'; bpy.context.scene.collection.objects.link(body)
me = body.data; count = len(me.vertices)
co = np.empty(count * 3); me.vertices.foreach_get('co', co); co = co.reshape(-1, 3)
proxy = bpy.data.objects.new('proxy', me.copy()); bpy.context.scene.collection.objects.link(proxy)
bpy.ops.object.select_all(action='DESELECT'); bpy.context.view_layer.objects.active = proxy; proxy.select_set(True)
m = proxy.modifiers.new('r', 'REMESH'); m.mode = 'VOXEL'; m.voxel_size = .014 if NAME != 'breaker' else .018; bpy.ops.object.modifier_apply(modifier='r')
BIG = 10.     # heat spreads badly through something this small
proxy.data.transform(Matrix.Scale(BIG, 4)); arm = bpy.data.armatures.new('t'); stand = bpy.data.objects.new('stand', arm); bpy.context.scene.collection.objects.link(stand)
proxy.select_set(False); stand.select_set(True); bpy.context.view_layer.objects.active = stand; bpy.ops.object.mode_set(mode='EDIT')
ends = {'pelvis': 'spine_01', 'spine_01': 'spine_02', 'spine_02': 'spine_03', 'spine_03': 'neck_01', 'neck_01': 'head'}
for s in 'lr': ends.update({f'{a}_{s}': f'{b}_{s}' for a, b in [('clavicle', 'upperarm'), ('upperarm', 'lowerarm'), ('lowerarm', 'hand'), ('hand', 'tip'), ('thigh', 'calf'), ('calf', 'foot'), ('foot', 'ball')]})
for a, b in ends.items(): e = arm.edit_bones.new(a); e.head, e.tail = J[a] * BIG, J[b] * BIG
e = arm.edit_bones.new('head'); e.head = J['head'] * BIG; e.tail = (J['head'] + V(0, 0, .16)) * BIG
for s in 'lr': e = arm.edit_bones.new('ball_' + s); e.head = J['ball_' + s] * BIG; e.tail = (J['ball_' + s] + V(0, -.06, 0)) * BIG
bpy.ops.object.mode_set(mode='OBJECT'); proxy.select_set(True); bpy.ops.object.parent_set(type='ARMATURE_AUTO')
names = [g.name for g in proxy.vertex_groups]; pw = np.zeros((len(proxy.data.vertices), len(names)))
for v in proxy.data.vertices:
    for g in v.groups: pw[v.index, g.group] = g.weight
print('HEAT', NAME, 'left without', int((pw.sum(1) < .01).sum()), 'of', len(pw))
tree = KDTree(len(pw))
for v in proxy.data.vertices:
    if pw[v.index].sum() > .01: tree.insert(v.co / BIG, v.index)
tree.balance(); w = np.zeros((count, len(names)))
for i in range(count):
    near = tree.find_n(co[i], 4); k = np.array([1 / (d + .002) for *_, d in near]); w[i] = (pw[[j for _, j, _ in near]] * k[:, None]).sum(0) / k.sum()
at = {n: i for i, n in enumerate(names)}
def rigid(mask, bone, k=1.):
    w[mask] *= 1 - k; w[mask, at[bone]] += k
x, y, z = co.T
smooth = lambda v, a, b: np.clip((v - a) / (b - a), 0, 1)
if NAME == 'breaker':
    # Plates stay plates
    w = w ** 2.2; w /= w.sum(1, keepdims=True)
    d = J['tip_r'] - J['lowerarm_r']; L = np.linalg.norm(d); k = (co - J['lowerarm_r']) @ (d / L); off = np.linalg.norm(co - J['lowerarm_r'] - np.outer(k, d / L), axis=1)
    rigid((x < -.36) & (k > -.02) & (off < .26) & (z < 1.76), 'lowerarm_r')
    for s, sg in (('l', 1), ('r', -1)): rigid((x * sg > .26) & (z > 1.86), 'clavicle_' + s, .85)
    rigid((y > .2) & (z > 1.45), 'spine_03')
    rigid((np.abs(x) < .25) & (z > 1.62) & (z < 2.04), 'spine_03', .8); rigid((np.abs(x) < .115) & (z > 2.06) & (y < .15), 'head')
    rigid((np.abs(x) > .115) & (np.abs(x) < .26) & (z > 2.06), 'spine_03')
if NAME == 'blade': rigid((y > .098) & (z > .70) & (z < 1.02), 'pelvis'); rigid((y < -.10) & (z > .85) & (z < 1.12) & (np.abs(x) < .1), 'pelvis')
if NAME == 'sniper': rigid((x < -.13) & (x > -.23) & (z > .62) & (z < .86) & (y < .02), 'thigh_r')
if NAME == 'husk': rigid((z > 1.76) & (np.abs(x) < .12), 'head')
top = np.argsort(-w, 1)[:, 4:]; np.put_along_axis(w, top, 0, 1); w[w < .02] = 0; w /= w.sum(1, keepdims=True)

# ---------------------------------------------------------------- back to the rest pose the clips were made for
out = np.zeros_like(co)
for n, i in at.items(): out += w[:, i:i + 1] * ((co - J[n]) @ Q[n] + H[n])
me.vertices.foreach_set('co', out.ravel()); me.update()
for o in (proxy, stand): bpy.data.objects.remove(o)
bpy.ops.object.select_all(action='DESELECT'); bpy.context.view_layer.objects.active = rig; rig.select_set(True); bpy.ops.object.mode_set(mode='EDIT')
eb = rig.data.edit_bones
for e in eb: e.use_connect = False
for n in order:
    mat = rest[n].copy(); mat.translation = Vector(H[n]); eb[n].matrix = mat
bpy.ops.object.mode_set(mode='OBJECT')
worst = max((rig.data.bones[n].matrix_local.to_3x3() - rest[n].to_3x3()).col[0].length for n in order); print('ROLL', NAME, round(worst, 5))
body.vertex_groups.clear()
for n, i in at.items():
    g = body.vertex_groups.new(name=n)
    for v in np.nonzero(w[:, i])[0]: g.add([int(v)], float(w[v, i]), 'REPLACE')

# ---------------------------------------------------------------- the clips, cut to this one's size
bag = lambda a: a.layers[0].strips[0].channelbags[0]
KEEP = dict(sniper='idle radio rest talk patrol march search aimWalk jog sprint back turnL turnR ready aim crouchIdle crouchAim crouchWalk strafeL strafeR hit stunned die1 die2 signal',
 breaker='idle patrol march search aimWalk jog back turnL turnR ready aim strafeL strafeR hit stunned die1 die2 signal',
 blade='idle ready jog sprint back strafeL strafeR slashA slashB heavy lunge hit stunned die1 patrol', husk='idle ready jog sprint back strafeL strafeR slashA slashB lunge hit stunned die1 patrol kneel')[NAME].split()
for a in list(bpy.data.actions):
    clip = a.name.split('|')[-1]
    if clip not in KEEP: bpy.data.actions.remove(a); continue
    a.name = f'{NAME}|{clip}'; b = bag(a)
    for f in list(b.fcurves):
        if f.data_path.endswith('scale') or f.data_path.endswith('location') and '"pelvis"' not in f.data_path and '"Root"' not in f.data_path: b.fcurves.remove(f)
        elif f.data_path.endswith('location'):
            for k in f.keyframe_points: k.co.y *= legs; k.handle_left.y *= legs; k.handle_right.y *= legs
rig.name = NAME; rig.data.name = NAME; sc = bpy.context.scene; pb = rig.pose.bones
for t in list(rig.animation_data.nla_tracks) if rig.animation_data else []: rig.animation_data.nla_tracks.remove(t)
if not rig.animation_data: rig.animation_data_create()
def wear(clip):
    a = bpy.data.actions[f'{NAME}|{clip}']; rig.animation_data.action = a; rig.animation_data.action_slot = a.slots[0]; return a
def aim_limb(bone, d, side, d0, side0):
    r = Matrix((frame(V(*d), V(*side)) @ frame(d0, side0).T).tolist()) @ rest[bone].to_3x3()
    m = r.to_4x4(); m.translation = pb[bone].matrix.translation; pb[bone].matrix = m
    bpy.context.view_layer.update(); pb[bone].keyframe_insert('rotation_quaternion')
if NAME == 'breaker':
    # Nobody holds a rifle here. The cannon hangs and swings with his step, and comes up level to fire.
    for clip in [c for c in KEEP if c not in ('die1', 'die2', 'stunned', 'hit')]:
        a = wear(clip); up_ = clip in ('aim', 'aimWalk', 'back', 'strafeL', 'strafeR'); half = clip in ('ready', 'search', 'signal')
        for f in range(int(a.frame_range[0]), int(a.frame_range[1]) + 1):
            sc.frame_set(f)
            step = {s: (pb['calf_' + s].head - pb['thigh_' + s].head).normalized().y for s in 'lr'}
            for s, sg in (('l', 1), ('r', -1)):
                sw = step['r' if s == 'l' else 'l'] * .55
                if s == 'r' and up_: u, l = (-.42, -.10, -.90), (.03, -1, -.02)
                elif s == 'r' and half: u, l = (-.42, .0, -.90), (.0, -.88, -.42)
                elif up_: u, l = (.50, -.20, -.84), (-.12, -.86, -.25)
                else: u, l = (.46 * sg, .08 + sw, -.88), (.10 * sg, -.42 + sw, -.88)
                d0, l0 = P0['lowerarm_' + s] - P0['upperarm_' + s], P0['hand_' + s] - P0['lowerarm_' + s]
                aim_limb('upperarm_' + s, u, l, d0, l0); aim_limb('lowerarm_' + s, l, -V(*u), l0, -d0)
if NAME == 'husk':
    # Bent over its own claws, looking up from under its brow
    for clip in KEEP:
        a = wear(clip)
        lean = {'sprint': 26, 'jog': 20, 'idle': 13, 'ready': 17, 'patrol': 14, 'strafeL': 15, 'strafeR': 15, 'back': 12}.get(clip, 6)
        for f in range(int(a.frame_range[0]), int(a.frame_range[1]) + 1):
            sc.frame_set(f)
            for bone, k in (('spine_02', .6), ('spine_03', .4), ('head', -.75)):
                m = pb[bone].matrix.copy(); t = m.translation.copy(); m = (Matrix.Rotation(math.radians(lean * k), 3, 'X') @ m.to_3x3()).to_4x4(); m.translation = t
                pb[bone].matrix = m; bpy.context.view_layer.update(); pb[bone].keyframe_insert('rotation_quaternion')

# ---------------------------------------------------------------- what they carry
def shade(n, c, rough, metal, glow=0):
    m = bpy.data.materials.new(n); m.use_nodes = True; s = m.node_tree.nodes['Principled BSDF']; s.inputs['Base Color'].default_value = (*c, 1); s.inputs['Roughness'].default_value = rough; s.inputs['Metallic'].default_value = metal
    m.diffuse_color = (*c, 1); return m
def held(bone, build):
    bm = bmesh.new(); build(bm); m = bpy.data.meshes.new('gear'); bm.to_mesh(m); bm.free(); o = bpy.data.objects.new('gear', m); sc.collection.objects.link(o)
    m.materials.append(shade('p_gear', (.045, .05, .06), .38, .85)); m.materials.append(shade('led', (1, .1, .05), .4, 0)); return o
def bar(bm, a, b, wide, high=None, mat=0, roll=None, n=0, taper=1.):
    """A box (n=0) or a rod with n sides from a to b."""
    a, b = Vector(a), Vector(b); d = b - a; q = d.to_track_quat('Z', 'Y').to_matrix() if roll is None else roll
    high = high or wide; ring = []
    if n: pts = [(math.cos(2 * math.pi * i / n) * wide, math.sin(2 * math.pi * i / n) * wide) for i in range(n)]
    else: c = min(wide, high) * .16; pts = [(wide - c, high), (-wide + c, high), (-wide, high - c), (-wide, -high + c), (-wide + c, -high), (wide - c, -high), (wide, -high + c), (wide, high - c)]
    for p, k in ((a, 1), (b, taper)): ring.append([bm.verts.new(p + q @ Vector((u * k, v * k, 0))) for u, v in pts])
    m = len(pts); fs = [bm.faces.new((ring[0][i], ring[0][(i + 1) % m], ring[1][(i + 1) % m], ring[1][i])) for i in range(m)] + [bm.faces.new(ring[0][::-1]), bm.faces.new(ring[1])]
    for f in fs: f.material_index = mat; f.smooth = bool(n)
parts, points = [body], {}
if NAME == 'sniper':
    # Drawn in the pose he aims in, then put into his right hand.
    wear('aim'); sc.frame_set(20); bpy.context.view_layer.update()
    r, l, eye = pb['hand_r'].matrix.copy(), pb['hand_l'].matrix.translation.copy(), pb['head'].matrix.translation.copy()
    grip = Vector((r @ Vector((0, 0, 0)))); palm = (pb['middle_01_r'].matrix.translation + grip) / 2; lp = (pb['middle_01_l'].matrix.translation + l) / 2
    print('HOLD', [round(v, 3) for v in palm], [round(v, 3) for v in lp], [round(v, 3) for v in eye])
    # along: which way the rifle points, through both hands but level
    along = Vector((lp.x - palm.x, lp.y - palm.y, (lp.z - palm.z))); along.z *= .35; along.normalize()
    side = along.cross(Vector((0, 0, 1))).normalized(); high = side.cross(along).normalized(); at0 = palm + high * .045
    roll = Matrix((side, high, along)).transposed()
    p = lambda f, u=0., s=0.: at0 + along * f + high * u + side * s
    def rifle(bm):
        b = lambda a, c, wd, hi, mat=0, t=1.: bar(bm, a, c, wd, hi, mat, roll, 0, t)
        b(p(-.06), p(.30), .022, .036); b(p(.30), p(.66), .019, .026, 0, .8); b(p(-.06, .004), p(-.30, -.012), .016, .024, 0, 1.3); b(p(-.30, -.02), p(-.335, -.02), .018, .062)   # body, fore-end, stock, butt
        b(p(-.12, .038), p(-.26, .036), .013, .012)                                                                            # cheek piece
        bar(bm, p(.66), p(1.12), .0115, n=8); bar(bm, p(1.12), p(1.22), .021, n=8); b(p(.70, .0), p(1.08, .0), .017, .0045)      # barrel, brake, heat rails
        b(p(.02, -.03), p(.0, -.115), .013, .018); b(p(.12, -.035), p(.135, -.125), .013, .032)                                 # grip, magazine
        bar(bm, p(.0, .088), p(.25, .088), .021, n=10); bar(bm, p(.25, .088), p(.31, .088), .021, n=10, taper=1.45); bar(bm, p(-.05, .088), p(.0, .088), .025, n=10)   # the sight
        b(p(.05, .045), p(.07, .045), .008, .028); b(p(.20, .045), p(.22, .045), .008, .028)
        for s in (-1, 1): b(p(.10, .012, s * .0225), p(.62, .010, s * .0205), .0012, .004, 1); bar(bm, p(.50, -.02, s * .018), p(.34, -.028, s * .034), .006, n=6)            # lit seams, folded legs
        bar(bm, p(.311, .088), p(.314, .088), .027, n=10, mat=1)
    gear = held('hand_r', rifle); inv = pb['hand_r'].matrix.inverted(); home = Matrix.Translation(Vector(H['hand_r'])) @ rest['hand_r'].to_3x3().to_4x4()
    gear.data.transform(home @ inv); points['muzzle'] = ('hand_r', home @ inv @ p(1.24)); points['aura'] = ('hand_r', home @ inv @ p(.32, .088)); hold = 'hand_r'
if NAME == 'blade':
    grip, tip = (empty[k][1].translation - Vector(P0['hand_r']) for k in ('hilt', 'tip')); base = Vector(H['hand_r']); d = (tip - grip).normalized(); g = base + Vector(P0['middle_01_r'] - P0['hand_r']) * hand['r'] * .72
    flat = d.cross(Vector((1, 0, 0))).normalized(); wide = d.cross(flat); roll = Matrix((flat, wide, d)).transposed()
    def sword(bm):
        bar(bm, g - d * .15, g + d * .12, .012, .017, 0, roll); bar(bm, g + d * .12, g + d * .133, .030, .038, 0, roll)
        pre = None; N = 9
        for i in range(N + 1):                       # a little curve, one edge, a slanted point
            u = i / N; c = g + d * (.133 + .78 * u) + wide * (.05 * (u * u - u)); h = .017 * (1 - .25 * u) * (1 if i < N else .12); back = c - wide * h + wide * (0 if i < N else h * 1.8)
            ring = [bm.verts.new(back - flat * .0035), bm.verts.new(back + flat * .0035), bm.verts.new(c + wide * h)]
            if pre:
                for a in range(3): f = bm.faces.new((pre[a], pre[(a + 1) % 3], ring[(a + 1) % 3], ring[a])); f.material_index = 0
            pre = ring
        for k in range(5): bar(bm, g + d * (-.12 + .05 * k), g + d * (-.105 + .05 * k), .0135, .0185, 1 if k % 2 else 0, roll)
    gear = held('hand_r', sword); hold = 'hand_r'; points = {'hilt': ('hand_r', g + d * .13), 'tip': ('hand_r', g + d * .93), 'aura': ('head', Vector(H['head']) + Vector((0, -.12, .1)))}
if NAME in ('breaker', 'husk'): gear = None
if NAME == 'breaker':
    to_rest = lambda p, n: Vector(H[n] + (V(*p) - J[n]) @ Q[n]); points = {'muzzle': ('lowerarm_r', to_rest((-.628, -.45, 1.17), 'lowerarm_r')), 'aura': ('head', Vector(H['head']) + Vector((0, -.15, .05)))}
if NAME == 'husk': points = {'aura': ('head', Vector(H['head']) + Vector((0, -.17, .08))), 'hilt': ('hand_r', Vector(H['hand_r'])), 'tip': ('hand_r', Vector(H['hand_r']) + Vector(unit(P0['middle_03_r'] - P0['hand_r'])) * .3)}
if gear: g = gear.vertex_groups.new(name=hold); g.add(range(len(gear.data.vertices)), 1, 'REPLACE'); parts.append(gear)
if gear:
    uv = gear.data.uv_layers.new(name=me.uv_layers[0].name)
    bpy.ops.object.select_all(action='DESELECT')
    for o in parts: o.select_set(True)
    bpy.context.view_layer.objects.active = body; bpy.ops.object.join()
body.name = body.data.name = NAME + '_body'; body.parent = rig; body.matrix_world = Matrix(); mod = body.modifiers.new('a', 'ARMATURE'); mod.object = rig
rig.data.pose_position = 'REST'; bpy.context.view_layer.update()
for n, (bone, p) in points.items():
    o = bpy.data.objects.new(f'{NAME}_{n}', None); sc.collection.objects.link(o); o.parent = rig; o.parent_type = 'BONE'; o.parent_bone = bone; bpy.context.view_layer.update(); o.matrix_world = Matrix.Translation(p)
rig.data.pose_position = 'POSE'
# paint travels as separate files
for m in body.data.materials:
    if m.name.startswith('p_body'):
        for n in [n for n in m.node_tree.nodes if n.type == 'TEX_IMAGE']: base = n.image
if PICS:
    sc.render.engine = 'BLENDER_WORKBENCH'; sc.display.shading.color_type = 'TEXTURE'; sc.display.shading.light = 'STUDIO'; sc.render.resolution_x, sc.render.resolution_y = 420, 520
    cam = bpy.data.objects.new('c', bpy.data.cameras.new('c')); sc.collection.objects.link(cam); sc.camera = cam; cam.data.type = 'ORTHO'; cam.data.ortho_scale = 2.7 if NAME != 'breaker' else 3.
    for clip, u in [(c, u) for c, u in dict(sniper=[('aim', .2), ('patrol', .3), ('sprint', .3), ('crouchAim', .3), ('die1', .95)], breaker=[('aim', .2), ('patrol', .1), ('patrol', .6), ('jog', .3), ('die1', .95)], blade=[('ready', .2), ('sprint', .3), ('slashA', .45), ('lunge', .5), ('die1', .95)], husk=[('idle', .2), ('sprint', .3), ('slashA', .45), ('lunge', .5), ('die1', .95)])[NAME]]:
        a = wear(clip); sc.frame_set(int(a.frame_range[0] + u * (a.frame_range[1] - a.frame_range[0])))
        for k, r in enumerate((math.radians(25), math.radians(95))):
            cam.location = (math.sin(r) * 5, -math.cos(r) * 5, 1.05); cam.rotation_euler = (math.pi / 2, 0, r); sc.render.filepath = f'{PICS}/{NAME}_{clip}_{u}_{k}.png'; bpy.ops.render.render(write_still=True)
    bpy.data.objects.remove(cam)
for m in body.data.materials:
    if m.name.startswith('p_body'):
        for n in [n for n in m.node_tree.nodes if n.type == 'TEX_IMAGE']: m.node_tree.nodes.remove(n)
        m.name = 'p_body'
bpy.ops.export_scene.gltf(filepath=OUT, export_format='GLB', export_animation_mode='ACTIONS', export_force_sampling=True, export_image_format='NONE', export_materials='EXPORT', export_normals=True, export_yup=True, export_optimize_animation_size=True)
print('MADE', NAME, len(body.data.polygons), 'tris', len(body.data.materials), 'materials')

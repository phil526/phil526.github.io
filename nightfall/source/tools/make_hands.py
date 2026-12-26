# The hunter's bare left hand and forearm, for when he has no gun: the tank, the guard, the blows.
# Unlike the hand in make_viewmodel.py, which is modelled round a grip, this one has joints: the glove
# bends with the MakeHuman weights and every plate, hinge and finger cap rides on the bone it covers.
# Game space, wrist at the origin: fingers along -z, back of the hand up (+y), thumb to the right (+x).
# Writes tools/raw/hands/{hands.glb, hands_*.png} and models/hands.json (the finger poses as turns per joint).
# Run: /tmp/bvenv/bin/python tools/make_hands.py --size 1536 [--look pose,pose] [--bake], then tools/pack_hands.sh
import sys, os, math, json, random
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
_argv = sys.argv; sys.argv = sys.argv[:1]
import make_people as mp
sys.argv = _argv
import make_viewmodel as vm
from make_viewmodel import V, add, bevel, rod, bmesh, bpy, Matrix, Quaternion, SC, MAT, GROW, rot, fingers, smooth
vm.mp = mp
P = 'hand'
FINGERS = ('index', 'middle', 'ring', 'pinky')
H = vm.Hand(); W0 = H.J['hand_l']; I = np.eye(3)
# metal for what the glove leaves bare
FRAME = np.array([H.across, -H.palm, -H.fwd])            # rows: new x, y, z out of the body's axes
assert np.linalg.det(FRAME) > .99, 'mirrored'
def put(p): return V(GROW * (FRAME @ (np.array(p) - W0)))
BONES = ['arm', 'wrist'] + [f'{f}_{j}' for f in ('thumb',) + FINGERS for j in (1, 2, 3)]
def src(b): f, j = b.split('_'); return f'{f}_0{j}_l'

# ---- poses: a turn for every joint, in the hand's own resting frame
def tell(bend, thumb, spread=0.0):
    """like Hand.bones, but the turn of each joint alone"""
    out = {}
    for k, fn in enumerate(FINGERS):
        a = bend[fn]
        for j in range(3):
            b = f'{fn}_0{j+1}_l'; o = H.J[b]; e = H.J.get(f'{fn}_0{j+2}_l', H.T.get(b)); d = e - o; d /= np.linalg.norm(d)
            r = rot(np.cross(d, H.palm), a[j])
            if j == 0: r = r @ rot(H.palm, spread * (k - 1.4) + (a[3] if len(a) > 3 else 0))
            out[f'{fn}_{j+1}'] = FRAME @ r @ FRAME.T
    fr = np.array([H.fwd, H.across, H.palm])
    for j in range(3):
        r = np.eye(3)
        for ax, an in thumb[j]: r = rot(np.array(ax) @ fr, an) @ r
        out[f'thumb_{j+1}'] = FRAME @ r @ FRAME.T
    return out
def chain(turns, fn, tip=None):
    """where the joints of one finger end up, in the new frame"""
    R, t = np.eye(3), np.zeros(3); pts = []
    for j in (1, 2, 3):
        b = f'{fn}_0{j}_l'; o = np.array(put(H.J[b])); r = turns[f'{fn}_{j}']; pts.append(R @ o + t); t = R @ (o - r @ o) + t; R = R @ r
    pts.append(R @ np.array(put(H.T[f'{fn}_03_l'])) + t); return pts, R
def close_thumb(bend, goal, mid):
    """small random steps until the thumb lies across the fingers: tip at goal, its last joint at mid"""
    rnd = random.Random(5); goal, mid = np.array(goal), np.array(mid)
    def make(q): return [[((0, 0, 1), q[0]), ((1, 0, 0), q[1]), ((0, 1, 0), q[2])], [((0, 0, 1), q[3]), ((0, 1, 0), q[4])], [((0, 0, 1), q[5]), ((0, 1, 0), q[6])]]
    def cost(q):
        pts, _ = chain(tell(bend, make(q), -.085), 'thumb'); return np.linalg.norm(pts[3] - goal) + .8 * np.linalg.norm(pts[2] - mid) + .0016 * sum(x * x for x in q)
    best = [0.0] * 7; bc = cost(best)
    for k in range(5000):
        s = .5 * (1 - k / 5000) + .01; q = [min(1.3, max(-1.3, x + rnd.gauss(0, s) * (rnd.random() < .5))) for x in best]; c = cost(q)
        if c < bc: best, bc = q, c
    print('thumb off by', round(bc, 4), [round(x, 2) for x in best]); return make(best)
FLAT = [[((0, 0, 1), .0)], [], []]
def poses():
    # a fist: knuckles square, fingertips tucked into the palm, thumb folded over the first two fingers
    curl = dict(index=(1.24, 1.62, 1.02), middle=(1.30, 1.64, 1.02), ring=(1.36, 1.62, 1.00), pinky=(1.40, 1.58, .98))
    t = tell(curl, FLAT, -.085); a, _ = chain(t, 'index'); b, _ = chain(t, 'middle')
    down = V((a[1] - a[0])).normalized(); out = V((0, 0, -1)); out = (out - down * out.dot(down)).normalized()
    # the outside of the middle bones faces the wrist side of the palm: the thumb presses on it there
    face = V(np.cross(np.array(a[2] - a[1]), np.array((1., 0, 0)))).normalized(); face = face if face.y < 0 else -face
    m1, m2 = (V(a[1]) + V(a[2])) / 2, (V(b[1]) + V(b[2])) / 2
    thumb = close_thumb(curl, m2 + face * .0205 + V((.002, 0, .004)), m1 + face * .0215 + V((.016, 0, .004)))
    out = dict(fist=tell(curl, thumb, -.085),
        open=tell(dict(index=(-.10, .10, .06), middle=(-.10, .08, .05), ring=(-.08, .10, .06), pinky=(-.06, .14, .08)), [[((0, 0, 1), -.10)], [], []], .07),
        loose=tell(dict(index=(.20, .34, .22), middle=(.28, .42, .26), ring=(.34, .48, .30), pinky=(.38, .50, .30)), [[((0, 0, 1), .10)], [((0, 0, 1), .10)], [((0, 0, 1), .10)]], .02),
        flat=tell(dict(index=(-.22, .02, .0), middle=(-.22, .0, .0), ring=(-.20, .02, .0), pinky=(-.18, .06, .0)), [[((0, 0, 1), -.28)], [], []], .13))
    return out

# ---- the hand itself
def tie(ob, bone):
    g = ob.vertex_groups.new(name=bone); g.add(range(len(ob.data.vertices)), 1.0, 'REPLACE'); return ob
def flesh():
    ids = sorted({i for f in H.faces for i in f}); at = {i: k for k, i in enumerate(ids)}
    def tip(i): return sum((int(b[-3]) if b[:5] != 'thumb' else (0, 0, 1.2, 3)[int(b[-3])]) * v for b, v in mp.VW[i].items() if b[:-5] in FINGERS + ('thumb',))
    bare = {i: tip(i) for i in ids}
    for layer, mat, push in (('skin', 'alloy', 0.0), ('glove', 'glove', .0021)):
        bm = bmesh.new(); vs = []
        for i in ids:
            p = H.P[i]; back = -(p - W0) @ H.fwd
            if back > -.012: k = smooth(-.012, .012, back); c = W0 - H.fwd * min(back, .022); p = c + (p - W0 + H.fwd * back) * (1 - .30 * k)
            vs.append(bm.verts.new(put(p)))
        for f in H.faces:
            try: bm.faces.new([vs[at[i]] for i in f])
            except ValueError: pass
        bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.normal_update()
        for v, n in zip(vs, [v.normal.copy() for v in vs]): v.co += n * push
        me = bpy.data.meshes.new(P); bm.to_mesh(me); bm.free(); ob = bpy.data.objects.new(P, me); SC.collection.objects.link(ob); me.materials.append(MAT[mat])
        for b in BONES: ob.vertex_groups.new(name=b)
        for k, i in enumerate(ids):
            w = {}
            for b, x in mp.VW[i].items():
                n = f'{b[:-5]}_{b[-3]}' if b[:-5] in FINGERS + ('thumb',) else 'wrist'; w[n] = w.get(n, 0) + x
            s = sum(w.values())
            for n, x in w.items(): ob.vertex_groups[n].add([k], x / s, 'REPLACE')
        bm = bmesh.new(); bm.from_mesh(me); bm.faces.ensure_lookup_table(); bm.verts.index_update()
        dead = [f for f in bm.faces if (lambda m: (layer == 'skin' and m < 1.35) or (layer == 'glove' and m > 1.72))(sum(bare[ids[v.index]] for v in f.verts) / len(f.verts))]
        bmesh.ops.delete(bm, geom=dead, context='FACES'); bm.to_mesh(me); bm.free()
        md = ob.modifiers.new('sub', 'SUBSURF'); md.levels = md.render_levels = 1
        for p in me.polygons: p.use_smooth = True
        vm.PARTS.setdefault(P, []).append(ob)
def slab(bone, p, q, up, w, h, l, mat, lift, taper=.72):
    p, q = V(p), V(q); c = (p + q) / 2; z = (q - p).normalized(); y = V(up); y = (y - z * y.dot(z)).normalized(); x = y.cross(z); M = Matrix((x, y, z)).transposed().to_4x4()
    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1.0); bm.transform(Matrix.Diagonal((w, h, l, 1)))
    for v in bm.verts:
        if v.co.y > 0: v.co.x *= taper; v.co.z *= .84
    bm.transform(Matrix.Translation(c + y * lift) @ M); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); tie(add(P, bm, mat, mods=[bevel(.0015, 2, 20)]), bone)
def armour():
    J = lambda f, j: put(H.J[f'{f}_0{j}_l']) if j < 4 else put(H.T[f'{f}_03_l'])
    for f, w in (('index', .0192), ('middle', .0198), ('ring', .0187), ('pinky', .0165)):
        a, b, c, d = (J(f, j) for j in (1, 2, 3, 4)); hinge = V(FRAME @ np.cross(H.J[f'{f}_02_l'] - H.J[f'{f}_01_l'], H.palm)).normalized()
        def up(p, q): z = (q - p).normalized(); u = hinge.cross(z); return u if u.y > 0 else -u
        u1, u2, u3 = up(a, b), up(b, c), up(c, d)
        slab(f'{f}_1', a + (b - a) * .20, a + (b - a) * .84, u1, w, .0068, .62 * (b - a).length, 'armour', .0108)
        slab(f'{f}_1', a - (b - a) * .16, a + (b - a) * .13, u1 + V((0, 1, 0)), w * 1.10, .0100, .0180, 'armour2', .0128)     # the knuckle he hits with
        slab(f'{f}_2', b + (c - b) * .16, c - (c - b) * .16, u2, w * .92, .0058, .74 * (c - b).length, 'armour', .0092)
        slab(f'{f}_3', c + (d - c) * .14, d - (d - c) * .08, u3, w * .80, .0050, .74 * (d - c).length, 'armour2', .0074)
        for p, bone, r in ((b, f'{f}_2', .0098), (c, f'{f}_3', .0084)):
            tie(add(P, rod(p - hinge * w * .50, p + hinge * w * .50, r, None, 20), 'edge', mods=[bevel(.0012)]), bone)
            for s in (-1, 1): tie(add(P, rod(p + hinge * s * w * .49, p + hinge * s * (w * .49 + .0016), r * .52, None, 14), 'armour2'), bone)
    m, h = J('middle', 1), V((0, 0, 0)); u = V((0, 1, 0))
    slab('wrist', h + (m - h) * .22, h + (m - h) * .76, u, .058, .0085, .056, 'armour2', .0180); slab('wrist', h + (m - h) * .32, h + (m - h) * .68, u, .034, .0060, .032, 'armour', .0238)
    slab('wrist', h + (m - h) * .46, h + (m - h) * .55, u, .021, .0016, .0036, 'cyan', .0270)
    # the palm: a contact plate, two pads on the heel of the hand and one under every finger
    pts = np.array([list(put(H.P[i])) for i in sorted({i for f in H.faces for i in f})]); d = V((0, -1, 0))
    def sole(x, z):      # the skin of the palm there: the three nearest points on its underside
        n = pts[pts[:, 1] < -.006]; n = n[np.argsort(np.hypot(n[:, 0] - x, n[:, 2] - z))[:3]]; return V((x, n[:, 1].min() - .0021, z))
    def pad(bone, x, z, w, l, hgt, mat, turn=0.0, taper=.78): c = sole(x, z); q = V((math.sin(turn), 0, -math.cos(turn))) * .01; slab(bone, c - q, c + q, d, w, hgt + .010, l, mat, hgt / 2 - .005, taper)
    x, z = (m.x + J('ring', 1).x) / 2, m.z * .50
    pad('wrist', x, z, .036, .034, .0030, 'armour2'); c = sole(x, z); tie(add(P, rod(c, c + d * .0044, .0110, .0104, 28), 'edge'), 'wrist'); tie(add(P, rod(c, c + d * .0052, .0074, .0072, 24), 'cyan'), 'wrist'); tie(add(P, rod(c, c + d * .0060, .0040, .0038, 20), 'armour2'), 'wrist')
    pad('wrist', -.021, -.030, .024, .034, .0030, 'armour', -.12); pad('thumb_1', .027, -.036, .024, .034, .0030, 'armour', .45)
    for f in FINGERS:
        a, b = J(f, 1), J(f, 2); q = a + (b - a) * .60; pad(f'{f}_1', q.x, q.z, .0150, .0150, .0016, 'armour2', math.atan2(b.x - a.x, a.z - b.z)); pad('wrist', a.x, a.z + .008, .0185, .0130, .0022, 'armour2', math.atan2(b.x - a.x, a.z - b.z))
    for f in FINGERS:      # tendon rods from the plate to each knuckle
        a = J(f, 1); s = h + (m - h) * .74 + V((a.x * .55, .0165, 0)); tie(add(P, rod(s, a + V((0, .0125, .008)), .0024, None, 10), 'edge', True), 'wrist')
    a, b, c = J('thumb', 2), J('thumb', 3), J('thumb', 4); z = (b - a).normalized(); ut = V(FRAME @ (-H.palm * .8 + H.across * .6)); ut = (ut - z * ut.dot(z)).normalized(); hg = ut.cross(z)
    slab('thumb_2', a + (b - a) * .14, a + (b - a) * .84, ut, .0190, .0064, .70 * (b - a).length, 'armour', .0112); slab('thumb_3', b + (c - b) * .18, c - (c - b) * .08, ut, .0170, .0054, .72 * (c - b).length, 'armour2', .0088)
    tie(add(P, rod(b - hg * .0098, b + hg * .0098, .0096, None, 20), 'edge', mods=[bevel(.0012)]), 'thumb_3')
    # the thumb side, which faces him in the guard: a plate on the root of the thumb, two on the edge of the hand
    r0, r1 = J('thumb', 1), a; w1 = (r1 - r0).normalized()
    out = lambda c, n: max((V(q) for q in pts if (V(q) - c - n * (V(q) - c).dot(n)).length < .010), key=lambda q: (q - c).dot(n), default=c + n * .015)
    side = V((.62, .78, 0)).normalized(); q = r0 + (r1 - r0) * .62; lift = (out(q, side) - q).dot(side); slab('thumb_1', q - w1 * .015, q + w1 * .013, side, .023, .0075, .030, 'armour', lift + .0022)
    e0, e1 = V((J('index', 1).x * .92, 0, -.030)), J('index', 1) + V((0, 0, .010)); n = V((.80, .60, 0)).normalized(); d1 = (e1 - e0).normalized()
    for t0, t1, w2, mt in ((.10, .52, .0170, 'armour2'), (.56, .96, .0185, 'armour')):
        p0, p1 = e0 + (e1 - e0) * t0, e0 + (e1 - e0) * t1; c = (p0 + p1) / 2; slab('wrist', p0, p1, n, w2, .0065, (p1 - p0).length, mt, (out(c, n) - c).dot(n) + .0020)
    # a ribbed ball in the cuff, so that the wrist can bend without showing a gap
    for r, z0, mat in ((.0300, .014, 'rubber'),):
        bm = bmesh.new(); bmesh.ops.create_uvsphere(bm, u_segments=36, v_segments=20, radius=r)
        for v in bm.verts: k = 1 + .035 * math.sin(v.co.z / r * 22); v.co = V((v.co.x * 1.04 * k, v.co.y * .88 * k, v.co.z + z0))
        tie(add(P, bm, mat, True), 'arm')
def arm():
    n = len(vm.PARTS[P]); vm.forearm(P, V((0, 0, .004)), V((0, -.004, .394)), V((0, 1, 0)), -1)
    for o in vm.PARTS[P][n:]: tie(o, 'arm')

def rig(obs):
    ad = bpy.data.armatures.new('bones'); ar = bpy.data.objects.new('bones', ad); SC.collection.objects.link(ar); bpy.context.view_layer.objects.active = ar; bpy.ops.object.mode_set(mode='EDIT')
    for b in BONES:
        e = ad.edit_bones.new(b)
        if b in ('arm', 'wrist'): e.head = V((0, 0, .2 if b == 'arm' else 0)); e.tail = e.head + V((0, 0, -.05)); e.parent = ad.edit_bones['arm'] if b == 'wrist' else None
        else:
            f, j = b.split('_'); e.head = put(H.J[src(b)]); e.tail = put(H.J[f'{f}_0{int(j)+1}_l']) if j != '3' else put(H.T[src(b)]); e.parent = ad.edit_bones['wrist' if j == '1' else f'{f}_{int(j)-1}']
    bpy.ops.object.mode_set(mode='OBJECT')
    for o in obs: o.modifiers.new('rig', 'ARMATURE').object = ar; o.parent = ar
    return ar
def strike(ar, turns, wrist=(0, 0, 0)):
    """puts the armature in one of the poses, for a look at it"""
    T_ = dict(turns, wrist=np.array(Matrix.Rotation(wrist[0], 3, 'X')))
    for pb in ar.pose.bones:
        r = T_.get(pb.name); pb.rotation_mode = 'QUATERNION'
        if r is None: pb.rotation_quaternion = (1, 0, 0, 0); continue
        L = pb.bone.matrix_local.to_3x3(); pb.rotation_quaternion = (L.inverted() @ Matrix(r) @ L).to_quaternion()
    bpy.context.view_layer.update()
def look(ar, P_, names):
    SC.render.engine = 'CYCLES'; SC.cycles.samples = 8; SC.cycles.use_denoising = True; SC.render.resolution_x, SC.render.resolution_y = 480, 400
    w = bpy.data.worlds.new('w'); SC.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (.5, .55, .6, 1)
    for loc, e in (((-.8, 1.1, .5), 16), ((1., .6, -.9), 18), ((-.6, -.9, -.4), 9)):
        l = bpy.data.objects.new('l', bpy.data.lights.new('l', 'AREA')); l.data.energy = e; l.data.size = .7; SC.collection.objects.link(l); l.location = loc; l.rotation_euler = (V((0, 0, -.05)) - V(loc)).to_track_quat('-Z', 'Y').to_euler()
    cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); SC.collection.objects.link(cam); SC.camera = cam; cam.data.clip_start = .01; SC.view_settings.view_transform = 'Standard'; cam.data.angle = math.radians(34)
    for n in names:
        strike(ar, P_[n])
        for v, p, up in (('back', (.0, .52, .0), (0, 0, -1)), ('palm', (0, -.52, 0), (0, 0, -1)), ('front', (.12, .10, -.60), (0, 1, 0)), ('thumb', (.52, .06, -.06), (0, 1, 0))):
            t = V((0, 0, -.06)); f = (V(p) - t).normalized(); r = V(up).cross(f).normalized(); cam.matrix_world = Matrix.Translation(p) @ Matrix((r, f.cross(r), f)).transposed().to_4x4()
            SC.render.filepath = f'/tmp/nf/hand_{n}_{v}.jpg'; SC.render.image_settings.file_format = 'JPEG'; bpy.ops.render.render(write_still=True)

if __name__ == '__main__':
    MAT['alloy'] = vm.surface('alloy', (.30, .33, .36), .27, .95, wear=.5, wearcol=(.7, .73, .76), radius=.0012, scratch=.6, grime=.5, tone=.14)
    pose = poses(); flesh(); armour(); arm(); obs = vm.finish()
    for o in obs: print(o.name, len(o.data.vertices), sum(len(p.vertices) - 2 for p in o.data.polygons), flush=True)
    with open(os.path.join(vm.ROOT, 'models', 'hands.json'), 'w') as f:
        q = lambda r: [round(x, 4) for x in (lambda q: (q.x, q.y, q.z, q.w))(Matrix(r).to_quaternion())]
        json.dump({n: {b: q(r) for b, r in t.items()} for n, t in pose.items()}, f, separators=(',', ':'))
    vm.RAW = os.path.join(vm.HERE, 'raw', 'hands'); os.makedirs(vm.RAW, exist_ok=True)
    if '--look' in sys.argv: look(rig(obs), pose, sys.argv[sys.argv.index('--look') + 1].split(','))
    if '--bake' in sys.argv:
        solid = [o for o in obs if o.name == P]; vm.bake('hands', solid); ar = rig(obs)
        for o in obs: m = bpy.data.materials.new(o.name); o.data.materials.clear(); o.data.materials.append(m)
        for o in bpy.data.objects: o.select_set(o in obs or o == ar); o.hide_render = False
        bpy.ops.export_scene.gltf(filepath=f'{vm.RAW}/hands.glb', export_format='GLB', use_selection=True, export_yup=False, export_materials='PLACEHOLDER', export_apply=False, export_animations=False, export_skins=True, export_influence_nb=4)

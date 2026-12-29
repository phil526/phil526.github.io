# FLOORFILLER: turn a free Tripo (TripoSG) character into a crowd body.
# The Tripo model is one textured, unrigged mesh in an A-pose. This:
#   1. imports the GLB, stands it on the floor facing the camera, scales it to the asked height
#   2. builds a MakeHuman body of the same build (make_people), swings its arms and legs to match the Tripo pose,
#      and uses that posed rig as the skeleton
#   3. decimates the Tripo mesh, splits it at UV seams, copies the skin weights from the posed MakeHuman body
#   4. bakes the same 7 dance clips as make_clubbers.py and writes crowd/tp.bin + tp.json (+ a 512 px texture)
# Run: /tmp/bvenv/bin/python tools/tripo_clubber.py <model.glb> <name> --gender female --ethnic black --height 1.68 [--like amara]
#      [--tris 6000] [--render] [--rebake]
import sys, os, math, json, struct, random
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
sys.path.insert(0, HERE)
args = sys.argv[1:]
sys.argv = [sys.argv[0]]
import bpy, bmesh
from mathutils import Vector, Matrix
from mathutils.bvhtree import BVHTree
import make_people as mp
import make_clubbers as mc

def opt(k, d=None):
    return args[args.index(k) + 1] if k in args else d

GLB, NAME = args[0], args[1]
GENDER = opt('--gender', 'female'); ETHNIC = opt('--ethnic', 'black')
HEIGHT = float(opt('--height', 1.7)); TRIS = int(opt('--tris', 6000))
LIKE = opt('--like', 'amara' if GENDER == 'female' else 'dion')
TEX = int(opt('--tex', 512))
OUT = os.path.join(ROOT, 'public', 'crowd')
DBG = '/tmp/ffc/tp'; os.makedirs(DBG, exist_ok=True)

def sel(objs, active=None):
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs: o.select_set(True)
    bpy.context.view_layer.objects.active = active or objs[0]

# ------------------------------------------------------------------ 1. the Tripo mesh
mp.reset()
mc.mp.EXACT_COLOUR = True
before = set(bpy.data.objects)
bpy.ops.import_scene.gltf(filepath=GLB)
meshes = [o for o in bpy.data.objects if o not in before and o.type == 'MESH']
for o in [o for o in bpy.data.objects if o not in before and o.type != 'MESH']:
    for c in o.children: c.matrix_world = c.matrix_world.copy()
sel(meshes)
if len(meshes) > 1: bpy.ops.object.join()
tp = bpy.context.view_layer.objects.active
tp.parent = None
if tp.data.shape_keys: tp.shape_key_clear()
bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
for o in [o for o in bpy.data.objects if o not in before and o is not tp]: bpy.data.objects.remove(o)
V = [v.co.copy() for v in tp.data.vertices]
lo = Vector((min(v.x for v in V), min(v.y for v in V), min(v.z for v in V)))
hi = Vector((max(v.x for v in V), max(v.y for v in V), max(v.z for v in V)))
print('tripo bbox', tuple(round(x, 3) for x in lo), tuple(round(x, 3) for x in hi), len(V), 'verts', flush=True)
k = HEIGHT / (hi.z - lo.z)
# centre on the feet/hips column (the lower half), not the bbox (hair or a raised arm would shift it)
low = [v for v in V if v.z < lo.z + (hi.z - lo.z) * 0.5]
cx = sum(v.x for v in low) / len(low); cy = sum(v.y for v in low) / len(low)
M = Matrix.Diagonal((k, k, k, 1.0)) @ Matrix.Translation((-cx, -cy, -lo.z))
tp.data.transform(M)
if '--flip' in args: tp.data.transform(Matrix.Rotation(math.pi, 4, 'Z'))
tp.data.update()

# the base colour texture
img = None
for m in tp.data.materials:
    if m and m.use_nodes:
        for n in m.node_tree.nodes:
            if n.type == 'TEX_IMAGE' and n.image: img = n.image; break
    if img: break
print('texture', img and (img.name, tuple(img.size)), flush=True)

# ------------------------------------------------------------------ 2. a MakeHuman skeleton in the same pose
spec = dict(mc.CAST[LIKE])
arm, mh, p = mp.build(NAME + '_mh', spec)
s = HEIGHT / p.top
arm.scale = (s, s, s)
sel([arm]); bpy.ops.object.transform_apply(scale=True)
mh.data.transform(Matrix.Diagonal((s, s, s, 1.0)))
mh.matrix_parent_inverse = Matrix.Identity(4)
bpy.context.view_layer.update()

TV = [v.co.copy() for v in tp.data.vertices]
def cluster_x(zlo, zhi, side):
    """the outermost vertex cluster on one side (x>0 = the character's left) in a height band"""
    pts = [v for v in TV if zlo <= v.z <= zhi and (v.x > 0) == (side > 0)]
    if not pts: return None
    xs = sorted(abs(v.x) for v in pts)
    bins = {}
    for x in xs: bins[int(x / 0.01)] = bins.get(int(x / 0.01), 0) + 1
    top = max(bins); b = top
    while b in bins: b -= 1         # walk inward over the outer cluster until the first empty bin
    cut = (b + 1) * 0.01
    out = [v for v in pts if abs(v.x) >= cut]
    return sum(out, Vector()) / len(out), cut, len(out)

def pb_head(bn): return arm.matrix_world @ arm.pose.bones[bn].head
def pb_tail(bn): return arm.matrix_world @ arm.pose.bones[bn].tail

def arm_tip(sx):
    """lowest point of the arm on one side: walk down 2 cm slices from chest height and keep the outer cluster while
    it is split from the body by an empty gap; returns (tip centroid, list of slice centroids)"""
    cents = []
    z = HEIGHT * 0.74
    while z > HEIGHT * 0.3:
        c = cluster_x(z - 0.01, z + 0.01, sx)
        ok = c and c[2] >= 3 and c[1] > 0.1
        if ok and cents and (abs(c[0].x - cents[-1].x) > 0.05 or abs(c[0].y - cents[-1].y) > 0.06): ok = False
        if ok: cents.append(c[0])
        elif len(cents) >= 4: break
        else: cents = []
        z -= 0.02
    return cents

for sd, sx in (('l', 1), ('r', -1)):
    bpy.context.view_layer.update()
    sh = pb_head('upperarm_' + sd)
    hm = (pb_head('hand_' + sd) + pb_tail('hand_' + sd)) / 2
    cents = arm_tip(sx)
    if len(cents) >= 4:
        tip = cents[-1]
        # the arm hangs straight in an A-pose: aim along the line through the slice centres (robust when the
        # hand merges into the hip and the walk stops early), from the shoulder
        n2 = len(cents) // 2
        a0 = sum(cents[:n2], Vector()) / n2; a1 = sum(cents[n2:], Vector()) / (len(cents) - n2)
        d = (a1 - a0).normalized()
        cur = (hm - sh).normalized()
        ax = cur.cross(d); ang = cur.angle(d)
        print(sd, 'arm tip', tuple(round(x, 3) for x in tip), len(cents), 'slices; arm', tuple(round(x, 3) for x in cur), '->', tuple(round(x, 3) for x in d), round(math.degrees(ang), 1), 'deg', flush=True)
        if ax.length > 1e-6: mp.turn(arm, 'upperarm_' + sd, ax, ang)
    else:
        print(sd, 'arm not separated from the body', len(cents), flush=True)
    # reach: ChatGPT / Tripo bodies often have longer arms than MakeHuman. If the MakeHuman hand stops short of the
    # Tripo fingertips, the fingers take their weights from the thigh and smear when the arm moves, so stretch the arm.
    bpy.context.view_layer.update()
    sh = pb_head('upperarm_' + sd); hm = (pb_head('hand_' + sd) + pb_tail('hand_' + sd)) / 2
    d = (hm - sh).normalized(); R = 0.07 * HEIGHT / 1.7
    # MakeHuman reach = farthest hand/finger vertex along the arm; Tripo reach = the arm tip found by the slice walk.
    # (A plain cylinder test also caught hip and thigh vertices, so it under-measured short MakeHuman arms.)
    FING = ('hand', 'thumb', 'index', 'middle', 'ring', 'pinky')
    hg = {g.index for g in mh.vertex_groups if g.name.endswith('_' + sd) and g.name.startswith(FING)}
    dg = bpy.context.evaluated_depsgraph_get(); em = mh.evaluated_get(dg).to_mesh()
    mreach = 0.0
    for v in em.vertices:
        if any(g.group in hg and g.weight > 0.5 for g in v.groups):
            mreach = max(mreach, ((mh.matrix_world @ v.co) - sh).dot(d))
    mh.evaluated_get(dg).to_mesh_clear()
    treach = (tip - sh).dot(d) if len(cents) >= 4 else 0.0
    if mreach > 0 and treach > 0:
        k = max(0.92, min(1.3, treach / mreach))
        print(sd, 'arm reach tripo', round(treach, 3), 'mh', round(mreach, 3), 'stretch', round(k, 3), flush=True)
        if abs(k - 1) > 0.02: arm.pose.bones['upperarm_' + sd].scale = (1.0, k, 1.0)
for sd, sx in (('l', 1), ('r', -1)):
    # feet: the cluster at ankle height on this side
    bpy.context.view_layer.update()
    hip = pb_head('thigh_' + sd); ank = pb_head('foot_' + sd)
    fp = [v for v in TV if v.z < 0.1 and (v.x > 0) == (sx > 0)]
    if fp:
        fx = sum(v.x for v in fp) / len(fp)
        tgt = Vector((fx, ank.y, ank.z))
        d = (tgt - hip).normalized()
        mp.set_dir(arm, 'thigh_' + sd, d); bpy.context.view_layer.update()
        mp.set_dir(arm, 'calf_' + sd, d); bpy.context.view_layer.update()
        print(sd, 'foot x', round(fx, 3), 'was', round(ank.x, 3), flush=True)
bpy.context.view_layer.update()

# bake that pose into the MakeHuman mesh and make it the rig's rest pose
sel([mh])
if mh.data.shape_keys: mh.shape_key_clear()
for md in mh.modifiers:
    if md.type == 'ARMATURE': bpy.ops.object.modifier_apply(modifier=md.name); break
sel([arm]); bpy.ops.object.mode_set(mode='POSE'); bpy.ops.pose.armature_apply(selected=False); bpy.ops.object.mode_set(mode='OBJECT')

# ------------------------------------------------------------------ 3. decimate, split at UV seams, copy weights
sel([tp])
# --rebake: dense models with a fragmented UV atlas (Higgsfield / Hunyuan 3D, ~300k verts) turn to mush when the
# decimated mesh keeps the old UVs, so the low mesh gets fresh UVs and its colour is baked from the full model
REBAKE = '--rebake' in args
if REBAKE:
    # the GLB arrives split at every UV seam: weld it first or the decimator tears the patches apart
    bm = bmesh.new(); bm.from_mesh(tp.data)
    bmesh.ops.remove_doubles(bm, verts=bm.verts[:], dist=0.0005)
    bm.to_mesh(tp.data); bm.free(); tp.data.update()
    print('welded to', len(tp.data.vertices), 'verts', flush=True)
    hi = tp.copy(); hi.data = tp.data.copy(); bpy.context.collection.objects.link(hi)
    if '--fsimp' in args:
        # many open shells and UV seams (OpenGame characters) stop Blender's decimator around 10k triangles and leave
        # spikes; a plain quadric simplifier on the welded positions reaches the budget cleanly (colour is rebaked)
        import numpy as np, fast_simplification
        tp.data.calc_loop_triangles()
        P = np.array([v.co[:] for v in tp.data.vertices], dtype=np.float32)
        F = np.array([t.vertices[:] for t in tp.data.loop_triangles], dtype=np.int64)
        for agg in (7, 10, 14, 20):
            P2, F2 = fast_simplification.simplify(P, F, target_reduction=1 - TRIS / len(F), agg=agg)
            if len(F2) <= TRIS * 1.1: break
            print('fast simplify stopped at', len(F2), 'with agg', agg, flush=True)
        me = bpy.data.meshes.new(NAME + '_lo'); me.from_pydata(P2.tolist(), [], F2.tolist()); me.update()
        old = tp.data; tp.data = me; tp.data.materials.append(old.materials[0] if old.materials else None)
        tp.data.uv_layers.new(name='UVMap')
        print('fast simplify', len(F), '->', len(F2), 'tris', flush=True)
nt = mp.tris(tp)
# collapse stops early on models made of many separate pieces (OpenGame characters: jacket, shirt, bag, eyes as
# their own shells), so go again on what's left, a few times at most
for _ in range(4):
    if nt <= TRIS * 1.08: break
    md = tp.modifiers.new('dec', 'DECIMATE'); md.ratio = TRIS / nt; md.use_collapse_triangulate = True
    bpy.ops.object.modifier_apply(modifier='dec'); nt2 = mp.tris(tp)
    print('decimated', nt, '->', nt2, flush=True)
    if nt2 > nt * 0.95: break
    nt = nt2
if REBAKE and img:
    sel([tp]); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT')
    bpy.ops.uv.smart_project(angle_limit=math.radians(70), island_margin=0.004)
    bpy.ops.object.mode_set(mode='OBJECT')
    BK = 1024
    bimg = bpy.data.images.new(NAME + '_bake', BK, BK)
    mt = bpy.data.materials.new(NAME + '_bk'); mt.use_nodes = True
    tn = mt.node_tree.nodes.new('ShaderNodeTexImage'); tn.image = bimg; mt.node_tree.nodes.active = tn
    tp.data.materials.clear(); tp.data.materials.append(mt)
    sc = bpy.context.scene; sc.render.engine = 'CYCLES'; sc.cycles.samples = 1; sc.cycles.device = 'CPU'
    bk = sc.render.bake; bk.target = 'IMAGE_TEXTURES'; bk.use_selected_to_active = True; bk.cage_extrusion = 0.02 * HEIGHT; bk.max_ray_distance = 0.05 * HEIGHT; bk.margin = 6
    sel([hi, tp], active=tp)
    bpy.ops.object.bake(type='DIFFUSE', pass_filter={'COLOR'})
    bimg.filepath_raw = os.path.join(DBG, NAME + '_bake.png'); bimg.file_format = 'PNG'; bimg.save()
    img = bpy.data.images.load(bimg.filepath_raw); tn.image = img
    bsdf = next((n for n in mt.node_tree.nodes if n.type == 'BSDF_PRINCIPLED'), None)
    if bsdf: mt.node_tree.links.new(tn.outputs['Color'], bsdf.inputs['Base Color'])
    bpy.data.objects.remove(hi)
    print('rebaked colour onto new UVs', BK, flush=True)
bm = bmesh.new(); bm.from_mesh(tp.data)
bmesh.ops.triangulate(bm, faces=bm.faces[:])
uvl = bm.loops.layers.uv.active
seam = []
# split every edge whose two faces disagree on UVs, so each vertex has one UV
seam = []
for e in bm.edges:
    if len(e.link_faces) != 2: continue
    f1, f2 = e.link_faces
    def uvs(f):
        return {l.vert.index: l[uvl].uv.copy() for l in f.loops}
    a, b = uvs(f1), uvs(f2)
    if any((a[v.index] - b[v.index]).length > 1e-5 for v in e.verts): seam.append(e)
bmesh.ops.split_edges(bm, edges=seam)
bm.to_mesh(tp.data); bm.free(); tp.data.update()
print('tripo mesh', len(tp.data.vertices), 'verts', mp.tris(tp), 'tris after seam split', flush=True)

# weights: nearest point on the posed MakeHuman body, then interpolate its corner weights
mh.data.calc_loop_triangles()
mverts = [v.co.copy() for v in mh.data.vertices]
mtris = [tuple(t.vertices) for t in mh.data.loop_triangles]
bvh = BVHTree.FromPolygons(mverts, mtris)
mvg = {g.index: g.name for g in mh.vertex_groups}
bmap = mc.bone_map(arm)
mw = []
for v in mh.data.vertices:
    acc = {}
    for g in v.groups:
        nm = mvg.get(g.group)
        if nm in bmap and g.weight > 0: acc[bmap[nm]] = acc.get(bmap[nm], 0) + g.weight
    mw.append(acc)
# fused hands: Tripo often joins the fingers to the hip or trouser surface with a few triangles. Those triangles
# span an arm bone and a leg bone and stretch into long strands when the arm moves, so cut them out.
def _dom_at(co):
    loc, nrm, ti, dist = bvh.find_nearest(co)
    best = max(mtris[ti], key=lambda i: -(mverts[i] - loc).length)
    return max(mw[best].items(), key=lambda kv: kv[1])[0] if mw[best] else -1
_BI = {n: i for i, n in enumerate(mc.BONES)}
_ARMG = {_BI[n + s] for n in ('lowerarm_', 'hand_') for s in 'lr'}
_LEGG = {_BI[n] for n in ('pelvis', 'spine_01', 'thigh_l', 'thigh_r', 'calf_l', 'calf_r')}
_g = [_dom_at(v.co) for v in tp.data.vertices]
bm = bmesh.new(); bm.from_mesh(tp.data); bm.verts.ensure_lookup_table()
bad = [f for f in bm.faces if any(_g[v.index] in _ARMG for v in f.verts) and any(_g[v.index] in _LEGG for v in f.verts)]
if bad:
    bmesh.ops.delete(bm, geom=bad, context='FACES_ONLY')
    loose = [v for v in bm.verts if not v.link_faces]
    bmesh.ops.delete(bm, geom=loose, context='VERTS')
    # bits of finger left hanging off the hip after the cut: drop small islands
    # (the mesh is split at UV seams, so vertices at the same spot count as joined)
    bm.verts.ensure_lookup_table(); bm.verts.index_update(); seen = set(); small = []
    at = {}
    for v in bm.verts: at.setdefault((round(v.co.x, 4), round(v.co.y, 4), round(v.co.z, 4)), []).append(v)
    for v0 in bm.verts:
        if v0.index in seen: continue
        comp = [v0]; seen.add(v0.index); i = 0
        while i < len(comp):
            cv = comp[i]
            nbrs = [e.other_vert(cv) for e in cv.link_edges] + at[(round(cv.co.x, 4), round(cv.co.y, 4), round(cv.co.z, 4))]
            for o in nbrs:
                if o.index not in seen: seen.add(o.index); comp.append(o)
            i += 1
        if len(comp) < 0.015 * len(bm.verts): small += comp
    if small: bmesh.ops.delete(bm, geom=small, context='VERTS')
    print('dropped', len(small), 'verts in small islands', flush=True)
    bm.to_mesh(tp.data); tp.data.update()
bm.free()
print('cut', len(bad), 'hand-to-hip faces', flush=True)

# hands: in an A-pose the fingers often touch the hips/trousers, and the nearest body surface there is the thigh, so
# the fingers stay behind when the arm lifts (long skin-coloured strands). Near each hand, prefer the arm surface
# unless it is clearly farther away than the body.
BONES_I = {n: i for i, n in enumerate(mc.BONES)}
ARMB = {sd: {BONES_I['lowerarm_' + sd], BONES_I['hand_' + sd]} for sd in ('l', 'r')}
def dom(vi): return max(mw[vi].items(), key=lambda kv: kv[1])[0] if mw[vi] else -1
hand_bvh, hand_tris, hand_seg = {}, {}, {}
for sd in ('l', 'r'):
    tl = [t for t in mtris if all(dom(i) in ARMB[sd] for i in t)]
    hand_tris[sd] = tl; hand_bvh[sd] = BVHTree.FromPolygons(mverts, tl) if tl else None
    w0 = pb_head('hand_' + sd); w1 = pb_tail('hand_' + sd)
    hand_seg[sd] = (w0, w0 + (w1 - w0) * 2.4)
HR = 0.08 * HEIGHT / 1.7
nhand = 0
tw = []
for v in tp.data.vertices:
    loc, nrm, ti, dist = bvh.find_nearest(v.co)
    tris_src = mtris
    sd = 'l' if v.co.x > 0 else 'r'
    if hand_bvh.get(sd):
        a0, a1 = hand_seg[sd]; ab = a1 - a0
        t = max(0.0, min(1.0, (v.co - a0).dot(ab) / max(1e-9, ab.length_squared)))
        if (v.co - (a0 + ab * t)).length < HR and dom(mtris[ti][0]) not in ARMB[sd]:
            l2, n2, t2, d2 = hand_bvh[sd].find_nearest(v.co)
            if l2 is not None and d2 < dist + 0.02:
                loc, ti, dist = l2, t2, d2; tris_src = hand_tris[sd]; nhand += 1
    a, b, c = tris_src[ti]
    pa, pb, pc = mverts[a], mverts[b], mverts[c]
    # barycentric
    v0, v1, v2 = pb - pa, pc - pa, loc - pa
    d00, d01, d11, d20, d21 = v0.dot(v0), v0.dot(v1), v1.dot(v1), v2.dot(v0), v2.dot(v1)
    den = d00 * d11 - d01 * d01 or 1e-9
    wb = (d11 * d20 - d01 * d21) / den; wc = (d00 * d21 - d01 * d20) / den; wa = 1 - wb - wc
    acc = {}
    for wi, vi in ((wa, a), (wb, b), (wc, c)):
        for bi, w in mw[vi].items(): acc[bi] = acc.get(bi, 0) + w * max(0.0, wi)
    tw.append(acc)
print('hand verts moved to the arm', nhand, 'hand segs', {k: (tuple(round(x,3) for x in a), tuple(round(x,3) for x in b)) for k,(a,b) in hand_seg.items()}, flush=True)
if '--dbg' in args:
    from collections import Counter
    for sd in ('l','r'):
        a0,a1=hand_seg[sd]; ab=a1-a0; cnt=Counter(); near=0
        for i,v in enumerate(tp.data.vertices):
            if (v.co.x>0)!=(sd=='l'): continue
            t=max(0.0,min(1.0,(v.co-a0).dot(ab)/ab.length_squared))
            if (v.co-(a0+ab*t)).length<HR:
                near+=1; acc=tw[i]; cnt[mc.BONES[max(acc,key=acc.get)] if acc else '-']+=1
        print(sd,'near hand',near,dict(cnt),flush=True)
    for sd in ('l','r'):
        hv=[mverts[i] for i in range(len(mverts)) if dom(i)==BONES_I['hand_'+sd]]
        if hv: print(sd,'MH hand verts',len(hv),'z range',round(min(v.z for v in hv),3),round(max(v.z for v in hv),3),'x',round(sum(v.x for v in hv)/len(hv),3),flush=True)
        print(sd,'bone hand head',tuple(round(x,3) for x in pb_head('hand_'+sd)),'lowerarm head',tuple(round(x,3) for x in pb_head('lowerarm_'+sd)),'upperarm head',tuple(round(x,3) for x in pb_head('upperarm_'+sd)),flush=True)
    zs=[v.co for v in tp.data.vertices if v.co.x>0.15 and v.co.z<HEIGHT*0.55]
    print('tripo lowest left-arm-ish pts', sorted([(round(c.z,3),round(c.x,3),round(c.y,3)) for c in zs])[:5], flush=True)
# smooth twice over mesh neighbours (seam-split twins are joined by position)
key = lambda co: (round(co.x, 4), round(co.y, 4), round(co.z, 4))
twins = {}
for v in tp.data.vertices: twins.setdefault(key(v.co), []).append(v.index)
nb = [set() for _ in tp.data.vertices]
for e in tp.data.edges:
    a, b = e.vertices; nb[a].add(b); nb[b].add(a)
for grp in twins.values():
    for i in grp: nb[i].update(j for j in grp if j != i)
for it in range(2):
    new = []
    for i, acc in enumerate(tw):
        out = {bi: w * 2 for bi, w in acc.items()}
        for j in nb[i]:
            for bi, w in tw[j].items(): out[bi] = out.get(bi, 0) + w / max(1, len(nb[i])) * 2
        new.append(out)
    tw = new

# ------------------------------------------------------------------ 4. export
tp.data.calc_loop_triangles()
uvd = tp.data.uv_layers.active.data if tp.data.uv_layers.active else None
from mathutils import Vector as _V
vuv = [_V((0, 0))] * len(tp.data.vertices)
for li, l in enumerate(tp.data.loops):
    if uvd: vuv[l.vertex_index] = uvd[li].uv.copy()
# texture -> small JPEG, and an average colour per vertex (the shader's skin test and the low tier use it)
px = None
if img:
    sm = img.copy(); sm.scale(TEX, TEX)
    # the per-vertex colour is the texture's local average (a 48 px copy), so the shader's texture/vertex ratio
    # carries clean detail instead of point-sample noise
    bl = img.copy(); bl.scale(48, 48)
    W, H = bl.size; px = list(bl.pixels[:])
    sm.filepath_raw = os.path.join(DBG, NAME + '.png'); sm.file_format = 'PNG'; sm.save()
def sample(uv):
    if not px: return (0.5, 0.5, 0.5)
    fx = min(W - 1.001, max(0, uv.x * W - 0.5)); fy = min(H - 1.001, max(0, uv.y * H - 0.5))
    x0, y0 = int(fx), int(fy); tx, ty = fx - x0, fy - y0
    out = [0.0, 0.0, 0.0]
    for (xx, yy, w) in ((x0, y0, (1 - tx) * (1 - ty)), (x0 + 1, y0, tx * (1 - ty)), (x0, y0 + 1, (1 - tx) * ty), (x0 + 1, y0 + 1, tx * ty)):
        o = (yy * W + xx) * 4
        for c in range(3): out[c] += px[o + c] * w
    return out
def srgb(x): x = max(0.0, x); return int(round(255 * (x * 12.92 if x <= 0.0031308 else 1.055 * x ** (1 / 2.4) - 0.055)))
# skin mask: the skin tone is read off the face (front of the head, below the hairline) and the forearms, then every
# vertex is scored by how close its full-resolution texture colour is to it
def sample_full(uv):
    x = min(FW - 1, max(0, int(uv.x * FW))); y = min(FH - 1, max(0, int(uv.y * FH)))
    o = (y * FW + x) * 4
    return fpx[o], fpx[o + 1], fpx[o + 2]
skin = [0] * len(tp.data.vertices)
if img:
    FW, FH = img.size; fpx = list(img.pixels[:])
    import colorsys
    def hsv(c): return colorsys.rgb_to_hsv(*[max(0.0, min(1.0, x)) ** (1 / 2.2) for x in c])
    ref = []
    for v in tp.data.vertices:
        c = v.co
        if (HEIGHT * 0.86 < c.z < HEIGHT * 0.92 and c.y < -0.03 and abs(c.x) < 0.04) or (HEIGHT * 0.5 < c.z < HEIGHT * 0.6 and abs(c.x) > 0.26):
            ref.append(hsv(sample_full(vuv[v.index])))
    ref.sort(key=lambda h: h[2])
    ref = ref[len(ref) // 5: len(ref) * 4 // 5] or ref
    rh = sum(h[0] for h in ref) / len(ref); rs = sum(h[1] for h in ref) / len(ref); rv = sum(h[2] for h in ref) / len(ref)
    print('skin ref hsv', round(rh, 3), round(rs, 3), round(rv, 3), len(ref), flush=True)
    for v in tp.data.vertices:
        acc = 0.0
        for du, dv in ((0, 0), (0.002, 0), (-0.002, 0), (0, 0.002), (0, -0.002)):
            uv = vuv[v.index]; h = hsv(sample_full(Vector((uv.x + du, uv.y + dv))))
            dh = min(abs(h[0] - rh), 1 - abs(h[0] - rh))
            d = math.sqrt((dh / 0.05) ** 2 + ((h[1] - rs) / 0.22) ** 2 + ((h[2] - rv) / (0.45 * rv + 0.05)) ** 2)
            acc += max(0.0, min(1.0, 1.6 - d))
        skin[v.index] = int(round(255 * acc / 5))
    print('skin verts', sum(1 for x in skin if x > 128), 'of', len(skin), flush=True)
pos, nrm, cols, si, sw, uvs = [], [], [], [], [], []
for v in tp.data.vertices:
    pos += mc.vt(v.co); nrm += mc.vt(v.normal)
    r, g, b = sample(vuv[v.index])   # image pixels are linear floats in Blender
    cols += [min(255, srgb(r)), min(255, srgb(g)), min(255, srgb(b))]
    uv = vuv[v.index]; uvs += [int(round(min(1, max(0, uv.x)) * 65535)), int(round(min(1, max(0, 1 - uv.y)) * 65535))]
    top = sorted(tw[v.index].items(), key=lambda kv: -kv[1])[:4] or [(0, 1.0)]
    tot = sum(w for _, w in top) or 1
    ws = [int(round(255 * w / tot)) for _, w in top]; ws[0] += 255 - sum(ws)
    idx = [i for i, _ in top]
    while len(idx) < 4: idx.append(0); ws.append(0)
    si += idx; sw += ws
tri = []
for t in tp.data.loop_triangles: tri += list(t.vertices)

# the dance clips, on the fitted rig
palms = {sd: mp.rest_palm(arm, sd) for sd in ('l', 'r')}
random.seed(hash(NAME) & 0xffff)
st = dict(amp=0.85 + 0.3 * random.random(), fist=random.random() < 0.5)
blob = bytearray()
def put(a, fmt):
    off = len(blob); blob.extend(struct.pack('<%d%s' % (len(a), fmt), *a))
    while len(blob) % 4: blob.append(0)
    return [off, len(a)]
ent = dict(name=NAME, gender=GENDER, ethnic=ETHNIC, verts=len(pos) // 3, tris=len(tri) // 3, height=HEIGHT, tex='tp/' + NAME + '.jpg',
           pos=put(pos, 'f'), nrm=put([int(max(-127, min(127, round(x * 127)))) for x in nrm], 'b'), col=put(cols, 'B'),
           si=put(si, 'B'), sw=put(sw, 'B'), uv=put(uvs, 'H'), skin=put(skin, 'B'), idx=put(tri, 'H'), clips={})
for cn, fn in mc.CLIPS:
    ent['clips'][cn] = put(mc.clip_mats(arm, st, palms, fn), 'f')
open(os.path.join(DBG, NAME + '.bin'), 'wb').write(blob)
json.dump(ent, open(os.path.join(DBG, NAME + '.json'), 'w'))
print('wrote', NAME, ent['verts'], 'verts', ent['tris'], 'tris', len(blob), 'bytes', flush=True)

if '--render' in args:
    # a quick check: the rig and mesh in rest pose and in two dance frames, side by side
    mt = bpy.data.materials.new('chk'); mt.use_nodes = True
    sc = bpy.context.scene; sc.render.engine = 'BLENDER_EEVEE_NEXT' if 'BLENDER_EEVEE_NEXT' in [e.identifier for e in bpy.types.RenderSettings.bl_rna.properties['engine'].enum_items] else 'CYCLES'
    if sc.render.engine == 'CYCLES': sc.cycles.samples = 16
    mh.hide_render = True
    for o in bpy.data.objects:
        if o.type == 'MESH' and o is not tp: o.hide_render = True
    pass
    tp.parent = arm
    for md in list(tp.modifiers): tp.modifiers.remove(md)
    for g in list(tp.vertex_groups): tp.vertex_groups.remove(g)
    groups = {bn: tp.vertex_groups.new(name=bn) for bn in mc.BONES}
    for v in tp.data.vertices:
        tot = sum(tw[v.index].values()) or 1
        for bi, w in tw[v.index].items(): groups[mc.BONES[bi]].add([v.index], w / tot, 'REPLACE')
    mo = tp.modifiers.new('arm', 'ARMATURE'); mo.object = arm
    cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); sc.collection.objects.link(cam); sc.camera = cam
    cam.location = (0, -4.2, 1.0); cam.rotation_euler = (math.radians(88), 0, 0); cam.data.lens = 40
    l = bpy.data.objects.new('l', bpy.data.lights.new('l', 'SUN')); l.data.energy = 3; sc.collection.objects.link(l); l.rotation_euler = (0.6, 0.2, 0.3)
    w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[1].default_value = 0.6
    sc.render.resolution_x, sc.render.resolution_y = 600, 900
    for tag, clip, fr in (('rest', None, 0), ('groove4', 'groove', 4), ('hands8', 'hands', 8), ('side', None, 0)):
        if clip: mp.apply_pose(arm, dict(mc.CLIPS)[clip](st, fr), palms)
        else:
            for pb in arm.pose.bones: pb.rotation_quaternion = (1, 0, 0, 0); pb.location = (0, 0, 0)
        if tag == 'side': cam.location = (4.2, 0, 1.0); cam.rotation_euler = (math.radians(88), 0, math.radians(90))
        sc.render.filepath = os.path.join(DBG, '%s_%s.png' % (NAME, tag)); bpy.ops.render.render(write_still=True)
    print('renders in', DBG)

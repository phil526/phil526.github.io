# Military troops for NIGHTFALL: four private-military soldier looks and the white combat android.
# Same base as the street people (tools/make_people.py): the CC0 MakeHuman base mesh with real
# proportions from the macro targets, the game_engine rig and its weights.
# Soldiers: urban camo uniforms grown out of the tight helper, a plate carrier with real thickness
# (pushed shell + side walls), pouches, kneepads, gloves, boots, helmets (NVG mount, rails, strobe),
# headsets, a gas mask for the heavy, a cap for the officer and a two-handed rifle on the right hand.
# Both arms reach the rifle with two-bone IK in every frame, so the support hand stays on the
# handguard whether they patrol, aim, sprint, kneel or strafe.
# Android: white armour plates with seams and grooves over a black undersuit, exposed joints, a black
# face plate with a red visor band, neck and side cabling, a lit chest core and spine, decals and an
# arm cannon on the right forearm.
# Clips (soldier): idle patrol aimWalk sprint aim crouchIdle crouchAim crouchWalk strafeL strafeR hit
# stunned die1 die2 signal.  (android): idle walk run aim slam hit stunned die1 die2 dormant.
# Output: tools/raw/troops/NAME.glb and its paint; tools/pack_troops.sh builds everyone and packs them into models/.
# Run: /tmp/bvenv/bin/python tools/make_troops.py --only NAME, or [--render names clip frames [--side] [--face]]
import sys, os, math, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from make_people import *          # bpy, bmesh, Vector, Matrix, Quaternion, MakeHuman data, Person, painting, poses
import make_people as mp
import soldier_detail as sd_
mp.EXACT_COLOUR = True

TF = OBJ_G['helper-tights']

_body0 = mp.body
def body_scaled(spec):
    """MakeHuman macros with an exact standing height ('tall', metres), scaled about the ground"""
    vs = _body0(spec)
    if spec.get('tall'):
        ymin = min(v[1] for v in vs); top = max(vs[i][1] for f in OBJ_G['body'] for i in f)
        k = spec['tall'] / ((top - ymin) * S)
        for v in vs: v[0] *= k; v[2] *= k; v[1] = ymin + (v[1] - ymin) * k
    return vs
mp.body = body_scaled

def edge_map(faces):
    m = {}
    for fi, f in enumerate(faces):
        for k in range(len(f)):
            m.setdefault(tuple(sorted((f[k], f[(k + 1) % len(f)]))), []).append(fi)
    return m
TF_EDGES = edge_map(TF)

def colof(col, c):
    return col(c) if callable(col) else (col, 0.0, 0.0)

def shell(p, layer, grp='helper-tights', edges=None, wallk=0.62):
    """layer: {face index: (colour or fn(centroid), push, glow, metal)}. Faces are pushed out along the
    normals; where two neighbouring faces sit at different depths a side wall closes the step, so vests,
    plates, grooves and seams have real thickness."""
    faces = OBJ_G[grp]; N = p.N[grp]
    for fi, (col, push, glow, metal) in layer.items():
        p.face(faces[fi], col, grp=grp, push=push, glow=glow, metal=metal)
    for (i, j), fl in (edges or TF_EDGES).items():
        if len(fl) != 2 or fl[0] not in layer or fl[1] not in layer: continue
        a, b = layer[fl[0]][1], layer[fl[1]][1]
        if abs(a - b) < 1e-5: continue
        hi = fl[0] if a > b else fl[1]; dlo, dhi = min(a, b), max(a, b)
        ni, nj = N.get(i, Vector()), N.get(j, Vector())
        vv = [p.vert(i, ni * dlo), p.vert(j, nj * dlo), p.vert(j, nj * dhi), p.vert(i, ni * dhi)]
        try: f = p.bm.faces.new(vv)
        except ValueError: continue
        f.normal_update()
        ch = p.centroid(faces[hi]); mid = (vv[0].co + vv[1].co) * 0.5
        if f.normal.dot(mid - ch) < 0: f.normal_flip()
        col, glow, metal = colof(layer[hi][0], ch)
        wc = scale(col, wallk) if not glow else col
        for l in f.loops: l[p.col] = wc; l[p.uv].uv = (glow * 0.5, metal)
        p.keep.update(vv)

def camo(tones, cell=0.034, seed=0):
    """blocky urban digital camouflage from hashed cells at two scales"""
    def h(ix, iy, iz, s): return (((ix * 73856093) ^ (iy * 19349663) ^ (iz * 83492791) ^ (s * 2654435761)) & 0xffff) / 65535.0
    cols = [hexcol(t) for t in tones]
    def fn(c):
        a = h(math.floor(c.x / cell), math.floor(c.y / cell), math.floor(c.z / cell), seed)
        b = h(math.floor(c.x / (cell * 2.7)), math.floor(c.y / (cell * 2.7)), math.floor(c.z / (cell * 2.7)), seed + 7)
        v = 0.6 * b + 0.4 * a
        return cols[0 if v < 0.34 else 1 if v < 0.58 else 2 if v < 0.8 else 3], 0.0, 0.0
    return fn

def surface(p, x, z, side='front', grp='helper-tights'):
    """y of the tights surface in front of (or behind) the torso at x, z"""
    best = None
    for f in OBJ_G[grp]:
        r, rs = freg(f)
        if r != 'torso': continue
        c = p.centroid(f)
        if abs(c.x - x) < 0.03 and abs(c.z - z) < 0.03:
            if best is None or (c.y < best if side == 'front' else c.y > best): best = c.y
    return best if best is not None else 0.0

# ------------------------------------------------------------------ shapes
def box(b): bmesh.ops.create_cube(b, size=1.0)
def cyl(seg=12, r1=0.5, r2=0.5, d=1.0, caps=True):
    return lambda b: bmesh.ops.create_cone(b, cap_ends=caps, segments=seg, radius1=r1, radius2=r2, depth=d)
def cap(rad, cut, u=20, v=12):
    def fn(b):
        bmesh.ops.create_uvsphere(b, u_segments=u, v_segments=v, radius=rad)
        bmesh.ops.delete(b, geom=[q for q in b.verts if q.co.z < cut], context='VERTS')
    return fn

def mpiece(p, fn, col, Mw, bone, glow=0.0, metal=0.0, weights=None, into=None):
    """a rigid part placed by a full world matrix"""
    b2 = bmesh.new(); fn(b2)
    m2 = bpy.data.meshes.new('g'); b2.to_mesh(m2); b2.free()
    o2 = bpy.data.objects.new('g', m2); bpy.context.scene.collection.objects.link(o2)
    o2.matrix_world = Mw
    ca = m2.color_attributes.new('Col', 'FLOAT_COLOR', 'CORNER')
    for d in ca.data: d.color = col
    uvl = m2.uv_layers.new(name='UVMap')
    for d in uvl.data: d.uv = (glow, metal)
    for bn, w in (weights or {bone: 1.0}).items():
        vg = o2.vertex_groups.new(name=bn); vg.add(list(range(len(m2.vertices))), w, 'REPLACE')
    (into if into is not None else p.gear).append(o2)
    return o2

def TRS(loc, rot3=None, scl=(1, 1, 1)):
    M = Matrix.Translation(Vector(loc))
    if rot3 is not None: M = M @ rot3.to_4x4()
    return M @ Matrix.Diagonal(Vector((scl[0], scl[1], scl[2], 1.0)))

CYL_Y = Matrix.Rotation(-math.pi / 2, 4, 'X')     # unit cone/cylinder along z -> along y

# ------------------------------------------------------------------ rifles (gun space: x right, y forward, z up; origin = grip)
GUNS = {
 'carbine': dict(butt=(0, -0.31, 0.05), fore=(0, 0.3, 0.05), muzzle=(0, 0.64, 0.078), parts=[
    ('box', (0, 0.06, 0.07), (0.044, 0.34, 0.068), 0x1d1f24, 0, .45, 0), ('box', (0, 0.07, 0.112), (0.026, 0.32, 0.014), 0x2c3036, 0, .5, 0),
    ('box', (0, 0.32, 0.068), (0.05, 0.22, 0.056), 0x262a30, 0, .35, 0), ('box', (0.026, 0.32, 0.068), (0.004, 0.18, 0.012), 0x0e0f11, 0, .2, 0),
    ('box', (-0.026, 0.32, 0.068), (0.004, 0.18, 0.012), 0x0e0f11, 0, .2, 0), ('cyl', (0, 0.5, 0.076), (0.018, 0.14, 0.018), 0x141518, 0, .7, 0),
    ('cyl', (0, 0.6, 0.076), (0.03, 0.07, 0.03), 0x1a1b1e, 0, .6, 0), ('box', (0, 0.1, -0.04), (0.028, 0.065, 0.13), 0x22252a, 0, .3, 0.22),
    ('box', (0, -0.005, -0.005), (0.03, 0.045, 0.1), 0x16171a, 0, .1, -0.32), ('box', (0, -0.19, 0.06), (0.036, 0.2, 0.05), 0x1d1f24, 0, .3, 0),
    ('box', (0, -0.3, 0.045), (0.042, 0.03, 0.11), 0x121315, 0, .1, 0), ('cyl', (0, 0.06, 0.142), (0.04, 0.11, 0.04), 0x2a2e34, 0, .5, 0),
    ('box', (0, 0.115, 0.142), (0.028, 0.004, 0.028), 0xff4a2a, 1, 0, 0), ('box', (0.023, 0.04, 0.055), (0.003, 0.16, 0.006), 0xff5a2a, 1, 0, 0),
    ('cyl', (-0.03, 0.38, 0.05), (0.022, 0.07, 0.022), 0x1a1b1e, 0, .5, 0), ('box', (0, 0.3, 0.015), (0.024, 0.03, 0.06), 0x16171a, 0, .1, 0)]),
 'lmg': dict(butt=(0, -0.34, 0.05), fore=(0, 0.33, 0.05), muzzle=(0, 0.86, 0.08), parts=[
    ('box', (0, 0.05, 0.075), (0.06, 0.4, 0.085), 0x1c1e22, 0, .45, 0), ('box', (0, 0.36, 0.075), (0.06, 0.24, 0.07), 0x262a30, 0, .35, 0),
    ('cyl', (0, 0.66, 0.08), (0.026, 0.36, 0.026), 0x121315, 0, .7, 0), ('cyl', (0, 0.83, 0.08), (0.036, 0.06, 0.036), 0x1a1b1e, 0, .6, 0),
    ('box', (0.0, 0.12, -0.03), (0.1, 0.12, 0.11), 0x2a2e26, 0, .2, 0), ('box', (0.051, 0.12, -0.03), (0.003, 0.1, 0.02), 0xffb03a, 1, 0, 0),
    ('box', (0, 0.0, -0.01), (0.032, 0.045, 0.1), 0x16171a, 0, .1, -0.32), ('box', (0, -0.2, 0.065), (0.045, 0.22, 0.07), 0x1d1f24, 0, .3, 0),
    ('box', (0, -0.33, 0.05), (0.05, 0.03, 0.12), 0x121315, 0, .1, 0), ('box', (0, 0.1, 0.14), (0.02, 0.18, 0.03), 0x2c3036, 0, .5, 0),
    ('cyl', (0, 0.07, 0.16), (0.042, 0.1, 0.042), 0x2a2e34, 0, .5, 0), ('box', (0, 0.12, 0.16), (0.03, 0.004, 0.03), 0xff4a2a, 1, 0, 0),
    ('cyl', (0.015, 0.62, 0.05), (0.012, 0.3, 0.012), 0x18191c, 0, .5, 0), ('cyl', (-0.015, 0.62, 0.05), (0.012, 0.3, 0.012), 0x18191c, 0, .5, 0),
    ('box', (0, 0.34, 0.012), (0.026, 0.034, 0.065), 0x16171a, 0, .1, 0)]),
 'smg': dict(butt=(0, -0.25, 0.05), fore=(0, 0.2, 0.045), muzzle=(0, 0.56, 0.07), parts=[
    ('box', (0, 0.05, 0.065), (0.042, 0.26, 0.066), 0x1f2226, 0, .45, 0), ('box', (0, 0.22, 0.065), (0.046, 0.12, 0.05), 0x262a30, 0, .35, 0),
    ('cyl', (0, 0.43, 0.07), (0.04, 0.26, 0.04), 0x141518, 0, .55, 0), ('box', (0, 0.08, -0.05), (0.026, 0.05, 0.15), 0x22252a, 0, .3, 0.12),
    ('box', (0, -0.005, -0.005), (0.03, 0.045, 0.1), 0x16171a, 0, .1, -0.32), ('box', (0, -0.15, 0.07), (0.02, 0.18, 0.02), 0x18191c, 0, .5, 0),
    ('box', (0, -0.24, 0.05), (0.04, 0.025, 0.09), 0x121315, 0, .1, 0), ('box', (0, 0.06, 0.12), (0.03, 0.07, 0.035), 0x2a2e34, 0, .5, 0),
    ('box', (0, 0.096, 0.122), (0.022, 0.004, 0.022), 0x6aff7a, 1, 0, 0), ('box', (0.022, 0.04, 0.05), (0.003, 0.12, 0.005), 0x6aff7a, 1, 0, 0)]),
 'compact': dict(butt=(0, -0.27, 0.05), fore=(0, 0.25, 0.05), muzzle=(0, 0.5, 0.076), parts=[
    ('box', (0, 0.06, 0.07), (0.042, 0.3, 0.064), 0x1f2125, 0, .45, 0), ('box', (0, 0.27, 0.068), (0.048, 0.14, 0.052), 0x2a2e34, 0, .35, 0),
    ('cyl', (0, 0.42, 0.076), (0.02, 0.12, 0.02), 0x141518, 0, .7, 0), ('box', (0, 0.1, -0.035), (0.026, 0.06, 0.11), 0x22252a, 0, .3, 0.2),
    ('box', (0, -0.005, -0.005), (0.03, 0.045, 0.1), 0x16171a, 0, .1, -0.32), ('box', (0, -0.17, 0.06), (0.034, 0.18, 0.05), 0x1d1f24, 0, .3, 0),
    ('box', (0, -0.265, 0.045), (0.04, 0.025, 0.1), 0x121315, 0, .1, 0), ('box', (0, 0.06, 0.122), (0.026, 0.08, 0.03), 0x2a2e34, 0, .5, 0),
    ('box', (0, 0.101, 0.124), (0.02, 0.004, 0.02), 0xffb43a, 1, 0, 0), ('box', (0.023, 0.05, 0.05), (0.003, 0.14, 0.005), 0xffb43a, 1, 0, 0)]),
}
def _recolour(parts, body, accent):
    out = []
    for prt in parts:
        prt = list(prt)
        if prt[4]: prt[3] = accent
        elif prt[3] in (0x262a30, 0x1d1f24, 0x2a2e34): prt[3] = body
        out.append(tuple(prt))
    return out
GUNS['acarbine'] = dict(GUNS['carbine'], parts=_recolour(GUNS['carbine']['parts'], 0xd6d9dd, 0xff2a1e))
GRIP_TILT = math.radians(24)

def hand_frames(arm, palms):
    """per hand: rest matrix, gun axes in hand space (right hand), palm-facing direction"""
    out = {}
    for sd in ('l', 'r'):
        bb = arm.data.bones['hand_' + sd]; R0 = bb.matrix_local.to_3x3()
        n_l = (R0.transposed() @ palms[sd]); h_l = Vector((0, 1, 0))
        n_l = (n_l - h_l * n_l.dot(h_l)).normalized()
        pf = -n_l                                    # fingers curl toward this side
        right = n_l; up0 = right.cross(h_l).normalized()
        f = h_l * math.cos(GRIP_TILT) + up0 * math.sin(GRIP_TILT)
        up = up0 * math.cos(GRIP_TILT) - h_l * math.sin(GRIP_TILT)
        G = Matrix((right, f, up)).transposed()      # columns: gun axes in hand space
        out[sd] = dict(ML=bb.matrix_local.copy(), R0=R0, pf=pf, h=h_l, G=G,
                       o=h_l * 0.072 + pf * 0.026, ol=h_l * 0.066 + pf * 0.044)
    return out

def gun_fittings(kind):
    """rail teeth, trigger guard, ejection port, bolt, mag ribs, vents and screws, sized to each gun"""
    G = GUNS[kind]; steel, black, pale = 0x3c4249, 0x0c0d0f, 0x8d9399; out = []; body = G['parts'][0]
    (bx, by, bz), (bw, bl, bh) = body[1], body[2]; top = bz + bh / 2; back, front = by - bl / 2, G['fore'][1] + .06
    n = int((front - back) / .021)
    for k in range(n): out.append(('box', (0, back + .012 + k * .021, top + .0175 if kind != 'lmg' else top + .003), (.022, .011, .007), steel, 0, .6, 0))
    for sx in (-1, 1):
        for k in range(5): out.append(('box', (sx * .0262, G['fore'][1] - .05 + k * .024, bz - .002), (.004, .013, .010), black, 0, .5, 0))
        for y in (back + .03, by + .02, by + bl * .4): out.append(('box', (sx * (bw / 2 + .0005), y, bz - .018), (.003, .008, .008), pale, 0, .8, 0))
    out += [('box', (bw / 2, by + .01, bz + .012), (.003, .062, .020), black, 0, .5, 0), ('box', (bw / 2 + .002, by + .004, bz + .013), (.003, .036, .012), pale, 0, .9, 0),
            ('box', (-bw / 2 - .006, by - .07, bz + .022), (.014, .016, .010), steel, 0, .7, 0), ('box', (0, .052, .005), (.010, .055, .004), black, 0, .6, 0), ('box', (0, .078, .018), (.010, .004, .028), black, 0, .6, 0),
            ('box', (0, .034, .018), (.006, .006, .022), pale, 0, .8, .3)]
    mag = min((q for q in G['parts'] if q[1][2] < 0 and q[1][1] > .05), key=lambda q: q[1][2]); (mx, my, mz), (mw, ml, mh) = mag[1], mag[2]
    for k in range(4): out.append(('box', (0, my + (.02 if mag[6] else 0) * (.5 - k / 3), mz + mh * (.28 - .19 * k)), (mw + .004, ml + .003, .006), black, 0, .35, mag[6]))
    out.append(('box', (0, G['butt'][1] - .002, G['butt'][2]), (.046, .012, .118), black, 0, .1, 0)); return out

def chamfered(s, c=0.0035):
    def fn(b):
        bmesh.ops.create_cube(b, size=1.0)
        for v in b.verts: v.co = Vector((v.co.x * s[0], v.co.y * s[1], v.co.z * s[2]))
        bmesh.ops.bevel(b, geom=b.edges[:], offset=min(c, min(s) * .25), segments=1, affect='EDGES')
    return fn

def build_gun(p, arm, palms, kind, into, name):
    hf = hand_frames(arm, palms)['r']; G = GUNS[kind]
    Rg = hf['R0'] @ hf['G']                          # gun axes in world at rest
    def at(q): return hf['ML'] @ (hf['o'] + hf['G'] @ Vector(q))
    for shape, c, s, col, glow, metal, tilt in G['parts'] + gun_fittings(kind):
        R = Rg @ Matrix.Rotation(tilt, 3, 'X')
        if shape == 'box' and min(s) > .02: M = TRS(at(c), R); fn = chamfered(s)
        elif shape == 'box': M = TRS(at(c), R, s); fn = box
        else: M = TRS(at(c), R) @ Matrix.Diagonal(Vector((s[0], s[1], s[2], 1))) @ CYL_Y; fn = cyl(10 if max(s[0], s[2]) > .012 else 6)
        mpiece(p, fn, hexcol(col), M, 'hand_r', glow=float(glow), metal=metal, into=into)
    return at(G['muzzle'])

# ------------------------------------------------------------------ IK and gun poses
def set_rot(arm, bn, R):
    pb = arm.pose.bones[bn]; bpy.context.view_layer.update()
    loc = pb.matrix.translation.copy(); N = R.to_4x4(); N.translation = loc; pb.matrix = N; pb.scale = (1, 1, 1)

def ik(arm, sd, target, pole):
    bpy.context.view_layer.update()
    pb = arm.pose.bones; bb = arm.data.bones
    S = pb['upperarm_' + sd].head.copy()
    a = (bb['lowerarm_' + sd].head_local - bb['upperarm_' + sd].head_local).length
    b = (bb['hand_' + sd].head_local - bb['lowerarm_' + sd].head_local).length
    d = target - S; L = max(abs(a - b) + 1e-3, min(a + b - 1e-3, d.length)); dn = d.normalized()
    ca = (a * a + L * L - b * b) / (2 * a * L); sa = math.sqrt(max(0.0, 1 - ca * ca))
    pp = (pole - dn * pole.dot(dn)).normalized()
    E = S + dn * (a * ca) + pp * (a * sa)
    set_dir(arm, 'upperarm_' + sd, E - S)
    bpy.context.view_layer.update()
    set_dir(arm, 'lowerarm_' + sd, (S + dn * L) - pb['lowerarm_' + sd].head)

def gun_axes(pitch, yaw, cant):
    f = Matrix.Rotation(math.radians(yaw), 3, 'Z') @ Matrix.Rotation(math.radians(-pitch), 3, 'X') @ Vector((0, -1, 0))
    right = f.cross(Vector((0, 0, 1))).normalized(); up = right.cross(f).normalized()
    if cant:
        q = Quaternion(f, math.radians(cant)); right = q @ right; up = q @ up
    return Matrix((right, f, up)).transposed()

def frame_from(h_l, pf_l, h_w, pf_w):
    pf_l = (pf_l - h_l * pf_l.dot(h_l)).normalized(); pf_w = (pf_w - h_w * pf_w.dot(h_w)).normalized()
    Bl = Matrix((h_l, pf_l, h_l.cross(pf_l))).transposed(); Bw = Matrix((h_w, pf_w, h_w.cross(pf_w))).transposed()
    return Bw @ Bl.transposed()

class TP(mp.Pose):
    def __init__(self):
        super().__init__(); self.gun = None; self.hand_r = None

def apply_troop(arm, P, palms, HF, gunkind):
    mp.apply_pose(arm, P, palms)
    g = P.gun
    if not g: return
    bpy.context.view_layer.update()
    G = GUNS[gunkind]; pb = arm.pose.bones
    Gw = gun_axes(g.get('pitch', 0), g.get('yaw', 0), g.get('cant', 0))
    if g.get('free'):
        # rifle follows the right hand as posed by the clip; support hand lets go
        curl(arm, 'r', 0.85, palm=palms['r']); return
    pocket = pb['upperarm_r'].head + Vector((0.07, -0.06, 0.035)) + Vector(g.get('drop', (0, 0, 0)))
    O = pocket - Gw @ Vector(G['butt'])
    hr = HF['r']; Hr = Gw @ hr['G'].transposed()
    ik(arm, 'r', O - Hr @ hr['o'], Vector((-0.55, 0.15, -1)))
    set_rot(arm, 'hand_r', Hr)
    if g.get('left', True):
        hl = HF['l']; fwd = Gw.col[1]; right = Gw.col[0]; up = Gw.col[2]
        T = O + Gw @ Vector(G['fore'])
        Hl = frame_from(hl['h'], hl['pf'], (right * 0.5 + fwd * 0.8 + up * 0.15).normalized(), (right * 0.45 + up * 0.9).normalized())
        ik(arm, 'l', T - Hl @ hl['ol'], Vector((0.7, 0.05, -1)))
        set_rot(arm, 'hand_l', Hl)
        curl(arm, 'l', 0.72, palm=palms['l'])
    curl(arm, 'r', 0.86, thumb=0.5, palm=palms['r'])

def bake2(arm, name, poses, step, palms, HF, gunkind, loop=True):
    act = bpy.data.actions.new(name); arm.animation_data_create(); arm.animation_data.action = act
    for pb in arm.pose.bones: pb.rotation_mode = 'QUATERNION'
    seq = poses + [poses[0]] if loop else poses
    for k, P in enumerate(seq):
        apply_troop(arm, P, palms, HF, gunkind)
        fr = 1 + k * step
        for pb in arm.pose.bones: pb.keyframe_insert('rotation_quaternion', frame=fr)
        arm.pose.bones['pelvis'].keyframe_insert('location', frame=fr)
    trk = arm.animation_data.nla_tracks.new(); trk.name = arm.name + '|' + name; trk.strips.new(name, 1, act); arm.animation_data.action = None
    for pb in arm.pose.bones: pb.rotation_quaternion = (1, 0, 0, 0); pb.location = (0, 0, 0)

# ------------------------------------------------------------------ soldier body language
def legs(P, sd, sx, hip, knee, ankle, spread=0.07, toe=0.1, lat=0.0):
    th, ca, ft = leg_dirs(hip, knee, ankle, sx, spread=spread, toe_out=toe)
    if lat:
        L = math.radians(lat); th = (th + Vector((math.sin(L), 0, 0))).normalized(); ca = (ca + Vector((math.sin(L) * 0.8, 0, 0))).normalized()
    P.d('thigh_' + sd, th); P.d('calf_' + sd, ca); P.d('foot_' + sd, ft)

def torso(P, lean=0.1, twist=0.0, breath=0.0, head=(0, 0), aim=False):
    P.d('spine_01', D(0, -0.05 - lean * 0.4, 1)); P.d('spine_02', D(0, -0.06 - lean * 0.6, 1))
    P.d('spine_03', D(0, -0.07 - lean * 0.75 - 0.012 * breath, 1))
    if twist: P.turns.append(('spine_02', (0, 0, 1), twist))
    P.d('neck_01', D(-0.05 if aim else 0, -0.18 - lean * 0.3 - (0.22 if aim else 0), 1))
    P.d('head', D(-0.2 if aim else 0.0, -0.1 + lean * 0.35 + head[1] - (0.12 if aim else 0), 1))
    if head[0]: P.turns.append(('head', (0, 0, 1), head[0]))
    P.d('clavicle_l', D(1, -0.06, -0.1)); P.d('clavicle_r', D(-1, -0.12 if aim else -0.04, -0.04 if aim else -0.1))

LOW = dict(pitch=-38, yaw=14, cant=-8, drop=(0, -0.01, -0.035))
AIM = dict(pitch=0, yaw=0, cant=0)
PORT = dict(pitch=38, yaw=62, cant=-35, drop=(0.02, -0.1, -0.3))

def soldier_clips(arm, st, palms, HF, gk):
    """real movement first (human_clips.py), then the reactions and kneeling poses drawn here"""
    from human_clips import Bench, human_clips
    P = TP(); stand_base(P, st, 0); P.gun = dict(LOW); apply_troop(arm, P, palms, HF, gk); bpy.context.view_layer.update()
    grips = {pb.name: pb.matrix_basis.to_quaternion() for pb in arm.pose.bones if pb.name.startswith(('index', 'middle', 'ring', 'pinky', 'thumb'))}
    human_clips(Bench(arm, palms, HF, GUNS[gk], grips, st))
    machine_clips(arm, st, palms, HF, gk, only=('crouchIdle', 'crouchAim', 'hit', 'stunned', 'signal'))

def machine_clips(arm, st, palms, HF, gk, only=None):
    B = lambda name, poses, step, loop=True: bake2(arm, name, poses, step, palms, HF, gk, loop) if not only or name in only else None
    # Standing about: weight on one hip then the other, shoulders tipped against it, eyes wandering.
    # w is where the weight sits (-1 right leg, 1 left leg); feet stay planted while the hips travel.
    def stand(P, w, breath, look=(0, 0), lean=0.07, twist=0.0):
        torso(P, lean, breath=breath, head=look, twist=twist)
        for sd, sx in (('l', 1), ('r', -1)):
            free = max(0, -w * sx)
            legs(P, sd, sx, 2 + 11 * free + 2 * sx, 4 + 22 * free, 2 + 4 * free, spread=0.105 + 0.04 * free, toe=0.16 + 0.2 * free, lat=-2.6 * w)
        P.hip = Vector((0.040 * w, 0, -0.012 - 0.008 * (1 - abs(w))))
        P.turns.append(('pelvis', (0, 1, 0), 0.075 * w)); P.turns.append(('spine_02', (0, 1, 0), -0.105 * w)); P.turns.append(('head', (0, 1, 0), 0.05 * w))
    sway = lambda t: math.tanh(2.4 * math.sin(t * 6.28))
    # idle: rifle low, looking about while he shifts his feet
    ps = []
    for k in range(10):
        t = k / 10; P = TP(); stand(P, sway(t), math.sin(t * 25.1), look=(0.55 * math.sin(t * 6.28 + 0.9) + 0.2 * math.sin(t * 12.56), 0.05 * math.sin(t * 12.56)), twist=0.10 * math.sin(t * 6.28 + 0.6))
        P.gun = dict(LOW, yaw=16 + 7 * math.sin(t * 6.28 + 0.6), pitch=-40 + 4 * math.sin(t * 12.56)); ps.append(P)
    B('idle', ps, 20)
    # radio: head tipped into the handset on his shoulder, then he drops the hand and looks round
    ps = []
    for k, a in enumerate((0, 0.8, 1, 1, 1, 1, 0.9, 0.35, 0, 0)):
        t = k / 10; P = TP(); stand(P, 0.85 - 0.35 * a, math.sin(t * 25.1), look=(0.42 * a - 0.55 * (1 - a) * math.sin(t * 6.28), 0.10 - 0.16 * a + 0.03 * math.sin(k * 2.1)), lean=0.05 + 0.06 * a)
        P.d('upperarm_l', D(0.62 - 0.02 * a, -0.10 - 0.42 * a, -0.95 + 0.28 * a)); P.d('lowerarm_l', D(0.05 - 0.68 * a, -0.55 + 0.52 * a, -0.75 + 1.65 * a)); P.d('hand_l', D(-0.55 * a, -0.5 + 0.5 * a, -0.8 + 1.7 * a)); P.grip['l'] = 0.35 + 0.35 * a
        P.gun = dict(LOW, left=False, pitch=-52, yaw=20); ps.append(P)
    B('radio', ps, 14)
    # rest: rifle hanging in one hand, the other thumb hooked in his vest, rolling a stiff neck
    ps = []
    for k in range(8):
        t = k / 8; n = math.sin(t * 6.28); P = TP(); stand(P, -0.9 + 0.25 * math.sin(t * 6.28), math.sin(t * 25.1), look=(0.30 * n, 0.12 * math.cos(t * 6.28)), lean=0.02, twist=0.06 * n)
        P.turns.append(('head', (0, 1, 0), 0.16 * math.cos(t * 6.28)))
        P.d('upperarm_l', D(0.72, 0.18, -0.85)); P.d('lowerarm_l', D(-0.62, -0.72, 0.02 + 0.05 * n)); P.d('hand_l', D(-0.9, -0.35, -0.2)); P.grip['l'] = 0.55
        P.gun = dict(LOW, left=False, pitch=-62, yaw=26, cant=-20, drop=(0, 0.0, -0.05)); ps.append(P)
    B('rest', ps, 18)
    # talk: explaining something with his free hand
    ps = []
    for k, (x, y, z) in enumerate(((0.1, -0.9, 0.05), (-0.25, -0.9, 0.35), (0.35, -0.85, 0.30), (0.05, -0.95, 0.10), (0.45, -0.7, 0.45), (0.0, -0.9, 0.0), (-0.2, -0.85, 0.42), (0.25, -0.95, 0.12))):
        t = k / 8; P = TP(); stand(P, 0.75 * sway(t), math.sin(t * 25.1), look=(0.16 * math.sin(k * 1.9), 0.06 * math.sin(k * 2.7)), twist=0.07 * math.sin(k * 1.3))
        P.d('upperarm_l', D(0.45, -0.28, -0.85)); P.d('lowerarm_l', D(x, y, z)); P.d('hand_l', D(x * 0.6, y, z + 0.25)); P.grip['l'] = 0.12 + 0.2 * (k % 3)
        P.gun = dict(LOW, left=False, pitch=-50, yaw=18); ps.append(P)
    B('talk', ps, 9)
    # Walks. patrol: an easy stroll with a roll to the hips; march: rifle across the chest, scanning;
    # search: weapon half up, sweeping from side to side; aimWalk: sights up, steady.
    MARCH = dict(PORT, pitch=42, yaw=70, cant=-30, drop=(0.02, -0.08, -0.27)); SEARCH = dict(AIM, pitch=-15, drop=(0, -0.01, -0.02))
    for name, gun, lean, stride in (('patrol', LOW, 0.09, 0.92), ('march', MARCH, 0.07, 0.98), ('search', SEARCH, 0.2, 0.8), ('aimWalk', AIM, 0.17, 0.9)):
        easy = {'patrol': 1.0, 'march': 0.9, 'search': 0.45, 'aimWalk': 0.25}[name]; rounds = 2 if easy > 0.4 else 1
        base = mp.walk_cycle(dict(st, stride=stride, sway=0.6 + 0.55 * easy), 'walk', 12); ps = []
        for k in range(12 * rounds):
            W = base[k % 12]; P = TP(); P.dirs = {b: v for b, v in W.dirs.items() if b.startswith(('thigh', 'calf', 'foot'))}
            P.turns = [t for t in W.turns if t[0] == 'pelvis']; ph = k / 12; slow_ = k / (12 * rounds); st_ = math.sin(ph * 6.28)
            P.hip = W.hip * (0.7 if gun is AIM else 1.0) + Vector((0.022 * easy * math.cos(ph * 6.28), 0, 0.004 * easy * math.cos(ph * 12.56)))
            P.turns.append(('pelvis', (0, 1, 0), 0.055 * easy * math.cos(ph * 6.28)))
            yaw = math.radians(5 + 5 * easy) * st_; sweep = {'patrol': 0.42, 'march': 0.6, 'search': 0.35, 'aimWalk': 0}[name] * math.sin(slow_ * 6.28)
            torso(P, lean + 0.02 * easy * math.cos(ph * 12.56), twist=-yaw * 1.6 + (0.38 * math.sin(slow_ * 6.28) if name == 'search' else 0), head=(-yaw * 0.6 + sweep, -0.03 * easy * math.cos(ph * 12.56)), aim=name in ('search', 'aimWalk'))
            P.turns.append(('spine_02', (0, 1, 0), -0.075 * easy * math.cos(ph * 6.28))); P.turns.append(('head', (0, 1, 0), 0.03 * easy * math.cos(ph * 6.28)))
            P.gun = dict(gun)
            if easy > 0.6: P.gun['pitch'] = gun['pitch'] + 3.5 * math.cos(ph * 12.56); P.gun['yaw'] = gun['yaw'] + 5 * st_
            ps.append(P)
        B(name, ps, 2)
    # sprint: rifle at port arms across the chest
    base = mp.walk_cycle(dict(st, stride=1.15), 'run', 8); ps = []
    for k, W in enumerate(base):
        P = TP(); P.dirs = {b: v for b, v in W.dirs.items() if b.startswith(('thigh', 'calf', 'foot'))}
        P.turns = [t for t in W.turns if t[0] == 'pelvis']; P.hip = W.hip
        ph = k / 8; torso(P, 0.38, twist=-math.radians(8) * math.sin(ph * 6.28)); P.gun = dict(PORT, yaw=62 + 6 * math.sin(ph * 6.28)); ps.append(P)
    B('sprint', ps, 2)
    # aim standing (feet staggered, weight forward)
    ps = []
    for k in range(4):
        t = k / 4; P = TP(); torso(P, 0.14, breath=math.sin(t * 6.28), aim=True)
        legs(P, 'l', 1, 14, 16, 2, spread=0.1); legs(P, 'r', -1, -8, 10, -4, spread=0.12, toe=0.4)
        P.hip = Vector((0, 0, -0.035)); P.gun = dict(AIM, pitch=0.6 * math.sin(t * 6.28)); ps.append(P)
    B('aim', ps, 12)
    # kneeling: right knee down, rifle low or aimed
    for name, gun in (('crouchIdle', LOW), ('crouchAim', AIM)):
        ps = []
        for k in range(4):
            t = k / 4; P = TP(); torso(P, 0.2 if gun is AIM else 0.15, breath=math.sin(t * 6.28), aim=gun is AIM, head=(0 if gun is AIM else 0.35 * math.sin(t * 6.28), 0))
            P.d('thigh_l', D(0.12, -0.98, -0.2)); P.d('calf_l', D(0.04, 0.05, -1)); P.d('foot_l', D(0.15, -1, -0.12))
            P.d('thigh_r', D(-0.1, 0.12, -1)); P.d('calf_r', D(-0.04, 1, -0.06)); P.d('foot_r', D(-0.05, 0.35, -1))
            P.hip = Vector((0, 0.04, -0.44)); P.gun = dict(gun); ps.append(P)
        B(name, ps, 12)
    # crouch walk: low and quick, rifle at the ready
    ps = []
    for k in range(12):
        ph = k / 12; P = TP()
        for sd, sx, o in (('l', 1, 0.0), ('r', -1, 0.5)):
            legs(P, sd, sx, 48 + interp(HIP, ph + o) * 0.75, 78 + interp(KNEE, ph + o) * 0.6, interp(ANKLE, ph + o) + 18, spread=0.1)
        P.hip = Vector((0, 0, -0.3 - 0.012 * math.cos(ph * 12.56)))
        P.turns.append(('pelvis', (0, 0, 1), math.radians(5) * math.sin(ph * 6.28)))
        torso(P, 0.42, twist=-math.radians(7) * math.sin(ph * 6.28), aim=True); P.gun = dict(AIM, pitch=-6); ps.append(P)
    B('crouchWalk', ps, 2)
    # strafe: aimed side steps (left = +x)
    for name, sgn in (('strafeL', 1), ('strafeR', -1)):
        ps = []
        for k in range(12):
            ph = k / 12; P = TP()
            for sd, sx, o in (('l', 1, 0.0), ('r', -1, 0.5)):
                legs(P, sd, sx, 6 + interp(KNEE, ph + o) * 0.25, 10 + interp(KNEE, ph + o) * 0.55, 0, spread=0.08, lat=sgn * interp(HIP, ph + o) * 0.42)
            P.hip = Vector((0, 0, -0.05 - 0.01 * math.cos(ph * 12.56)))
            torso(P, 0.16, aim=True); P.gun = dict(AIM); ps.append(P)
        B(name, ps, 2)
    # hit: snapped back, rifle knocked up
    ps = []
    for k, a in enumerate((0, 1, 0.8, 0.45, 0.15)):
        P = TP(); torso(P, 0.1 - 0.5 * a, aim=True, head=(0.2 * a, 0.25 * a))
        P.turns.append(('spine_03', (0, 0, 1), -0.3 * a))
        legs(P, 'l', 1, 14 - 10 * a, 16 + 20 * a, 2); legs(P, 'r', -1, -8, 10 + 25 * a, -4, toe=0.3)
        P.hip = Vector((0, 0.03 * a, -0.035 - 0.05 * a)); P.gun = dict(AIM, pitch=22 * a, yaw=-12 * a, cant=-15 * a); ps.append(P)
    B('hit', ps, 2, loop=False)
    # stunned: shocked rigid, juddering, knees giving
    ps = []
    for k in range(8):
        j = (1 if k % 2 else -1); P = TP(); torso(P, -0.15 + 0.05 * j, twist=0.12 * j, head=(0.25 * j, 0.3 + 0.1 * j))
        legs(P, 'l', 1, 10, 30 + 8 * j, 2, spread=0.12); legs(P, 'r', -1, 4, 26 - 8 * j, 2, spread=0.12)
        P.hip = Vector((0.02 * j, 0, -0.1)); P.gun = dict(LOW, pitch=-50 + 25 * j, yaw=30 * j, cant=40 * j); ps.append(P)
    B('stunned', ps, 1)
    # deaths: fall backward / crumple forward (one shot, ~1.2 s)
    ps = []
    for k, a in enumerate((0, 0.2, 0.45, 0.7, 0.9, 1.0, 1.0)):
        P = TP(); P.hip = Vector((0.04 * a, 0.42 * a, -0.86 * a ** 1.4))
        P.turns.append(('pelvis', (1, 0, 0), -1.35 * a ** 1.6))
        sp = D(0, 0.05 + 1.1 * a, 1 - 0.95 * a)
        for bn in ('spine_01', 'spine_02', 'spine_03', 'neck_01'): P.d(bn, sp)
        P.d('head', D(0.25 * a, 0.2 + 1.0 * a, 1 - 0.9 * a))
        P.d('thigh_l', D(0.15, -0.2 - 0.8 * a, -1 + 0.95 * a)); P.d('calf_l', D(0.15, -0.1 - 0.9 * a, -1 + 0.95 * a)); P.d('foot_l', D(0.2, -0.3 * a, 1 if a > 0.6 else -0.3))
        P.d('thigh_r', D(-0.1, -0.4 - 0.6 * a, -1 + 0.8 * a)); P.d('calf_r', D(-0.15, 0.3 - 1.1 * a, -1 + 0.95 * a)); P.d('foot_r', D(-0.3, -0.2, 1 if a > 0.6 else -0.3))
        P.d('upperarm_l', D(1, 0.2 * a, -0.3 + 0.4 * a)); P.d('lowerarm_l', D(1, -0.2, 0.2 * a)); P.d('hand_l', D(1, -0.2, 0))
        P.d('upperarm_r', D(-1, 0.3 * a, -0.6 + 0.6 * a)); P.d('lowerarm_r', D(-0.6, -0.8, 0.2 * a)); P.d('hand_r', D(-0.3, -1, 0))
        P.gun = dict(free=True); ps.append(P)
    B('die1', ps, 4, loop=False)
    ps = []
    for k, a in enumerate((0, 0.25, 0.5, 0.7, 0.88, 1.0, 1.0)):
        kneel = min(1, a * 2); fall = max(0, a - 0.45) / 0.55
        P = TP(); P.hip = Vector((0, -0.2 * fall, -0.45 * kneel - 0.35 * fall))
        P.turns.append(('pelvis', (1, 0, 0), 1.2 * fall))
        sp = D(0, -0.2 - 1.2 * fall - 0.3 * kneel, 1 - 0.95 * fall)
        for bn in ('spine_01', 'spine_02', 'spine_03', 'neck_01'): P.d(bn, sp)
        P.d('head', D(-0.4 * fall, -0.5 - 0.6 * fall, 0.7 - 0.9 * fall))
        for sd, sx in (('l', 1), ('r', -1)):
            P.d('thigh_' + sd, D(sx * 0.12, -0.6 * kneel + 0.9 * fall, -1 + 0.6 * fall)); P.d('calf_' + sd, D(sx * 0.05, 1, -0.1 * (1 - kneel)))
            P.d('foot_' + sd, D(sx * 0.1, 1, -0.2))
            P.d('upperarm_' + sd, D(sx * 0.3, -0.5 * fall, -1 + 0.2 * fall)); P.d('lowerarm_' + sd, D(sx * 0.2, -0.7 * fall, -1)); P.d('hand_' + sd, D(sx * 0.2, -0.5, -1))
        P.gun = dict(free=True); ps.append(P)
    B('die2', ps, 4, loop=False)
    # signal: rifle one-handed at low ready, left arm points ahead, then chops "move up"
    ps = []
    for k, (ua, la, hd) in enumerate(((D(0.4, -0.1, -1), D(0.2, -0.6, -0.6), D(0, -1, -0.3)), (D(0.3, -0.9, 0.35), D(0.1, -1, 0.3), D(0, -1, 0.3)),
                                      (D(0.3, -0.95, 0.3), D(0.12, -1, 0.25), D(0, -1, 0.25)), (D(0.4, -0.5, 0.6), D(-0.1, -0.2, 1), D(0, 0, 1)),
                                      (D(0.4, -0.8, 0.0), D(0.1, -1, -0.2), D(0, -1, -0.3)), (D(0.4, -0.1, -1), D(0.2, -0.6, -0.6), D(0, -1, -0.3)))):
        P = TP(); torso(P, 0.12, head=(0.2 if k in (1, 2) else 0, 0))
        for sd, sx in (('l', 1), ('r', -1)): legs(P, sd, sx, 3 + 2 * sx, 8, 2, spread=0.11)
        P.d('upperarm_l', ua); P.d('lowerarm_l', la); P.d('hand_l', hd); P.grip['l'] = 0.95 if k == 3 else 0.1
        P.gun = dict(LOW, left=False); ps.append(P)
    B('signal', ps, 5, loop=False)

# ------------------------------------------------------------------ soldiers
def breast(p):
    """the middle of the chest, where a carrier's front plate sits"""
    return Vector((0, p.cube('joint-spine-3').y, p.cube('joint-spine-1').z - 0.06))

def soldier_dress(p):
    spec = p.spec; C = spec['cols']
    pelvis_z = p.cube('joint-pelvis').z; knee_z = p.cube('joint-l-knee').z
    sp3 = breast(p); neck = p.cube('joint-neck'); sh_z = p.cube('joint-l-shoulder').z
    face_fn = skin_face_colour(p, spec, C)
    hc = p.cube('joint-head'); hy = hc.y + 0.01
    Hc = Vector((0, hy + 0.005, p.M.z + 0.035)); rad = Vector((0.125, 0.136, 0.12))
    helm = spec['head'].startswith('helmet')
    mask = spec.get('face') == 'gasmask'
    for f in OBJ_G['body']:
        r, rs = freg(f); c = p.centroid(f)
        if all(x in ('head', 'neck') for x in rs):
            rel = c - Hc; e = Vector((rel.x / rad.x, rel.y / rad.y, rel.z / rad.z)).length
            if helm and e < 0.93 and rel.z / 0.92 > (0.01 if -rel.y > 0.07 else -0.03): continue   # hidden under the helmet
            if mask:
                p.face(f, hexcol(0x17181b), keep=True, grp='body', push=0.002); continue    # balaclava under the mask
            if hair_mask(p, c, 'buzz'):
                p.face(f, scale(hexcol(C['hair']), 0.85 + 0.3 * random.random()), keep=True, grp='body', push=0.002); continue
            p.face(f, face_fn, keep=True); continue
        if r == 'hand': p.face(f, hexcol(C['glove']), push=0.003, grp='body', keep=True)
    cf = camo(C['camo'], seed=spec.get('seed', 3))
    vest = spec['vest']; vc = hexcol(C['vest'])
    Hl, Hr = p.cube('joint-l-hand'), p.cube('joint-r-hand')
    layer = {}
    for fi, f in enumerate(TF):
        r, rs = freg(f); c = p.centroid(f); ax = abs(c.x)
        if r in ('head', 'hand'): continue
        if r == 'foot':
            layer[fi] = (hexcol(0x0c0c0d) if c.z < 0.035 else hexcol(C['boots']), 0.024 if c.z >= 0.035 else 0.03, 0, 0.15); continue
        if r in ('leg', 'calf'):
            if r == 'calf' and c.z < knee_z - 0.22: layer[fi] = (hexcol(C['boots']), 0.026, 0, 0.1); continue
            if abs(c.z - (pelvis_z + 0.06)) < 0.022: layer[fi] = (hexcol(C['strap']), 0.03, 0, 0.1); continue
            pocket = r == 'leg' and abs(c.z - (pelvis_z - 0.3)) < 0.07 and ax > 0.12 and abs(c.y - p.cube('joint-l-knee').y) < 0.07
            layer[fi] = (cf, 0.026 if pocket else 0.016, 0, 0); continue
        if r == 'neck':
            if c.z < neck.z + 0.035: layer[fi] = (cf, 0.022, 0, 0)
            continue
        if r in ('arm', 'forearm'):
            H = Hl if c.x > 0 else Hr
            if (c - H).length < 0.07: layer[fi] = (hexcol(C['glove']), 0.024, 0, 0)
            else: layer[fi] = (cf, 0.022, 0, 0)
            continue
        # torso: shirt underneath, the carrier on top
        front = c.y < sp3.y - 0.02; back = c.y > sp3.y + 0.05
        top = sp3.z + (0.12 if vest != 'light' else 0.06)
        if (front or back) and ax < 0.125: top = max(top, neck.z - 0.045 - (0.03 if front and ax < 0.05 else 0))
        armhole = ax > 0.13 and c.z > sp3.z - 0.06
        if pelvis_z + 0.09 < c.z < top and not armhole and (front or back or vest in ('plates', 'heavy', 'officer')):
            d = {'plates': 0.05, 'heavy': 0.066, 'light': 0.04, 'officer': 0.042}[vest]
            if not (front or back): d *= 0.62        # cummerbund
            if vest == 'light' and back: layer[fi] = (cf, 0.02, 0, 0); continue
            col = vc
            if not (front or back) and (int((c.z - pelvis_z) / 0.024) % 2 == 0): col = scale(vc, 0.7)       # MOLLE rows
            if front and abs(c.z - (sp3.z + 0.02)) < 0.012 and ax < 0.09: col = scale(vc, 1.6)
            layer[fi] = (col, d, 0, 0.12); continue
        if c.z > sp3.z + 0.08 and 0.045 < ax < 0.11 and vest != 'light':
            layer[fi] = (hexcol(C['strap']), 0.034, 0, 0.1); continue            # shoulder straps
        if vest == 'heavy' and c.z > sh_z - 0.04 and ax > 0.12:
            layer[fi] = (vc, 0.05, 0, 0.12); continue                             # shoulder armour
        layer[fi] = (cf, 0.02, 0, 0)
    shell(p, layer)
    if not mask:
        for eye, E in (('helper-l-eye', p.El), ('helper-r-eye', p.Er)):
            for f in OBJ_G[eye]:
                c = p.centroid(f); fwd = -(c - E).normalized().y
                if fwd > 0.93: p.face(f, hexcol(0x050505) if fwd > 0.985 else hexcol(C.get('iris', 0x2a1a10)), keep=True)
                else: p.face(f, hexcol(0xd8d4cc, 0.85), keep=True)

def soldier_gear(p, arm):
    spec = p.spec; C = spec['cols']; M = p.M; hc = p.cube('joint-head'); hy = hc.y + 0.01
    sp3 = breast(p); sp2 = p.cube('joint-spine-2'); pel = p.cube('joint-pelvis')
    vd = {'plates': 0.05, 'heavy': 0.066, 'light': 0.04, 'officer': 0.042}[spec['vest']]
    hcol = hexcol(C['helmet']); dark = hexcol(0x141518); strap = hexcol(C['strap']); lit = hexcol(C['light'])
    pc = p.piece
    head = spec['head']
    if head.startswith('helmet'):
        def shell_(b):
            bmesh.ops.create_uvsphere(b, u_segments=26, v_segments=14, radius=0.13)
            kill = []
            for v in b.verts:
                x, y, z = v.co; fr = -y
                lim = 0.0 if fr > 0.07 else (-0.04 if fr > -0.03 else -0.075)
                if abs(x) > 0.085 and -0.065 < y < 0.035 and z < -0.005: kill.append(v); continue
                if z < lim: kill.append(v)
            bmesh.ops.delete(b, geom=kill, context='VERTS')
        pc(shell_, hcol, (0, hy + 0.005, M.z + 0.035), (0.96, 1.05, 0.92), metal=0.15)
        pc(box, dark, (0, hy - 0.128, M.z + 0.09), (0.05, 0.022, 0.035), rot=(-0.5, 0, 0), metal=0.4)                  # NVG shroud
        for sx in (-1, 1):
            pc(box, scale(hcol, 0.6), (sx * 0.119, hy + 0.0, M.z + 0.055), (0.012, 0.11, 0.022), rot=(0, sx * 0.15, 0))  # rails
            pc(cyl(12, 0.5, 0.5, 1.0), dark, (sx * 0.097, hy + 0.004, M.z - 0.03), (0.075, 0.075, 0.04), rot=(0, math.pi / 2, 0))   # ear cups
        pc(box, scale(hcol, 0.7), (0, hy + 0.128, M.z + 0.035), (0.075, 0.03, 0.05), rot=(0.4, 0, 0))                 # battery pack
        pc(box, lit, (0, hy + 0.085, M.z + 0.128), (0.018, 0.018, 0.01), glow=1.0)                                       # IR strobe
        p.tube([(-0.08, hy + 0.0, M.z - 0.06), (-0.045, M.y + 0.03, M.z - 0.115), (0, M.y + 0.02, M.z - 0.13), (0.045, M.y + 0.03, M.z - 0.115), (0.08, hy, M.z - 0.06)], 0.004, strap, 'head', seg=4)
        if head == 'helmet_nvg':
            for sx in (-1, 1):
                for k in (0, 1):
                    x = sx * (0.016 + 0.03 * k)
                    pc(cyl(10, 0.5, 0.5, 1.0), dark, (x, M.y - 0.055, M.z + 0.006), (0.026, 0.026, 0.06), rot=(math.pi / 2, 0, sx * 0.1 * k), metal=0.5)
                    pc(cyl(10, 0.5, 0.5, 1.0), hexcol(0x6aff7a), (x, M.y - 0.086, M.z + 0.006), (0.02, 0.02, 0.004), rot=(math.pi / 2, 0, 0), glow=1.0)
            pc(box, dark, (0, M.y - 0.06, M.z + 0.05), (0.03, 0.03, 0.06), rot=(0.2, 0, 0))
        if head == 'helmet_heavy':
            pc(box, scale(hcol, 0.9), (0, M.y - 0.04, M.z + 0.06), (0.17, 0.012, 0.035), rot=(-0.35, 0, 0), metal=0.3)       # brow armour
    elif head == 'cap':
        pc(cyl(18, 0.5, 0.47, 1.0), hexcol(C['cap']), (0, hy + 0.0, M.z + 0.078), (0.215, 0.235, 0.075), rot=(-0.12, 0, 0))
        pc(box, hexcol(C['cap'], 0.8), (0, hy - 0.13, M.z + 0.05), (0.15, 0.08, 0.01), rot=(-0.25, 0, 0))
        pc(box, hexcol(0xc8a040), (0, hy - 0.112, M.z + 0.085), (0.024, 0.006, 0.018), metal=0.8)                         # badge
        pc(cyl(12, 0.5, 0.5, 1.0), dark, (-0.097, hy + 0.004, M.z - 0.03), (0.07, 0.07, 0.035), rot=(0, math.pi / 2, 0))
        p.tube([(-0.1, hy - 0.01, M.z - 0.04), (-0.085, M.y - 0.01, M.z - 0.08), (-0.03, M.y - 0.045, M.z - 0.075)], 0.004, dark, 'head', seg=4)
    if spec.get('face') == 'gasmask':
        def mask(b):
            bmesh.ops.create_uvsphere(b, u_segments=18, v_segments=12, radius=0.085)
            bmesh.ops.delete(b, geom=[v for v in b.verts if v.co.y > 0.02], context='VERTS')
        pc(mask, hexcol(0x202226), (0, M.y + 0.045, M.z - 0.035), (1.0, 0.95, 1.12), metal=0.2)
        for E in (p.El, p.Er):
            pc(cyl(14, 0.5, 0.5, 1.0), hexcol(0xff3a22), (E.x * 1.05, M.y - 0.042, E.z), (0.036, 0.036, 0.008), rot=(math.pi / 2, 0, 0), glow=1.0)
            pc(cyl(14, 0.5, 0.5, 1.0), dark, (E.x * 1.05, M.y - 0.038, E.z), (0.046, 0.046, 0.012), rot=(math.pi / 2, 0, 0), metal=0.5)
        pc(cyl(14, 0.5, 0.5, 1.0), hexcol(0x2a2c30), (0.03, M.y - 0.035, M.z - 0.085), (0.05, 0.05, 0.06), rot=(math.pi / 2 - 0.3, 0.4, 0))
        pc(cyl(14, 0.5, 0.5, 1.0), hexcol(0x2a2c30), (-0.03, M.y - 0.035, M.z - 0.085), (0.05, 0.05, 0.06), rot=(math.pi / 2 - 0.3, -0.4, 0))
    # pouches on the carrier front, sides and back
    vcol = hexcol(C['vest']); pz = sp2.z - 0.05
    if spec['vest'] != 'officer':
        for k, x in enumerate((-0.07, 0.0, 0.07)):
            y = surface(p, x, pz) - vd - 0.024
            pc(box, scale(vcol, 0.9 + 0.1 * k), (x, y, pz), (0.062, 0.05, 0.12), bone='spine_02')
            pc(box, scale(vcol, 0.7), (x, y - 0.026, pz + 0.045), (0.064, 0.008, 0.03), bone='spine_02')
        y = surface(p, -0.07, sp3.z + 0.03) - vd - 0.02
        pc(box, hexcol(0x18191b), (-0.075, y, sp3.z + 0.03), (0.05, 0.04, 0.08), bone='spine_03')     # radio
        pc(box, lit, (-0.075, y - 0.021, sp3.z + 0.06), (0.012, 0.004, 0.008), bone='spine_03', glow=1.0)
        p.tube([(-0.092, y + 0.008, sp3.z + 0.07), (-0.108, y + 0.022, sp3.z + 0.13), (-0.128, y + 0.045, sp3.z + 0.19)], 0.0035, dark, 'spine_03', seg=4)
    else:
        y = surface(p, 0.06, sp3.z + 0.0) - vd - 0.004
        pc(box, hexcol(0xc8a040), (0.065, y, sp3.z + 0.0), (0.04, 0.004, 0.022), bone='spine_03', metal=0.8)                    # rank tab
        pc(box, vcol, (-0.06, surface(p, -0.06, pz) - vd - 0.02, pz), (0.07, 0.04, 0.1), bone='spine_02')
        p.tube([(0.02, hy + 0.04, sp3.z + 0.25), (0.05, sp3.y + 0.18, sp3.z + 0.3), (0.06, sp3.y + 0.18, sp3.z + 0.62)], 0.004, dark, 'spine_03', seg=4)   # whip antenna
        pc(box, hexcol(0x1a1c20), (0.0, sp3.y + 0.16, sp3.z - 0.02), (0.22, 0.08, 0.26), bone='spine_03')                         # radio pack
        pc(box, lit, (0.06, sp3.y + 0.201, sp3.z + 0.06), (0.03, 0.004, 0.01), bone='spine_03', glow=1.0)
    for sx in (-1, 1):
        x = sx * 0.165
        pc(box, scale(vcol, 0.85), (x, sp2.y + 0.0, pz - 0.02), (0.05, 0.08, 0.1), bone='spine_02')                              # side pouches
    yb = surface(p, 0, sp2.z, 'back') + vd + 0.03
    if spec['vest'] in ('plates', 'heavy'):
        pc(box, scale(vcol, 0.9), (0, yb, sp2.z + 0.04), (0.2, 0.06, 0.26), bone='spine_03')                                     # back panel
    # belt kit: dump pouch, holster
    pc(box, scale(vcol, 0.8), (-0.12, pel.y + 0.1, pel.z + 0.02), (0.07, 0.07, 0.1), bone='pelvis')
    if spec.get('holster'):
        K = p.cube('joint-r-knee')
        pc(box, dark, (-0.16, pel.y - 0.0, pel.z - 0.16), (0.05, 0.09, 0.17), bone='thigh_r')
        pc(box, hexcol(0x24262a), (-0.16, pel.y - 0.01, pel.z - 0.06), (0.035, 0.05, 0.07), bone='thigh_r', metal=0.5)
    # knee and elbow pads
    for sd, sx in (('l', 1), ('r', -1)):
        K = p.cube(f'joint-{sd}-knee')
        pc(cap(0.5, -0.05, 14, 8), dark, (K.x, K.y - 0.058, K.z - 0.015), (0.11, 0.13, 0.055), rot=(math.pi / 2, 0, 0), bone='calf_' + sd, metal=0.25)
        pc(box, strap, (K.x, K.y + 0.0, K.z - 0.05), (0.12, 0.12, 0.02), bone='calf_' + sd)
        if spec.get('elbow'):
            E = p.cube(f'joint-{sd}-elbow')
            pc(cap(0.5, -0.05, 12, 8), dark, (E.x, E.y + 0.045, E.z), (0.08, 0.09, 0.04), rot=(-math.pi / 2, 0, 0), bone='lowerarm_' + sd, metal=0.25)

    soldier_extras(p, vd)

def soldier_extras(p, vd):
    """the small things: sling, patches, magazines, grenades, cables, buckles, laces, a watch, tape"""
    spec = p.spec; C = spec['cols']; M = p.M; pc = p.piece; hc = p.cube('joint-head'); hy = hc.y + 0.01
    sp3 = breast(p); sp2 = p.cube('joint-spine-2'); pel = p.cube('joint-pelvis'); neck = p.cube('joint-neck')
    strap = hexcol(C['strap']); vcol = hexcol(C['vest']); dark = hexcol(0x1a1b1e); lit = hexcol(C['light']); brass = hexcol(0x8a7440); pz = sp2.z - 0.05
    fy = lambda x, z, off=0.0: surface(p, x, z) - vd - off
    # rifle sling, over the left shoulder and down across the chest
    pts = [(0.115, sp3.y + 0.11, sp3.z + 0.05), (0.095, sp3.y + 0.05, sp3.z + 0.165), (0.075, fy(0.075, sp3.z + 0.09, 0.012), sp3.z + 0.1), (0.0, fy(0, sp3.z, 0.012), sp3.z - 0.015), (-0.1, fy(-0.1, sp2.z + 0.03, 0.012), sp2.z + 0.03)]
    p.tube(pts, 0.0105, strap, 'spine_03', seg=5)
    pc(box, dark, (0.045, fy(0.045, sp3.z + 0.05, 0.022), sp3.z + 0.05), (0.03, 0.012, 0.04), rot=(0, 0.6, 0), bone='spine_03', metal=0.5)
    if spec['vest'] != 'officer':
        for k, x in enumerate((-0.07, 0.0, 0.07)):       # magazines standing out of their pouches, with pull tabs
            y = fy(x, pz, 0.024)
            pc(box, dark, (x, y + 0.003, pz + 0.074), (0.046, 0.028, 0.03), bone='spine_02', metal=0.35)
            pc(box, strap, (x, y - 0.031, pz + 0.02), (0.022, 0.004, 0.075), bone='spine_02')
            pc(box, dark, (x, y - 0.034, pz - 0.012), (0.026, 0.006, 0.014), bone='spine_02', metal=0.5)
        for sx, z in ((1, sp3.z - 0.015), (1, sp3.z - 0.085)):   # grenades
            x = 0.088 * sx; y = fy(x, z, 0.022)
            pc(cyl(9, 0.42, 0.5, 1.0), hexcol(0x4b5238), (x, y, z), (0.042, 0.042, 0.062), bone='spine_03', metal=0.35)
            pc(cyl(8, 0.5, 0.4, 1.0), brass, (x, y, z + 0.038), (0.02, 0.02, 0.018), bone='spine_03', metal=0.8)
            pc(box, hexcol(0x9a9c98), (x + 0.012, y - 0.012, z + 0.014), (0.006, 0.007, 0.055), bone='spine_03', metal=0.8)
        # admin panel: name tape, a flash of colour, chem light, scissors
        z = sp3.z + 0.075; pc(box, strap, (0.0, fy(0, z, 0.004), z), (0.1, 0.006, 0.022), bone='spine_03')
        pc(box, hexcol(0xd8d4c8), (0.0, fy(0, z, 0.0075), z), (0.07, 0.002, 0.008), bone='spine_03')
        pc(cyl(7, 0.5, 0.5, 1.0), lit, (-0.028, fy(-0.028, sp3.z + 0.03, 0.008), sp3.z + 0.03), (0.009, 0.009, 0.06), bone='spine_03', glow=0.7)
    # headset lead down to the radio
    p.tube([(-0.1, hy + 0.01, M.z - 0.06), (-0.085, neck.y + 0.03, neck.z + 0.02), (-0.1, sp3.y - 0.02, sp3.z + 0.17), (-0.08, fy(-0.08, sp3.z + 0.1, 0.006), sp3.z + 0.09)], 0.0042, dark, 'spine_03', seg=5)
    if spec['head'].startswith('helmet'):
        hcol = hexcol(C['helmet'])
        for sx in (-1, 1):                               # screws, loop patches, a torch on one side
            pc(cyl(6, 0.5, 0.5, 1.0), dark, (sx * 0.122, hy - 0.04, M.z + 0.03), (0.014, 0.014, 0.008), rot=(0, math.pi / 2, 0), metal=0.7)
            pc(box, scale(hcol, 0.55), (sx * 0.088, hy + 0.05, M.z + 0.122), (0.055, 0.06, 0.008), rot=(-0.38, sx * 0.72, 0))
            p.tube([(sx * 0.107, hy + 0.07, M.z + 0.07), (sx * 0.123, hy + 0.0, M.z + 0.073), (sx * 0.095, hy - 0.09, M.z + 0.078), (sx * 0.03, hy - 0.128, M.z + 0.08)], 0.0036, strap, 'head', seg=4)
        pc(cyl(9, 0.5, 0.5, 1.0), dark, (0.134, hy - 0.05, M.z + 0.052), (0.024, 0.024, 0.07), rot=(math.pi / 2, 0, 0), metal=0.6)
        pc(cyl(9, 0.5, 0.5, 1.0), hexcol(0xdfeaf2), (0.134, hy - 0.086, M.z + 0.052), (0.019, 0.019, 0.004), rot=(math.pi / 2, 0, 0), glow=0.8)
        if spec['head'] == 'helmet':                     # goggles pushed up on the brow
            pc(cyl(16, 0.5, 0.5, 1.0), dark, (0, hy - 0.112, M.z + 0.106), (0.15, 0.062, 0.03), rot=(math.pi / 2 - 0.55, 0, 0), metal=0.4)
            pc(cyl(16, 0.5, 0.5, 1.0), hexcol(0x1c3a48), (0, hy - 0.127, M.z + 0.115), (0.134, 0.047, 0.008), rot=(math.pi / 2 - 0.55, 0, 0), metal=0.95)
    for sd, sx in (('l', 1), ('r', -1)):
        S, E, H, K, A = (p.cube(f'joint-{sd}-{j}') for j in ('shoulder', 'elbow', 'hand', 'knee', 'ankle'))
        ax = (E - S).normalized(); out = (Vector((sx, 0, 0.25)) - ax * Vector((sx, 0, 0.25)).dot(ax)).normalized(); R = Matrix((ax.cross(out), -ax, out)).transposed()
        r = 0.062 if spec.get('weight') != 'max' else 0.075
        c = S + ax * 0.115 + out * (r + 0.012)           # shoulder patch with the company's mark
        mpiece(p, box, strap, TRS(c, R, (0.066, 0.076, 0.007)), 'upperarm_' + sd); mpiece(p, box, hexcol(0xb9bec2), TRS(c + out * 0.004 - ax * 0.012, R, (0.042, 0.008, 0.003)), 'upperarm_' + sd)
        mpiece(p, box, hexcol(0xc8382a if sd == 'l' else 0xb9bec2), TRS(c + out * 0.004 + ax * 0.012, R, (0.026, 0.022, 0.003)), 'upperarm_' + sd)
        # knee pad straps and buckle, thigh rig strap, boot sole lip
        for z in (0.035, -0.055): p.tube([(K.x - 0.055, K.y - 0.02, K.z + z), (K.x - 0.05, K.y + 0.045, K.z + z), (K.x, K.y + 0.066, K.z + z), (K.x + 0.05, K.y + 0.045, K.z + z), (K.x + 0.055, K.y - 0.02, K.z + z)], 0.0075, strap, 'calf_' + sd if z < 0 else 'thigh_' + sd, seg=4)
        if sd == 'l':                                     # a lit wrist display
            f = (H - E).normalized(); o2 = (Vector((0.3, 0.2, 1)) - f * Vector((0.3, 0.2, 1)).dot(f)).normalized(); R2 = Matrix((f.cross(o2), f, o2)).transposed(); w = H - f * 0.05 + o2 * 0.043
            mpiece(p, box, dark, TRS(w, R2, (0.05, 0.062, 0.014)), 'lowerarm_l', metal=0.4); mpiece(p, box, hexcol(0x59d8ff), TRS(w + o2 * 0.0075, R2, (0.036, 0.044, 0.002)), 'lowerarm_l', glow=0.55)
    for sd in 'lr':                                       # laces, a cuff strap and a proper sole
        A = p.cube(f'joint-{sd}-ankle'); toe = lambda z: min([p.centroid(f).y for f in TF if freg(f)[0] in ('foot', 'calf') and abs(p.centroid(f).z - z) < 0.02 and abs(p.centroid(f).x - A.x) < 0.035] or [A.y - 0.05])
        for k in range(7):
            z = A.z + 0.02 + 0.021 * k; y = toe(z) - 0.036
            pc(box, strap, (A.x, y, z), (0.044, 0.007, 0.006), rot=(0, 0.35 if k % 2 else -0.35, 0), bone='calf_' + sd if z > A.z + 0.05 else 'foot_' + sd)
        z = A.z + 0.185; p.tube([(A.x + 0.066 * math.cos(q), A.y + 0.016 + 0.076 * math.sin(q), z) for q in (x * math.pi / 5 for x in range(11))], 0.009, strap, 'calf_' + sd, seg=4)
    # belt: buckle, first-aid pouch, cable ties, water at the back
    bz = pel.z + 0.06; by = surface(p, 0, bz) if surface(p, 0, bz) else pel.y - 0.1
    pc(box, dark, (0, by - 0.036, bz), (0.05, 0.014, 0.034), bone='pelvis', metal=0.7)
    pc(box, scale(vcol, 0.9), (0.135, pel.y + 0.075, bz - 0.02), (0.085, 0.06, 0.1), rot=(0, 0, 0.9), bone='pelvis'); pc(box, hexcol(0xc8382a), (0.162, pel.y + 0.1, bz + 0.0), (0.024, 0.024, 0.024), rot=(0, 0, 0.9), bone='pelvis')
    for k in range(3): p.tube([(0.05 + 0.012 * k, pel.y + 0.135, bz + 0.03), (0.06 + 0.012 * k, pel.y + 0.15, bz - 0.06), (0.05 + 0.012 * k, pel.y + 0.135, bz - 0.14)], 0.003, hexcol(0x8a8d90), 'pelvis', seg=4)

SKN = mp.SK
SOLDIERS = {
 'rifleman': dict(tall=1.82, gender='male', race={'asian': 0.6, 'caucasian': 0.4}, weight='average', muscle='max', height='max', hw=0.4, seed=3,
    cols=dict(skin=SKN['asian'], hair=0x141210, stubble=0x2a2a2e, glove=0x232427, boots=0x201d1b, strap=0x33373c, vest=0x363c43, helmet=0x48515a, light=0xff3a2a,
              camo=(0x59626b, 0x3a4149, 0x7d868d, 0x20252a)),
    head='helmet', vest='plates', gun='carbine', elbow=True, style=dict(stride=1.0)),
 'heavy': dict(tall=1.9, gender='male', race={'caucasian': 0.6, 'african': 0.4}, weight='max', muscle='max', height='max', hw=0.8, seed=11,
    cols=dict(skin=SKN['light'], hair=0x2a2420, glove=0x222326, boots=0x1c1b1b, strap=0x26282b, vest=0x25282c, helmet=0x33383e, light=0xff2a1a,
              camo=(0x474a4d, 0x2e3135, 0x66696b, 0x1a1c1f)),
    head='helmet_heavy', face='gasmask', vest='heavy', gun='lmg', elbow=True, style=dict(stride=0.92)),
 'scout': dict(tall=1.74, gender='female', race={'asian': 0.5, 'caucasian': 0.5}, weight='min', muscle='max', height='max', hw=0.5, seed=21,
    cols=dict(skin=SKN['pale'], hair=0x1a1410, lips=0x8a5a58, glove=0x3a3527, boots=0x4a3c2a, strap=0x4d4a36, vest=0x544f39, helmet=0x5f5d47, light=0x6aff7a,
              camo=(0x6b674d, 0x434834, 0x8b8569, 0x2a2a21)),
    head='helmet_nvg', vest='light', gun='smg', style=dict(stride=1.05, spread=0.03, sway=1.1)),
 'officer': dict(tall=1.77, gender='male', race={'asian': 0.8, 'caucasian': 0.2}, weight='average', muscle='average', height='max', hw=0.3, age='old', seed=31,
    cols=dict(skin=SKN['asian'], hair=0x6a6a6e, stubble=0x5a5a5e, glove=0x1a1a1c, boots=0x141313, strap=0x1f232b, vest=0x272d38, helmet=0x2a2e36, cap=0x262b34, light=0xffb43a,
              camo=(0x4a586c, 0x343e50, 0x66758b, 0x222834)),
    head='cap', vest='officer', gun='compact', holster=True, style=dict(stride=0.98)),
}

# ------------------------------------------------------------------ the combat android
def android_dress(p):
    """white plates over a black ribbed undersuit, after the storyboard: white chest, shoulders, limbs and hip
    plates; black midriff, neck, joints and hands. The head is a separate dome (android_gear)."""
    spec = p.spec; C = spec['cols']
    W = hexcol(C['white']); Wg = hexcol(C['white'], 0.6); K = hexcol(0x0f1114); Kd = hexcol(0x1e2126)
    pelvis_z = p.cube('joint-pelvis').z; sp1 = p.cube('joint-spine-1'); sp2 = p.cube('joint-spine-2'); sp3 = p.cube('joint-spine-3')
    sh_z = p.cube('joint-l-shoulder').z
    J = {n: p.cube('joint-' + n) for n in ('l-shoulder', 'r-shoulder', 'l-elbow', 'r-elbow', 'l-hand', 'r-hand', 'l-knee', 'r-knee', 'l-ankle', 'r-ankle')}
    rib = lambda c, w=0.016: (Kd if int(c.z / w) % 2 else K)
    for f in OBJ_G['body']:
        r, rs = freg(f); c = p.centroid(f)
        if r == 'hand':
            sd = 'l' if c.x > 0 else 'r'
            back = (c - J[sd + '-hand']).length < 0.06 and c.y < J[sd + '-hand'].y + 0.005
            p.face(f, W if back else Kd, keep=True, metal=0.3 if back else 0.55)
    chest_z = sp1.z - 0.14
    layer = {}
    for fi, f in enumerate(TF):
        r, rs = freg(f); c = p.centroid(f); ax = abs(c.x); sd = 'l' if c.x > 0 else 'r'
        if r in ('head', 'hand'): continue
        black = (K, 0.004, 0, 0.6)
        if r == 'neck': layer[fi] = (rib(c, 0.012), 0.004, 0, 0.6); continue
        if r == 'foot': layer[fi] = (K, 0.03, 0, 0.5) if c.z < 0.03 else (W, 0.022, 0, 0.3); continue
        if r in ('arm', 'forearm'):
            S, E, H = J[sd + '-shoulder'], J[sd + '-elbow'], J[sd + '-hand']
            if (c - E).length < 0.048 or (c - H).length < 0.04: layer[fi] = black; continue
            axv = (H - S).normalized(); t = (c - S).dot(axv); L = (H - S).length
            groove = abs(t - L * 0.26) < 0.007 or abs(t - L * 0.83) < 0.006
            layer[fi] = (Wg if groove else W, 0.011 if groove else 0.018, 0, 0.3); continue
        if r in ('leg', 'calf'):
            Kn, A = J[sd + '-knee'], J[sd + '-ankle']
            if (c - Kn).length < 0.06 or (c - A).length < 0.045: layer[fi] = black; continue
            if r == 'leg' and pelvis_z - 0.075 < c.z < pelvis_z - 0.02: layer[fi] = black; continue     # hip crease
            if r == 'calf' and c.y > Kn.y + 0.025: layer[fi] = (rib(c, 0.02), 0.006, 0, 0.5); continue   # exposed calf actuator
            if r == 'leg' and c.y > Kn.y + 0.05 and c.z > Kn.z + 0.12: layer[fi] = (rib(c, 0.024), 0.008, 0, 0.5); continue
            groove = r == 'leg' and abs(c.z - (Kn.z + 0.16)) < 0.007
            layer[fi] = (Wg if groove else W, 0.013 if groove else 0.021, 0, 0.3); continue
        front = c.y < sp2.y - 0.03; back = c.y > sp2.y + 0.05
        armpit = ax > 0.14 and c.z < sh_z - 0.03
        if c.z > chest_z and not armpit:
            groove = (front and ax < 0.005) or (back and abs(c.z - (chest_z + 0.12)) < 0.006)
            if back and ax < 0.03: layer[fi] = black; continue                                   # spine channel
            layer[fi] = (Wg if groove else W, 0.02 if groove else 0.032, 0, 0.3); continue       # chest and back plates
        if c.z < pelvis_z + 0.06 and ax > 0.06:
            layer[fi] = (W, 0.022, 0, 0.3); continue                                             # hip plates
        layer[fi] = (rib(c), 0.006, 0, 0.6)                                                      # ribbed midriff
    shell(p, layer, wallk=0.5)

def android_gear(p, arm):
    C = p.spec['cols']; M = p.M; hc = p.cube('joint-head')
    W = hexcol(C['white']); K = hexcol(0x0f1114); R = hexcol(C['led']); pc = p.piece
    sp1 = p.cube('joint-spine-1'); sp2 = p.cube('joint-spine-2'); neck = p.cube('joint-neck'); pel = p.cube('joint-pelvis')
    # dome head: white shell, black glass face shield, red visor slit
    Hc = Vector((0, hc.y + 0.005, M.z + 0.012)); rx, ry, rz = 0.082, 0.104, 0.116
    def dome(b):
        bmesh.ops.create_uvsphere(b, u_segments=28, v_segments=18, radius=1.0)
        bmesh.ops.delete(b, geom=[v for v in b.verts if (v.co.y < -0.6 and -0.3 < v.co.z < 0.22 and abs(v.co.x) < 0.72) or v.co.z < -0.84], context='VERTS')
    pc(dome, W, Hc, (rx, ry, rz), metal=0.3)
    def shield(b):
        bmesh.ops.create_uvsphere(b, u_segments=28, v_segments=18, radius=1.0)
        bmesh.ops.delete(b, geom=[v for v in b.verts if not (v.co.y < -0.5 and -0.38 < v.co.z < 0.3 and abs(v.co.x) < 0.8)], context='VERTS')
    pc(shield, K, Hc + Vector((0, 0.002, 0)), (rx * 0.985, ry * 0.985, rz * 0.985), metal=0.95)
    def slit(b):
        bmesh.ops.create_uvsphere(b, u_segments=32, v_segments=24, radius=1.0)
        bmesh.ops.delete(b, geom=[v for v in b.verts if not (v.co.y < -0.5 and -0.1 < v.co.z < 0.1 and abs(v.co.x) < 0.78)], context='VERTS')
    pc(slit, R, Hc + Vector((0, -0.002, 0.008)), (rx * 1.02, ry * 1.02, rz * 1.02), glow=1.0)
    for sx in (-1, 1):
        pc(cyl(16, 0.5, 0.5, 1.0), W, (sx * (rx + 0.004), Hc.y + 0.01, Hc.z - 0.01), (0.05, 0.05, 0.016), rot=(0, math.pi / 2, 0), metal=0.3)
        pc(cyl(12, 0.5, 0.5, 1.0), K, (sx * (rx + 0.012), Hc.y + 0.01, Hc.z - 0.01), (0.03, 0.03, 0.006), rot=(0, math.pi / 2, 0), metal=0.8)
        pc(cyl(10, 0.5, 0.5, 1.0), R, (sx * (rx + 0.0155), Hc.y + 0.01, Hc.z - 0.01), (0.01, 0.01, 0.003), rot=(0, math.pi / 2, 0), glow=1.0)
    # neck cabling
    for sx in (-1, 1):
        for k in (0, 1):
            x = sx * (0.02 + 0.022 * k)
            p.tube([(x, neck.y - 0.015 + 0.035 * k, neck.z + 0.08), (x * 1.25, neck.y - 0.025 + 0.035 * k, neck.z), (x * 2.0, neck.y - 0.02 + 0.035 * k, neck.z - 0.08)],
                   0.0065, K, 'neck_01', seg=6, metal=0.7)
    # lit chest core, unit marks
    zc = sp1.z - 0.09; yc = surface(p, 0, zc) - 0.032
    pc(cyl(20, 0.5, 0.5, 1.0), hexcol(C['white'], 0.8), (0, yc - 0.004, zc), (0.064, 0.064, 0.012), rot=(math.pi / 2, 0, 0), bone='spine_03', metal=0.3)
    pc(cyl(20, 0.5, 0.5, 1.0), K, (0, yc - 0.009, zc), (0.048, 0.048, 0.008), rot=(math.pi / 2, 0, 0), bone='spine_03', metal=0.8)
    pc(cyl(16, 0.5, 0.5, 1.0), R, (0, yc - 0.013, zc), (0.03, 0.03, 0.006), rot=(math.pi / 2, 0, 0), bone='spine_03', glow=1.0)
    xb = 0.045
    for w in (0.004, 0.002, 0.006, 0.002, 0.003, 0.005, 0.002):
        xb += w + 0.004
        pc(box, K, (xb, surface(p, 0.07, zc + 0.06) - 0.033, zc + 0.06), (w, 0.003, 0.024), bone='spine_03')                  # barcode
    pc(box, R, (-0.075, surface(p, -0.075, zc + 0.065) - 0.033, zc + 0.065), (0.045, 0.003, 0.007), bone='spine_03', glow=0.5)
    pc(box, K, (-0.075, surface(p, -0.075, zc + 0.045) - 0.033, zc + 0.045), (0.045, 0.003, 0.004), bone='spine_03')
    # lit spine
    for k, (bn, z) in enumerate((('spine_03', sp1.z - 0.02), ('spine_03', sp1.z - 0.1), ('spine_02', sp2.z + 0.03), ('spine_02', sp2.z - 0.05), ('spine_01', sp2.z - 0.13))):
        yb = surface(p, 0, z, 'back')
        pc(box, K, (0, yb + 0.012, z), (0.04, 0.016, 0.05), bone=bn, metal=0.7)
        pc(box, R, (0, yb + 0.021, z), (0.02, 0.004, 0.03), bone=bn, glow=1.0)
    # flank cables
    for sx in (-1, 1):
        p.tube([(sx * 0.13, sp1.y + 0.0, sp1.z - 0.12), (sx * 0.135, sp2.y + 0.01, sp2.z - 0.05), (sx * 0.115, pel.y + 0.0, pel.z + 0.1)], 0.0075, K, 'spine_02', seg=6, metal=0.7)
    # pauldrons with a red stripe, knee caps, calf pistons, elbow actuators
    for sd, sx in (('l', 1), ('r', -1)):
        S = p.cube(f'joint-{sd}-shoulder')
        pc(cap(0.5, -0.12, 16, 10), W, (S.x + sx * 0.02, S.y, S.z + 0.01), (0.15, 0.14, 0.095), rot=(0, sx * 0.42, 0), bone='upperarm_' + sd, metal=0.3)
        pc(box, R if sd == 'l' else K, (S.x + sx * 0.074, S.y - 0.01, S.z - 0.012), (0.006, 0.07, 0.012), rot=(0, sx * 0.42, 0), bone='upperarm_' + sd, glow=0.6 if sd == 'l' else 0.0)
        Kn = p.cube(f'joint-{sd}-knee')
        pc(cap(0.5, -0.05, 14, 8), W, (Kn.x, Kn.y - 0.05, Kn.z), (0.085, 0.1, 0.05), rot=(math.pi / 2, 0, 0), bone='calf_' + sd, metal=0.3)
        pc(cyl(10, 0.5, 0.5, 1.0), hexcol(0x2a2d33), (Kn.x, Kn.y + 0.05, Kn.z - 0.12), (0.022, 0.022, 0.2), bone='calf_' + sd, metal=0.9)
        E = p.cube(f'joint-{sd}-elbow')
        pc(cyl(10, 0.5, 0.5, 1.0), K, (E.x, E.y, E.z), (0.05, 0.05, 0.05), rot=(0, math.pi / 2, 0), bone='lowerarm_' + sd, metal=0.8)

ANDROIDS = {
 'android': dict(gender='male', race={'caucasian': 0.5, 'asian': 0.5}, weight='min', muscle='max', height='max', hw=0.5, tall=1.86, gun='acarbine',
    cols=dict(skin=0xe9ebee, white=0xe4e6e9, led=0xff2a1e), style=dict(stride=1.02, swing=0.4, spread=0.07, sway=0.3)),
}

def android_clips(arm, st, palms, HF):
    machine_clips(arm, st, palms, HF, 'acarbine')
    B = lambda name, poses, step, loop=True: bake2(arm, name, poses, step, palms, HF, 'acarbine', loop)
    # slam: 0.5 s, rifle and fist raised overhead, smashed down at 0.34 s, recover
    ps = []
    for k, (u, crouch) in enumerate(((0, 0), (0.6, 0.1), (1, 0.15), (1, 0.2), (0.2, 0.75), (-1, 1), (-1, 1), (-0.6, 0.7), (-0.2, 0.35), (0, 0.1), (0, 0), (0, 0), (0, 0))):
        P = TP(); stand_base(P, st, 0)
        lean = 0.15 - 0.3 * max(0, u) + 0.95 * crouch
        P.d('spine_01', D(0, -0.05 - lean * 0.5, 1)); P.d('spine_02', D(0, -0.08 - lean * 0.8, 1)); P.d('spine_03', D(0, -0.1 - lean * 1.1, 1))
        P.d('head', D(0, -0.3 - lean * 0.3, 1))
        for sd, sx in (('l', 1), ('r', -1)):
            if u >= 0: ua = D(sx * 0.25, -0.3 - 0.2 * u, -1 + 2.0 * u); la = D(sx * -0.1, -0.2, -1 + 2.1 * u)
            else: ua = D(sx * 0.18, -1, -0.9 * -u); la = D(sx * -0.05, -0.6, -1)
            P.d('upperarm_' + sd, ua); P.d('lowerarm_' + sd, la); P.d('hand_' + sd, la); P.grip[sd] = 1.0
            th, ca, ft = leg_dirs(10 + 55 * crouch, 12 + 85 * crouch, 2 + 25 * crouch, sx, spread=0.14); P.d('thigh_' + sd, th); P.d('calf_' + sd, ca); P.d('foot_' + sd, ft)
        P.hip = Vector((0, 0.03 * crouch, -0.3 * crouch)); P.gun = dict(free=True); ps.append(P)
    B('slam', ps, 1, loop=False)
    # dormant: standing in the cabinet, rifle low, head bowed
    P = TP(); torso(P, 0.05, head=(0, -0.5))
    P.d('neck_01', D(0, -0.45, 1))
    for sd, sx in (('l', 1), ('r', -1)): legs(P, sd, sx, 0, 2, 0, spread=0.09)
    P.gun = dict(LOW, pitch=-60, yaw=6); B('dormant', [P, P], 12)

# ------------------------------------------------------------------ assemble
def make_rig(p, name):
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
    return arm

def to_object(p, name, faces_keep):
    """bmesh -> mesh object with rig weights; faces_keep(face) decides the protected half"""
    bm = p.bm
    bm.verts.index_update()
    basei = {v.index: i for key, (v, i) in p.vmap.items()}
    obs = []
    for half in (True, False):
        prot = {v.index for v in p.keep}
        b2 = bm.copy(); b2.verts.index_update(); b2.verts.ensure_lookup_table()
        lay = b2.verts.layers.int.new('base')
        for j, v in enumerate(b2.verts): v[lay] = basei.get(j, -1)
        kill = [f for f in b2.faces if all(v.index in prot for v in f.verts) != half]
        bmesh.ops.delete(b2, geom=kill, context='FACES')
        me = bpy.data.meshes.new(name + ('_a' if half else '_b')); b2.to_mesh(me); b2.free()
        ob = bpy.data.objects.new(me.name, me); bpy.context.scene.collection.objects.link(ob)
        base = me.attributes['base'].data
        groups = {}
        for vi, d in enumerate(base):
            for bn, w in VW.get(d.value, {}).items():
                groups.setdefault(bn, []).append((vi, w))
        for bn, lst in groups.items():
            vg = ob.vertex_groups.new(name=bn)
            for vi, w in lst: vg.add([vi], w, 'REPLACE')
        me.attributes.remove(me.attributes['base'])
        obs.append(ob)
    return obs

def tris(ob): return sum(len(q.vertices) - 2 for q in ob.data.polygons)

def join(objs, active):
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs: o.select_set(True)
    active.select_set(True); bpy.context.view_layer.objects.active = active
    if len(objs) > 0: bpy.ops.object.join()
    return active

def picker(spec, kind):
    """which material a colour in the paint box stands for"""
    C = spec['cols']; refs = []
    if kind == 'soldier':
        refs += [(hexcol(t), 'cloth') for t in C['camo']] + [(hexcol(C['vest']), 'vest'), (hexcol(C['strap']), 'web'), (hexcol(C['boots']), 'leather'), (hexcol(0x0c0c0d), 'leather'), (hexcol(C['glove']), 'leather'), (hexcol(C['helmet']), 'hard')]
        if 'cap' in C: refs.append((hexcol(C['cap']), 'web'))
    table = [([min(1, r[i] * k) for i in range(3)], nm) for r, nm in refs for k in (1, .62, .7, .7 * .62, 1.6, 1.6 * .62, .9, 1.1, .85, .8, .55, .6)]
    def pick(c, metal, glow, at, body):
        if kind != 'soldier': return 'plate' if c[0] > .3 and not glow else 'metal' if metal > .55 else 'rubber'
        if metal >= .3: return 'metal' if metal >= .5 else 'hard'
        for r, nm in table:
            if all(abs(c[i] - r[i]) < 1e-4 for i in range(3)): return 'web' if nm == 'vest' and not body else nm
        return 'skin' if body else 'hard'
    return pick

def sharpen(ob):
    """hard edges stay hard on gear, soft everywhere else"""
    bm = bmesh.new(); bm.from_mesh(ob.data)
    for e in bm.edges: e.smooth = not (len(e.link_faces) == 2 and e.link_faces[0].normal.angle(e.link_faces[1].normal, 0) > math.radians(48))
    bm.to_mesh(ob.data); bm.free()

def build_troop(name, spec, kind):
    random.seed(len(name) * 977 + spec.get('seed', 1))
    p = Person(name, spec)
    arm = make_rig(p, name)
    if kind == 'soldier': soldier_dress(p)
    else: android_dress(p)
    a, b = to_object(p, name, None)
    spec = dict(spec, name=name); mats = sd_.palette(spec, kind != 'soldier'); pick = picker(spec, kind)
    for o in (a, b): o['rig'] = arm.name; sd_.tag(o, mats, lambda c, m, g, at: pick(c, m, g, at, True))
    if kind == 'soldier':
        md = a.modifiers.new('fine', 'SUBSURF'); md.levels = md.render_levels = 1; md.subdivision_type = 'SIMPLE'; bpy.context.view_layer.objects.active = a; bpy.ops.object.modifier_apply(modifier='fine')
        for o in (a, b): sd_.loosen(o, mats, lambda c: 0.006 if c.z > 1.0 else 0.013)
    gear = []
    p.gear = gear
    if kind == 'soldier': soldier_gear(p, arm)
    else: android_gear(p, arm)
    budget = spec.get('budget', 21000 if kind == 'soldier' else 15000)
    palms = {sd: rest_palm(arm, sd) for sd in ('l', 'r')}
    gun = []
    muzzle_at = build_gun(p, arm, palms, spec['gun'], gun, name)
    for o in gear: sd_.tag(o, mats, lambda c, m, g, at: pick(c, m, g, at, False))
    for o in gun: sd_.tag(o, mats, lambda c, m, g, at: 'metal')
    if kind == 'soldier':
        md = a.modifiers.new('dec', 'DECIMATE'); md.ratio = min(1.0, spec.get('cloth', 9500) / tris(a)); bpy.context.view_layer.objects.active = a; bpy.ops.object.modifier_apply(modifier='dec')
        print(name, 'clothes', tris(a), 'gear', sum(tris(o) for o in gear), 'gun', sum(tris(o) for o in gun), 'skin', tris(b))
    fixed = tris(a) + sum(tris(o) for o in gear + gun)
    nb = tris(b)
    if nb:
        md = b.modifiers.new('dec', 'DECIMATE'); md.ratio = min(1.0, max(0.12, (budget - fixed) / nb))
        bpy.context.view_layer.objects.active = b; bpy.ops.object.modifier_apply(modifier='dec')
    ob = join([b] + gear, a)
    if gun: ob = join(gun, ob)
    ob.name = name + '_body'
    ob.parent = arm; mo = ob.modifiers.new('arm', 'ARMATURE'); mo.object = arm
    for poly in ob.data.polygons: poly.use_smooth = True
    sharpen(ob)
    # empties on the bones for the muzzle and the helmet strobe / visor glow
    for en, bone, pos in ((name + '_muzzle', 'hand_r', muzzle_at),
                          (name + '_aura', 'head', (Vector((0, p.cube('joint-head').y + 0.095, p.M.z + 0.135)) if kind == 'soldier' else Vector((0, p.cube('joint-head').y + 0.005 - 0.104 - 0.004, p.M.z + 0.02))))):
        e = bpy.data.objects.new(en, None); bpy.context.scene.collection.objects.link(e)
        e.parent = arm; e.parent_type = 'BONE'; e.parent_bone = bone
        bpy.context.view_layer.update(); e.matrix_world = Matrix.Translation(pos)
    print(name, 'tris', tris(ob), flush=True)
    if '--render' in sys.argv: sd_.store(ob)
    if '--nobake' not in sys.argv: sd_.bake_maps(ob, name, os.path.join(ROOT, 'tools/raw/troops'), size=int(spec.get('map', 1024)))
    return arm, ob, palms

ORDER_ALL = list(SOLDIERS) + list(ANDROIDS)

if __name__ == '__main__':
    reset()
    only = None
    if '--render' in sys.argv:
        k = sys.argv.index('--render'); only = sys.argv[k + 1].split(',')
    if '--only' in sys.argv: only = [sys.argv[sys.argv.index('--only') + 1]]
    rigs = []
    for nm in ORDER_ALL:
        if only and nm not in only and only != ['all']: continue
        kind = 'soldier' if nm in SOLDIERS else 'android'
        sp = SOLDIERS.get(nm) or ANDROIDS[nm]
        arm, ob, palms = build_troop(nm, sp, kind)
        HF = hand_frames(arm, palms)
        if '--noanim' not in sys.argv:
            if kind == 'soldier': soldier_clips(arm, sp.get('style', {}), palms, HF, sp['gun'])
            else: android_clips(arm, sp.get('style', {}), palms, HF)
        rigs.append(arm)
    mt = bpy.data.materials.new('troops'); mt.use_nodes = True
    bsdf = mt.node_tree.nodes['Principled BSDF']
    vc = mt.node_tree.nodes.new('ShaderNodeVertexColor'); vc.layer_name = 'Col'
    mt.node_tree.links.new(vc.outputs['Color'], bsdf.inputs['Base Color'])
    mt.node_tree.links.new(vc.outputs['Color'], bsdf.inputs['Emission Color'])
    uvn = mt.node_tree.nodes.new('ShaderNodeUVMap'); sep = mt.node_tree.nodes.new('ShaderNodeSeparateXYZ')
    mt.node_tree.links.new(uvn.outputs['UV'], sep.inputs['Vector'])
    mul = mt.node_tree.nodes.new('ShaderNodeMath'); mul.operation = 'MULTIPLY'; mul.inputs[1].default_value = 6.0
    mt.node_tree.links.new(sep.outputs['X'], mul.inputs[0]); mt.node_tree.links.new(mul.outputs[0], bsdf.inputs['Emission Strength'])
    mt.node_tree.links.new(sep.outputs['Y'], bsdf.inputs['Metallic'])
    bsdf.inputs['Roughness'].default_value = 0.5
    for o in bpy.data.objects:
        if o.type == 'MESH':
            if '--render' in sys.argv and '--strip' not in sys.argv: continue          # stills show the real materials
            o.data.materials.clear(); o.data.materials.append(mt)
            ca = o.data.color_attributes
            for a_ in [a_ for a_ in ca if a_.name != 'Col']: ca.remove(a_)
            if 'Col' in ca: ca.active_color = ca['Col']; ca.render_color_index = ca.active_color_index
            for u in [u for u in o.data.uv_layers if u.name not in ('UVMap', 'Paint')]: o.data.uv_layers.remove(u)
    if '--render' in sys.argv:
        k = sys.argv.index('--render'); clipname = sys.argv[k + 2] if len(sys.argv) > k + 2 else 'idle'
        sc = bpy.context.scene; sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'
        closeup = '--face' in sys.argv; n_look = len(rigs)
        sc.render.resolution_x, sc.render.resolution_y = ((1400, 760) if n_look != 1 else (760, 1100)) if not closeup else (1200, 560)
        n = len(rigs)
        for i, a_ in enumerate(rigs):
            a_.location = ((i - (n - 1) / 2) * 0.95, 0, 0) if '--side' not in sys.argv else (0, (i - (n - 1) / 2) * 1.3, 0)
        frames = [int(x) for x in sys.argv[k + 3].split(',')] if len(sys.argv) > k + 3 else [1]
        cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); sc.collection.objects.link(cam); sc.camera = cam
        if closeup:
            cam.location = (0, -2.4, 1.55); cam.rotation_euler = (math.radians(90), 0, 0); cam.data.type = 'ORTHO'; cam.data.ortho_scale = max(1.0, n * 0.95)
        else:
            cam.location = (1.4, -7.5, 1.1); cam.rotation_euler = (math.radians(89), 0, math.radians(10)); cam.data.lens = 36
            if '--side' in sys.argv: cam.location = (7.5, 0, 1.0); cam.rotation_euler = (math.radians(89), 0, math.radians(90)); cam.data.lens = 30
            if '--q' in sys.argv:
                cam.location = (-2.6, -3.4, 1.55); cam.data.lens = 62 if n == 1 else 50
                cam.rotation_euler = (Vector((0, 0, 1.15 if n > 1 else .93)) - cam.location).to_track_quat('-Z', 'Y').to_euler()
        for loc, e in (((2, -3, 4), 500), ((-3, -2, 2), 180), ((0, 3, 3), 300), ((5, 1, 3), 300)):
            l = bpy.data.objects.new('l', bpy.data.lights.new('l', 'AREA')); l.data.energy = e; l.data.size = 2; sc.collection.objects.link(l); l.location = loc
            l.rotation_euler = (Vector((0, 0, 1.0)) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
        w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[1].default_value = 0.25
        sc.cycles.samples = 24; sc.cycles.use_denoising = True
        if '--strip' in sys.argv:                       # nine moments of each clip in a row, seen from the front and side
            sc.render.resolution_x, sc.render.resolution_y = 1600, 300; sc.cycles.samples = 4; cam.data.type = 'ORTHO'; cam.data.ortho_scale = 11.4
            cam.location = (-9, -13, 1.4); cam.rotation_euler = (Vector((0, 0, 1.0)) - cam.location).to_track_quat('-Z', 'Y').to_euler()
            src = rigs[0]; body = [c for c in src.children if c.type == 'MESH'][0]; dg = bpy.context.evaluated_depsgraph_get
            for clip in clipname.split(','):
                for t in src.animation_data.nla_tracks: t.mute = not t.name.endswith('|' + clip)
                last = next(t for t in src.animation_data.nla_tracks if t.name.endswith('|' + clip)).strips[0].frame_end; made = []
                for k in range(10):
                    sc.frame_set(round(1 + (last - 1) * k / 9)); me = bpy.data.meshes.new_from_object(body.evaluated_get(dg()))
                    o = bpy.data.objects.new('s', me); sc.collection.objects.link(o); o.matrix_world = Matrix.Translation(((k - 4.5) * 1.12, 0, 0)) @ body.matrix_world; made.append(o)
                body.hide_render = True; sc.render.filepath = '/tmp/nft/strip_%s_%s.png' % (src.name, clip); bpy.ops.render.render(write_still=True); body.hide_render = False
                for o in made: bpy.data.objects.remove(o)
            sys.exit()
        for clip in clipname.split(','):
            for a_ in rigs:
                if a_.animation_data:
                    for t in a_.animation_data.nla_tracks: t.mute = not t.name.endswith('|' + clip)
            for fr in frames:
                sc.frame_set(fr)
                sc.render.filepath = '/tmp/nft/troop_%s_%s%s%s.png' % (clip, fr, '_face' if closeup else '', '_side' if '--side' in sys.argv else ('_q' if '--q' in sys.argv else '')); bpy.ops.render.render(write_still=True)
                print('rendered', sc.render.filepath, flush=True)
    else:
        bpy.ops.object.select_all(action='DESELECT')
        for a_ in rigs:
            a_.select_set(True)
            for c in a_.children_recursive: c.select_set(True)
        os.makedirs(os.path.join(ROOT, 'tools/raw/troops'), exist_ok=True)
        bpy.ops.export_scene.gltf(filepath=os.path.join(ROOT, 'tools/raw/troops', (only[0] if only else 'troops') + '.glb'), export_format='GLB', use_selection=True, export_yup=True,
            export_materials='EXPORT', export_vertex_color='NONE', export_normals=True, export_texcoords=True, export_skins=True, export_animations=True,
            export_animation_mode='NLA_TRACKS', export_extras=False, export_def_bones=False, export_optimize_animation_size=True)
        print('exported troops', flush=True)

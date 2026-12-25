"""How the soldiers move. Legs, hips, back and head come from real people (mocap.npz, see mocap.py); the arms
are then solved on to the rifle, which hangs from the chest and lags a little behind it. Used by make_troops.py."""
import os, math
import numpy as np
import bpy
from mathutils import Vector, Matrix, Quaternion

DATA = np.load(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'mocap.npz'))
MOVES = {}
for key in DATA.files:
    clip, bone = key.split('|')
    MOVES.setdefault(clip, {})[bone] = [Quaternion(q / 32767.0) for q in DATA[key].astype(float)] if clip != 'rest' and bone != 'hip' else DATA[key]
LIMB_REST = {b: Vector(v) for b, v in MOVES.pop('rest').items()}
CORE = ('spine_01', 'spine_02', 'spine_03', 'neck_01', 'head')
LEGS = ('thigh_l', 'calf_l', 'foot_l', 'ball_l', 'thigh_r', 'calf_r', 'foot_r', 'ball_r')
ARMS = {s: tuple(b + s for b in ('clavicle_', 'upperarm_', 'lowerarm_', 'hand_')) for s in ('l', 'r')}
KEYED = ('pelvis',) + CORE + ARMS['l'] + ARMS['r'] + LEGS
ID = Quaternion((1, 0, 0, 0))

def turn(axis, deg): return Quaternion(axis, math.radians(deg))
def frame(d, n):
    """axes from a bone's direction and the side its joint hinges on"""
    d = d.normalized(); n = (n - d * n.dot(d)).normalized(); return Matrix((n, d, n.cross(d))).transposed()

class Rig:
    """our skeleton worked out by hand, which is far quicker than asking Blender for every bone"""
    def __init__(self, arm):
        self.arm = arm; B = arm.data.bones
        self.rest = {b.name: b.matrix_local.copy() for b in B}; self.parent = {b.name: b.parent.name if b.parent else None for b in B}
        self.order = [b.name for b in sorted(B, key=lambda b: len(b.parent_recursive))]
        self.rel = {n: (self.rest[p].inverted() @ self.rest[n] if p else self.rest[n]) for n, p in self.parent.items()}
        self.R0 = {n: m.to_3x3() for n, m in self.rest.items()}; self.dir0 = {n: (m.to_3x3() @ Vector((0, 1, 0))) for n, m in self.rest.items()}
        at = lambda n: self.rest[n].translation
        self.fit = {}
        for b, d in LIMB_REST.items():               # from our rest pose to the one the recordings use
            child = {'thigh': 'calf_', 'calf': 'foot_', 'upperarm': 'lowerarm_', 'lowerarm': 'hand_'}[b[:-2]] + b[-1]
            self.fit[b] = (at(child) - at(b)).rotation_difference(d).to_matrix()
        self.len = {s: ((at('lowerarm_' + s) - at('upperarm_' + s)).length, (at('hand_' + s) - at('lowerarm_' + s)).length) for s in 'lr'}
        self.bend = {s: (at('lowerarm_' + s) - at('upperarm_' + s)).cross(at('hand_' + s) - at('lowerarm_' + s)).normalized() for s in 'lr'}
        self.world = {}
        self.floor = {b: at(b).z for b in ('foot_l', 'foot_r', 'ball_l', 'ball_r')}; self.hips = at('pelvis').z
    def pose(self, turns, hip):
        W = self.world
        for n in self.order:
            p = self.parent[n]; M = W[p] @ self.rel[n] if p else self.rel[n].copy()
            if n in turns:
                T = turns[n]; R = (T.to_matrix() if isinstance(T, Quaternion) else T) @ self.fit.get(n, Matrix.Identity(3)) @ self.R0[n] if not isinstance(T, tuple) else T[0]
                t = M.translation.copy(); M = R.to_4x4(); M.translation = t
            if n == 'pelvis': M.translation = self.rest[n].translation + hip
            W[n] = M
        return W
    def reach(self, s, target, pole, hand):
        """two bones to a point, elbow towards pole; hand is the wrist's own frame"""
        W = self.world; a, b = self.len[s]; S = W['clavicle_' + s] @ self.rel['upperarm_' + s].translation
        d = target - S; L = max(abs(a - b) + 1e-3, min(a + b - 1e-3, d.length)); dn = d.normalized()
        ca = (a * a + L * L - b * b) / (2 * a * L); sa = math.sqrt(max(0.0, 1 - ca * ca)); pp = (pole - dn * pole.dot(dn)).normalized()
        E = S + dn * (a * ca) + pp * (a * sa); H = S + dn * L
        self.arm_to(s, S, E, H, hand)
    def arm_to(self, s, S, E, H, hand):
        W = self.world; n1 = (E - S).cross(H - E)
        n1 = n1.normalized() if n1.length > 1e-4 else self.bend[s]
        for b, d, tw in (('upperarm_' + s, E - S, 0), ('lowerarm_' + s, H - E, 1)):
            child = ('lowerarm_' if not tw else 'hand_') + s
            d0 = self.rest[child].translation - self.rest[b].translation
            R = frame(d, n1) @ frame(d0, self.bend[s]).transposed() @ self.R0[b]
            if tw and hand is not None:              # the forearm rolls half way with the wrist
                rolled = R @ (self.R0[b].transposed() @ self.R0['hand_' + s]); q = (hand @ rolled.transposed()).to_quaternion(); dn = d.normalized()
                a = 2 * math.atan2(Vector((q.x, q.y, q.z)).dot(dn), q.w); a = math.atan2(math.sin(a), math.cos(a)); R = Quaternion(dn, a * .5).to_matrix() @ R
            M = R.to_4x4(); M.translation = S if not tw else E; W[b] = M
        M = (hand if hand is not None else W['lowerarm_' + s].to_3x3() @ (self.R0['lowerarm_' + s].transposed() @ self.R0['hand_' + s])).to_4x4(); M.translation = H; W['hand_' + s] = M
    def aim_arm(self, s, upper, lower):
        """an arm pointed by hand: directions of the upper arm and forearm"""
        S = self.world['clavicle_' + s] @ self.rel['upperarm_' + s].translation; a, b = self.len[s]
        E = S + upper.normalized() * a; self.arm_to(s, S, E, E + lower.normalized() * b, None)
    def basis(self, n):
        p = self.parent[n]; M = self.world[p] @ self.rel[n] if p else self.rel[n]
        return M.inverted() @ self.world[n]

class Bench:
    def __init__(self, arm, palms, HF, gun, grips, style):
        self.rig = Rig(arm); self.arm = arm; self.HF = HF; self.gun = gun; self.grips = grips; self.style = style
    def hold(self, g, chest):
        """the rifle in both hands. g: pitch, yaw, cant in degrees, drop in metres, follow: how much it goes with the chest"""
        from make_troops import gun_axes, frame_from
        rig = self.rig; W = rig.world; G = self.gun; k = g.get('follow', .8); c = ID.slerp(chest, k)
        Gw = c.to_matrix() @ gun_axes(g.get('pitch', 0), g.get('yaw', 0), g.get('cant', 0))
        S = W['clavicle_r'] @ rig.rel['upperarm_r'].translation
        O = S + c @ (Vector((.07, -.06, .035)) + Vector(g.get('drop', (0, 0, 0)))) - Gw @ Vector(G['butt'])
        hr = self.HF['r']; Hr = Gw @ hr['G'].transposed(); rig.reach('r', O - Hr @ hr['o'], c @ Vector((-.55, .15, -1)), Hr)
        if not g.get('left', True): return
        hl = self.HF['l']; fwd, right, up = Gw.col[1], Gw.col[0], Gw.col[2]
        Hl = frame_from(hl['h'], hl['pf'], (right * .5 + fwd * .8 + up * .15).normalized(), (right * .45 + up * .9).normalized())
        rig.reach('l', O + Gw @ Vector(G['fore']) - Hl @ hl['ol'], c @ Vector((.7, .05, -1)), Hl)
    def bake(self, name, move, gun, loop=True, core=1.0, lean=0.0, start=0, count=None, step=1, extra=None, ground='each', drop=0.0, twist=0.0, free=False):
        """move: recording to use. core: how much of its back and head to keep. lean: degrees forward on top.
        gun(t): how the rifle is held; extra(rig, t): anything else, such as a free arm. ground 'each' keeps a foot
        down in every frame, 'clip' only at the lowest one, 'body' rests whatever is lowest on the floor."""
        rig, arm = self.rig, self.arm; M = MOVES[move]; n = len(M['hip']); idx = list(range(start, min(n, start + (count or n)), step))
        if loop and count: idx.append(idx[0])
        hz = M['hip'][:, 2]; scale = rig.hips / 1.09; frames = []; lows = []
        for j, i in enumerate(idx):
            t = j / (len(idx) - 1); turns = {}
            for b in LEGS + ('pelvis',): turns[b] = M[b][i]
            pel = M['pelvis'][i]
            for b in CORE:
                q = M[b][i]
                if core < 1: q = pel.slerp(q, core) if b != 'head' else ID.slerp(q, core)
                if core < .6 and b != 'head': q = ID.slerp(q, .35 + core * .5)
                f = {'spine_01': .35, 'spine_02': .7, 'spine_03': 1, 'neck_01': .8, 'head': .25}[b]
                turns[b] = turn((0, 0, 1), twist * f) @ turn((1, 0, 0), lean * f) @ q
            for s in 'lr': turns['clavicle_' + s] = turns['spine_03']
            if free:
                for s in 'lr':
                    for b in ('upperarm_', 'lowerarm_'): turns[b + s] = M[b + s][i]
            hip = Vector((M['hip'][i][0] * scale, M['hip'][i][1] * scale, hz[i] * scale - rig.hips - drop)); rig.pose(turns, hip); frames.append((turns, hip, t))
            if ground == 'body':
                lows.append(min([rig.world[b].translation.z - r for b, r in (('head', .10), ('spine_03', .13), ('pelvis', .12), ('upperarm_l', .07), ('upperarm_r', .07), ('hand_l', .03), ('hand_r', .03), ('calf_l', .06), ('calf_r', .06), ('foot_l', .05), ('foot_r', .05))]))
            else: lows.append(min(rig.world[b].translation.z - z for b, z in rig.floor.items()))
        L = np.array(lows)
        if ground == 'clip': L[:] = L.min()
        elif ground == 'body': L = np.minimum(L, 0) if not loop else L
        elif len(L) > 6:                             # ease the correction so the hips never jolt
            pad = np.concatenate([L[-4:-1], L, L[1:4]]) if loop else np.pad(L, 3, 'edge'); L = np.convolve(pad, np.array([1, 2, 3, 4, 3, 2, 1]) / 16, 'valid')
        act = bpy.data.actions.new(name); arm.animation_data_create(); arm.animation_data.action = act; P = arm.pose.bones
        for b in P: b.rotation_mode = 'QUATERNION'
        for b, m in self.grips.items(): P[b].rotation_quaternion = m; P[b].keyframe_insert('rotation_quaternion', frame=1)
        last = {}
        for j, (turns, hip, t) in enumerate(frames):
            hip.z -= L[j]; rig.pose(turns, hip); chest = turns['spine_03']
            g = gun(t) if gun else None
            if g: self.hold(g, chest)
            if extra: extra(rig, t, chest)
            for b in KEYED:
                q = rig.basis(b).to_quaternion()
                if b in last and q.dot(last[b]) < 0: q.negate()
                last[b] = q; P[b].rotation_quaternion = q; P[b].keyframe_insert('rotation_quaternion', frame=1 + j)
            P['pelvis'].location = rig.basis('pelvis').translation; P['pelvis'].keyframe_insert('location', frame=1 + j)
        trk = arm.animation_data.nla_tracks.new(); trk.name = arm.name + '|' + name; trk.strips.new(name, 1, act); arm.animation_data.action = None
        for b in P: b.rotation_quaternion = (1, 0, 0, 0); b.location = (0, 0, 0)

def ease(x): x = max(0.0, min(1.0, x)); return x * x * (3 - 2 * x)
def window(t, a, b, f=.12): return ease((t - a) / f) * ease((b - t) / f)
W2 = 2 * math.pi

def human_clips(B):
    """every clip a soldier has, apart from the one-off reactions make_troops.py still draws by hand"""
    sin = math.sin; D = lambda *v: Vector(v); s = B.style; tall = s.get('ease', 0)
    low = lambda t, n=1: dict(pitch=-41 + 4 * sin(n * W2 * t), yaw=15 + 5 * sin(n * W2 * t + .8), cant=-9 + 3 * sin(n * W2 * t + 2), drop=(0, -.01, -.045), follow=.75)
    port = lambda pitch=33, yaw=82, sway=0: dict(pitch=pitch + sway, yaw=yaw + sway * 1.4, cant=-40, drop=(-.02, -.15, -.27), follow=.95)
    aim = lambda t, wob=.5: dict(pitch=wob * sin(W2 * t), yaw=wob * .7 * sin(W2 * t * 2 + 1), follow=.0)
    ready = lambda t: dict(pitch=-17 + 3 * sin(W2 * t), yaw=4 * sin(W2 * t + 1), cant=-4, drop=(0, -.01, -.03), follow=.55)
    # At ease: looking round, shifting his feet, a word on the radio, an easy moment, a chat
    B.bake('idle', 'idle', lambda t: low(t, 2), core=.9)
    def radio(rig, t, chest):
        a = window(t, .04, .72, .1); rig.aim_arm('l', chest @ D(.62 - .02 * a, -.10 - .42 * a, -.95 + .28 * a), chest @ D(.05 - .70 * a, -.50 + .47 * a, -.80 + 1.7 * a))
    B.bake('radio', 'shift', lambda t: dict(low(t), left=False, pitch=-54, yaw=21), core=.8, extra=radio, lean=3)
    def thumb(rig, t, chest): rig.aim_arm('l', chest @ D(.70, .20, -.85), chest @ D(-.66, -.70, .03 + .04 * sin(W2 * t)))
    B.bake('rest', 'shift', lambda t: dict(low(t), left=False, pitch=-63, yaw=27, cant=-20), extra=thumb, core=1.0)
    def talk(rig, t, chest):
        u = t * W2; x = .10 + .30 * sin(u * 2 + .4) + .12 * sin(u * 5); z = .12 + .26 * sin(u * 3) * sin(u) + .1 * sin(u * 7); k = .5 + .5 * sin(u * 2 - .6)
        rig.aim_arm('l', chest @ D(.42 + .08 * sin(u * 3), -.16 - .18 * k, -.92), chest @ D(x, -.92, z - .1))
    B.bake('talk', 'shift', lambda t: dict(low(t), left=False, pitch=-51, yaw=19), extra=talk, core=1.0)
    # On the move
    B.bake('patrol', 'patrol', lambda t: dict(low(t, 2), yaw=17 + 4 * sin(W2 * 2 * t), pitch=-43 + 2.5 * sin(W2 * 4 * t)), core=1.0)
    B.bake('march', 'march', lambda t: port(sway=2.2 * sin(W2 * 4 * t)), core=1.0)
    B.bake('search', 'search', lambda t: dict(ready(t), follow=.8), core=.7, lean=5, drop=.02)
    B.bake('aimWalk', 'aimWalk', lambda t: aim(t, .9), core=.25, lean=11, drop=.03)
    B.bake('back', 'back', lambda t: aim(t, 1.1), core=.25, lean=8, drop=.04)
    B.bake('strafeL', 'strafeL', lambda t: aim(t, 1.0), core=.2, lean=11, drop=.02)
    B.bake('strafeR', 'strafeR', lambda t: aim(t, 1.0), core=.2, lean=11, drop=.02)
    B.bake('jog', 'jog', lambda t: dict(ready(t), pitch=-24 + 3 * sin(W2 * 2 * t), yaw=20, cant=-14, follow=.9), core=.9, lean=6, ground='clip')
    B.bake('sprint', 'sprint', lambda t: port(12, 76, 5 * sin(W2 * 2 * t + .5)), core=1.0, lean=9, ground='clip')
    B.bake('crouchWalk', 'crouchWalk', lambda t: dict(aim(t, 1), pitch=-6, follow=.3), core=.45, lean=16, drop=.16)
    B.bake('turnL', 'turnL', lambda t: dict(ready(t), pitch=-26), core=.8)
    B.bake('turnR', 'turnR', lambda t: dict(ready(t), pitch=-26), core=.8)
    # In a fight: never quite still
    B.bake('aim', 'ready', lambda t: aim(t * 2, .7), core=.22, lean=9)
    B.bake('ready', 'ready', ready, core=.75, lean=0)
    # Going down, three ways
    slack = lambda rig, t, chest: None
    B.bake('die1', 'die1', None, loop=False, ground='body', free=True); B.bake('die2', 'die2', None, loop=False, ground='body', free=True); B.bake('die3', 'die3', None, loop=False, ground='body', free=True)

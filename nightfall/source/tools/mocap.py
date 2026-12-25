"""Real human movement for the soldiers: takes a few takes from the CMU motion capture database and
turns them into looping clips for our own skeleton.

The database (http://mocap.cs.cmu.edu, free to copy, modify and redistribute) is read in the form DeepMind
fitted to their CMU humanoid: https://storage.googleapis.com/dm_control/cmu_2020_dfe3e9e0.h5 (476 MB) and
dm_control's humanoid_CMU_V2020.xml. Only the chosen seconds are kept, in mocap.npz beside this file.

    python mocap.py cmu.h5 humanoid_CMU_V2020.xml        writes mocap.npz

mocap.npz holds, per clip, how far every bone has turned from standing upright (quaternions, z up, facing -y) and how
the hips travel (metres, with the walk itself taken out). make_troops.py puts those turns on our bones.
"""
import os, sys
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
# CMU body -> our bone
BONES = {'root': 'pelvis', 'lowerback': 'spine_01', 'upperback': 'spine_02', 'thorax': 'spine_03', 'lowerneck': 'neck_01', 'head': 'head',
         'lclavicle': 'clavicle_l', 'lhumerus': 'upperarm_l', 'lradius': 'lowerarm_l', 'lhand': 'hand_l',
         'rclavicle': 'clavicle_r', 'rhumerus': 'upperarm_r', 'rradius': 'lowerarm_r', 'rhand': 'hand_r',
         'lfemur': 'thigh_l', 'ltibia': 'calf_l', 'lfoot': 'foot_l', 'ltoes': 'ball_l',
         'rfemur': 'thigh_r', 'rtibia': 'calf_r', 'rfoot': 'foot_r', 'rtoes': 'ball_r'}
LIMB = {'lhumerus': 'lradius', 'lradius': 'lwrist', 'rhumerus': 'rradius', 'rradius': 'rwrist', 'lfemur': 'ltibia', 'ltibia': 'lfoot', 'rfemur': 'rtibia', 'rtibia': 'rfoot'}
# name: (take, from second, to second, how). 'cycle' looks for whole strides inside the window, 'loop' blends the
# end into the start, 'once' plays straight through.
CLIPS = {
 'idle': ('077_02', 1, 14.4, 'loop'),            # feet apart, looking about
 'shift': ('056_04', 5.4, 12.2, 'loop'),         # easy, weight going from one leg to the other
 'ready': ('077_03', 4.6, 12.4, 'loop'),         # knees bent, leaning in, watching
 'patrol': ('016_15', 0, 9, 'cycle', (1.9, 2.7)), 'march': ('035_05', 0, 9, 'cycle', (1.8, 2.6)),
 'search': ('077_31', 2.6, 6.6, 'cycle', (1.4, 3)), 'aimWalk': ('037_01', 0, 9, 'cycle', (1, 1.7)),
 'jog': ('016_36', 0, 9, 'cycle', (.6, .85)), 'sprint': ('035_22', 0, 9, 'cycle', (.55, .8)),
 'back': ('006_06', 0, 9, 'cycle', (.8, 1.6)), 'strafeL': ('006_08', 0, 9, 'cycle', (.7, 1.5)), 'strafeR': ('006_08', 0, 9, 'cycle', (.7, 1.5)),
 'crouchWalk': ('077_14', .8, 9, 'cycle', (.9, 2.2)), 'turnL': ('069_16', 2, 7.4, 'cycle', (.8, 1.6)), 'turnR': ('069_18', 1.6, 7, 'cycle', (.8, 1.6)),
 # falls; a negative speed plays somebody getting up backwards
 'die1': ('128_09', .42, 1.32, 'once', 1), 'die2': ('077_16', 3.0, 6.1, 'once', -2.6), 'die3': ('128_09', .42, 1.32, 'once', 1),
}
MIRROR = {'strafeR', 'die3'}
FPS = 24
def quat(q):
    w, x, y, z = q[0], q[1], q[2], q[3]
    n = np.sqrt(w * w + x * x + y * y + z * z); w, x, y, z = w / n, x / n, y / n, z / n
    return np.moveaxis(np.array([[1 - 2 * (y * y + z * z), 2 * (x * y - w * z), 2 * (x * z + w * y)],
                                 [2 * (x * y + w * z), 1 - 2 * (x * x + z * z), 2 * (y * z - w * x)],
                                 [2 * (x * z - w * y), 2 * (y * z + w * x), 1 - 2 * (x * x + y * y)]]), (0, 1), (-2, -1))
def rotz(a):
    c, s = np.cos(a), np.sin(a); o = np.zeros_like(a)
    return np.moveaxis(np.array([[c, -s, o], [s, c, o], [o, o, o + 1]]), (0, 1), (-2, -1))
def ortho(m):
    u, _, v = np.linalg.svd(m); return u @ v
def between(a, b):
    """smallest turn taking direction a to b"""
    a, b = a / np.linalg.norm(a), b / np.linalg.norm(b); v, c = np.cross(a, b), a @ b
    k = np.array([[0, -v[2], v[1]], [v[2], 0, -v[0]], [-v[1], v[0], 0]]); return np.eye(3) + k + k @ k / (1 + c)

UP = np.array([[1, 0, 0], [0, 0, -1], [0, 1, 0]], float)     # their model stands y up facing z; ours z up facing -y
class Database:
    def __init__(self, h5, xml):
        import h5py, mujoco
        m = mujoco.MjModel.from_xml_path(xml); d = mujoco.MjData(m); mujoco.mj_kinematics(m, d)
        model = [m.body(i).name for i in range(1, m.nbody)]; root = d.xmat[1].reshape(3, 3)
        self.rest = {n: root.T @ d.xmat[i + 1].reshape(3, 3) for i, n in enumerate(model)}
        self.restp = {n: root.T @ (d.xpos[i + 1] - d.xpos[1]) for i, n in enumerate(model)}
        # The file leaves the root out (the hip joint is fixed to it) and has a face marker after the head.
        self.names = ['root'] + model[2:17] + ['face'] + model[17:]; self.at = {n: i for i, n in enumerate(self.names)}
        self.f = h5py.File(h5, 'r'); self.zero = None
    def take(self, name, a=0, b=1e9):
        """turns {bone: (n,3,3)} facing -y on average, hip positions (n,3), frame time"""
        g = self.f['CMU_' + name]; dt = float(g.attrs['dt']); w = g['walkers/walker_0']
        s = slice(int(a / dt), int(min(b / dt, g.attrs['num_steps'])))
        q = w['body_quaternions'][:].reshape(len(self.names), 4, -1)[:, :, s]; p = w['body_positions'][:].reshape(len(self.names), 3, -1)[:, :, s]
        turn = {n: quat(q[i]) @ self.rest[n].T @ UP.T for n, i in self.at.items() if n in BONES}
        return turn, p[self.at['root']].T, {n: p[i].T for n, i in self.at.items()}, dt
    @staticmethod
    def heading(turn):
        f = turn['root'] @ np.array([0, -1, 0]); return np.unwrap(np.arctan2(f[:, 0], -f[:, 1]))
    def calibrate(self, takes):
        """what every bone does while people simply stand: taken as our upright pose"""
        got = {}
        for name, a, b in takes:
            turn, *_ = self.take(name, a, b); h = self.heading(turn); R = rotz(-h)
            for n in turn: got.setdefault(n, []).append((R @ turn[n]).mean(0))
        self.zero = {}
        for n, l in got.items(): self.zero[n] = ortho(np.mean(l, 0))
        for s in 'lr':                               # feet: keep the natural turn-out, take out the slope
            f = self.zero[s + 'foot'] @ np.array([0, -1, 0]); out = rotz(np.arctan2(f[0], -f[1])).T
            for n in (s + 'foot', s + 'toes'): self.zero[n] = out @ self.zero[n]
    def clip(self, name, a, b, how, period=None, blend=.25):
        turn, hip, _, dt = self.take(name, a, b); n = len(hip); straight = how != 'once'
        if how == 'once' and period < 0: turn = {k: v[::-1] for k, v in turn.items()}; hip = hip[::-1]
        if how == 'once': dt /= abs(period)
        h = self.heading(turn)
        if straight:                                 # take the walk and its slow turns out, leave the sway
            t = np.arange(n); fit = np.polyfit(t, h, 2 if n * dt > 4 else 1); base = np.polyval(fit, t)
        else: base = np.full(n, h[0])
        R = rotz(-base)
        out = {}
        for k, m in turn.items():
            z = self.zero[k]
            if k in LIMB: M = m                      # limbs: direct, matched to our rest pose when applied
            else: M = m @ z.T
            out[BONES[k]] = R @ M
        t = np.arange(n); drift = np.stack([np.polyval(np.polyfit(t, hip[:, i], 3 if n * dt > 3 else 2), t) for i in (0, 1)], 1)
        side = np.einsum('nij,nj->ni', R[:, :2, :2], hip[:, :2] - (drift if straight else hip[:1, :2]))
        H = np.concatenate([side, hip[:, 2:]], 1)
        if how == 'once': return out, H, dt
        i0, i1 = 0, n - 1
        if how == 'cycle':                           # best matching pair of frames about one period apart
            feat = np.concatenate([out[b][:, :, :].reshape(n, -1) for b in ('thigh_l', 'thigh_r', 'calf_l', 'calf_r', 'spine_03', 'upperarm_l', 'upperarm_r')], 1)
            vel = np.gradient(feat, axis=0) * 3; feat = np.concatenate([feat, vel], 1); best = 1e9
            lo, hi = int(period[0] / dt), int(period[1] / dt)
            for i in range(0, n - lo):
                for j in range(i + lo, min(n, i + hi + 1)):
                    e = np.square(feat[i] - feat[j]).sum()
                    if e < best: best, i0, i1 = e, i, j
        L = i1 - i0; m = max(2, int(L * blend)); m = min(m, i0 + 0 if how == 'cycle' and i0 >= m else m)
        idx = np.arange(i0, i1)
        def close(x, rot):
            y = x[idx].copy()
            # the last part of the clip leans over to the frames that led up to its start
            for k in range(m):
                u = (k + 1) / (m + 1); u = u * u * (3 - 2 * u); src = i0 - m + k
                if src < 0:                          # nothing before the start: ease towards its first frame
                    tgt = x[i0]
                else: tgt = x[src]
                v = (1 - u) * y[L - m + k] + u * tgt; y[L - m + k] = ortho(v) if rot else v
            return y
        return {k: close(v, True) for k, v in out.items()}, close(H, False), dt
    def limbs(self):
        """rest directions of the limbs, for matching a skeleton with another rest pose"""
        return {BONES[a]: UP @ (self.restp[b] - self.restp[a]) / np.linalg.norm(self.restp[b] - self.restp[a]) for a, b in LIMB.items()}

STAND = [('040_12', 5, 60), ('041_10', 2, 30), ('077_02', 1, 14), ('026_03', 2, 16), ('016_31', 0, .2), ('035_01', 0, 3), ('083_33', 1, 10)]

def resample(x, dt, loop, rot):
    """to whole frames at FPS; loops close exactly on their first frame"""
    n = len(x); T = n * dt if loop else (n - 1) * dt; N = max(4, round(T * FPS)); src = np.concatenate([x, x[:1]]) if loop else x
    t = np.linspace(0, len(src) - 1, N + 1); i = np.minimum(t.astype(int), len(src) - 2); u = (t - i).reshape((-1,) + (1,) * (x.ndim - 1))
    y = src[i] * (1 - u) + src[i + 1] * u
    return ortho(y) if rot else y
FLIP = np.diag([-1., 1, 1])
def mirror(turns, hip):
    swap = lambda b: b[:-2] + {'_l': '_r', '_r': '_l'}[b[-2:]] if b[-2:] in ('_l', '_r') else b
    return {swap(k): FLIP @ v @ FLIP for k, v in turns.items()}, hip * np.array([-1, 1, 1])

def packed(R):
    """turns as quaternions in whole numbers, w first, each on the near side of the one before"""
    from scipy.spatial.transform import Rotation
    q = Rotation.from_matrix(R).as_quat()[:, [3, 0, 1, 2]]
    for i in range(1, len(q)):
        if q[i] @ q[i - 1] < 0: q[i] = -q[i]
    return np.round(q * 32767).astype(np.int16)

if __name__ == '__main__':
    D = Database(sys.argv[1], sys.argv[2]); D.calibrate(STAND); out = {}
    for b, v in D.limbs().items(): out['rest|' + b] = v.astype(np.float32)
    for name, (take, a, b, how, *rest) in CLIPS.items():
        turns, hip, dt = D.clip(take, a, b, how, *(rest or [None])); loop = how != 'once'
        if name in MIRROR: turns, hip = mirror(turns, hip)
        for k, v in turns.items(): out[name + '|' + k] = packed(resample(v, dt, loop, True))
        out[name + '|hip'] = resample(hip, dt, loop, False).astype(np.float32); print(name, take, 'frames', len(out[name + '|hip']), flush=True)
    np.savez_compressed(os.path.join(HERE, 'mocap.npz'), **out)

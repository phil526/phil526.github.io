// A light verlet ragdoll for a dead soldier. Twenty points sit on his joints, held together by sticks (the bones,
// plus braces that keep the torso and head from folding), with hinge limits so knees and elbows only bend the way
// they do. Points collide with the level's boxes (floors, walls, crates, stairs) as spheres. Each frame the
// skeleton is turned to follow the points: the pelvis, chest and head take their whole orientation from point
// triangles, the limbs swing from their animated pose onto the line between their two points (no twisting, so no
// flicker). Once he has settled the body goes to sleep and costs nothing.
import * as T from 'three'

const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z)
const STEP = 1 / 60, ITER = 7, FRIC = .65 * 9.8 * STEP * STEP
// point: [name, bone it starts at (or a rule), radius]
const PTS = {
  pelvis: .13, chest: .14, neck: .07, head: .1, headTop: .065,
  shoulder_l: .07, elbow_l: .05, wrist_l: .04, handEnd_l: .035, shoulder_r: .07, elbow_r: .05, wrist_r: .04, handEnd_r: .035,
  hip_l: .09, knee_l: .065, ankle_l: .05, toe_l: .04, hip_r: .09, knee_r: .065, ankle_r: .05, toe_r: .04,
}
const BONE_AT = { pelvis: 'pelvis', chest: 'spine_03', neck: 'neck_01', head: 'head', shoulder_l: 'upperarm_l', elbow_l: 'lowerarm_l', wrist_l: 'hand_l', shoulder_r: 'upperarm_r', elbow_r: 'lowerarm_r', wrist_r: 'hand_r', hip_l: 'thigh_l', knee_l: 'calf_l', ankle_l: 'foot_l', hip_r: 'thigh_r', knee_r: 'calf_r', ankle_r: 'foot_r' }
// sticks: kept at their starting length (k = stiffness)
const STICKS = [
  ['pelvis', 'chest'], ['chest', 'neck'], ['neck', 'head'], ['head', 'headTop'],
  ['chest', 'shoulder_l'], ['chest', 'shoulder_r'], ['shoulder_l', 'shoulder_r'], ['neck', 'shoulder_l'], ['neck', 'shoulder_r'],
  ['pelvis', 'hip_l'], ['pelvis', 'hip_r'], ['hip_l', 'hip_r'],
  ['shoulder_l', 'hip_l'], ['shoulder_r', 'hip_r'], ['shoulder_l', 'hip_r', .6], ['shoulder_r', 'hip_l', .6], ['chest', 'hip_l'], ['chest', 'hip_r'],
  ['shoulder_l', 'elbow_l'], ['elbow_l', 'wrist_l'], ['wrist_l', 'handEnd_l'], ['elbow_l', 'handEnd_l', .3],
  ['shoulder_r', 'elbow_r'], ['elbow_r', 'wrist_r'], ['wrist_r', 'handEnd_r'], ['elbow_r', 'handEnd_r', .3],
  ['hip_l', 'knee_l'], ['knee_l', 'ankle_l'], ['ankle_l', 'toe_l'], ['knee_l', 'toe_l'],
  ['hip_r', 'knee_r'], ['knee_r', 'ankle_r'], ['ankle_r', 'toe_r'], ['knee_r', 'toe_r'],
]
// the other man's body as capsules [point, point, radius] for bodies landing on bodies
const CAPS = [['pelvis', 'chest', .17], ['chest', 'neck', .15], ['head', 'headTop', .11], ['shoulder_l', 'shoulder_r', .1], ['hip_l', 'hip_r', .12],
  ['hip_l', 'knee_l', .09], ['knee_l', 'ankle_l', .07], ['hip_r', 'knee_r', .09], ['knee_r', 'ankle_r', .07],
  ['shoulder_l', 'elbow_l', .065], ['elbow_l', 'wrist_l', .055], ['shoulder_r', 'elbow_r', .065], ['elbow_r', 'wrist_r', .055]]
// braces that only push apart (the spine and neck cannot fold flat, a limb cannot fold through itself)
const MINS = [['pelvis', 'neck', .88], ['chest', 'headTop', .86], ['pelvis', 'head', .8], ['hip_l', 'ankle_l', .45], ['hip_r', 'ankle_r', .45], ['shoulder_l', 'wrist_l', .35], ['shoulder_r', 'wrist_r', .35], ['head', 'shoulder_l', .8], ['head', 'shoulder_r', .8], ['knee_l', 'chest', .6], ['knee_r', 'chest', .6], ['ankle_l', 'chest', .62], ['ankle_r', 'chest', .62]]

const _q3 = V(), _r3 = V(), _f3 = V(), _h3 = V(), _a = V(), _b = V(), _c = V(), _d = V(), _q = new T.Quaternion(), _q2 = new T.Quaternion(), _m = new T.Matrix4(), _m0 = new T.Matrix4()
function frame(m, dir, up) {
  const y = _a.copy(dir).normalize(), x = _b.copy(up).addScaledVector(y, -up.dot(y)); if (x.lengthSq() < 1e-8) x.set(1, 0, 0); x.normalize()
  const z = _c.copy(x).cross(y); return m.makeBasis(x, y, z)
}

export class Ragdoll {
  // e: the soldier; boxes: the level's collision boxes; vel: his body velocity; pushes: [{ at: Vector3, v: Vector3, r }]
  constructor(e, world, vel = V(), pushes = [], opt = {}) {
    this.e = e; this.world = world; this.others = opt.others || []; this.sleep = 0; this.asleep = false; this.acc = 0; this.t = 0
    e.g.updateMatrixWorld(true)
    const B = e.bones, w = n => B[n].getWorldPosition(V())
    const P = this.p = {}
    for (const k in BONE_AT) P[k] = w(BONE_AT[k])
    const fwd = V(Math.sin(e.yaw), 0, Math.cos(e.yaw))
    P.headTop = P.head.clone().addScaledVector(_d.copy(P.head).sub(P.neck).normalize(), .18)
    for (const s of ['l', 'r']) {
      P['handEnd_' + s] = P['wrist_' + s].clone().addScaledVector(_d.copy(P['wrist_' + s]).sub(P['elbow_' + s]).normalize(), .1)
      P['toe_' + s] = P['ankle_' + s].clone().addScaledVector(fwd, .14).add(V(0, -.05, 0))
    }
    this.names = Object.keys(PTS)
    this.prev = {}; this.r = PTS
    for (const n of this.names) this.prev[n] = P[n].clone().addScaledVector(vel, -STEP)
    for (const pu of pushes) for (const n of this.names) {
      const d = P[n].distanceTo(pu.at), k = Math.max(0, 1 - d / (pu.r || .5)); if (k > 0) this.prev[n].addScaledVector(pu.v, -STEP * k)
    }
    // the legs go at once: the knees are knocked forward and down (a body without muscle tone folds at the
    // knees first), with a little randomness so no two falls are the same
    if (opt.buckle) for (const s of ['l', 'r']) {
      const k = opt.buckle * (.7 + Math.random() * .6)
      this.prev['knee_' + s].addScaledVector(fwd, -STEP * 1.3 * k).add(V(0, STEP * .7 * k, 0))
      this.prev['ankle_' + s].addScaledVector(fwd, STEP * .4 * k)
    }
    // the legs give: everything above the knees is already on its way down
    if (opt.drop) for (const n of this.names) if (!/knee|ankle|toe/.test(n)) this.prev[n].y += STEP * opt.drop
    // a running man's feet stop on the ground while the rest of him carries on: tip the top half forward
    { const sp = Math.hypot(vel.x, vel.z); if (sp > 2) for (const n of ['chest', 'neck', 'head', 'headTop', 'shoulder_l', 'shoulder_r']) this.prev[n].addScaledVector(vel, -STEP * .35) }
    if (opt.twist) { const r0 = V(Math.cos(e.yaw), 0, -Math.sin(e.yaw)); for (const n of ['shoulder_l', 'shoulder_r']) this.prev[n].addScaledVector(r0, (n.endsWith('l') ? 1 : -1) * STEP * opt.twist) }
    this.sticks = STICKS.map(([a, b, k = 1]) => [a, b, P[a].distanceTo(P[b]), k])
    this.mins = MINS.map(([a, b, f]) => [a, b, P[a].distanceTo(P[b]) * f])
    // hinge signs: which way knees and elbows bend, measured on a reference standing pose (not his current one)
    const right = V(Math.cos(e.yaw), 0, -Math.sin(e.yaw))
    this.kneeSign = Math.sign(_a.copy(V(0, -1, 0)).cross(fwd.clone().negate()).dot(right)) || 1
    this.elbowSign = Math.sign(_a.copy(V(0, -1, 0)).cross(fwd).dot(right)) || 1
    if (Math.sign(right.dot(_d.copy(P.hip_r).sub(P.hip_l))) < 0) this.flip = true   // in case the rig's left and right are mirrored
    // which way his front faces, worked out from the points (so the hip limits know front from back)
    { const up = _a.copy(P.chest).sub(P.pelvis), rt = _b.copy(P.hip_r).sub(P.hip_l); if (this.flip) rt.negate(); this.fwdSign = Math.sign(_c.copy(up).cross(rt).dot(fwd)) || 1 }
    // the gun hand: the barrel, in the hand's own space (so a dropped rifle can be turned to lie flat)
    if (e.muzzle && B.hand_r) { const hq = B.hand_r.getWorldQuaternion(new T.Quaternion()); this.barrel = e.muzzle.getWorldPosition(V()).sub(w('hand_r')).normalize().applyQuaternion(hq.invert()) }
    // the boxes near him (refreshed if he slides far)
    this.near(P.pelvis)
    // each driven bone: its starting world rotation and, for limbs, the axis in its own space that points at its target
    this.drive = []
    const full = [['pelvis', 'pelvis', 'chest', 'hip_l', 'hip_r'], ['spine_03', 'chest', 'neck', 'shoulder_l', 'shoulder_r']]
    for (const [bn, o, aim, ul, ur] of full) {
      const b = B[bn], q0 = b.getWorldQuaternion(new T.Quaternion())
      const m0 = frame(new T.Matrix4(), _d.copy(P[aim]).sub(P[o]), V().copy(P[ur]).sub(P[ul]))
      this.drive.push({ b, full: true, o, aim, ul, ur, q0, m0t: m0.clone().transpose() })
    }
    const swing = [['neck_01', 'neck', 'head'], ['head', 'head', 'headTop'],
      ['upperarm_l', 'shoulder_l', 'elbow_l'], ['lowerarm_l', 'elbow_l', 'wrist_l'], ['hand_l', 'wrist_l', 'handEnd_l'],
      ['upperarm_r', 'shoulder_r', 'elbow_r'], ['lowerarm_r', 'elbow_r', 'wrist_r'], ['hand_r', 'wrist_r', 'handEnd_r'],
      ['thigh_l', 'hip_l', 'knee_l'], ['calf_l', 'knee_l', 'ankle_l'], ['foot_l', 'ankle_l', 'toe_l'],
      ['thigh_r', 'hip_r', 'knee_r'], ['calf_r', 'knee_r', 'ankle_r'], ['foot_r', 'ankle_r', 'toe_r']]
    for (const [bn, o, aim] of swing) {
      const b = B[bn]; if (!b) continue
      const qw = b.getWorldQuaternion(new T.Quaternion())
      const axis = _d.copy(P[aim]).sub(P[o]).normalize().applyQuaternion(qw.clone().invert()).clone()
      this.drive.push({ b, o, aim, axis })
    }
  }
  near(c) {
    this.nc = c.clone(); const R = 3.2
    this.boxes = this.world.boxes.filter(b => !(b.door && this.world.noDoors) && b.max.x > c.x - R && b.min.x < c.x + R && b.max.z > c.z - R && b.min.z < c.z + R && b.max.y > c.y - 3 && b.min.y < c.y + 3)
  }
  // push every point out of the boxes it is inside; returns true for points resting on a top face
  collide(n) {
    const p = this.p[n], r = this.r[n]; let floor = false
    for (const b of this.boxes) {
      const cx = Math.max(b.min.x, Math.min(p.x, b.max.x)), cy = Math.max(b.min.y, Math.min(p.y, b.max.y)), cz = Math.max(b.min.z, Math.min(p.z, b.max.z))
      let dx = p.x - cx, dy = p.y - cy, dz = p.z - cz, d2 = dx * dx + dy * dy + dz * dz
      if (d2 >= r * r) continue
      if (d2 > 1e-10) { const d = Math.sqrt(d2), k = (r - d) / d; p.x += dx * k; p.y += dy * k; p.z += dz * k; if (dy > 0 && dy * dy > (dx * dx + dz * dz)) floor = true }
      else {
        // centre inside the box: out through the nearest face (up for a floor it has sunk into)
        const f = [[p.x - b.min.x, 'x', b.min.x - r], [b.max.x - p.x, 'x', b.max.x + r], [b.max.y - p.y, 'y', b.max.y + r], [p.z - b.min.z, 'z', b.min.z - r], [b.max.z - p.z, 'z', b.max.z + r]]
        f.sort((u, v) => u[0] - v[0]); p[f[0][1]] = f[0][2]; if (f[0][1] === 'y') floor = true
      }
    }
    return floor
  }
  hinge(a, b, c, sign) {
    // knees and elbows bend one way. A few degrees past straight is allowed (real joints give a little); beyond
    // that the middle point is eased back towards the straight line, sharing the move with both ends so the limb
    // keeps its momentum, and most of the move is taken out of the velocity too, so the correction adds no energy
    const P = this.p, R = this.prev, right = _d.copy(P.hip_r).sub(P.hip_l); if (this.flip) right.negate(); right.normalize()
    const u = _a.copy(P[b]).sub(P[a]), v = _b.copy(P[c]).sub(P[b])
    const lu = u.length(), lv = v.length(); if (lu < 1e-5 || lv < 1e-5) return
    const s = _c.copy(u).cross(v).dot(right) * sign / (lu * lv)
    if (s > -.09) return
    const ac = _c.copy(P[c]).sub(P[a]), t = Math.max(0, Math.min(1, u.dot(ac) / (ac.lengthSq() || 1)))
    const m = _b.copy(P[b]).sub(P[a]).addScaledVector(ac, -t).multiplyScalar(.3)
    P[b].sub(m); R[b].addScaledVector(m, -.7)
    m.multiplyScalar(.5); P[a].add(m); P[c].add(m); R[a].addScaledVector(m, .7); R[c].addScaledVector(m, .7)
  }
  // keep the bone a-b within maxA (radians) of the direction ref (unit). The points in carry (the rest of the
  // limb) move with b, so the limb turns as one piece; the move is taken out of the velocity, adding no energy.
  // side: the axis to turn about when the bone points straight away from ref (where the turn is undefined)
  cone(a, b, ref, maxA, side, carry = []) {
    const P = this.p, R = this.prev, v = _a.copy(P[b]).sub(P[a]), L = v.length(); if (L < 1e-5) return
    v.divideScalar(L); const c = v.dot(ref); if (c >= Math.cos(maxA)) return
    const ax = _b.copy(v).cross(ref); if (ax.lengthSq() < .04) { ax.copy(side); if (_d.copy(side).cross(ref).dot(v) < 0) ax.negate() } ax.normalize()
    const want = _c.copy(ref).applyAxisAngle(ax, -maxA).multiplyScalar(L).add(P[a])
    const dx = (want.x - P[b].x) * .35, dy = (want.y - P[b].y) * .35, dz = (want.z - P[b].z) * .35
    for (const n of [b, ...carry]) { const p = P[n], q = R[n]; p.x += dx; p.y += dy; p.z += dz; q.x += dx * .9; q.y += dy * .9; q.z += dz * .9 }
  }
  limits() {
    const P = this.p, up = _q3.copy(P.chest).sub(P.pelvis).normalize(), rt = _r3.copy(P.hip_r).sub(P.hip_l); if (this.flip) rt.negate(); rt.normalize()
    const fw = _f3.copy(up).cross(rt).multiplyScalar(this.fwdSign).normalize()
    // (the hips are limited by braces in MINS: a hard cone on them made the legs flail)
    // the neck and head only tip so far off the line of the spine
    const nk = _h3.copy(P.neck).sub(P.chest).normalize(); this.cone('neck', 'head', nk, .8, rt, ['headTop'])
    const hd = _h3.copy(P.head).sub(P.neck).normalize(); this.cone('head', 'headTop', hd, .5, rt)
    // shoulders: an arm cannot swing far up behind the back
    const shRef = _h3.copy(up).negate().multiplyScalar(Math.cos(.5)).addScaledVector(fw, Math.sin(.5)).normalize()
    { this.cone('shoulder_l', 'elbow_l', shRef, 2.3, rt, ['wrist_l', 'handEnd_l']); this.cone('shoulder_r', 'elbow_r', shRef, 2.3, rt, ['wrist_r', 'handEnd_r']) }
  }
  // other bodies lying near: his points are pushed off theirs, so bodies pile instead of passing through
  // other bodies: each of his points is kept out of the other man's limbs and torso, treated as capsules (a body
  // that lands on another drapes over it instead of sinking in); eased out over a few steps so nothing is thrown
  bodies() {
    for (const o of this.others) {
      if (o === this || o.p.pelvis.distanceTo(this.p.pelvis) > 2.4) continue
      for (const n of this.names) {
        const p = this.p[n], r = this.r[n] * .8
        for (const [a, b, cr] of CAPS) {
          const A = o.p[a], B = o.p[b]
          const bx = B.x - A.x, by = B.y - A.y, bz = B.z - A.z, L2 = bx * bx + by * by + bz * bz
          let t = L2 > 1e-8 ? ((p.x - A.x) * bx + (p.y - A.y) * by + (p.z - A.z) * bz) / L2 : 0; t = t < 0 ? 0 : t > 1 ? 1 : t
          const dx = p.x - (A.x + bx * t), dy = p.y - (A.y + by * t), dz = p.z - (A.z + bz * t), d2 = dx * dx + dy * dy + dz * dz, rr = r + cr
          if (d2 >= rr * rr) continue
          let d = Math.sqrt(d2), nx, ny, nz
          if (d < 1e-5) { nx = 0; ny = 1; nz = 0; d = 0 } else { nx = dx / d; ny = dy / d; nz = dz / d }
          const k = (rr - d) * .5, pv = this.prev[n]; p.x += nx * k; p.y += ny * k; p.z += nz * k; pv.x += nx * k; pv.y += ny * k; pv.z += nz * k
        }
      }
    }
  }
  step(dt) {
    if (this.asleep) return
    this.t += dt; this.acc = Math.min(this.acc + dt, STEP * 4)
    while (this.acc >= STEP) { this.acc -= STEP; this.sub() }
    this.pose()
  }
  sub() {
    const P = this.p, R = this.prev; let move = 0
    // once he is down, the last of the motion is soaked up quickly (a limp body does not wobble)
    const damp = this.t > 1.1 ? .955 : .995
    for (const n of this.names) {
      const p = P[n], q = R[n]
      const vx = (p.x - q.x) * damp, vy = (p.y - q.y) * damp, vz = (p.z - q.z) * damp
      q.copy(p); p.x += vx; p.y += vy - 9.8 * STEP * STEP; p.z += vz
      move = Math.max(move, vx * vx + vy * vy + vz * vz)
    }
    for (let it = 0; it < ITER; it++) {
      for (const [a, b, L, k] of this.sticks) {
        const pa = P[a], pb = P[b], d = _a.copy(pb).sub(pa), l = d.length() || 1e-6, f = (l - L) / l * .5 * k
        pa.addScaledVector(d, f); pb.addScaledVector(d, -f)
      }
      for (const [a, b, L] of this.mins) {
        const pa = P[a], pb = P[b], d = _a.copy(pb).sub(pa), l = d.length() || 1e-6; if (l >= L) continue
        const f = (l - L) / l * .5; pa.addScaledVector(d, f); pb.addScaledVector(d, -f)
      }
      for (const s of ['l', 'r']) { this.hinge('hip_' + s, 'knee_' + s, 'ankle_' + s, this.kneeSign); this.hinge('shoulder_' + s, 'elbow_' + s, 'wrist_' + s, this.elbowSign) }
      this.limits()
      if (it >= ITER - 3 && this.others.length) this.bodies()
      for (const n of this.names) {
        if (this.collide(n) && it === ITER - 1) {
          // friction on the ground: most of the sideways speed goes (cloth and kit on concrete)
          const q = R[n], p = P[n], vx = p.x - q.x, vz = p.z - q.z, sp = Math.hypot(vx, vz), keep = sp > 1e-9 ? Math.max(0, sp - FRIC) / sp * (this.t > 1.1 ? .4 : .95) : 0; q.x = p.x - vx * keep; q.z = p.z - vz * keep
        }
      }
    }
    if (P.pelvis.distanceTo(this.nc) > 1.2) this.near(P.pelvis)
    // asleep once nothing has moved for a while (and never wakes, so a still body cannot twitch)
    if (move < 1e-6 && this.t > .8) { if ((this.sleep += STEP) > .5) this.asleep = true } else this.sleep = 0
    if (this.t > 12) this.asleep = true
  }
  // turn the skeleton to follow the points
  pose() {
    const P = this.p
    for (const d of this.drive) {
      const b = d.b, par = b.parent
      par.updateWorldMatrix(true, false)
      const pq = par.getWorldQuaternion(_q2)
      let wq
      if (d.full) {
        const m = frame(_m, _d.copy(P[d.aim]).sub(P[d.o]), V().copy(P[d.ur]).sub(P[d.ul]))
        wq = _q.setFromRotationMatrix(_m0.multiplyMatrices(m, d.m0t)).multiply(d.q0)
        if (b === this.e.bones.pelvis) b.position.copy(par.worldToLocal(P.pelvis.clone()))
      } else {
        // keep his animated local rotation under the new parent, then swing the bone onto its target line
        wq = _q.copy(pq).multiply(b.quaternion)
        const cur = _a.copy(d.axis).applyQuaternion(wq), want = _b.copy(P[d.aim]).sub(P[d.o]).normalize()
        wq.premultiply(new T.Quaternion().setFromUnitVectors(cur, want))
      }
      // the rifle hand: turn it about the forearm so the gun lies down rather than standing on its stock
      if (this.barrel && b === this.e.bones.hand_r && this.t > .25) {
        const ax = _a.copy(P.handEnd_r).sub(P.wrist_r).normalize(), br = _b.copy(this.barrel).applyQuaternion(wq)
        const perp = br.addScaledVector(ax, -br.dot(ax)); const pl = perp.length()
        if (pl > .2) {
          perp.divideScalar(pl)
          const flat = _c.set(0, 1, 0).cross(ax); if (flat.lengthSq() > 1e-4) {
            flat.normalize(); if (flat.dot(perp) < 0) flat.negate()
            const ang = Math.acos(Math.max(-1, Math.min(1, perp.dot(flat)))), sgn = Math.sign(_d.copy(perp).cross(flat).dot(ax)) || 1
            this.gunTw = (this.gunTw || 0) + (ang * sgn - (this.gunTw || 0)) * Math.min(1, (this.t - .25) * 2)
            wq.premultiply(new T.Quaternion().setFromAxisAngle(ax, ang * sgn * Math.min(1, (this.t - .25) * 1.5)))
          }
        }
      }
      b.quaternion.copy(pq.invert().multiply(wq))
      b.updateMatrixWorld(true)
    }
  }
}

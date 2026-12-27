// The wet world for the rain chapters: lamps throw long broken streaks of light across wet ground towards the
// viewer (the way a street lamp smears down a wet road), and rain rings open and fade on the ground around you.
// Cheap on purpose: one instanced mesh of streaks re-aimed at the camera each frame, one instanced mesh of rings.
import * as T from 'three'

let streakTex, ringTex
function tex() {
  if (streakTex) return
  { const c = document.createElement('canvas'); c.width = 64; c.height = 512; const g = c.getContext('2d')
    // brightest at the lamp's foot (top of the texture), breaking up into ripples as it runs towards you
    for (let y = 0; y < 512; y++) {
      const f = y / 512, a = Math.pow(1 - f, 1.6) * (.55 + .45 * Math.sin(y * .37 + Math.sin(y * .05) * 4) ** 2)
      const w = 8 + 22 * (1 - f) * (.6 + .4 * Math.sin(y * .11))
      const gr = g.createLinearGradient(32 - w, 0, 32 + w, 0); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(.5, `rgba(255,255,255,${a})`); gr.addColorStop(1, 'rgba(255,255,255,0)')
      g.fillStyle = gr; g.fillRect(0, y, 64, 1)
    }
    g.globalCompositeOperation = 'destination-out'
    for (let i = 0; i < 140; i++) { g.fillStyle = `rgba(0,0,0,${.3 + Math.random() * .6})`; g.fillRect(Math.random() * 64, Math.random() * 512, 6 + Math.random() * 30, 1 + Math.random() * 3) }
    streakTex = new T.CanvasTexture(c); streakTex.colorSpace = T.SRGBColorSpace }
  { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d')
    g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = 3; g.beginPath(); g.arc(32, 32, 26, 0, 7); g.stroke()
    g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 2; g.beginPath(); g.arc(32, 32, 17, 0, 7); g.stroke()
    ringTex = new T.CanvasTexture(c) }
}

// lamps: the world's lamp list; keep(l) picks the ones that stand over wet open ground; ground(x, z) gives the surface height
export function wetWorld(scene, lamps, { keep = () => true, ground = () => 0, dry = () => false, k = 1 } = {}) {
  tex()
  const L = lamps.filter(l => l.power > 0 && keep(l)), N = Math.min(L.length, 48)
  const sm = new T.MeshBasicMaterial({ map: streakTex, transparent: true, depthWrite: false, blending: T.AdditiveBlending, polygonOffset: true, polygonOffsetFactor: -6, fog: true, toneMapped: true })
  const sg = new T.PlaneGeometry(1, 1); sg.translate(0, -.5, 0); sg.rotateX(-Math.PI / 2)   // origin at the lamp's foot, running out along +z
  const streaks = new T.InstancedMesh(sg, sm, Math.max(1, N)); streaks.frustumCulled = false; streaks.renderOrder = 3
  const col = new T.Color()
  for (let i = 0; i < N; i++) streaks.setColorAt(i, col.copy(L[i].color).multiplyScalar(0))
  const NR = 70, rm = new T.MeshBasicMaterial({ map: ringTex, transparent: true, depthWrite: false, blending: T.AdditiveBlending, color: 0x8c96a8, polygonOffset: true, polygonOffsetFactor: -6 })
  const rg = new T.PlaneGeometry(1, 1); rg.rotateX(-Math.PI / 2)
  const rings = new T.InstancedMesh(rg, rm, NR); rings.frustumCulled = false; rings.renderOrder = 3
  const life = new Float32Array(NR).map(() => Math.random()), rp = Array.from({ length: NR }, () => new T.Vector3(0, -999, 0)), rs = new Float32Array(NR)
  for (let i = 0; i < NR; i++) rings.setColorAt(i, col.setScalar(0))
  const grp = new T.Group(); grp.add(streaks, rings); scene.add(grp)
  const m = new T.Matrix4(), q = new T.Quaternion(), s = new T.Vector3(), p = new T.Vector3(), up = new T.Vector3(0, 1, 0)
  return {
    obj: grp,
    update(dt, cam) {
      const c = cam.position
      for (let i = 0; i < N; i++) {
        const l = L[i], gy = l.gy ??= [[1.3, 0], [-1.3, 0], [0, 1.3], [0, -1.3]].map(([a, b]) => ground(l.p.x + a, l.p.z + b, l.p.y)).sort((a, b) => b - a)[1],   // the ground round its foot, not the top of its own pole
        dx = c.x - l.p.x, dz = c.z - l.p.z, d = Math.hypot(dx, dz)
        // the streak runs from under the lamp straight at you: longer when the lamp is high and you are low and far
        const h = Math.max(.5, l.p.y - gy), ey = Math.max(.4, c.y - gy), len = Math.min(d * .92, h * d / (h + ey) * 1.9 + 1.5)
        const fade = l.on === false || d > 70 ? 0 : Math.min(1, (70 - d) / 20) * Math.min(1, d / 2.5)
        q.setFromAxisAngle(up, Math.atan2(dx, dz)); s.set(.5 + h * .1, 1, len); p.set(l.p.x, gy + .02, l.p.z)
        streaks.setMatrixAt(i, m.compose(p, q, s))
        streaks.setColorAt(i, col.copy(l.color).multiplyScalar(fade * Math.min(1.4, l.power / 14) * .5 * k))
      }
      streaks.instanceMatrix.needsUpdate = true; if (streaks.instanceColor) streaks.instanceColor.needsUpdate = true
      const fy = c.y - 1.6
      for (let i = 0; i < NR; i++) {
        life[i] -= dt * 1.6
        if (life[i] <= 0) { life[i] = 1; const a = Math.random() * 6.283, r = .8 + Math.random() * 6; const x = c.x + Math.cos(a) * r, z = c.z + Math.sin(a) * r
          rp[i].set(x, dry(x, z) ? -999 : ground(x, z, fy) + .025, z); rs[i] = .12 + Math.random() * .22 }
        const t = 1 - life[i], sz = rs[i] * (.3 + t * 2.2)
        rings.setMatrixAt(i, m.compose(rp[i], q.identity(), s.set(sz, 1, sz)))
        rings.setColorAt(i, col.setScalar(life[i] * life[i] * .9 * k))
      }
      rings.instanceMatrix.needsUpdate = true; if (rings.instanceColor) rings.instanceColor.needsUpdate = true
    },
    dispose() { scene.remove(grp); sg.dispose(); sm.dispose(); rg.dispose(); rm.dispose() },
  }
}

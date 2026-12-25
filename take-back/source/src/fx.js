// Shot effects: tracers, plaster dust and sparks where rounds land, bullet holes that stay, blood mist and
// spatter, and the dust that hangs in the air of every room.
import * as T from 'three'
import { decalTex, glowTex } from './kit.js'
import * as A from './audio.js'

const V = (x, y, z) => new T.Vector3(x, y, z)
export class FX {
  constructor(scene) {
    this.scene = scene; this.live = []
    this.tracerMat = new T.MeshBasicMaterial({ color: new T.Color(6, 4.2, 2.2), transparent: true, blending: T.AdditiveBlending, depthWrite: false })
    this.tracerGeo = new T.CylinderGeometry(.006, .006, 1, 4, 1, true); this.tracerGeo.rotateX(Math.PI / 2); this.tracerGeo.translate(0, 0, .5)
    this.puffMat = new T.SpriteMaterial({ map: smokeTex(), color: 0x9a948a, transparent: true, depthWrite: false, opacity: .7 })
    this.bloodMat = new T.SpriteMaterial({ map: smokeTex(), color: 0x5a0a08, transparent: true, depthWrite: false, opacity: .85 })
    this.sparkMat = new T.SpriteMaterial({ map: glowTex(), color: new T.Color(5, 3, 1.2), blending: T.AdditiveBlending, transparent: true, depthWrite: false })
    // bullet holes and blood splats: one instanced mesh, recycled
    this.decalN = 160; this.decalI = 0
    const dg = new T.PlaneGeometry(1, 1)
    const uvs = dg.attributes.uv
    this.holes = new T.InstancedMesh(dg, new T.MeshStandardMaterial({ map: decalTex(), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, roughness: .9 }), this.decalN)
    this.holes.material.onBeforeCompile = s => {
      s.vertexShader = 'attribute float atlas;\n' + s.vertexShader.replace('#include <uv_vertex>', '#include <uv_vertex>\n#ifdef USE_MAP\nvMapUv=vec2(uv.x*.25+atlas*.25,uv.y);\n#endif')
    }
    this.atlas = new Float32Array(this.decalN); this.holes.geometry.setAttribute('atlas', new T.InstancedBufferAttribute(this.atlas, 1))
    const zero = new T.Matrix4().makeScale(0, 0, 0); for (let i = 0; i < this.decalN; i++) this.holes.setMatrixAt(i, zero)
    this.holes.frustumCulled = false; this.holes.renderOrder = 2; scene.add(this.holes)
    this.motes = makeMotes(); scene.add(this.motes)
  }
  tracer(a, b, enemy) {
    const d = b.clone().sub(a), L = d.length(); if (L < 1) return
    const m = new T.Mesh(this.tracerGeo, this.tracerMat); m.position.copy(a); m.lookAt(b)
    const seg = Math.min(L, enemy ? 6 : 4); m.scale.set(1, 1, seg)
    this.scene.add(m); this.live.push({ m, t: 0, life: Math.min(.12, L / 400 + .03), a: a.clone(), dir: d.normalize(), L, seg, kind: 'tracer' })
  }
  decal(p, n, kind, size) {
    const i = this.decalI++ % this.decalN
    const q = new T.Quaternion().setFromUnitVectors(V(0, 0, 1), n), r = new T.Quaternion().setFromAxisAngle(V(0, 0, 1), Math.random() * 6.3)
    q.multiply(r)
    this.holes.setMatrixAt(i, new T.Matrix4().compose(p.clone().addScaledVector(n, .004), q, V(size, size, 1)))
    this.atlas[i] = kind; this.holes.geometry.attributes.atlas.needsUpdate = true; this.holes.instanceMatrix.needsUpdate = true
  }
  impact(p, n, loud = true) {
    this.decal(p, n, Math.random() < .5 ? 0 : 1, .07 + Math.random() * .04)
    for (let i = 0; i < 3; i++) {
      const s = new T.Sprite(this.puffMat.clone()); s.position.copy(p).addScaledVector(n, .05); s.scale.setScalar(.1)
      this.scene.add(s); this.live.push({ m: s, t: 0, life: .7 + Math.random() * .5, v: n.clone().multiplyScalar(.6 + Math.random() * .6).add(V((Math.random() - .5) * .4, Math.random() * .4, (Math.random() - .5) * .4)), grow: 1.1, kind: 'puff' })
    }
    if (Math.random() < .5) for (let i = 0; i < 5; i++) {
      const s = new T.Sprite(this.sparkMat); s.position.copy(p); s.scale.setScalar(.03)
      this.scene.add(s); this.live.push({ m: s, t: 0, life: .15 + Math.random() * .15, v: n.clone().multiplyScalar(2 + Math.random() * 3).add(V((Math.random() - .5) * 3, Math.random() * 2, (Math.random() - .5) * 3)), g: 9, kind: 'spark' })
    }
    if (loud) A.impact(p, false)
  }
  blood(p, dir, world) {
    for (let i = 0; i < 4; i++) {
      const s = new T.Sprite(this.bloodMat.clone()); s.position.copy(p); s.scale.setScalar(.12)
      this.scene.add(s); this.live.push({ m: s, t: 0, life: .45 + Math.random() * .3, v: dir.clone().multiplyScalar(1.2 + Math.random()).add(V((Math.random() - .5) * .8, Math.random() * .6, (Math.random() - .5) * .8)), grow: 1.4, g: 2, kind: 'puff' })
    }
    if (world) { const h = world.ray(p, dir, 3); if (h) this.decal(p.clone().addScaledVector(dir, h.t), h.n, 2 + (Math.random() * 2 | 0), .5 + Math.random() * .4) }
    A.impact(p, true)
  }
  pool(p, world) { this.decal(V(p.x, world.ground(p.x, p.z, p.y + .5) + .01, p.z), V(0, 1, 0), 3, 1.1 + Math.random() * .4) }
  whiz(from, to) {
    // a crack past the ear when a round goes close
    A.noise({ len: .09, freq: 3200, q: 1.5, vol: .12, type: 'highpass', decay: 2 })
  }
  update(dt, camera) {
    for (let i = this.live.length; i--;) {
      const e = this.live[i]; e.t += dt
      if (e.t >= e.life) { this.scene.remove(e.m); this.live.splice(i, 1); continue }
      const k = e.t / e.life
      if (e.kind === 'tracer') { const pos = Math.min(e.L - e.seg, (e.L) * k); e.m.position.copy(e.a).addScaledVector(e.dir, pos) }
      else {
        if (e.g) e.v.y -= e.g * dt
        e.m.position.addScaledVector(e.v, dt); e.v.multiplyScalar(Math.exp(-dt * 3))
        if (e.kind === 'puff') { e.m.scale.multiplyScalar(1 + dt * e.grow); e.m.material.opacity = .7 * (1 - k) }
      }
    }
    // dust motes ride along with the camera
    this.motes.material.uniforms.t.value += dt
    this.motes.material.uniforms.cam.value.copy(camera.position)
  }
  setMotes(color, amount) { this.motes.material.uniforms.c.value.set(color); this.motes.material.uniforms.k.value = amount }
}
let _smoke
function smokeTex() {
  if (_smoke) return _smoke
  const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d')
  for (let i = 0; i < 14; i++) { const gx = 32 + (Math.random() - .5) * 26, gy = 32 + (Math.random() - .5) * 26, r = 8 + Math.random() * 14, gr = x.createRadialGradient(gx, gy, 0, gx, gy, r); gr.addColorStop(0, 'rgba(255,255,255,.35)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, 64, 64) }
  return (_smoke = new T.CanvasTexture(c))
}
function makeMotes() {
  const n = 500, pos = new Float32Array(n * 3)
  for (let i = 0; i < n; i++) { pos[i * 3] = (Math.random() - .5) * 12; pos[i * 3 + 1] = (Math.random() - .5) * 6; pos[i * 3 + 2] = (Math.random() - .5) * 12 }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(pos, 3))
  const m = new T.ShaderMaterial({
    uniforms: { t: { value: 0 }, c: { value: new T.Color(1, .9, .75) }, k: { value: .5 }, cam: { value: new T.Vector3() } },
    vertexShader: `uniform float t;uniform vec3 cam;varying float vA;void main(){vec3 p=position;p.x+=sin(t*.2+p.y*1.3)*.3;p.y+=sin(t*.13+p.x)*.2-t*.03;p.z+=cos(t*.17+p.y)*.3;
      // wrap the field round the camera
      vec3 w=mod(p-cam+vec3(6.,3.,6.),vec3(12.,6.,12.))-vec3(6.,3.,6.);vec4 mv=viewMatrix*vec4(w+cam,1.);
      gl_Position=projectionMatrix*mv;float d=-mv.z;gl_PointSize=clamp(28./d,1.,6.);vA=smoothstep(6.,1.,d)*smoothstep(.2,.8,d);}`,
    fragmentShader: 'uniform vec3 c;uniform float k;varying float vA;void main(){float r=length(gl_PointCoord-.5);gl_FragColor=vec4(c*k*vA*smoothstep(.5,.0,r),1.);}',
    transparent: true, depthWrite: false, blending: T.AdditiveBlending,
  })
  const p = new T.Points(g, m); p.frustumCulled = false; p.matrixAutoUpdate = false; return p
}

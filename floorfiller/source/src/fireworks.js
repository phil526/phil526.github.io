// Festival finale (v0.11): fireworks over the estuary when the last set of the weekend ends. Plain particles in the
// room's camera, far out over the field, so they sit in the sky of the filmed (or painted) plate.
import * as THREE from 'three';

const N = 2400;
export class Fireworks {
  constructor(scene) {
    const g = new THREE.BufferGeometry();
    this.p = new Float32Array(N * 3); this.v = new Float32Array(N * 3); this.c = new Float32Array(N * 3); this.life = new Float32Array(N); this.a = new Float32Array(N);
    g.setAttribute('position', new THREE.BufferAttribute(this.p, 3)); g.setAttribute('color', new THREE.BufferAttribute(this.c, 3)); g.setAttribute('alpha', new THREE.BufferAttribute(this.a, 1));
    this.mat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, vertexColors: true,
      vertexShader: 'attribute float alpha; varying vec3 vC; varying float vA; void main() { vC = color; vA = alpha; vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_PointSize = clamp(900.0 / -mv.z, 1.5, 9.0); gl_Position = projectionMatrix * mv; }',
      fragmentShader: 'varying vec3 vC; varying float vA; void main() { float r = length(gl_PointCoord - 0.5) * 2.0; float a = exp(-r * r * 4.0) * vA; gl_FragColor = vec4(vC * a * 1.6 + a * 0.3, 1.0); }' });
    this.pts = new THREE.Points(g, this.mat); this.pts.frustumCulled = false; this.pts.renderOrder = 6; scene.add(this.pts);
    this.geo = g; this.next = 0; this.queue = []; this.t = 0; this.i = 0;
  }
  // a show: bursts over the next few seconds
  show(sec = 10) { for (let k = 0, t = 0; t < sec; k++) { t += 0.25 + Math.random() * 0.7; this.queue.push(this.t + t); } }
  burst() {
    const cols = [[1, 0.25, 0.15], [1, 0.75, 0.3], [0.4, 0.8, 1], [0.6, 1, 0.4], [1, 0.4, 0.9], [1, 1, 0.9]];
    const c = cols[Math.floor(Math.random() * cols.length)], x = (Math.random() - 0.5) * 110, y = 24 + Math.random() * 14, z = -165 - Math.random() * 40;
    const n = 160 + Math.floor(Math.random() * 120), sp = 10 + Math.random() * 7;
    for (let k = 0; k < n; k++) {
      const i = this.i; this.i = (this.i + 1) % N;
      const u = Math.random() * 2 - 1, th = Math.random() * Math.PI * 2, r = Math.sqrt(1 - u * u), s = sp * (0.85 + Math.random() * 0.3);
      this.p.set([x, y, z], i * 3); this.v.set([r * Math.cos(th) * s, u * s, r * Math.sin(th) * s], i * 3);
      this.c.set(c, i * 3); this.life[i] = 1.6 + Math.random() * 0.9;
    }
  }
  get active() { return this.queue.length > 0 || this.life.some(l => l > 0); }
  update(dt) {
    this.t += dt;
    while (this.queue.length && this.queue[0] <= this.t) { this.queue.shift(); this.burst(); }
    let any = false;
    for (let i = 0; i < N; i++) {
      if (this.life[i] <= 0) { this.a[i] = 0; continue; }
      any = true; this.life[i] -= dt;
      const j = i * 3; this.v[j + 1] -= 9 * dt; this.v[j] *= 1 - dt * 0.9; this.v[j + 1] *= 1 - dt * 0.9; this.v[j + 2] *= 1 - dt * 0.9;
      this.p[j] += this.v[j] * dt; this.p[j + 1] += this.v[j + 1] * dt; this.p[j + 2] += this.v[j + 2] * dt;
      this.a[i] = Math.min(1, this.life[i] * 0.8) * (0.7 + 0.3 * Math.random());
    }
    this.pts.visible = any;
    if (any) { this.geo.attributes.position.needsUpdate = true; this.geo.attributes.alpha.needsUpdate = true; this.geo.attributes.color.needsUpdate = true; }
  }
}

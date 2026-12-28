// Lasers in the haze (v0.11). A few emitters per room (from the still, or above the stage at the festival) fire fans of
// thin beams over the crowd. They wake up in the Build (a few slow scanners, more as it rises), blast open on the drop
// (a wide fast fan), turn into one slow scanning sheet in a breakdown and rest in the groove. They are drawn in the same
// camera as the plate, so they sit in the room; like the moving heads they fade out at head height over a video crowd.
import * as THREE from 'three';

const VS = /* glsl */`
  varying float vAlong; varying vec3 vN; varying vec3 vW;
  void main() { vAlong = -position.y; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }`;
const FS = /* glsl */`
  precision highp float;
  uniform vec3 uCol, uCam; uniform float uI, uTime, uCut, uHalo;
  varying float vAlong; varying vec3 vN; varying vec3 vW;
  float h(vec3 p) { return fract(sin(dot(floor(p), vec3(12.9898, 78.233, 37.719))) * 43758.5453); }
  void main() {
    vec3 V = normalize(uCam - vW);
    float edge = abs(dot(normalize(vN), V));
    float core = uHalo > 0.5 ? 0.12 * pow(edge, 1.5) : pow(edge, 3.0) * 1.6 + 0.4 * edge;
    // haze makes the beam sparkle and breathe along its length; it thins out towards the far end
    float sp = 0.65 + 0.7 * h(vW * 3.0 + vec3(0.0, floor(uTime * 12.0), 0.0));
    float along = smoothstep(0.0, 0.015, vAlong) * (1.0 - 0.55 * vAlong);
    float cut = uCut > 0.0 ? smoothstep(uCut - 0.15, uCut + 0.35, vW.y) : 1.0;
    float a = core * sp * along * cut * uI;
    gl_FragColor = vec4(uCol * a + vec3(a * (uHalo > 0.5 ? 0.0 : 0.35)), 1.0);
  }`;

const COLS = { green: [0.2, 1, 0.3], red: [1, 0.12, 0.08], cyan: [0.15, 0.8, 1], green2: [0.4, 1, 0.15] };

export class Lasers {
  // emitters: [{ x, y, z, aim: Vector3 (where the fan points), spread, n, len }]
  constructor(scene, emitters, opt = {}) {
    this.scene = scene; this.group = new THREE.Group(); scene.add(this.group);
    this.cut = opt.cut || 0; this.scale = opt.scale ?? 1; this.t = 0; this.beams = []; this.col = 'green'; this.colI = 0;
    const geo = new THREE.CylinderGeometry(1, 1, 1, 10, 1, true); geo.translate(0, -0.5, 0);
    this.mat = new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: FS, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false, side: THREE.DoubleSide,
      uniforms: { uCol: { value: new THREE.Color(...COLS.green) }, uCam: { value: new THREE.Vector3(0, opt.camY || 2, 0) }, uI: { value: 0 }, uTime: { value: 0 }, uCut: { value: this.cut }, uHalo: { value: 0 } } });
    for (const e of emitters) {
      for (let k = 0; k < (e.n || 10); k++) {
        const mesh = new THREE.Mesh(geo, this.mat.clone()); mesh.frustumCulled = false; mesh.visible = false;
        mesh.position.set(e.x, e.y, e.z); mesh.scale.set(e.r || 0.018, e.len || 20, e.r || 0.018); mesh.renderOrder = 5;
        // a soft glow round each beam: the haze it lights up
        const halo = new THREE.Mesh(geo, this.mat.clone()); halo.frustumCulled = false; halo.scale.set(4, 1, 4); halo.material.uniforms.uHalo.value = 1; halo.renderOrder = 4; mesh.add(halo); mesh.userData.halo = halo;
        this.group.add(mesh);
        this.beams.push({ mesh, e, k, n: e.n || 10, I: 0 });
      }
    }
    this.level = 0; this.mode = 'off';
  }
  // m: the music state from the game; flash: full strobe setting (reduced keeps lasers steady)
  update(dt, m, flash) {
    this.t += dt;
    const e = m.playing ? (m.energy || 0) : 0, beat = m.beat || 0;
    let mode = 'off', want = 0;
    if (m.playing) {
      if (m.dropHit > 0.05 || (m.section === 'Drop' && e > 0.5)) { mode = 'drop'; want = 0.55 + 0.45 * Math.max(m.dropHit || 0, e); }
      else if (m.breakdown) { mode = 'sheet'; want = 0.35; }
      else if ((m.build || 0) > 0.15) { mode = 'build'; want = 0.25 + 0.6 * m.build; }
    }
    // colour changes on the drop and every 8 bars
    const bar = Math.floor(beat / 4);
    if ((m.dropHit > 0.95 && !this.dropSeen) || (bar % 8 === 0 && bar !== this.lastBar && mode !== 'off')) {
      const names = Object.keys(COLS); this.colI = (this.colI + 1 + (bar % 2)) % names.length; this.col = names[this.colI];
    }
    this.dropSeen = m.dropHit > 0.95; this.lastBar = bar;
    this.mode = mode;
    this.level += (want - this.level) * Math.min(1, dt * (mode === 'drop' ? 10 : 2.5));
    const c = COLS[this.col], ph = beat * Math.PI / 2;
    const dir = new THREE.Vector3(), up = new THREE.Vector3(0, -1, 0);
    for (const b of this.beams) {
      const { e: em, k, n } = b, u = n > 1 ? k / (n - 1) - 0.5 : 0;
      let on = 0, pan = 0, tilt = 0;
      if (mode === 'drop') {
        // a wide fan that breathes open and shut on the beat and sweeps side to side on the bar
        on = 1; const open = 0.6 + 0.4 * Math.sin(ph * 0.5);
        pan = u * em.spread * open + 0.25 * em.spread * Math.sin(ph * 0.25);
        tilt = 0.12 * Math.sin(ph + k * 0.7);
        if (flash) on = ((beat * 2 + k * 0.13) % 1) < 0.7 ? 1 : 0.15;   // full strobe setting: chopped on the half beat
      } else if (mode === 'build') {
        // a few scanners, more joining as the build rises, getting faster towards the drop
        const live = Math.max(2, Math.round(n * (0.25 + 0.75 * (m.build || 0))));
        on = (k % Math.max(1, Math.round(n / live))) === 0 ? 1 : 0;
        const sp = 0.25 + 1.6 * (m.build || 0);
        pan = em.spread * 0.5 * Math.sin(this.t * sp + k * 1.3);
        tilt = 0.08 * Math.sin(this.t * sp * 0.7 + k);
      } else if (mode === 'sheet') {
        // one slow sheet of light scanning down over the room
        on = 0.55; pan = u * em.spread * 1.1; tilt = 0.12 + 0.1 * Math.sin(this.t * 0.35);
      }
      b.I += (on - b.I) * Math.min(1, dt * 14);
      const vis = b.I * this.level * this.scale;
      b.mesh.visible = vis > 0.01;
      if (!b.mesh.visible) continue;
      // aim: start from the emitter's aim direction, then pan (yaw) and tilt (pitch) around it
      dir.copy(em.aim).normalize();
      dir.applyAxisAngle(new THREE.Vector3(0, 1, 0), pan);
      const side = new THREE.Vector3().crossVectors(dir, new THREE.Vector3(0, 1, 0)).normalize();
      dir.applyAxisAngle(side, tilt);
      b.mesh.quaternion.setFromUnitVectors(up, dir);
      const mu = b.mesh.material.uniforms;
      mu.uCol.value.setRGB(c[0], c[1], c[2]); mu.uI.value = vis * (em.gain || 1) * 2.2; mu.uTime.value = this.t;
      const hu = b.mesh.userData.halo.material.uniforms; hu.uCol.value.copy(mu.uCol.value); hu.uI.value = mu.uI.value; hu.uTime.value = this.t;
    }
  }
  dispose() { this.scene.remove(this.group); for (const b of this.beams) { b.mesh.material.dispose(); b.mesh.userData.halo.material.dispose(); } this.beams = []; }
}

// Your hands (v0.11): photographs of a DJ's hands and sleeves (Google Flow, keyed off green) laid flat over the gear
// in the booth's own 3D view, so they take the booth's light and sit in its perspective. When you work a control a
// hand slides in from your side and rests on it: a pinch on knobs and buttons, a flat hand on faders and the jog.
// The photos are one right pinch and one left flat hand; the other side is the same photo mirrored.
import * as THREE from 'three';

// photo sizes in metres and the touch point (u, v from the bottom-left), measured from the keyed images
const POSES = {
  pinch: { file: 'booth/pinch.png', w: 0.156, h: 0.26, ax: 0.08, ay: 0.905, right: true },
  flat: { file: 'booth/flat.png', w: 0.18, h: 0.31, ax: 0.6, ay: 0.955, right: false },
};
const DESK_Y = 0.98;

export class Hands {
  constructor(booth, base) {
    this.booth = booth; this.on = true; this.hands = {};
    const load = new THREE.TextureLoader();
    for (const side of ['L', 'R']) {
      const g = new THREE.Group(); g.visible = false; booth.scene.add(g);
      const h = { g, side, pose: null, show: 0, hold: 0, at: new THREE.Vector3(), yaw: 0, meshes: {} };
      for (const [k, P] of Object.entries(POSES)) {
        const tex = this.tex?.[k] || load.load(base + P.file); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
        (this.tex ||= {})[k] = tex;
        const geo = new THREE.PlaneGeometry(P.w, P.h);
        geo.translate(-(P.ax - 0.5) * P.w, -(P.ay - 0.5) * P.h, 0); geo.rotateX(-Math.PI / 2);
        const mat = new THREE.MeshStandardMaterial({ map: tex, transparent: true, alphaTest: 0.03, roughness: 0.75, metalness: 0, depthTest: false, depthWrite: false,
          emissive: new THREE.Color(0.32, 0.3, 0.28), emissiveMap: tex });
        const sh = new THREE.MeshBasicMaterial({ color: 0x000000, map: tex, transparent: true, opacity: 0.4, depthTest: false, depthWrite: false });
        const m = new THREE.Mesh(geo, mat), s = new THREE.Mesh(geo, sh);
        m.renderOrder = 61; s.renderOrder = 60; m.frustumCulled = s.frustumCulled = false;
        // a soft contact shadow: the same silhouette a little lower and towards the light's far side
        s.position.set(0.012, -0.03, 0.018); s.scale.set(1.04, 1, 1.04);
        const mirror = (side === 'L') === P.right;           // the photo shows the other hand: flip it
        if (mirror) { m.scale.x = -1; s.scale.x = -1.04; }
        const pg = new THREE.Group(); pg.add(s, m); pg.visible = false; g.add(pg);
        h.meshes[k] = pg;
      }
      this.hands[side] = h;
    }
  }
  // a control was used: bring the hand on that side over it
  touch(id) {
    if (!this.on) return;
    const c = this.booth.byId[id]; if (!c || !c.mesh.visible) return;
    const p = new THREE.Vector3();
    (c.cap || c.mesh).getWorldPosition(p);
    const pose = c.type === 'fader' || c.type === 'jog' ? 'flat' : 'pinch';
    let y = DESK_Y + 0.06;
    if (c.type === 'jog') { const r = (c.r || 86) * 0.001; p.z -= r * 0.15; p.x += (p.x < 0 ? 1 : -1) * r * 0.3; y = DESK_Y + 0.07; }
    const side = c.type === 'fader' && c.horizontal ? (p.x < 0.002 ? 'L' : 'R') : (p.x < 0 ? 'L' : 'R');
    const h = this.hands[side];
    if (h.pose !== pose) { for (const k in h.meshes) h.meshes[k].visible = k === pose; h.pose = pose; }
    h.at.set(p.x, y, p.z); h.hold = 0.9;
    // the forearm points back at your shoulder on that side
    const sx = side === 'L' ? -0.24 : 0.24, sz = 0.15;
    h.yaw = Math.atan2(-(sx - p.x), sz - p.z) * 0.8;
    if (!h.g.visible) { h.g.visible = true; h.show = 0; h.g.position.set(p.x + (sx - p.x) * 0.3, y, p.z + 0.25); }
  }
  hide() { for (const h of Object.values(this.hands)) { h.hold = 0; h.g.visible = false; h.show = 0; } }
  update(dt) {
    for (const h of Object.values(this.hands)) {
      if (!h.g.visible) continue;
      h.hold -= dt;
      const want = h.hold > 0 && this.on ? 1 : 0;
      h.show += (want - h.show) * Math.min(1, dt * (want ? 14 : 6));
      const k = Math.min(1, dt * 18);
      const away = (1 - h.show) * 0.3;                     // slides back towards you as it leaves
      h.g.position.x += (h.at.x - h.g.position.x) * k;
      h.g.position.y = h.at.y + away * 0.15;
      h.g.position.z += (h.at.z + away - h.g.position.z) * k;
      h.g.rotation.y += (h.yaw - h.g.rotation.y) * k;
      for (const pg of Object.values(h.meshes)) pg.children.forEach((m, i) => { m.material.opacity = (i === 0 ? 0.4 : 1) * Math.min(1, h.show * 1.4); });
      if (want === 0 && h.show < 0.02) h.g.visible = false;
    }
  }
}

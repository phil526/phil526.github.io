// The booth: two media players and a two-channel club mixer, built in 3D and played directly.
// Panels are printed from the same millimetre layout the controls are placed with, so labels always line up.
// Mouse, touch (several fingers at once) and a pad focus ring all drive the same controls.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { TT, buildTurntable, updateTurntable } from './turntable.js';

const MM = 0.001;
const DESK_Y = 0.98;
const PLAYER = { W: 320, D: 420, H: 92 };
const MIXER = { W: 300, D: 420, H: 88 };
const GAP = 18;
const FONT = '"Barlow Condensed", "Arial Narrow", sans-serif';

function panelCanvas(wmm, dmm, ppm) { const c = document.createElement('canvas'); c.width = Math.round(wmm * ppm); c.height = Math.round(dmm * ppm); return c; }

// ---------------------------------------------------------------- layouts (mm from the back-left corner of the top)
export const PLAYER_LAYOUT = {
  screen: { x: 38, z: 18, w: 244, h: 132 },
  pads: [0, 1, 2, 3, 4, 5, 6, 7].map(i => ({ id: 'hot' + i, x: 41 + i * 28.6, z: 170, w: 24, h: 20 })),   // 8 hot cues A-H, like a club player
  loops: [['loop4', 'LOOP 4'], ['loophalf', '1/2X'], ['loopdbl', '2X'], ['loopexit', 'EXIT']].map(([id, lab], i) => ({ id, lab, x: 62 + i * 54, z: 200, w: 44, h: 14 })),
  jog: { x: 160, z: 312, r: 86 },
  cue: { x: 34, z: 338, r: 19 }, play: { x: 34, z: 392, r: 19 },
  sync: { x: 286, z: 172, w: 40, h: 16 }, range: { x: 286, z: 198, w: 40, h: 12 },
  tempo: { x: 290, z0: 228, z1: 402 },
};
export const MIXER_LAYOUT = {
  ch: [92, 208],
  trim: 40, hi: 92, mid: 140, low: 188, filter: 244, cue: 292, fader: [312, 392],
  meters: { x: [140, 160], z0: 56, z1: 280 },
  xf: { z: 408, x0: 98, x1: 202 },
  left: { x: 30, phmix: 60, phlvl: 110, split: 160, horn: 214, rewind: 250 },
  // DJM-style right column: master level, then the beat FX section (display, select knob, beat arrows, channel, depth, on)
  right: { x: 270, master: 44, scr: { x: 246, z: 78, w: 48, h: 26 }, fxsel: 134, beat: 172, target: 208, depth: 252, on: 300 },
};

export class Booth {
  constructor(renderer) {
    this.r = renderer;
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(40, 3, 0.05, 20);
    this.controls = []; this.byId = {}; this.hover = null; this.focus = null; this.t = 0;
    this.onAction = () => {};
    const pm = new THREE.PMREMGenerator(renderer);
    this.scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
    this.scene.environmentIntensity = 0.35;
    this.ray = new THREE.Raycaster();
    this.build();
  }
  mats() {
    const M = {};
    M.body = new THREE.MeshStandardMaterial({ color: 0x1b1c1f, roughness: 0.42, metalness: 0.55 });
    M.side = new THREE.MeshStandardMaterial({ color: 0x0e0f11, roughness: 0.6, metalness: 0.4 });
    M.knob = new THREE.MeshStandardMaterial({ color: 0x15161a, roughness: 0.55, metalness: 0.2 });
    M.knobCap = new THREE.MeshStandardMaterial({ color: 0x2a2c31, roughness: 0.35, metalness: 0.7 });
    M.white = new THREE.MeshBasicMaterial({ color: 0xf2f2f2 });
    M.rubber = new THREE.MeshStandardMaterial({ color: 0x232428, roughness: 0.85, metalness: 0.0 });
    M.chrome = new THREE.MeshStandardMaterial({ color: 0xcfd3d8, roughness: 0.22, metalness: 1.0 });
    M.platter = new THREE.MeshStandardMaterial({ color: 0x101113, roughness: 0.28, metalness: 0.6 });
    M.desk = new THREE.MeshStandardMaterial({ color: 0x0b0b0c, roughness: 0.75, metalness: 0.1 });
    M.glass = new THREE.MeshStandardMaterial({ color: 0x000000, roughness: 0.05, metalness: 0.0 });
    return M;
  }
  loadProps(hp, cup) {
    const ld = new GLTFLoader(); ld.setMeshoptDecoder(MeshoptDecoder);
    ld.load('models/booth_props.glb', g => {
      const find = n => { let o = null; g.scene.traverse(c => { if (!o && c.isMesh && c.name.toLowerCase().includes(n)) o = c; }); return o; };
      const swap = (old, mesh, size) => {
        if (!mesh) return;
        g.scene.updateMatrixWorld(true); mesh.geometry = mesh.geometry.clone(); mesh.geometry.applyMatrix4(mesh.matrixWorld);
        mesh.removeFromParent(); mesh.position.set(0, 0, 0); mesh.rotation.set(0, 0, 0); mesh.scale.setScalar(1);
        mesh.geometry.computeBoundingBox(); const bb = mesh.geometry.boundingBox, c = bb.getCenter(new THREE.Vector3()), sz = bb.getSize(new THREE.Vector3());
        mesh.geometry.translate(-c.x, -bb.min.y, -c.z);
        mesh.scale.setScalar(size / Math.max(sz.x, sz.z));
        mesh.material.envMapIntensity = 0.6;
        const grp = new THREE.Group(); grp.add(mesh);
        grp.position.copy(old.position); grp.position.y = DESK_Y + 0.001; grp.rotation.copy(old.rotation);
        old.parent.add(grp); old.removeFromParent();
        if (this.props) for (const k in this.props) if (this.props[k] === old) { grp.position.x = old.position.x; this.props[k] = grp; }
      };
      swap(hp, find('headphone'), 0.2);
      swap(cup, find('cup'), 0.075);
    }, undefined, () => {});
  }
  build() {
    const M = this.M = this.mats();
    const s = this.scene;
    // desk and the booth's front lip (with its LED strip) — the lip is the seam between the room and the booth views
    const desk = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.06, 0.9), M.desk); desk.position.set(0, DESK_Y - 0.03, -0.55); s.add(desk);
    const lip = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.12, 0.05), M.desk); lip.position.set(0, DESK_Y + 0.03, -1.02); s.add(lip);
    this.strip = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.008, 0.008), new THREE.MeshBasicMaterial({ color: 0xff2010 }));
    this.strip.position.set(0, DESK_Y + 0.088, -1.0); s.add(this.strip);
    // rubber mat under the gear, and what's always on a booth desk: headphones, a cup, a USB stick
    const mat = new THREE.Mesh(new THREE.BoxGeometry(1.34, 0.004, 0.56), M.rubber); mat.position.set(0, DESK_Y + 0.002, -0.53); s.add(mat);
    const hp = new THREE.Group();
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.009, 8, 32, Math.PI), new THREE.MeshStandardMaterial({ color: 0x111113, roughness: 0.5 })); band.rotation.x = -Math.PI / 2; hp.add(band);
    for (const sx of [-1, 1]) { const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.035, 24), new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.45, metalness: 0.3 })); cup.position.set(sx * 0.085, 0.0, 0.0); hp.add(cup); }
    hp.position.set(-0.68, DESK_Y + 0.02, -0.78); hp.rotation.y = 0.3; s.add(hp);
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.028, 0.11, 24, 1, true), new THREE.MeshStandardMaterial({ color: 0x9aa0a8, roughness: 0.25, transparent: true, opacity: 0.35, side: THREE.DoubleSide }));
    cup.scale.setScalar(0.62); cup.position.set(0.74, DESK_Y + 0.035, -0.66); s.add(cup);
    // photo-real headphones and cup from NVIDIA's SimReady library (CC BY 4.0) replace the stand-ins once loaded
    this.loadProps(hp, cup);
    const usb = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.008, 0.05), new THREE.MeshStandardMaterial({ color: 0xc02030, roughness: 0.4 })); usb.position.set(0.66, DESK_Y + 0.004, -0.62); usb.rotation.y = 0.7; s.add(usb);
    // lights: a warm gooseneck from behind the mixer, plus colour spill from the room that the game drives
    const key = new THREE.SpotLight(0xffe2c0, 3.2, 3, 0.9, 0.7, 1.2); key.position.set(0, DESK_Y + 0.55, -0.98); key.target.position.set(0, DESK_Y, -0.45); s.add(key, key.target);
    this.spill = new THREE.DirectionalLight(0xff2010, 0.8); this.spill.position.set(0.3, 2.5, -3); s.add(this.spill);
    this.fill = new THREE.HemisphereLight(0x302830, 0x050505, 0.6); s.add(this.fill);
    this.flash = new THREE.PointLight(0xffffff, 0, 6, 1.5); this.flash.position.set(0, 2.6, -2.5); s.add(this.flash);
    // units
    // both kinds of deck are built; the DJ picks CDJs or vinyl and only that pair is shown and played
    const px = (MIXER.W / 2 + GAP + PLAYER.W / 2) * MM;
    const n0 = this.controls.length;
    this.players = [this.buildPlayer(0, -px), this.buildPlayer(1, px)];
    const n1 = this.controls.length;
    const tx = (MIXER.W / 2 + GAP + TT.W / 2) * MM;
    this.tts = [buildTurntable(this, 0, -tx), buildTurntable(this, 1, tx)];
    const n2 = this.controls.length;
    this.mixer = this.buildMixer(0);
    this.ctlCdj = this.controls.slice(n0, n1); this.ctlTt = this.controls.slice(n1, n2);
    this.ctlShared = this.controls.slice(0, n0).concat(this.controls.slice(n2));
    this.props = { hp, cup, usb };
    this.setDeckMode('cdj');
  }
  // 'cdj' or 'vinyl': swaps which gear is visible and which controls the pointer, pad focus and visuals use
  setDeckMode(mode) {
    this.mode = mode; const v = mode === 'vinyl';
    this.players.forEach(p => p.u.visible = !v); this.tts.forEach(t => t.u.visible = v);
    this.controls = this.ctlShared.concat(v ? this.ctlTt : this.ctlCdj);
    this.byId = {}; for (const c of this.ctlCdj.concat(this.ctlShared, v ? this.ctlTt : [])) this.byId[c.id] = c;
    // the turntables are wider, so the desk clutter moves out of their way
    const P = this.props;
    if (P) { const set = (o, x, z) => { o.position.x = x; o.position.z = z; }; if (v) { set(P.hp, -0.56, -0.86); set(P.cup, 0.6, -0.84); set(P.usb, 0.52, -0.8); } else { set(P.hp, -0.68, -0.78); set(P.cup, 0.74, -0.66); set(P.usb, 0.66, -0.62); } }
    if (this.lw) this.layout(this.lw, this.lh);
  }
  deckW() { return this.mode === 'vinyl' ? TT.W : PLAYER.W; }
  // a top panel printed onto a canvas, used as the unit's top face
  printPanel(W, D, draw) {
    const ppm = 4; const c = panelCanvas(W, D, ppm); const g = c.getContext('2d');
    g.scale(ppm, ppm);
    // brushed dark metal
    g.fillStyle = '#1a1b1e'; g.fillRect(0, 0, W, D);
    for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(255,255,255,${Math.random() * 0.025})`; g.fillRect(0, Math.random() * D, W, 0.3); }
    g.strokeStyle = 'rgba(255,255,255,0.08)'; g.lineWidth = 0.6; g.strokeRect(3, 3, W - 6, D - 6);
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#c9ccd2';
    draw(g);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    return t;
  }
  unit(W, D, H, x, panelTex) {
    const g = new THREE.Group(); g.position.set(x, DESK_Y, -0.30 - D * MM / 2 - 0.02);
    const body = new THREE.Mesh(new RoundedBoxGeometry(W * MM, H * MM, D * MM, 3, 0.006), this.M.side);
    body.position.y = H * MM / 2; g.add(body);
    const top = new THREE.Mesh(new THREE.PlaneGeometry(W * MM - 0.004, D * MM - 0.004), new THREE.MeshStandardMaterial({ map: panelTex, roughness: 0.45, metalness: 0.5 }));
    top.rotation.x = -Math.PI / 2; top.position.y = H * MM + 0.0005; g.add(top);
    g.userData = { W, D, H, top: H * MM + 0.001 };
    this.scene.add(g); return g;
  }
  // panel mm -> unit-local position on the top
  at(u, xmm, zmm, lift = 0) { const { W, D, top } = u.userData; return new THREE.Vector3((xmm - W / 2) * MM, top + lift, (zmm - D / 2) * MM); }
  reg(c) { this.controls.push(c); this.byId[c.id] = c; c.mesh.traverse(o => { o.userData.ctl = c; }); return c; }
  knob(u, id, x, z, r = 10.5, opts = {}) {
    const g = new THREE.Group();
    const skirt = new THREE.Mesh(new THREE.CylinderGeometry(r * MM * 1.06, r * MM * 1.12, 4 * MM, 28), this.M.knob); skirt.position.y = 2 * MM; g.add(skirt);
    const body = new THREE.Mesh(new THREE.CylinderGeometry(r * MM * 0.82, r * MM * 0.95, 13 * MM, 28), this.M.knob); body.position.y = 9 * MM; g.add(body);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(r * MM * 0.78, r * MM * 0.8, 1 * MM, 28), this.M.knobCap); cap.position.y = 16 * MM; g.add(cap);
    const line = new THREE.Mesh(new THREE.BoxGeometry(1.4 * MM, 1.2 * MM, r * MM * 0.75), this.M.white); line.position.set(0, 16.3 * MM, -r * MM * 0.42); g.add(line);
    g.position.copy(this.at(u, x, z)); u.add(g);
    return this.reg({ id, type: 'knob', mesh: g, unit: u, value: opts.value ?? 0.5, center: opts.center ?? true, r, x, z });
  }
  button(u, id, x, z, w, h, color, opts = {}) {
    const g = new THREE.Group();
    const geo = opts.round ? new THREE.CylinderGeometry(w * MM, w * MM, 6 * MM, 32) : new RoundedBoxGeometry(w * MM, 6 * MM, h * MM, 2, 1.5 * MM);
    const mat = new THREE.MeshStandardMaterial({ color: opts.body ?? 0x1e1f23, roughness: 0.5, metalness: 0.2, emissive: new THREE.Color(color), emissiveIntensity: 0.05 });
    const b = new THREE.Mesh(geo, mat); b.position.y = 3 * MM; g.add(b);
    if (opts.round) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(w * MM * 0.92, 1.4 * MM, 8, 40), new THREE.MeshBasicMaterial({ color })); ring.rotation.x = Math.PI / 2; ring.position.y = 6.2 * MM; g.add(ring);
      opts.ring = ring;
    }
    if (opts.label) {
      const c = document.createElement('canvas'); c.width = 256; c.height = Math.round(256 * (opts.round ? 1 : h / w));
      const x2 = c.getContext('2d'); x2.fillStyle = opts.labelCol || '#e8e8e8'; x2.font = `700 ${opts.round ? 70 : Math.round(c.height * 0.62)}px ${FONT}`; x2.textAlign = 'center'; x2.textBaseline = 'middle';
      // shrink long words to fit the cap (never spill over the edge)
      const tw = x2.measureText(opts.label).width, room = opts.round ? 150 : 222;
      if (tw > room) x2.font = x2.font.replace(/\d+px/, m => Math.floor(parseInt(m) * room / tw) + 'px');
      x2.fillText(opts.label, 128, c.height / 2 + 4);
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
      const lab = new THREE.Mesh(new THREE.PlaneGeometry((opts.round ? w * 1.4 : w) * MM, (opts.round ? w * 1.4 : h) * MM), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false }));
      lab.rotation.x = -Math.PI / 2; lab.position.y = 6.3 * MM; g.add(lab);
    }
    g.position.copy(this.at(u, x, z)); u.add(g);
    return this.reg({ id, type: 'button', mesh: g, unit: u, mat, color: new THREE.Color(color), lit: 0, ring: opts.ring, hold: !!opts.hold, x, z });
  }
  fader(u, id, x, z0, z1, horizontal = false, value = 0) {
    const g = new THREE.Group();
    const len = (z1 - z0) * MM;
    const slot = new THREE.Mesh(new THREE.BoxGeometry(horizontal ? len : 2.2 * MM, 0.6 * MM, horizontal ? 2.2 * MM : len), new THREE.MeshBasicMaterial({ color: 0x030303 }));
    slot.position.y = 0.2 * MM; g.add(slot);
    const cap = new THREE.Group();
    const cb = new THREE.Mesh(new RoundedBoxGeometry(horizontal ? 11 * MM : 19 * MM, 11 * MM, horizontal ? 19 * MM : 11 * MM, 2, 2 * MM), this.M.rubber); cb.position.y = 7 * MM; cap.add(cb);
    const cl = new THREE.Mesh(new THREE.BoxGeometry(horizontal ? 1.2 * MM : 17 * MM, 0.5 * MM, horizontal ? 17 * MM : 1.2 * MM), this.M.white); cl.position.y = 12.6 * MM; cap.add(cl);
    const stem = new THREE.Mesh(new THREE.BoxGeometry(2 * MM, 6 * MM, 2 * MM), this.M.side); stem.position.y = 1.5 * MM; cap.add(stem);
    g.add(cap);
    const mid = horizontal ? this.at(u, (z0 + z1) / 2, x) : this.at(u, x, (z0 + z1) / 2);
    g.position.copy(mid); u.add(g);
    return this.reg({ id, type: 'fader', mesh: g, cap, unit: u, horizontal, len, value, x, z0, z1 });
  }
  jog(u, id, x, z, r) {
    const g = new THREE.Group();
    const base = new THREE.Mesh(new THREE.CylinderGeometry(r * MM + 3 * MM, r * MM + 4 * MM, 6 * MM, 64), this.M.side); base.position.y = 2 * MM; g.add(base);
    const ring = new THREE.Mesh(new THREE.CylinderGeometry(r * MM, r * MM, 12 * MM, 64, 1, true), this.M.chrome); ring.position.y = 9 * MM; g.add(ring);
    const spin = new THREE.Group(); g.add(spin);
    const plat = new THREE.Mesh(new THREE.CylinderGeometry(r * MM * 0.985, r * MM * 0.985, 2 * MM, 64), this.M.platter); plat.position.y = 14.5 * MM; spin.add(plat);
    // grip dimples around the edge and the centre display
    const dimple = new THREE.Mesh(new THREE.CylinderGeometry(2 * MM, 2 * MM, 0.6 * MM, 10), this.M.knobCap);
    for (let i = 0; i < 36; i++) { const d = dimple.clone(); const a = i / 36 * Math.PI * 2; d.position.set(Math.cos(a) * r * MM * 0.86, 15.6 * MM, Math.sin(a) * r * MM * 0.86); spin.add(d); }
    const c = document.createElement('canvas'); c.width = c.height = 256; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    const disp = new THREE.Mesh(new THREE.CircleGeometry(r * MM * 0.42, 48), new THREE.MeshBasicMaterial({ map: t })); disp.rotation.x = -Math.PI / 2; disp.position.y = 15.7 * MM; g.add(disp);
    const marker = new THREE.Mesh(new THREE.BoxGeometry(3 * MM, 0.6 * MM, 14 * MM), new THREE.MeshBasicMaterial({ color: 0xf0f0f0 })); marker.position.set(0, 15.8 * MM, -r * MM * 0.68); spin.add(marker);
    g.position.copy(this.at(u, x, z)); u.add(g);
    return this.reg({ id, type: 'jog', mesh: g, spin, unit: u, r, x, z, angle: 0, canvas: c, tex: t });
  }
  screen(u, x, z, w, h) {
    const c = document.createElement('canvas'); c.width = 960; c.height = Math.round(960 * h / w);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    const bez = new THREE.Mesh(new RoundedBoxGeometry((w + 8) * MM, 5 * MM, (h + 8) * MM, 2, 1.5 * MM), this.M.side);
    bez.position.copy(this.at(u, x + w / 2, z + h / 2, 2 * MM)); u.add(bez);
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(w * MM, h * MM), new THREE.MeshBasicMaterial({ map: t, toneMapped: false }));
    scr.rotation.x = -Math.PI / 2; scr.position.copy(this.at(u, x + w / 2, z + h / 2, 4.7 * MM)); u.add(scr);
    return { canvas: c, ctx: c.getContext('2d'), tex: t, w: c.width, h: c.height };
  }
  buildPlayer(d, x) {
    const L = PLAYER_LAYOUT, { W, D, H } = PLAYER;
    const tex = this.printPanel(W, D, g => {
      g.font = `600 7px ${FONT}`;
      g.fillText('CUE', L.cue.x, L.cue.z - 25); g.fillText('PLAY/PAUSE', L.play.x, L.play.z - 25);
      g.fillText('TEMPO', L.tempo.x, L.tempo.z0 - 8);
      g.font = `600 6px ${FONT}`;
      for (let i = 0; i <= 8; i++) { const zz = L.tempo.z0 + (L.tempo.z1 - L.tempo.z0) * i / 8; g.fillRect(L.tempo.x - 11, zz - 0.25, i === 4 ? 7 : 4, 0.5); }
      g.fillText('−', L.tempo.x - 16, L.tempo.z0 + 3); g.fillText('+', L.tempo.x - 16, L.tempo.z1 - 3);
      g.font = `700 10px ${FONT}`; g.fillStyle = '#8c9098'; g.textAlign = 'left';
      g.textAlign = 'left'; g.fillText(d === 0 ? 'DECK 1' : 'DECK 2', 62, 412); g.textAlign = 'center';
      g.textAlign = 'center'; g.fillStyle = '#5c6068'; g.font = `600 7px ${FONT}`;
      g.fillText('FF-3K  MULTI PLAYER', 160, 412);
      // jog ring print
      g.strokeStyle = 'rgba(255,255,255,0.12)'; g.lineWidth = 0.5; g.beginPath(); g.arc(L.jog.x, L.jog.z, L.jog.r + 9, 0, Math.PI * 2); g.stroke();
    });
    const u = this.unit(W, D, H, x, tex);
    const p = { u, d };
    p.scr = this.screen(u, L.screen.x, L.screen.z, L.screen.w, L.screen.h);
    const padCol = [0xff2a5a, 0x2ad1ff, 0x7dff3a, 0xffa21a, 0xb05cff, 0xff5fd2, 0x21f0b8, 0xffe03a];
    L.pads.forEach((pd, i) => this.button(u, `${d}.hot${i}`, pd.x + pd.w / 2, pd.z, pd.w, pd.h, padCol[i], { label: 'ABCDEFGH'[i], body: 0x141518 }));
    L.loops.forEach(l => this.button(u, `${d}.${l.id}`, l.x + 22, l.z, l.w, l.h, 0xffb020, { label: l.lab }));
    this.button(u, `${d}.cue`, L.cue.x, L.cue.z, L.cue.r, L.cue.r, 0xff9a10, { round: true, label: 'CUE', hold: true });
    this.button(u, `${d}.play`, L.play.x, L.play.z, L.play.r, L.play.r, 0x22ff55, { round: true, label: '▶/II' });
    this.button(u, `${d}.sync`, L.sync.x, L.sync.z, L.sync.w, L.sync.h, 0x3aa8ff, { label: 'SYNC' });
    this.button(u, `${d}.range`, L.range.x, L.range.z, L.range.w, L.range.h, 0xff3a3a, { label: '±8%' });
    p.tempo = this.fader(u, `${d}.tempo`, L.tempo.x, L.tempo.z0 + 6, L.tempo.z1 - 6, false, 0.5);
    p.jog = this.jog(u, `${d}.jog`, L.jog.x, L.jog.z, L.jog.r);
    return p;
  }
  buildMixer() {
    const L = MIXER_LAYOUT, { W, D, H } = MIXER;
    const tex = this.printPanel(W, D, g => {
      g.font = `600 6.5px ${FONT}`;
      L.ch.forEach((cx, i) => {
        for (const [lab, z] of [['TRIM', L.trim], ['HI', L.hi], ['MID', L.mid], ['LOW', L.low], ['FILTER', L.filter]]) {
          g.fillText(lab, cx, z + 21);
          // tick ring around each knob
          for (let k = 0; k <= 10; k++) { const a = (-135 + 27 * k) * Math.PI / 180 - Math.PI / 2; g.fillRect(cx + Math.cos(a) * 15 - 0.3, z + Math.sin(a) * 15 - 0.3, 0.6, 0.6); }
        }
        g.font = `700 11px ${FONT}`; g.fillText(String(i + 1), cx, L.fader[1] + 9); g.font = `600 6.5px ${FONT}`;
        g.fillText('CUE', cx, L.cue - 12);
        for (let k = 0; k <= 10; k++) { const zz = L.fader[0] + (L.fader[1] - L.fader[0]) * k / 10; g.fillRect(cx - 14, zz - 0.2, k % 5 ? 3 : 5, 0.4); }
        g.fillText('LP', cx - 16, L.filter + 12); g.fillText('HP', cx + 16, L.filter + 12);
      });
      // side-column captions sit on the near side of each control, where the knobs can't hide them from the DJ
      g.fillText('PHONES MIX', L.left.x, L.left.phmix + 16); g.fillText('CUE ⟷ MST', L.left.x, L.left.phmix + 23); g.fillText('PHONES LVL', L.left.x, L.left.phlvl + 17);
      g.fillText('SAMPLER', L.left.x, L.left.rewind + 17);
      g.fillText('MASTER', L.right.x, L.right.master + 17); g.fillText('BEAT FX', L.right.x, L.right.scr.z - 7);
      g.fillText('FX SELECT', L.right.x, L.right.fxsel + 17); g.fillText('BEAT', L.right.x, L.right.beat + 12);
      g.fillText('CH', L.right.x, L.right.target + 12); g.fillText('DEPTH', L.right.x, L.right.depth + 17);
      g.fillText('CROSSFADER', (L.xf.x0 + L.xf.x1) / 2, L.xf.z + 10);
      g.fillStyle = '#5c6068'; g.font = `700 8px ${FONT}`; g.fillText('FF-M2  CLUB MIXER', W / 2, 14);
      // meter windows
      g.fillStyle = '#050505'; for (const mx of L.meters.x) g.fillRect(mx - 4, L.meters.z0 - 2, 8, L.meters.z1 - L.meters.z0 + 4);
      g.fillStyle = '#c9ccd2'; g.font = `600 6px ${FONT}`; g.fillText('1', L.meters.x[0], L.meters.z1 + 8); g.fillText('2', L.meters.x[1], L.meters.z1 + 8);
    });
    const u = this.unit(W, D, H, 0, tex);
    const m = { u };
    L.ch.forEach((cx, i) => {
      this.knob(u, `${i}.trim`, cx, L.trim, 9.5, { value: 0.5 });
      this.knob(u, `${i}.hi`, cx, L.hi); this.knob(u, `${i}.mid`, cx, L.mid); this.knob(u, `${i}.low`, cx, L.low);
      this.knob(u, `${i}.filter`, cx, L.filter, 11.5);
      this.button(u, `${i}.chcue`, cx, L.cue, 22, 11, 0xffa020, { label: 'CUE' });
      this.fader(u, `${i}.fader`, cx, L.fader[0], L.fader[1], false, i === 0 ? 0.8 : 0);
    });
    this.fader(u, 'xf', L.xf.z, L.xf.x0, L.xf.x1, true, 0.5);
    this.knob(u, 'phmix', L.left.x, L.left.phmix, 9, { value: 0.3 });
    this.knob(u, 'phlvl', L.left.x, L.left.phlvl, 9, { value: 0.7 });
    this.button(u, 'split', L.left.x, L.left.split, 24, 10, 0x40c0ff, { label: 'SPLIT' });
    this.button(u, 'horn', L.left.x, L.left.horn, 26, 18, 0xff3060, { label: 'HORN', body: 0x141518 });
    this.button(u, 'rewind', L.left.x, L.left.rewind, 26, 18, 0xffd040, { label: 'REWIND', body: 0x141518 });
    this.knob(u, 'master', L.right.x, L.right.master, 10, { value: 0.75, center: false });
    m.fxScr = this.screen(u, L.right.scr.x, L.right.scr.z, L.right.scr.w, L.right.scr.h);
    this.knob(u, 'fxsel', L.right.x, L.right.fxsel, 10.5, { value: 0, center: false });
    this.button(u, 'fxb.dn', L.right.x - 12, L.right.beat, 20, 12, 0x40ffd0, { label: '◀' });
    this.button(u, 'fxb.up', L.right.x + 12, L.right.beat, 20, 12, 0x40ffd0, { label: '▶' });
    ['1', 'M', '2'].forEach((lab, i) => this.button(u, 'fxt.' + i, L.right.x + (i - 1) * 19, L.right.target, 17, 12, 0x40ffd0, { label: lab }));
    this.knob(u, 'fxdepth', L.right.x, L.right.depth, 10, { value: 0.5, center: false });
    this.button(u, 'fxon', L.right.x, L.right.on, 30, 20, 0xff3030, { label: 'ON' });
    // meters: LED segment strips (instanced)
    m.meters = L.meters.x.map(mx => {
      const n = 15, seg = new THREE.InstancedMesh(new THREE.BoxGeometry(5 * MM, 0.8 * MM, 11 * MM), new THREE.MeshBasicMaterial({ color: 0xffffff }), n);
      for (let k = 0; k < n; k++) {
        const zz = L.meters.z1 - (k + 0.5) * (L.meters.z1 - L.meters.z0) / n;
        seg.setMatrixAt(k, new THREE.Matrix4().makeTranslation(...this.at(u, mx, zz, 0.3 * MM).toArray()));
        seg.setColorAt(k, new THREE.Color(0x101010));
      }
      u.add(seg); return { seg, n };
    });
    return m;
  }
  // ---------------------------------------------------------------- camera fit for the booth viewport
  // touch screens can zoom onto one deck + the mixer (-1 / +1) so the controls are bigger under a finger
  setZoom(z) { this.zoom = z; }
  tickZoom(dt) {
    const z = this.zoom || 0, v = this.zv || 0;
    if (Math.abs(z - v) < 1e-3) { if (v !== z) { this.zv = z; this.layout(this.lw, this.lh); } return; }
    this.zv = v + (z - v) * Math.min(1, dt * 8); this.layout(this.lw, this.lh);
  }
  layout(w, h) {
    this.lw = w; this.lh = h;
    const A = w / h; this.aspect = A;
    const cam = this.camera, zv = this.zv || 0, za = Math.abs(zv);
    const DW = this.deckW(); const cx = zv * (MIXER.W / 2 + GAP + DW / 2) / 2 * MM;
    cam.position.set(cx, 1.72, 0.02);
    // fit the full width of the gear (about 1.05 m) and the depth from the jog wheels' front to the screens
    const target = new THREE.Vector3(cx, DESK_Y + 0.08, -0.53 + 0.035 * za);   // zoomed: keep the jog, CUE and PLAY in, trim the screen tops
    const full = (DW * 2 + MIXER.W + GAP * 2 + 50) * MM, half = (DW + MIXER.W + GAP + 30) * MM;
    const span = (full + (half - full) * za) / (A > 2.2 ? 0.84 : 0.96);
    const dist = cam.position.distanceTo(target);
    let hf = 2 * Math.atan(span / 2 / dist);
    let vf = 2 * Math.atan(Math.tan(hf / 2) / A);
    const needV = 2 * Math.atan(((this.touch ? 0.205 : 0.19) - 0.02 * za) / dist);   // touch: a little room below PLAY
    if (vf < needV) { vf = needV; }
    cam.fov = vf * 180 / Math.PI; cam.aspect = A; cam.lookAt(target); cam.updateProjectionMatrix();
  }
  // ---------------------------------------------------------------- pointer interaction
  pick(ndc, radiusPx, vw, vh) {
    this.ray.setFromCamera(ndc, this.camera);
    const hits = this.ray.intersectObjects(this.controls.map(c => c.mesh), true);
    if (hits.length) return { c: hits[0].object.userData.ctl, p: hits[0].point };
    // touch: nearest control centre within a radius on screen
    let best = null, bd = radiusPx;
    const v = new THREE.Vector3();
    for (const c of this.controls) {
      c.mesh.getWorldPosition(v); v.project(this.camera);
      const dx = (v.x - ndc.x) * vw / 2, dy = (v.y - ndc.y) * vh / 2;
      const extra = c.type === 'jog' ? (c.pickR ?? c.r) * 0.9 : 0;
      const d = Math.hypot(dx, dy) - extra;
      if (d < bd) { bd = d; best = c; }
    }
    return best ? { c: best, p: null } : null;
  }
  // where a control sits on screen, in CSS pixels (the lesson's pointing hand uses it)
  screenPos(id, vp, H) {
    const c = this.byId[id]; if (!c || !c.mesh.visible) return null;
    const v = new THREE.Vector3(); c.mesh.getWorldPosition(v); v.project(this.camera);
    if (Math.abs(v.x) > 1.02 || Math.abs(v.y) > 1.02) return null;
    return { x: vp.x + (v.x + 1) / 2 * vp.w, y: H - (vp.y + (v.y + 1) / 2 * vp.h) };
  }
  planePoint(ndc, u) {
    this.ray.setFromCamera(ndc, this.camera);
    const n = new THREE.Vector3(0, 1, 0); const y = u.position.y + u.userData.top;
    const pl = new THREE.Plane(n, -y); const out = new THREE.Vector3();
    return this.ray.ray.intersectPlane(pl, out) ? u.worldToLocal(out) : null;
  }
  // ---------------------------------------------------------------- visual state, every frame
  sync(state, dt) {
    this.t += dt;
    for (const c of this.controls) {
      const v = state.values[c.id];
      if (c.type === 'knob' && v !== undefined) { c.value = v; c.mesh.rotation.y = -(-135 + 270 * v) * Math.PI / 180; }
      else if (c.type === 'fader' && v !== undefined) {
        c.value = v; const off = (v - 0.5) * c.len;
        if (c.horizontal) c.cap.position.x = off; else c.cap.position.z = c.id.endsWith('tempo') ? off : -off;
      } else if (c.type === 'button') {
        const lit = state.lit[c.id] || 0;
        const k = Math.min(1, (c.pressed ? 0.6 : 0) + lit);
        // CUE / PLAY are black rubber with an LED ring (the ring carries the light); square pads glow through
        c.mat.emissiveIntensity = c.ring ? 0.02 + 0.1 * k : 0.03 + 0.9 * k;
        c.mat.color.setHex(c.ring ? 0x121314 : 0x1e1f23).lerp(c.color, (c.ring ? 0.04 : 0.25) * k);
        if (c.ring) c.ring.material.color.copy(c.color).multiplyScalar(0.15 + 0.85 * lit);
        c.mesh.children[0].position.y = (c.pressed ? 1.5 : 3) * MM;
      } else if (c.type === 'jog') {
        const a = state.jog[c.id] || 0; c.spin.rotation.y = -a;
      }
      const f = (this.focus === c);
      if (f) c.mesh.scale.setScalar(1.0 + 0.06 * (0.5 + 0.5 * Math.sin(this.t * 8)));
      else if (c.mesh.scale.x !== 1) c.mesh.scale.setScalar(1);
    }
    // meters
    state.meters.forEach((lv, i) => {
      const m = this.mixer.meters[i]; const lit = Math.round(lv * m.n);
      for (let k = 0; k < m.n; k++) {
        const col = k < lit ? (k >= m.n - 2 ? 0xff2020 : k >= m.n - 5 ? 0xffb020 : 0x30ff60) : 0x0c0c0c;
        m.seg.setColorAt(k, new THREE.Color(col));
      }
      m.seg.instanceColor.needsUpdate = true;
    });
    if (this.mode === 'vinyl' && state.decks) this.tts.forEach((t, i) => updateTurntable(t, state.decks[i], dt));
    this.spill.color.copy(state.spill); this.spill.intensity = 0.4 + 1.6 * state.spillI;
    this.strip.material.color.copy(state.spill).multiplyScalar(0.6 + 0.8 * state.spillI);
    this.flash.intensity = state.strobe * 5;
  }
  render(r, x, y, w, h) {
    r.setViewport(x, y, w, h); r.setScissor(x, y, w, h); r.setScissorTest(true);
    r.autoClear = false; r.clearDepth();
    r.render(this.scene, this.camera);
  }
}

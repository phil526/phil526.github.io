// FLOORFILLER • a direct-drive club turntable (generic, no brand), built in 3D and played directly.
// The platter + record is the "jog": grab the record to scratch or hold it, push the platter edge to nudge.
// The tonearm follows the groove: its stylus sits on the record at the radius the track has reached.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

const MM = 0.001;
const FONT = '"Barlow Condensed", "Arial Narrow", sans-serif';
export const TT = { W: 440, D: 350, H: 90 };
// mm from the back-left corner of the top
export const TT_LAYOUT = {
  platter: { x: 176, z: 176, r: 163 },
  record: 151, label: 50, slip: 152,
  pivot: { x: 382, z: 92 }, arm: 230, armY: 40,
  start: { x: 38, z: 322, w: 48, h: 30 },
  rpm: [{ id: 'rpm33', lab: '33', x: 88, z: 330 }, { id: 'rpm45', lab: '45', x: 114, z: 330 }],
  tempo: { x: 408, z0: 206, z1: 334 },
  range: { x: 408, z: 184, w: 30, h: 11 },
  rest: { x: 392, z: 262 },
  strobe: { x: 22, z: 300 },
  target: { x: 22, z: 26 },
};
const R_OUT = 146, R_IN = 62;   // groove radius at the start and end of the track

// the groove side of the record: colour, roughness and a circular anisotropy map so highlights streak round the grooves
function recordMaps() {
  const S = 1024, c = document.createElement('canvas'); c.width = c.height = S;
  const g = c.getContext('2d'); const cx = S / 2, k = S / 2 / TT_LAYOUT.record;
  g.fillStyle = '#060607'; g.fillRect(0, 0, S, S);
  // grooves: thin rings of slightly different level; band gaps between tracks are smoother and darker
  const gaps = [[R_OUT + 3, 151], [118, 120], [91, 93], [R_IN - 1, 0]];
  for (let r = TT_LAYOUT.record; r > R_IN - 2; r -= 0.18) {
    const inGap = gaps.some(([a, b]) => r <= Math.max(a, b) && r >= Math.min(a, b));
    const v = inGap ? 10 : 14 + Math.random() * 10 + 4 * Math.sin(r * 0.9);
    g.strokeStyle = `rgb(${v},${v},${v + 1})`; g.lineWidth = 0.18 * k; g.beginPath(); g.arc(cx, cx, r * k, 0, Math.PI * 2); g.stroke();
  }
  // run-out: glossy, with the lock groove
  g.fillStyle = '#0a0a0b'; g.beginPath(); g.arc(cx, cx, (R_IN - 2) * k, 0, Math.PI * 2); g.fill();
  g.strokeStyle = '#1c1c1e'; g.lineWidth = 0.6 * k; g.beginPath(); g.arc(cx, cx, 55 * k, 0, Math.PI * 2); g.stroke();
  const map = new THREE.CanvasTexture(c); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 8;
  // roughness: grooves a bit rough, run-out and band gaps polished
  const rc = document.createElement('canvas'); rc.width = rc.height = 256; const rg = rc.getContext('2d'); const rk = 128 / TT_LAYOUT.record;
  rg.fillStyle = 'rgb(70,70,70)'; rg.fillRect(0, 0, 256, 256);
  for (const [a, b] of gaps) { rg.strokeStyle = 'rgb(30,30,30)'; rg.lineWidth = Math.max(1, Math.abs(a - b) * rk); rg.beginPath(); rg.arc(128, 128, (a + b) / 2 * rk, 0, Math.PI * 2); rg.stroke(); }
  rg.fillStyle = 'rgb(28,28,28)'; rg.beginPath(); rg.arc(128, 128, (R_IN - 2) * rk, 0, Math.PI * 2); rg.fill();
  const rough = new THREE.CanvasTexture(rc);
  // anisotropy direction = tangent of the circle at each texel, in uv space (v runs up, canvas y runs down)
  const A = 128, ac = document.createElement('canvas'); ac.width = ac.height = A; const ag = ac.getContext('2d'); const id = ag.createImageData(A, A);
  for (let y = 0; y < A; y++) for (let x = 0; x < A; x++) {
    const u = (x + 0.5) / A - 0.5, v = 0.5 - (y + 0.5) / A, l = Math.hypot(u, v) || 1;
    const tx = -v / l, ty = u / l, o = (y * A + x) * 4;
    id.data[o] = Math.round((tx * 0.5 + 0.5) * 255); id.data[o + 1] = Math.round((ty * 0.5 + 0.5) * 255); id.data[o + 2] = 255; id.data[o + 3] = 255;
  }
  ag.putImageData(id, 0, 0);
  const aniso = new THREE.CanvasTexture(ac); aniso.colorSpace = THREE.NoColorSpace;
  return { map, rough, aniso };
}

// platter side: brushed aluminium with the four rows of strobe dots
function platterSide() {
  const c = document.createElement('canvas'); c.width = 2048; c.height = 64; const g = c.getContext('2d');
  const gr = g.createLinearGradient(0, 0, 0, 64); gr.addColorStop(0, '#9aa0a6'); gr.addColorStop(0.5, '#c4c9ce'); gr.addColorStop(1, '#7d838a');
  g.fillStyle = gr; g.fillRect(0, 0, 2048, 64);
  const rows = [[8, 180], [22, 183], [36, 186], [50, 190]];
  for (const [y, n] of rows) for (let i = 0; i < n; i++) { g.fillStyle = '#eef1f4'; g.fillRect(i * 2048 / n, y - 3, 2048 / n * 0.45, 6); g.fillStyle = '#4a4f55'; g.fillRect(i * 2048 / n + 2048 / n * 0.45, y - 3, 1.2, 6); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping; t.anisotropy = 8;
  return t;
}

// paper label, printed per record
function drawLabel(c, track, side) {
  const g = c.getContext('2d'), S = c.width, m = S / 2;
  g.clearRect(0, 0, S, S);
  g.fillStyle = '#b5121b'; g.beginPath(); g.arc(m, m, m, 0, Math.PI * 2); g.fill();
  for (let i = 0; i < 1400; i++) { g.fillStyle = `rgba(${Math.random() < 0.5 ? '0,0,0' : '255,255,255'},${Math.random() * 0.05})`; g.fillRect(Math.random() * S, Math.random() * S, 2, 2); }
  g.strokeStyle = 'rgba(255,235,220,0.55)'; g.lineWidth = S * 0.006; g.beginPath(); g.arc(m, m, m * 0.93, 0, Math.PI * 2); g.stroke();
  g.fillStyle = '#f6ead8'; g.textAlign = 'center'; g.textBaseline = 'middle';
  // label name round the top
  g.font = `700 ${Math.round(S * 0.07)}px ${FONT}`;
  const txt = 'FLOORFILLER RECORDS · LONDON SE1'; const R = m * 0.8, span = Math.PI * 1.1;
  [...txt].forEach((ch, i) => { const a = -Math.PI / 2 - span / 2 + span * (i + 0.5) / txt.length; g.save(); g.translate(m + Math.cos(a) * R, m + Math.sin(a) * R); g.rotate(a + Math.PI / 2); g.fillText(ch, 0, 0); g.restore(); });
  if (track) {
    const fit = (s, px, w) => { g.font = `700 ${px}px ${FONT}`; const tw = g.measureText(s).width; if (tw > w) g.font = `700 ${Math.floor(px * w / tw)}px ${FONT}`; };
    fit(track.title.toUpperCase(), Math.round(S * 0.105), S * 0.78); g.fillText(track.title.toUpperCase(), m, m + S * 0.19);
    fit(track.artist, Math.round(S * 0.075), S * 0.66); g.fillText(track.artist, m, m + S * 0.3);
    g.font = `600 ${Math.round(S * 0.06)}px ${FONT}`; g.fillText(`SIDE ${side}`, m - S * 0.25, m); g.fillText('33⅓ RPM', m + S * 0.25, m);
    g.fillText(`${track.bpm} BPM`, m, m - S * 0.2);
  } else {
    g.font = `700 ${Math.round(S * 0.08)}px ${FONT}`; g.fillText('SLIPMAT', m, m + S * 0.2);
  }
}

// a circle through a pivot: where an arm of length L from P meets the groove circle of radius r round C
function stylusAt(P, C, L, r) {
  const dx = C.x - P.x, dz = C.z - P.z, d = Math.hypot(dx, dz);
  const a = (L * L - r * r + d * d) / (2 * d), h = Math.sqrt(Math.max(0, L * L - a * a));
  const ux = dx / d, uz = dz / d, bx = P.x + a * ux, bz = P.z + a * uz;
  const s1 = { x: bx - h * uz, z: bz + h * ux }, s2 = { x: bx + h * uz, z: bz - h * ux };
  return s1.z > s2.z ? s1 : s2;   // the solution on the near (front) side of the record
}

export function buildTurntable(B, d, x) {
  const L = TT_LAYOUT, { W, D, H } = TT, M = B.M;
  if (!M.ttBody) {
    M.ttBody = new THREE.MeshStandardMaterial({ color: 0x141517, roughness: 0.4, metalness: 0.65 });
    M.felt = new THREE.MeshStandardMaterial({ color: 0x0d0d0e, roughness: 0.97, metalness: 0 });
    M.alu = new THREE.MeshStandardMaterial({ color: 0xb9bec4, roughness: 0.3, metalness: 1.0 });
    M.platSide = new THREE.MeshStandardMaterial({ map: platterSide(), roughness: 0.32, metalness: 0.9 });
    const rm = recordMaps();
    M.vinyl = new THREE.MeshPhysicalMaterial({ color: 0xffffff, map: rm.map, roughness: 1, roughnessMap: rm.rough, metalness: 0, clearcoat: 0.6, clearcoatRoughness: 0.25, anisotropy: 0.85, anisotropyMap: rm.aniso, envMapIntensity: 1.4 });
    M.vinylEdge = new THREE.MeshStandardMaterial({ color: 0x050506, roughness: 0.3 });
    M.cart = new THREE.MeshStandardMaterial({ color: 0x0c0c0d, roughness: 0.45, metalness: 0.2 });
    M.cartFront = new THREE.MeshStandardMaterial({ color: 0xa01218, roughness: 0.4, metalness: 0.1 });
  }
  const tex = B.printPanel(W, D, g => {
    g.font = `600 6.5px ${FONT}`;
    g.fillText('START · STOP', L.start.x, L.start.z - 21);
    g.fillText('33', L.rpm[0].x, L.rpm[0].z - 11); g.fillText('45', L.rpm[1].x, L.rpm[1].z - 11);
    g.fillText('PITCH ADJ', L.tempo.x, L.tempo.z1 + 10);
    for (let i = 0; i <= 16; i++) { const zz = L.tempo.z0 + (L.tempo.z1 - L.tempo.z0) * i / 16; g.fillRect(L.tempo.x - 14, zz - 0.2, i % 4 ? 3 : 6, 0.4); }
    g.font = `600 6px ${FONT}`;
    for (const [v, f] of [['−8', 0], ['−4', 0.25], ['0', 0.5], ['+4', 0.75], ['+8', 1]]) g.fillText(v, L.tempo.x - 21, L.tempo.z0 + (L.tempo.z1 - L.tempo.z0) * f);
    // brand + a pitch-zero LED pad
    g.fillStyle = '#5c6068'; g.font = `700 9px ${FONT}`; g.textAlign = 'left'; g.fillText('FF-1200', 150, 340); g.font = `600 6px ${FONT}`; g.fillText('QUARTZ DIRECT DRIVE TURNTABLE', 186, 340.5);
    g.textAlign = 'center'; g.fillStyle = '#8c9098'; g.font = `700 10px ${FONT}`; g.fillText(d === 0 ? 'DECK 1' : 'DECK 2', 404, 16);
    // platter well
    g.fillStyle = 'rgba(0,0,0,0.55)'; g.beginPath(); g.arc(L.platter.x, L.platter.z, L.platter.r + 3, 0, Math.PI * 2); g.fill();
    g.strokeStyle = 'rgba(255,255,255,0.08)'; g.lineWidth = 0.6; g.beginPath(); g.arc(L.pivot.x, L.pivot.z, 36, 0, Math.PI * 2); g.stroke();
  });
  const u = B.unit(W, D, H, x, tex);
  u.children[0].material = M.ttBody;
  const tt = { u, d, kind: 'vinyl' };
  const top = u.userData.top;

  // platter + slipmat + record spin together; the label is its own canvas so it can be reprinted per record
  const P0 = B.at(u, L.platter.x, L.platter.z);
  const g = new THREE.Group(); g.position.copy(P0); u.add(g);
  const well = new THREE.Mesh(new THREE.CylinderGeometry((L.platter.r + 2) * MM, (L.platter.r + 2) * MM, 3 * MM, 72), M.side); well.position.y = 0.5 * MM; g.add(well);
  const spin = new THREE.Group(); g.add(spin);
  const plat = new THREE.Mesh(new THREE.CylinderGeometry(L.platter.r * MM, L.platter.r * MM, 14 * MM, 96, 1), [M.platSide, M.alu, M.alu]); plat.position.y = 8 * MM; spin.add(plat);
  const slip = new THREE.Mesh(new THREE.CylinderGeometry(L.slip * MM, L.slip * MM, 1.6 * MM, 72), M.felt); slip.position.y = 15.8 * MM; spin.add(slip);
  const rec = new THREE.Group(); rec.position.y = 16.6 * MM; spin.add(rec);
  const disc = new THREE.Mesh(new THREE.CircleGeometry(L.record * MM, 96), M.vinyl); disc.rotation.x = -Math.PI / 2; disc.position.y = 1.9 * MM; rec.add(disc);
  const edge = new THREE.Mesh(new THREE.CylinderGeometry(L.record * MM, L.record * MM, 1.9 * MM, 96, 1, true), M.vinylEdge); edge.position.y = 0.95 * MM; rec.add(edge);
  const lc = document.createElement('canvas'); lc.width = lc.height = 512; drawLabel(lc, null, 'A');
  const lt = new THREE.CanvasTexture(lc); lt.colorSpace = THREE.SRGBColorSpace; lt.anisotropy = 8;
  const label = new THREE.Mesh(new THREE.CircleGeometry(L.label * MM, 64), new THREE.MeshStandardMaterial({ map: lt, roughness: 0.75, metalness: 0 }));
  label.rotation.x = -Math.PI / 2; label.position.y = 1.95 * MM; rec.add(label);
  const spindle = new THREE.Mesh(new THREE.CylinderGeometry(3.6 * MM, 3.6 * MM, 14 * MM, 20), M.chrome); spindle.position.y = 20 * MM; g.add(spindle);
  tt.rec = rec; tt.labelCv = lc; tt.labelTex = lt; tt.labelFor = undefined;
  const jog = B.reg({ id: `${d}.jog`, type: 'jog', mesh: g, spin, unit: u, r: L.platter.r, topR: L.record / L.platter.r, pickR: 86, x: L.platter.x, z: L.platter.z, angle: 0 });
  tt.jog = jog;

  // controls
  B.button(u, `${d}.play`, L.start.x, L.start.z, L.start.w, L.start.h, 0x707478, { label: 'START', body: 0x2a2c30, labelCol: '#d8dade' });
  L.rpm.forEach(r => B.button(u, `${d}.${r.id}`, r.x, r.z, 20, 10, 0xffa030, { label: r.lab, body: 0x2a2c30 }));
  B.button(u, `${d}.range`, L.range.x, L.range.z, L.range.w, L.range.h, 0xff3a3a, { label: '±8/16' });
  tt.tempo = B.fader(u, `${d}.tempo`, L.tempo.x, L.tempo.z0 + 6, L.tempo.z1 - 6, false, 0.5);
  tt.tempo.cap.children[0].material = M.alu;
  // pitch-zero LED, lit when the fader is at 0
  tt.zeroLed = new THREE.Mesh(new THREE.BoxGeometry(2.5 * MM, 0.8 * MM, 2.5 * MM), new THREE.MeshBasicMaterial({ color: 0x103010 }));
  tt.zeroLed.position.copy(B.at(u, L.tempo.x + 15, (L.tempo.z0 + L.tempo.z1) / 2, 0.3 * MM)); u.add(tt.zeroLed);

  // strobe lamp (front left) and the pop-up target light (back left)
  const strobe = new THREE.Mesh(new THREE.CylinderGeometry(9 * MM, 10 * MM, 10 * MM, 24), M.ttBody); strobe.position.copy(B.at(u, L.strobe.x, L.strobe.z, 5 * MM)); u.add(strobe);
  const lens = new THREE.Mesh(new THREE.CircleGeometry(6 * MM, 20), new THREE.MeshBasicMaterial({ color: 0xff7a18 })); lens.rotation.x = -Math.PI / 2; lens.position.copy(B.at(u, L.strobe.x, L.strobe.z, 10.2 * MM)); u.add(lens);
  const tl = new THREE.Group(); tl.position.copy(B.at(u, L.target.x, L.target.z)); u.add(tl);
  const tlPole = new THREE.Mesh(new THREE.CylinderGeometry(3.5 * MM, 3.5 * MM, 46 * MM, 12), M.alu); tlPole.position.y = 23 * MM; tl.add(tlPole);
  const tlHead = new THREE.Mesh(new THREE.CylinderGeometry(6 * MM, 6 * MM, 14 * MM, 16), M.ttBody); tlHead.rotation.z = Math.PI / 2; tlHead.position.set(4 * MM, 48 * MM, 0); tl.add(tlHead);
  const tlLens = new THREE.Mesh(new THREE.CircleGeometry(4.5 * MM, 16), new THREE.MeshBasicMaterial({ color: 0xfff2d8 })); tlLens.rotation.y = Math.PI / 2; tlLens.position.set(11.2 * MM, 48 * MM, 0); tl.add(tlLens);
  tl.rotation.y = -0.6;

  // tonearm: base, gimbal, S-shaped tube, counterweight, headshell + cartridge
  const pv = B.at(u, L.pivot.x, L.pivot.z);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(32 * MM, 33 * MM, 5 * MM, 48), M.alu); base.position.copy(pv); base.position.y += 2.5 * MM; u.add(base);
  const collar = new THREE.Mesh(new THREE.CylinderGeometry(22 * MM, 24 * MM, 16 * MM, 40), M.ttBody); collar.position.copy(pv); collar.position.y += 13 * MM; u.add(collar);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(23 * MM, 1.2 * MM, 8, 40), M.alu); ring.rotation.x = Math.PI / 2; ring.position.copy(pv); ring.position.y += 16 * MM; u.add(ring);
  const yaw = new THREE.Group(); yaw.position.copy(pv); yaw.position.y += 21 * MM; u.add(yaw);
  const gimbal = new THREE.Mesh(new RoundedBoxGeometry(22 * MM, 18 * MM, 22 * MM, 2, 3 * MM), M.alu); gimbal.position.y = 8 * MM; yaw.add(gimbal);
  const lift = new THREE.Group(); lift.position.y = (L.armY - 21) * MM; yaw.add(lift);
  const Lm = L.arm;
  // arm along local -x to the stylus; S-bends in z
  const pts = [[16, 0], [0, 0], [-40, 0], [-80, 9], [-125, 12], [-165, 2], [-190, -9], [-203, -10.8]].map(([a, b]) => new THREE.Vector3(a * MM, 0, b * MM));
  const tube = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 64, 3.6 * MM, 10, false), M.alu); lift.add(tube);
  const cw = new THREE.Mesh(new THREE.CylinderGeometry(15 * MM, 15 * MM, 30 * MM, 32), M.cart); cw.rotation.z = Math.PI / 2; cw.position.set(40 * MM, 0, 0); lift.add(cw);
  const cwFace = new THREE.Mesh(new THREE.CylinderGeometry(15.4 * MM, 15.4 * MM, 4 * MM, 32), M.alu); cwFace.rotation.z = Math.PI / 2; cwFace.position.set(27 * MM, 0, 0); lift.add(cwFace);
  // headshell: offset angle, stylus exactly at local (-L, -drop, 0)
  const hs = new THREE.Group(); hs.position.set(-Lm * MM, 0, 0); hs.rotation.y = 0.38; lift.add(hs);
  const drop = (L.armY - 18.5) * MM;   // from the arm's height down to the record surface
  const shell = new THREE.Mesh(new RoundedBoxGeometry(50 * MM, 4 * MM, 18 * MM, 2, 1.5 * MM), M.alu); shell.position.set(4 * MM, -3 * MM, 0); hs.add(shell);
  const finger = new THREE.Mesh(new THREE.BoxGeometry(14 * MM, 1.5 * MM, 4 * MM), M.alu); finger.position.set(-4 * MM, -2 * MM, 13 * MM); finger.rotation.y = -0.5; hs.add(finger);
  const cart = new THREE.Mesh(new THREE.BoxGeometry(26 * MM, 14 * MM, 15 * MM), M.cart); cart.position.set(6 * MM, -12 * MM, 0); hs.add(cart);
  const cf = new THREE.Mesh(new THREE.BoxGeometry(4 * MM, 12 * MM, 15.4 * MM), M.cartFront); cf.position.set(-8 * MM, -12 * MM, 0); hs.add(cf);
  const sty = new THREE.Mesh(new THREE.ConeGeometry(1.2 * MM, drop - 19 * MM, 6), M.chrome); sty.position.set(0, -19 * MM - (drop - 19 * MM) / 2, 0); sty.rotation.x = Math.PI; hs.add(sty);
  // arm rest and cue lever
  const rest = new THREE.Mesh(new THREE.CylinderGeometry(4 * MM, 5 * MM, 34 * MM, 14), M.ttBody); rest.position.copy(B.at(u, L.rest.x, L.rest.z, 17 * MM)); u.add(rest);
  const clip = new THREE.Mesh(new THREE.TorusGeometry(5 * MM, 1.3 * MM, 6, 16, Math.PI), M.alu); clip.position.copy(B.at(u, L.rest.x, L.rest.z, 35 * MM)); clip.rotation.y = Math.PI / 2; u.add(clip);
  const cue = new THREE.Mesh(new THREE.BoxGeometry(5 * MM, 6 * MM, 16 * MM), M.alu); cue.position.copy(B.at(u, L.pivot.x + 36, L.pivot.z + 58, 7 * MM)); cue.rotation.y = 0.4; u.add(cue);
  tt.arm = { yaw, lift, phi: Math.PI / 2, liftA: -0.05 };
  return tt;
}

// every frame: tonearm follows the groove; label reprinted when the record changes
export function updateTurntable(tt, deck, dt) {
  const L = TT_LAYOUT, a = tt.arm;
  let phi, liftA;
  if (deck && deck.data) {
    const prog = Math.min(1, Math.max(0, deck.pos() / deck.data.length));
    const r = R_OUT - (R_OUT - R_IN) * prog;
    const s = stylusAt(L.pivot, L.platter, L.arm, r);
    // arm points along local -x: stylus = pivot + (-L cos phi, L sin phi)
    phi = Math.atan2(s.z - L.pivot.z, -(s.x - L.pivot.x)) - 0.0;
    liftA = 0;
  } else { phi = Math.PI / 2 - 0.03; liftA = -0.06; }
  a.phi += (phi - a.phi) * Math.min(1, dt * 6); a.liftA += (liftA - a.liftA) * Math.min(1, dt * 5);
  a.yaw.rotation.y = a.phi; a.lift.rotation.z = a.liftA;
  tt.rec.visible = !!(deck && deck.data);
  const id = deck && deck.track ? deck.track.id : null;
  if (id !== tt.labelFor) { tt.labelFor = id; drawLabel(tt.labelCv, deck && deck.track, tt.d === 0 ? 'A' : 'B'); tt.labelTex.needsUpdate = true; }
  if (tt.zeroLed) tt.zeroLed.material.color.setHex(deck && Math.abs(deck.pitch) < 1e-4 ? 0x40ff60 : 0x103010);
}

/* Trocadero Arcade: retro attract-mode intro.
   Plays once per browser session when the arcade opens (not when you come back from a game),
   skips on any press, tap or click, and can be replayed from the footer.
   ?intro forces it, ?nointro turns it off, the walk-in hall (hall/) replaces it as the opener, ?introcapture exposes a frame-by-frame renderer for the MP4. */
(() => {
'use strict';
const D = document, R = D.documentElement, Q = location.search;
const CAP = /[?&]introcapture\b/.test(Q);
const DUR = 16.6;              /* seconds until it hands over to the arcade by itself */
const SPAWN0 = 6.3, IV = 0.3, FLY = 1.6;   /* game reel timing */
const store = {
  get(s, k) { try { return s.getItem(k) } catch (e) { return null } },
  set(s, k, v) { try { s.setItem(k, v) } catch (e) {} }
};
let SS = null, LS = null;
try { SS = sessionStorage } catch (e) {}
try { LS = localStorage } catch (e) {}

/* ---------- should it play? ---------- */
let fromGame = false;
try {
  const r = D.referrer;
  if (r && r.indexOf(location.origin + '/') === 0) {
    const p = new URL(r).pathname;
    fromGame = !(p === '/' || p === '/index.html');
  }
} catch (e) {}
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const force = /[?&]intro\b/.test(Q) || CAP;
const autoPlay = force || (!R.classList.contains('hall-on') && !/[?&]nointro\b/.test(Q) && !(SS && store.get(SS, 'arcade.intro') === '1') && !fromGame && !reduce);
if (autoPlay) R.classList.add('intro-on');
if (autoPlay && !CAP && SS) store.set(SS, 'arcade.intro', '1');

const css = `
.intro-on body>header,.intro-on body>.spot,.intro-on body>main,.intro-on body>footer{visibility:hidden}
.intro-on body{overflow:hidden}
#intro{position:fixed;inset:0;z-index:90;background:#000;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;transition:opacity .55s ease,transform .55s ease;user-select:none;-webkit-user-select:none}
#intro canvas{position:absolute;inset:0;width:100%;height:100%;image-rendering:crisp-edges;image-rendering:pixelated}
#intro::after{content:"";position:absolute;inset:0;pointer-events:none;background:repeating-linear-gradient(to bottom,rgba(0,0,0,.2) 0 1px,transparent 1px 3px),radial-gradient(ellipse at center,transparent 58%,rgba(0,0,0,.6) 100%)}
#intro.out{opacity:0;transform:scale(1.05);pointer-events:none}
#intro .ibar{position:absolute;left:0;right:0;bottom:0;z-index:2;display:flex;justify-content:space-between;align-items:center;gap:12px;padding:0 max(16px,env(safe-area-inset-right,0px)) calc(14px + env(safe-area-inset-bottom,0px)) max(16px,env(safe-area-inset-left,0px));pointer-events:none}
#intro .ibtn{pointer-events:auto;display:inline-flex;align-items:center;gap:8px;min-height:40px;padding:0 14px;font:11px/1 "Press Start 2P",monospace;color:#f6f1e7;background:rgba(14,12,20,.78);border:1px solid #3a3347;border-radius:99px;cursor:pointer}
#intro .ibtn:hover,#intro .ibtn:focus-visible{border-color:#ffc43a;outline:none}
#intro .ibtn.nudge{border-color:#ffc43a;animation:inudge 1.2s ease-in-out infinite}
@keyframes inudge{50%{box-shadow:0 0 0 4px rgba(255,196,58,.25)}}
#intro .ibtn .k{display:inline-grid;place-items:center;min-width:20px;height:20px;border-radius:10px;background:#3fae4a;color:#fff;font:10px/1 "Press Start 2P",monospace}
#intro .ibtn .k.x{background:#2f6fd6}
#intro:not(.pad) .ibtn .k{display:none}
.intro-replay{font:inherit;font-size:14px;color:var(--dim,#b9b0c4);background:none;border:0;padding:0;cursor:pointer;text-decoration:underline;text-underline-offset:3px}
.intro-replay:hover,.intro-replay:focus-visible{color:var(--gold,#ffc43a);outline:none}
`;
const st = D.createElement('style'); st.textContent = css; D.head.appendChild(st);

/* ---------- little helpers ---------- */
const clamp = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x;
const lerp = (a, b, q) => a + (b - a) * q;
const seg = (t, a, b) => clamp((t - a) / (b - a));
const eOut = q => 1 - Math.pow(1 - q, 3);
const eInOut = q => q < .5 ? 4 * q * q * q : 1 - Math.pow(-2 * q + 2, 3) / 2;
const eBack = q => { const c = 2.2; return 1 + (c + 1) * Math.pow(q - 1, 3) + c * Math.pow(q - 1, 2) };
function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 } }
const hash = n => { let x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x) };
/* integral of a trapezoid speed boost: 0 before a, ramps to 1 by b, holds to c, back to 0 by d */
function trapI(t, a, b, c, d) {
  if (t <= a) return 0;
  if (t < b) return (t - a) * (t - a) / (2 * (b - a));
  const r = (b - a) / 2;
  if (t < c) return r + (t - b);
  const h = r + (c - b);
  if (t < d) { const u = t - c; return h + u - u * u / (2 * (d - c)) }
  return h + (d - c) / 2;
}
const FONT_PX = '"Press Start 2P", monospace';
const FONT_LOGO = 'Bungee, Impact, "Arial Black", sans-serif';

/* ============================================================
   SOUND: one score, used live (AudioContext) and for the MP4 (OfflineAudioContext)
   ============================================================ */
function noiseBuf(ac) {
  const n = ac.sampleRate, b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0);
  const r = rng(7); for (let i = 0; i < n; i++) d[i] = r() * 2 - 1; return b;
}
function chimeBuf(ac) {
  const sr = ac.sampleRate, n = Math.ceil(1.1 * sr), b = ac.createBuffer(1, n, sr), d = b.getChannelData(0);
  const bell = (f, t0, tau, gain) => { const s = Math.round(t0 * sr); let pc = 0, pm = 0; for (let i = s; i < n; i++) { const t = (i - s) / sr, env = t < .002 ? t / .002 : Math.exp(-(t - .002) / tau); const idx = 3.5 * Math.exp(-t / (tau * .5)); const v = .7 * Math.sin(6.2832 * pc + idx * Math.sin(6.2832 * pm)) + .5 * Math.sin(6.2832 * f * t) + .15 * Math.sin(6.2832 * f * 2.01 * t); d[i] += v * env * gain; pc += f / sr; pm += f * 3.5 / sr } };
  bell(1319, 0, .3, 1); bell(1976, .085, .34, .8); bell(2637, .17, .22, .3);
  let m = 1e-6; for (const v of d) m = Math.max(m, Math.abs(v)); for (let i = 0; i < n; i++) d[i] /= m;
  return b;
}
function makeKit(ac, out) {
  const nb = noiseBuf(ac);
  const k = {
    ac, out, nb,
    osc(type, f, at, dur, vol, o = {}) {
      const os = ac.createOscillator(), g = ac.createGain(), a = o.a ?? .005;
      os.type = type; os.frequency.setValueAtTime(f, at);
      if (o.f1) os.frequency.exponentialRampToValueAtTime(o.f1, at + (o.ft ?? dur));
      if (o.det) os.detune.value = o.det;
      g.gain.setValueAtTime(0.0001, at); g.gain.linearRampToValueAtTime(vol, at + a);
      if (o.hold) g.gain.setValueAtTime(vol, at + o.hold);
      g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
      let node = os;
      if (o.lp) { const f2 = ac.createBiquadFilter(); f2.type = 'lowpass'; f2.frequency.value = o.lp; f2.Q.value = o.q ?? 1; node.connect(f2); node = f2 }
      if (o.bp) { const f2 = ac.createBiquadFilter(); f2.type = 'bandpass'; f2.frequency.value = o.bp; f2.Q.value = o.q ?? 1; node.connect(f2); node = f2 }
      node.connect(g).connect(o.dest || out);
      if (o.send) g.connect(o.send);
      os.start(at); os.stop(at + dur + .05);
    },
    noise(at, dur, vol, type, f0, o = {}) {
      const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain();
      s.buffer = nb; f.type = type; f.frequency.setValueAtTime(f0, at);
      if (o.f1) f.frequency.exponentialRampToValueAtTime(o.f1, at + dur);
      f.Q.value = o.q ?? .8;
      const a = o.a ?? .002;
      g.gain.setValueAtTime(0.0001, at); g.gain.linearRampToValueAtTime(vol, at + a);
      g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
      s.connect(f).connect(g).connect(o.dest || out);
      s.start(at, (at * 7.3) % .5); s.stop(at + dur + .05);
    }
  };
  k.kick = at => k.osc('sine', 150, at, .34, .85, { f1: 42, ft: .14 });
  k.snare = (at, v = 1) => { k.noise(at, .17, .26 * v, 'highpass', 1700); k.osc('triangle', 210, at, .09, .16 * v) };
  k.hat = (at, v = 1) => k.noise(at, .04, .055 * v, 'highpass', 8000);
  k.crash = at => k.noise(at, 1.7, .11, 'highpass', 4500);
  k.tick = (at, f = 900, v = .2) => { k.osc('sine', f, at, .06, v); k.noise(at, .01, v * .5, 'highpass', 3000) };
  k.chime = (at, v = .3) => { const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = chimeBuf(ac); g.gain.value = v; s.connect(g).connect(out); s.start(at) };
  return k;
}
/* schedule the whole score; `from` lets sound join part-way through */
function score(ac, out, from, nGames) {
  const k = makeKit(ac, out);
  const base = ac.currentTime + .03 - from;
  const at = (t, fn) => { if (t >= from - .001) fn(base + t) };
  /* echo for the arpeggio */
  const dl = ac.createDelay(1), fb = ac.createGain(), wet = ac.createGain();
  dl.delayTime.value = .375; fb.gain.value = .32; wet.gain.value = .5;
  dl.connect(fb).connect(dl); dl.connect(wet).connect(out);

  /* CRT switching on */
  at(.12, x => { k.osc('sine', 95, x, .3, .5, { f1: 34 }); k.noise(x, .22, .22, 'lowpass', 900) });
  at(.16, x => k.osc('sine', 7400, x, 1.3, .006, { a: .08 }));
  /* boot lines */
  for (let i = 0; i < 9; i++) if (i !== 2 && i !== 7) at(1.05 + i * .2, x => k.osc('square', i === 6 ? 1760 : 1320, x, .045, .045));
  at(2.37, x => k.osc('square', 1760, x, .05, .045));
  /* glitch into the title */
  at(2.86, x => { k.noise(x, .2, .16, 'bandpass', 2200, { q: 2 }); k.osc('sawtooth', 55, x, .22, .1) });
  /* letters landing */
  for (let i = 0; i < 9; i++) at(3.35 + i * .09 + .24, x => k.tick(x, 820 * Math.pow(1.06, i), .16));
  /* neon flicker and hum */
  [[4.55, .05], [4.68, .04], [4.8, 1.25]].forEach(([s, d], j) => at(s, x => k.osc('sawtooth', 118, x, d + .02, j < 2 ? .05 : .03, { bp: 900, q: 2, a: .004, hold: d })));

  /* music: A minor, 120 bpm, bars of 2 s from 3.0 to 13.0 */
  const bars = [
    { t: 3, r: 110, arp: [440, 523.25, 659.25, 880], pad: [220, 261.63, 329.63] },
    { t: 5, r: 87.31, arp: [349.23, 440, 523.25, 698.46], pad: [174.61, 220, 261.63] },
    { t: 7, r: 130.81, arp: [523.25, 659.25, 783.99, 1046.5], pad: [261.63, 329.63, 392] },
    { t: 9, r: 98, arp: [392, 493.88, 587.33, 783.99], pad: [196, 246.94, 293.66] },
    { t: 11, r: 87.31, arp: [349.23, 440, 523.25, 698.46], pad: [174.61, 220, 261.63] }
  ];
  bars.forEach(b => {
    b.pad.forEach(f => [-8, 8].forEach(det => at(b.t, x => k.osc('sawtooth', f, x, 2.1, .02, { a: .35, hold: 1.6, lp: 1300, det }))));
    for (let e = 0; e < 8; e++) at(b.t + e * .25, x => k.osc('sawtooth', e % 2 ? b.r * 2 : b.r, x, .23, .2, { lp: 650, q: 5 }));
    if (b.t >= 5) for (let s = 0; s < 16; s++) {
      const f = b.arp[[0, 1, 2, 3, 2, 1, 2, 3][s % 8]];
      at(b.t + s * .125, x => k.osc('square', f, x, .11, .04, { send: dl }));
    }
  });
  for (let h = 0; h < 20; h++) at(3 + h * .5 + .25, x => k.hat(x, .8));
  for (let h = 0; h < 8; h++) at(3 + h * .5, x => k.hat(x, .5));
  for (let b = 0; b < 16; b++) {
    const t = 5 + b * .5;
    at(t, x => k.kick(x)); at(t, x => k.hat(x));
    if (b % 2 && t < 12.4) at(t, x => k.snare(x));
  }
  for (let s = 0; s < 8; s++) at(12.5 + s * .0625, x => k.snare(x, .4 + s * .08));
  /* reel whooshes */
  for (let g = 0; g < nGames; g++) at(SPAWN0 + g * IV + FLY * .66, x => k.noise(x, .32, .05, 'bandpass', 500, { f1: 2600, q: 1.5, a: .12 }));
  /* PRESS START: the big Am landing, then a slow twinkle */
  at(13, x => { k.crash(x); k.kick(x); [440, 523.25, 659.25, 880].forEach(f => k.osc('square', f, x, .9, .035, { send: dl })) });
  [220, 261.63, 329.63, 440].forEach(f => [-7, 7].forEach(det => at(13, x => k.osc('sawtooth', f, x, 3.6, .018, { a: .25, hold: 2.6, lp: 1600, det }))));
  at(13, x => k.osc('sawtooth', 55, x, 3.4, .22, { a: .01, hold: 2.4, lp: 300 }));
  [880, 659.25, 523.25, 659.25, 880, 1046.5, 880].forEach((f, i) => at(13.6 + i * .42, x => k.osc('triangle', f, x, .35, .05, { send: dl })));
  return k;
}
function masterChain(ac) {
  const g = ac.createGain(), comp = ac.createDynamicsCompressor();
  comp.threshold.value = -14; comp.ratio.value = 4; comp.attack.value = .004; comp.release.value = .2;
  g.gain.value = .55; g.connect(comp).connect(ac.destination);
  return g;
}
function wav(buf) {
  const ch = buf.numberOfChannels, n = buf.length, sr = buf.sampleRate, dv = new DataView(new ArrayBuffer(44 + n * ch * 2));
  const w = (o, s) => { for (let i = 0; i < s.length; i++) dv.setUint8(o + i, s.charCodeAt(i)) };
  w(0, 'RIFF'); dv.setUint32(4, 36 + n * ch * 2, true); w(8, 'WAVE'); w(12, 'fmt '); dv.setUint32(16, 16, true);
  dv.setUint16(20, 1, true); dv.setUint16(22, ch, true); dv.setUint32(24, sr, true); dv.setUint32(28, sr * ch * 2, true);
  dv.setUint16(32, ch * 2, true); dv.setUint16(34, 16, true); w(36, 'data'); dv.setUint32(40, n * ch * 2, true);
  const data = []; for (let c = 0; c < ch; c++) data.push(buf.getChannelData(c));
  let o = 44; for (let i = 0; i < n; i++) for (let c = 0; c < ch; c++) { const v = clamp(data[c][i], -1, 1); dv.setInt16(o, v < 0 ? v * 0x8000 : v * 0x7fff, true); o += 2 }
  return new Uint8Array(dv.buffer);
}

/* ============================================================
   PICTURE: everything is drawn by draw(t) on a small canvas, scaled up with hard pixels
   ============================================================ */
function makeRenderer(cv, games) {
  const c = cv.getContext('2d');
  let W = 640, H = 360, U = 1, PX = 8;
  const stars = []; { const r = rng(42); for (let i = 0; i < 110; i++) stars.push({ x: r(), y: r(), s: r() < .18 ? 2 : 1, p: r() * 6.28, sp: 1 + r() * 3 }) }
  const imgs = games.map(g => { const im = new Image(); im.decoding = 'async'; im.src = g.src; return im });
  let L = null;   /* cached logo sprites */

  function buildLogo() {
    const word = 'TROCADERO';
    c.font = `100px ${FONT_LOGO}`;
    const w100 = c.measureText(word).width || 700;
    const fs = Math.round(Math.min(W * .86 * 100 / w100, H * .2, 120 * U));
    c.font = `${fs}px ${FONT_LOGO}`;
    const total = c.measureText(word).width, pad = Math.ceil(fs * .2), hh = Math.ceil(fs * 1.45);
    const letters = [...word].map((ch, i) => {
      const ox = c.measureText(word.slice(0, i)).width - total / 2;
      const lw = c.measureText(ch).width, cw = Math.ceil(lw + pad * 2), s = D.createElement('canvas');
      s.width = cw; s.height = hh;
      const x = s.getContext('2d'); x.font = `${fs}px ${FONT_LOGO}`; x.textBaseline = 'middle';
      const by = hh * .45, depth = Math.max(2, Math.round(fs * .09));
      for (let d = depth; d >= 1; d--) { x.fillStyle = d === depth ? '#2a040a' : '#7a0d18'; x.fillText(ch, pad + d * .45, by + d) }
      x.lineJoin = 'round'; x.lineWidth = Math.max(2, fs * .07); x.strokeStyle = '#140409'; x.strokeText(ch, pad, by);
      const gr = x.createLinearGradient(0, by - fs * .42, 0, by + fs * .42);
      gr.addColorStop(0, '#fff6d2'); gr.addColorStop(.42, '#ffd24a'); gr.addColorStop(.58, '#ffb21c'); gr.addColorStop(1, '#ff6a2a');
      x.fillStyle = gr; x.fillText(ch, pad, by);
      x.fillStyle = 'rgba(255,255,255,.55)'; x.fillRect(pad + lw * .12, by - fs * .36, Math.max(1, lw * .18), Math.max(1, fs * .05));
      return { ch, ox, lw, s, pad, by };
    });
    /* solid mask of the whole word for the shine */
    const mw = Math.ceil(total + pad * 2), mask = D.createElement('canvas'); mask.width = mw; mask.height = hh;
    const mx = mask.getContext('2d'); mx.font = `${fs}px ${FONT_LOGO}`; mx.textBaseline = 'middle'; mx.fillStyle = '#fff'; mx.fillText(word, pad, hh * .45);
    const tmp = D.createElement('canvas'); tmp.width = mw; tmp.height = hh;
    /* ARCADE neon */
    const afs = Math.round(fs * .5), sp = afs * .36;
    c.font = `${afs}px ${FONT_LOGO}`;
    const aw = [...'ARCADE'].map(ch => c.measureText(ch).width), atot = aw.reduce((a, b) => a + b, 0) + sp * 5;
    let ax = -atot / 2; const apos = aw.map(w => { const p = ax; ax += w + sp; return p });
    L = { fs, total, pad, hh, letters, mask, tmp, afs, apos, atot };
  }
  function resize(w, h) {
    W = cv.width = w; H = cv.height = h;
    U = Math.min(W, H * 16 / 9) / 640;
    PX = 8 * Math.max(1, Math.round(W / (W < H ? 300 : 640)));
    buildLogo();
  }

  /* -------- pieces -------- */
  function pxText(s, x, y, size, col, align = 'left', shadow = true) {
    c.font = `${size}px ${FONT_PX}`; c.textAlign = align; c.textBaseline = 'top';
    if (shadow) { c.fillStyle = 'rgba(0,0,0,.85)'; c.fillText(s, x + Math.max(1, size / 8), y + Math.max(1, size / 8)) }
    c.fillStyle = col; c.fillText(s, x, y);
  }
  function sparkle(x, y, r, col = '#ffc43a', a = 1) {
    if (r <= .3 || a <= 0) return;
    c.globalAlpha = a; c.fillStyle = col; c.beginPath();
    c.moveTo(x, y - r); c.lineTo(x + r * .28, y - r * .28); c.lineTo(x + r, y); c.lineTo(x + r * .28, y + r * .28);
    c.lineTo(x, y + r); c.lineTo(x - r * .28, y + r * .28); c.lineTo(x - r, y); c.lineTo(x - r * .28, y - r * .28); c.closePath(); c.fill();
    c.globalAlpha = 1;
  }
  function crt(t) {
    c.fillStyle = '#000'; c.fillRect(0, 0, W, H);
    if (t < .12) return;
    if (t < .32) {
      const q = eOut(seg(t, .12, .32)), w = W * q, h = Math.max(2, 2 * U);
      c.shadowColor = '#fff6d6'; c.shadowBlur = 10 * U; c.fillStyle = '#fff6d6'; c.fillRect((W - w) / 2, H / 2 - h / 2, w, h); c.shadowBlur = 0;
      return;
    }
    if (t < .55) {
      const q = eOut(seg(t, .32, .55)), h = lerp(2 * U, H, q);
      c.fillStyle = `rgb(${lerp(255, 40, q) | 0},${lerp(246, 34, q) | 0},${lerp(214, 60, q) | 0})`; c.fillRect(0, H / 2 - h / 2, W, h);
      return;
    }
    const q = seg(t, .55, 1);
    c.fillStyle = `rgb(${lerp(40, 11, q) | 0},${lerp(34, 9, q) | 0},${lerp(60, 18, q) | 0})`; c.fillRect(0, 0, W, H);
  }
  const BOOT = () => [
    ['TROCADERO ARCADE SYSTEM', '#ffc43a'], ['(C) 2026  PHIL526', '#b9b0c4'], ['', ''],
    ['ROM CHECK ........ OK', '#f6f1e7'], ['RAM CHECK ........ OK', '#f6f1e7'], ['SOUND CHIP ....... OK', '#f6f1e7'],
    [`GAMES FOUND ...... ${String(games.length).padStart(2, '0')}`, '#4cd97b'], ['', ''], ['FREE PLAY', '#ff3d4a']
  ];
  function boot(t) {
    if (t < .95) return;
    const lines = BOOT(), x0 = Math.round(Math.max(PX * 2, (W - 23 * PX) / 2)), lh = Math.round(PX * 2);
    const y0 = Math.round(H / 2 - lines.length * lh / 2);
    let cursor = null;
    lines.forEach(([s, col], i) => {
      const ts = 1.05 + i * .2, n = Math.floor((t - ts) * 70);
      if (n <= 0 || !s) { if (n > 0 && !cursor) cursor = null; return }
      const shown = s.slice(0, Math.min(s.length, n));
      pxText(shown, x0, y0 + i * lh, PX, col, 'left', false);
      c.font = `${PX}px ${FONT_PX}`; cursor = [x0 + c.measureText(shown).width + 2, y0 + i * lh];
    });
    if (cursor && Math.floor(t * 4) % 2 === 0) { c.fillStyle = '#ffc43a'; c.fillRect(cursor[0], cursor[1], PX, PX) }
  }
  function horizonY() { return Math.round(H * (W < H ? .6 : .62)) }
  function sky(t, hz) {
    const g = c.createLinearGradient(0, 0, 0, hz);
    g.addColorStop(0, '#05030b'); g.addColorStop(.55, '#170a2a'); g.addColorStop(1, '#4a123f');
    c.fillStyle = g; c.fillRect(0, 0, W, hz);
    for (const s of stars) {
      const y = s.y * hz * .92; if (y > hz - 4) continue;
      const a = .35 + .65 * Math.abs(Math.sin(t * s.sp + s.p));
      c.globalAlpha = a; c.fillStyle = s.s > 1 ? '#fff1c4' : '#c9c0ff'; c.fillRect(Math.round(s.x * W), Math.round(y), s.s, s.s);
    }
    c.globalAlpha = 1;
    return g;
  }
  function sun(t, hz, skyG) {
    const sr = Math.min(W, H) * (W < H ? .32 : .3), q = eOut(seg(t, 3, 4.3));
    const cy = hz + sr * 1.15 - q * sr * 1.4, cx = W / 2;
    c.save(); c.beginPath(); c.rect(0, 0, W, hz); c.clip();
    const glow = c.createRadialGradient(cx, cy, sr * .6, cx, cy, sr * 1.9);
    glow.addColorStop(0, 'rgba(255,90,80,.32)'); glow.addColorStop(1, 'rgba(255,61,74,0)');
    c.fillStyle = glow; c.fillRect(cx - sr * 2, cy - sr * 2, sr * 4, sr * 4);
    const g = c.createLinearGradient(0, cy - sr, 0, cy + sr);
    g.addColorStop(0, '#fff0a8'); g.addColorStop(.35, '#ffc43a'); g.addColorStop(.7, '#ff5a3d'); g.addColorStop(1, '#d1135a');
    c.fillStyle = g; c.beginPath(); c.arc(cx, cy, sr, 0, 6.2832); c.fill();
    /* the stripes cut through the lower half */
    c.fillStyle = skyG;
    const step = sr * .17, off = (t * 7 * U) % step;
    for (let i = -1; i < 10; i++) {
      const y = cy - sr * .4 + i * step + off; if (y < cy - sr * .4) continue;
      const h = Math.max(1.5 * U, (y - (cy - sr * .45)) / sr * step * .75);
      c.fillRect(cx - sr - 2, y, sr * 2 + 4, h);
    }
    c.restore();
  }
  function grid(t, hz) {
    const fg = c.createLinearGradient(0, hz, 0, H);
    fg.addColorStop(0, '#2a0a2e'); fg.addColorStop(.35, '#12061a'); fg.addColorStop(1, '#05020a');
    c.fillStyle = fg; c.fillRect(0, hz, W, H - hz);
    const pos = 1.1 * t + 4.2 * trapI(t, 6, 6.7, 12.7, 13.5);
    const ph = pos % 1;
    c.save(); c.beginPath();
    for (let j = 0; j < 30; j++) {
      const z = 30 - j - ph; if (z < .25) continue;
      const y = hz + (H - hz) * (1.1 / z); if (y > H + 2) continue;
      c.moveTo(0, Math.round(y) + .5); c.lineTo(W, Math.round(y) + .5);
    }
    const spB = Math.max(W, H * .9) * .16;
    for (let i = -14; i <= 14; i++) { c.moveTo(W / 2 + i * spB * .035, hz); c.lineTo(W / 2 + i * spB * 1.6, H + (H - hz)) }
    c.strokeStyle = '#ff3d6e'; c.lineWidth = Math.max(1, U); c.shadowColor = '#ff2a8a'; c.shadowBlur = 6 * U; c.stroke();
    c.restore();
    /* horizon glow line */
    const hg = c.createLinearGradient(0, hz - 14 * U, 0, hz + 6 * U);
    hg.addColorStop(0, 'rgba(255,61,110,0)'); hg.addColorStop(.7, 'rgba(255,120,140,.55)'); hg.addColorStop(1, 'rgba(255,61,110,0)');
    c.fillStyle = hg; c.fillRect(0, hz - 14 * U, W, 20 * U);
  }
  function logo(t, x, y, sc) {
    if (!L) return;
    const { fs, letters, hh, pad } = L;
    letters.forEach((l, i) => {
      const tl = 3.35 + i * .09, q = seg(t, tl, tl + .32); if (q <= 0) return;
      const fall = (1 - eBack(q)) * H * .75;
      const sq = 1 - .16 * Math.sin(Math.PI * seg(t, tl + .2, tl + .36));
      const w = l.s.width * sc, h = l.s.height * sc * sq;
      c.drawImage(l.s, x + (l.ox - pad) * sc, y - fall - l.by * sc * sq + (1 - sq) * fs * .3 * sc, w, h);
      /* little gold stars when each letter lands */
      const age = t - (tl + .24);
      if (age > 0 && age < .55) for (let s = 0; s < 3; s++) {
        const a = (s / 3) * 3.14 + .4 + hash(i * 3 + s), d = (6 + 16 * eOut(age / .55)) * U * sc * 1.6;
        sparkle(x + (l.ox + l.lw / 2) * sc + Math.cos(a) * d * 1.4, y + fs * .38 * sc - Math.sin(a) * d, (3.2 - age * 4) * U * sc * 1.4, '#ffc43a', 1 - age / .55);
      }
    });
    /* shine sweep */
    const sh = seg(t, 5.15, 5.85);
    if (sh > 0 && sh < 1) {
      const { mask, tmp } = L, tx = tmp.getContext('2d');
      tx.globalCompositeOperation = 'source-over'; tx.clearRect(0, 0, tmp.width, tmp.height); tx.drawImage(mask, 0, 0);
      tx.globalCompositeOperation = 'source-in';
      const bx = lerp(-tmp.width * .2, tmp.width * 1.2, eInOut(sh)), b = fs * .7;
      const g = tx.createLinearGradient(bx - b, 0, bx + b, hh * .5);
      g.addColorStop(0, 'rgba(255,250,225,0)'); g.addColorStop(.5, 'rgba(255,250,225,.85)'); g.addColorStop(1, 'rgba(255,250,225,0)');
      tx.fillStyle = g; tx.fillRect(0, 0, tmp.width, tmp.height);
      c.drawImage(tmp, x - (L.total / 2 + pad) * sc, y - hh * .45 * sc, tmp.width * sc, tmp.height * sc);
    }
    /* ARCADE in neon */
    const on = (t > 4.55 && t < 4.6) || (t > 4.68 && t < 4.72) || t > 4.8;
    if (t > 4.3) {
      const ay = y + fs * .86 * sc, afs = L.afs * sc;
      c.font = `${afs}px ${FONT_LOGO}`; c.textAlign = 'left'; c.textBaseline = 'middle'; c.lineJoin = 'round';
      const pulse = .85 + .15 * Math.sin(t * 5);
      /* a dark sign board so the tubes read against the sun */
      const pw = L.atot * sc + afs * 1.1, ph = afs * 1.45, pr = ph * .3, px0 = x - pw / 2 - L.afs * .05 * sc, py0 = ay - ph / 2;
      c.fillStyle = 'rgba(10,4,16,.88)'; c.beginPath();
      if (c.roundRect) c.roundRect(px0, py0, pw, ph, pr); else c.rect(px0, py0, pw, ph);
      c.fill(); c.strokeStyle = on ? 'rgba(255,61,74,.55)' : 'rgba(90,30,40,.6)'; c.lineWidth = Math.max(1, 1.2 * U * sc); c.stroke();
      [...'ARCADE'].forEach((ch, i) => {
        const px = x + L.apos[i] * sc;
        if (on) {
          c.shadowColor = '#ff2a4a'; c.shadowBlur = 12 * U * sc * pulse; c.strokeStyle = '#ff3d4a'; c.lineWidth = Math.max(2, 3 * U * sc); c.strokeText(ch, px, ay);
          c.shadowBlur = 0; c.strokeStyle = '#ffd9dc'; c.lineWidth = Math.max(1, 1.3 * U * sc); c.strokeText(ch, px, ay);
          c.fillStyle = 'rgba(255,61,74,.28)'; c.fillText(ch, px, ay);
        } else { c.strokeStyle = '#4a1420'; c.lineWidth = Math.max(1, 2 * U * sc); c.strokeText(ch, px, ay) }
      });
      c.shadowBlur = 0;
    }
  }
  function cards(t, hz) {
    const baseW = W < H ? W * .8 : Math.min(W * .62, H), list = [];
    games.forEach((g, i) => { const p = (t - (SPAWN0 + i * IV)) / FLY; if (p > 0 && p < 1) list.push([p, i]) });
    list.sort((a, b) => a[0] - b[0]);
    for (const [p, i] of list) {
      const side = i % 2 ? 1 : -1, s = .05 + 1.45 * Math.pow(p, 2.3);
      const cw = baseW * s, ch = cw * 9 / 16;
      const x = W / 2 + side * (W * .05 * p + W * .48 * Math.pow(p, 3)), y = hz - ch * .55 - H * .03 + H * .16 * Math.pow(p, 3);
      const a = Math.min(1, p / .12) * (p > .88 ? (1 - p) / .12 : 1) * (1 - seg(t, 12.85, 13.1));
      c.save(); c.globalAlpha = a; c.translate(x, y); c.rotate(side * .14 * p * p);
      const bw = Math.max(1, 2.5 * U * s);
      c.shadowColor = 'rgba(255,196,58,.6)'; c.shadowBlur = 10 * U * s; c.fillStyle = '#ffc43a'; c.fillRect(-cw / 2 - bw, -ch / 2 - bw, cw + bw * 2, ch + bw * 2); c.shadowBlur = 0;
      const im = imgs[i];
      if (im.complete && im.naturalWidth) c.drawImage(im, -cw / 2, -ch / 2, cw, ch);
      else { c.fillStyle = '#17141f'; c.fillRect(-cw / 2, -ch / 2, cw, ch) }
      c.restore();
    }
  }
  function caption(t, barH) {
    if (t < SPAWN0 + FLY * .6 || t > 13) return;
    let k = -1;
    games.forEach((g, i) => { if (t >= SPAWN0 + i * IV + FLY * .6) k = i });
    if (k < 0) return;
    const since = t - (SPAWN0 + k * IV + FLY * .6), g = games[k];
    const fade = 1 - seg(t, 12.8, 13);
    let size = PX * 2; c.font = `${size}px ${FONT_PX}`;
    while (size > 8 && c.measureText(g.title.toUpperCase()).width > W * .9) { size -= 8; c.font = `${size}px ${FONT_PX}` }
    const y = H - barH - size - PX * 3.2, dx = (1 - eOut(seg(since, 0, .12))) * 24 * U;
    const band = c.createLinearGradient(0, 0, W, 0);
    band.addColorStop(0, 'rgba(0,0,0,0)'); band.addColorStop(.2, 'rgba(8,5,14,.78)'); band.addColorStop(.8, 'rgba(8,5,14,.78)'); band.addColorStop(1, 'rgba(0,0,0,0)');
    c.globalAlpha = fade; c.fillStyle = band; c.fillRect(0, y - PX * 1.9, W, size + PX * 3.1);
    pxText(g.genre.toUpperCase(), W / 2 + dx, y - PX * 1.2, PX, '#ffc43a', 'center');
    pxText(g.title.toUpperCase(), W / 2 + dx, y + PX * .2, size, '#f6f1e7', 'center');
    c.globalAlpha = 1;
  }
  function hud(t) {
    const a = seg(t, 3.1, 3.5); if (a <= 0) return;
    c.globalAlpha = a;
    const y = Math.round(PX * 1.2), m = Math.round(PX * 1.5);
    if (Math.floor(t * 2.5) % 2 === 0) pxText('1UP', m, y, PX, '#ff3d4a');
    pxText('000000', m, y + PX * 1.4, PX, '#f6f1e7');
    pxText('HI SCORE', W / 2, y, PX, '#ff3d4a', 'center');
    pxText('999990', W / 2, y + PX * 1.4, PX, '#f6f1e7', 'center');
    pxText('CREDIT', W - m, y, PX, '#ff3d4a', 'right');
    pxText('FREE', W - m, y + PX * 1.4, PX, '#f6f1e7', 'right');
    c.globalAlpha = 1;
  }
  function attract(t, hz, barH) {
    const a = seg(t, 13, 13.35); if (a <= 0) return;
    c.globalAlpha = a;
    const size = PX * 2, y = Math.round(Math.min(hz + (H - hz) * .34, H - barH - PX * 7));
    if ((t - 13) % .8 < .52) {
      c.font = `${size}px ${FONT_PX}`; const w = c.measureText('PRESS START').width;
      c.fillStyle = 'rgba(8,5,14,.7)'; c.fillRect(W / 2 - w / 2 - PX, y - PX * .6, w + PX * 2, size + PX * 1.2);
      pxText('PRESS START', W / 2, y, size, '#ffc43a', 'center');
    }
    pxText(`${games.length} GAMES  ·  FREE PLAY`, W / 2, y + size + PX * 1.6, PX, '#f6f1e7', 'center');
    c.globalAlpha = 1;
    /* a few twinkles round the logo */
    for (let i = 0; i < 6; i++) {
      const ph = (t * .9 + i / 6) % 1, life = Math.sin(ph * Math.PI);
      const sx = W / 2 + (hash(i + Math.floor(t * .9 + i / 6) * 7) - .5) * Math.min(W * .9, L.total * 1.1);
      const sy = H * .14 + hash(i * 5 + Math.floor(t * .9 + i / 6)) * H * .3;
      sparkle(sx, sy, 3.5 * U * life, '#ffc43a', life * a);
    }
  }
  function glitch(t) {
    const q = seg(t, 2.86, 3.06); if (q <= 0 || q >= 1) return;
    const f = Math.floor(t * 30);
    for (let i = 0; i < 7; i++) {
      const y = hash(f * 13 + i) * H, h = (4 + hash(f * 7 + i) * 22) * U, dx = (hash(f * 3 + i) - .5) * 60 * U;
      c.drawImage(cv, 0, y, W, h, dx, y, W, h);
    }
    c.fillStyle = `rgba(255,61,110,${.12 * (1 - q)})`; c.fillRect(0, 0, W, H);
  }

  /* -------- the whole frame -------- */
  function draw(t, barH = 0) {
    c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; c.shadowBlur = 0;
    if (t < 2.96) { crt(t); if (t >= .55) boot(t); glitch(t); return }
    const hz = horizonY();
    const skyG = sky(t, hz); sun(t, hz, skyG); grid(t, hz);
    /* the logo: centre stage, then up out of the way for the reel, then back for PRESS START */
    const lyC = hz - H * (W < H ? .3 : .3), sD = W < H ? .62 : .52;
    const lyD = Math.round(PX * 4.6 + L.fs * .5 * sD + 4 * U);
    const lyE = W < H ? hz - H * .3 : hz - H * .34;
    const q1 = eInOut(seg(t, 6, 6.6)), q2 = eInOut(seg(t, 12.7, 13.3));
    const ly = lerp(lerp(lyC, lyD, q1), lyE, q2), sc = lerp(lerp(1, sD, q1), W < H ? 1 : .9, q2);
    cards(t, hz);
    logo(t, W / 2, ly, sc);
    caption(t, barH);
    attract(t, hz, barH);
    hud(t);
    if (t < 3.3) { c.fillStyle = `rgba(255,196,58,${.22 * (1 - seg(t, 2.96, 3.3))})`; c.fillRect(0, 0, W, H) }
    if (t < 3.06) glitch(t);
  }
  return { draw, resize, imgs, get size() { return [W, H] } };
}

/* ============================================================
   RUNNING IT
   ============================================================ */
function readGames() {
  return [...D.querySelectorAll('#rack .card')].map(a => ({
    title: (a.querySelector('h3') || {}).textContent || '',
    genre: (a.querySelector('.g') || {}).textContent || '',
    src: (a.querySelector('img') || {}).getAttribute ? a.querySelector('img').getAttribute('src') : ''
  }));
}
let running = null;

function start() {
  if (running) return;
  const games = readGames();
  R.classList.add('intro-on');
  const ov = D.createElement('div'); ov.id = 'intro'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'Trocadero Arcade intro. Press any key to skip.');
  ov.innerHTML = `<canvas aria-hidden="true"></canvas><div class="ibar"><button class="ibtn" type="button" id="iSound"><span class="k x">X</span><span class="lbl">Sound</span></button><button class="ibtn" type="button" id="iSkip"><span class="k">A</span>Skip &gt;</button></div>`;
  D.body.appendChild(ov);
  const cv = ov.querySelector('canvas'), sBtn = ov.querySelector('#iSound'), kBtn = ov.querySelector('#iSkip');
  const rd = makeRenderer(cv, games);
  let barCss = 64, scale = 1;
  const fit = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 3), dw = innerWidth * dpr, dh = innerHeight * dpr;
    scale = Math.max(1, Math.round(dw / 640));
    rd.resize(Math.max(320, Math.round(dw / scale)), Math.max(180, Math.round(dh / scale)));
    barCss = (ov.querySelector('.ibar').offsetHeight || 64) * dpr / scale;
  };
  fit(); addEventListener('resize', fit);
  if (D.fonts && D.fonts.load) Promise.all([D.fonts.load(`64px ${FONT_LOGO}`), D.fonts.load(`16px ${FONT_PX}`)]).then(() => { if (running) fit() }).catch(() => {});

  /* sound: plays straight away where the browser allows it, otherwise the Sound button turns it on */
  const siteMuted = LS && store.get(LS, 'arcade.mute') === '1';
  let ac = null, master = null, scheduled = false, soundOn = false, t = 0;
  const label = () => { sBtn.querySelector('.lbl').textContent = soundOn ? 'Sound on' : 'Sound off'; sBtn.classList.toggle('nudge', !soundOn && !siteMuted && t < 13) };
  const begin = () => { if (scheduled || !ac || ac.state !== 'running') return; master = masterChain(ac); score(ac, master, t, games.length); scheduled = true; soundOn = true; label() };
  try { if (!siteMuted) { const C = window.AudioContext || window.webkitAudioContext; if (C) { ac = new C(); if (ac.state === 'running') begin(); else ac.resume().then(() => { if (running && !scheduled && soundOn) begin() }).catch(() => {}) } } } catch (e) {}
  label();
  function toggleSound() {
    if (soundOn) { soundOn = false; if (master) master.gain.setTargetAtTime(0, ac.currentTime, .03) }
    else {
      soundOn = true;
      try {
        if (!ac) { const C = window.AudioContext || window.webkitAudioContext; ac = new C() }
        if (master) master.gain.setTargetAtTime(.55, ac.currentTime, .03);
        if (ac.state !== 'running') ac.resume().then(begin).catch(() => {}); else begin();
      } catch (e) {}
    }
    label();
  }

  /* input: anything skips; X / Y / M toggles the sound */
  let done = false;
  function exit() {
    if (done) return; done = true;
    if (soundOn && ac && master) {
      try { const k = makeKit(ac, ac.destination); master.gain.setTargetAtTime(0, ac.currentTime, .12); k.chime(ac.currentTime + .01, .26) } catch (e) {}
    }
    R.classList.remove('intro-on');
    ov.classList.add('out');
    for (let i = 0; i < 9; i++) {
      const s = D.createElement('i'); s.className = 'star'; const a = i / 9 * 6.283, d = 60 + Math.random() * 60;
      s.style.cssText = `left:${innerWidth / 2}px;top:${innerHeight * .42}px;z-index:95;--dx:${Math.cos(a) * d}px;--dy:${Math.sin(a) * d}px`;
      D.body.appendChild(s); setTimeout(() => s.remove(), 650);
    }
    removeEventListener('keydown', onKey, true); removeEventListener('resize', fit);
    D.removeEventListener('visibilitychange', onVis);
    setTimeout(() => { cancelAnimationFrame(raf); ov.remove(); if (ac) setTimeout(() => { try { ac.close() } catch (e) {} }, 1400); running = null }, 600);
  }
  function onKey(e) {
    if (done || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === 'Tab' || e.key === 'Shift') return;
    e.preventDefault(); e.stopImmediatePropagation();
    if (e.repeat) return;
    if (e.key === 'm' || e.key === 'M' || e.key === 'GamepadX' || e.key === 'GamepadY' || ((e.key === 'Enter' || e.key === ' ') && D.activeElement === sBtn)) { toggleSound(); return }
    exit();
  }
  addEventListener('keydown', onKey, true);
  sBtn.addEventListener('click', e => { e.stopPropagation(); toggleSound() });
  ov.addEventListener('click', e => { if (!sBtn.contains(e.target)) exit() });
  const onVis = () => { if (D.hidden) exit() };
  D.addEventListener('visibilitychange', onVis);

  /* pads: wait for each button to be let go first, so a held A from the last page doesn't skip */
  const padHeld = {};
  let firstPoll = true;
  function pollPads() {
    let pads = []; try { pads = [...(navigator.getGamepads ? (globalThis.TrocaderoPad?.read() ?? navigator.getGamepads()) : [])].filter(Boolean) } catch (e) {}
    if (pads.length) ov.classList.add('pad');
    for (const p of pads) p.buttons.forEach((b, i) => {
      const id = p.index + ':' + i, on = !!(b && b.pressed);
      if (on && !padHeld[id] && !firstPoll) { if (i === 2 || i === 3) toggleSound(); else if (i <= 9) exit() }
      padHeld[id] = on;
    });
    firstPoll = false;
  }

  let raf = 0, last = performance.now();
  function frame(now) {
    const dt = Math.min(.25, (now - last) / 1000); last = now; t += dt;
    pollPads();
    rd.draw(t, barCss);
    if (t > 13 && sBtn.classList.contains('nudge')) label();
    if (t >= DUR) exit();
    if (!done || ov.isConnected) raf = requestAnimationFrame(frame);
  }
  raf = requestAnimationFrame(frame);
  running = { exit };
  kBtn.focus({ preventScroll: true });
}

/* ---------- MP4 capture hook (used by the render script, not by players) ---------- */
function setupCapture() {
  const games = readGames();
  const p = new URLSearchParams(Q), w = +p.get('w') || 640, h = +p.get('h') || 360;
  const cv = D.createElement('canvas'); cv.id = 'introcap'; D.body.innerHTML = ''; D.body.appendChild(cv);
  cv.style.cssText = `width:${w}px;height:${h}px;image-rendering:pixelated`;
  const rd = makeRenderer(cv, games);
  rd.resize(w, h);
  const ready = (async () => {
    try { await Promise.all([D.fonts.load(`64px ${FONT_LOGO}`), D.fonts.load(`16px ${FONT_PX}`)]) } catch (e) {}
    rd.resize(w, h);
    await Promise.all(rd.imgs.map(im => im.complete ? 0 : new Promise(r => { im.onload = im.onerror = r })));
    return true;
  })();
  window.__intro = {
    DUR, ready,
    frame(t) { rd.draw(t, 0); return cv.toDataURL('image/png') },
    async audio(seconds) {
      const sr = 44100, oc = new OfflineAudioContext(2, Math.ceil(sr * seconds), sr);
      const m = masterChain(oc); score(oc, m, 0, games.length);
      makeKit(oc, oc.destination).chime(DUR + .03, .26);
      m.gain.setValueAtTime(.55, DUR); m.gain.setTargetAtTime(0, DUR, .12);
      const buf = await oc.startRendering(), bytes = wav(buf);
      let s = ''; for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
      return btoa(s);
    }
  };
}

/* ---------- wire up ---------- */
function ready() {
  if (CAP) { setupCapture(); return }
  const foot = D.querySelector('body>footer');
  if (foot) {
    const b = D.createElement('button'); b.type = 'button'; b.className = 'intro-replay'; b.textContent = '▶ Watch the intro';
    b.addEventListener('click', () => start());
    foot.appendChild(b);
  }
  if (autoPlay) { try { start() } catch (e) { R.classList.remove('intro-on') } }
}
/* never leave the page hidden if something goes wrong */
if (autoPlay && !CAP) setTimeout(() => { if (!running && R.classList.contains('intro-on')) R.classList.remove('intro-on') }, 4000);
if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', ready); else ready();
})();

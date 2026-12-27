// FLOORFILLER • DSP building blocks for the offline track renderer.
// Plain functions on Float32Arrays so the same code runs in a Web Worker and in Node (for tests).

export const TAU = Math.PI * 2;

export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const mtof = m => 440 * Math.pow(2, (m - 69) / 12);
export const dbToGain = db => Math.pow(10, db / 20);
export const clamp = (x, a, b) => (x < a ? a : x > b ? b : x);

// RBJ biquad, direct form I, per-sample.
export class Biquad {
  constructor(type, freq, q = 0.707, gainDb = 0, sr = 44100) {
    this.sr = sr; this.x1 = this.x2 = this.y1 = this.y2 = 0;
    this.set(type, freq, q, gainDb);
  }
  set(type, freq, q = 0.707, gainDb = 0) {
    const w = TAU * clamp(freq, 10, this.sr * 0.49) / this.sr;
    const cw = Math.cos(w), sw = Math.sin(w), alpha = sw / (2 * q);
    const A = Math.pow(10, gainDb / 40);
    let b0, b1, b2, a0, a1, a2;
    switch (type) {
      case 'lp': b0 = (1 - cw) / 2; b1 = 1 - cw; b2 = b0; a0 = 1 + alpha; a1 = -2 * cw; a2 = 1 - alpha; break;
      case 'hp': b0 = (1 + cw) / 2; b1 = -(1 + cw); b2 = b0; a0 = 1 + alpha; a1 = -2 * cw; a2 = 1 - alpha; break;
      case 'bp': b0 = alpha; b1 = 0; b2 = -alpha; a0 = 1 + alpha; a1 = -2 * cw; a2 = 1 - alpha; break;
      case 'peak': b0 = 1 + alpha * A; b1 = -2 * cw; b2 = 1 - alpha * A; a0 = 1 + alpha / A; a1 = -2 * cw; a2 = 1 - alpha / A; break;
      case 'lowshelf': {
        const s = 2 * Math.sqrt(A) * alpha;
        b0 = A * ((A + 1) - (A - 1) * cw + s); b1 = 2 * A * ((A - 1) - (A + 1) * cw); b2 = A * ((A + 1) - (A - 1) * cw - s);
        a0 = (A + 1) + (A - 1) * cw + s; a1 = -2 * ((A - 1) + (A + 1) * cw); a2 = (A + 1) + (A - 1) * cw - s; break;
      }
      case 'highshelf': {
        const s = 2 * Math.sqrt(A) * alpha;
        b0 = A * ((A + 1) + (A - 1) * cw + s); b1 = -2 * A * ((A - 1) + (A + 1) * cw); b2 = A * ((A + 1) + (A - 1) * cw - s);
        a0 = (A + 1) - (A - 1) * cw + s; a1 = 2 * ((A - 1) - (A + 1) * cw); a2 = (A + 1) - (A - 1) * cw - s; break;
      }
      default: throw new Error('biquad ' + type);
    }
    this.b0 = b0 / a0; this.b1 = b1 / a0; this.b2 = b2 / a0; this.a1 = a1 / a0; this.a2 = a2 / a0;
    return this;
  }
  tick(x) {
    const y = this.b0 * x + this.b1 * this.x1 + this.b2 * this.x2 - this.a1 * this.y1 - this.a2 * this.y2;
    this.x2 = this.x1; this.x1 = x; this.y2 = this.y1; this.y1 = y;
    return y;
  }
  run(buf, from = 0, to = buf.length) { for (let i = from; i < to; i++) buf[i] = this.tick(buf[i]); return buf; }
}

// Zero-delay-feedback state variable filter (Cytomic / Simper) for swept synth filters.
export class SVF {
  constructor(sr = 44100) { this.sr = sr; this.ic1 = 0; this.ic2 = 0; this.setFreq(1000, 0.7); }
  setFreq(f, res) { // res 0..~0.98
    const g = Math.tan(Math.PI * clamp(f, 20, this.sr * 0.45) / this.sr);
    const k = 2 - 2 * clamp(res, 0, 0.985);
    this.g = g; this.k = k;
    this.a1 = 1 / (1 + g * (g + k)); this.a2 = g * this.a1; this.a3 = g * this.a2;
  }
  // returns low-pass; band/high available as this.bp / this.hp after tick
  tick(v0) {
    const v3 = v0 - this.ic2;
    const v1 = this.a1 * this.ic1 + this.a2 * v3;
    const v2 = this.ic2 + this.a2 * this.ic1 + this.a3 * v3;
    this.ic1 = 2 * v1 - this.ic1; this.ic2 = 2 * v2 - this.ic2;
    this.bp = v1; this.hp = v0 - this.k * v1 - v2;
    return v2;
  }
}

// PolyBLEP saw for alias-reduced oscillators.
export function polyBlep(t, dt) {
  if (t < dt) { t /= dt; return t + t - t * t - 1; }
  if (t > 1 - dt) { t = (t - 1) / dt; return t * t + t + t + 1; }
  return 0;
}

export function softClip(x) { // smooth, near-unity at low level
  if (x > 1.5) return 1; if (x < -1.5) return -1;
  return x - (4 / 27) * x * x * x;
}

export function tanhSat(x, drive = 1) { const d = Math.tanh(x * drive); return d / Math.tanh(drive); }

// Add mono source into a stereo pair at offset, with constant-power pan (-1..1) and gain.
export function place(L, R, src, at, gain = 1, pan = 0) {
  const a = (pan + 1) * Math.PI / 4;
  const gl = Math.cos(a) * gain * Math.SQRT2, gr = Math.sin(a) * gain * Math.SQRT2;
  const start = Math.max(0, at | 0), n = Math.min(src.length, L.length - start);
  for (let i = 0; i < n; i++) { const s = src[i]; L[start + i] += s * gl; R[start + i] += s * gr; }
}

// Stereo place (src has own L/R)
export function placeStereo(L, R, sL, sR, at, gain = 1) {
  const start = Math.max(0, at | 0), n = Math.min(sL.length, L.length - start);
  for (let i = 0; i < n; i++) { L[start + i] += sL[i] * gain; R[start + i] += sR[i] * gain; }
}

// 8-line feedback delay network reverb, stereo out. Returns wet buffers.
export function fdnReverb(inL, inR, sr, { size = 1, decay = 2.2, damp = 6000, pre = 0.012, width = 1 } = {}) {
  const n = inL.length;
  const base = [1031, 1327, 1523, 1801, 2053, 2311, 2609, 2963].map(d => Math.round(d * size * sr / 44100));
  const lines = base.map(d => new Float32Array(d));
  const idx = new Int32Array(8);
  const g = base.map(d => Math.pow(10, (-3 * d / sr) / decay));
  const lpState = new Float32Array(8);
  const lpA = Math.exp(-TAU * damp / sr);
  const preN = Math.max(1, Math.round(pre * sr));
  const preL = new Float32Array(preN), preR = new Float32Array(preN); let pi = 0;
  const outL = new Float32Array(n), outR = new Float32Array(n);
  // input diffusion (two allpasses per side)
  const ap = (len) => ({ b: new Float32Array(len), i: 0 });
  const apL = [ap(Math.round(142 * sr / 44100)), ap(Math.round(379 * sr / 44100))];
  const apR = [ap(Math.round(157 * sr / 44100)), ap(Math.round(401 * sr / 44100))];
  const apTick = (s, x) => { const d = s.b[s.i]; const y = -0.6 * x + d; s.b[s.i] = x + 0.6 * y; s.i = (s.i + 1) % s.b.length; return y; };
  const o = new Float32Array(8);
  for (let t = 0; t < n; t++) {
    let xl = preL[pi], xr = preR[pi]; preL[pi] = inL[t]; preR[pi] = inR[t]; pi = (pi + 1) % preN;
    xl = apTick(apL[1], apTick(apL[0], xl)); xr = apTick(apR[1], apTick(apR[0], xr));
    for (let k = 0; k < 8; k++) {
      let v = lines[k][idx[k]];
      lpState[k] = v + lpA * (lpState[k] - v); // one-pole damping
      o[k] = lpState[k] * g[k];
    }
    // Householder mix: y = o - (2/N) * sum(o)
    let s = 0; for (let k = 0; k < 8; k++) s += o[k]; s *= 0.25;
    for (let k = 0; k < 8; k++) {
      const fb = o[k] - s + ((k & 1) ? xr : xl);
      lines[k][idx[k]] = fb; idx[k] = (idx[k] + 1) % lines[k].length;
    }
    const l = o[0] + o[2] + o[4] + o[6], r = o[1] + o[3] + o[5] + o[7];
    const mid = (l + r) * 0.5, side = (l - r) * 0.5 * width;
    outL[t] = (mid + side) * 0.35; outR[t] = (mid - side) * 0.35;
  }
  return [outL, outR];
}

// Tempo-synced ping-pong echo, returns wet.
export function pingPong(inL, inR, sr, delaySec, feedback = 0.45, tone = 3500) {
  const n = inL.length, d = Math.max(1, Math.round(delaySec * sr));
  const bl = new Float32Array(d), br = new Float32Array(d); let i = 0;
  const outL = new Float32Array(n), outR = new Float32Array(n);
  const a = Math.exp(-TAU * tone / sr); let zl = 0, zr = 0;
  for (let t = 0; t < n; t++) {
    const dl = bl[i], dr = br[i];
    zl = dl + a * (zl - dl); zr = dr + a * (zr - dr);
    bl[i] = (inL[t] + inR[t]) * 0.5 + zr * feedback; // cross feed = ping pong
    br[i] = zl * feedback;
    outL[t] = dl; outR[t] = dr; i = (i + 1) % d;
  }
  return [outL, outR];
}

// Feed-forward compressor on a stereo pair, in place. Optional sidechain key (mono Float32Array).
export function compress(L, R, sr, { threshold = -18, ratio = 4, attack = 0.005, release = 0.12, knee = 6, makeup = 0, key = null } = {}) {
  const aA = Math.exp(-1 / (attack * sr)), aR = Math.exp(-1 / (release * sr));
  let env = 0; const mk = dbToGain(makeup);
  for (let i = 0; i < L.length; i++) {
    const k = key ? Math.abs(key[i]) : Math.max(Math.abs(L[i]), Math.abs(R[i]));
    env = k > env ? aA * env + (1 - aA) * k : aR * env + (1 - aR) * k;
    const lv = 20 * Math.log10(env + 1e-9);
    const over = lv - threshold;
    let gr = 0;
    if (over > knee / 2) gr = over * (1 - 1 / ratio);
    else if (over > -knee / 2) { const x = over + knee / 2; gr = (x * x) / (2 * knee) * (1 - 1 / ratio); }
    const g = dbToGain(-gr) * mk;
    L[i] *= g; R[i] *= g;
  }
}

// Lookahead brickwall-ish limiter, in place. Returns peak after.
export function limit(L, R, sr, ceiling = 0.94, lookahead = 0.004, release = 0.08) {
  const n = L.length, la = Math.round(lookahead * sr);
  const need = new Float32Array(n);
  for (let i = 0; i < n; i++) { const p = Math.max(Math.abs(L[i]), Math.abs(R[i])); need[i] = p > ceiling ? ceiling / p : 1; }
  // sliding-window minimum over [i, i+la] with a monotonic deque
  const gmin = new Float32Array(n);
  const dq = new Int32Array(n); let h = 0, tl = 0;
  for (let j = 0; j < n + la; j++) {
    if (j < n) { while (tl > h && need[dq[tl - 1]] >= need[j]) tl--; dq[tl++] = j; }
    const i = j - la;
    if (i >= 0) { while (dq[h] < i) h++; gmin[i] = need[dq[h]]; }
  }
  const aR = Math.exp(-1 / (release * sr)); let g = 1, peak = 0;
  const aA = Math.exp(-1 / (0.0015 * sr));
  for (let i = 0; i < n; i++) {
    const t = gmin[i];
    g = t < g ? aA * g + (1 - aA) * t : aR * g + (1 - aR) * t;
    if (g > t) g = Math.min(g, t + (g - t) * 0.5);
    L[i] *= g; R[i] *= g;
    const p = Math.max(Math.abs(L[i]), Math.abs(R[i])); if (p > peak) peak = p;
  }
  // final safety
  if (peak > ceiling) { const s = ceiling / peak; for (let i = 0; i < n; i++) { L[i] *= s; R[i] *= s; } peak = ceiling; }
  return peak;
}
